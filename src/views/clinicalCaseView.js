// ============================================================================
// Cas Cliniques & Moteur de Résolution Complète (Séquentiel & Déroulant)
// ============================================================================
import {
  appState,
  queueEngine,
  getEffectiveArenaQuestion,
  getClinicalModePreference,
  setClinicalModePreference,
  getDomViews,
  isQuickGesturesEnabled
} from '../state/appState.js';
import { geminiService, resolveAiModuleContext } from '../services/gemini.js';
import { studyTracker } from '../services/studyTracker.js';
import {
  escapeHtml,
  parseMarkdownInline,
  formatMedicalContent,
  formatReasoningNote,
  extractQuestionDateOrSession
} from '../utils/formatters.js';
import {
  refreshLucide,
  triggerMasteryConfetti,
  showAppToast,
  showConfirmModal,
  openModal,
  closeModal
} from '../utils/uiDialogs.js';
import {
  hasActiveTextSelection,
  closeSelectionTranslatePopover
} from '../utils/selectionTranslator.js';
import {
  createDoubleTapTracker,
  markQuestionTransition,
  evaluateOptionTapAction
} from '../utils/quickGestures.js';
import { updateArenaDailyBadge } from './dashboardView.js';
import { renderStatsUI } from './statsView.js';
import {
  renderQuestionMedia,
  getSavedAiExplanation,
  saveAiExplanationForQuestion,
  getAiCacheKey,
  renderArenaAiExplanation,
  renderOptionsList,
  loadNextArenaQuestion,
  applyOptionStatusBadge,
  updateArenaFlagButtonUI,
  updateArenaSessionHud,
  pushClinicalCaseToAnsweredHistory,
  updateHistoryNavUI,
  updateArenaChatContext,
  renderChatWelcome,
  renderPersonalNoteBox
} from './arenaView.js';

let clinicalDelegatedListenersBound = false;
let clinicalSummaryCounter = 0;

function clinicalEnsureDelegatedListeners() {
  if (clinicalDelegatedListenersBound || typeof document === 'undefined' || typeof document.addEventListener !== 'function') {
    return;
  }
  clinicalDelegatedListenersBound = true;

  const scrollOptionTapTracker = createDoubleTapTracker({ maxDelayMs: 480, maxDistPx: 36 });
  let scrollDownPos = null;
  const recordScrollOptDown = (e) => {
    if (e && (e.button === undefined || e.button === 0) && e.target?.closest?.('[data-clinical-opt="true"]')) {
      scrollDownPos = { x: e.clientX || 0, y: e.clientY || 0 };
    }
  };
  document.addEventListener('pointerdown', recordScrollOptDown);
  document.addEventListener('mousedown', recordScrollOptDown);

  document.addEventListener('click', (e) => {
    const target = e.target;
    if (!target || typeof target.closest !== 'function') return;

    const elimBtn = target.closest('[data-clinical-eliminate="true"]');
    if (elimBtn) {
      e.stopPropagation();
      const qIdx = parseInt(elimBtn.getAttribute('data-q-idx'), 10);
      const letter = elimBtn.getAttribute('data-letter');
      if (Number.isFinite(qIdx) && letter) {
        toggleClinicalScrollOptionElimination(qIdx, letter);
      }
      return;
    }

    const optEl = target.closest('[data-clinical-opt="true"]');
    if (optEl) {
      if (hasActiveTextSelection()) {
        scrollOptionTapTracker.reset();
        return;
      }
      const qIdx = parseInt(optEl.getAttribute('data-q-idx'), 10);
      const letter = optEl.getAttribute('data-letter');
      if (Number.isFinite(qIdx) && letter) {
        const x = e.clientX || 0;
        const y = e.clientY || 0;
        const wasDrag = Boolean(scrollDownPos && Math.hypot(x - scrollDownPos.x, y - scrollDownPos.y) > 8);
        scrollDownPos = null;

        const tapAction = evaluateOptionTapAction({
          tracker: scrollOptionTapTracker,
          key: `${qIdx}:${letter}`,
          x,
          y,
          detail: e.detail,
          wasDrag,
          quickGesturesEnabled: isQuickGesturesEnabled()
        });
        if (tapAction === 'ignore') {
          e.stopPropagation();
          return;
        }
        if (tapAction === 'double') {
          ensureClinicalScrollOptionSelected(qIdx, letter);
          closeSelectionTranslatePopover({ clearSelection: true });
          e.stopPropagation();
          window.validateClinicalCardSubQuestion(qIdx);
          return;
        }

        window.toggleClinicalScrollOption(qIdx, letter);
      }
      // Sync active card visual highlight in scroll mode
      if (Number.isFinite(qIdx) && appState.clinicalRunState?.mode === 'scroll') {
        appState.clinicalRunState.currentIndex = qIdx;
        document.querySelectorAll('.clinical-card.is-active-step').forEach(el => el.classList.remove('is-active-step'));
        document.getElementById(`clinical-card-${qIdx}`)?.classList?.add('is-active-step');
      }
      return;
    }

    const clickedCard = target.closest('.clinical-card');
    if (clickedCard && appState.clinicalRunState?.mode === 'scroll') {
      const m = String(clickedCard.id || '').match(/^clinical-card-(\d+)$/);
      if (m) {
        const cardIdx = parseInt(m[1], 10);
        if (Number.isFinite(cardIdx)) {
          appState.clinicalRunState.currentIndex = cardIdx;
          document.querySelectorAll('.clinical-card.is-active-step').forEach(el => el.classList.remove('is-active-step'));
          clickedCard.classList.add('is-active-step');
        }
      }
    }

    const actionEl = target.closest('[data-clinical-action]');
    if (!actionEl) return;

    const action = actionEl.getAttribute('data-clinical-action');
    if (action === 'seq-step') {
      const delta = parseInt(actionEl.getAttribute('data-delta'), 10) || 0;
      window.navClinicalSequentialStep(delta);
    } else if (action === 'gen-subq-ai') {
      const force = actionEl.getAttribute('data-force') === 'true';
      window.requestClinicalSubQuestionAiExplanation(force);
    } else if (action === 'gen-card-ai') {
      const qIdx = parseInt(actionEl.getAttribute('data-q-idx'), 10);
      const force = actionEl.getAttribute('data-force') === 'true';
      if (Number.isFinite(qIdx)) window.requestClinicalCardAiExplanation(qIdx, force);
    } else if (action === 'validate-card') {
      const qIdx = parseInt(actionEl.getAttribute('data-q-idx'), 10);
      if (Number.isFinite(qIdx)) window.validateClinicalCardSubQuestion(qIdx);
    } else if (action === 'validate-all') {
      window.validateAllClinicalSubQuestions();
    }
  });

  document.addEventListener('contextmenu', (e) => {
    if (hasActiveTextSelection()) return;
    const target = e.target;
    if (!target || typeof target.closest !== 'function') return;
    const optEl = target.closest('[data-clinical-opt="true"]');
    if (!optEl) return;
    e.preventDefault();
    e.stopPropagation();
    const qIdx = parseInt(optEl.getAttribute('data-q-idx'), 10);
    const letter = optEl.getAttribute('data-letter');
    if (Number.isFinite(qIdx) && letter) {
      toggleClinicalScrollOptionElimination(qIdx, letter);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const target = e.target;
    if (!target || typeof target.closest !== 'function') return;
    if (target.closest('[data-clinical-eliminate="true"]')) return;
    const optEl = target.closest('[data-clinical-opt="true"]');
    if (optEl) {
      e.preventDefault();
      const qIdx = parseInt(optEl.getAttribute('data-q-idx'), 10);
      const letter = optEl.getAttribute('data-letter');
      if (Number.isFinite(qIdx) && letter) {
        window.toggleClinicalScrollOption(qIdx, letter);
      }
    }
  });

  document.addEventListener('input', (e) => {
    const target = e.target;
    if (!target || typeof target.getAttribute !== 'function') return;
    const idxAttr = target.getAttribute('data-clinical-croq-idx');
    if (idxAttr !== null && idxAttr !== '') {
      const qIdx = parseInt(idxAttr, 10);
      if (Number.isFinite(qIdx)) {
        window.onClinicalScrollCroqInput(qIdx, target.value || '');
      }
    }
  });
}

function toggleClinicalScrollOptionElimination(qIdx, letter) {
  const runState = appState.clinicalRunState;
  if (!appState.isClinicalRunActive || !runState) return;
  const subQ = runState.subQuestions[qIdx];
  if (!subQ || runState.cardEvaluations?.[subQ.uid]?.isPreCleaned) return;
  runState.currentIndex = qIdx;

  if (!runState.eliminatedOptions) runState.eliminatedOptions = {};
  if (!Array.isArray(runState.eliminatedOptions[subQ.uid])) {
    runState.eliminatedOptions[subQ.uid] = [];
  }

  const list = runState.eliminatedOptions[subQ.uid];
  const idx = list.indexOf(letter);
  if (idx === -1) {
    list.push(letter);
    // Eliminating a selected option deselects it cleanly
    const ans = runState.userAnswers[subQ.uid];
    if (ans && Array.isArray(ans.selectedLetters)) {
      const selIdx = ans.selectedLetters.indexOf(letter);
      if (selIdx !== -1) ans.selectedLetters.splice(selIdx, 1);
    }
  } else {
    list.splice(idx, 1);
  }
  renderClinicalScrollView();
}

export function getClinicalCaseSubQuestions(question) {
  if (!question || !question.clinical_case || !question.clinical_case.trim()) {
    return [];
  }
  const idStr = String(question.id || '');
  const idParts = idStr.split('.');
  const casePrefix = idParts.length > 1 ? idParts[0] : null;

  return appState.allQuestions.filter(item => {
    if (!item.clinical_case || !item.clinical_case.trim()) return false;
    if (question.chapterId && item.chapterId !== question.chapterId) return false;
    if (casePrefix) {
      const parts = String(item.id || '').split('.');
      if (parts[0] === casePrefix) return true;
    }
    return item.clinical_case.trim() === question.clinical_case.trim();
  }).sort((a, b) => {
    const aParts = String(a.id || '').split('.');
    const bParts = String(b.id || '').split('.');
    const aIdx = parseInt(aParts[1] || a.id, 10) || 0;
    const bIdx = parseInt(bParts[1] || b.id, 10) || 0;
    return aIdx - bIdx;
  });
}

export function buildClinicalCaseContext(question) {
  if (!question) return null;

  const isCase = (appState.isClinicalRunActive && appState.clinicalRunState) || (question.clinical_case && question.clinical_case.trim().length > 0);
  if (!isCase) return null;

  const caseStatement = (appState.clinicalRunState ? appState.clinicalRunState.caseStatement : question.clinical_case) || '';
  const subQuestions = (appState.clinicalRunState ? appState.clinicalRunState.subQuestions : getClinicalCaseSubQuestions(question)) || [];

  if (subQuestions.length === 0) {
    return {
      isClinicalCase: true,
      casePrefix: String(question.id || '').split('.')[0] || '',
      caseStatement,
      currentNum: 1,
      totalCount: 1,
      chronologySummary: `Énoncé du cas clinique :\n"${caseStatement}"`
    };
  }

  let curIdx = 0;
  if (appState.isClinicalRunActive && appState.clinicalRunState) {
    curIdx = appState.clinicalRunState.currentIndex;
  } else {
    const found = subQuestions.findIndex(sq => sq.uid === question.uid || sq.id === question.id);
    curIdx = found !== -1 ? found : 0;
  }

  const activeCaseStatement = (subQuestions[curIdx]?.clinical_case || caseStatement || '').trim();

  const curNum = curIdx + 1;
  const totalCount = subQuestions.length;
  const casePrefix = appState.clinicalRunState ? appState.clinicalRunState.casePrefix : (String(question.id || '').split('.')[0] || '');

  const questionsUpToCurrent = subQuestions.slice(0, curIdx + 1);

  const lines = [];
  questionsUpToCurrent.forEach((sq, idx) => {
    const qNum = idx + 1;
    const isCurrent = idx === curIdx;
    const tag = isCurrent ? "➡️ [QUESTION ACTUELLE OÙ SE TROUVE L'ÉTUDIANT]" : `[Question ${qNum}/${totalCount}]`;
    const qStatement = sq.question || sq.statement || '';

    let userAnsText = 'Non renseignée';
    if (appState.clinicalRunState && appState.clinicalRunState.userAnswers && appState.clinicalRunState.userAnswers[sq.uid]) {
      const uAns = appState.clinicalRunState.userAnswers[sq.uid];
      userAnsText = uAns.isCroq ? (uAns.croqText || 'Vide') : (uAns.selectedLetters?.join(', ') || 'Vide');
    }

    const evalData = (appState.clinicalRunState && appState.clinicalRunState.cardEvaluations) ? appState.clinicalRunState.cardEvaluations[sq.uid] : null;

    let correctText = '';
    if (sq.is_croq) {
      correctText = sq.croq_answer || 'Réponse attendue';
    } else {
      const corOpts = (sq.options || []).filter(o => o.is_correct);
      correctText = corOpts.map(o => `${o.letter}) ${o.text}`).join(' ; ') || corOpts.map(o => o.letter).join(', ');
    }

    let optsText = '';
    if (!sq.is_croq && sq.options && sq.options.length > 0) {
      optsText = sq.options.map(o => `   ${o.letter}) ${o.text}`).join('\n');
    }

    const savedAi = getSavedAiExplanation(sq.uid, sq);
    let expText = 'Non fournie dans la base';
    if (sq.explanation && sq.explanation.trim()) {
      expText = sq.explanation.trim();
    } else if (savedAi && savedAi.note) {
      expText = `[Explication IA Flash générée] : ${savedAi.note.slice(0, 250)}...`;
    }

    lines.push(`
--- ${tag} : Question ${qNum} sur ${totalCount} ---
Énoncé : ${qStatement}
${optsText ? `Propositions :\n${optsText}` : 'Type : Question ouverte (CROQ)'}
${userAnsText !== 'Non renseignée' ? `Réponse fournie par l'étudiant : ${userAnsText} ${evalData ? (evalData.isCorrect ? '(Validée ✅)' : '(Inexacte ❌)') : ''}` : ''}
Bonne(s) réponse(s) officielle(s) : ${correctText}
Explication : ${expText}
`);
  });

  if (curIdx + 1 < totalCount) {
    lines.push(`\n[Note pédagogique : Le cas comporte ${totalCount} questions au total. L'étudiant est actuellement à l'étape ${curNum}/${totalCount}. Ne spoile pas les questions suivantes ${curNum + 1} à ${totalCount} sauf si l'étudiant pose une question directe sur la stratégie thérapeutique globale.]`);
  }

  return {
    isClinicalCase: true,
    casePrefix,
    caseStatement: activeCaseStatement,
    currentNum: curNum,
    totalCount,
    chronologySummary: lines.join('\n')
  };
}

export function updateClinicalUncleanedBadge(qOrSubQuestions) {
  const badge = document.getElementById('clinical-uncleaned-badge');
  const badgeText = document.getElementById('clinical-uncleaned-text');
  if (!badge || !badgeText) return;

  const subQuestions = Array.isArray(qOrSubQuestions)
    ? qOrSubQuestions
    : getClinicalCaseSubQuestions(qOrSubQuestions);
  const totalCount = subQuestions.length;

  if (totalCount > 1 && !appState.isClinicalRunActive) {
    const uncleanedCount = subQuestions.filter(sq => !(queueEngine?.stats?.[sq.uid]?.done)).length;
    badgeText.textContent = `${uncleanedCount}/${totalCount} à nettoyer`;
    badge.classList.toggle('is-all-cleaned', uncleanedCount === 0);
    badge.disabled = uncleanedCount === 0;
    badge.title = uncleanedCount === 0
      ? `Toutes les questions de ce cas clinique sont nettoyées (0/${totalCount} restante)`
      : `Lancer uniquement les ${uncleanedCount} question(s) à nettoyer sur ${totalCount} (les déjà nettoyées apparaîtront avec leur réponse)`;
    badge.style.display = 'inline-flex';
  } else {
    badge.style.display = 'none';
  }
}

export function updateClinicalCaseUI(q) {
  clinicalEnsureDelegatedListeners();
  const clinicalBox = document.getElementById('arena-clinical-case');
  const clinicalText = document.getElementById('arena-clinical-case-text');
  const subBadge = document.getElementById('arena-subquestion-badge');
  const subBadgeText = document.getElementById('arena-subquestion-badge-text');
  const btnAccordion = document.getElementById('btn-toggle-clinical-questions');
  const btnAccordionText = document.getElementById('btn-toggle-clinical-text');
  const accordionContainer = document.getElementById('arena-clinical-questions-accordion');

  appState.isClinicalAccordionOpen = false;
  if (btnAccordion) btnAccordion.classList.remove('is-open');
  if (accordionContainer) {
    accordionContainer.style.display = 'none';
    accordionContainer.innerHTML = '';
  }

  if (q && q.clinical_case && q.clinical_case.trim()) {
    if (clinicalText) clinicalText.innerHTML = formatMedicalContent(q.clinical_case.trim());
    if (clinicalBox) clinicalBox.style.display = 'block';

    const subQuestions = getClinicalCaseSubQuestions(q);
    const totalCount = subQuestions.length;

    const idParts = String(q.id || '').split('.');
    const caseNum = idParts.length > 1 ? idParts[0] : null;
    let subIdx = idParts.length > 1 ? parseInt(idParts[1], 10) : null;

    if ((subIdx === null || isNaN(subIdx)) && totalCount > 0) {
      const foundIdx = subQuestions.findIndex(sq => sq.uid === q.uid || sq.id === q.id);
      if (foundIdx !== -1) subIdx = foundIdx + 1;
    }

    if (subBadge && subBadgeText) {
      if (subIdx !== null && totalCount > 0) {
        const caseLabel = caseNum ? `Cas Clinique ${caseNum}` : 'Cas Clinique';
        subBadgeText.textContent = `${caseLabel} • Question ${subIdx}/${totalCount}`;
        subBadge.style.display = 'inline-flex';
      } else if (caseNum) {
        subBadgeText.textContent = `Cas Clinique ${caseNum}`;
        subBadge.style.display = 'inline-flex';
      } else {
        subBadge.style.display = 'none';
      }
    }

    if (btnAccordion && btnAccordionText) {
      if (totalCount > 1) {
        btnAccordion.style.display = 'inline-flex';
        btnAccordionText.textContent = `Voir les ${totalCount} questions du cas`;
      } else {
        btnAccordion.style.display = 'none';
      }
    }

    const btnStartCase = document.getElementById('btn-start-clinical-case');
    const btnStartCaseText = document.getElementById('btn-start-clinical-text');
    if (btnStartCase && btnStartCaseText) {
      if (totalCount > 1 && !appState.isClinicalRunActive) {
        btnStartCase.style.display = 'inline-flex';
        btnStartCaseText.textContent = `Résoudre le cas complet (${totalCount} Q)`;
      } else {
        btnStartCase.style.display = 'none';
      }
    }
    updateClinicalUncleanedBadge(subQuestions);
  } else {
    if (clinicalBox) clinicalBox.style.display = 'none';
    if (subBadge) subBadge.style.display = 'none';
    if (btnAccordion) btnAccordion.style.display = 'none';
    const btnStartCase = document.getElementById('btn-start-clinical-case');
    if (btnStartCase) btnStartCase.style.display = 'none';
    const uncleanedBadge = document.getElementById('clinical-uncleaned-badge');
    if (uncleanedBadge) uncleanedBadge.style.display = 'none';
  }
}

window.toggleClinicalQuestionsAccordion = function() {
  const currentQ = getEffectiveArenaQuestion();
  if (!currentQ || !currentQ.clinical_case) return;

  const accordionContainer = document.getElementById('arena-clinical-questions-accordion');
  const btnAccordion = document.getElementById('btn-toggle-clinical-questions');
  const btnAccordionText = document.getElementById('btn-toggle-clinical-text');
  if (!accordionContainer) return;

  appState.isClinicalAccordionOpen = !appState.isClinicalAccordionOpen;

  if (appState.isClinicalAccordionOpen) {
    const subQuestions = getClinicalCaseSubQuestions(currentQ);
    const totalCount = subQuestions.length;

    if (btnAccordion) btnAccordion.classList.add('is-open');
    if (btnAccordionText) btnAccordionText.textContent = `Masquer les questions (${totalCount})`;

    let html = '';
    subQuestions.forEach((sq, idx) => {
      const isCurrent = (sq.uid === currentQ.uid || sq.id === currentQ.id);
      const qNum = idx + 1;
      const opts = sq.options || [];

      let optionsHtml = '';
      if (sq.is_croq) {
        optionsHtml = `
          <div class="clinical-accordion-opt">
            <span class="clinical-accordion-opt-letter">📝</span>
            <span style="font-style:italic;color:var(--cyan);">Question à Réponse Ouverte et Courte (CROQ)</span>
          </div>
        `;
      } else if (opts.length > 0) {
        optionsHtml = `
          <div class="clinical-accordion-options">
            ${opts.map((opt, oIdx) => {
              const letter = opt.letter || String.fromCharCode(65 + oIdx);
              return `
                <div class="clinical-accordion-opt">
                  <span class="clinical-accordion-opt-letter">${escapeHtml(letter)}.</span>
                  <span class="clinical-accordion-opt-text">${parseMarkdownInline(opt.text || '')}</span>
                </div>
              `;
            }).join('')}
          </div>
        `;
      }

      html += `
        <div class="clinical-accordion-item ${isCurrent ? 'is-current' : ''}">
          <div class="clinical-accordion-header">
            <span class="clinical-accordion-qnum">
              <i data-lucide="help-circle" style="width:13px;height:13px;"></i>
              Question ${qNum} / ${totalCount}
            </span>
            ${isCurrent ? '<span class="clinical-accordion-tag-current">Question en cours</span>' : ''}
          </div>
          <div class="clinical-accordion-text">
            ${formatMedicalContent(sq.question || sq.statement)}
          </div>
          ${optionsHtml}
        </div>
      `;
    });

    accordionContainer.innerHTML = html;
    accordionContainer.style.display = 'flex';
    refreshLucide(accordionContainer);
  } else {
    const subQuestions = getClinicalCaseSubQuestions(currentQ);
    if (btnAccordion) btnAccordion.classList.remove('is-open');
    if (btnAccordionText) btnAccordionText.textContent = `Voir les ${subQuestions.length} questions du cas`;
    accordionContainer.style.display = 'none';
    accordionContainer.innerHTML = '';
  }
};

function getOfficialCorrectText(sq) {
  if (!sq) return '';
  if (sq.is_croq) return sq.croq_answer || '';
  return (sq.options || []).filter(o => o.is_correct).map(o => o.letter).join(', ');
}

function isSubQuestionAnswered(sq, ans) {
  if (!ans || !sq) return false;
  if (sq.is_croq) return Boolean(ans.croqText);
  return Boolean(ans.selectedLetters && ans.selectedLetters.length > 0);
}

export function updateClinicalRunBarUI() {
  const bar = document.getElementById('arena-clinical-run-bar');
  const track = document.getElementById('arena-clinical-progress-track');
  const fill = document.getElementById('arena-clinical-progress-fill');
  const titleText = document.getElementById('clinical-run-title-text');
  const counterText = document.getElementById('clinical-run-step-counter');
  const btnSeq = document.getElementById('btn-mode-sequential');
  const btnScroll = document.getElementById('btn-mode-scroll');
  const btnStartCase = document.getElementById('btn-start-clinical-case');
  const btnSnooze = document.getElementById('btn-snooze-question');

  if (!appState.isClinicalRunActive || !appState.clinicalRunState) {
    if (bar) bar.style.display = 'none';
    if (track) track.style.display = 'none';
    if (btnSnooze) btnSnooze.style.display = 'inline-flex';
    return;
  }

  if (bar) bar.style.display = 'flex';
  if (track) track.style.display = 'block';
  if (btnStartCase) btnStartCase.style.display = 'none';
  const uncleanedBadge = document.getElementById('clinical-uncleaned-badge');
  if (uncleanedBadge) uncleanedBadge.style.display = 'none';
  if (btnSnooze) btnSnooze.style.display = 'none';

  const runState = appState.clinicalRunState;
  const total = runState.subQuestions.length;
  const targetCount = runState.onlyUncleaned && Array.isArray(runState.targetUids)
    ? runState.targetUids.length
    : total;

  if (titleText) {
    titleText.textContent = runState.onlyUncleaned
      ? `Cas Clinique ${runState.casePrefix} • ${targetCount} Q à nettoyer / ${total}`
      : `Cas Clinique ${runState.casePrefix} (${total} Q)`;
  }

  if (btnSeq && btnScroll) {
    btnSeq.classList.toggle('active', runState.mode === 'sequential');
    btnScroll.classList.toggle('active', runState.mode === 'scroll');
  }

  if (runState.mode === 'sequential') {
    const cur = runState.currentIndex + 1;
    const curSubQ = runState.subQuestions[runState.currentIndex];
    const isPreCleaned = !!(curSubQ && runState.cardEvaluations?.[curSubQ.uid]?.isPreCleaned);
    if (counterText) {
      counterText.textContent = isPreCleaned
        ? `Question ${cur} / ${total} • Déjà nettoyée`
        : `Question ${cur} / ${total}`;
    }
    const pct = Math.round((cur / total) * 100);
    if (fill) fill.style.width = `${pct}%`;
  } else if (runState.onlyUncleaned) {
    const targetSet = new Set(runState.targetUids || []);
    const answeredTargetCount = runState.subQuestions.filter(
      sq => targetSet.has(sq.uid) && isSubQuestionAnswered(sq, runState.userAnswers[sq.uid])
    ).length;
    if (counterText) counterText.textContent = `${answeredTargetCount} / ${targetCount} à nettoyer répondue(s)`;
    const pct = targetCount > 0 ? Math.round((answeredTargetCount / targetCount) * 100) : 100;
    if (fill) fill.style.width = `${pct}%`;
  } else {
    const answeredCount = runState.subQuestions.filter(sq => isSubQuestionAnswered(sq, runState.userAnswers[sq.uid])).length;
    if (counterText) counterText.textContent = `${answeredCount} / ${total} répondue(s)`;
    const pct = Math.round((answeredCount / total) * 100);
    if (fill) fill.style.width = `${pct}%`;
  }

  refreshLucide(bar);
}

function launchClinicalCaseRun({ onlyUncleaned = false } = {}) {
  clinicalEnsureDelegatedListeners();
  const currentQ = getEffectiveArenaQuestion();
  if (!currentQ || !currentQ.clinical_case) return;

  const subQuestions = getClinicalCaseSubQuestions(currentQ);
  if (!subQuestions || subQuestions.length === 0) return;

  let targetUids = subQuestions.map(sq => sq.uid);
  let cleanedUids = [];
  let startIndex = 0;
  const cardEvaluations = {};

  if (onlyUncleaned) {
    targetUids = subQuestions
      .filter(sq => !(queueEngine?.stats?.[sq.uid]?.done))
      .map(sq => sq.uid);

    if (targetUids.length === 0) {
      showAppToast('Toutes les questions de ce cas clinique sont déjà nettoyées !', { type: 'info' });
      return;
    }

    const targetSet = new Set(targetUids);
    cleanedUids = subQuestions.filter(sq => !targetSet.has(sq.uid)).map(sq => sq.uid);
    const firstUncleanedIdx = subQuestions.findIndex(sq => targetSet.has(sq.uid));
    startIndex = firstUncleanedIdx >= 0 ? firstUncleanedIdx : 0;

    subQuestions.forEach(sq => {
      if (!targetSet.has(sq.uid)) {
        const correctText = getOfficialCorrectText(sq);
        cardEvaluations[sq.uid] = {
          isEvaluated: true,
          isCorrect: true,
          isPreCleaned: true,
          score: null,
          feedback: '',
          userText: correctText,
          correctText
        };
      }
    });
  }

  const idParts = String(currentQ.id || '').split('.');
  const casePrefix = idParts.length > 1 ? idParts[0] : (currentQ.id || '1');

  appState.isClinicalAccordionOpen = false;
  const accordionContainer = document.getElementById('arena-clinical-questions-accordion');
  const btnAccordion = document.getElementById('btn-toggle-clinical-questions');
  if (btnAccordion) btnAccordion.classList.remove('is-open');
  if (accordionContainer) accordionContainer.style.display = 'none';

  const preferredMode = getClinicalModePreference();
  const modCtx = resolveAiModuleContext(currentQ);
  appState.isClinicalRunActive = true;
  const fullCaseStatement = (subQuestions[subQuestions.length - 1]?.clinical_case || currentQ.clinical_case || '').trim();
  appState.clinicalRunState = {
    casePrefix,
    caseStatement: fullCaseStatement,
    chapterId: currentQ.chapterId || null,
    chapterTitle: currentQ.chapterTitle || modCtx.defaultChapter,
    subQuestions,
    currentIndex: startIndex,
    mode: preferredMode,
    onlyUncleaned,
    targetUids,
    cleanedUids,
    userAnswers: {},
    eliminatedOptions: {},
    cardEvaluations,
    startTime: Date.now()
  };

  const targetUidSet = new Set(targetUids);
  if (appState.selectedOptionIds.size > 0 && appState.currentQuestion && (!onlyUncleaned || targetUidSet.has(appState.currentQuestion.uid))) {
    const letters = [];
    document.querySelectorAll('.option-item.selected').forEach(el => {
      letters.push(el.dataset.letter);
    });
    if (letters.length > 0) {
      appState.clinicalRunState.userAnswers[appState.currentQuestion.uid] = {
        selectedLetters: letters.sort(),
        isCroq: false,
        croqText: ''
      };
    }
  }

  updateClinicalRunBarUI();
  markQuestionTransition();

  if (appState.clinicalRunState.mode === 'scroll') {
    renderClinicalScrollView();
    if (startIndex > 0) {
      focusClinicalScrollCard(startIndex);
    } else {
      const arenaEl = document.getElementById('view-arena');
      if (arenaEl) arenaEl.scrollIntoView({ behavior: 'auto', block: 'start' });
    }
  } else {
    renderClinicalSequentialView();
    const arenaEl = document.getElementById('view-arena');
    if (arenaEl) arenaEl.scrollIntoView({ behavior: 'auto', block: 'start' });
  }
}

window.startClinicalCaseRun = function() {
  launchClinicalCaseRun({ onlyUncleaned: false });
};

window.startClinicalUncleanedRun = function() {
  launchClinicalCaseRun({ onlyUncleaned: true });
};

window.switchClinicalRunMode = function(newMode) {
  if (!appState.isClinicalRunActive || !appState.clinicalRunState) return;
  if (appState.clinicalRunState.mode === newMode) return;

  if (appState.clinicalRunState.mode === 'sequential') {
    saveSequentialCurrentQuestionState();
  }

  appState.clinicalRunState.mode = newMode;
  setClinicalModePreference(newMode);
  updateClinicalRunBarUI();
  markQuestionTransition();

  if (newMode === 'scroll') {
    renderClinicalScrollView();
  } else {
    renderClinicalSequentialView();
  }
};

export function saveSequentialCurrentQuestionState() {
  const runState = appState.clinicalRunState;
  if (!runState) return;
  const subQ = runState.subQuestions[runState.currentIndex];
  if (!subQ) return;
  if (runState.cardEvaluations?.[subQ.uid]?.isPreCleaned) return;

  if (subQ.is_croq) {
    const val = document.getElementById('arena-croq-input')?.value?.trim() || '';
    if (val) {
      runState.userAnswers[subQ.uid] = {
        selectedLetters: [],
        isCroq: true,
        croqText: val
      };
    }
  } else {
    const letters = [];
    document.querySelectorAll('.option-item.selected').forEach(el => {
      letters.push(el.dataset.letter);
    });
    if (letters.length > 0) {
      runState.userAnswers[subQ.uid] = {
        selectedLetters: letters.sort(),
        isCroq: false,
        croqText: ''
      };
    }
  }
}

/**
 * Ensures the clinical sequential navigation bar (Précédente / Suivante) is mounted
 * at the top of the question area (before the subquestion badge / statement) and updated.
 */
function ensureClinicalSequentialStepper(labelText, curNum, total) {
  const anchor =
    document.getElementById('arena-subquestion-badge') ||
    document.getElementById('arena-question-text') ||
    document.getElementById('arena-default-actions');
  if (!anchor || !anchor.parentNode) return null;

  let stepperBar = document.getElementById('arena-clinical-sequential-stepper');
  if (!stepperBar) {
    stepperBar = document.createElement('div');
    stepperBar.id = 'arena-clinical-sequential-stepper';
    stepperBar.className = 'clinical-sequential-stepper-wrap';
    stepperBar.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:10px;margin:4px 0 12px;width:100%;';
  }
  if (stepperBar.nextSibling !== anchor) {
    anchor.parentNode.insertBefore(stepperBar, anchor);
  }
  stepperBar.style.display = 'flex';

  const isFirst = curNum <= 1;
  const isLast = curNum >= total;

  stepperBar.innerHTML = `
    <button type="button" class="btn-secondary" id="btn-clinical-prev-q" style="padding:8px 16px;font-size:0.78rem;gap:6px;" ${isFirst ? 'disabled' : ''} data-clinical-action="seq-step" data-delta="-1">
      <i data-lucide="chevron-left" style="width:14px;height:14px;"></i>
      <span>Précédente</span>
    </button>
    <div style="font-size:0.8rem;font-weight:700;color:var(--text-muted);font-family:var(--font-heading);">
      ${labelText}
    </div>
    <button type="button" class="btn-secondary" id="btn-clinical-next-q" style="padding:8px 16px;font-size:0.78rem;gap:6px;" ${isLast ? 'disabled' : ''} data-clinical-action="seq-step" data-delta="1">
      <span>Suivante</span>
      <i data-lucide="chevron-right" style="width:14px;height:14px;"></i>
    </button>
  `;

  return stepperBar;
}

function updateSequentialActionButtons(curNum, total) {
  const defaultActions = document.getElementById('arena-default-actions');
  const runState = appState.clinicalRunState;
  if (!defaultActions || !runState) return;

  const isLast = curNum === total;
  const stepperBar = ensureClinicalSequentialStepper(`${curNum} / ${total}`, curNum, total);

  const subQ = runState.subQuestions[runState.currentIndex];
  const evalData = runState.cardEvaluations ? runState.cardEvaluations[subQ?.uid] : null;
  const isAlreadyEvaluated = !!evalData;

  const btnSubmitAnswer = document.getElementById('btn-submit-answer');
  const btnSubmitCroq = document.getElementById('btn-submit-croq');
  const btnClinicalSave = document.getElementById('btn-clinical-save-next');
  const btnClinicalSaveText = document.getElementById('btn-clinical-save-text');

  if (btnClinicalSave) {
    if (isAlreadyEvaluated) {
      btnClinicalSave.style.display = 'none';
    } else {
      btnClinicalSave.style.display = 'inline-flex';
      const saveText = isLast ? 'Enregistrer & Bilan' : 'Enregistrer & Suivant';
      if (btnClinicalSaveText) btnClinicalSaveText.textContent = saveText;
      btnClinicalSave.title = isLast ? 'Enregistrer sans corriger et voir le bilan' : 'Enregistrer sans corriger et passer à la suivante';

      if (subQ?.is_croq) {
        const croqVal = document.getElementById('arena-croq-input')?.value?.trim() || '';
        btnClinicalSave.disabled = !croqVal;
      } else {
        btnClinicalSave.disabled = appState.selectedOptionIds.size === 0;
      }
    }
  }

  if (isAlreadyEvaluated) {
    const nextBtnText = isLast ? '🏁 Voir le Bilan Final' : 'Question suivante ➔';
    if (btnSubmitAnswer) {
      const span = btnSubmitAnswer.querySelector('span');
      if (span) span.textContent = nextBtnText;
      btnSubmitAnswer.disabled = false;
    }
    if (btnSubmitCroq) {
      const span = btnSubmitCroq.querySelector('span');
      if (span) span.textContent = nextBtnText;
      btnSubmitCroq.disabled = false;
    }
  } else {
    if (btnSubmitAnswer) {
      const span = btnSubmitAnswer.querySelector('span');
      if (span) span.textContent = 'Vérifier la réponse';
      btnSubmitAnswer.disabled = appState.selectedOptionIds.size === 0;
    }
    if (btnSubmitCroq) {
      const span = btnSubmitCroq.querySelector('span');
      if (span) span.textContent = 'Évaluer par IA (Gemini)';
      const croqVal = document.getElementById('arena-croq-input')?.value?.trim() || '';
      btnSubmitCroq.disabled = !croqVal;
    }
  }

  refreshLucide(stepperBar);
  if (btnClinicalSave) refreshLucide(btnClinicalSave);
}

window.navClinicalSequentialStep = function(delta) {
  if (appState.historyCursor >= 0) {
    const histEntry = appState.answeredHistory[appState.historyCursor];
    if (histEntry && histEntry.type === 'clinical_case' && Array.isArray(histEntry.subQuestions)) {
      const nextIdx = (histEntry.activeSubIndex || 0) + delta;
      if (nextIdx >= 0 && nextIdx < histEntry.subQuestions.length) {
        histEntry.activeSubIndex = nextIdx;
        renderClinicalCaseHistoryView(histEntry);
      }
      return;
    }
  }
  if (!appState.isClinicalRunActive || !appState.clinicalRunState) return;
  saveSequentialCurrentQuestionState();
  const nextIdx = appState.clinicalRunState.currentIndex + delta;
  if (nextIdx >= 0 && nextIdx < appState.clinicalRunState.subQuestions.length) {
    appState.clinicalRunState.currentIndex = nextIdx;
    renderClinicalSequentialView();
  }
};

function focusClinicalScrollCard(idx) {
  const runState = appState.clinicalRunState;
  if (!runState || !Array.isArray(runState.subQuestions)) return;
  const total = runState.subQuestions.length;
  if (total === 0) return;
  const safeIdx = Math.max(0, Math.min(total - 1, idx));
  runState.currentIndex = safeIdx;
  markQuestionTransition();
  if (typeof document.querySelectorAll === 'function') {
    document.querySelectorAll('.clinical-card.is-active-step').forEach(el => {
      el.classList.remove('is-active-step');
    });
  }
  const targetCard = document.getElementById(`clinical-card-${safeIdx}`);
  if (targetCard) {
    targetCard.classList?.add('is-active-step');
    if (typeof targetCard.scrollIntoView === 'function') {
      targetCard.scrollIntoView({ behavior: 'auto', block: 'center' });
    }
    if (!targetCard.getAttribute('tabindex')) {
      targetCard.setAttribute('tabindex', '-1');
    }
    targetCard.focus?.({ preventScroll: true });
  }
}

window.navClinicalScrollStep = function(delta) {
  const runState = appState.clinicalRunState;
  if (!appState.isClinicalRunActive || !runState || runState.mode !== 'scroll') return;
  const current = Number.isInteger(runState.currentIndex) ? runState.currentIndex : 0;
  focusClinicalScrollCard(current + delta);
};

window.saveAndAdvanceSequentialClinicalQuestion = function() {
  if (!appState.isClinicalRunActive || !appState.clinicalRunState || appState.clinicalRunState.mode !== 'sequential') return;
  saveSequentialCurrentQuestionState();

  const isLast = appState.clinicalRunState.currentIndex === appState.clinicalRunState.subQuestions.length - 1;
  if (isLast) {
    window.validateAllClinicalSubQuestions();
  } else {
    appState.clinicalRunState.currentIndex++;
    renderClinicalSequentialView();
  }
};

function renderClinicalExplanationArea(subQ, isCorrect, correctLettersStr = '') {
  const expBox = document.getElementById('arena-explanation-box');
  const expText = document.getElementById('arena-explanation-text');
  if (!expBox || !expText) return;

  const evalData = appState.clinicalRunState?.cardEvaluations ? appState.clinicalRunState.cardEvaluations[subQ.uid] : null;
  const isPreCleaned = !!evalData?.isPreCleaned;
  const correctStr = correctLettersStr || getOfficialCorrectText(subQ);
  let statusHeader;
  if (isPreCleaned) {
    const label = subQ.is_croq
      ? 'Question déjà nettoyée — Réponse attendue'
      : `Question déjà nettoyée — Réponse officielle (${escapeHtml(correctStr)})`;
    statusHeader = `<div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;color:#6ee7b7;font-weight:800;font-family:var(--font-heading);font-size:0.95rem;">
         <i data-lucide="check-circle-2" style="width:18px;height:18px;"></i>
         <span>${label}</span>
       </div>`;
  } else {
    statusHeader = isCorrect
      ? `<div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;color:#22c55e;font-weight:800;font-family:var(--font-heading);font-size:0.95rem;">
           <i data-lucide="check-circle" style="width:18px;height:18px;"></i>
           <span>Bonne réponse !</span>
         </div>`
      : `<div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;color:#ef4444;font-weight:800;font-family:var(--font-heading);font-size:0.95rem;">
           <i data-lucide="x-circle" style="width:18px;height:18px;"></i>
           <span>Réponse incorrecte (Bonne(s) réponse(s) : <strong>${escapeHtml(correctStr)}</strong>)</span>
         </div>`;
  }

  const hasOfficial = subQ.explanation && subQ.explanation.trim().length > 0;
  let expContent = '';
  if (hasOfficial) {
    expContent = `<div style="margin-bottom:10px;">${formatMedicalContent(subQ.explanation.trim())}</div>`;
  } else {
    expContent = `
      <div style="margin-bottom:10px;padding:10px 12px;background:rgba(255,255,255,0.03);border-radius:8px;border-left:3px solid var(--amber);">
        <div style="font-size:0.83rem;color:var(--text-muted);display:flex;align-items:center;gap:6px;">
          <i data-lucide="alert-circle" style="width:15px;height:15px;color:var(--amber);flex-shrink:0;"></i>
          <span><strong>Explication officielle manquante :</strong> Aucune justification n'est fournie dans la base pour cette question.</span>
        </div>
      </div>
    `;
  }

  let croqExtraHtml = '';
  if (subQ.is_croq && evalData) {
    if (evalData.feedback) {
      croqExtraHtml += `<div style="margin: 8px 0; padding: 10px; background: rgba(255,255,255,0.04); border-radius: 8px; font-size: 0.88rem; border-left: 3px solid var(--purple);"><strong>Feedback IA :</strong> ${escapeHtml(evalData.feedback)}</div>`;
    }
    if (subQ.croq_answer) {
      croqExtraHtml += `<div style="margin: 8px 0; font-size: 0.88rem; color: var(--text-muted);"><strong>Réponse attendue :</strong> ${escapeHtml(subQ.croq_answer)}</div>`;
    }
  }

  const savedAi = getSavedAiExplanation(subQ.uid, subQ);
  let aiBtnHtml = '';
  if (!savedAi || !savedAi.note) {
    aiBtnHtml = `
      <div style="margin-top:12px;padding-top:10px;border-top:1px solid rgba(255,255,255,0.08);display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
        <div style="font-size:0.8rem;color:var(--text-muted);display:flex;align-items:center;gap:6px;">
          <i data-lucide="sparkles" style="width:14px;height:14px;color:var(--cyan);"></i>
          <span>${hasOfficial ? "Besoin d'un raisonnement plus poussé ?" : 'Explication détaillée manquante :'}</span>
        </div>
        <button type="button" class="btn-ask-arena-ai" id="btn-gen-clinical-subq-ai" data-clinical-action="gen-subq-ai" data-force="false" style="padding:8px 16px;font-size:0.82rem;gap:6px;background:linear-gradient(135deg,rgba(0,212,255,0.18),rgba(147,51,234,0.22));border:1px solid var(--cyan);border-radius:8px;color:#ffffff;cursor:pointer;display:inline-flex;align-items:center;font-weight:700;">
          <i data-lucide="sparkles" style="width:13px;height:13px;color:var(--cyan);"></i>
          <span>${hasOfficial ? "Approfondir avec l'explication IA (Gemini Flash)" : "Générer l'explication IA (Gemini Flash)"}</span>
        </button>
      </div>
    `;
  } else {
    aiBtnHtml = `
      <div style="margin-top:10px;padding-top:8px;border-top:1px solid rgba(255,255,255,0.08);display:flex;align-items:center;justify-content:space-between;font-size:0.8rem;color:var(--cyan);">
        <span style="display:flex;align-items:center;gap:6px;">
          <i data-lucide="check-check" style="width:14px;height:14px;"></i> Explication IA complète disponible ci-dessous
        </span>
        <button type="button" data-clinical-action="gen-subq-ai" data-force="true" style="background:none;border:none;color:var(--text-muted);cursor:pointer;font-size:0.75rem;display:flex;align-items:center;gap:4px;">
          <i data-lucide="rotate-cw" style="width:12px;height:12px;"></i> Régénérer
        </button>
      </div>
    `;
  }

  expText.innerHTML = statusHeader + expContent + croqExtraHtml + aiBtnHtml;
  expBox.style.display = 'flex';

  renderArenaAiExplanation(subQ);
  refreshLucide(expBox);
}

window.requestClinicalSubQuestionAiExplanation = async function(forceRegen = false) {
  const runState = appState.clinicalRunState;
  if (!runState) return;
  const subQ = runState.subQuestions[runState.currentIndex];
  if (!subQ) return;
  const targetUid = subQ.uid;

  if (forceRegen) {
    delete appState.aiExplanationsCache[targetUid];
    try {
      localStorage.setItem(getAiCacheKey(), JSON.stringify(appState.aiExplanationsCache));
    } catch {}
    queueEngine.deleteReasoningNotesByQuestionUid(targetUid);
  }

  const aiBox = document.getElementById('arena-ai-explanation-box');
  const aiTextEl = document.getElementById('arena-ai-explanation-text');
  const modelTag = document.getElementById('arena-ai-model-tag');
  const regenBtn = document.getElementById('btn-arena-ai-regenerate');

  if (aiBox && aiTextEl) {
    aiBox.style.display = 'flex';
    if (regenBtn) regenBtn.style.display = 'none';
    aiTextEl.innerHTML = `
      <div class="reasoning-loader-wrap" style="padding:16px;text-align:center;">
        <i data-lucide="sparkles" class="spin" style="width:20px;height:20px;color:var(--cyan);margin-bottom:8px;"></i>
        <div style="font-size:0.88rem;color:var(--cyan);font-weight:600;">Génération de l'explication clinique IA complète (Gemini Flash)...</div>
        <div style="font-size:0.75rem;color:var(--text-dim);margin-top:4px;">Analyse du cas clinique complet, justification proposition par proposition et mémo concours.</div>
      </div>
    `;
    refreshLucide(aiBox);
    aiBox.scrollIntoView({ behavior: 'auto', block: 'nearest' });
  }

  const btnGen = document.getElementById('btn-gen-clinical-subq-ai');
  if (btnGen) {
    btnGen.disabled = true;
    btnGen.innerHTML = `<i data-lucide="loader" class="spin" style="width:14px;height:14px;"></i> <span>Génération IA en cours...</span>`;
    refreshLucide(btnGen);
  }

  try {
    const clinicalContext = buildClinicalCaseContext(subQ);
    const ans = runState.userAnswers[subQ.uid];
    const isCroq = !!subQ.is_croq;
    const selectedLetters = isCroq ? [] : (ans?.selectedLetters || []);
    const studentCroq = isCroq ? (ans?.croqText || '') : '';

    const reasoningObj = await geminiService.generateReasoningNote(
      subQ,
      selectedLetters,
      isCroq,
      studentCroq,
      clinicalContext
    );

    saveAiExplanationForQuestion(targetUid, reasoningObj.note, reasoningObj.modelUsed, subQ);
    if (runState.cardEvaluations && runState.cardEvaluations[targetUid]) {
      runState.cardEvaluations[targetUid].aiReasoning = reasoningObj.note;
    }

    const currentSubQ = runState.subQuestions[runState.currentIndex];
    if (currentSubQ && currentSubQ.uid === targetUid) {
      if (aiTextEl) aiTextEl.innerHTML = formatReasoningNote(reasoningObj.note);
      if (modelTag) modelTag.textContent = reasoningObj.modelUsed;
      if (regenBtn) {
        regenBtn.style.display = 'inline-flex';
        regenBtn.onclick = () => window.requestClinicalSubQuestionAiExplanation(true);
      }
      refreshLucide(aiBox);

      const evalData = runState.cardEvaluations[targetUid];
      renderClinicalExplanationArea(subQ, evalData ? evalData.isCorrect : true);
    }
  } catch (err) {
    console.error('Error generating clinical sub-question AI explanation:', err);
    if (aiTextEl) {
      aiTextEl.innerHTML = `
        <div style="color:var(--rose);padding:12px;font-size:0.85rem;">
          ⚠️ Erreur de génération : ${escapeHtml(err.message || 'Problème de connexion')}
          <div style="margin-top:8px;display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn-ask-arena-ai" data-clinical-action="gen-subq-ai" data-force="true">Réessayer</button>
          </div>
        </div>
      `;
      refreshLucide(aiBox);
    }
    if (btnGen) {
      btnGen.disabled = false;
      btnGen.innerHTML = `<i data-lucide="sparkles" style="width:13px;height:13px;"></i> <span>Réessayer la génération IA</span>`;
      refreshLucide(btnGen);
    }
  }
};

window.requestClinicalCardAiExplanation = async function(idx, forceRegen = false) {
  if (!appState.isClinicalRunActive || !appState.clinicalRunState) return;
  const runState = appState.clinicalRunState;
  const subQ = runState.subQuestions[idx];
  if (!subQ) return;
  const targetUid = subQ.uid;

  if (forceRegen) {
    delete appState.aiExplanationsCache[targetUid];
    try {
      localStorage.setItem(getAiCacheKey(), JSON.stringify(appState.aiExplanationsCache));
    } catch {}
    queueEngine.deleteReasoningNotesByQuestionUid(targetUid);
  }

  const btn = document.getElementById(`btn-card-ai-exp-${idx}`);
  if (btn) {
    btn.disabled = true;
    btn.innerHTML = `<i data-lucide="loader" class="spin" style="width:12px;height:12px;"></i> <span>Génération IA en cours...</span>`;
    refreshLucide(btn);
  }

  try {
    const clinicalContext = buildClinicalCaseContext(subQ);
    const ans = runState.userAnswers[subQ.uid];
    const isCroq = !!subQ.is_croq;
    const selectedLetters = isCroq ? [] : (ans?.selectedLetters || []);
    const studentCroq = isCroq ? (ans?.croqText || '') : '';

    const reasoningObj = await geminiService.generateReasoningNote(
      subQ,
      selectedLetters,
      isCroq,
      studentCroq,
      clinicalContext
    );

    saveAiExplanationForQuestion(targetUid, reasoningObj.note, reasoningObj.modelUsed, subQ);
    if (runState.cardEvaluations && runState.cardEvaluations[targetUid]) {
      runState.cardEvaluations[targetUid].aiReasoning = reasoningObj.note;
    }

    renderClinicalScrollView();
  } catch (err) {
    console.error('Error generating card AI explanation:', err);
    showAppToast(`⚠️ Erreur lors de la génération de l'explication IA : ${err.message || 'Problème de connexion'}`, { type: 'error' });
    if (btn) {
      btn.disabled = false;
      btn.innerHTML = `<i data-lucide="sparkles" style="width:12px;height:12px;"></i> <span>Réessayer la génération IA</span>`;
      refreshLucide(btn);
    }
  }
};

export function verifySequentialSubQuestion(subQ) {
  const runState = appState.clinicalRunState;
  if (!subQ || !runState) return;
  saveSequentialCurrentQuestionState();

  const ans = runState.userAnswers[subQ.uid] || { selectedLetters: [], isCroq: false, croqText: '' };
  const userLetters = (ans.selectedLetters || []).slice().sort();

  const correctOptions = (subQ.options || []).filter(o => o.is_correct);
  const correctLetters = correctOptions.map(o => o.letter).sort();

  const isCorrect = userLetters.length > 0 &&
    correctLetters.length === userLetters.length &&
    correctLetters.every((l, idx) => l === userLetters[idx]);

  runState.cardEvaluations[subQ.uid] = {
    isEvaluated: true,
    isCorrect,
    score: isCorrect ? 100 : 0,
    feedback: isCorrect ? 'Excellente réponse !' : 'Réponse inexacte.',
    userText: userLetters.join(', ') || 'Aucune',
    correctText: correctLetters.join(', ')
  };

  document.querySelectorAll('.option-item').forEach(el => {
    const letter = el.dataset.letter;
    const isSelected = userLetters.includes(letter);
    const isCor = correctLetters.includes(letter);

    el.classList.remove('selected');
    if (isSelected && !isCor) {
      el.classList.add('wrong-highlight');
      applyOptionStatusBadge(el, false, '✗ Votre choix');
    } else if (isCor) {
      el.classList.add('correct-highlight');
      applyOptionStatusBadge(el, true, '✓ VRAIE');
    } else {
      const elimBtn = el.querySelector?.('.btn-option-eliminate');
      if (elimBtn) elimBtn.style.display = 'none';
    }
  });

  const optionsContainer = document.getElementById('arena-options-container');
  if (optionsContainer) {
    optionsContainer.style.pointerEvents = 'auto';
    optionsContainer.classList?.add('is-answered-readonly');
  }

  renderClinicalExplanationArea(subQ, isCorrect, correctLetters.join(', '));

  const total = runState.subQuestions.length;
  const curNum = runState.currentIndex + 1;
  updateSequentialActionButtons(curNum, total);
  const views = getDomViews();
  refreshLucide(views.arena);
}

export async function verifySequentialCroqSubQuestion(subQ) {
  const runState = appState.clinicalRunState;
  if (!subQ || !runState) return;
  saveSequentialCurrentQuestionState();

  const ans = runState.userAnswers[subQ.uid];
  const userInput = ans ? ans.croqText : '';
  if (!userInput) {
    showAppToast('Veuillez saisir votre réponse avant de vérifier.', { type: 'warning' });
    return;
  }

  const btnSubmitCroq = document.getElementById('btn-submit-croq');
  if (btnSubmitCroq) {
    btnSubmitCroq.disabled = true;
    btnSubmitCroq.innerHTML = `<i data-lucide="loader" class="spin"></i> <span>Évaluation IA en cours...</span>`;
    refreshLucide(btnSubmitCroq);
  }

  let isCorrect = false;
  let score = null;
  let feedback = '';

  try {
    const evalResult = await geminiService.evaluateCroq(
      subQ.question || subQ.statement,
      runState.caseStatement,
      subQ.croq_answer,
      userInput,
      subQ
    );
    score = evalResult.score;
    feedback = evalResult.feedback;
    isCorrect = evalResult.isValid && score >= 75;
  } catch (err) {
    console.error('Error evaluating sequential CROQ:', err);
    isCorrect = false;
    feedback = 'Évaluation hors-ligne : réponse enregistrée.';
  }

  runState.cardEvaluations[subQ.uid] = {
    isEvaluated: true,
    isCorrect,
    score,
    feedback,
    userText: userInput,
    correctText: subQ.croq_answer
  };

  const croqInput = document.getElementById('arena-croq-input');
  if (croqInput) croqInput.disabled = true;

  renderClinicalExplanationArea(subQ, isCorrect);

  const total = runState.subQuestions.length;
  const curNum = runState.currentIndex + 1;
  updateSequentialActionButtons(curNum, total);
  const views = getDomViews();
  refreshLucide(views.arena);
}

export function renderClinicalSequentialView() {
  clinicalEnsureDelegatedListeners();
  const runState = appState.clinicalRunState;
  if (!appState.isClinicalRunActive || !runState) return;

  const scrollContainer = document.getElementById('arena-clinical-scroll-container');
  if (scrollContainer) scrollContainer.style.display = 'none';

  const optionsContainer = document.getElementById('arena-options-container');
  const croqContainer = document.getElementById('arena-croq-container');
  const defaultActions = document.getElementById('arena-default-actions');
  const successBanner = document.getElementById('arena-success-banner');
  const expBox = document.getElementById('arena-explanation-box');
  const aiBox = document.getElementById('arena-ai-explanation-box');
  const questionText = document.getElementById('arena-question-text');
  const mediaWrap = document.getElementById('arena-media-wrap');
  const subBadge = document.getElementById('arena-subquestion-badge');
  const subBadgeText = document.getElementById('arena-subquestion-badge-text');

  if (questionText) questionText.style.display = 'block';
  if (successBanner) successBanner.style.display = 'none';
  if (expBox) expBox.style.display = 'none';
  if (aiBox) aiBox.style.display = 'none';
  if (defaultActions) defaultActions.style.display = 'flex';

  const subQ = runState.subQuestions[runState.currentIndex];
  if (!subQ) return;

  markQuestionTransition();
  appState.currentQuestion = subQ;
  updateArenaFlagButtonUI(subQ);

  const clinicalTextEl = document.getElementById('arena-clinical-case-text');
  if (clinicalTextEl) {
    const stepCase = (subQ.clinical_case || runState.caseStatement || '').trim();
    if (stepCase) clinicalTextEl.innerHTML = formatMedicalContent(stepCase);
  }

  const total = runState.subQuestions.length;
  const curNum = runState.currentIndex + 1;
  if (subBadge && subBadgeText) {
    subBadgeText.textContent = `Cas Clinique ${runState.casePrefix} • Question ${curNum}/${total}`;
    subBadge.style.display = 'inline-flex';
  }

  if (questionText) questionText.innerHTML = formatMedicalContent(subQ.question || subQ.statement);

  if (mediaWrap) {
    if (subQ.media_urls && subQ.media_urls.length > 0) {
      mediaWrap.innerHTML = renderQuestionMedia(subQ.media_urls);
      mediaWrap.style.display = 'block';
    } else {
      mediaWrap.innerHTML = '';
      mediaWrap.style.display = 'none';
    }
  }

  const savedAns = runState.userAnswers[subQ.uid];
  const evalData = runState.cardEvaluations ? runState.cardEvaluations[subQ.uid] : null;
  const isAlreadyEvaluated = !!evalData;
  const isPreCleaned = !!evalData?.isPreCleaned;

  appState.selectedOptionIds.clear();

  const btnSubmitAnswer = document.getElementById('btn-submit-answer');
  const btnSubmitCroq = document.getElementById('btn-submit-croq');
  const shortcutHint = document.getElementById('keyboard-shortcuts-hint');

  if (subQ.is_croq) {
    if (optionsContainer) optionsContainer.style.display = 'none';
    if (croqContainer) croqContainer.style.display = 'flex';
    const croqInput = document.getElementById('arena-croq-input');
    if (croqInput) {
      croqInput.value = isPreCleaned
        ? (subQ.croq_answer || 'Question déjà nettoyée')
        : (isAlreadyEvaluated ? (evalData.userText || '') : (savedAns ? savedAns.croqText : ''));
      croqInput.disabled = isAlreadyEvaluated;
      croqInput.oninput = () => {
        const hasText = croqInput.value.trim().length > 0;
        const btnSave = document.getElementById('btn-clinical-save-next');
        if (btnSave && !isAlreadyEvaluated) btnSave.disabled = !hasText;
        if (btnSubmitCroq && !isAlreadyEvaluated) btnSubmitCroq.disabled = !hasText;
      };
    }
    if (btnSubmitAnswer) btnSubmitAnswer.style.display = 'none';
    if (btnSubmitCroq) btnSubmitCroq.style.display = 'flex';
    if (shortcutHint) shortcutHint.textContent = isPreCleaned
      ? `Mode Cas Clinique Séquentiel • CROQ déjà nettoyée (${curNum}/${total})`
      : `Mode Cas Clinique Séquentiel • CROQ (${curNum}/${total})`;

    if (isAlreadyEvaluated) {
      renderClinicalExplanationArea(subQ, evalData.isCorrect);
    }
  } else {
    if (croqContainer) croqContainer.style.display = 'none';
    if (optionsContainer) {
      optionsContainer.style.display = 'flex';
      optionsContainer.style.pointerEvents = 'auto';
      optionsContainer.classList?.toggle('is-answered-readonly', isAlreadyEvaluated);
    }
    if (btnSubmitAnswer) btnSubmitAnswer.style.display = 'flex';
    if (btnSubmitCroq) btnSubmitCroq.style.display = 'none';
    if (shortcutHint) shortcutHint.textContent = isPreCleaned
      ? `Mode Cas Clinique Séquentiel • Question ${curNum}/${total} (déjà nettoyée)`
      : `Mode Cas Clinique Séquentiel • Question ${curNum}/${total}`;

    renderOptionsList(subQ.options || []);
    if (optionsContainer) {
      optionsContainer.classList?.toggle('is-answered-readonly', isAlreadyEvaluated);
    }

    if (isAlreadyEvaluated) {
      const correctOptions = (subQ.options || []).filter(o => o.is_correct);
      const correctLetters = correctOptions.map(o => o.letter).sort();
      const userLetters = isPreCleaned ? [] : (savedAns?.selectedLetters || []).slice();

      document.querySelectorAll('.option-item').forEach(el => {
        const letter = el.dataset.letter;
        const isSelected = userLetters.includes(letter);
        const isCor = correctLetters.includes(letter);
        el.classList.remove('selected');
        if (isSelected && !isCor) {
          el.classList.add('wrong-highlight');
          applyOptionStatusBadge(el, false, '✗ Votre choix');
        } else if (isCor) {
          el.classList.add('correct-highlight');
          applyOptionStatusBadge(el, true, '✓ VRAIE');
        } else {
          const elimBtn = el.querySelector?.('.btn-option-eliminate');
          if (elimBtn) elimBtn.style.display = 'none';
        }
      });

      renderClinicalExplanationArea(subQ, evalData.isCorrect, correctLetters.join(', '));
    } else if (savedAns && savedAns.selectedLetters && savedAns.selectedLetters.length > 0) {
      document.querySelectorAll('.option-item').forEach(el => {
        if (savedAns.selectedLetters.includes(el.dataset.letter)) {
          appState.selectedOptionIds.add(el.dataset.optId);
          el.classList.add('selected');
          el.setAttribute?.('aria-checked', 'true');
        }
      });
    }
  }

  updateSequentialActionButtons(curNum, total);
  updateClinicalRunBarUI();
  const views = getDomViews();
  refreshLucide(views.arena);
}

export function renderClinicalScrollView() {
  clinicalEnsureDelegatedListeners();
  const runState = appState.clinicalRunState;
  if (!appState.isClinicalRunActive || !runState) return;

  const hideIds = [
    'arena-question-text',
    'arena-media-wrap',
    'arena-options-container',
    'arena-croq-container',
    'arena-default-actions',
    'arena-success-banner',
    'arena-explanation-box',
    'arena-ai-explanation-box',
    'arena-subquestion-badge',
    'arena-clinical-sequential-stepper',
    'arena-personal-note-box'
  ];
  hideIds.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.style.display = 'none';
  });

  const scrollContainer = document.getElementById('arena-clinical-scroll-container');
  if (!scrollContainer) return;
  scrollContainer.style.display = 'flex';

  const clinicalTextEl = document.getElementById('arena-clinical-case-text');
  if (clinicalTextEl) {
    const initialCase = (runState.subQuestions[0]?.clinical_case || runState.caseStatement || '').trim();
    if (initialCase) clinicalTextEl.innerHTML = formatMedicalContent(initialCase);
  }

  const total = runState.subQuestions.length;
  let cardsHtml = '';

  runState.subQuestions.forEach((sq, idx) => {
    const qNum = idx + 1;
    let progressiveCaseBannerHtml = '';
    if (idx > 0) {
      const prevCase = String(runState.subQuestions[idx - 1]?.clinical_case || '').trim();
      const curCase = String(sq.clinical_case || '').trim();
      if (curCase && curCase !== prevCase) {
        const deltaText = (prevCase && curCase.startsWith(prevCase))
          ? curCase.slice(prevCase.length).trim()
          : curCase;
        if (deltaText) {
          progressiveCaseBannerHtml = `
            <div class="clinical-case-box" style="margin:6px 0 2px;">
              <div class="clinical-case-title">
                <i data-lucide="stethoscope" style="width:13px;height:13px;"></i>
                <span>Suite de l'observation clinique (à partir de Q${qNum})</span>
              </div>
              <div>${formatMedicalContent(deltaText)}</div>
            </div>
          `;
        }
      }
    }
    const savedAns = runState.userAnswers[sq.uid] || { selectedLetters: [], isCroq: !!sq.is_croq, croqText: '' };
    const evalData = runState.cardEvaluations[sq.uid] || null;
    const isPreCleaned = !!evalData?.isPreCleaned;
    const eliminatedList = runState.eliminatedOptions?.[sq.uid] || [];

    let statusBadgeClass = 'unanswered';
    let statusBadgeText = 'Non répondue';

    if (isPreCleaned) {
      statusBadgeClass = 'pre-cleaned';
      statusBadgeText = '✅ Déjà nettoyée';
    } else if (evalData) {
      if (evalData.isCorrect) {
        statusBadgeClass = 'correct';
        statusBadgeText = '✅ Validée Juste';
      } else {
        statusBadgeClass = 'wrong';
        statusBadgeText = '❌ Validée Fausse';
      }
    } else if (isSubQuestionAnswered(sq, savedAns)) {
      statusBadgeClass = 'answered';
      statusBadgeText = '✏️ Répondue';
    }

    let cardExtraClass = '';
    if (isPreCleaned) {
      cardExtraClass = 'is-pre-cleaned';
    } else if (evalData) {
      cardExtraClass = evalData.isCorrect ? 'is-validated-correct' : 'is-validated-wrong';
    }

    let mediaHtml = '';
    if (sq.media_urls && sq.media_urls.length > 0) {
      mediaHtml = `<div style="margin-bottom:12px;">${renderQuestionMedia(sq.media_urls)}</div>`;
    }

    let bodyHtml = '';
    if (sq.is_croq) {
      const croqDisplayText = isPreCleaned ? (sq.croq_answer || 'Question déjà nettoyée') : (savedAns.croqText || '');
      bodyHtml = `
        <div class="croq-container" style="display:flex;">
          <textarea class="croq-textarea" id="clinical-scroll-croq-${idx}" placeholder="Saisissez votre réponse pour cette question..." ${isPreCleaned ? 'disabled' : `data-clinical-croq-idx="${idx}"`}>${escapeHtml(croqDisplayText)}</textarea>
        </div>
      `;
    } else {
      const opts = sq.options || [];
      bodyHtml = `
        <div class="clinical-card-options">
          ${opts.map((opt, oIdx) => {
            const letter = opt.letter || String.fromCharCode(65 + oIdx);
            const isSelected = !isPreCleaned && savedAns.selectedLetters && savedAns.selectedLetters.includes(letter);
            const isEliminated = !isPreCleaned && !evalData && eliminatedList.includes(letter);
            let optClass = 'clinical-card-opt-item';
            if (isSelected) optClass += ' selected';
            if (isEliminated) optClass += ' is-eliminated';

            let statusTag = '';
            if (evalData) {
              if (opt.is_correct) {
                optClass += ' correct-revealed';
                statusTag = '<span class="option-status-badge is-correct">✓ VRAIE</span>';
              } else if (isSelected && !opt.is_correct) {
                optClass += ' wrong-revealed';
                statusTag = '<span class="option-status-badge is-wrong">✗ Faux</span>';
              }
            }

            const elimBtnHtml = (!isPreCleaned && !evalData)
              ? `<button type="button" class="btn-option-eliminate" data-clinical-eliminate="true" data-q-idx="${idx}" data-letter="${escapeHtml(letter)}" aria-label="Éliminer la proposition ${escapeHtml(letter)}" aria-pressed="${isEliminated ? 'true' : 'false'}" title="Éliminer / rétablir (clic droit)">✕</button>`
              : '';

            const interactiveAttrs = isPreCleaned
              ? 'aria-disabled="true"'
              : `data-clinical-opt="true" data-q-idx="${idx}" data-letter="${escapeHtml(letter)}" tabindex="0" role="checkbox" aria-checked="${isSelected ? 'true' : 'false'}"`;

            return `
              <div class="${optClass}" ${interactiveAttrs}>
                <span class="clinical-card-opt-letter">${escapeHtml(letter)}</span>
                <span class="clinical-card-opt-text">${parseMarkdownInline(opt.text || '')}</span>
                ${statusTag}
                ${elimBtnHtml}
              </div>
            `;
          }).join('')}
        </div>
      `;
    }

    let feedbackHtml = '';
    if (evalData) {
      const fbClass = evalData.isCorrect ? 'correct' : 'wrong';
      const fbIcon = evalData.isCorrect ? 'check-circle' : 'alert-circle';
      const hasOfficial = sq.explanation && sq.explanation.trim().length > 0;
      let expText = hasOfficial ? formatMedicalContent(sq.explanation.trim()) : '';

      let croqDetailsHtml = '';
      if (sq.is_croq) {
        if (evalData.feedback) {
          croqDetailsHtml += `<div style="margin: 6px 0; padding: 8px 10px; background: rgba(255,255,255,0.04); border-radius: 6px; font-size: 0.84rem; border-left: 3px solid var(--purple);"><strong>Feedback IA :</strong> ${escapeHtml(evalData.feedback)}</div>`;
        }
        if (sq.croq_answer) {
          croqDetailsHtml += `<div style="margin: 6px 0; font-size: 0.84rem; color: var(--text-muted);"><strong>Réponse attendue :</strong> ${escapeHtml(sq.croq_answer)}</div>`;
        }
      } else if (!hasOfficial) {
        expText = `<span style="color:var(--amber);">⚠️ <em>Explication officielle non disponible dans la base.</em></span>`;
      }

      const savedAi = getSavedAiExplanation(sq.uid, sq);
      let aiNoteHtml = '';
      if (savedAi && savedAi.note) {
        aiNoteHtml = `
          <div class="clinical-card-ai-note">
            <div class="clinical-card-ai-header">
              <span class="clinical-card-ai-title">
                <i data-lucide="sparkles" style="width:13px;height:13px;color:var(--cyan);"></i> Explication IA complète (${escapeHtml(savedAi.modelUsed || 'Gemini Flash')})
              </span>
              <button type="button" class="btn-card-regen-ai" data-clinical-action="gen-card-ai" data-q-idx="${idx}" data-force="true" title="Régénérer l'explication IA" aria-label="Régénérer l'explication IA">
                <i data-lucide="rotate-cw" style="width:12px;height:12px;"></i>
              </button>
            </div>
            <div class="clinical-card-ai-body">
              ${formatReasoningNote(savedAi.note)}
            </div>
          </div>
        `;
      } else {
        aiNoteHtml = `
          <div style="margin-top:8px;padding-top:8px;border-top:1px dashed rgba(255,255,255,0.1);display:flex;justify-content:flex-end;">
            <button type="button" class="btn-card-gen-ai-exp" id="btn-card-ai-exp-${idx}" data-clinical-action="gen-card-ai" data-q-idx="${idx}" data-force="false">
              <i data-lucide="sparkles" style="width:12px;height:12px;"></i>
              <span>${hasOfficial ? "Approfondir avec l'explication IA (Flash)" : "Générer l'explication IA (Flash)"}</span>
            </button>
          </div>
        `;
      }

      const feedbackTitle = isPreCleaned
        ? (sq.is_croq ? 'Question déjà nettoyée — Réponse attendue' : `Question déjà nettoyée — Réponse officielle (${escapeHtml(evalData.correctText || getOfficialCorrectText(sq))})`)
        : (evalData.isCorrect ? 'Bonne réponse !' : 'Réponse incorrecte !');

      feedbackHtml = `
        <div class="clinical-card-feedback ${fbClass}">
          <div style="display:flex;align-items:center;gap:6px;font-weight:700;margin-bottom:4px;">
            <i data-lucide="${fbIcon}" style="width:14px;height:14px;"></i>
            <span>${feedbackTitle}</span>
          </div>
          ${expText ? `<div style="font-size:0.88rem;line-height:1.45;margin-bottom:4px;">${expText}</div>` : ''}
          ${croqDetailsHtml}
          ${aiNoteHtml}
        </div>
      `;
    }

    const cardActionsHtml = isPreCleaned ? '' : `
        <div class="clinical-card-actions">
          <button type="button" class="btn-clinical-card-validate" data-clinical-action="validate-card" data-q-idx="${idx}">
            <i data-lucide="check" style="width:13px;height:13px;"></i>
            <span>Vérifier cette question</span>
          </button>
        </div>`;

    cardsHtml += `
      ${progressiveCaseBannerHtml}
      <div class="clinical-card ${cardExtraClass}" id="clinical-card-${idx}" data-question-uid="${escapeHtml(sq.uid || '')}">
        <div class="clinical-card-header">
          <div class="clinical-card-qnum">
            <i data-lucide="help-circle" style="width:14px;height:14px;"></i>
            <span>Question ${qNum} / ${total}</span>
          </div>
          <span class="clinical-card-status-badge ${statusBadgeClass}" id="clinical-card-badge-${idx}">
            ${statusBadgeText}
          </span>
        </div>
        <div class="clinical-card-statement">
          ${formatMedicalContent(sq.question || sq.statement)}
        </div>
        ${mediaHtml}
        ${bodyHtml}
        ${cardActionsHtml}
        ${feedbackHtml}
      </div>
    `;
  });

  let masterInfoHtml;
  let masterBtnText;
  if (runState.onlyUncleaned) {
    const targetSet = new Set(runState.targetUids || []);
    const targetCount = targetSet.size;
    const cleanedCount = Math.max(0, total - targetCount);
    const answeredTargetCount = runState.subQuestions.filter(
      sq => targetSet.has(sq.uid) && isSubQuestionAnswered(sq, runState.userAnswers[sq.uid])
    ).length;
    masterInfoHtml = `<strong>${answeredTargetCount}/${targetCount}</strong> question(s) à nettoyer renseignée(s) <span style="opacity:0.75;">(${cleanedCount} déjà nettoyée(s))</span>`;
    masterBtnText = `Valider les ${targetCount} question(s) à nettoyer & Voir le Bilan`;
  } else {
    const answeredCount = runState.subQuestions.filter(sq => isSubQuestionAnswered(sq, runState.userAnswers[sq.uid])).length;
    masterInfoHtml = `<strong>${answeredCount}/${total}</strong> question(s) renseignée(s)`;
    masterBtnText = 'Valider tout le cas clinique & Voir le Bilan';
  }

  cardsHtml += `
    <div class="clinical-scroll-master-actions">
      <div class="clinical-scroll-master-info">
        <i data-lucide="target" style="width:16px;height:16px;color:var(--cyan);"></i>
        <span>${masterInfoHtml}</span>
      </div>
      <button type="button" class="btn-master-validate-case" id="btn-master-validate-case" data-clinical-action="validate-all">
        <i data-lucide="check-check" style="width:18px;height:18px;"></i>
        <span>${masterBtnText}</span>
      </button>
    </div>
  `;

  scrollContainer.innerHTML = cardsHtml;
  updateClinicalRunBarUI();
  refreshLucide(scrollContainer);
}

function updateClinicalScrollOptionSelection(qIdx, letter, { forceSelect = false } = {}) {
  const runState = appState.clinicalRunState;
  if (!appState.isClinicalRunActive || !runState) return;
  const subQ = runState.subQuestions[qIdx];
  if (!subQ || runState.cardEvaluations?.[subQ.uid]?.isPreCleaned) return;
  runState.currentIndex = qIdx;

  if (!runState.userAnswers[subQ.uid]) {
    runState.userAnswers[subQ.uid] = { selectedLetters: [], isCroq: false, croqText: '' };
  }

  // Selecting an eliminated option un-eliminates it
  const elimList = runState.eliminatedOptions?.[subQ.uid];
  if (Array.isArray(elimList)) {
    const eIdx = elimList.indexOf(letter);
    if (eIdx !== -1) elimList.splice(eIdx, 1);
  }

  const ans = runState.userAnswers[subQ.uid];
  const lIdx = ans.selectedLetters.indexOf(letter);
  if (lIdx === -1) {
    ans.selectedLetters.push(letter);
  } else if (!forceSelect) {
    ans.selectedLetters.splice(lIdx, 1);
  }
  ans.selectedLetters.sort();

  delete runState.cardEvaluations[subQ.uid];
  renderClinicalScrollView();
}

function ensureClinicalScrollOptionSelected(qIdx, letter) {
  updateClinicalScrollOptionSelection(qIdx, letter, { forceSelect: true });
}

window.toggleClinicalScrollOption = function(qIdx, letter) {
  if (hasActiveTextSelection()) return;
  updateClinicalScrollOptionSelection(qIdx, letter, { forceSelect: false });
};

window.onClinicalScrollCroqInput = function(qIdx, text) {
  const runState = appState.clinicalRunState;
  if (!appState.isClinicalRunActive || !runState) return;
  const subQ = runState.subQuestions[qIdx];
  if (!subQ || runState.cardEvaluations?.[subQ.uid]?.isPreCleaned) return;
  runState.currentIndex = qIdx;

  if (!runState.userAnswers[subQ.uid]) {
    runState.userAnswers[subQ.uid] = { selectedLetters: [], isCroq: true, croqText: '' };
  }
  runState.userAnswers[subQ.uid].croqText = text.trim();
  delete runState.cardEvaluations[subQ.uid];
  updateClinicalRunBarUI();
};

window.validateClinicalCardSubQuestion = async function(qIdx) {
  const runState = appState.clinicalRunState;
  if (!appState.isClinicalRunActive || !runState) return;
  const subQ = runState.subQuestions[qIdx];
  if (!subQ || runState.cardEvaluations?.[subQ.uid]?.isPreCleaned) return;
  runState.currentIndex = qIdx;

  const ans = runState.userAnswers[subQ.uid];
  if (!ans || (!ans.isCroq && ans.selectedLetters.length === 0) || (ans.isCroq && !ans.croqText)) {
    showAppToast('Veuillez sélectionner au moins une proposition ou rédiger votre réponse avant de vérifier cette question.', { type: 'warning' });
    return;
  }

  let isCorrect = false;
  let score = null;
  let feedback = '';

  if (subQ.is_croq) {
    try {
      const evalResult = await geminiService.evaluateCroq(
        subQ.question || subQ.statement,
        runState.caseStatement,
        subQ.croq_answer,
        ans.croqText,
        subQ
      );
      score = evalResult.score;
      feedback = evalResult.feedback;
      isCorrect = evalResult.isValid && score >= 75;
    } catch (err) {
      isCorrect = false;
      feedback = '';
    }
  } else {
    const correctOptions = (subQ.options || []).filter(o => o.is_correct);
    const correctLetters = correctOptions.map(o => o.letter).sort();
    const userLetters = (ans.selectedLetters || []).slice().sort();

    isCorrect = (correctLetters.length === userLetters.length) &&
      correctLetters.every((l, i) => l === userLetters[i]);
  }

  runState.cardEvaluations[subQ.uid] = {
    isEvaluated: true,
    isCorrect,
    score,
    feedback,
    userText: ans.isCroq ? ans.croqText : ans.selectedLetters.join(', '),
    correctText: subQ.is_croq ? subQ.croq_answer : (subQ.options || []).filter(o => o.is_correct).map(o => o.letter).join(', ')
  };

  renderClinicalScrollView();
};

window.validateAllClinicalSubQuestions = async function() {
  const runState = appState.clinicalRunState;
  if (!appState.isClinicalRunActive || !runState || appState.isValidatingCase) return;

  appState.isValidatingCase = true;

  try {
    if (runState.mode === 'sequential') {
      saveSequentialCurrentQuestionState();
    }

    const isOnlyUncleaned = !!(runState.onlyUncleaned && Array.isArray(runState.targetUids));
    const targetUidSet = isOnlyUncleaned ? new Set(runState.targetUids) : null;
    const targetEntries = runState.subQuestions
      .map((sq, idx) => ({ sq, displayNum: idx + 1 }))
      .filter(entry => !isOnlyUncleaned || targetUidSet.has(entry.sq.uid));
    const total = targetEntries.length;

    const unansweredCount = targetEntries.filter(({ sq }) => !isSubQuestionAnswered(sq, runState.userAnswers[sq.uid])).length;

    if (unansweredCount > 0) {
      const scopeLabel = isOnlyUncleaned ? 'parmi les questions à nettoyer' : 'dans ce cas clinique';
      const proceed = await showConfirmModal({
        title: 'Valider le cas clinique ?',
        message: `Il reste ${unansweredCount} question(s) sans réponse ${scopeLabel}. Les questions non répondues seront considérées comme fausses.\n\nSouhaitez-vous valider maintenant ?`,
        confirmLabel: isOnlyUncleaned ? 'Valider ces questions' : 'Valider le cas',
        isDanger: true
      });
      if (!proceed) return;
    }

    const masterBtn = document.getElementById('btn-master-validate-case');
    if (masterBtn) {
      masterBtn.disabled = true;
      masterBtn.innerHTML = `<i data-lucide="loader" class="spin"></i> <span>Évaluation du cas clinique en cours...</span>`;
      refreshLucide(masterBtn);
    }

    const results = [];
    const failedUids = [];
    const targetCaseUids = targetEntries.map(entry => entry.sq.uid);
    const preCleanedCount = isOnlyUncleaned ? (runState.cleanedUids?.length || 0) : 0;

    for (let i = 0; i < total; i++) {
      const { sq, displayNum } = targetEntries[i];
      const ans = runState.userAnswers[sq.uid] || { selectedLetters: [], isCroq: !!sq.is_croq, croqText: '' };
      let evalData = runState.cardEvaluations[sq.uid];

      if (!evalData) {
        let isCorrect = false;
        let score = null;
        let feedback = '';

        if (sq.is_croq) {
          if (ans.croqText) {
            try {
              const evalResult = await geminiService.evaluateCroq(
                sq.question || sq.statement,
                runState.caseStatement,
                sq.croq_answer,
                ans.croqText,
                sq
              );
              score = evalResult.score;
              feedback = evalResult.feedback;
              isCorrect = evalResult.isValid && score >= 75;
            } catch {
              isCorrect = false;
            }
          } else {
            isCorrect = false;
          }
        } else {
          const correctOptions = (sq.options || []).filter(o => o.is_correct);
          const correctLetters = correctOptions.map(o => o.letter).sort();
          const userLetters = (ans.selectedLetters || []).slice().sort();

          isCorrect = userLetters.length > 0 &&
            correctLetters.length === userLetters.length &&
            correctLetters.every((l, idx) => l === userLetters[idx]);
        }

        evalData = {
          isEvaluated: true,
          isCorrect,
          score,
          feedback,
          userText: sq.is_croq ? (ans.croqText || 'Aucune réponse') : (ans.selectedLetters.join(', ') || 'Aucune'),
          correctText: getOfficialCorrectText(sq)
        };
        runState.cardEvaluations[sq.uid] = evalData;
      }

      results.push({
        question: sq,
        displayNum,
        isCorrect: evalData.isCorrect,
        score: evalData.score,
        userAnswer: evalData.userText,
        correctAnswer: evalData.correctText
      });

      if (!evalData.isCorrect) {
        failedUids.push(sq.uid);
      }
    }

    const isAllCorrect = failedUids.length === 0;
    const correctCount = results.filter(r => r.isCorrect).length;

    let activeCreditedCount = 0;
    let alreadyMasteredCount = 0;
    const alreadyCleanedUids = [];

    targetCaseUids.forEach(uid => {
      const st = queueEngine.getQuestionStats(uid);
      if (st && st.done) {
        alreadyCleanedUids.push(uid);
      }
    });

    if (isAllCorrect) {
      const successResult = queueEngine.handleClinicalCaseSuccess(targetCaseUids);
      activeCreditedCount = successResult.activeCreditedCount || 0;
      alreadyMasteredCount = successResult.alreadyMasteredCount || 0;

      if (activeCreditedCount > 0) {
        queueEngine.incrementTodayCount(activeCreditedCount);
      }

      triggerMasteryConfetti();
    } else {
      queueEngine.handleClinicalCaseFailure(targetCaseUids, failedUids);
    }

    // Distribute elapsed case time across evaluated sub-questions and record ALL outcomes (true & false)
    const elapsedTotalSec = Math.max(1, Math.round((Date.now() - (runState.startTime || Date.now())) / 1000));
    const perQuestionSec = Math.max(1, Math.round(elapsedTotalSec / Math.max(1, total)));
    results.forEach(r => {
      studyTracker.recordAnswer(
        Boolean(r.isCorrect),
        runState.chapterId || r.question?.chapterId || null,
        r.question?.uid || null,
        perQuestionSec
      );
    });

    if (!appState.sessionStats) appState.sessionStats = { answered: 0, correct: 0 };
    appState.sessionStats.answered += total;
    appState.sessionStats.correct += correctCount;
    updateArenaSessionHud();

    updateArenaDailyBadge();
    if (appState.currentView === 'stats') renderStatsUI();
    appState.firebaseSyncService?.triggerAutoPush();

    const caseKey = `${runState.chapterId || ''}_${runState.casePrefix || ''}`;
    pushClinicalCaseToAnsweredHistory({
      caseKey,
      casePrefix: runState.casePrefix,
      caseStatement: runState.caseStatement,
      chapterId: runState.chapterId || null,
      chapterTitle: runState.chapterTitle,
      totalCount: total,
      correctCount,
      isAllCorrect,
      onlyUncleaned: isOnlyUncleaned,
      subQuestions: runState.subQuestions.map(sq => ({ ...sq })),
      userAnswers: JSON.parse(JSON.stringify(runState.userAnswers || {})),
      cardEvaluations: JSON.parse(JSON.stringify(runState.cardEvaluations || {})),
      synthesisNote: null,
      synthesisModelUsed: null
    });

    showClinicalCaseSummaryModal({
      isAllCorrect,
      totalCount: total,
      correctCount,
      failedUids,
      subQuestions: targetEntries.map(e => e.sq),
      results,
      casePrefix: runState.casePrefix,
      caseStatement: runState.caseStatement,
      chapterTitle: runState.chapterTitle,
      activeCreditedCount,
      alreadyMasteredCount,
      alreadyCleanedUids,
      onlyUncleaned: isOnlyUncleaned,
      preCleanedCount
    });
  } finally {
    appState.isValidatingCase = false;
  }
};

async function showClinicalCaseSummaryModal(summaryData) {
  const modal = document.getElementById('modal-clinical-case-summary');
  if (!modal) return;

  const summaryToken = String(++clinicalSummaryCounter);
  modal.dataset.summaryToken = summaryToken;

  const verdictBanner = document.getElementById('clinical-verdict-banner');
  const verdictIcon = document.getElementById('clinical-verdict-icon');
  const verdictTitle = document.getElementById('clinical-verdict-title');
  const verdictDesc = document.getElementById('clinical-verdict-desc');
  const srsTitle = document.getElementById('clinical-summary-srs-title');
  const srsDesc = document.getElementById('clinical-summary-srs-desc');
  const scoreBadge = document.getElementById('clinical-summary-score-badge');
  const itemsList = document.getElementById('clinical-summary-items-list');
  const aiBox = document.getElementById('clinical-summary-ai-box');
  const aiNote = document.getElementById('clinical-summary-ai-note');
  const aiModelTag = document.getElementById('clinical-summary-model-tag');

  const {
    isAllCorrect,
    totalCount,
    correctCount,
    results,
    casePrefix,
    caseStatement,
    chapterTitle,
    subQuestions,
    activeCreditedCount = 0,
    alreadyMasteredCount = 0,
    alreadyCleanedUids = [],
    onlyUncleaned = false,
    preCleanedCount = 0
  } = summaryData;

  if (isAllCorrect) {
    if (verdictBanner) verdictBanner.className = 'clinical-verdict-banner is-success';
    if (verdictIcon) verdictIcon.textContent = '🎉';
    if (verdictTitle) {
      verdictTitle.textContent = onlyUncleaned
        ? `Questions à nettoyer 100% Validées ! (${totalCount}/${totalCount})`
        : `Cas Clinique 100% Validé ! (${totalCount}/${totalCount})`;
    }
    if (verdictDesc) {
      verdictDesc.textContent = onlyUncleaned
        ? `Félicitations ! Les ${totalCount} question(s) à nettoyer ont été réussies sans faute (${preCleanedCount} déjà nettoyée(s) conservée(s) intactes).`
        : `Félicitations ! Toutes les ${totalCount} sous-questions ont été répondues sans aucune faute.`;
    }

    if (alreadyMasteredCount > 0) {
      if (srsTitle) srsTitle.textContent = `Progression : +${activeCreditedCount} question(s) ajoutée(s) au compteur du jour !`;
      if (srsDesc) srsDesc.textContent = `${activeCreditedCount} question(s) active(s) ont avancé dans leur répétition espacée (${alreadyMasteredCount} sous-question(s) étaient déjà définitivement nettoyées et ne sont pas recomptées).`;
    } else {
      if (srsTitle) srsTitle.textContent = `Progression Complète : +${totalCount} succès enregistrés !`;
      if (srsDesc) {
        srsDesc.textContent = onlyUncleaned
          ? `Les ${totalCount} question(s) à nettoyer ont avancé (+1 palier de répétition espacée) et ont été ajoutées à votre quota journalier.`
          : `Toutes les questions du cas ont avancé (+1 palier de répétition espacée) et ont été ajoutées à votre quota journalier.`;
      }
    }

    if (scoreBadge) {
      scoreBadge.textContent = `${totalCount}/${totalCount} (100%)`;
      scoreBadge.style.background = 'rgba(16,185,129,0.2)';
      scoreBadge.style.color = 'var(--emerald)';
    }

    if (aiBox) aiBox.style.display = 'none';
  } else {
    if (verdictBanner) verdictBanner.className = 'clinical-verdict-banner is-failure';
    if (verdictIcon) verdictIcon.textContent = '⚠️';
    if (verdictTitle) {
      verdictTitle.textContent = onlyUncleaned
        ? `Session à nettoyer Échouée (${correctCount}/${totalCount} justes — 0 créditée)`
        : `Cas Clinique Échoué (${correctCount}/${totalCount} justes — 0 créditée)`;
    }
    if (verdictDesc) {
      verdictDesc.textContent = onlyUncleaned
        ? `Règle stricte sur les ${totalCount} question(s) à nettoyer : une erreur invalide ce sous-groupe (${preCleanedCount} déjà nettoyée(s) restent intactes).`
        : "Règle stricte du Cas Clinique : une seule erreur invalide l'ensemble du cas. Aucune question n'est créditée.";
    }

    if (srsTitle) srsTitle.textContent = 'Pénalité SRS : Réapparition groupée dans 5 à 7 cartes';
    if (srsDesc) {
      srsDesc.textContent = onlyUncleaned
        ? "Les questions ratées ont été pénalisées. Seules les questions à nettoyer réapparaîtront groupées pour ancrer le raisonnement."
        : "Les questions ratées ont été pénalisées. L'intégralité du cas clinique réapparaîtra groupée pour ancrer le raisonnement.";
    }

    if (scoreBadge) {
      scoreBadge.textContent = `${correctCount}/${totalCount} (${totalCount - correctCount} faute(s))`;
      scoreBadge.style.background = 'rgba(239,68,68,0.2)';
      scoreBadge.style.color = 'var(--rose)';
    }

    if (aiBox && aiNote) {
      aiBox.style.display = 'block';
      aiNote.innerHTML = `
        <div class="reasoning-loader-wrap">
          <i data-lucide="sparkles" class="spin"></i>
          <span>Génération de la note de synthèse clinique consolidée par l'IA Flash...</span>
        </div>
      `;
      refreshLucide(aiBox);

      geminiService.generateClinicalCaseSynthesisNote(
        caseStatement,
        subQuestions,
        results,
        chapterTitle
      ).then(synthesisObj => {
        const targetQ = subQuestions[0] || {};
        saveAiExplanationForQuestion(
          targetQ.uid || `case_${casePrefix}`,
          synthesisObj.note,
          synthesisObj.modelUsed,
          targetQ
        );
        const histCase = appState.answeredHistory.find(
          h => h.type === 'clinical_case' && h.casePrefix === casePrefix && h.caseStatement === caseStatement
        );
        if (histCase) {
          histCase.synthesisNote = synthesisObj.note;
          histCase.synthesisModelUsed = synthesisObj.modelUsed;
          if (appState.historyCursor >= 0 && appState.answeredHistory[appState.historyCursor] === histCase) {
            renderClinicalCaseHistoryView(histCase);
          }
        }
        if (modal.style.display !== 'none' && modal.dataset.summaryToken === summaryToken) {
          aiNote.innerHTML = formatReasoningNote(synthesisObj.note);
          if (aiModelTag) aiModelTag.textContent = synthesisObj.modelUsed;
          refreshLucide(aiBox);
        }
      }).catch(err => {
        console.warn('AI synthesis failed:', err);
        if (modal.style.display !== 'none' && modal.dataset.summaryToken === summaryToken) {
          aiNote.innerHTML = `<div style="color:var(--rose);font-size:0.84rem;">⚠️ ${escapeHtml(err.message || 'Synthèse IA indisponible')}</div>`;
        }
      });
    }
  }

  let itemsHtml = '';
  results.forEach((r, idx) => {
    const isCor = r.isCorrect;
    const statusIcon = isCor ? 'check-circle' : 'x-circle';
    const statusColor = isCor ? 'var(--emerald)' : 'var(--rose)';
    const itemClass = isCor ? 'clinical-summary-item is-correct' : 'clinical-summary-item is-wrong';
    const wasAlreadyCleaned = isAllCorrect && alreadyCleanedUids.includes(r.question.uid);

    let tagHtml = '';
    if (isCor) {
      if (wasAlreadyCleaned) {
        tagHtml = `<span style="font-size:0.7rem;padding:2px 6px;border-radius:4px;background:rgba(255,255,255,0.08);color:var(--text-muted);margin-right:6px;">Déjà nettoyée</span>`;
      } else {
        tagHtml = `<span style="font-size:0.7rem;padding:2px 6px;border-radius:4px;background:rgba(16,185,129,0.18);color:var(--emerald);margin-right:6px;">+1 au jour</span>`;
      }
    }

    itemsHtml += `
      <div class="${itemClass}">
        <div class="clinical-summary-item-left">
          <i data-lucide="${statusIcon}" style="width:16px;height:16px;color:${statusColor};flex-shrink:0;"></i>
          <span class="clinical-summary-item-title">
            <strong>Q${r.displayNum || (idx + 1)} :</strong> ${escapeHtml(r.question.question || r.question.statement || '')}
          </span>
        </div>
        <div style="font-size:0.75rem;font-weight:700;color:${statusColor};white-space:nowrap;display:flex;align-items:center;">
          ${tagHtml}
          <span>${isCor ? 'Juste' : 'Faux'}</span>
        </div>
      </div>
    `;
  });

  if (itemsList) itemsList.innerHTML = itemsHtml;
  openModal(modal, {
    initialFocusSelector: '#btn-continue-after-clinical-summary',
    onClose: () => window.closeClinicalCaseSummaryModal()
  });
  refreshLucide(modal);
}

function teardownClinicalRunView() {
  appState.isClinicalRunActive = false;
  appState.clinicalRunState = null;
  appState.isEvaluating = false;
  appState.isValidatingCase = false;
  updateClinicalRunBarUI();

  const stepperBar = document.getElementById('arena-clinical-sequential-stepper');
  if (stepperBar) stepperBar.style.display = 'none';

  const btnClinicalSaveNext = document.getElementById('btn-clinical-save-next');
  if (btnClinicalSaveNext) btnClinicalSaveNext.style.display = 'none';

  const optionsContainer = document.getElementById('arena-options-container');
  if (optionsContainer) {
    optionsContainer.style.pointerEvents = 'auto';
    optionsContainer.classList?.remove('is-answered-readonly');
  }

  const scrollContainer = document.getElementById('arena-clinical-scroll-container');
  if (scrollContainer) {
    scrollContainer.style.display = 'none';
    scrollContainer.innerHTML = '';
  }

  const questionText = document.getElementById('arena-question-text');
  if (questionText) questionText.style.display = 'block';

  loadNextArenaQuestion();
}

window.closeClinicalCaseSummaryModal = function() {
  const modal = document.getElementById('modal-clinical-case-summary');
  if (modal && modal.style.display === 'none' && !appState.isClinicalRunActive) return;
  if (modal) {
    closeModal(modal);
  }
  teardownClinicalRunView();
};

window.quitClinicalCaseRun = async function() {
  if (!appState.isClinicalRunActive) return;
  const ok = await showConfirmModal({
    title: 'Quitter le cas clinique ?',
    message: 'Voulez-vous quitter la résolution du cas complet ? Vos réponses pour ce cas ne seront pas enregistrées.',
    confirmLabel: 'Quitter le cas',
    isDanger: true
  });
  if (!ok) return;
  teardownClinicalRunView();
};

export function renderClinicalCaseHistoryView(historyEntry) {
  clinicalEnsureDelegatedListeners();
  if (!historyEntry || !Array.isArray(historyEntry.subQuestions) || historyEntry.subQuestions.length === 0) return;

  const total = historyEntry.subQuestions.length;
  const idx = Math.max(0, Math.min(historyEntry.activeSubIndex || 0, total - 1));
  historyEntry.activeSubIndex = idx;

  const subQ = historyEntry.subQuestions[idx];
  const evalData = historyEntry.cardEvaluations?.[subQ.uid] || null;
  const ans = historyEntry.userAnswers?.[subQ.uid] || { selectedLetters: [], isCroq: !!subQ.is_croq, croqText: '' };
  const isPreCleaned = !!evalData?.isPreCleaned;
  const isCorrect = !!evalData?.isCorrect;
  const modCtx = resolveAiModuleContext(subQ);

  appState.arenaChatHistory = [];
  updateArenaChatContext();
  const chatboxEl = document.getElementById('arena-ai-chatbox');
  if (chatboxEl && chatboxEl.style.display !== 'none') {
    renderChatWelcome();
  }

  const successBanner = document.getElementById('arena-success-banner');
  if (successBanner) successBanner.style.display = 'none';
  const secondPassBar = document.getElementById('arena-victory-second-pass-bar');
  if (secondPassBar) secondPassBar.style.display = 'none';
  const scrollContainer = document.getElementById('arena-clinical-scroll-container');
  if (scrollContainer) {
    scrollContainer.style.display = 'none';
    scrollContainer.innerHTML = '';
  }
  const runBar = document.getElementById('arena-clinical-run-bar');
  if (runBar) runBar.style.display = 'none';

  updateHistoryNavUI();
  updateArenaFlagButtonUI(subQ);

  const chapterBadge = document.getElementById('arena-chapter-title');
  if (chapterBadge) {
    chapterBadge.classList.remove('is-blurred');
    chapterBadge.classList.add('is-revealed');
    chapterBadge.title = 'Cas Clinique révisé';
    const dateStr = extractQuestionDateOrSession(subQ);
    const dateBadgeHtml = dateStr ? `<span class="question-date-pill" title="Date ou session du QCM : ${escapeHtml(dateStr)}"><i data-lucide="calendar" style="width:11px;height:11px;"></i> ${escapeHtml(dateStr)}</span>` : '';
    chapterBadge.innerHTML = `
      <span class="chapter-title-text">${escapeHtml(modCtx.moduleName)} — ${escapeHtml(historyEntry.chapterTitle || subQ.chapterTitle || 'Général')}${dateBadgeHtml ? ' ' + dateBadgeHtml : ''}</span>
      <span class="chapter-title-hint" style="color:var(--amber);"><i data-lucide="history" style="width:11px;height:11px;"></i> Cas Clinique (${historyEntry.correctCount}/${historyEntry.totalCount})</span>
    `;
  }

  const typePill = document.getElementById('arena-type-pill');
  if (typePill) {
    const cleanType = String(subQ.type || 'QCM').replace(/[^a-z0-9_-]/gi, '');
    typePill.textContent = subQ.type || 'QCM';
    typePill.className = `tag-pill tag-${cleanType.toLowerCase() || 'qcm'}`;
  }

  const progressPill = document.getElementById('arena-progress-pill');
  if (progressPill) {
    if (isPreCleaned) {
      progressPill.textContent = `✓ Q${idx + 1}/${total} Déjà nettoyée`;
      progressPill.className = 'tag-pill progress-pill';
    } else if (isCorrect) {
      progressPill.textContent = `✅ Q${idx + 1}/${total} Juste • Cas ${historyEntry.correctCount}/${historyEntry.totalCount}`;
      progressPill.className = 'tag-pill progress-pill';
    } else {
      progressPill.textContent = `⚠️ Q${idx + 1}/${total} Faux • Cas ${historyEntry.correctCount}/${historyEntry.totalCount}`;
      progressPill.className = 'tag-pill progress-penalized';
    }
  }

  const clinicalBox = document.getElementById('arena-clinical-case') || document.getElementById('arena-clinical-case-box');
  const clinicalText = document.getElementById('arena-clinical-case-text');
  const clinicalActions = document.getElementById('arena-clinical-actions');
  const clinicalAccordion = document.getElementById('arena-clinical-questions-accordion');
  if (clinicalBox && clinicalText) {
    clinicalText.innerHTML = formatMedicalContent((subQ.clinical_case || historyEntry.caseStatement || '').trim());
    clinicalBox.style.display = 'block';
  }
  if (clinicalActions) clinicalActions.style.display = 'none';
  if (clinicalAccordion) clinicalAccordion.style.display = 'none';

  // Global AI synthesis note for the clinical case (if generated)
  if (clinicalBox) {
    let synthBox = document.getElementById('arena-clinical-history-synthesis');
    if (historyEntry.synthesisNote) {
      if (!synthBox) {
        synthBox = document.createElement('details');
        synthBox.id = 'arena-clinical-history-synthesis';
        synthBox.style.cssText = 'margin-top:12px;padding:10px 14px;border-radius:10px;background:rgba(139,92,246,0.08);border:1px solid rgba(139,92,246,0.28);';
        clinicalBox.appendChild(synthBox);
      }
      synthBox.style.display = 'block';
      synthBox.innerHTML = `
        <summary style="cursor:pointer;font-size:0.82rem;font-weight:700;color:var(--indigo-light);display:flex;align-items:center;gap:6px;list-style:none;">
          <i data-lucide="sparkles" style="width:14px;height:14px;"></i>
          <span>Synthèse IA globale du cas clinique</span>
          ${historyEntry.synthesisModelUsed ? `<span style="margin-left:auto;font-size:0.7rem;opacity:0.75;font-weight:500;">${escapeHtml(historyEntry.synthesisModelUsed)}</span>` : ''}
        </summary>
        <div style="margin-top:10px;font-size:0.85rem;line-height:1.55;">
          ${formatReasoningNote(historyEntry.synthesisNote)}
        </div>
      `;
    } else if (synthBox) {
      synthBox.style.display = 'none';
    }
  }

  const qTextEl = document.getElementById('arena-question-text');
  if (qTextEl) {
    qTextEl.style.display = 'block';
    qTextEl.innerHTML = `<span style="color:var(--indigo-light);font-weight:700;">Question ${idx + 1}/${total} :</span> ` + formatMedicalContent(subQ.question || subQ.statement || '');
  }

  const mediaWrap = document.getElementById('arena-media-wrap');
  if (mediaWrap) {
    if (subQ.media_urls && subQ.media_urls.length > 0) {
      mediaWrap.innerHTML = renderQuestionMedia(subQ.media_urls);
      mediaWrap.style.display = 'block';
    } else {
      mediaWrap.innerHTML = '';
      mediaWrap.style.display = 'none';
    }
  }

  const optionsContainer = document.getElementById('arena-options-container');
  const croqContainer = document.getElementById('arena-croq-container');
  const btnSubmitAnswer = document.getElementById('btn-submit-answer');
  const btnSubmitCroq = document.getElementById('btn-submit-croq');
  const btnClinicalSaveNext = document.getElementById('btn-clinical-save-next');
  const resumeBtn = document.getElementById('btn-history-resume-action');

  if (btnSubmitAnswer) btnSubmitAnswer.style.display = 'none';
  if (btnSubmitCroq) btnSubmitCroq.style.display = 'none';
  if (btnClinicalSaveNext) btnClinicalSaveNext.style.display = 'none';
  if (resumeBtn) resumeBtn.style.display = 'inline-flex';

  if (subQ.is_croq) {
    if (optionsContainer) optionsContainer.style.display = 'none';
    if (croqContainer) croqContainer.style.display = 'flex';
    const croqInput = document.getElementById('arena-croq-input');
    if (croqInput) {
      croqInput.value = isPreCleaned ? (evalData?.correctText || subQ.croq_answer || '') : (ans.croqText || '');
      croqInput.disabled = true;
    }
  } else {
    if (croqContainer) croqContainer.style.display = 'none';
    if (optionsContainer) {
      optionsContainer.style.display = 'flex';
      optionsContainer.style.pointerEvents = 'auto';
      optionsContainer.innerHTML = '';

      (subQ.options || []).forEach((opt, optIdx) => {
        const item = document.createElement('div');
        item.className = 'option-item read-only';
        item.dataset.optId = opt.id || optIdx;
        const letter = opt.letter || String.fromCharCode(65 + optIdx);
        item.dataset.letter = letter;

        const isCorrectOpt = !!opt.is_correct;
        const userPicked = !isPreCleaned && (ans.selectedLetters || []).includes(letter);

        if (isCorrectOpt) {
          item.classList.add('correct-highlight');
        } else if (userPicked) {
          item.classList.add('wrong-highlight');
        }

        const statusBadge = isCorrectOpt
          ? '<span class="option-status-badge is-correct">✓ VRAIE</span>'
          : (userPicked ? '<span class="option-status-badge is-wrong">✗ Votre choix</span>' : '');

        item.innerHTML = `
          <div class="option-letter">${escapeHtml(letter)}</div>
          <div class="option-text">${parseMarkdownInline(opt.text)}</div>
          ${statusBadge}
        `;
        optionsContainer.appendChild(item);
      });
    }
  }

  const expBox = document.getElementById('arena-explanation-box');
  const expText = document.getElementById('arena-explanation-text');
  if (expBox && expText) {
    let html = '';
    if (subQ.is_croq && evalData?.feedback) {
      const scoreBadge = evalData.score !== null && evalData.score !== undefined ? ` (${evalData.score}%)` : '';
      html += `<div style="margin-bottom:8px;padding:8px 10px;border-radius:8px;background:rgba(255,255,255,0.04);font-size:0.84rem;"><strong>Évaluation IA${scoreBadge} :</strong> ${escapeHtml(evalData.feedback)}</div>`;
    }
    if (subQ.explanation && subQ.explanation.trim()) {
      html += formatMedicalContent(subQ.explanation.trim());
    } else if (subQ.is_croq && subQ.croq_answer) {
      html += `<div><strong>Réponse attendue :</strong> ${formatMedicalContent(subQ.croq_answer)}</div>`;
    } else {
      html += `<em>Réponse officielle de référence pour le cours <strong>${escapeHtml(subQ.chapterTitle || modCtx.defaultChapter)}</strong>.</em>`;
    }
    expText.innerHTML = html;
    expBox.style.display = 'flex';
  }

  renderArenaAiExplanation(subQ);
  renderPersonalNoteBox(subQ, true);

  ensureClinicalSequentialStepper(`Sous-question ${idx + 1} / ${total}`, idx + 1, total);

  const views = getDomViews();
  refreshLucide(views.arena);
}
