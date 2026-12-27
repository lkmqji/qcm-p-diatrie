// ============================================================================
// Recherche Globale & Explorateur d'Annales (Banque de QCM — Ctrl+K)
// ============================================================================
import { appState, queueEngine, navigateToView } from '../state/appState.js';
import {
  escapeHtml,
  sanitizeUrl,
  parseMarkdownInline,
  formatMedicalContent,
  formatCroqAnswer,
  extractQuestionDateOrSession,
  debounce
} from '../utils/formatters.js';
import {
  openModal,
  closeModal,
  refreshLucide,
  showAppToast
} from '../utils/uiDialogs.js';

const SEARCH_BANK_PAGE_SIZE = 40;

const searchBankIndexCache = new WeakMap();
const searchBankRevealedUids = new Set();

let searchBankInitialized = false;
let searchBankCallbacks = {};
let searchBankVisibleLimit = SEARCH_BANK_PAGE_SIZE;
let searchBankLastMatched = [];
let searchBankLastChapterListRef = null;

function searchBankGetQueueEngine() {
  return (appState && appState.queueEngine) || queueEngine || null;
}

function searchBankNormalize(str) {
  if (!str) return '';
  return String(str)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

function searchBankGetIndexedText(q) {
  if (!q || typeof q !== 'object') return '';
  if (searchBankIndexCache.has(q)) {
    return searchBankIndexCache.get(q);
  }
  const optsText = Array.isArray(q.options)
    ? q.options.map(o => `${o.letter || ''} ${o.text || ''}`).join(' ')
    : '';
  const sessionText = extractQuestionDateOrSession(q);
  const rawCombined = [
    q.chapterTitle || '',
    q.question || q.statement || '',
    q.clinical_case || '',
    optsText,
    q.croq_answer || '',
    q.explanation || '',
    sessionText,
    q.type || '',
    q.id !== undefined ? String(q.id) : ''
  ].join(' ');
  const normalized = searchBankNormalize(rawCombined);
  searchBankIndexCache.set(q, normalized);
  return normalized;
}

function searchBankIsQuestionFlagged(uid) {
  const qe = searchBankGetQueueEngine();
  if (!qe || !uid) return false;
  if (typeof qe.isQuestionFlagged === 'function') {
    return !!qe.isQuestionFlagged(uid);
  }
  return Boolean(qe.flaggedQuestions && qe.flaggedQuestions[uid]);
}

function searchBankPopulateChaptersSelect() {
  const selectEl = document.getElementById('search-bank-chapter');
  if (!selectEl) return;

  const chapters = Array.isArray(appState.allChapters) ? appState.allChapters : [];
  if (searchBankLastChapterListRef === chapters && selectEl.options && selectEl.options.length > 1) {
    return;
  }
  searchBankLastChapterListRef = chapters;

  const currentVal = selectEl.value || '';
  const sorted = [...chapters].sort((a, b) => (a.title || '').localeCompare(b.title || '', 'fr'));
  const totalCount = Array.isArray(appState.allQuestions) ? appState.allQuestions.length : 0;

  let html = `<option value="">Tous les cours (${totalCount} QCM)</option>`;
  sorted.forEach(ch => {
    const selectedAttr = ch.id === currentVal ? ' selected' : '';
    const cnt = ch.count || ch.questionCount || 0;
    html += `<option value="${escapeHtml(ch.id)}"${selectedAttr}>${escapeHtml(ch.title)} (${cnt})</option>`;
  });
  selectEl.innerHTML = html;
}

function searchBankFilterQuestions() {
  const questions = Array.isArray(appState.allQuestions) ? appState.allQuestions : [];
  const qe = searchBankGetQueueEngine();

  const rawQuery = document.getElementById('search-bank-input')?.value || '';
  const chapterFilter = document.getElementById('search-bank-chapter')?.value || '';
  const typeFilter = document.getElementById('search-bank-type')?.value || 'all';
  const statusFilter = document.getElementById('search-bank-status')?.value || 'all';

  const tokens = searchBankNormalize(rawQuery).split(/\s+/).filter(Boolean);

  return questions.filter(q => {
    if (!q) return false;

    if (chapterFilter && q.chapterId !== chapterFilter) {
      return false;
    }

    if (typeFilter === 'croq' && !q.is_croq) return false;
    if (typeFilter === 'clinical' && !(q.clinical_case && q.clinical_case.trim())) return false;
    if (typeFilter === 'qcm' && q.is_croq) return false;

    if (statusFilter !== 'all') {
      const st = (qe && qe.stats && qe.stats[q.uid]) || null;
      const isMastered = Boolean(st && st.done);
      const hasMistakes = Boolean(st && (st.mistakes || 0) > 0);
      const isUnseen = !st || ((st.current || 0) === 0 && (st.mistakes || 0) === 0 && !st.done);
      const isFlagged = searchBankIsQuestionFlagged(q.uid);

      if (statusFilter === 'unseen' && !isUnseen) return false;
      if (statusFilter === 'mistakes' && !hasMistakes) return false;
      if (statusFilter === 'mastered' && !isMastered) return false;
      if (statusFilter === 'flagged' && !isFlagged) return false;
    }

    if (tokens.length > 0) {
      const haystack = searchBankGetIndexedText(q);
      for (let i = 0; i < tokens.length; i++) {
        if (!haystack.includes(tokens[i])) return false;
      }
    }

    return true;
  });
}

function searchBankRenderCard(q) {
  const qe = searchBankGetQueueEngine();
  const st = (qe && qe.stats && qe.stats[q.uid]) || null;
  const isRevealed = searchBankRevealedUids.has(q.uid);
  const isFlagged = searchBankIsQuestionFlagged(q.uid);
  const isCroq = !!q.is_croq;
  const sessionBadge = extractQuestionDateOrSession(q);
  const safeUid = escapeHtml(q.uid || '');

  let statusHtml = '<span class="search-bank-badge badge-unseen">Inédite</span>';
  if (st && st.done) {
    statusHtml = '<span class="search-bank-badge badge-mastered">Maîtrisée</span>';
  } else if (st && st.mistakes > 0) {
    statusHtml = `<span class="search-bank-badge badge-mistakes">${st.mistakes} faute${st.mistakes > 1 ? 's' : ''} (${st.current || 0}/${st.target || 3})</span>`;
  } else if (st && st.current > 0) {
    statusHtml = `<span class="search-bank-badge badge-progress">En cours (${st.current}/${st.target || 3})</span>`;
  }

  let clinicalHtml = '';
  if (q.clinical_case && q.clinical_case.trim()) {
    const rawCase = q.clinical_case.trim();
    const previewCase = !isRevealed && rawCase.length > 260 ? `${rawCase.slice(0, 260)}…` : rawCase;
    clinicalHtml = `
      <div class="search-bank-clinical-preview">
        <i data-lucide="stethoscope" style="width:13px;height:13px;flex-shrink:0;"></i>
        <span>${escapeHtml(previewCase)}</span>
      </div>
    `;
  }

  let optionsOrCroqHtml = '';
  if (isCroq) {
    optionsOrCroqHtml = isRevealed
      ? `<div class="search-bank-answer-reveal">
           <div class="search-bank-answer-label">Réponse type officielle :</div>
           ${formatCroqAnswer(q.croq_answer || '')}
         </div>`
      : `<div class="search-bank-croq-hint">Question ouverte (CROQ) — cliquez sur « Voir la réponse » pour afficher la référence officielle.</div>`;
  } else if (Array.isArray(q.options) && q.options.length > 0) {
    optionsOrCroqHtml = `
      <div class="search-bank-options">
        ${q.options.map((opt, idx) => {
          const letter = opt.letter || String.fromCharCode(65 + idx);
          const isCorrect = isRevealed && !!opt.is_correct;
          return `
            <div class="search-bank-option ${isCorrect ? 'is-correct-answer' : ''}">
              <span class="search-bank-opt-letter">${escapeHtml(letter)}</span>
              <span class="search-bank-opt-text">${parseMarkdownInline(opt.text || '')}</span>
              ${isCorrect ? '<span class="search-bank-opt-check" aria-label="Bonne réponse">✓</span>' : ''}
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  let revealExtraHtml = '';
  if (isRevealed) {
    const mediaUrls = Array.isArray(q.media_urls)
      ? q.media_urls.map(u => sanitizeUrl(u)).filter(Boolean)
      : [];
    const mediaHtml = mediaUrls.length > 0
      ? `<div class="search-bank-media-row">
          ${mediaUrls.map(u => `<img src="${escapeHtml(u)}" class="search-bank-media-thumb" alt="Iconographie médicale" loading="lazy">`).join('')}
        </div>`
      : '';
    const expHtml = (q.explanation && q.explanation.trim())
      ? `<div class="search-bank-explanation">
           <div class="search-bank-explanation-title"><i data-lucide="book-open" style="width:13px;height:13px;"></i> Explication officielle</div>
           ${formatMedicalContent(q.explanation.trim())}
         </div>`
      : '';
    revealExtraHtml = mediaHtml + expHtml;
  }

  return `
    <article class="search-bank-card ${isRevealed ? 'is-answer-revealed' : ''}" data-question-uid="${safeUid}">
      <div class="search-bank-card-header">
        <div class="search-bank-card-tags">
          <span class="search-bank-chapter-tag">${escapeHtml(q.chapterTitle || 'Général')}</span>
          <span class="tag-pill tag-${escapeHtml((q.type || (isCroq ? 'croq' : 'qcm')).toLowerCase())}">${escapeHtml(q.type || (isCroq ? 'CROQ' : 'QCM'))}</span>
          ${sessionBadge ? `<span class="question-date-pill"><i data-lucide="calendar" style="width:10px;height:10px;"></i> ${escapeHtml(sessionBadge)}</span>` : ''}
          ${statusHtml}
        </div>
        <div class="search-bank-card-header-actions">
          <button type="button" class="btn-search-flag ${isFlagged ? 'is-flagged' : ''}" data-search-action="flag" data-uid="${safeUid}" aria-label="${isFlagged ? 'Retirer des favoris' : 'Épingler cette question'}" aria-pressed="${isFlagged ? 'true' : 'false'}" title="${isFlagged ? 'Retirer des favoris' : 'Épingler cette question'}">
            <i data-lucide="bookmark" style="width:14px;height:14px;"></i>
          </button>
        </div>
      </div>
      ${clinicalHtml}
      <div class="search-bank-question-text">${parseMarkdownInline(q.question || q.statement || '')}</div>
      ${optionsOrCroqHtml}
      ${revealExtraHtml}
      <div class="search-bank-card-footer">
        <button type="button" class="btn-search-reveal" data-search-action="reveal" data-uid="${safeUid}" aria-expanded="${isRevealed ? 'true' : 'false'}">
          <i data-lucide="${isRevealed ? 'eye-off' : 'eye'}" style="width:13px;height:13px;"></i>
          <span>${isRevealed ? 'Masquer la réponse' : 'Voir la réponse'}</span>
        </button>
        <button type="button" class="btn-search-drill-one" data-search-action="drill-one" data-uid="${safeUid}">
          <i data-lucide="play" style="width:13px;height:13px;"></i>
          <span>Driller</span>
        </button>
      </div>
    </article>
  `;
}

function searchBankRenderResults({ preserveLimit = false } = {}) {
  const modalEl = document.getElementById('modal-search-bank');
  const resultsEl = document.getElementById('search-bank-results');
  const metaEl = document.getElementById('search-bank-meta');
  const drillBtn = document.getElementById('btn-drill-search-results');
  const clearBtn = document.getElementById('btn-clear-search-bank');
  const inputEl = document.getElementById('search-bank-input');

  if (!resultsEl) return;

  if (clearBtn && inputEl) {
    clearBtn.style.display = inputEl.value.trim().length > 0 ? 'inline-flex' : 'none';
  }

  if (!preserveLimit) {
    searchBankVisibleLimit = SEARCH_BANK_PAGE_SIZE;
  }

  const matched = searchBankFilterQuestions();
  searchBankLastMatched = matched;
  const total = matched.length;
  const bankTotal = Array.isArray(appState.allQuestions) ? appState.allQuestions.length : 0;

  if (metaEl) {
    metaEl.textContent = `${total} résultat${total > 1 ? 's' : ''} sur ${bankTotal} questions`;
  }

  if (drillBtn) {
    drillBtn.disabled = total === 0;
    const span = drillBtn.querySelector?.('span');
    const labelText = total > 0
      ? `Driller ces ${total} résultat${total > 1 ? 's' : ''}`
      : 'Aucun résultat à driller';
    if (span) {
      span.textContent = labelText;
    } else {
      drillBtn.textContent = labelText;
    }
  }

  if (total === 0) {
    resultsEl.innerHTML = `
      <div class="search-bank-empty">
        <i data-lucide="search-x" style="width:32px;height:32px;color:var(--text-dim);"></i>
        <div class="search-bank-empty-title">Aucune question trouvée</div>
        <div class="search-bank-empty-sub">Essayez un autre mot-clé clinique, une année d'annale (ex. 2022) ou élargissez vos filtres.</div>
      </div>
    `;
    refreshLucide(modalEl || resultsEl);
    return;
  }

  const visibleSlice = matched.slice(0, searchBankVisibleLimit);
  let html = visibleSlice.map(q => searchBankRenderCard(q)).join('');

  if (visibleSlice.length < total) {
    const remaining = total - visibleSlice.length;
    const nextBatch = Math.min(SEARCH_BANK_PAGE_SIZE, remaining);
    html += `
      <div class="search-bank-load-more-wrap">
        <button type="button" class="btn-notebook-load-more" data-search-action="load-more">
          <i data-lucide="chevron-down" style="width:15px;height:15px;"></i>
          <span>Afficher les ${nextBatch} résultat${nextBatch > 1 ? 's' : ''} suivant${nextBatch > 1 ? 's' : ''} (${visibleSlice.length}/${total})</span>
        </button>
      </div>
    `;
  }

  const prevActive = document.activeElement;
  const focusAction = prevActive && prevActive.getAttribute ? prevActive.getAttribute('data-search-action') : null;
  const focusUid = prevActive && prevActive.getAttribute ? prevActive.getAttribute('data-uid') : null;

  resultsEl.innerHTML = html;
  refreshLucide(modalEl || resultsEl);

  if (focusAction && focusUid && typeof resultsEl.querySelector === 'function') {
    const restored = resultsEl.querySelector(`[data-search-action="${focusAction}"][data-uid="${focusUid}"]`);
    if (restored && typeof restored.focus === 'function') {
      restored.focus({ preventScroll: true });
    }
  }
}

function searchBankLaunchDrill(uids, toastMessage) {
  if (!Array.isArray(uids) || uids.length === 0) {
    showAppToast('Aucune question à lancer.', 'warning');
    return;
  }
  const qe = searchBankGetQueueEngine();
  if (!qe || typeof qe.initSession !== 'function') {
    showAppToast('Moteur de quiz indisponible.', 'error');
    return;
  }

  let sessionRes = qe.initSession(null, { customUids: uids });
  const queueLen = Number(sessionRes && sessionRes.queueLength !== undefined ? sessionRes.queueLength : (Array.isArray(qe.queue) ? qe.queue.length : 0));

  if (queueLen === 0) {
    // Check if target questions are snoozed or already mastered
    const hasSnoozed = uids.some(uid => typeof qe.isQuestionSnoozed === 'function' && qe.isQuestionSnoozed(uid));
    const hasMastered = uids.some(uid => qe.stats && qe.stats[uid] && qe.stats[uid].done);
    if (hasSnoozed && qe.snoozedQuestions) {
      uids.forEach(uid => { delete qe.snoozedQuestions[uid]; });
      qe.saveState?.();
      sessionRes = qe.initSession(null, { customUids: uids });
    }
    const retryLen = Number(sessionRes && sessionRes.queueLength !== undefined ? sessionRes.queueLength : (Array.isArray(qe.queue) ? qe.queue.length : 0));
    if (retryLen === 0 && hasMastered) {
      uids.forEach(uid => {
        if (qe.stats && qe.stats[uid] && qe.stats[uid].done) {
          qe.stats[uid].done = false;
          qe.stats[uid].current = 0;
        }
      });
      qe.saveState?.();
      sessionRes = qe.initSession(null, { customUids: uids });
      showAppToast(
        uids.length === 1
          ? 'Question maîtrisée réouverte pour entraînement ciblé.'
          : `${uids.length} question(s) réouverte(s) pour entraînement ciblé.`,
        'info'
      );
    } else if (retryLen === 0) {
      showAppToast('Aucune question disponible à lancer pour cette sélection.', 'warning');
      return;
    }
  }

  closeSearchBankModal();

  if (typeof searchBankCallbacks.renderDashboard === 'function') {
    searchBankCallbacks.renderDashboard();
  }
  if (typeof searchBankCallbacks.onDrillStarted === 'function') {
    searchBankCallbacks.onDrillStarted(uids);
  }

  const navFn = typeof searchBankCallbacks.navigateToView === 'function'
    ? searchBankCallbacks.navigateToView
    : (typeof window !== 'undefined' && typeof window.navigateToView === 'function'
      ? window.navigateToView
      : navigateToView);
  if (typeof navFn === 'function') {
    navFn('arena');
  }

  showAppToast(toastMessage || `Drill ciblé lancé (${uids.length} question${uids.length > 1 ? 's' : ''}).`, 'success');
}

export function openSearchBankModal(initialQuery = '') {
  if (!searchBankInitialized) {
    initSearchBankView(searchBankCallbacks);
  }
  const modalEl = document.getElementById('modal-search-bank');
  if (!modalEl) return;

  searchBankPopulateChaptersSelect();
  const inputEl = document.getElementById('search-bank-input');
  if (inputEl && typeof initialQuery === 'string' && initialQuery.length > 0) {
    inputEl.value = initialQuery;
  }

  openModal(modalEl, {
    initialFocusSelector: '#search-bank-input',
    onClose: () => closeSearchBankModal()
  });

  searchBankRenderResults({ preserveLimit: false });
}

export function closeSearchBankModal() {
  const modalEl = document.getElementById('modal-search-bank');
  if (modalEl) {
    closeModal(modalEl);
  }
}

export function initSearchBankView(callbacks = {}) {
  searchBankCallbacks = { ...searchBankCallbacks, ...(callbacks || {}) };
  if (searchBankInitialized || typeof document === 'undefined') return;
  searchBankInitialized = true;

  const modalEl = document.getElementById('modal-search-bank');
  const inputEl = document.getElementById('search-bank-input');
  const clearBtn = document.getElementById('btn-clear-search-bank');
  const chapterEl = document.getElementById('search-bank-chapter');
  const typeEl = document.getElementById('search-bank-type');
  const statusEl = document.getElementById('search-bank-status');
  const drillBtn = document.getElementById('btn-drill-search-results');
  const resultsEl = document.getElementById('search-bank-results');
  const closeBtn = document.getElementById('btn-close-search-bank');

  const debouncedRender = debounce(() => {
    searchBankRenderResults({ preserveLimit: false });
  }, 180);

  if (inputEl) {
    inputEl.addEventListener('input', () => {
      if (clearBtn) {
        clearBtn.style.display = inputEl.value.trim().length > 0 ? 'inline-flex' : 'none';
      }
      debouncedRender();
    });
  }

  if (clearBtn && inputEl) {
    clearBtn.addEventListener('click', () => {
      inputEl.value = '';
      clearBtn.style.display = 'none';
      searchBankRenderResults({ preserveLimit: false });
      inputEl.focus?.();
    });
  }

  [chapterEl, typeEl, statusEl].forEach(sel => {
    if (sel) {
      sel.addEventListener('change', () => {
        searchBankRenderResults({ preserveLimit: false });
      });
    }
  });

  if (drillBtn) {
    drillBtn.addEventListener('click', () => {
      const uids = searchBankLastMatched.map(q => q.uid).filter(Boolean);
      searchBankLaunchDrill(uids, `Session ciblée lancée : ${uids.length} question${uids.length > 1 ? 's' : ''} issue${uids.length > 1 ? 's' : ''} de votre recherche.`);
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', () => closeSearchBankModal());
  }

  if (modalEl) {
    modalEl.addEventListener('click', (e) => {
      if (e.target === modalEl) {
        closeSearchBankModal();
      }
    });
  }

  if (resultsEl) {
    resultsEl.addEventListener('click', (e) => {
      const actionEl = e.target && typeof e.target.closest === 'function'
        ? e.target.closest('[data-search-action]')
        : null;
      if (!actionEl) return;

      const action = actionEl.getAttribute('data-search-action');
      const uid = actionEl.getAttribute('data-uid') || '';

      if (action === 'load-more') {
        searchBankVisibleLimit += SEARCH_BANK_PAGE_SIZE;
        searchBankRenderResults({ preserveLimit: true });
      } else if (action === 'reveal' && uid) {
        if (searchBankRevealedUids.has(uid)) {
          searchBankRevealedUids.delete(uid);
        } else {
          searchBankRevealedUids.add(uid);
        }
        searchBankRenderResults({ preserveLimit: true });
      } else if (action === 'flag' && uid) {
        const qe = searchBankGetQueueEngine();
        if (qe && typeof qe.toggleFlagQuestion === 'function') {
          const flagged = qe.toggleFlagQuestion(uid);
          appState.firebaseSyncService?.triggerAutoPush?.();
          showAppToast(flagged ? 'Question épinglée aux favoris.' : 'Question retirée des favoris.', 'info');
          searchBankRenderResults({ preserveLimit: true });
        } else if (qe) {
          if (!qe.flaggedQuestions) qe.flaggedQuestions = {};
          const next = !qe.flaggedQuestions[uid];
          if (next) qe.flaggedQuestions[uid] = true;
          else delete qe.flaggedQuestions[uid];
          qe.saveState?.();
          appState.firebaseSyncService?.triggerAutoPush?.();
          searchBankRenderResults({ preserveLimit: true });
        }
      } else if (action === 'drill-one' && uid) {
        searchBankLaunchDrill([uid], 'Question chargée dans l’Arène.');
      }
    });
  }
}
