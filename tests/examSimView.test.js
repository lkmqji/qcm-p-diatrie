import test from 'node:test';
import assert from 'node:assert/strict';

function createMockElement(tagName = 'div', id = '') {
  const listeners = new Map();
  const attrs = new Map();
  const el = {
    tagName: tagName.toUpperCase(),
    id,
    dataset: {},
    style: { setProperty() {} },
    value: '',
    disabled: false,
    innerHTML: '',
    textContent: '',
    isContentEditable: false,
    scrollTop: 0,
    classList: {
      _set: new Set(),
      add(...cls) { cls.forEach(c => this._set.add(c)); },
      remove(...cls) { cls.forEach(c => this._set.delete(c)); },
      toggle(c, force) {
        if (force === undefined) {
          if (this._set.has(c)) this._set.delete(c);
          else this._set.add(c);
        } else if (force) {
          this._set.add(c);
        } else {
          this._set.delete(c);
        }
      },
      contains(c) { return this._set.has(c); }
    },
    setAttribute(k, v) { attrs.set(k, String(v)); },
    getAttribute(k) { return attrs.has(k) ? attrs.get(k) : null; },
    addEventListener(type, fn) {
      if (!listeners.has(type)) listeners.set(type, []);
      listeners.get(type).push(fn);
    },
    dispatchEvent(evt) {
      const list = listeners.get(evt.type) || [];
      for (const fn of list) fn(evt);
    },
    querySelector() { return null; },
    querySelectorAll() { return []; },
    closest() { return null; },
    appendChild() {},
    remove() {},
    focus() {}
  };
  return el;
}

function setupExamSimDom() {
  const docListeners = new Map();
  const elements = new Map();
  const ids = [
    'modal-exam-sim', 'exam-sim-setup', 'exam-sim-active', 'exam-sim-results',
    'exam-sim-count', 'exam-sim-duration', 'exam-sim-scope',
    'exam-sim-timer', 'exam-sim-progress', 'exam-sim-nav-grid', 'exam-sim-question-area',
    'btn-start-exam-sim', 'btn-exam-prev', 'btn-exam-next', 'btn-exam-flag',
    'btn-exam-finish', 'btn-exam-push-errors', 'btn-exam-close-results',
    'btn-close-exam-sim', 'exam-sim-breakdown', 'exam-sim-score-20',
    'modal-app-confirm', 'media-lightbox-modal'
  ];
  for (const id of ids) {
    elements.set(id, createMockElement('div', id));
  }
  elements.get('exam-sim-count').value = '20';
  elements.get('exam-sim-duration').value = '30';
  elements.get('exam-sim-scope').value = 'all';

  globalThis.localStorage = {
    _store: new Map(),
    getItem(k) { return this._store.has(k) ? this._store.get(k) : null; },
    setItem(k, v) { this._store.set(k, String(v)); },
    removeItem(k) { this._store.delete(k); }
  };

  globalThis.window = globalThis;
  globalThis.document = {
    activeElement: null,
    documentElement: createMockElement('html'),
    body: createMockElement('body'),
    getElementById(id) { return elements.get(id) || null; },
    createElement(tag) { return createMockElement(tag); },
    querySelector() { return null; },
    querySelectorAll() { return []; },
    addEventListener(type, fn) {
      if (!docListeners.has(type)) docListeners.set(type, []);
      docListeners.get(type).push(fn);
    },
    dispatchEvent(evt) {
      const list = docListeners.get(evt.type) || [];
      for (const fn of list) fn(evt);
    }
  };

  return { elements };
}

test('buildExamSimQuestionSet integrates full clinical cases in order instead of isolated sub-questions', async () => {
  setupExamSimDom();
  const { buildExamSimQuestionSet } = await import('../src/views/examSimView.js');

  const allQuestions = [
    {
      uid: 'ch1_q1',
      id: 1,
      chapterId: 'ch1',
      chapterTitle: 'Cardio',
      clinical_case: null,
      question: 'Question isolée 1',
      options: [{ letter: 'A', text: 'Rep A', is_correct: true }]
    },
    {
      uid: 'ch1_cc_3',
      id: '10.3',
      chapterId: 'ch1',
      chapterTitle: 'Cardio',
      clinical_case: 'Un nourrisson de 6 mois présente une dyspnée aiguë.',
      question: 'Sous-question 3 : traitement ?',
      options: [{ letter: 'A', text: 'O2', is_correct: true }]
    },
    {
      uid: 'ch1_cc_1',
      id: '10.1',
      chapterId: 'ch1',
      chapterTitle: 'Cardio',
      clinical_case: 'Un nourrisson de 6 mois présente une dyspnée aiguë.',
      question: 'Sous-question 1 : diagnostic ?',
      options: [{ letter: 'A', text: 'Bronchiolite', is_correct: true }]
    },
    {
      uid: 'ch1_cc_2',
      id: '10.2',
      chapterId: 'ch1',
      chapterTitle: 'Cardio',
      clinical_case: 'Un nourrisson de 6 mois présente une dyspnée aiguë.',
      question: 'Sous-question 2 : examen ?',
      options: [{ letter: 'A', text: 'SpO2', is_correct: true }]
    }
  ];

  // Even if the pool only contains sub-question 10.2 (e.g. mistakes scope),
  // the full clinical case (10.1, 10.2, 10.3) must be included in exact order.
  const poolWithSingleSubQ = [allQuestions[3]];
  const { questions, caseMeta } = buildExamSimQuestionSet(poolWithSingleSubQ, allQuestions, 20);

  assert.equal(questions.length, 3);
  assert.deepEqual(questions.map(q => q.id), ['10.1', '10.2', '10.3']);
  assert.deepEqual(caseMeta[0], { caseNumber: 1, subIndex: 0, subTotal: 3, startIndex: 0, endIndex: 2 });
  assert.deepEqual(caseMeta[1], { caseNumber: 1, subIndex: 1, subTotal: 3, startIndex: 0, endIndex: 2 });
  assert.deepEqual(caseMeta[2], { caseNumber: 1, subIndex: 2, subTotal: 3, startIndex: 0, endIndex: 2 });
});

test('Exam Sim keyboard ArrowLeft/ArrowRight navigates between questions and clinical case sub-questions', async () => {
  const { elements } = setupExamSimDom();
  const { appState } = await import('../src/state/appState.js');
  const { initExamSimView, closeExamSimModal } = await import('../src/views/examSimView.js');

  appState.allQuestions = [
    {
      uid: 'cc_1',
      id: '5.1',
      chapterId: 'ch1',
      chapterTitle: 'Néphro',
      clinical_case: 'Enfant de 4 ans avec œdèmes.',
      question: 'Q1 du cas clinique',
      options: [{ letter: 'A', text: 'Syndrome néphrotique', is_correct: true }]
    },
    {
      uid: 'cc_2',
      id: '5.2',
      chapterId: 'ch1',
      chapterTitle: 'Néphro',
      clinical_case: 'Enfant de 4 ans avec œdèmes.',
      question: 'Q2 du cas clinique',
      options: [{ letter: 'A', text: 'Protéinurie', is_correct: true }]
    },
    {
      uid: 'cc_3',
      id: '5.3',
      chapterId: 'ch1',
      chapterTitle: 'Néphro',
      clinical_case: 'Enfant de 4 ans avec œdèmes.',
      question: 'Q3 du cas clinique',
      options: [{ letter: 'A', text: 'Corticoïdes', is_correct: true }]
    }
  ];

  initExamSimView();
  elements.get('modal-exam-sim').style.display = 'flex';
  elements.get('btn-start-exam-sim').dispatchEvent({ type: 'click' });

  assert.match(elements.get('exam-sim-progress').textContent, /^Question 1 \/ 3 \(Cas 1 • Q1\/3\)/);
  assert.match(elements.get('exam-sim-question-area').innerHTML, /exam-sim-case-stepper/);

  let prevented = false;
  globalThis.document.dispatchEvent({
    type: 'keydown',
    key: 'ArrowRight',
    preventDefault() { prevented = true; }
  });
  assert.equal(prevented, true);
  assert.match(elements.get('exam-sim-progress').textContent, /^Question 2 \/ 3 \(Cas 1 • Q2\/3\)/);

  globalThis.document.dispatchEvent({
    type: 'keydown',
    key: 'ArrowRight',
    preventDefault() {}
  });
  assert.match(elements.get('exam-sim-progress').textContent, /^Question 3 \/ 3 \(Cas 1 • Q3\/3\)/);

  // Typing in a textarea must NOT trigger arrow navigation
  globalThis.document.activeElement = { tagName: 'TEXTAREA' };
  globalThis.document.dispatchEvent({
    type: 'keydown',
    key: 'ArrowLeft',
    preventDefault() {}
  });
  assert.match(elements.get('exam-sim-progress').textContent, /^Question 3 \/ 3 \(Cas 1 • Q3\/3\)/);

  // Clear textarea focus and navigate back with ArrowLeft
  globalThis.document.activeElement = null;
  globalThis.document.dispatchEvent({
    type: 'keydown',
    key: 'ArrowLeft',
    preventDefault() {}
  });
  assert.match(elements.get('exam-sim-progress').textContent, /^Question 2 \/ 3 \(Cas 1 • Q2\/3\)/);

  closeExamSimModal();
});
