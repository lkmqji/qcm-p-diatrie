// ============================================================================
// Carnet de Raisonnement IA & Sélection Intelligente des Chapitres
// ============================================================================
import {
  appState,
  queueEngine,
  switchToModule,
  navigateToView,
  getDomViews,
  getDomModals
} from '../state/appState.js';
import { findQuestionGlobally } from '../services/queueEngine.js';
import {
  getActiveModuleId,
  getActiveModule,
  getAvailableModules,
  doesQuestionBelongToModule
} from '../services/moduleCatalog.js';
import { geminiService, resolveAiModuleContext } from '../services/gemini.js';
import {
  escapeHtml,
  formatReasoningNote
} from '../utils/formatters.js';
import {
  refreshLucide,
  openModal,
  closeModal,
  showConfirmModal,
  showAppToast
} from '../utils/uiDialogs.js';
import { updateDashboardUI } from './dashboardView.js';
import {
  formatQuestionMistakeRecap,
  getAiCacheKey
} from './arenaView.js';
import {
  NOTEBOOK_EXPORT_TYPES,
  getAvailableExportCatalog,
  buildNotebookExportPayload,
  downloadNotebookJsonFile
} from '../services/notebookExport.js';
import { lessonTracker } from '../services/lessonTracker.js';

export const NOTEBOOK_PAGE_SIZE = 30;

const NOTEBOOK_VALID_STATUSES = new Set(['all', 'unmastered', 'mastered', 'no-ai', 'flagged']);

let notebookSelectedChapter = '';
let notebookSortBy = 'date'; // 'date' | 'mistakes' | 'chapter' | 'score'
let notebookSortOrder = 'desc'; // 'desc' | 'asc'
let notebookViewMode = 'chapter'; // 'chapter' | 'flat'
let notebookStatusFilter = 'all'; // 'all' | 'unmastered' | 'mastered' | 'no-ai' | 'flagged'
let notebookVisibleLimit = NOTEBOOK_PAGE_SIZE;
let notebookUiBound = false;
let notebookChaptersModalBound = false;

function notebookFindQuestion(uid) {
  if (!uid) return null;
  if (typeof queueEngine.findQuestionGlobally === 'function') {
    return queueEngine.findQuestionGlobally(uid, appState.questionsMap);
  }
  return findQuestionGlobally(uid, appState.questionsMap);
}

function notebookNavigateToArena() {
  if (typeof window !== 'undefined' && typeof window.switchView === 'function') {
    window.switchView('arena');
  } else if (typeof navigateToView === 'function') {
    navigateToView('arena');
  }
}

function notebookIsAiGeneratedAttempt(attempt) {
  if (!attempt || !attempt.modelUsed) return false;
  const model = String(attempt.modelUsed).toLowerCase();
  if (!model.trim()) return false;
  if (
    model.includes('auto-raisonnement') ||
    model.includes('hors-ligne') ||
    model.includes('base officielle') ||
    model.includes('examen blanc') ||
    model.includes('locale')
  ) {
    return false;
  }
  return true;
}

function notebookSyncStatusFilterUI() {
  const filterWrap = document.getElementById('notebook-status-filter');
  if (!filterWrap) return;
  filterWrap.querySelectorAll('[data-status]').forEach(btn => {
    const isActive = btn.getAttribute('data-status') === notebookStatusFilter;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
  });
}

function notebookSyncClearSearchBtn() {
  const searchInput = document.getElementById('notebook-search-input');
  const clearBtn = document.getElementById('btn-clear-notebook-search');
  if (clearBtn && searchInput) {
    clearBtn.style.display = (searchInput.value || '').trim().length > 0 ? 'inline-flex' : 'none';
  }
}

export function resetNotebookViewFilters() {
  notebookSelectedChapter = '';
  notebookStatusFilter = 'all';
  notebookVisibleLimit = NOTEBOOK_PAGE_SIZE;
  const chapFilterSelect = document.getElementById('notebook-chapter-filter');
  if (chapFilterSelect) chapFilterSelect.value = '';
  const notebookSearch = document.getElementById('notebook-search-input');
  if (notebookSearch) notebookSearch.value = '';
  notebookSyncClearSearchBtn();
  notebookSyncStatusFilterUI();
}

export function setNotebookSortBy(sortBy) {
  notebookSortBy = sortBy || 'date';
  notebookVisibleLimit = NOTEBOOK_PAGE_SIZE;
}

export function toggleNotebookSortOrder() {
  notebookSortOrder = (notebookSortOrder === 'desc') ? 'asc' : 'desc';
  notebookVisibleLimit = NOTEBOOK_PAGE_SIZE;
  updateSortOrderButtonUI();
}

export function setNotebookViewMode(mode) {
  notebookViewMode = (mode === 'flat') ? 'flat' : 'chapter';
  notebookVisibleLimit = NOTEBOOK_PAGE_SIZE;
}

export function setNotebookSelectedChapter(chapterTitle) {
  notebookSelectedChapter = chapterTitle || '';
  notebookVisibleLimit = NOTEBOOK_PAGE_SIZE;
}

export function setNotebookStatusFilter(status = 'all') {
  notebookStatusFilter = NOTEBOOK_VALID_STATUSES.has(status) ? status : 'all';
  notebookVisibleLimit = NOTEBOOK_PAGE_SIZE;
  notebookSyncStatusFilterUI();
}

function compareQuestions(qA, qB, sortBy, sortOrder) {
  let valA;
  let valB;

  if (sortBy === 'date') {
    valA = qA.latestTimestamp || 0;
    valB = qB.latestTimestamp || 0;
  } else if (sortBy === 'mistakes') {
    valA = qA.totalMistakes || 0;
    valB = qB.totalMistakes || 0;
    if (valA === valB) {
      valA = qA.latestTimestamp || 0;
      valB = qB.latestTimestamp || 0;
    }
  } else if (sortBy === 'chapter') {
    const cmp = (qA.chapterTitle || '').localeCompare(qB.chapterTitle || '', 'fr');
    return sortOrder === 'asc' ? cmp : -cmp;
  } else if (sortBy === 'score') {
    valA = (qA.latestScore !== null && qA.latestScore !== undefined) ? qA.latestScore : (qA.isCroq ? 0 : 100);
    valB = (qB.latestScore !== null && qB.latestScore !== undefined) ? qB.latestScore : (qB.isCroq ? 0 : 100);
  } else {
    valA = qA.latestTimestamp || 0;
    valB = qB.latestTimestamp || 0;
  }

  if (sortOrder === 'asc') {
    return valA > valB ? 1 : (valA < valB ? -1 : 0);
  }
  return valA < valB ? 1 : (valA > valB ? -1 : 0);
}

function getSortSummaryLabel() {
  const dirText = notebookSortOrder === 'desc' ? 'Décroissant' : 'Croissant';
  let critText = 'Date de faute';
  if (notebookSortBy === 'mistakes') critText = "Nombre d'erreurs";
  else if (notebookSortBy === 'chapter') critText = 'Ordre alphabétique des cours';
  else if (notebookSortBy === 'score') critText = 'Score CROQ';
  return `${critText} (${dirText})`;
}

export function updateSortOrderButtonUI() {
  const btn = document.getElementById('btn-toggle-sort-order');
  const label = document.getElementById('sort-order-label');
  const icon = document.getElementById('sort-order-icon');
  if (!btn || !label) return;

  if (notebookSortOrder === 'desc') {
    label.textContent = 'Décroissant';
    btn.setAttribute('data-order', 'desc');
    btn.title = 'Ordre actuel : Décroissant (Max vers Min). Cliquer pour passer en Croissant.';
    if (icon) icon.setAttribute('data-lucide', 'arrow-down-wide-narrow');
  } else {
    label.textContent = 'Croissant';
    btn.setAttribute('data-order', 'asc');
    btn.title = 'Ordre actuel : Croissant (Min vers Max). Cliquer pour passer en Décroissant.';
    if (icon) icon.setAttribute('data-lucide', 'arrow-up-narrow-wide');
  }
  refreshLucide(btn);
}

function renderQuestionCard(q, gIdx, qIdx, rankNumber = null) {
  const qDomId = `qcard_${gIdx}_${qIdx}`;
  const latestAttempt = q.attempts[0];
  const safeUid = escapeHtml(q.questionUid || '');
  const safeNoteId = escapeHtml(latestAttempt.id || '');
  const latestDateStr = latestAttempt.timestamp
    ? new Date(latestAttempt.timestamp).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })
    : '';
  const hasRealAi = notebookIsAiGeneratedAttempt(latestAttempt);
  const personalNoteText = typeof queueEngine.getPersonalNote === 'function'
    ? queueEngine.getPersonalNote(q.questionUid)
    : '';

  let switcherHtml = '';
  if (q.attempts.length > 1) {
    switcherHtml = `
      <div class="attempts-switcher-bar">
        ${q.attempts.map((att, attIdx) => {
          const timeStr = att.timestamp
            ? new Date(att.timestamp).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })
            : `Tentative ${q.attempts.length - attIdx}`;
          const scoreBadge = (att.score !== null && att.score !== undefined) ? `<span class="badge-pill-micro">${att.score}%</span>` : '';
          const label = (attIdx === 0) ? `Dernière analyse (#${q.attempts.length})` : `Tentative #${q.attempts.length - attIdx}`;
          return `
            <button type="button" class="attempt-tab-btn ${attIdx === 0 ? 'active' : ''}" data-notebook-action="switch-attempt" data-card-id="${qDomId}" data-att-idx="${attIdx}">
              <span>${label}</span>
              <span class="badge-pill-micro">${timeStr}</span>
              ${scoreBadge}
            </button>
          `;
        }).join('')}
      </div>
    `;
  }

  const panelsHtml = q.attempts.map((att, attIdx) => {
    let fullQ = notebookFindQuestion(att.questionUid);
    if (!fullQ) {
      fullQ = {
        uid: att.questionUid,
        question: att.questionText,
        clinical_case: att.clinicalCase || null,
        chapterTitle: att.chapterTitle || q.chapterTitle,
        options: att.options || [],
        explanation: att.officialExplanation || '',
        croq_answer: att.correctAnswer || '',
        is_croq: q.isCroq
      };
    }
    if (!fullQ.media_urls && att.media_urls) {
      fullQ = { ...fullQ, media_urls: att.media_urls };
    }
    const letters = att.userAnswerLetters || (att.userAnswer ? att.userAnswer.split(',').map(s => s.trim().toUpperCase()) : []);
    const recapHtml = formatQuestionMistakeRecap(fullQ, letters, q.isCroq, att.userAnswer, att.score);
    const reasHtml = formatReasoningNote(att.reasoningNote);

    return `
      <div class="attempt-panel" id="${qDomId}_att_${attIdx}" style="${attIdx === 0 ? '' : 'display:none;'}">
        ${recapHtml}
        <div class="notebook-reasoning-section">
          <div class="notebook-reasoning-title">
            <i data-lucide="sparkles" style="width:16px;height:16px;color:var(--cyan);"></i>
            <span>Méthode &amp; Analyse Clinique Approfondie (${escapeHtml(att.modelUsed || 'IA Flash')})</span>
          </div>
          ${reasHtml}
        </div>
      </div>
    `;
  }).join('');

  const rankBadgeHtml = rankNumber !== null ? `
    <span class="note-stat-badge stat-rank" title="Classement selon le critère de tri">
      #${rankNumber}
    </span>
  ` : '';

  const mistakesBadgeHtml = `
    <span class="note-stat-badge stat-mistakes" title="${q.totalMistakes} erreur(s) enregistrée(s)">
      <i data-lucide="alert-triangle" style="width:12px;height:12px;"></i>
      ${q.totalMistakes} faute${q.totalMistakes > 1 ? 's' : ''}
    </span>
  `;

  const scoreBadgeHtml = (q.isCroq && q.latestScore !== null && q.latestScore !== undefined) ? `
    <span class="note-stat-badge ${q.latestScore >= 75 ? 'stat-score' : 'stat-mistakes'}" title="Score obtenu au CROQ">
      Score : ${q.latestScore}%
    </span>
  ` : '';

  const masteryBadgeHtml = q.isMastered ? `
    <span class="note-stat-badge stat-score" title="Question maîtrisée dans le SRS">
      <i data-lucide="check-circle" style="width:11px;height:11px;"></i>
      Maîtrisée
    </span>
  ` : '';

  const flaggedBadgeHtml = q.isFlagged ? `
    <span class="note-stat-badge stat-rank" title="Question marquée à revoir">
      <i data-lucide="bookmark" style="width:11px;height:11px;"></i>
      À revoir
    </span>
  ` : '';

  const questionPreview = q.questionText ? escapeHtml(q.questionText) : 'Question médicale';

  return `
    <div class="note-card grouped-question-card" id="${qDomId}" data-question-uid="${safeUid}">
      <div class="note-card-header clickable-question-header" role="button" tabindex="0" aria-expanded="true" data-notebook-action="toggle-card" data-card-id="${qDomId}" title="Cliquer pour replier ou déplier cette question">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <i data-lucide="chevron-down" class="question-chevron"></i>
          ${rankBadgeHtml}
          <span class="note-chapter">${escapeHtml(q.chapterTitle)}</span>
          <span class="tag-pill ${q.isCroq ? 'tag-croq' : 'tag-qcu'}" style="font-size:0.68rem;padding:2px 8px;">
            ${q.isCroq ? 'CROQ' : 'QCM'}
          </span>
          ${mistakesBadgeHtml}
          ${scoreBadgeHtml}
          ${masteryBadgeHtml}
          ${flaggedBadgeHtml}
        </div>
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
          ${q.attemptsCount > 1 ? `
            <span class="attempts-history-badge">
              <i data-lucide="history" style="width:13px;height:13px;"></i>
              ${q.attemptsCount} tentatives
            </span>
          ` : ''}
          <span class="note-date"><i data-lucide="calendar" style="width:11px;height:11px;display:inline;vertical-align:middle;margin-right:2px;"></i>${escapeHtml(latestDateStr)}</span>
        </div>
      </div>
      <div class="question-collapsed-preview" role="button" tabindex="0" aria-expanded="false" data-notebook-action="toggle-card" data-card-id="${qDomId}" title="Cliquer pour déplier l'analyse complète de la question">
        <i data-lucide="file-text" style="width:14px;height:14px;color:var(--cyan);flex-shrink:0;"></i>
        <span class="question-collapsed-text">${questionPreview}</span>
      </div>
      ${switcherHtml}
      <div class="attempt-content-container">
        ${panelsHtml}
        <div class="arena-personal-note-box notebook-personal-note-box">
          <div class="personal-note-header">
            <span style="display:inline-flex;align-items:center;gap:6px;font-weight:700;font-size:0.78rem;color:var(--amber);">
              <i data-lucide="pen-line" style="width:13px;height:13px;"></i>
              <span>Mémo personnel concours</span>
            </span>
            <div style="display:inline-flex;align-items:center;gap:8px;">
              <span class="personal-note-status" data-personal-status-uid="${safeUid}">${personalNoteText ? 'Enregistré' : ''}</span>
              <button type="button" class="btn-note-action" data-notebook-action="save-personal-note" data-uid="${safeUid}">
                <i data-lucide="save" style="width:12px;height:12px;"></i>
                <span>Enregistrer</span>
              </button>
            </div>
          </div>
          <textarea class="personal-note-textarea" rows="2" data-personal-note-uid="${safeUid}" placeholder="Ajoutez votre mémo personnel, moyen mnémotechnique ou référence de cours...">${escapeHtml(personalNoteText)}</textarea>
        </div>
        <div class="notebook-card-actions">
          <button type="button" class="btn-note-action" data-notebook-action="ai-analyze" data-uid="${safeUid}" data-note-id="${safeNoteId}">
            <i data-lucide="sparkles" style="width:13px;height:13px;color:var(--cyan);"></i>
            <span>${hasRealAi ? "Régénérer l'analyse IA" : 'Analyser par IA (Gemini Flash)'}</span>
          </button>
          <button type="button" class="btn-note-action" data-notebook-action="drill-question" data-uid="${safeUid}">
            <i data-lucide="target" style="width:13px;height:13px;color:var(--emerald);"></i>
            <span>Driller cette question</span>
          </button>
          <button type="button" class="btn-note-action is-danger" data-notebook-action="delete-note" data-uid="${safeUid}" data-note-id="${safeNoteId}">
            <i data-lucide="trash-2" style="width:13px;height:13px;"></i>
            <span>Supprimer la fiche</span>
          </button>
        </div>
      </div>
    </div>
  `;
}

function resolveDefaultChapterForModule() {
  const ctx = resolveAiModuleContext({ chapterTitle: '' });
  return ctx.defaultChapter || `${ctx.moduleName} Générale`;
}

function groupNotesByChapterAndQuestion(notes) {
  const chapterMap = new Map();
  const chapterIdByTitle = new Map();
  const defaultGeneralChap = resolveDefaultChapterForModule();

  (appState.allChapters || []).forEach(ch => {
    if (ch && ch.title && ch.id) {
      chapterIdByTitle.set(ch.title, ch.id);
    }
  });

  notes.forEach(note => {
    const fullQ = notebookFindQuestion(note.questionUid);
    const noteCtx = note.questionUid && (note.questionUid.startsWith('psy_') || note.questionUid.startsWith('gyneco_'))
      ? resolveAiModuleContext({ uid: note.questionUid })
      : null;
    const noteChapFallback = noteCtx ? noteCtx.defaultChapter : defaultGeneralChap;
    const chap = (fullQ && fullQ.chapterTitle) || (note.chapterTitle && note.chapterTitle.trim()) || noteChapFallback;
    if (fullQ && fullQ.chapterId && !chapterIdByTitle.has(chap)) {
      chapterIdByTitle.set(chap, fullQ.chapterId);
    }
    const qKey = note.questionUid || (fullQ && fullQ.question) || note.questionText || note.id;

    if (!chapterMap.has(chap)) {
      chapterMap.set(chap, new Map());
    }
    const qMap = chapterMap.get(chap);
    if (!qMap.has(qKey)) {
      qMap.set(qKey, []);
    }
    qMap.get(qKey).push(note);
  });

  const result = [];
  for (const [chapTitle, qMap] of chapterMap.entries()) {
    const questions = [];

    for (const [qKey, attempts] of qMap.entries()) {
      attempts.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));

      const primary = attempts[0];
      const fullQ = notebookFindQuestion(primary.questionUid);
      const isCroq = Boolean(primary.isCroq || fullQ?.is_croq);
      const stats = (queueEngine.stats && queueEngine.stats[primary.questionUid]) || null;
      const totalMistakes = Math.max(attempts.length, (stats ? stats.mistakes : 0));
      const latestTimestamp = attempts[0]?.timestamp || 0;
      const latestScore = (attempts[0]?.score !== null && attempts[0]?.score !== undefined) ? attempts[0].score : (isCroq ? 0 : null);
      const isMastered = Boolean(stats && stats.done);
      const isFlagged = typeof queueEngine.isQuestionFlagged === 'function'
        ? queueEngine.isQuestionFlagged(primary.questionUid)
        : Boolean(queueEngine.flaggedQuestions && queueEngine.flaggedQuestions[primary.questionUid]);
      const hasRealAi = notebookIsAiGeneratedAttempt(primary);

      // Apply active status filter at question level
      if (notebookStatusFilter === 'unmastered' && isMastered) continue;
      if (notebookStatusFilter === 'mastered' && !isMastered) continue;
      if (notebookStatusFilter === 'no-ai' && hasRealAi) continue;
      if (notebookStatusFilter === 'flagged' && !isFlagged) continue;

      questions.push({
        questionKey: qKey,
        questionUid: primary.questionUid,
        questionText: primary.questionText || fullQ?.question || fullQ?.statement || '',
        chapterTitle: chapTitle,
        chapterId: fullQ?.chapterId || chapterIdByTitle.get(chapTitle) || '',
        isCroq,
        isMastered,
        isFlagged,
        hasRealAi,
        attemptsCount: attempts.length,
        totalMistakes,
        latestTimestamp,
        latestScore,
        attempts
      });
    }

    if (questions.length === 0) continue;

    questions.sort((a, b) => compareQuestions(a, b, notebookSortBy, notebookSortOrder));

    const chapterLatestTimestamp = Math.max(...questions.map(q => q.latestTimestamp || 0), 0);
    const chapterTotalMistakes = questions.reduce((sum, q) => sum + q.totalMistakes, 0);

    result.push({
      chapterTitle: chapTitle,
      chapterId: chapterIdByTitle.get(chapTitle) || questions[0]?.chapterId || '',
      totalQuestions: questions.length,
      totalNotes: questions.reduce((sum, q) => sum + q.attemptsCount, 0),
      chapterLatestTimestamp,
      chapterTotalMistakes,
      questions
    });
  }

  result.sort((cA, cB) => {
    if (notebookSortBy === 'date') {
      return notebookSortOrder === 'asc'
        ? cA.chapterLatestTimestamp - cB.chapterLatestTimestamp
        : cB.chapterLatestTimestamp - cA.chapterLatestTimestamp;
    }
    if (notebookSortBy === 'mistakes') {
      return notebookSortOrder === 'asc'
        ? cA.chapterTotalMistakes - cB.chapterTotalMistakes
        : cB.chapterTotalMistakes - cA.chapterTotalMistakes;
    }
    if (notebookSortBy === 'chapter') {
      const cmp = cA.chapterTitle.localeCompare(cB.chapterTitle, 'fr');
      return notebookSortOrder === 'asc' ? cmp : -cmp;
    }
    if (notebookSortBy === 'score') {
      const avgA = cA.questions.reduce((s, q) => s + (q.latestScore ?? 50), 0) / (cA.questions.length || 1);
      const avgB = cB.questions.reduce((s, q) => s + (q.latestScore ?? 50), 0) / (cB.questions.length || 1);
      return notebookSortOrder === 'asc' ? avgA - avgB : avgB - avgA;
    }
    return cB.chapterLatestTimestamp - cA.chapterLatestTimestamp;
  });

  return result;
}

function notebookUpdateHeaderExpandedAttr(el, isExpanded) {
  if (!el || typeof el.setAttribute !== 'function') return;
  el.setAttribute('aria-expanded', isExpanded ? 'true' : 'false');
}

window.switchAttemptTab = function(qDomId, activeIdx, clickedBtn) {
  const parentBar = clickedBtn && typeof clickedBtn.closest === 'function'
    ? clickedBtn.closest('.attempts-switcher-bar')
    : null;
  if (parentBar) {
    parentBar.querySelectorAll('.attempt-tab-btn').forEach(b => b.classList.remove('active'));
    clickedBtn.classList.add('active');
  }
  const card = document.getElementById(qDomId);
  if (card) {
    card.querySelectorAll('.attempt-panel').forEach((p, idx) => {
      p.style.display = (idx === activeIdx) ? 'block' : 'none';
    });
  }
};

const notebookLazyGroupRenderers = new Map();

function hydrateNotebookChapterGroup(el) {
  if (!el || !el.id) return;
  const renderer = notebookLazyGroupRenderers.get(el.id);
  if (typeof renderer !== 'function') return;
  const body = el.querySelector?.('.notebook-chapter-body');
  if (body) {
    body.innerHTML = renderer();
    refreshLucide(body);
  }
  notebookLazyGroupRenderers.delete(el.id);
}

window.toggleChapterGroup = function(groupId) {
  const el = document.getElementById(groupId);
  if (!el) return;
  const isNowCollapsed = el.classList.toggle('collapsed');
  if (!isNowCollapsed) {
    hydrateNotebookChapterGroup(el);
  }
  const toggleEl = el.querySelector?.('[data-notebook-action="toggle-chapter"]') || el.querySelector?.('.notebook-chapter-header');
  notebookUpdateHeaderExpandedAttr(toggleEl, !isNowCollapsed);
};

window.toggleQuestionCard = function(cardId, e) {
  if (e && e.target && typeof e.target.closest === 'function' && (e.target.closest('.attempt-tab-btn') || e.target.closest('button') || e.target.closest('a') || e.target.closest('textarea'))) {
    return;
  }
  const card = document.getElementById(cardId);
  if (!card) return;
  const isNowCollapsed = card.classList.toggle('collapsed');
  const header = card.querySelector?.('.clickable-question-header');
  const preview = card.querySelector?.('.question-collapsed-preview');
  notebookUpdateHeaderExpandedAttr(header, !isNowCollapsed);
  notebookUpdateHeaderExpandedAttr(preview, !isNowCollapsed);
};

window.toggleAllChapters = function() {
  const allGroups = document.querySelectorAll('.notebook-chapter-group');
  const allCards = document.querySelectorAll('.grouped-question-card');

  const hasExpandedGroups = Array.from(allGroups).some(g => !g.classList.contains('collapsed'));
  const hasExpandedCards = Array.from(allCards).some(c => !c.classList.contains('collapsed'));
  const shouldCollapse = hasExpandedGroups || (allGroups.length === 0 && hasExpandedCards);

  allGroups.forEach(g => {
    g.classList.toggle('collapsed', shouldCollapse);
    if (!shouldCollapse) {
      hydrateNotebookChapterGroup(g);
    }
    const toggleEl = g.querySelector?.('[data-notebook-action="toggle-chapter"]') || g.querySelector?.('.notebook-chapter-header');
    notebookUpdateHeaderExpandedAttr(toggleEl, !shouldCollapse);
  });
  allCards.forEach(c => {
    c.classList.toggle('collapsed', shouldCollapse);
    notebookUpdateHeaderExpandedAttr(c.querySelector?.('.clickable-question-header'), !shouldCollapse);
    notebookUpdateHeaderExpandedAttr(c.querySelector?.('.question-collapsed-preview'), !shouldCollapse);
  });

  const btnText = document.getElementById('btn-toggle-all-chapters-text');
  if (btnText) {
    btnText.textContent = shouldCollapse ? 'Tout déplier' : 'Tout replier';
  }
};

window.loadMoreNotebookNotes = function() {
  notebookVisibleLimit += NOTEBOOK_PAGE_SIZE;
  const searchVal = document.getElementById('notebook-search-input')?.value || '';
  renderNotebookUI(searchVal, { preserveLimit: true });
};

async function notebookRunAiAnalysis(uid, noteId, triggerBtn) {
  if (!uid) return;

  if (!geminiService) {
    showAppToast('Service IA indisponible.', 'error');
    return;
  }

  const fullQ = notebookFindQuestion(uid);
  if (!fullQ) {
    showAppToast('Question introuvable dans la banque active.', 'error');
    return;
  }

  const originalHtml = triggerBtn ? triggerBtn.innerHTML : '';
  if (triggerBtn) {
    triggerBtn.disabled = true;
    triggerBtn.innerHTML = '<i data-lucide="loader" class="spin" style="width:13px;height:13px;"></i> <span>Analyse IA en cours...</span>';
    refreshLucide(triggerBtn);
  }

  try {
    const existingNotes = queueEngine.getRawReasoningNotes();
    const targetNote = existingNotes.find(n => n && ((noteId && n.id === noteId) || n.questionUid === uid)) || null;
    const isCroq = Boolean(fullQ.is_croq || targetNote?.isCroq);
    const userLetters = Array.isArray(targetNote?.userAnswerLetters) ? targetNote.userAnswerLetters : [];
    const studentCroq = isCroq ? (targetNote?.userAnswer || '') : '';

    const reasoningObj = await geminiService.generateReasoningNote(
      fullQ,
      userLetters,
      isCroq,
      studentCroq
    );

    if (reasoningObj.isFallback && reasoningObj.diagnostic) {
      showAppToast(
        `⚠️ ${reasoningObj.diagnostic}`,
        {
          type: 'warning',
          durationMs: 5500,
          actionLabel: 'Réessayer',
          onAction: () => notebookRunAiAnalysis(uid, noteId, triggerBtn)
        }
      );
      return;
    }

    const correctLetters = isCroq
      ? []
      : (fullQ.options || []).filter(o => o.is_correct).map(o => o.letter);
    const correctText = isCroq
      ? (fullQ.croq_answer || '')
      : (fullQ.options || []).filter(o => o.is_correct).map(o => `${o.letter}. ${o.text}`).join(' | ');

    // Replace auto-healed placeholder note cleanly if present
    if (targetNote && targetNote.id && String(targetNote.id).startsWith('note_auto_')) {
      queueEngine.deleteReasoningNote(targetNote.id);
    }

    queueEngine.saveReasoningNote({
      id: (targetNote && !String(targetNote.id || '').startsWith('note_auto_')) ? targetNote.id : `note_${Date.now()}`,
      questionUid: uid,
      questionText: fullQ.question || fullQ.statement || '',
      clinicalCase: fullQ.clinical_case || null,
      chapterTitle: fullQ.chapterTitle || resolveDefaultChapterForModule(),
      options: fullQ.options || [],
      media_urls: fullQ.media_urls || [],
      userAnswer: targetNote?.userAnswer || (isCroq ? 'Révision Carnet' : userLetters.join(', ')),
      userAnswerLetters: userLetters,
      correctAnswer: correctText,
      officialExplanation: fullQ.explanation || '',
      isCroq,
      score: targetNote?.score ?? null,
      reasoningNote: reasoningObj.note,
      modelUsed: reasoningObj.modelUsed,
      timestamp: Date.now()
    });

    if (appState && appState.aiExplanationsCache) {
      appState.aiExplanationsCache[uid] = {
        note: reasoningObj.note,
        modelUsed: reasoningObj.modelUsed,
        questionText: fullQ.question || fullQ.statement || '',
        chapterTitle: fullQ.chapterTitle || '',
        timestamp: Date.now()
      };
      try {
        localStorage.setItem(getAiCacheKey(), JSON.stringify(appState.aiExplanationsCache));
      } catch {}
    }

    appState.firebaseSyncService?.triggerAutoPush?.();
    showAppToast(`Analyse clinique générée (${reasoningObj.modelUsed}) !`, 'success');
    const searchVal = document.getElementById('notebook-search-input')?.value || '';
    renderNotebookUI(searchVal, { preserveLimit: true });
  } catch (err) {
    const msg = String(err?.message || 'Service IA momentanément indisponible.');
    showAppToast(`Échec de l'analyse IA : ${msg}`, {
      type: 'error',
      durationMs: 5000,
      actionLabel: 'Réessayer',
      onAction: () => notebookRunAiAnalysis(uid, noteId, triggerBtn)
    });
    if (triggerBtn) {
      triggerBtn.disabled = false;
      triggerBtn.innerHTML = originalHtml;
      refreshLucide(triggerBtn);
    }
  }
}

async function notebookDeleteCard(uid, noteId) {
  const confirmed = await showConfirmModal({
    title: 'Supprimer cette fiche ?',
    message: 'Cette fiche sera retirée de votre Carnet de Raisonnement IA. Votre progression SRS reste intacte.',
    confirmLabel: 'Supprimer',
    cancelLabel: 'Annuler',
    isDanger: true
  });
  if (!confirmed) return;

  if (uid && typeof queueEngine.deleteReasoningNotesByQuestionUid === 'function') {
    queueEngine.deleteReasoningNotesByQuestionUid(uid);
  } else if (noteId && typeof queueEngine.deleteReasoningNote === 'function') {
    queueEngine.deleteReasoningNote(noteId);
  }

  appState.firebaseSyncService?.triggerAutoPush?.();
  updateDashboardUI();
  const searchVal = document.getElementById('notebook-search-input')?.value || '';
  renderNotebookUI(searchVal, { preserveLimit: true });
  showAppToast('Fiche supprimée du Carnet.', 'info');
}

async function notebookLaunchSingleQuestionDrill(uid) {
  if (!uid) return;
  if (typeof queueEngine.isQuestionSnoozed === 'function' && queueEngine.isQuestionSnoozed(uid)) {
    queueEngine.unsnoozeQuestion?.(uid);
  }
  let res = queueEngine.initSession(null, { customUids: [uid] });
  if (res && res.queueLength === 0) {
    const st = typeof queueEngine.getQuestionStats === 'function' ? queueEngine.getQuestionStats(uid) : null;
    if (st && st.done) {
      const reopen = await showConfirmModal({
        title: 'Question déjà maîtrisée',
        message: 'Cette question est déjà validée comme maîtrisée. Voulez-vous la remettre en révision (1 validation restante) pour la driller maintenant ?',
        confirmLabel: 'Driller maintenant',
        cancelLabel: 'Annuler',
        isDanger: false
      });
      if (!reopen) return;
      st.done = false;
      st.current = Math.max(0, (st.target || 3) - 1);
      res = queueEngine.initSession(null, { customUids: [uid] });
      appState.firebaseSyncService?.triggerAutoPush?.();
    }
  }
  updateDashboardUI();
  if (res && res.queueLength === 0) {
    showAppToast('Impossible de charger cette question dans la file active.', 'warning');
    return;
  }
  notebookNavigateToArena();
  showAppToast('Question chargée dans l’Arène.', 'success');
}

function notebookSavePersonalNoteFromTextarea(textareaEl, notifyToast = false) {
  if (!textareaEl) return;
  const uid = textareaEl.getAttribute('data-personal-note-uid');
  if (!uid || typeof queueEngine.setPersonalNote !== 'function') return;

  const currentSaved = typeof queueEngine.getPersonalNote === 'function'
    ? queueEngine.getPersonalNote(uid)
    : '';
  const nextVal = String(textareaEl.value || '').trim();
  if (nextVal === currentSaved && !notifyToast) return;

  queueEngine.setPersonalNote(uid, nextVal);
  appState.firebaseSyncService?.triggerAutoPush?.();

  const card = textareaEl.closest?.('.grouped-question-card');
  const statusEl = card?.querySelector?.(`[data-personal-status-uid="${uid}"]`)
    || document.querySelector?.(`[data-personal-status-uid="${uid}"]`);
  if (statusEl) {
    statusEl.textContent = nextVal ? 'Enregistré ✓' : 'Effacé';
  }
  if (notifyToast) {
    showAppToast(nextVal ? 'Mémo personnel enregistré !' : 'Mémo personnel effacé.', 'success');
  }
}

function notebookBindDelegatedEvents() {
  if (notebookUiBound || typeof document === 'undefined') return;
  notebookUiBound = true;

  const openExportBtn = document.getElementById('btn-open-notebook-export');
  if (openExportBtn) {
    openExportBtn.addEventListener('click', () => {
      openNotebookExportModal();
    });
  }
  bindNotebookExportModalControls();

  const statusFilterEl = document.getElementById('notebook-status-filter');
  if (statusFilterEl) {
    statusFilterEl.addEventListener('click', (e) => {
      const btn = e.target && typeof e.target.closest === 'function'
        ? e.target.closest('[data-status]')
        : null;
      if (!btn) return;
      setNotebookStatusFilter(btn.getAttribute('data-status') || 'all');
      const searchVal = document.getElementById('notebook-search-input')?.value || '';
      renderNotebookUI(searchVal);
    });
  }

  const searchInput = document.getElementById('notebook-search-input');
  const clearSearchBtn = document.getElementById('btn-clear-notebook-search');
  if (searchInput) {
    searchInput.addEventListener('input', notebookSyncClearSearchBtn);
  }
  if (clearSearchBtn && searchInput) {
    clearSearchBtn.addEventListener('click', () => {
      searchInput.value = '';
      notebookSyncClearSearchBtn();
      renderNotebookUI('');
      searchInput.focus?.();
    });
  }

  const listEl = document.getElementById('notebook-notes-list');
  if (listEl) {
    listEl.addEventListener('click', (e) => {
      const target = e.target;
      const actionEl = target && typeof target.closest === 'function'
        ? target.closest('[data-notebook-action]')
        : null;
      if (!actionEl) return;

      const action = actionEl.getAttribute('data-notebook-action');

      if (action === 'toggle-chapter') {
        if (target.closest('[data-notebook-action="drill-chapter"]')) return;
        const groupId = actionEl.getAttribute('data-group-id');
        if (groupId) window.toggleChapterGroup(groupId);
      } else if (action === 'toggle-card') {
        const cardId = actionEl.getAttribute('data-card-id');
        if (cardId) window.toggleQuestionCard(cardId, e);
      } else if (action === 'switch-attempt') {
        const cardId = actionEl.getAttribute('data-card-id');
        const attIdx = parseInt(actionEl.getAttribute('data-att-idx'), 10) || 0;
        if (cardId) window.switchAttemptTab(cardId, attIdx, actionEl);
      } else if (action === 'load-more') {
        window.loadMoreNotebookNotes();
      } else if (action === 'ai-analyze') {
        const uid = actionEl.getAttribute('data-uid') || '';
        const noteId = actionEl.getAttribute('data-note-id') || '';
        notebookRunAiAnalysis(uid, noteId, actionEl);
      } else if (action === 'drill-question') {
        const uid = actionEl.getAttribute('data-uid') || '';
        if (uid) {
          notebookLaunchSingleQuestionDrill(uid);
        }
      } else if (action === 'drill-chapter') {
        e.stopPropagation();
        const chId = actionEl.getAttribute('data-chapter-id') || '';
        const chTitle = actionEl.getAttribute('data-chapter-title') || 'ce cours';
        const fallbackUids = (actionEl.getAttribute('data-chapter-uids') || '').split(',').filter(Boolean);
        let res = null;
        if (chId) {
          res = queueEngine.initSession([chId]);
        } else if (fallbackUids.length > 0) {
          res = queueEngine.initSession(null, { customUids: fallbackUids });
        } else {
          return;
        }
        updateDashboardUI();
        if (res && res.queueLength === 0) {
          showAppToast(`Toutes les questions de « ${chTitle} » sont déjà maîtrisées ou reportées aujourd'hui.`, 'info');
          return;
        }
        notebookNavigateToArena();
        showAppToast(`Drill lancé : ${chTitle}`, 'success');
      } else if (action === 'delete-note') {
        const uid = actionEl.getAttribute('data-uid') || '';
        const noteId = actionEl.getAttribute('data-note-id') || '';
        notebookDeleteCard(uid, noteId);
      } else if (action === 'save-personal-note') {
        const uid = actionEl.getAttribute('data-uid') || '';
        const card = actionEl.closest?.('.grouped-question-card');
        const textarea = card?.querySelector?.(`[data-personal-note-uid="${uid}"]`);
        notebookSavePersonalNoteFromTextarea(textarea, true);
      }
    });

    listEl.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const target = e.target;
      if (!target || target.tagName === 'TEXTAREA' || target.tagName === 'INPUT') return;
      const actionEl = typeof target.closest === 'function'
        ? target.closest('[data-notebook-action="toggle-chapter"], [data-notebook-action="toggle-card"]')
        : null;
      if (!actionEl || target !== actionEl) return;

      e.preventDefault();
      const action = actionEl.getAttribute('data-notebook-action');
      if (action === 'toggle-chapter') {
        const groupId = actionEl.getAttribute('data-group-id');
        if (groupId) window.toggleChapterGroup(groupId);
      } else if (action === 'toggle-card') {
        const cardId = actionEl.getAttribute('data-card-id');
        if (cardId) window.toggleQuestionCard(cardId, null);
      }
    });

    listEl.addEventListener('focusout', (e) => {
      const target = e.target;
      if (target && target.matches && target.matches('textarea[data-personal-note-uid]')) {
        notebookSavePersonalNoteFromTextarea(target, false);
      }
    });
  }
}

function appendNotebookPaginationButton(parentTarget, renderedCount, totalQuestions) {
  if (!parentTarget || renderedCount >= totalQuestions) return;
  const remaining = totalQuestions - renderedCount;
  const nextCount = Math.min(NOTEBOOK_PAGE_SIZE, remaining);

  const wrap = document.createElement('div');
  wrap.className = 'notebook-pagination-wrap';
  wrap.innerHTML = `
    <button type="button" class="btn-notebook-load-more" data-notebook-action="load-more">
      <i data-lucide="chevron-down" style="width:15px;height:15px;"></i>
      <span>Charger les ${nextCount} fiche${nextCount > 1 ? 's' : ''} suivante${nextCount > 1 ? 's' : ''} (${renderedCount}/${totalQuestions} affichées)</span>
    </button>
  `;
  parentTarget.appendChild(wrap);
}

export function renderNotebookModuleNav() {
  const navEl = document.getElementById('notebook-module-nav');
  if (!navEl) return;

  const availableModules = getAvailableModules();
  const activeModId = getActiveModuleId();

  if (availableModules.length === 0) {
    navEl.innerHTML = '';
    return;
  }

  const pillsHtml = availableModules.map(mod => {
    const isActive = mod.id === activeModId;
    const modNotesCount = typeof queueEngine.getModuleNoteCount === 'function'
      ? queueEngine.getModuleNoteCount(mod.id)
      : queueEngine.getRawReasoningNotes(mod.id).length;
    const modMistakesCount = queueEngine.getModuleMistakesCount(mod.id);
    const titleTooltip = `${mod.title} : ${modNotesCount} note${modNotesCount > 1 ? 's' : ''}, ${modMistakesCount} faute${modMistakesCount > 1 ? 's' : ''}`;
    return `
      <button type="button"
        class="notebook-module-pill ${isActive ? 'active' : ''}"
        data-notebook-module="${escapeHtml(mod.id)}"
        title="${escapeHtml(titleTooltip)}"
        aria-pressed="${isActive ? 'true' : 'false'}">
        <span class="notebook-module-pill-name">${escapeHtml(mod.shortTitle)}</span>
        <span class="notebook-module-pill-count">${modNotesCount}</span>
      </button>
    `;
  }).join('');

  const cycleBtnHtml = availableModules.length > 1 ? `
    <button type="button"
      class="notebook-module-cycle-btn"
      id="btn-notebook-cycle-module"
      title="Basculer rapidement vers le module suivant"
      aria-label="Basculer vers le module suivant">
      <i data-lucide="arrow-left-right" style="width:13px;height:13px;"></i>
    </button>
  ` : '';

  navEl.innerHTML = `
    <div class="notebook-module-pills-wrap">
      ${pillsHtml}
    </div>
    ${cycleBtnHtml}
  `;

  navEl.querySelectorAll('[data-notebook-module]').forEach(btn => {
    btn.onclick = () => {
      const targetModId = btn.getAttribute('data-notebook-module');
      if (targetModId && targetModId !== getActiveModuleId()) {
        switchToModule(targetModId);
      }
    };
  });

  const cycleBtn = document.getElementById('btn-notebook-cycle-module');
  if (cycleBtn) {
    cycleBtn.onclick = () => {
      const currentIdx = availableModules.findIndex(m => m.id === getActiveModuleId());
      const nextMod = availableModules[(currentIdx + 1) % availableModules.length];
      if (nextMod && nextMod.id !== getActiveModuleId()) {
        switchToModule(nextMod.id);
      }
    };
  }

  refreshLucide(navEl);
}

export function renderNotebookUI(filterText = '', options = {}) {
  notebookBindDelegatedEvents();
  notebookSyncClearSearchBtn();
  notebookSyncStatusFilterUI();

  if (!options || !options.preserveLimit) {
    notebookVisibleLimit = NOTEBOOK_PAGE_SIZE;
  }

  renderNotebookModuleNav();

  const container = document.getElementById('notebook-notes-list');
  if (!container) return;

  const activeModId = getActiveModuleId();
  const activeMod = getActiveModule();
  const activeModTitle = activeMod ? activeMod.title : 'Module';
  const activeModShort = activeMod ? activeMod.title.split('&')[0].split('(')[0].trim() : 'Module';

  const allNotes = queueEngine.getReasoningNotes(activeModId)
    .filter(n => n && (!n.questionUid || doesQuestionBelongToModule(n.questionUid, activeModId)));
  const defaultChapter = resolveDefaultChapterForModule();

  const getNoteChap = (n) => {
    if (n.chapterTitle) return n.chapterTitle;
    return defaultChapter;
  };

  const chapFilterSelect = document.getElementById('notebook-chapter-filter');
  if (chapFilterSelect) {
    const countsByChapter = new Map();
    allNotes.forEach(n => {
      const ch = getNoteChap(n);
      countsByChapter.set(ch, (countsByChapter.get(ch) || 0) + 1);
    });
    const existingChapters = Array.from(countsByChapter.keys()).sort((a, b) => a.localeCompare(b, 'fr'));
    const currentVal = notebookSelectedChapter;
    let optionsHtml = `<option value="">Tous les cours (${allNotes.length} notes)</option>`;
    existingChapters.forEach(c => {
      optionsHtml += `<option value="${escapeHtml(c)}" ${c === currentVal ? 'selected' : ''}>${escapeHtml(c)} (${countsByChapter.get(c)})</option>`;
    });
    chapFilterSelect.innerHTML = optionsHtml;
  }

  const sortSelect = document.getElementById('notebook-sort-by');
  if (sortSelect && sortSelect.value !== notebookSortBy) {
    sortSelect.value = notebookSortBy;
  }
  updateSortOrderButtonUI();

  const filtered = allNotes.filter(n => {
    const noteChap = getNoteChap(n);
    if (notebookSelectedChapter && noteChap !== notebookSelectedChapter) {
      return false;
    }
    if (!filterText) return true;
    const q = filterText.toLowerCase();
    const fullQ = notebookFindQuestion(n.questionUid);
    const optionsText = fullQ && fullQ.options ? fullQ.options.map(o => o.text).join(' ').toLowerCase() : '';
    const explanationText = (fullQ && fullQ.explanation ? fullQ.explanation.toLowerCase() : '') || (n.officialExplanation ? n.officialExplanation.toLowerCase() : '');
    const qText = (fullQ && fullQ.question ? fullQ.question.toLowerCase() : '') || (n.questionText ? n.questionText.toLowerCase() : '');
    const chapText = (fullQ && fullQ.chapterTitle ? fullQ.chapterTitle.toLowerCase() : '') || (n.chapterTitle ? n.chapterTitle.toLowerCase() : '');
    const personalNote = (typeof queueEngine.getPersonalNote === 'function' ? queueEngine.getPersonalNote(n.questionUid) : '').toLowerCase();

    return qText.includes(q) ||
      chapText.includes(q) ||
      personalNote.includes(q) ||
      (n.reasoningNote && n.reasoningNote.toLowerCase().includes(q)) ||
      (n.userAnswer && n.userAnswer.toLowerCase().includes(q)) ||
      optionsText.includes(q) ||
      explanationText.includes(q);
  });

  const views = getDomViews();
  const summaryBar = document.getElementById('notebook-summary-bar');
  const groupedChapters = groupNotesByChapterAndQuestion(filtered);

  if (groupedChapters.length === 0) {
    if (summaryBar) summaryBar.style.display = 'none';
    const hasFilterActive = Boolean(filterText || notebookSelectedChapter || notebookStatusFilter !== 'all');
    container.innerHTML = `
      <div style="text-align:center;padding:40px;color:var(--text-dim);">
        <i data-lucide="book-marked" style="width:36px;height:36px;margin:0 auto 10px;display:block;"></i>
        ${hasFilterActive
          ? `Aucune note ne correspond à vos filtres actuels dans le module <strong>${escapeHtml(activeModShort)}</strong>.`
          : `Aucune note ni faute enregistrée pour le module <strong>${escapeHtml(activeModTitle)}</strong> pour le moment. Vos futures erreurs dans ce module seront automatiquement analysées et regroupées ici !`}
      </div>
    `;
    refreshLucide(views.notebook || container);
    return;
  }

  const totalQuestions = groupedChapters.reduce((sum, g) => sum + g.totalQuestions, 0);
  const totalNotes = groupedChapters.reduce((sum, g) => sum + g.totalNotes, 0);
  const totalMistakesSum = groupedChapters.reduce((sum, g) => sum + g.chapterTotalMistakes, 0);

  if (summaryBar) {
    summaryBar.style.display = 'flex';
    summaryBar.innerHTML = `
      <span class="notebook-stat-summary">
        <span class="notebook-active-mod-badge">${escapeHtml(activeModShort)}</span>
        <strong>${totalQuestions}</strong> question${totalQuestions > 1 ? 's' : ''} (${totalNotes} analyse${totalNotes > 1 ? 's' : ''} • <strong class="text-rose-soft">${totalMistakesSum}</strong> faute${totalMistakesSum > 1 ? 's' : ''}) • Tri : <strong class="text-cyan">${escapeHtml(getSortSummaryLabel())}</strong>
      </span>
      <button type="button" class="notebook-toggle-all-btn" id="btn-notebook-toggle-all" title="Tout replier ou tout déplier">
        <i data-lucide="chevrons-up-down" style="width:14px;height:14px;"></i>
        <span id="btn-toggle-all-chapters-text">Tout replier</span>
      </button>
    `;
    const toggleAllBtn = document.getElementById('btn-notebook-toggle-all');
    if (toggleAllBtn) {
      toggleAllBtn.onclick = () => window.toggleAllChapters();
    }
    refreshLucide(summaryBar);
  }

  container.innerHTML = '';
  const useFragment = typeof document !== 'undefined' &&
    typeof document.createDocumentFragment === 'function' &&
    typeof DocumentFragment !== 'undefined';
  const batchTarget = useFragment ? document.createDocumentFragment() : container;
  let renderedQuestionsCount = 0;

  if (notebookViewMode === 'flat') {
    const allFlatQuestions = [];
    groupedChapters.forEach(g => {
      allFlatQuestions.push(...g.questions);
    });
    allFlatQuestions.sort((a, b) => compareQuestions(a, b, notebookSortBy, notebookSortOrder));

    const visibleFlat = allFlatQuestions.slice(0, notebookVisibleLimit);
    visibleFlat.forEach((q, qIdx) => {
      const cardHtml = renderQuestionCard(q, 'flat', qIdx, qIdx + 1);
      const tempDiv = document.createElement('div');
      tempDiv.innerHTML = cardHtml;
      if (tempDiv.firstElementChild) batchTarget.appendChild(tempDiv.firstElementChild);
    });
    renderedQuestionsCount = visibleFlat.length;
  } else {
    let remainingBudget = notebookVisibleLimit;
    notebookLazyGroupRenderers.clear();
    const shouldAutoCollapseChapters = groupedChapters.length > 3 && !filterText && !notebookSelectedChapter;

    for (let gIdx = 0; gIdx < groupedChapters.length; gIdx++) {
      if (remainingBudget <= 0) break;

      const g = groupedChapters[gIdx];
      const visibleChapQuestions = g.questions.slice(0, remainingBudget);
      remainingBudget -= visibleChapQuestions.length;
      renderedQuestionsCount += visibleChapQuestions.length;

      const chapterGroupId = `chap_group_${gIdx}`;
      const startCollapsed = shouldAutoCollapseChapters && gIdx > 0;
      const chapterGroupEl = document.createElement('div');
      chapterGroupEl.className = startCollapsed ? 'notebook-chapter-group collapsed' : 'notebook-chapter-group';
      chapterGroupEl.id = chapterGroupId;

      const buildGroupQuestionsHtml = () => {
        let out = '';
        visibleChapQuestions.forEach((q, qIdx) => {
          out += renderQuestionCard(q, gIdx, qIdx, null);
        });
        return out;
      };

      let questionsHtml = '';
      if (startCollapsed) {
        notebookLazyGroupRenderers.set(chapterGroupId, buildGroupQuestionsHtml);
      } else {
        questionsHtml = buildGroupQuestionsHtml();
      }

      const mistakesCountBadge = g.chapterTotalMistakes > 0 ? `
        <span class="chapter-count-badge" style="background:rgba(239, 68, 68, 0.2);color:#fca5a5;border-color:rgba(239,68,68,0.4);" title="Total des fautes dans ce cours">
          ${g.chapterTotalMistakes} faute${g.chapterTotalMistakes > 1 ? 's' : ''}
        </span>
      ` : '';

      const partialLabel = visibleChapQuestions.length < g.totalQuestions
        ? `${visibleChapQuestions.length}/${g.totalQuestions}`
        : `${g.totalQuestions}`;

      const chapUidsAttr = escapeHtml(g.questions.map(q => q.questionUid).filter(Boolean).join(','));

      chapterGroupEl.innerHTML = `
        <div class="notebook-chapter-header">
          <div class="notebook-chapter-title-wrap" role="button" tabindex="0" aria-expanded="${startCollapsed ? 'false' : 'true'}" data-notebook-action="toggle-chapter" data-group-id="${chapterGroupId}">
            <i data-lucide="folder-open" class="chapter-folder-icon"></i>
            <span class="notebook-chapter-title">${escapeHtml(g.chapterTitle)}</span>
            <span class="chapter-count-badge">${partialLabel} question${g.totalQuestions > 1 ? 's' : ''}</span>
            <span class="chapter-count-badge" style="background:rgba(0, 212, 255, 0.15);color:var(--cyan);border-color:rgba(0,212,255,0.35);">
              ${g.totalNotes} analyse${g.totalNotes > 1 ? 's' : ''} IA
            </span>
            ${mistakesCountBadge}
          </div>
          <div style="display:inline-flex;align-items:center;gap:8px;flex-shrink:0;">
            <button type="button" class="btn-note-action" data-notebook-action="drill-chapter" data-chapter-id="${escapeHtml(g.chapterId || '')}" data-chapter-title="${escapeHtml(g.chapterTitle)}" data-chapter-uids="${chapUidsAttr}" title="Lancer un drill ciblé sur ce cours">
              <i data-lucide="target" style="width:12px;height:12px;color:var(--emerald);"></i>
              <span>Driller ce cours</span>
            </button>
            <button type="button" class="btn-chapter-chevron-toggle" data-notebook-action="toggle-chapter" data-group-id="${chapterGroupId}" aria-label="Déplier ou replier ${escapeHtml(g.chapterTitle)}">
              <i data-lucide="chevron-down" class="chapter-chevron"></i>
            </button>
          </div>
        </div>
        <div class="notebook-chapter-body notebook-chapter-questions">
          ${questionsHtml}
        </div>
      `;

      batchTarget.appendChild(chapterGroupEl);
    }
  }

  appendNotebookPaginationButton(batchTarget, renderedQuestionsCount, totalQuestions);
  if (useFragment) {
    container.appendChild(batchTarget);
  }
  refreshLucide(views.notebook || container);
}

// ============================================================================
// SMART CHAPTER SELECTION MODAL
// ============================================================================
function computeChapterProgressMap() {
  const map = new Map();
  const questions = Array.isArray(appState.allQuestions) ? appState.allQuestions : [];
  const stats = queueEngine.stats || {};

  for (let i = 0; i < questions.length; i++) {
    const q = questions[i];
    if (!q || !q.chapterId) continue;
    let entry = map.get(q.chapterId);
    if (!entry) {
      entry = { total: 0, mastered: 0, mistakes: 0 };
      map.set(q.chapterId, entry);
    }
    entry.total += 1;
    const st = stats[q.uid];
    if (st) {
      if (st.done) entry.mastered += 1;
      if (st.mistakes > 0) entry.mistakes += st.mistakes;
    }
  }
  return map;
}

function bindChaptersModalControls() {
  if (notebookChaptersModalBound || typeof document === 'undefined') return;
  notebookChaptersModalBound = true;

  const searchInput = document.getElementById('chapters-search-input');
  const clearBtn = document.getElementById('btn-clear-chapters-search');
  const presetUnfinishedBtn = document.getElementById('btn-chapters-preset-unfinished');
  const presetMistakesBtn = document.getElementById('btn-chapters-preset-mistakes');
  const presetStudiedBtn = document.getElementById('btn-chapters-preset-studied');

  const syncChaptersClearBtn = () => {
    if (clearBtn && searchInput) {
      clearBtn.style.display = (searchInput.value || '').trim().length > 0 ? 'inline-flex' : 'none';
    }
  };

  if (searchInput) {
    searchInput.addEventListener('input', syncChaptersClearBtn);
  }

  if (clearBtn && searchInput) {
    clearBtn.addEventListener('click', () => {
      searchInput.value = '';
      syncChaptersClearBtn();
      document.querySelectorAll('.chapter-select-item').forEach(item => {
        item.style.display = 'flex';
      });
      searchInput.focus?.();
    });
  }

  if (presetUnfinishedBtn) {
    presetUnfinishedBtn.addEventListener('click', () => {
      const items = document.querySelectorAll('.chapter-select-item');
      let count = 0;
      items.forEach(item => {
        const shouldSelect = item.dataset.unfinished === '1';
        const cb = item.querySelector?.('input');
        if (cb) cb.checked = shouldSelect;
        item.classList.toggle('checked', shouldSelect);
        if (shouldSelect) count++;
      });
      showAppToast(
        count > 0
          ? `${count} chapitre${count > 1 ? 's' : ''} non terminé${count > 1 ? 's' : ''} sélectionné${count > 1 ? 's' : ''}.`
          : 'Tous les chapitres sont déjà terminés !',
        count > 0 ? 'info' : 'success'
      );
    });
  }

  if (presetMistakesBtn) {
    presetMistakesBtn.addEventListener('click', () => {
      const items = document.querySelectorAll('.chapter-select-item');
      let count = 0;
      items.forEach(item => {
        const shouldSelect = item.dataset.hasMistakes === '1';
        const cb = item.querySelector?.('input');
        if (cb) cb.checked = shouldSelect;
        item.classList.toggle('checked', shouldSelect);
        if (shouldSelect) count++;
      });
      showAppToast(
        count > 0
          ? `${count} chapitre${count > 1 ? 's' : ''} avec fautes sélectionné${count > 1 ? 's' : ''}.`
          : 'Aucun chapitre avec fautes enregistrées dans ce module.',
        count > 0 ? 'info' : 'warning'
      );
    });
  }

  if (presetStudiedBtn) {
    presetStudiedBtn.addEventListener('click', () => {
      const items = document.querySelectorAll('.chapter-select-item');
      let count = 0;
      items.forEach(item => {
        const shouldSelect = item.dataset.hasChrono === '1';
        const cb = item.querySelector?.('input');
        if (cb) cb.checked = shouldSelect;
        item.classList.toggle('checked', shouldSelect);
        if (shouldSelect) count++;
      });
      syncToggleAllChaptersBtnLabel();
      showAppToast(
        count > 0
          ? `${count} cours fait${count > 1 ? 's' : ''} sélectionné${count > 1 ? 's' : ''}.`
          : 'Aucun cours avec chrono enregistré dans ce module.',
        count > 0 ? 'info' : 'warning'
      );
    });
  }
}

export function closeChaptersModal() {
  const modals = getDomModals();
  if (modals.chapters) {
    closeModal(modals.chapters);
  }
}

export function syncToggleAllChaptersBtnLabel() {
  const toggleBtn = document.getElementById('btn-toggle-all-chapters');
  if (!toggleBtn) return;
  const inputs = Array.from(document.querySelectorAll('.chapter-select-item input'));
  const allChecked = inputs.length > 0 && inputs.every(i => i.checked);
  toggleBtn.textContent = allChecked ? 'Tout décocher' : 'Tout cocher';
}

export function openChaptersModal() {
  bindChaptersModalControls();
  const container = document.getElementById('chapters-checkboxes-container');
  const modals = getDomModals();
  if (!container || !modals.chapters) return;
  container.innerHTML = '';

  const searchInput = document.getElementById('chapters-search-input');
  const clearBtn = document.getElementById('btn-clear-chapters-search');
  if (searchInput) searchInput.value = '';
  if (clearBtn) clearBtn.style.display = 'none';

  const selectedSet = new Set(queueEngine.selectedChapterIds);
  const progressMap = computeChapterProgressMap();
  const activeModId = getActiveModuleId();
  const lessonSummaries = (lessonTracker && typeof lessonTracker.getLessonSummaries === 'function')
    ? lessonTracker.getLessonSummaries(activeModId)
    : [];
  const studiedChapterIds = new Set();
  const studiedLessonTitles = new Set();
  lessonSummaries.forEach(s => {
    if (!s || (s.totalDurationSeconds || 0) <= 0) return;
    if (s.chapterId) studiedChapterIds.add(s.chapterId);
    if (s.lessonName) studiedLessonTitles.add(s.lessonName.trim().toLowerCase());
  });

  const useFragment = typeof document !== 'undefined' &&
    typeof document.createDocumentFragment === 'function' &&
    typeof DocumentFragment !== 'undefined';
  const batchTarget = useFragment ? document.createDocumentFragment() : container;

  appState.allChapters.forEach(chap => {
    const item = document.createElement('div');
    const isChecked = selectedSet.has(chap.id);
    const prog = progressMap.get(chap.id) || { total: chap.count || 0, mastered: 0, mistakes: 0 };
    const totalQ = prog.total || chap.count || 0;
    const masteredQ = prog.mastered || 0;
    const mistakesQ = prog.mistakes || 0;
    const pct = totalQ > 0 ? Math.round((masteredQ / totalQ) * 100) : 0;

    item.className = `chapter-select-item ${isChecked ? 'checked' : ''}`;
    item.dataset.chapId = chap.id;
    item.dataset.unfinished = masteredQ < totalQ ? '1' : '0';
    item.dataset.hasMistakes = mistakesQ > 0 ? '1' : '0';
    const normalizedTitle = (chap.title || '').trim().toLowerCase();
    const hasChrono = studiedChapterIds.has(chap.id) || (normalizedTitle && studiedLessonTitles.has(normalizedTitle));
    item.dataset.hasChrono = hasChrono ? '1' : '0';

    const mistakePill = mistakesQ > 0
      ? `<span class="chapter-count-badge" style="background:rgba(239,68,68,0.16);color:var(--rose);border-color:rgba(239,68,68,0.35);font-size:0.68rem;padding:1px 6px;">${mistakesQ} faute${mistakesQ > 1 ? 's' : ''}</span>`
      : '';

    item.innerHTML = `
      <div class="chapter-checkbox-wrap">
        <input type="checkbox" class="chapter-item-checkbox" ${isChecked ? 'checked' : ''}>
        <div class="chapter-item-body">
          <span class="chapter-item-title">${escapeHtml(chap.title)}</span>
          <div class="chapter-item-meta">
            <span>${masteredQ}/${totalQ} maîtrisées (${pct}%)</span>
            <div class="chapter-progress-track">
              <div class="chapter-progress-fill" style="width:${pct}%;background:${pct >= 100 ? 'var(--emerald)' : 'var(--cyan)'};"></div>
            </div>
            ${mistakePill}
          </div>
        </div>
      </div>
      <span class="chapter-item-count">${totalQ} QCM</span>
    `;

    const checkbox = item.querySelector('input');
    item.onclick = (e) => {
      if (e.target !== checkbox) checkbox.checked = !checkbox.checked;
      item.classList.toggle('checked', checkbox.checked);
      syncToggleAllChaptersBtnLabel();
    };

    batchTarget.appendChild(item);
  });

  if (useFragment) {
    container.appendChild(batchTarget);
  }

  openModal(modals.chapters, {
    initialFocusSelector: '#chapters-search-input',
    onClose: closeChaptersModal
  });
  syncToggleAllChaptersBtnLabel();
  refreshLucide(modals.chapters);
}

export function applyChapterSelection() {
  const selected = [];
  document.querySelectorAll('.chapter-select-item').forEach(item => {
    const checkbox = item.querySelector('input');
    if (checkbox && checkbox.checked) {
      selected.push(item.dataset.chapId);
    }
  });

  queueEngine.selectedChaptersUpdatedAt = Date.now();
  queueEngine.initSession(selected);
  closeChaptersModal();
  updateDashboardUI();
  appState.firebaseSyncService?.triggerAutoPush?.();
}

// ============================================================================
// NOTEBOOK JSON EXPORT CUSTOMIZER MODAL
// ============================================================================
let notebookExportModalBound = false;
let notebookExportCatalog = [];
let notebookExportState = {
  moduleIds: new Set(),
  chapterKeys: new Set(),
  statuses: new Set(['all']),
  types: new Set(NOTEBOOK_EXPORT_TYPES),
  chapterSearch: ''
};

function syncNotebookExportPillsUI() {
  const statusWrap = document.getElementById('notebook-export-status-pills');
  if (statusWrap) {
    statusWrap.querySelectorAll('[data-export-status]').forEach(btn => {
      const val = btn.getAttribute('data-export-status');
      const active = notebookExportState.statuses.has(val);
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  const typeWrap = document.getElementById('notebook-export-type-pills');
  if (typeWrap) {
    typeWrap.querySelectorAll('[data-export-type]').forEach(btn => {
      const val = btn.getAttribute('data-export-type');
      const active = notebookExportState.types.has(val);
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }
}

function getCurrentExportSelection() {
  return {
    moduleIds: Array.from(notebookExportState.moduleIds),
    chapterKeys: notebookExportState.chapterKeys,
    statuses: Array.from(notebookExportState.statuses),
    types: Array.from(notebookExportState.types)
  };
}

function updateNotebookExportPreview() {
  const summaryEl = document.getElementById('notebook-export-summary');
  const confirmBtn = document.getElementById('btn-confirm-notebook-export');
  const payload = buildNotebookExportPayload(getCurrentExportSelection());
  const { totalQuestions, totalAnalyses, totalChapters } = payload.summary;

  if (summaryEl) {
    if (totalQuestions === 0) {
      summaryEl.innerHTML = `<span class="notebook-export-empty-msg">Aucune question ne correspond à cette sélection.</span>`;
    } else {
      summaryEl.innerHTML = `
        <span>
          Sélection : <strong>${totalQuestions}</strong> question${totalQuestions > 1 ? 's' : ''}
          (${totalAnalyses} analyse${totalAnalyses > 1 ? 's' : ''} • ${totalChapters} cours)
        </span>
      `;
    }
  }
  if (confirmBtn) {
    confirmBtn.disabled = totalQuestions === 0;
  }
}

function renderNotebookExportChaptersList() {
  const listEl = document.getElementById('notebook-export-chapters-list');
  if (!listEl) return;

  const query = (notebookExportState.chapterSearch || '').trim().toLowerCase();
  const activeModules = notebookExportCatalog.filter(m => notebookExportState.moduleIds.has(m.moduleId));

  if (activeModules.length === 0) {
    listEl.innerHTML = `<div class="notebook-export-empty-hint">Cochez au moins un module pour afficher ses cours.</div>`;
    return;
  }

  let html = '';
  let visibleCount = 0;

  activeModules.forEach(mod => {
    const matchingChaps = mod.chapters.filter(ch =>
      !query || ch.chapterTitle.toLowerCase().includes(query)
    );
    if (matchingChaps.length === 0) return;

    if (activeModules.length > 1) {
      html += `<div class="notebook-export-module-divider">${escapeHtml(mod.shortTitle)}</div>`;
    }

    matchingChaps.forEach(ch => {
      visibleCount += 1;
      const checked = notebookExportState.chapterKeys.has(ch.chapterKey);
      html += `
        <label class="notebook-export-chap-item ${checked ? 'checked' : ''}">
          <input type="checkbox" class="notebook-export-chap-cb" data-chapter-key="${escapeHtml(ch.chapterKey)}" ${checked ? 'checked' : ''}>
          <span class="notebook-export-chap-title">${escapeHtml(ch.chapterTitle)}</span>
          <span class="notebook-export-chap-badge">${ch.totalQuestions} Q • ${ch.totalNotes} note${ch.totalNotes > 1 ? 's' : ''}</span>
        </label>
      `;
    });
  });

  if (visibleCount === 0) {
    html = `<div class="notebook-export-empty-hint">Aucun cours avec des notes ne correspond à votre recherche.</div>`;
  }

  listEl.innerHTML = html;
}

function renderNotebookExportModulesList() {
  const listEl = document.getElementById('notebook-export-modules-list');
  if (!listEl) return;

  listEl.innerHTML = notebookExportCatalog.map(mod => {
    const checked = notebookExportState.moduleIds.has(mod.moduleId);
    return `
      <label class="notebook-export-mod-item ${checked ? 'checked' : ''}">
        <input type="checkbox" class="notebook-export-mod-cb" data-module-id="${escapeHtml(mod.moduleId)}" ${checked ? 'checked' : ''}>
        <span class="notebook-export-mod-info">
          <span class="notebook-export-mod-name">${escapeHtml(mod.shortTitle)}</span>
          <span class="notebook-export-mod-meta">${mod.totalQuestions} Q • ${mod.totalNotes} note${mod.totalNotes > 1 ? 's' : ''}</span>
        </span>
      </label>
    `;
  }).join('');
}

export function closeNotebookExportModal() {
  const modal = document.getElementById('modal-notebook-export');
  if (modal) closeModal(modal);
}

export function openNotebookExportModal() {
  const modal = document.getElementById('modal-notebook-export');
  if (!modal) return;

  bindNotebookExportModalControls();
  notebookExportCatalog = getAvailableExportCatalog();

  const activeModId = getActiveModuleId();
  notebookExportState.moduleIds = new Set([activeModId]);
  notebookExportState.chapterKeys = new Set();
  const activeModEntry = notebookExportCatalog.find(m => m.moduleId === activeModId);
  if (activeModEntry) {
    activeModEntry.chapters.forEach(ch => {
      if (!notebookSelectedChapter || ch.chapterTitle === notebookSelectedChapter) {
        notebookExportState.chapterKeys.add(ch.chapterKey);
      }
    });
  }

  notebookExportState.statuses = new Set([notebookStatusFilter || 'all']);
  notebookExportState.types = new Set(NOTEBOOK_EXPORT_TYPES);
  notebookExportState.chapterSearch = '';

  const searchInput = document.getElementById('notebook-export-chapter-search');
  if (searchInput) searchInput.value = '';

  renderNotebookExportModulesList();
  renderNotebookExportChaptersList();
  syncNotebookExportPillsUI();
  updateNotebookExportPreview();

  openModal(modal, {
    initialFocusSelector: '#btn-close-notebook-export',
    onClose: closeNotebookExportModal
  });
  refreshLucide(modal);
}

function bindNotebookExportModalControls() {
  if (notebookExportModalBound || typeof document === 'undefined') return;
  const modal = document.getElementById('modal-notebook-export');
  if (!modal) return;
  notebookExportModalBound = true;

  document.getElementById('btn-close-notebook-export')?.addEventListener('click', closeNotebookExportModal);
  document.getElementById('btn-cancel-notebook-export')?.addEventListener('click', closeNotebookExportModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeNotebookExportModal();
  });

  const modulesList = document.getElementById('notebook-export-modules-list');
  modulesList?.addEventListener('change', (e) => {
    const cb = e.target;
    if (!cb || !cb.classList.contains('notebook-export-mod-cb')) return;
    const modId = cb.getAttribute('data-module-id');
    const modEntry = notebookExportCatalog.find(m => m.moduleId === modId);
    if (cb.checked) {
      notebookExportState.moduleIds.add(modId);
      modEntry?.chapters.forEach(ch => notebookExportState.chapterKeys.add(ch.chapterKey));
    } else {
      notebookExportState.moduleIds.delete(modId);
      modEntry?.chapters.forEach(ch => notebookExportState.chapterKeys.delete(ch.chapterKey));
    }
    cb.closest('.notebook-export-mod-item')?.classList.toggle('checked', cb.checked);
    renderNotebookExportChaptersList();
    updateNotebookExportPreview();
  });

  const chaptersList = document.getElementById('notebook-export-chapters-list');
  chaptersList?.addEventListener('change', (e) => {
    const cb = e.target;
    if (!cb || !cb.classList.contains('notebook-export-chap-cb')) return;
    const key = cb.getAttribute('data-chapter-key');
    if (cb.checked) {
      notebookExportState.chapterKeys.add(key);
    } else {
      notebookExportState.chapterKeys.delete(key);
    }
    cb.closest('.notebook-export-chap-item')?.classList.toggle('checked', cb.checked);
    updateNotebookExportPreview();
  });

  document.getElementById('btn-export-select-all-modules')?.addEventListener('click', () => {
    notebookExportCatalog.forEach(m => {
      notebookExportState.moduleIds.add(m.moduleId);
      m.chapters.forEach(ch => notebookExportState.chapterKeys.add(ch.chapterKey));
    });
    renderNotebookExportModulesList();
    renderNotebookExportChaptersList();
    updateNotebookExportPreview();
  });

  document.getElementById('btn-export-deselect-all-modules')?.addEventListener('click', () => {
    notebookExportState.moduleIds.clear();
    notebookExportState.chapterKeys.clear();
    renderNotebookExportModulesList();
    renderNotebookExportChaptersList();
    updateNotebookExportPreview();
  });

  document.getElementById('btn-export-select-all-chapters')?.addEventListener('click', () => {
    const query = (notebookExportState.chapterSearch || '').trim().toLowerCase();
    notebookExportCatalog
      .filter(m => notebookExportState.moduleIds.has(m.moduleId))
      .forEach(m => {
        m.chapters.forEach(ch => {
          if (!query || ch.chapterTitle.toLowerCase().includes(query)) {
            notebookExportState.chapterKeys.add(ch.chapterKey);
          }
        });
      });
    renderNotebookExportChaptersList();
    updateNotebookExportPreview();
  });

  document.getElementById('btn-export-deselect-all-chapters')?.addEventListener('click', () => {
    const query = (notebookExportState.chapterSearch || '').trim().toLowerCase();
    notebookExportCatalog
      .filter(m => notebookExportState.moduleIds.has(m.moduleId))
      .forEach(m => {
        m.chapters.forEach(ch => {
          if (!query || ch.chapterTitle.toLowerCase().includes(query)) {
            notebookExportState.chapterKeys.delete(ch.chapterKey);
          }
        });
      });
    renderNotebookExportChaptersList();
    updateNotebookExportPreview();
  });

  document.getElementById('notebook-export-chapter-search')?.addEventListener('input', (e) => {
    notebookExportState.chapterSearch = e.target.value || '';
    renderNotebookExportChaptersList();
  });

  document.getElementById('notebook-export-status-pills')?.addEventListener('click', (e) => {
    const btn = e.target?.closest?.('[data-export-status]');
    if (!btn) return;
    const status = btn.getAttribute('data-export-status');
    if (status === 'all') {
      notebookExportState.statuses = new Set(['all']);
    } else {
      notebookExportState.statuses.delete('all');
      if (notebookExportState.statuses.has(status)) {
        notebookExportState.statuses.delete(status);
      } else {
        notebookExportState.statuses.add(status);
      }
      if (notebookExportState.statuses.size === 0) {
        notebookExportState.statuses.add('all');
      }
    }
    syncNotebookExportPillsUI();
    updateNotebookExportPreview();
  });

  document.getElementById('notebook-export-type-pills')?.addEventListener('click', (e) => {
    const btn = e.target?.closest?.('[data-export-type]');
    if (!btn) return;
    const type = btn.getAttribute('data-export-type');
    if (notebookExportState.types.has(type)) {
      if (notebookExportState.types.size > 1) {
        notebookExportState.types.delete(type);
      }
    } else {
      notebookExportState.types.add(type);
    }
    syncNotebookExportPillsUI();
    updateNotebookExportPreview();
  });

  document.getElementById('btn-confirm-notebook-export')?.addEventListener('click', () => {
    try {
      const payload = buildNotebookExportPayload(getCurrentExportSelection());
      if (!payload || payload.summary.totalQuestions === 0) {
        showAppToast('Aucune question à extraire pour cette sélection.', 'info');
        return;
      }
      const filename = downloadNotebookJsonFile(payload);
      closeNotebookExportModal();
      showAppToast(`📥 Extraction JSON téléchargée (${filename}) — ${payload.summary.totalQuestions} question(s).`, { type: 'success' });
    } catch (err) {
      console.error('Notebook export failed:', err);
      showAppToast('❌ Échec de l\'extraction JSON du carnet.', { type: 'error' });
    }
  });
}
