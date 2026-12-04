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

  // Before answering -> arena-question (prev allowed, next disabled, .option-item excluded)
  appState.isCurrentQuestionAnswered = false;
  let prePrevCalled = 0;
  const ctxPre = resolveQuickGestureContext({
    navigateToDistinctPreviousQuestion: () => { prePrevCalled++; }
  });
  assert.equal(ctxPre?.id, 'arena-question');
  assert.equal(ctxPre?.next, null);
  assert.deepEqual(ctxPre?.extraExcluded, ['.option-item']);
  ctxPre.prev();
  assert.equal(prePrevCalled, 1);

  // After answering -> arena-correction
  appState.isCurrentQuestionAnswered = true;
  let nextCalled = 0;
  let prevCalled = 0;
  const ctxArena = resolveQuickGestureContext({
    loadNextArenaQuestion: () => { nextCalled++; },
    navigateToDistinctPreviousQuestion: () => { prevCalled++; }
  });
  assert.equal(ctxArena?.id, 'arena-correction');
  assert.deepEqual(ctxArena?.extraExcluded, []);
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

  // Clinical sequential (before and after evaluation) & Clinical scroll
  appState.isClinicalRunActive = true;
  appState.clinicalRunState = {
    mode: 'sequential',
    currentIndex: 0,
    subQuestions: [{ uid: 'q1' }, { uid: 'q2' }],
    cardEvaluations: {}
  };
  const ctxSeqPre = resolveQuickGestureContext();
  assert.equal(ctxSeqPre?.id, 'clinical-sequential');
  assert.deepEqual(ctxSeqPre?.extraExcluded, ['.option-item']);
  appState.clinicalRunState.cardEvaluations.q1 = { isEvaluated: true, isCorrect: true };
  const ctxSeqPost = resolveQuickGestureContext();
  assert.equal(ctxSeqPost?.id, 'clinical-sequential-correction');
  assert.deepEqual(ctxSeqPost?.extraExcluded, []);

  appState.clinicalRunState.mode = 'scroll';
  const ctxScroll = resolveQuickGestureContext();
  assert.equal(ctxScroll?.id, 'clinical-scroll');
  assert.deepEqual(ctxScroll?.extraExcluded, ['[data-clinical-opt="true"]']);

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

test('initQuickGestures maps double left-click to Next and double right-click to Previous', async () => {
  setupMockEnv();
  const docListeners = {};
  globalThis.document.addEventListener = (ev, cb) => {
    docListeners[ev] = cb;
  };

  const { appState, setQuickGesturesEnabled } = await import('../src/state/appState.js');
  const { initQuickGestures } = await import('../src/utils/quickGestures.js');

  setQuickGesturesEnabled(true);
  appState.currentView = 'arena';
  appState.isCurrentQuestionAnswered = true;
  appState.historyCursor = -1;
  appState.isClinicalRunActive = false;

  let nextCount = 0;
  let prevCount = 0;
  initQuickGestures({
    loadNextArenaQuestion: () => { nextCount++; },
    navigateToDistinctPreviousQuestion: () => { prevCount++; }
  });

  const targetInsideArena = {
    nodeType: 1,
    closest: (sel) => sel === '#view-arena' ? {} : null
  };

  // Double left-click -> Next
  docListeners.click({ button: 0, clientX: 50, clientY: 50, target: targetInsideArena });
  docListeners.click({ button: 0, clientX: 52, clientY: 52, target: targetInsideArena });
  assert.equal(nextCount, 1);
  assert.equal(prevCount, 0);

  // Double right-click -> Previous (with preventDefault)
  let prevented = 0;
  const ctxEvent = () => ({
    clientX: 60,
    clientY: 60,
    target: targetInsideArena,
    preventDefault() { prevented++; }
  });
  docListeners.contextmenu(ctxEvent());
  docListeners.contextmenu(ctxEvent());
  assert.equal(prevented, 2);
  assert.equal(prevCount, 1);
  assert.equal(nextCount, 1);

  // Native e.detail === 2 without prior tracked click (e.g. double-click on text) -> Next
  docListeners.mousedown({ button: 0, clientX: 80, clientY: 80 });
  docListeners.click({ button: 0, detail: 2, clientX: 81, clientY: 80, target: targetInsideArena });
  assert.equal(nextCount, 2);

  // Drag selection on text (dist > 8px) -> does NOT trigger Next even with detail === 2
  docListeners.mousedown({ button: 0, clientX: 80, clientY: 80 });
  docListeners.click({ button: 0, detail: 2, clientX: 140, clientY: 80, target: targetInsideArena });
  assert.equal(nextCount, 2);

  // Active text selection (e.g. double-click on a word) -> preserves selection, does NOT trigger Next or block contextmenu
  globalThis.window.getSelection = () => ({ isCollapsed: false, toString: () => 'bronchiolite' });
  docListeners.mousedown({ button: 0, clientX: 90, clientY: 90 });
  docListeners.click({ button: 0, detail: 2, clientX: 90, clientY: 90, target: targetInsideArena });
  assert.equal(nextCount, 2);

  let preventedWhileSelected = 0;
  docListeners.contextmenu({
    clientX: 90,
    clientY: 90,
    target: targetInsideArena,
    preventDefault() { preventedWhileSelected++; }
  });
  assert.equal(preventedWhileSelected, 0);
  delete globalThis.window.getSelection;
});

test('isPointStrictlyOverTextGlyph hits only tight non-whitespace glyph rects and rejects nearby empty space', async () => {
  setupMockEnv();
  const { isPointStrictlyOverTextGlyph } = await import('../src/utils/selectionTranslator.js');

  const textNode = {
    nodeType: 3,
    nodeValue: '  Mettre sous antipsychotiques  ',
    parentElement: null
  };
  const optionItem = {
    nodeType: 1,
    childNodes: [textNode],
    closest: () => null,
    matches: () => false,
    getBoundingClientRect: () => ({ left: 446, right: 1256, top: 1215, bottom: 1277, width: 810, height: 62 })
  };
  textNode.parentElement = optionItem;

  let lastStart = -1;
  let lastEnd = -1;
  globalThis.document.createRange = () => ({
    setStart(_n, s) { lastStart = s; },
    setEnd(_n, e) { lastEnd = e; },
    getClientRects: () => [{ left: 490, right: 720, top: 1234, bottom: 1256, width: 230, height: 22 }]
  });

  // Directly on rendered word glyphs -> true (with trimmed offsets 2..30)
  assert.equal(isPointStrictlyOverTextGlyph(600, 1245, optionItem), true);
  assert.equal(lastStart, 2);
  assert.equal(lastEnd, 30);

  // Far to the right in the empty space of .option-item (x=1155) -> false
  assert.equal(isPointStrictlyOverTextGlyph(1155, 1245, optionItem), false);

  // 15px to the right of the last word -> false
  assert.equal(isPointStrictlyOverTextGlyph(735, 1245, optionItem), false);

  // Inside excluded UI header (.clinical-case-header) -> false
  const headerEl = {
    nodeType: 1,
    childNodes: [textNode],
    closest: (sel) => sel === '.clinical-case-header' ? {} : null,
    matches: () => false,
    getBoundingClientRect: () => ({ left: 400, right: 1200, top: 300, bottom: 350, width: 800, height: 50 })
  };
  assert.equal(isPointStrictlyOverTextGlyph(600, 1245, headerEl), false);
});

test('question transition cooldown (650 ms) blocks accidental double-click validation while keeping single click active', async () => {
  const {
    QUESTION_TRANSITION_COOLDOWN_MS,
    createDoubleTapTracker,
    markQuestionTransition,
    resetQuestionTransitionCooldown,
    isQuestionTransitionCooldownActive,
    evaluateOptionTapAction
  } = await import('../src/utils/quickGestures.js');

  assert.equal(QUESTION_TRANSITION_COOLDOWN_MS, 650);
  resetQuestionTransitionCooldown();
  assert.equal(isQuestionTransitionCooldownActive(QUESTION_TRANSITION_COOLDOWN_MS, 1000), false);

  markQuestionTransition(1000);
  assert.equal(isQuestionTransitionCooldownActive(QUESTION_TRANSITION_COOLDOWN_MS, 1000), true);
  assert.equal(isQuestionTransitionCooldownActive(QUESTION_TRANSITION_COOLDOWN_MS, 1649), true);
  assert.equal(isQuestionTransitionCooldownActive(QUESTION_TRANSITION_COOLDOWN_MS, 1650), false);
  // Negative clock skew never locks permanently
  assert.equal(isQuestionTransitionCooldownActive(QUESTION_TRANSITION_COOLDOWN_MS, 900), false);

  const tracker = createDoubleTapTracker({ maxDelayMs: 480, maxDistPx: 36 });

  // 1. Trailing native double-click (detail >= 2) landing right after question swap -> ignored
  assert.equal(
    evaluateOptionTapAction({ tracker, key: 'opt_0', x: 100, y: 100, detail: 2, now: 1080 }),
    'ignore'
  );

  // 2. Two rapid clicks during cooldown -> both stay single selection (no auto-validation)
  assert.equal(
    evaluateOptionTapAction({ tracker, key: 'opt_0', x: 100, y: 100, detail: 1, now: 1200 }),
    'single'
  );
  assert.equal(
    evaluateOptionTapAction({ tracker, key: 'opt_0', x: 102, y: 101, detail: 1, now: 1350 }),
    'single'
  );

  // 3. A click inside cooldown (1500) cannot pair with a click right after cooldown (1700)
  assert.equal(
    evaluateOptionTapAction({ tracker, key: 'opt_0', x: 100, y: 100, detail: 1, now: 1500 }),
    'single'
  );
  assert.equal(
    evaluateOptionTapAction({ tracker, key: 'opt_0', x: 100, y: 100, detail: 1, now: 1700 }),
    'single'
  );

  // 4. Rapid double-tap AFTER cooldown (>= 650 ms) triggers double-tap validation normally
  assert.equal(
    evaluateOptionTapAction({ tracker, key: 'opt_0', x: 100, y: 100, detail: 1, now: 1850 }),
    'double'
  );

  // 5. Native detail === 2 AFTER cooldown triggers double-tap validation normally
  assert.equal(
    evaluateOptionTapAction({ tracker, key: 'opt_1', x: 100, y: 150, detail: 2, now: 2000 }),
    'double'
  );

  resetQuestionTransitionCooldown();
});
