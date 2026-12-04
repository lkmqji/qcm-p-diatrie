// ============================================================================
// Gestes Rapides Souris & Tactile (Double-appui option + Double-clic Navigation)
// ============================================================================
import {
  appState,
  getDomModals,
  isQuickGesturesEnabled
} from '../state/appState.js';
import { isAnyModalOpen, closeModal } from './uiDialogs.js';
import {
  hasActiveTextSelection,
  closeSelectionTranslatePopover
} from './selectionTranslator.js';

const EXCLUDED_GESTURE_SELECTORS = [
  'button',
  'a',
  'input',
  'textarea',
  'select',
  'label',
  'summary',
  '[contenteditable="true"]',
  '[role="button"]',
  '.btn-option-eliminate',
  '#arena-ai-chatbox',
  '#btn-arena-ai-chat',
  '#arena-personal-note-box',
  '.selection-translate-popover',
  '.medical-media-card',
  '.media-lightbox-overlay',
  '.arena-top-bar',
  '.arena-session-hud',
  '.clinical-run-bar',
  '.arena-actions-bar',
  '.clinical-sequential-stepper-wrap',
  '.modal-header',
  '.exam-sim-nav-panel',
  '.exam-sim-footer',
  '.exam-sim-header',
  '.exam-sim-case-stepper',
  '.exam-sim-media-row'
];

let quickGesturesInitialized = false;
let quickGestureCallbacks = {};
export const QUESTION_TRANSITION_COOLDOWN_MS = 650;
let lastQuestionTransitionAt = 0;
let activeLeftTracker = null;
let activeRightTracker = null;

/**
 * Marks the start of a question transition cooldown so accidental double-clicks
 * or Enter presses immediately after a question change cannot auto-validate.
 */
export function markQuestionTransition(now = Date.now()) {
  const safeNow = Number.isFinite(Number(now)) ? Number(now) : Date.now();
  lastQuestionTransitionAt = safeNow;
  activeLeftTracker?.reset();
  activeRightTracker?.reset();
  return lastQuestionTransitionAt;
}

/**
 * Clears any active question transition cooldown (useful on view exit or tests).
 */
export function resetQuestionTransitionCooldown() {
  lastQuestionTransitionAt = 0;
}

/**
 * Returns true while within the post-transition latency window (< cooldownMs).
 */
export function isQuestionTransitionCooldownActive(
  cooldownMs = QUESTION_TRANSITION_COOLDOWN_MS,
  now = Date.now()
) {
  if (!lastQuestionTransitionAt || cooldownMs <= 0) return false;
  const safeNow = Number.isFinite(Number(now)) ? Number(now) : Date.now();
  const elapsed = safeNow - lastQuestionTransitionAt;
  return elapsed >= 0 && elapsed < cooldownMs;
}

/**
 * Evaluates a pointer click on a QCM option against the post-transition cooldown
 * and double-tap detector:
 * - 'ignore': trailing double-click (detail >= 2) landed during cooldown -> skip toggle & submit.
 * - 'double': confirmed double-tap outside cooldown -> ensure selected & submit.
 * - 'single': normal single tap -> toggle selection only.
 */
export function evaluateOptionTapAction({
  tracker,
  key,
  x = 0,
  y = 0,
  detail = 1,
  wasDrag = false,
  quickGesturesEnabled = true,
  cooldownMs = QUESTION_TRANSITION_COOLDOWN_MS,
  now = Date.now()
} = {}) {
  if (isQuestionTransitionCooldownActive(cooldownMs, now)) {
    tracker?.reset();
    if (Number(detail) >= 2) {
      return 'ignore';
    }
    return 'single';
  }

  if (quickGesturesEnabled && !wasDrag) {
    const isDoubleTap = Boolean(tracker?.register(key, x, y, now)) || Number(detail) === 2;
    if (isDoubleTap) {
      tracker?.reset();
      return 'double';
    }
  } else if (wasDrag) {
    tracker?.reset();
  }

  return 'single';
}

/**
 * Pure double-tap / double-click detector based on target key, time delta, and pointer distance.
 */
export function createDoubleTapTracker({ maxDelayMs = 340, maxDistPx = 28 } = {}) {
  let lastTap = null;

  return {
    register(key, x = 0, y = 0, now = Date.now()) {
      const safeKey = key === undefined || key === null ? '' : String(key);
      const safeX = Number.isFinite(Number(x)) ? Number(x) : 0;
      const safeY = Number.isFinite(Number(y)) ? Number(y) : 0;

      if (
        lastTap &&
        lastTap.key === safeKey &&
        (now - lastTap.time) <= maxDelayMs &&
        Math.hypot(safeX - lastTap.x, safeY - lastTap.y) <= maxDistPx
      ) {
        lastTap = null;
        return true;
      }

      lastTap = { key: safeKey, x: safeX, y: safeY, time: now };
      return false;
    },
    reset() {
      lastTap = null;
    }
  };
}

function normalizeEventElement(target) {
  if (!target) return null;
  if (target.nodeType === 3) return target.parentElement || null;
  return target;
}

export function isGestureExcludedTarget(target, extraSelectors = []) {
  const el = normalizeEventElement(target);
  if (!el || typeof el.closest !== 'function') return true;
  if (EXCLUDED_GESTURE_SELECTORS.some(sel => Boolean(el.closest(sel)))) {
    return true;
  }
  if (Array.isArray(extraSelectors) && extraSelectors.length > 0) {
    if (extraSelectors.some(sel => Boolean(el.closest(sel)))) {
      return true;
    }
  }
  return false;
}

function isModalVisible(modalEl) {
  return Boolean(modalEl && modalEl.style && modalEl.style.display === 'flex');
}

export function resolveQuickGestureContext(callbacks = quickGestureCallbacks) {
  if (!isQuickGesturesEnabled()) return null;

  const modals = getDomModals();
  if (isModalVisible(modals.confirm)) return null;

  if (typeof document !== 'undefined') {
    const lightbox = document.getElementById('media-lightbox-modal');
    if (isModalVisible(lightbox)) return null;
  }

  // 1. Error modal (#modal-error)
  if (isModalVisible(modals.error)) {
    return {
      id: 'error-modal',
      containerSelector: '#modal-error .modal-content',
      extraExcluded: [],
      next: () => callbacks.closeErrorModalAndContinue?.(),
      prev: () => {
        if (modals.error) closeModal(modals.error);
        callbacks.navigateToDistinctPreviousQuestion?.();
      }
    };
  }

  // 2. Clinical Case Summary modal (#modal-clinical-case-summary)
  if (isModalVisible(modals.clinicalSummary)) {
    return {
      id: 'clinical-summary-modal',
      containerSelector: '#modal-clinical-case-summary .modal-content',
      extraExcluded: [],
      next: () => {
        if (typeof window !== 'undefined') window.closeClinicalCaseSummaryModal?.();
      },
      prev: null
    };
  }

  // 3. Exam Simulator modal (#modal-exam-sim) in active phase
  if (isModalVisible(modals.examSim) && callbacks.isExamSimActive?.()) {
    return {
      id: 'exam-sim',
      containerSelector: '#modal-exam-sim .exam-sim-modal-card',
      extraExcluded: ['.exam-sim-option-item'],
      next: () => callbacks.examSimStep?.(1),
      prev: () => callbacks.examSimStep?.(-1)
    };
  }

  // Block gestures if any other modal or AI chatbox is open
  if (isAnyModalOpen()) return null;
  if (callbacks.isAiChatboxOpen?.()) return null;

  if (appState.currentView !== 'arena') return null;

  // 4. Arena History Review mode
  if (appState.historyCursor >= 0) {
    const histEntry = appState.answeredHistory[appState.historyCursor];
    return {
      id: 'arena-history',
      containerSelector: '#view-arena',
      extraExcluded: [],
      next: () => {
        if (
          histEntry?.type === 'clinical_case' &&
          Array.isArray(histEntry.subQuestions) &&
          (histEntry.activeSubIndex || 0) < histEntry.subQuestions.length - 1
        ) {
          if (typeof window !== 'undefined') window.navClinicalSequentialStep?.(1);
          return;
        }
        if (typeof window !== 'undefined') window.navigateHistoryNext?.();
      },
      prev: () => {
        if (
          histEntry?.type === 'clinical_case' &&
          (histEntry.activeSubIndex || 0) > 0
        ) {
          if (typeof window !== 'undefined') window.navClinicalSequentialStep?.(-1);
          return;
        }
        if (typeof window !== 'undefined') window.navigateHistoryPrev?.();
      }
    };
  }

  // 5. Clinical Case mode (Sequential before/after evaluation, and Scroll mode)
  if (appState.isClinicalRunActive && appState.clinicalRunState) {
    if (appState.clinicalRunState.mode === 'scroll') {
      return {
        id: 'clinical-scroll',
        containerSelector: '#view-arena',
        extraExcluded: ['[data-clinical-opt="true"]'],
        next: () => {
          if (typeof window !== 'undefined') window.navClinicalScrollStep?.(1);
        },
        prev: () => {
          if (typeof window !== 'undefined') window.navClinicalScrollStep?.(-1);
        }
      };
    }

    if (appState.clinicalRunState.mode !== 'sequential') return null;
    const subQ = appState.clinicalRunState.subQuestions?.[appState.clinicalRunState.currentIndex];
    const isEvaluated = Boolean(subQ && appState.clinicalRunState.cardEvaluations?.[subQ.uid]);
    const isLast = appState.clinicalRunState.currentIndex >= (appState.clinicalRunState.subQuestions?.length || 0) - 1;

    return {
      id: isEvaluated ? 'clinical-sequential-correction' : 'clinical-sequential',
      containerSelector: '#view-arena',
      extraExcluded: isEvaluated ? [] : ['.option-item'],
      next: () => {
        if (isEvaluated && isLast) {
          if (typeof window !== 'undefined') window.validateAllClinicalSubQuestions?.();
        } else if (typeof window !== 'undefined') {
          window.navClinicalSequentialStep?.(1);
        }
      },
      prev: () => {
        if (typeof window !== 'undefined') window.navClinicalSequentialStep?.(-1);
      }
    };
  }

  // 6. Standard Arena QCM / CROQ correction screen
  if (appState.isCurrentQuestionAnswered) {
    return {
      id: 'arena-correction',
      containerSelector: '#view-arena',
      extraExcluded: [],
      next: () => callbacks.loadNextArenaQuestion?.(),
      prev: () => callbacks.navigateToDistinctPreviousQuestion?.()
    };
  }

  // 7. Standard Arena unanswered question (allow Previous via double right-click; Next disabled)
  return {
    id: 'arena-question',
    containerSelector: '#view-arena',
    extraExcluded: ['.option-item'],
    next: null,
    prev: () => callbacks.navigateToDistinctPreviousQuestion?.()
  };
}

function isTargetInsideContext(target, ctx) {
  if (!ctx || !ctx.containerSelector) return false;
  const el = normalizeEventElement(target);
  if (!el || typeof el.closest !== 'function') return false;
  return Boolean(el.closest(ctx.containerSelector));
}

export function initQuickGestures(callbacks = {}) {
  quickGestureCallbacks = { ...quickGestureCallbacks, ...(callbacks || {}) };
  if (quickGesturesInitialized || typeof document === 'undefined' || typeof document.addEventListener !== 'function') {
    return;
  }
  quickGesturesInitialized = true;

  const rightTracker = createDoubleTapTracker({ maxDelayMs: 480, maxDistPx: 36 });
  const leftTracker = createDoubleTapTracker({ maxDelayMs: 480, maxDistPx: 36 });
  activeRightTracker = rightTracker;
  activeLeftTracker = leftTracker;
  let lastDownPos = null;

  const recordDown = (e) => {
    if (e && (e.button === undefined || e.button === 0)) {
      lastDownPos = { x: e.clientX || 0, y: e.clientY || 0 };
    }
  };
  document.addEventListener('pointerdown', recordDown);
  document.addEventListener('mousedown', recordDown);

  document.addEventListener('contextmenu', (e) => {
    if (hasActiveTextSelection()) {
      rightTracker.reset();
      return;
    }
    const ctx = resolveQuickGestureContext();
    if (!ctx || typeof ctx.prev !== 'function') return;
    if (!isTargetInsideContext(e.target, ctx)) return;
    if (isGestureExcludedTarget(e.target, ctx.extraExcluded)) return;

    e.preventDefault();
    if (rightTracker.register(ctx.id, e.clientX || 0, e.clientY || 0)) {
      closeSelectionTranslatePopover({ clearSelection: true });
      ctx.prev();
    }
  });

  document.addEventListener('click', (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;

    const x = e.clientX || 0;
    const y = e.clientY || 0;
    const wasDrag = Boolean(lastDownPos && Math.hypot(x - lastDownPos.x, y - lastDownPos.y) > 8);
    lastDownPos = null;
    if (wasDrag || hasActiveTextSelection()) {
      leftTracker.reset();
      return;
    }

    const ctx = resolveQuickGestureContext();
    if (!ctx || typeof ctx.next !== 'function') return;
    if (!isTargetInsideContext(e.target, ctx)) return;
    if (isGestureExcludedTarget(e.target, ctx.extraExcluded)) return;

    const isTrackedDouble = leftTracker.register(ctx.id, x, y);
    const isNativeDouble = e.detail === 2;
    if (isTrackedDouble || isNativeDouble) {
      leftTracker.reset();
      closeSelectionTranslatePopover({ clearSelection: true });
      ctx.next();
    }
  });
}
