import test, { afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { createMemoryStorage } from './helpers/mockDom.js';

const origWindow = globalThis.window;
const origDocument = globalThis.document;
const origLocalStorage = globalThis.localStorage;

afterEach(() => {
  if (origWindow === undefined) delete globalThis.window;
  else globalThis.window = origWindow;

  if (origDocument === undefined) delete globalThis.document;
  else globalThis.document = origDocument;

  if (origLocalStorage === undefined) delete globalThis.localStorage;
  else globalThis.localStorage = origLocalStorage;
});

function setupMockEnv() {
  globalThis.localStorage = createMemoryStorage();
  const elements = new Map();
  const getEl = (id) => {
    if (!elements.has(id)) {
      elements.set(id, {
        id,
        dataset: {},
        style: { display: 'none' },
        classList: {
          _set: new Set(),
          add(...c) { c.forEach(x => this._set.add(x)); },
          remove(...c) { c.forEach(x => this._set.delete(x)); },
          toggle(c, f) {
            if (f === true) { this._set.add(c); return true; }
            if (f === false) { this._set.delete(c); return false; }
            if (this._set.has(c)) { this._set.delete(c); return false; }
            this._set.add(c); return true;
          },
          contains(c) { return this._set.has(c); }
        },
        setAttribute() {},
        addEventListener() {},
        appendChild() {},
        remove() {},
        children: [],
        querySelector() { return null; },
        querySelectorAll() { return []; }
      });
    }
    return elements.get(id);
  };
  globalThis.document = {
    documentElement: { dataset: {} },
    body: { classList: { toggle() {} }, appendChild() {} },
    getElementById: getEl,
    createElement: (tag) => getEl(`created_${tag}_${Math.random()}`),
    querySelector: () => null,
    querySelectorAll: () => []
  };
  globalThis.window = globalThis;
  return { getEl };
}

test('createDoubleTapTracker detects rapid same-target taps and rejects slow/far/different taps', async () => {
  const { createDoubleTapTracker } = await import('../src/utils/quickGestures.js');
  const tracker = createDoubleTapTracker({ maxDelayMs: 340, maxDistPx: 28 });

  // 1st tap -> false, 2nd rapid tap -> true, 3rd tap -> false (reset)
  assert.equal(tracker.register('opt_0', 100, 100, 1000), false);
  assert.equal(tracker.register('opt_0', 105, 104, 1200), true);
  assert.equal(tracker.register('opt_0', 105, 104, 1250), false);

  // Different key -> false
  assert.equal(tracker.register('opt_1', 105, 104, 1300), false);

  // Slow tap (> 340ms) -> false
  assert.equal(tracker.register('opt_1', 105, 104, 1700), false);

  // Far tap (> 28px) -> false
  assert.equal(tracker.register('opt_1', 200, 104, 1800), false);
});

test('isGestureExcludedTarget blocks interactive controls, chatbox, and translator UI', async () => {
  const { isGestureExcludedTarget } = await import('../src/utils/quickGestures.js');

  const excludedEl = {
    nodeType: 1,
    closest: (sel) => sel === 'button' || sel === '#arena-ai-chatbox'
  };
  assert.equal(isGestureExcludedTarget(excludedEl), true);

  const optionExtraExcluded = {
    nodeType: 1,
    closest: (sel) => sel === '.exam-sim-option-item'
  };
  assert.equal(isGestureExcludedTarget(optionExtraExcluded), false);
  assert.equal(isGestureExcludedTarget(optionExtraExcluded, ['.exam-sim-option-item']), true);

  const plainExplanationEl = {
    nodeType: 1,
    closest: () => null
  };
  assert.equal(isGestureExcludedTarget(plainExplanationEl), false);
});

test('resolveQuickGestureContext respects enabled toggle and active Arena/Modal states', async () => {
  const { getEl } = setupMockEnv();
  const { appState, setQuickGesturesEnabled } = await import('../src/state/appState.js');
  const { resolveQuickGestureContext } = await import('../src/utils/quickGestures.js');

  setQuickGesturesEnabled(true);
  appState.currentView = 'arena';
  appState.historyCursor = -1;
  appState.isClinicalRunActive = false;
  appState.clinicalRunState = null;

  // Before answering -> null
  appState.isCurrentQuestionAnswered = false;
  assert.equal(resolveQuickGestureContext(), null);

  // After answering -> arena-correction
  appState.isCurrentQuestionAnswered = true;
  let nextCalled = 0;
  let prevCalled = 0;
  const ctxArena = resolveQuickGestureContext({
    loadNextArenaQuestion: () => { nextCalled++; },
    navigateToDistinctPreviousQuestion: () => { prevCalled++; }
  });
  assert.equal(ctxArena?.id, 'arena-correction');
  ctxArena.next();
  ctxArena.prev();
  assert.equal(nextCalled, 1);
  assert.equal(prevCalled, 1);

  // Error modal open -> error-modal
  const errModal = getEl('modal-error');
  errModal.style.display = 'flex';
  let errNextCalled = 0;
  const ctxErr = resolveQuickGestureContext({
    closeErrorModalAndContinue: () => { errNextCalled++; }
  });
  assert.equal(ctxErr?.id, 'error-modal');
  ctxErr.next();
  assert.equal(errNextCalled, 1);
  errModal.style.display = 'none';

  // Clinical sequential evaluated -> clinical-sequential-correction
  appState.isClinicalRunActive = true;
  appState.clinicalRunState = {
    mode: 'sequential',
    currentIndex: 0,
    subQuestions: [{ uid: 'q1' }, { uid: 'q2' }],
    cardEvaluations: {}
  };
  assert.equal(resolveQuickGestureContext(), null);
  appState.clinicalRunState.cardEvaluations.q1 = { isEvaluated: true, isCorrect: true };
  assert.equal(resolveQuickGestureContext()?.id, 'clinical-sequential-correction');

  // Exam sim active -> exam-sim with .exam-sim-option-item excluded
  appState.isClinicalRunActive = false;
  const examModal = getEl('modal-exam-sim');
  examModal.style.display = 'flex';
  const ctxExam = resolveQuickGestureContext({ isExamSimActive: () => true });
  assert.equal(ctxExam?.id, 'exam-sim');
  assert.deepEqual(ctxExam?.extraExcluded, ['.exam-sim-option-item']);
  examModal.style.display = 'none';

  // Disabled in settings -> null
  setQuickGesturesEnabled(false);
  assert.equal(resolveQuickGestureContext(), null);
  setQuickGesturesEnabled(true);
});

test('ensureOptionSelected keeps option checked on double-tap and navigateToDistinctPreviousQuestion skips current question', async () => {
  setupMockEnv();
  const { appState } = await import('../src/state/appState.js');
  const { ensureOptionSelected, navigateToDistinctPreviousQuestion } = await import('../src/views/arenaView.js');

  appState.selectedOptionIds.clear();
  const fakeItem = {
    dataset: { optId: 'opt_A' },
    classList: {
      _set: new Set(['is-eliminated']),
      add(c) { this._set.add(c); },
      remove(c) { this._set.delete(c); },
      contains(c) { return this._set.has(c); }
    },
    attrs: {},
    setAttribute(k, v) { this.attrs[k] = v; },
    querySelector() { return null; }
  };

  ensureOptionSelected(fakeItem);
  assert.equal(appState.selectedOptionIds.has('opt_A'), true);
  assert.equal(fakeItem.classList.contains('selected'), true);
  assert.equal(fakeItem.classList.contains('is-eliminated'), false);

  // Calling again does not deselect it
  ensureOptionSelected(fakeItem);
  assert.equal(appState.selectedOptionIds.has('opt_A'), true);

  // Distinct previous question skips index 0 (just answered) -> index 1
  appState.historyCursor = -1;
  appState.answeredHistory = [
    { question: { uid: 'q_current', question: 'Q2', options: [] }, userAnswerLetters: ['A'], isCorrect: true },
    { question: { uid: 'q_prev', question: 'Q1', options: [] }, userAnswerLetters: ['B'], isCorrect: true }
  ];
  const moved = navigateToDistinctPreviousQuestion();
  assert.equal(moved, true);
  assert.equal(appState.historyCursor, 1);

  // Only 1 item in history while historyCursor === -1 -> does not jump to self
  appState.historyCursor = -1;
  appState.answeredHistory = [
    { question: { uid: 'q_only', question: 'Q1', options: [] }, userAnswerLetters: ['A'], isCorrect: true }
  ];
  assert.equal(navigateToDistinctPreviousQuestion(), false);
  assert.equal(appState.historyCursor, -1);
});
