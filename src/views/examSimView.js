// ============================================================================
// Mode Examen Blanc Chronométré (Concours Blanc — Simulation & Correction /20)
// ============================================================================
import { appState, queueEngine } from '../state/appState.js';
import { geminiService } from '../services/gemini.js';
import {
  escapeHtml,
  sanitizeUrl,
  parseMarkdownInline,
  formatMedicalContent,
  formatCroqAnswer,
  formatDuration
} from '../utils/formatters.js';
import {
  openModal,
  closeModal,
  showAppConfirm,
  showAppToast,
  triggerMasteryConfetti,
  refreshLucide
} from '../utils/uiDialogs.js';
import { hasActiveTextSelection } from '../utils/selectionTranslator.js';

let examSimInitialized = false;
let examSimCallbacks = {};
let examSimTimerInterval = null;

const examSimState = {
  phase: 'setup', // 'setup' | 'active' | 'results'
  questions: [],
  caseMeta: {},     // index -> { caseNumber, subIndex, subTotal, startIndex, endIndex }
  currentIndex: 0,
  answers: {},      // index -> { selectedLetters: string[], croqText: string }
  eliminated: {},   // index -> Set<string>
  flagged: new Set(),
  durationMinutes: 20,
  startTimeMs: 0,
  endTimeMs: 0,
  elapsedSeconds: 0,
  results: null,
  showAllReview: false,
  errorsPushed: false
};

const EXAM_SIM_HISTORY_STORAGE_KEY = 'pedia_exam_sim_history_v1';
const EXAM_SIM_HISTORY_MAX_ITEMS = 30;

export function getExamSimHistory() {
  try {
    if (typeof localStorage === 'undefined') return [];
    const raw = localStorage.getItem(EXAM_SIM_HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveExamSimHistoryEntry(res) {
  if (!res || typeof localStorage === 'undefined') return;
  try {
    const existing = getExamSimHistory();
    existing.unshift({
      id: `exam_${Date.now()}`,
      timestamp: Date.now(),
      scoreOutOf20: res.scoreOutOf20,
      correctCount: res.correctCount,
      total: res.total,
      accuracyPct: res.accuracyPct,
      elapsedSeconds: res.elapsedSeconds,
      chapterSummary: (res.chapterBreakdown || []).slice(0, 8).map(ch => ({
        title: ch.title,
        correct: ch.correct,
        total: ch.total,
        pct: ch.pct
      }))
    });
    if (existing.length > EXAM_SIM_HISTORY_MAX_ITEMS) {
      existing.length = EXAM_SIM_HISTORY_MAX_ITEMS;
    }
    localStorage.setItem(EXAM_SIM_HISTORY_STORAGE_KEY, JSON.stringify(existing));
  } catch (_) {
    // Non-fatal if storage quota is full
  }
}

function examSimGetQueueEngine() {
  return (appState && appState.queueEngine) || queueEngine || null;
}

function examSimStopTimer() {
  if (examSimTimerInterval) {
    clearInterval(examSimTimerInterval);
    examSimTimerInterval = null;
  }
}

function examSimShuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function examSimGetClinicalCaseSubQuestions(question, allQuestions) {
  if (!question || !question.clinical_case || !String(question.clinical_case).trim()) {
    return [];
  }
  const sourceList = Array.isArray(allQuestions) ? allQuestions : [];
  const idStr = String(question.id || '');
  const idParts = idStr.split('.');
  const casePrefix = idParts.length > 1 ? idParts[0] : null;
  const targetClinical = String(question.clinical_case).trim();

  return sourceList.filter(item => {
    if (!item || !item.clinical_case || !String(item.clinical_case).trim()) return false;
    if (question.chapterId && item.chapterId !== question.chapterId) return false;
    if (casePrefix) {
      const parts = String(item.id || '').split('.');
      if (parts[0] === casePrefix) return true;
    }
    return String(item.clinical_case).trim() === targetClinical;
  }).sort((a, b) => {
    const aParts = String(a.id || '').split('.');
    const bParts = String(b.id || '').split('.');
    const aIdx = parseInt(aParts[1] || a.id, 10) || 0;
    const bIdx = parseInt(bParts[1] || b.id, 10) || 0;
    return aIdx - bIdx;
  });
}

export function buildExamSimQuestionSet(pool, allQuestions, requestedCount) {
  const safePool = Array.isArray(pool) ? pool : [];
  const safeAll = Array.isArray(allQuestions) && allQuestions.length > 0 ? allQuestions : safePool;
  const targetCount = Math.max(1, parseInt(requestedCount, 10) || 20);

  const seenUids = new Set();
  const seenCaseKeys = new Set();
  const units = [];

  for (const q of safePool) {
    if (!q || !q.uid || seenUids.has(q.uid)) continue;
    const hasCase = Boolean(q.clinical_case && String(q.clinical_case).trim().length > 0);
    if (!hasCase) {
      seenUids.add(q.uid);
      units.push({ isClinicalCase: false, items: [q] });
      continue;
    }

    const subQs = examSimGetClinicalCaseSubQuestions(q, safeAll);
    const items = subQs.length > 0 ? subQs : [q];
    const caseKey = items.map(s => s.uid || s.id).join('|');
    if (seenCaseKeys.has(caseKey)) continue;
    seenCaseKeys.add(caseKey);
    items.forEach(s => {
      if (s && s.uid) seenUids.add(s.uid);
    });
    units.push({ isClinicalCase: items.length > 1 || hasCase, items });
  }

  const shuffledUnits = examSimShuffle(units);
  const chosenUnits = [];
  const remainingUnits = [];
  let totalSelected = 0;

  for (const unit of shuffledUnits) {
    if (totalSelected === 0 || totalSelected + unit.items.length <= targetCount) {
      chosenUnits.push(unit);
      totalSelected += unit.items.length;
      if (totalSelected >= targetCount) break;
    } else {
      remainingUnits.push(unit);
    }
  }

  if (totalSelected < targetCount && remainingUnits.length > 0) {
    remainingUnits.sort((a, b) => a.items.length - b.items.length);
    const smallest = remainingUnits[0];
    const diffWithout = targetCount - totalSelected;
    const diffWith = (totalSelected + smallest.items.length) - targetCount;
    if (diffWith <= diffWithout) {
      chosenUnits.push(smallest);
    }
  }

  const questions = [];
  const caseMeta = {};
  let caseCounter = 0;

  for (const unit of chosenUnits) {
    if (unit.isClinicalCase && unit.items.length > 1) {
      caseCounter++;
      const startIndex = questions.length;
      const subTotal = unit.items.length;
      unit.items.forEach((item, subIdx) => {
        const globalIdx = questions.length;
        questions.push(item);
        caseMeta[globalIdx] = {
          caseNumber: caseCounter,
          subIndex: subIdx,
          subTotal,
          startIndex,
          endIndex: startIndex + subTotal - 1
        };
      });
    } else {
      unit.items.forEach(item => questions.push(item));
    }
  }

  return { questions, caseMeta };
}

function examSimResetState() {
  examSimStopTimer();
  examSimState.phase = 'setup';
  examSimState.questions = [];
  examSimState.caseMeta = {};
  examSimState.currentIndex = 0;
  examSimState.answers = {};
  examSimState.eliminated = {};
  examSimState.flagged = new Set();
  examSimState.startTimeMs = 0;
  examSimState.endTimeMs = 0;
  examSimState.elapsedSeconds = 0;
  examSimState.results = null;
  examSimState.showAllReview = false;
  examSimState.errorsPushed = false;
}

function examSimShowPhase(phase) {
  examSimState.phase = phase;
  const setupEl = document.getElementById('exam-sim-setup');
  const activeEl = document.getElementById('exam-sim-active');
  const resultsEl = document.getElementById('exam-sim-results');

  if (setupEl) setupEl.style.display = phase === 'setup' ? 'flex' : 'none';
  if (activeEl) activeEl.style.display = phase === 'active' ? 'flex' : 'none';
  if (resultsEl) resultsEl.style.display = phase === 'results' ? 'flex' : 'none';
}

function examSimIsAnswered(idx) {
  const q = examSimState.questions[idx];
  const ans = examSimState.answers[idx];
  if (!q || !ans) return false;
  if (q.is_croq) {
    return Boolean(ans.croqText && ans.croqText.trim().length > 0);
  }
  return Array.isArray(ans.selectedLetters) && ans.selectedLetters.length > 0;
}

function examSimFormatTimerClock(seconds) {
  const clamped = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function examSimUpdateTimerDisplay() {
  const timerEl = document.getElementById('exam-sim-timer');
  if (!timerEl || examSimState.phase !== 'active') return;

  const remainingSec = Math.max(0, Math.ceil((examSimState.endTimeMs - Date.now()) / 1000));
  timerEl.textContent = examSimFormatTimerClock(remainingSec);
  timerEl.classList.toggle('is-warning', remainingSec <= 300 && remainingSec > 120);
  timerEl.classList.toggle('is-danger', remainingSec <= 120);

  if (remainingSec <= 0) {
    examSimStopTimer();
    showAppToast('Temps écoulé ! Correction automatique de votre examen blanc.', 'warning');
    examSimFinalizeAndGrade();
  }
}

export function examSimStep(delta) {
  if (examSimState.phase !== 'active') return false;
  const nextIdx = examSimState.currentIndex + delta;
  if (nextIdx >= 0 && nextIdx < examSimState.questions.length) {
    examSimState.currentIndex = nextIdx;
    examSimRenderCurrentQuestion();
    const areaEl = document.getElementById('exam-sim-question-area');
    if (areaEl) areaEl.scrollTop = 0;
    return true;
  }
  return false;
}

function examSimJumpTo(targetIdx) {
  if (examSimState.phase !== 'active') return false;
  if (!Number.isNaN(targetIdx) && targetIdx >= 0 && targetIdx < examSimState.questions.length) {
    examSimState.currentIndex = targetIdx;
    examSimRenderCurrentQuestion();
    const areaEl = document.getElementById('exam-sim-question-area');
    if (areaEl) areaEl.scrollTop = 0;
    return true;
  }
  return false;
}

function examSimRenderNavGrid() {
  const gridEl = document.getElementById('exam-sim-nav-grid');
  const progressEl = document.getElementById('exam-sim-progress');
  const total = examSimState.questions.length;

  let answeredCount = 0;
  for (let i = 0; i < total; i++) {
    if (examSimIsAnswered(i)) answeredCount++;
  }

  if (progressEl) {
    const curMeta = examSimState.caseMeta[examSimState.currentIndex];
    const caseLabel = curMeta ? ` (Cas ${curMeta.caseNumber} • Q${curMeta.subIndex + 1}/${curMeta.subTotal})` : '';
    progressEl.textContent = `Question ${examSimState.currentIndex + 1} / ${total}${caseLabel} • ${answeredCount}/${total} répondue${answeredCount > 1 ? 's' : ''}`;
  }

  if (!gridEl) return;

  let html = '';
  for (let i = 0; i < total; i++) {
    const meta = examSimState.caseMeta[i];
    if (meta && i === meta.startIndex) {
      html += `<div class="exam-sim-nav-case-group" title="Cas Clinique #${meta.caseNumber} (${meta.subTotal} sous-questions)">`;
      html += `<span class="exam-sim-nav-case-tag">Cas ${meta.caseNumber}</span>`;
    }

    const isCurrent = i === examSimState.currentIndex;
    const isAns = examSimIsAnswered(i);
    const isFlag = examSimState.flagged.has(i);
    const cls = [
      'exam-sim-nav-btn',
      meta ? 'is-clinical' : '',
      isCurrent ? 'is-current' : '',
      isAns ? 'is-answered' : '',
      isFlag ? 'is-flagged' : ''
    ].filter(Boolean).join(' ');

    const ariaParts = [`Question ${i + 1}`];
    if (meta) ariaParts.push(`Cas clinique ${meta.caseNumber}, sous-question ${meta.subIndex + 1} sur ${meta.subTotal}`);
    if (isAns) ariaParts.push('répondue');
    if (isFlag) ariaParts.push('marquée à revoir');

    html += `
      <button type="button" class="${cls}" data-exam-jump="${i}" aria-label="${escapeHtml(ariaParts.join(', '))}"${isCurrent ? ' aria-current="step"' : ''}>
        ${i + 1}
      </button>
    `;

    if (meta && i === meta.endIndex) {
      html += `</div>`;
    }
  }
  gridEl.innerHTML = html;
}

function examSimRenderCurrentQuestion() {
  const areaEl = document.getElementById('exam-sim-question-area');
  const prevBtn = document.getElementById('btn-exam-prev');
  const nextBtn = document.getElementById('btn-exam-next');
  const flagBtn = document.getElementById('btn-exam-flag');
  const modalEl = document.getElementById('modal-exam-sim');

  const idx = examSimState.currentIndex;
  const q = examSimState.questions[idx];
  const total = examSimState.questions.length;

  if (!areaEl || !q) return;

  if (prevBtn) prevBtn.disabled = idx <= 0;
  if (nextBtn) nextBtn.disabled = idx >= total - 1;

  const isFlagged = examSimState.flagged.has(idx);
  if (flagBtn) {
    flagBtn.classList.toggle('is-flagged', isFlagged);
    flagBtn.setAttribute('aria-pressed', isFlagged ? 'true' : 'false');
    const span = flagBtn.querySelector?.('span');
    if (span) span.textContent = isFlagged ? 'Marquée à revoir' : 'À revoir';
  }

  const ans = examSimState.answers[idx] || { selectedLetters: [], croqText: '' };
  const elimSet = examSimState.eliminated[idx] || new Set();
  const isCroq = !!q.is_croq;
  const safeUid = escapeHtml(q.uid || '');
  const meta = examSimState.caseMeta[idx] || null;

  let clinicalHtml = '';
  if (q.clinical_case && q.clinical_case.trim()) {
    const caseHeaderText = meta
      ? `Cas Clinique #${meta.caseNumber} — Sous-question ${meta.subIndex + 1} / ${meta.subTotal}`
      : 'Cas Clinique';
    let stepperHtml = '';
    if (meta && meta.subTotal > 1) {
      const steps = [];
      for (let k = meta.startIndex; k <= meta.endIndex; k++) {
        const subNum = k - meta.startIndex + 1;
        const isStepCurrent = k === idx;
        const isStepAns = examSimIsAnswered(k);
        const isStepFlag = examSimState.flagged.has(k);
        const stepCls = [
          'exam-sim-case-step-btn',
          isStepCurrent ? 'is-current' : '',
          isStepAns ? 'is-answered' : '',
          isStepFlag ? 'is-flagged' : ''
        ].filter(Boolean).join(' ');
        steps.push(
          `<button type="button" class="${stepCls}" data-exam-jump="${k}" aria-label="Sous-question ${subNum} sur ${meta.subTotal}"${isStepCurrent ? ' aria-current="step"' : ''}>Q${subNum}</button>`
        );
      }
      stepperHtml = `
        <div class="exam-sim-case-stepper" role="navigation" aria-label="Sous-questions du cas clinique">
          <div class="exam-sim-case-stepper-pills">${steps.join('')}</div>
          <span class="exam-sim-case-nav-hint">Flèches ← / → pour naviguer</span>
        </div>
      `;
    }
    clinicalHtml = `
      <div class="clinical-case-box exam-sim-clinical-box">
        <div class="clinical-case-title">
          <i data-lucide="stethoscope" style="width:13px;height:13px;"></i>
          <span>${escapeHtml(caseHeaderText)}</span>
        </div>
        <div>${formatMedicalContent(q.clinical_case.trim())}</div>
        ${stepperHtml}
      </div>
    `;
  }

  const safeMediaUrls = Array.isArray(q.media_urls)
    ? q.media_urls.map(u => sanitizeUrl(u)).filter(Boolean)
    : [];
  const mediaHtml = safeMediaUrls.length > 0
    ? `<div class="exam-sim-media-row">
         ${safeMediaUrls.map((u, mIdx) => `
           <button type="button" class="exam-sim-media-btn" data-exam-action="lightbox" data-media-url="${escapeHtml(u)}" title="Agrandir l'iconographie #${mIdx + 1}">
             <img src="${escapeHtml(u)}" class="exam-sim-media-img" alt="Iconographie médicale #${mIdx + 1}" loading="lazy">
           </button>
         `).join('')}
       </div>`
    : '';

  let inputHtml = '';
  if (isCroq) {
    inputHtml = `
      <div class="croq-container" style="display:flex;">
        <textarea class="croq-textarea exam-sim-croq-input" id="exam-sim-croq-textarea" placeholder="Rédigez votre réponse clinique (mots-clés, diagnostic, CAT, posologie)...">${escapeHtml(ans.croqText || '')}</textarea>
      </div>
    `;
  } else {
    const opts = Array.isArray(q.options) ? q.options : [];
    inputHtml = `
      <div class="options-list exam-sim-options-list">
        ${opts.map((opt, oIdx) => {
          const letter = opt.letter || String.fromCharCode(65 + oIdx);
          const safeLetter = escapeHtml(letter);
          const isSelected = ans.selectedLetters.includes(letter);
          const isElim = elimSet.has(letter);
          const rowCls = [
            'option-item exam-sim-option-item',
            isSelected ? 'selected' : '',
            isElim ? 'is-eliminated' : ''
          ].filter(Boolean).join(' ');
          return `
            <div class="${rowCls}" data-exam-action="toggle-opt" data-letter="${safeLetter}" role="checkbox" aria-checked="${isSelected ? 'true' : 'false'}" tabindex="0">
              <div class="option-letter">${safeLetter}</div>
              <div class="option-text">${parseMarkdownInline(opt.text || '')}</div>
              <button type="button" class="btn-option-eliminate" data-exam-action="eliminate-opt" data-letter="${safeLetter}" title="${isElim ? 'Restaurer cette proposition' : 'Rayer / éliminer cette proposition (clic droit)'}" aria-label="${isElim ? 'Restaurer proposition ' + safeLetter : 'Éliminer proposition ' + safeLetter}" aria-pressed="${isElim ? 'true' : 'false'}">
                <i data-lucide="${isElim ? 'rotate-ccw' : 'x'}" style="width:13px;height:13px;"></i>
              </button>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  const prevActive = document.activeElement;
  const focusAction = prevActive && prevActive.getAttribute ? prevActive.getAttribute('data-exam-action') : null;
  const focusLetter = prevActive && prevActive.getAttribute ? prevActive.getAttribute('data-letter') : null;

  areaEl.innerHTML = `
    <div class="exam-sim-question-card" data-question-uid="${safeUid}">
      <div class="exam-sim-q-meta">
        <span class="tag-pill tag-${escapeHtml((q.type || (isCroq ? 'croq' : 'qcm')).toLowerCase())}">${escapeHtml(q.type || (isCroq ? 'CROQ' : 'QCM'))}</span>
        <span class="exam-sim-q-index">Question ${idx + 1} sur ${total}</span>
        ${meta ? `<span class="exam-sim-case-badge">Cas Clinique #${meta.caseNumber} • ${meta.subIndex + 1}/${meta.subTotal}</span>` : ''}
        ${!isCroq ? '<span class="exam-sim-hint">Clic droit ou ✕ pour rayer un distracteur</span>' : ''}
      </div>
      ${clinicalHtml}
      <div class="question-text exam-sim-statement">${formatMedicalContent(q.question || q.statement || '')}</div>
      ${mediaHtml}
      ${inputHtml}
    </div>
  `;

  if (isCroq) {
    const textarea = document.getElementById('exam-sim-croq-textarea');
    if (textarea) {
      textarea.addEventListener('input', () => {
        if (!examSimState.answers[idx]) {
          examSimState.answers[idx] = { selectedLetters: [], croqText: '' };
        }
        examSimState.answers[idx].croqText = textarea.value;
        examSimRenderNavGrid();
      });
    }
  }

  examSimRenderNavGrid();
  refreshLucide(modalEl || areaEl);

  if (focusAction && focusLetter && typeof areaEl.querySelector === 'function') {
    const restored = areaEl.querySelector(`[data-exam-action="${focusAction}"][data-letter="${focusLetter}"]`);
    if (restored && typeof restored.focus === 'function') {
      restored.focus({ preventScroll: true });
    }
  }
}

function examSimToggleOption(letter) {
  if (examSimState.phase !== 'active' || !letter) return;
  const idx = examSimState.currentIndex;
  if (!examSimState.answers[idx]) {
    examSimState.answers[idx] = { selectedLetters: [], croqText: '' };
  }
  const list = examSimState.answers[idx].selectedLetters;
  const pos = list.indexOf(letter);
  if (pos === -1) {
    list.push(letter);
    list.sort();
    // Selecting an option un-strikes it automatically
    if (examSimState.eliminated[idx]) {
      examSimState.eliminated[idx].delete(letter);
    }
  } else {
    list.splice(pos, 1);
  }
  examSimRenderCurrentQuestion();
}

function examSimToggleEliminate(letter) {
  if (examSimState.phase !== 'active' || !letter) return;
  const idx = examSimState.currentIndex;
  if (!examSimState.eliminated[idx]) {
    examSimState.eliminated[idx] = new Set();
  }
  const elimSet = examSimState.eliminated[idx];
  if (elimSet.has(letter)) {
    elimSet.delete(letter);
  } else {
    elimSet.add(letter);
    // Striking an option deselects it if selected
    if (examSimState.answers[idx]) {
      const pos = examSimState.answers[idx].selectedLetters.indexOf(letter);
      if (pos !== -1) examSimState.answers[idx].selectedLetters.splice(pos, 1);
    }
  }
  examSimRenderCurrentQuestion();
}

function examSimGradeQuestion(q, ans) {
  const safeAns = ans || { selectedLetters: [], croqText: '' };
  if (q.is_croq) {
    const userText = (safeAns.croqText || '').trim();
    let evalRes;
    if (geminiService && typeof geminiService.localEvaluateCroq === 'function') {
      evalRes = geminiService.localEvaluateCroq(q.croq_answer || '', userText);
    } else {
      const norm = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
      const matched = userText.length > 0 && norm(q.croq_answer).includes(norm(userText));
      evalRes = { score: matched ? 100 : 0, isValid: matched, feedback: '' };
    }
    return {
      isCorrect: Boolean(evalRes.isValid && evalRes.score >= 75),
      score: evalRes.score,
      feedback: evalRes.feedback || '',
      userDisplay: userText || 'Aucune réponse',
      expectedDisplay: q.croq_answer || 'Réponse officielle'
    };
  }

  const correctLetters = (q.options || [])
    .filter(o => o.is_correct)
    .map(o => o.letter)
    .sort();
  const userLetters = Array.isArray(safeAns.selectedLetters)
    ? [...safeAns.selectedLetters].sort()
    : [];
  const isCorrect = userLetters.length > 0 &&
    correctLetters.length === userLetters.length &&
    correctLetters.every((l, i) => l === userLetters[i]);

  return {
    isCorrect,
    score: isCorrect ? 100 : 0,
    feedback: '',
    userDisplay: userLetters.length > 0 ? userLetters.join(', ') : 'Aucune réponse',
    expectedDisplay: correctLetters.join(', '),
    userLetters,
    correctLetters
  };
}

function examSimRenderResultsView() {
  const res = examSimState.results;
  const scoreEl = document.getElementById('exam-sim-score-20');
  const breakdownEl = document.getElementById('exam-sim-breakdown');
  const pushBtn = document.getElementById('btn-exam-push-errors');
  const modalEl = document.getElementById('modal-exam-sim');

  if (!res || !breakdownEl) return;

  const scoreClass = res.scoreOutOf20 >= 14
    ? 'score-excellent'
    : (res.scoreOutOf20 >= 10 ? 'score-pass' : 'score-weak');
  const mentionLabel = res.scoreOutOf20 >= 16
    ? 'Excellent — Niveau Top 100'
    : (res.scoreOutOf20 >= 14
      ? 'Très Bien — Très solide'
      : (res.scoreOutOf20 >= 10 ? 'Passable — À consolider' : 'Insuffisant — Révision prioritaire'));

  if (scoreEl) {
    scoreEl.innerHTML = `
      <div class="exam-sim-score-hero ${scoreClass}">
        <div class="exam-sim-score-big">${res.scoreOutOf20.toFixed(1).replace('.0', '')} <small>/ 20</small></div>
        <div class="exam-sim-score-meta">
          <div class="exam-sim-score-mention">${escapeHtml(mentionLabel)}</div>
          <div class="exam-sim-score-stats">
            <span><strong>${res.correctCount}/${res.total}</strong> justes (${res.accuracyPct}%)</span>
            <span>•</span>
            <span><strong>${res.wrongItems.length}</strong> erreur${res.wrongItems.length > 1 ? 's' : ''}</span>
            <span>•</span>
            <span>⏱️ ${escapeHtml(formatDuration(res.elapsedSeconds))} (${res.avgSecPerQ}s/QCM)</span>
          </div>
        </div>
      </div>
    `;
  }

  if (pushBtn) {
    if (res.wrongItems.length === 0) {
      pushBtn.style.display = 'none';
    } else {
      pushBtn.style.display = 'inline-flex';
      pushBtn.disabled = examSimState.errorsPushed;
      const span = pushBtn.querySelector?.('span');
      const label = examSimState.errorsPushed
        ? `${res.wrongItems.length} erreur${res.wrongItems.length > 1 ? 's' : ''} ajoutée${res.wrongItems.length > 1 ? 's' : ''} au Carnet & SRS`
        : `Ajouter les ${res.wrongItems.length} erreur${res.wrongItems.length > 1 ? 's' : ''} au Carnet & à la file SRS`;
      if (span) span.textContent = label;
      else pushBtn.textContent = label;
    }
  }

  // 1) Per-chapter score breakdown (weakest first)
  const chapterRowsHtml = res.chapterBreakdown.map(ch => {
    const color = ch.pct >= 75 ? 'var(--emerald)' : (ch.pct >= 50 ? 'var(--amber)' : 'var(--rose)');
    return `
      <div class="exam-sim-chapter-row">
        <div class="exam-sim-chapter-row-top">
          <span class="exam-sim-chapter-name">${escapeHtml(ch.title)}</span>
          <span class="exam-sim-chapter-score" style="color:${color};">${ch.correct}/${ch.total} (${ch.pct}%)</span>
        </div>
        <div class="exam-sim-chapter-track">
          <div class="exam-sim-chapter-fill" style="width:${ch.pct}%;background:${color};"></div>
        </div>
      </div>
    `;
  }).join('');

  // 2) Missed / All questions review
  const reviewItems = examSimState.showAllReview ? res.items : res.wrongItems;
  let reviewHtml = '';

  if (res.wrongItems.length === 0 && !examSimState.showAllReview) {
    reviewHtml = `
      <div class="exam-sim-perfect-box">
        <i data-lucide="trophy" style="width:28px;height:28px;color:var(--emerald);"></i>
        <div>
          <div style="font-weight:800;color:var(--emerald);">Sans-faute intégral !</div>
          <div style="font-size:0.84rem;color:var(--text-muted);">Toutes les questions de cet examen blanc ont été réussies.</div>
        </div>
      </div>
    `;
  } else {
    reviewHtml = reviewItems.map(item => {
      const q = item.question;
      const statusCls = item.isCorrect ? 'is-correct' : 'is-wrong';
      const statusLabel = item.isCorrect ? 'Juste' : 'Faux';
      const expectedBlock = q.is_croq
        ? formatCroqAnswer(item.expectedDisplay)
        : `<strong>${escapeHtml(item.expectedDisplay)}</strong>`;
      const expBlock = (q.explanation && q.explanation.trim())
        ? `<div class="exam-sim-review-exp">${formatMedicalContent(q.explanation.trim())}</div>`
        : '';

      const meta = examSimState.caseMeta[item.index];
      const caseSuffix = meta ? ` • Cas #${meta.caseNumber} (${meta.subIndex + 1}/${meta.subTotal})` : '';

      return `
        <div class="exam-sim-review-card ${statusCls}" data-question-uid="${escapeHtml(q.uid || '')}">
          <div class="exam-sim-review-head">
            <span class="exam-sim-review-qnum">Q${item.index + 1}${escapeHtml(caseSuffix)} • ${escapeHtml(q.chapterTitle || 'Général')}</span>
            <span class="exam-sim-review-status ${statusCls}">${statusLabel}</span>
          </div>
          <div class="exam-sim-review-statement">${parseMarkdownInline(q.question || q.statement || '')}</div>
          <div class="exam-sim-review-compare">
            <div><span class="exam-sim-compare-label">Votre réponse :</span> <span class="${item.isCorrect ? 'text-emerald' : 'text-rose'}">${escapeHtml(item.userDisplay)}</span></div>
            <div><span class="exam-sim-compare-label">Attendue :</span> <span class="text-emerald">${expectedBlock}</span></div>
          </div>
          ${expBlock}
        </div>
      `;
    }).join('');
  }

  breakdownEl.innerHTML = `
    <div class="exam-sim-section">
      <div class="exam-sim-section-title">
        <i data-lucide="bar-chart-2" style="width:15px;height:15px;color:var(--cyan);"></i>
        <span>Bilan par cours (du plus faible au plus fort)</span>
      </div>
      <div class="exam-sim-chapter-list">${chapterRowsHtml}</div>
    </div>
    <div class="exam-sim-section">
      <div class="exam-sim-section-header">
        <div class="exam-sim-section-title">
          <i data-lucide="clipboard-check" style="width:15px;height:15px;color:var(--amber);"></i>
          <span>${examSimState.showAllReview ? `Correction complète (${res.total})` : `Correction des erreurs (${res.wrongItems.length})`}</span>
        </div>
        <button type="button" class="btn-secondary exam-sim-toggle-review" data-exam-action="toggle-review-filter">
          <span>${examSimState.showAllReview ? 'Afficher uniquement les erreurs' : `Tout afficher (${res.total})`}</span>
        </button>
      </div>
      <div class="exam-sim-review-list">${reviewHtml}</div>
    </div>
  `;

  refreshLucide(modalEl || breakdownEl);
}

function examSimFinalizeAndGrade() {
  examSimStopTimer();
  const now = Date.now();
  const elapsedSeconds = Math.max(1, Math.round((now - examSimState.startTimeMs) / 1000));
  examSimState.elapsedSeconds = elapsedSeconds;

  const items = [];
  const wrongItems = [];
  const chapterMap = new Map();

  examSimState.questions.forEach((q, idx) => {
    const graded = examSimGradeQuestion(q, examSimState.answers[idx]);
    const item = {
      index: idx,
      question: q,
      ...graded
    };
    items.push(item);
    if (!graded.isCorrect) wrongItems.push(item);

    const chKey = q.chapterId || q.chapterTitle || 'general';
    const chTitle = q.chapterTitle || 'Général';
    if (!chapterMap.has(chKey)) {
      chapterMap.set(chKey, { id: chKey, title: chTitle, total: 0, correct: 0 });
    }
    const chEntry = chapterMap.get(chKey);
    chEntry.total += 1;
    if (graded.isCorrect) chEntry.correct += 1;
  });

  const total = items.length;
  const correctCount = total - wrongItems.length;
  const accuracyPct = total > 0 ? Math.round((correctCount / total) * 100) : 0;
  const scoreOutOf20 = total > 0 ? Math.round((correctCount / total) * 200) / 10 : 0;
  const avgSecPerQ = total > 0 ? Math.round((elapsedSeconds / total) * 10) / 10 : 0;

  const chapterBreakdown = Array.from(chapterMap.values())
    .map(ch => ({
      ...ch,
      pct: ch.total > 0 ? Math.round((ch.correct / ch.total) * 100) : 0
    }))
    .sort((a, b) => a.pct - b.pct || b.total - a.total);

  examSimState.results = {
    total,
    correctCount,
    accuracyPct,
    scoreOutOf20,
    elapsedSeconds,
    avgSecPerQ,
    items,
    wrongItems,
    chapterBreakdown
  };
  examSimState.showAllReview = false;
  examSimState.errorsPushed = false;

  saveExamSimHistoryEntry(examSimState.results);

  examSimShowPhase('results');
  examSimRenderResultsView();

  if (scoreOutOf20 >= 16 || (total > 0 && wrongItems.length === 0)) {
    triggerMasteryConfetti();
  }
}

function examSimPushErrorsToSrsAndNotebook() {
  const res = examSimState.results;
  if (!res || res.wrongItems.length === 0 || examSimState.errorsPushed) return;

  const qe = examSimGetQueueEngine();
  if (!qe) {
    showAppToast('Moteur SRS indisponible.', 'error');
    return;
  }

  let pushedCount = 0;
  const now = Date.now();

  res.wrongItems.forEach((item, idx) => {
    const q = item.question;
    if (!q || !q.uid) return;

    const st = typeof qe.getQuestionStats === 'function'
      ? qe.getQuestionStats(q.uid)
      : (qe.stats[q.uid] || (qe.stats[q.uid] = { target: 3, current: 0, mistakes: 0, done: false }));

    st.mistakes = (st.mistakes || 0) + 1;
    st.done = false;
    if ((st.target || 3) >= 10) {
      st.target = 10;
      if ((st.current || 0) > 0) st.current -= 1;
    } else {
      st.target = Math.min(10, 3 + st.mistakes);
    }
    if (qe.dismissedNoteUids && qe.dismissedNoteUids[q.uid]) {
      delete qe.dismissedNoteUids[q.uid];
    }
    if (qe.snoozedQuestions && qe.snoozedQuestions[q.uid]) {
      delete qe.snoozedQuestions[q.uid];
    }
    qe.totalMistakesCount = (qe.totalMistakesCount || 0) + 1;

    // Ensure failed question is placed near the front of active queue without duplicating
    if (Array.isArray(qe.queue)) {
      const existingIdx = qe.queue.indexOf(q.uid);
      if (existingIdx !== -1) {
        qe.queue.splice(existingIdx, 1);
        if (existingIdx < qe.cursor && qe.cursor > 0) {
          qe.cursor--;
        }
      }
      const insertAt = Math.min(qe.queue.length, (qe.cursor || 0) + idx);
      qe.queue.splice(insertAt, 0, q.uid);
    }

    if (typeof qe.saveReasoningNote === 'function') {
      const expText = (q.explanation && q.explanation.trim())
        ? q.explanation.trim()
        : `Réponse attendue : ${item.expectedDisplay}`;
      qe.saveReasoningNote({
        id: `note_exam_${now}_${idx}_${q.uid}`,
        questionUid: q.uid,
        questionText: q.question || q.statement || '',
        clinicalCase: q.clinical_case || null,
        chapterTitle: q.chapterTitle || 'Général',
        options: q.options || [],
        userAnswer: item.userDisplay,
        userAnswerLetters: item.userLetters || [],
        correctAnswer: item.expectedDisplay,
        officialExplanation: q.explanation || '',
        isCroq: !!q.is_croq,
        score: q.is_croq ? item.score : null,
        reasoningNote: `### 1. 🎯 PIÈGE CLINIQUE & ANALYSE DE L'ERREUR :\n* **Contexte :** Erreur commise lors de l'Examen Blanc Chronométré (${res.scoreOutOf20}/20).\n* **Votre réponse :** ${item.userDisplay}\n* **Réponse officielle :** ${item.expectedDisplay}\n\n### 2. 📋 JUSTIFICATION OFFICIELLE :\n${expText}`,
        modelUsed: 'Examen Blanc (Correction Officielle)',
        timestamp: now - idx
      });
    }
    pushedCount++;
  });

  qe.saveState?.();
  appState.firebaseSyncService?.triggerAutoPush?.();
  examSimState.errorsPushed = true;

  if (typeof examSimCallbacks.renderDashboard === 'function') examSimCallbacks.renderDashboard();
  if (typeof examSimCallbacks.renderNotebook === 'function') examSimCallbacks.renderNotebook();
  if (typeof examSimCallbacks.renderStats === 'function') examSimCallbacks.renderStats();

  examSimRenderResultsView();
  showAppToast(`${pushedCount} erreur${pushedCount > 1 ? 's' : ''} ajoutée${pushedCount > 1 ? 's' : ''} au Carnet et priorisée${pushedCount > 1 ? 's' : ''} dans le SRS !`, 'success');
}

function examSimStartFromSetup() {
  const countEl = document.getElementById('exam-sim-count');
  const durationEl = document.getElementById('exam-sim-duration');
  const scopeEl = document.getElementById('exam-sim-scope');

  const requestedCount = Math.max(1, parseInt(countEl?.value, 10) || 20);
  const durationMin = Math.max(1, parseInt(durationEl?.value, 10) || 20);
  const scope = scopeEl?.value || 'all';

  const qe = examSimGetQueueEngine();
  const allQuestions = Array.isArray(appState.allQuestions) ? appState.allQuestions : [];
  let pool = allQuestions;

  if (scope === 'selected' && qe && Array.isArray(qe.selectedChapterIds) && qe.selectedChapterIds.length > 0) {
    const chapSet = new Set(qe.selectedChapterIds);
    pool = allQuestions.filter(q => q && chapSet.has(q.chapterId));
  } else if (scope === 'mistakes' && qe && qe.stats) {
    pool = allQuestions.filter(q => q && qe.stats[q.uid] && (qe.stats[q.uid].mistakes || 0) > 0);
  }

  if (pool.length === 0) {
    const msg = scope === 'mistakes'
      ? 'Aucune question avec erreur enregistrée dans ce module pour le moment.'
      : 'Aucune question disponible dans ce périmètre.';
    showAppToast(msg, 'warning');
    return;
  }

  const { questions: sampled, caseMeta } = buildExamSimQuestionSet(pool, allQuestions, requestedCount);
  if (sampled.length < requestedCount) {
    showAppToast(`Périmètre ajusté : ${sampled.length} question${sampled.length > 1 ? 's' : ''} disponible${sampled.length > 1 ? 's' : ''}.`, 'info');
  } else if (sampled.length > requestedCount) {
    showAppToast(`Cas clinique intégré en entier : ${sampled.length} questions au total.`, 'info');
  }

  examSimResetState();
  examSimState.questions = sampled;
  examSimState.caseMeta = caseMeta;
  examSimState.durationMinutes = durationMin;
  examSimState.startTimeMs = Date.now();
  examSimState.endTimeMs = examSimState.startTimeMs + (durationMin * 60 * 1000);

  examSimShowPhase('active');
  examSimUpdateTimerDisplay();
  examSimRenderCurrentQuestion();

  examSimTimerInterval = setInterval(examSimUpdateTimerDisplay, 1000);
}

async function examSimRequestFinish() {
  if (examSimState.phase !== 'active') return;
  const total = examSimState.questions.length;
  let unanswered = 0;
  for (let i = 0; i < total; i++) {
    if (!examSimIsAnswered(i)) unanswered++;
  }

  if (unanswered > 0) {
    const ok = await showAppConfirm({
      title: 'Terminer l’examen blanc ?',
      message: `Il reste ${unanswered} question${unanswered > 1 ? 's' : ''} sans réponse sur ${total}. Les questions vides seront comptées fausses.\n\nSouhaitez-vous rendre votre copie maintenant ?`,
      confirmLabel: 'Rendre la copie',
      cancelLabel: 'Continuer',
      isDanger: false
    });
    if (!ok) return;
  }

  examSimFinalizeAndGrade();
}

async function examSimRequestClose() {
  if (examSimState.phase === 'active') {
    const ok = await showAppConfirm({
      title: 'Quitter l’examen blanc ?',
      message: 'Un examen chronométré est en cours. Si vous quittez maintenant, vos réponses de cette simulation seront perdues.',
      confirmLabel: 'Quitter l’examen',
      cancelLabel: 'Reprendre',
      isDanger: true
    });
    if (!ok) return;
  }
  closeExamSimModal();
}

export function isExamSimActive() {
  return examSimState.phase === 'active';
}

export function openExamSimModal() {
  if (!examSimInitialized) {
    initExamSimView(examSimCallbacks);
  }
  const modalEl = document.getElementById('modal-exam-sim');
  if (!modalEl) return;

  if (examSimState.phase !== 'active') {
    examSimResetState();
    examSimShowPhase('setup');
  }

  openModal(modalEl, {
    initialFocusSelector: examSimState.phase === 'setup' ? '#btn-start-exam-sim' : '#btn-exam-next',
    onClose: () => {
      examSimRequestClose();
    }
  });
  refreshLucide(modalEl);
}

export function closeExamSimModal() {
  examSimResetState();
  examSimShowPhase('setup');
  const modalEl = document.getElementById('modal-exam-sim');
  if (modalEl) {
    closeModal(modalEl);
  }
}

export function initExamSimView(callbacks = {}) {
  examSimCallbacks = { ...examSimCallbacks, ...(callbacks || {}) };
  if (examSimInitialized || typeof document === 'undefined') return;
  examSimInitialized = true;

  const modalEl = document.getElementById('modal-exam-sim');
  const startBtn = document.getElementById('btn-start-exam-sim');
  const prevBtn = document.getElementById('btn-exam-prev');
  const nextBtn = document.getElementById('btn-exam-next');
  const flagBtn = document.getElementById('btn-exam-flag');
  const finishBtn = document.getElementById('btn-exam-finish');
  const pushErrorsBtn = document.getElementById('btn-exam-push-errors');
  const closeResultsBtn = document.getElementById('btn-exam-close-results');
  const closeBtn = document.getElementById('btn-close-exam-sim');
  const navGridEl = document.getElementById('exam-sim-nav-grid');
  const questionAreaEl = document.getElementById('exam-sim-question-area');
  const breakdownEl = document.getElementById('exam-sim-breakdown');

  if (startBtn) startBtn.addEventListener('click', examSimStartFromSetup);
  if (closeBtn) closeBtn.addEventListener('click', () => examSimRequestClose());
  if (closeResultsBtn) closeResultsBtn.addEventListener('click', () => closeExamSimModal());
  if (finishBtn) finishBtn.addEventListener('click', () => examSimRequestFinish());
  if (pushErrorsBtn) pushErrorsBtn.addEventListener('click', () => examSimPushErrorsToSrsAndNotebook());

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      examSimStep(-1);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      examSimStep(1);
    });
  }

  if (flagBtn) {
    flagBtn.addEventListener('click', () => {
      if (examSimState.phase !== 'active') return;
      const idx = examSimState.currentIndex;
      if (examSimState.flagged.has(idx)) {
        examSimState.flagged.delete(idx);
      } else {
        examSimState.flagged.add(idx);
      }
      examSimRenderCurrentQuestion();
    });
  }

  if (navGridEl) {
    navGridEl.addEventListener('click', (e) => {
      const btn = e.target && typeof e.target.closest === 'function'
        ? e.target.closest('[data-exam-jump]')
        : null;
      if (!btn || examSimState.phase !== 'active') return;
      const targetIdx = parseInt(btn.getAttribute('data-exam-jump'), 10);
      examSimJumpTo(targetIdx);
    });
  }

  if (questionAreaEl) {
    questionAreaEl.addEventListener('click', (e) => {
      if (hasActiveTextSelection()) return;
      const jumpBtn = e.target && typeof e.target.closest === 'function'
        ? e.target.closest('[data-exam-jump]')
        : null;
      if (jumpBtn) {
        const targetIdx = parseInt(jumpBtn.getAttribute('data-exam-jump'), 10);
        examSimJumpTo(targetIdx);
        return;
      }

      const elimBtn = e.target && typeof e.target.closest === 'function'
        ? e.target.closest('[data-exam-action="eliminate-opt"]')
        : null;
      if (elimBtn) {
        e.stopPropagation();
        examSimToggleEliminate(elimBtn.getAttribute('data-letter'));
        return;
      }

      const mediaBtn = e.target && typeof e.target.closest === 'function'
        ? e.target.closest('[data-exam-action="lightbox"]')
        : null;
      if (mediaBtn) {
        const url = mediaBtn.getAttribute('data-media-url');
        if (url && typeof window !== 'undefined' && typeof window.openMediaLightbox === 'function') {
          window.openMediaLightbox(url, e);
        }
        return;
      }

      const optEl = e.target && typeof e.target.closest === 'function'
        ? e.target.closest('[data-exam-action="toggle-opt"]')
        : null;
      if (optEl) {
        examSimToggleOption(optEl.getAttribute('data-letter'));
      }
    });

    questionAreaEl.addEventListener('contextmenu', (e) => {
      if (hasActiveTextSelection()) return;
      const optEl = e.target && typeof e.target.closest === 'function'
        ? e.target.closest('[data-exam-action="toggle-opt"]')
        : null;
      if (optEl) {
        e.preventDefault();
        examSimToggleEliminate(optEl.getAttribute('data-letter'));
      }
    });

    questionAreaEl.addEventListener('keydown', (e) => {
      if (e.key !== ' ' && e.key !== 'Enter') return;
      const optEl = e.target && typeof e.target.closest === 'function'
        ? e.target.closest('[data-exam-action="toggle-opt"]')
        : null;
      if (optEl && e.target === optEl) {
        e.preventDefault();
        examSimToggleOption(optEl.getAttribute('data-letter'));
      }
    });
  }

  if (breakdownEl) {
    breakdownEl.addEventListener('click', (e) => {
      const toggleBtn = e.target && typeof e.target.closest === 'function'
        ? e.target.closest('[data-exam-action="toggle-review-filter"]')
        : null;
      if (toggleBtn) {
        examSimState.showAllReview = !examSimState.showAllReview;
        examSimRenderResultsView();
      }
    });
  }

  if (modalEl) {
    modalEl.addEventListener('click', (e) => {
      if (e.target === modalEl) {
        examSimRequestClose();
      }
    });
  }

  document.addEventListener('keydown', examSimHandleKeydown);
}

function examSimHandleKeydown(e) {
  if (examSimState.phase !== 'active') return;
  if (e.ctrlKey || e.metaKey || e.altKey) return;

  const modalEl = document.getElementById('modal-exam-sim');
  if (!modalEl || modalEl.style.display !== 'flex') return;

  const confirmModal = document.getElementById('modal-app-confirm');
  if (confirmModal && confirmModal.style.display === 'flex') return;

  const lightboxModal = document.getElementById('media-lightbox-modal');
  if (lightboxModal && lightboxModal.style.display === 'flex') return;

  const activeEl = document.activeElement;
  const activeTag = activeEl && activeEl.tagName ? activeEl.tagName.toLowerCase() : '';
  if (activeTag === 'input' || activeTag === 'textarea' || activeTag === 'select' || (activeEl && activeEl.isContentEditable)) {
    return;
  }

  if (e.key === 'ArrowLeft') {
    e.preventDefault();
    examSimStep(-1);
  } else if (e.key === 'ArrowRight') {
    e.preventDefault();
    examSimStep(1);
  }
}
