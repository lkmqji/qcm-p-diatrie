import { describe, it, beforeEach, afterEach, mock } from 'node:test';
import assert from 'node:assert/strict';
import { installMockBrowserEnv } from './helpers/mockDom.js';

installMockBrowserEnv();

const { QueueEngine, slimNote, hydrateNote, invalidateGlobalQuestionsIndex } = await import('../src/services/queueEngine.js');
const { setActiveModuleId, setExamDate, getExamDate } = await import('../src/services/moduleCatalog.js');
const { resolveStorageKey } = await import('../src/services/storageScope.js');

const SAMPLE_CHAPTERS = [
  { id: 'chap_a', title: 'Chapitre A', count: 4 },
  { id: 'chap_b', title: 'Chapitre B', count: 2 }
];

const SAMPLE_QUESTIONS = [
  {
    uid: 'chap_a_1',
    chapterId: 'chap_a',
    chapterTitle: 'Chapitre A',
    id: 1,
    type: 'QCU',
    is_croq: false,
    question: 'Question 1',
    options: [
      { id: 1, letter: 'A', text: 'Opt A', is_correct: true },
      { id: 2, letter: 'B', text: 'Opt B', is_correct: false }
    ],
    explanation: 'Explication Q1'
  },
  {
    uid: 'chap_a_2',
    chapterId: 'chap_a',
    chapterTitle: 'Chapitre A',
    id: '2.1',
    type: 'QCU',
    is_croq: false,
    clinical_case: 'Vignette clinique',
    question: 'Sous-question 2.1',
    options: [{ id: 3, letter: 'A', text: 'Oui', is_correct: true }],
    explanation: 'Exp 2.1'
  },
  {
    uid: 'chap_a_3',
    chapterId: 'chap_a',
    chapterTitle: 'Chapitre A',
    id: '2.2',
    type: 'QCU',
    is_croq: false,
    clinical_case: 'Vignette clinique',
    question: 'Sous-question 2.2',
    options: [{ id: 4, letter: 'A', text: 'Oui', is_correct: true }],
    explanation: 'Exp 2.2'
  },
  {
    uid: 'chap_a_4',
    chapterId: 'chap_a',
    chapterTitle: 'Chapitre A',
    id: 4,
    type: 'CROQ',
    is_croq: true,
    question: 'Question ouverte CROQ A4',
    options: [],
    croq_answer: 'Réponse officielle CROQ A4',
    explanation: 'Exp CROQ A4'
  },
  {
    uid: 'chap_b_1',
    chapterId: 'chap_b',
    chapterTitle: 'Chapitre B',
    id: 1,
    type: 'QCU',
    is_croq: false,
    question: 'Question B1',
    options: [{ id: 5, letter: 'A', text: 'Oui', is_correct: true }],
    explanation: ''
  },
  {
    uid: 'chap_b_2',
    chapterId: 'chap_b',
    chapterTitle: 'Chapitre B',
    id: 2,
    type: 'QCM',
    is_croq: false,
    question: 'Question B2',
    options: [
      { id: 6, letter: 'A', text: 'Vrai', is_correct: true },
      { id: 7, letter: 'B', text: 'Faux', is_correct: false }
    ],
    explanation: 'Exp B2'
  }
];

const PSY_SAMPLE_CHAPTERS = [
  { id: 'schizophrenies', title: 'Schizophrénies', count: 2 }
];

const PSY_SAMPLE_QUESTIONS = [
  {
    uid: 'psy_schizophrenies_1',
    chapterId: 'schizophrenies',
    chapterTitle: 'Schizophrénies',
    id: 1,
    type: 'QCU',
    is_croq: false,
    question: 'Question Psy 1',
    options: [{ id: 101, letter: 'A', text: 'Oui', is_correct: true }],
    explanation: 'Exp Psy 1'
  },
  {
    uid: 'psy_schizophrenies_2',
    chapterId: 'schizophrenies',
    chapterTitle: 'Schizophrénies',
    id: 2,
    type: 'QCU',
    is_croq: false,
    question: 'Question Psy 2',
    options: [{ id: 102, letter: 'A', text: 'Oui', is_correct: true }],
    explanation: 'Exp Psy 2'
  }
];

describe('QueueEngine SRS, Clinical Cases, Targeted Drills, Bookmarks & v3 Backup', () => {
  beforeEach(() => {
    globalThis.localStorage.clear();
    invalidateGlobalQuestionsIndex();
  });

  afterEach(() => {
    mock.timers.reset();
    delete globalThis.window.PEDIA_QUESTIONS;
    delete globalThis.window.PSY_QUESTIONS;
    delete globalThis.window.MODULE_DATASETS;
    invalidateGlobalQuestionsIndex();
    globalThis.localStorage.clear();
  });

  it('uses local calendar date (not UTC) in getTodayTracker around midnight local time', () => {
    const midnightPlus30 = new Date(2026, 10, 25, 0, 30, 0);
    mock.timers.enable({ apis: ['Date'], now: midnightPlus30 });

    const engine = new QueueEngine(SAMPLE_QUESTIONS, SAMPLE_CHAPTERS);
    const tracker = engine.getTodayTracker();
    assert.equal(tracker.dateStr, '2026-11-25');
    assert.equal(tracker.dateStr, engine.getTodayDateStr());
  });

  it('clears a question after 3 successes and increases target up to 10 on mistakes', () => {
    const engine = new QueueEngine(SAMPLE_QUESTIONS, SAMPLE_CHAPTERS);
    engine.initSession([]);
    const uid = 'chap_a_1';

    // 1 mistake -> target becomes 4
    const idx1 = engine.queue.indexOf(uid);
    engine.cursor = idx1;
    const failRes = engine.handleFailure(uid);
    assert.equal(failRes.newTarget, 4);
    assert.equal(failRes.mistakes, 1);

    // 4 successes -> mastered and removed
    for (let i = 0; i < 4; i++) {
      engine.cursor = engine.queue.indexOf(uid);
      const res = engine.handleSuccess(uid);
      if (i < 3) {
        assert.equal(res.permanentlyRemoved, false);
      } else {
        assert.equal(res.permanentlyRemoved, true);
      }
    }
    assert.equal(engine.getQuestionStats(uid).done, true);
    assert.equal(engine.queue.includes(uid), false);
  });

  it('decrements current successes when target is capped at 10 and another mistake occurs', () => {
    const engine = new QueueEngine(SAMPLE_QUESTIONS, SAMPLE_CHAPTERS);
    engine.initSession([]);
    const uid = 'chap_a_1';
    engine.stats[uid] = { target: 10, current: 7, mistakes: 7, done: false };
    engine.cursor = engine.queue.indexOf(uid);

    const failRes = engine.handleFailure(uid);
    assert.equal(failRes.newTarget, 10);
    assert.equal(failRes.current, 6);
    assert.equal(failRes.decremented, true);
  });

  it('resets st.done to false when a previously mastered question fails', () => {
    const engine = new QueueEngine(SAMPLE_QUESTIONS, SAMPLE_CHAPTERS);
    engine.initSession([], { shuffle: false });
    const uid = 'chap_a_1';
    engine.stats[uid] = { target: 3, current: 3, mistakes: 0, done: true };
    engine.queue = engine.queue.filter(id => id !== uid);

    const res = engine.handleFailure(uid);
    assert.equal(engine.getQuestionStats(uid).done, false);
    assert.equal(engine.getQuestionStats(uid).mistakes, 1);
    assert.equal(res.newTarget, 4);
    assert.equal(engine.queue.includes(uid), true);
  });

  it('getCurrentQuestion does not trigger premature victory when >50% leading items are done, snoozed, or orphaned', () => {
    const engine = new QueueEngine(SAMPLE_QUESTIONS, SAMPLE_CHAPTERS);
    const today = engine.getTodayDateStr();

    // 4 out of 6 (>66%) leading entries are invalid/done/snoozed
    engine.stats['chap_a_1'] = { target: 3, current: 3, mistakes: 0, done: true };
    engine.stats['chap_a_2'] = { target: 3, current: 3, mistakes: 0, done: true };
    engine.snoozedQuestions['chap_a_3'] = today;
    engine.queue = [
      'chap_a_1',          // done
      'ghost_orphan_uid',  // orphaned (missing from bank)
      'chap_a_2',          // done
      'chap_a_3',          // snoozed
      'chap_b_1',          // valid active!
      'chap_b_2'           // valid active!
    ];
    engine.cursor = 0;

    const current = engine.getCurrentQuestion();
    assert.ok(current, 'Must find remaining valid question instead of returning null');
    assert.equal(current.uid, 'chap_b_1');
    assert.deepEqual(engine.queue, ['chap_b_1', 'chap_b_2'], 'Leading done/snoozed/orphaned entries must be pruned');

    // Also verify all-invalid queue empties cleanly and returns null
    engine.queue = ['chap_a_1', 'ghost_orphan_1', 'chap_a_3'];
    engine.cursor = 0;
    assert.equal(engine.getCurrentQuestion(), null);
    assert.deepEqual(engine.queue, []);
    assert.equal(engine.cursor, 0);
  });

  it('handleSuccess and handleFailure remove by uid even when the queue shifted away from cursor', () => {
    const engine = new QueueEngine(SAMPLE_QUESTIONS, SAMPLE_CHAPTERS);
    engine.queue = ['chap_a_1', 'chap_a_2', 'chap_a_3', 'chap_b_1'];
    engine.cursor = 0; // Points to chap_a_1, NOT chap_a_3!

    engine.handleSuccess('chap_a_3');
    assert.equal(engine.queue[0], 'chap_a_1', 'Must NOT splice cursor item chap_a_1 when answering chap_a_3');
    assert.equal(engine.queue.filter(u => u === 'chap_a_3').length, 1, 'Answered uid must not be duplicated');
    assert.equal(engine.cursor, 0);

    // Now cursor is at index 2 (chap_b_1), fail chap_a_1 at index 0 -> cursor must decrement to remain aligned
    engine.queue = ['chap_a_1', 'chap_a_2', 'chap_b_1', 'chap_b_2'];
    engine.cursor = 2;
    engine.handleFailure('chap_a_1');
    assert.equal(engine.queue.filter(u => u === 'chap_a_1').length, 1, 'Failed uid must appear once');
    assert.equal(engine.queue[0], 'chap_a_2', 'chap_a_1 was removed from index 0');
    assert.equal(engine.queue[engine.cursor], 'chap_b_1', 'Cursor must stay aligned on chap_b_1');
  });

  it('credits only non-mastered sub-questions in handleClinicalCaseSuccess', () => {
    const engine = new QueueEngine(SAMPLE_QUESTIONS, SAMPLE_CHAPTERS);
    engine.initSession([]);
    engine.stats['chap_a_2'] = { target: 3, current: 3, mistakes: 0, done: true };
    engine.stats['chap_a_3'] = { target: 3, current: 1, mistakes: 0, done: false };

    const res = engine.handleClinicalCaseSuccess(['chap_a_2', 'chap_a_3']);
    assert.equal(res.alreadyMasteredCount, 1);
    assert.equal(res.activeCreditedCount, 1);
    assert.equal(engine.getQuestionStats('chap_a_3').current, 2);
  });

  it('applies all-or-nothing rule and contiguous reinsertion in handleClinicalCaseFailure', () => {
    const engine = new QueueEngine(SAMPLE_QUESTIONS, SAMPLE_CHAPTERS);
    engine.initSession([]);
    engine.stats['chap_a_2'] = { target: 3, current: 1, mistakes: 0, done: false };
    engine.stats['chap_a_3'] = { target: 3, current: 1, mistakes: 0, done: false };

    const res = engine.handleClinicalCaseFailure(['chap_a_2', 'chap_a_3'], ['chap_a_3']);
    assert.equal(res.success, false);
    assert.equal(engine.getQuestionStats('chap_a_2').current, 1);
    assert.equal(engine.getQuestionStats('chap_a_3').mistakes, 1);
    assert.equal(engine.getQuestionStats('chap_a_3').target, 4);

    const i1 = engine.queue.indexOf('chap_a_2');
    const i2 = engine.queue.indexOf('chap_a_3');
    assert.ok(i1 !== -1 && i2 === i1 + 1);
  });

  it('keeps already-cleaned case questions out of queue when handleClinicalCaseFailure targets only uncleaned uids', () => {
    const engine = new QueueEngine(SAMPLE_QUESTIONS, SAMPLE_CHAPTERS);
    engine.initSession([]);
    engine.stats['chap_a_1'] = { target: 3, current: 3, mistakes: 0, done: true };
    engine.stats['chap_a_2'] = { target: 3, current: 1, mistakes: 0, done: false };
    engine.stats['chap_a_3'] = { target: 3, current: 1, mistakes: 0, done: false };
    engine.queue = engine.queue.filter(uid => uid !== 'chap_a_1');

    const res = engine.handleClinicalCaseFailure(['chap_a_2', 'chap_a_3'], ['chap_a_2']);
    assert.equal(res.success, false);
    assert.equal(engine.getQuestionStats('chap_a_1').done, true);
    assert.equal(engine.getQuestionStats('chap_a_1').mistakes, 0);
    assert.equal(engine.queue.includes('chap_a_1'), false);

    const i2 = engine.queue.indexOf('chap_a_2');
    const i3 = engine.queue.indexOf('chap_a_3');
    assert.ok(i2 !== -1 && i3 === i2 + 1);
  });

  it('snoozes a question for today, decrements cursor when removing before cursor, and expires next day', () => {
    const day1 = new Date(2026, 10, 24, 15, 0, 0);
    mock.timers.enable({ apis: ['Date'], now: day1 });

    const engine = new QueueEngine(SAMPLE_QUESTIONS, SAMPLE_CHAPTERS);
    engine.queue = ['chap_a_1', 'chap_a_2', 'chap_a_3', 'chap_b_1'];
    engine.cursor = 2; // pointing at chap_a_3

    // Snooze item BEFORE cursor (index 0) -> cursor must decrement to 1 so it still points at chap_a_3
    engine.snoozeQuestionForToday('chap_a_1');
    assert.equal(engine.getSnoozedCountToday(), 1);
    assert.equal(engine.queue.includes('chap_a_1'), false);
    assert.equal(engine.cursor, 1);
    assert.equal(engine.queue[engine.cursor], 'chap_a_3');

    mock.timers.setTime(new Date(2026, 10, 25, 9, 0, 0).getTime());
    engine.cleanExpiredSnoozes();
    assert.equal(engine.getSnoozedCountToday(), 0);
  });

  it('switchModule preserves saved queue order, cursor, spacing, and chapter selection timestamps', () => {
    const engine = new QueueEngine(SAMPLE_QUESTIONS, SAMPLE_CHAPTERS);
    engine.selectedChapterIds = ['chap_a'];
    engine.selectedChaptersUpdatedAt = 1712345678900;
    engine.queue = ['chap_a_3', 'chap_a_1', 'chap_a_4'];
    engine.cursor = 1;
    engine.toggleFlagQuestion('chap_a_1');
    engine.setPersonalNote('chap_a_1', 'Réflexe méningite');
    engine.saveState();

    // Switch to Psychiatrie
    setActiveModuleId('psychiatrie');
    engine.switchModule(PSY_SAMPLE_QUESTIONS, PSY_SAMPLE_CHAPTERS, 'psychiatrie');
    assert.equal(engine.activeModuleId, 'psychiatrie');
    assert.equal(engine.queue.length, 2);
    assert.ok(engine.queue.every(u => u.startsWith('psy_')));

    // Switch back to Pédiatrie -> must preserve exact saved queue, cursor, and timestamp
    setActiveModuleId('pediatrie');
    engine.switchModule(SAMPLE_QUESTIONS, SAMPLE_CHAPTERS, 'pediatrie');
    assert.equal(engine.activeModuleId, 'pediatrie');
    assert.deepEqual(engine.queue, ['chap_a_3', 'chap_a_1', 'chap_a_4']);
    assert.equal(engine.cursor, 1);
    assert.deepEqual(engine.selectedChapterIds, ['chap_a']);
    assert.equal(engine.selectedChaptersUpdatedAt, 1712345678900);
    assert.equal(engine.isQuestionFlagged('chap_a_1'), true);
    assert.equal(engine.getPersonalNote('chap_a_1'), 'Réflexe méningite');
  });

  it('slimNote guards empty/whitespace/NaN scores cleanly while preserving numeric 0 and valid scores', () => {
    assert.equal(slimNote({ questionUid: 'chap_a_1', score: '' }).score, null);
    assert.equal(slimNote({ questionUid: 'chap_a_1', score: '   ' }).score, null);
    assert.equal(slimNote({ questionUid: 'chap_a_1', score: 'not-a-number' }).score, null);
    assert.equal(slimNote({ questionUid: 'chap_a_1', score: NaN }).score, null);
    assert.equal(slimNote({ questionUid: 'chap_a_1', score: Infinity }).score, null);
    assert.equal(slimNote({ questionUid: 'chap_a_1', score: null }).score, null);
    assert.equal(slimNote({ questionUid: 'chap_a_1', score: undefined }).score, null);

    // Numeric 0 and valid scores must be preserved
    assert.equal(slimNote({ questionUid: 'chap_a_1', score: 0 }).score, 0);
    assert.equal(slimNote({ questionUid: 'chap_a_1', score: '0' }).score, 0);
    assert.equal(slimNote({ questionUid: 'chap_a_1', score: '85' }).score, 85);
    assert.equal(slimNote({ questionUid: 'chap_a_1', score: 92 }).score, 92);
  });

  it('slims and rehydrates reasoning notes without losing metadata', () => {
    const slim = slimNote({
      id: 'n1',
      questionUid: 'chap_a_1',
      questionText: 'Should be stripped',
      options: [{ letter: 'A', text: 'X' }],
      userAnswer: 'B',
      correctAnswer: 'A',
      reasoningNote: 'Analyse'
    });
    assert.equal('questionText' in slim, false);
    assert.equal('options' in slim, false);

    const hydrated = hydrateNote(slim, SAMPLE_QUESTIONS);
    assert.equal(hydrated.questionText, 'Question 1');
    assert.equal(hydrated.chapterTitle, 'Chapitre A');
    assert.equal(hydrated.options.length, 2);
  });

  it('persists flaggedQuestions and personalNotes (including trimming and deletion)', () => {
    const engine = new QueueEngine(SAMPLE_QUESTIONS, SAMPLE_CHAPTERS);

    assert.equal(engine.isQuestionFlagged('chap_a_1'), false);
    assert.equal(engine.toggleFlagQuestion('chap_a_1'), true);
    assert.equal(engine.isQuestionFlagged('chap_a_1'), true);
    assert.equal(engine.getFlaggedCount(), 1);

    assert.equal(engine.setPersonalNote('chap_a_2', '  Penser à la PL en urgence  '), 'Penser à la PL en urgence');
    assert.equal(engine.getPersonalNote('chap_a_2'), 'Penser à la PL en urgence');
    assert.ok(engine.personalNotesUpdatedAt['chap_a_2'] > 0);

    // Reload from localStorage
    const reloaded = new QueueEngine(SAMPLE_QUESTIONS, SAMPLE_CHAPTERS);
    assert.equal(reloaded.isQuestionFlagged('chap_a_1'), true);
    assert.equal(reloaded.getFlaggedCount(), 1);
    assert.equal(reloaded.getPersonalNote('chap_a_2'), 'Penser à la PL en urgence');

    // Clearing note removes key; toggling flag removes flag
    reloaded.setPersonalNote('chap_a_2', '   ');
    assert.equal(reloaded.getPersonalNote('chap_a_2'), '');
    assert.equal('chap_a_2' in reloaded.personalNotes, false);

    assert.equal(reloaded.toggleFlagQuestion('chap_a_1'), false);
    assert.equal(reloaded.getFlaggedCount(), 0);
  });

  it('computes accurate getDrillModeCounts and initializes targeted initSession modes', () => {
    const engine = new QueueEngine(SAMPLE_QUESTIONS, SAMPLE_CHAPTERS);
    // Setup distinct question states:
    // chap_a_1: 1 mistake, flagged
    // chap_a_2: clinical case, 1 success (seen, no mistakes)
    // chap_a_3: clinical case, unseen
    // chap_a_4: CROQ, unseen, flagged
    // chap_b_1: mastered (excluded from all counts!)
    // chap_b_2: snoozed today (excluded from all counts!)
    engine.stats['chap_a_1'] = { target: 4, current: 0, mistakes: 1, done: false };
    engine.stats['chap_a_2'] = { target: 3, current: 1, mistakes: 0, done: false };
    engine.stats['chap_a_3'] = { target: 3, current: 0, mistakes: 0, done: false };
    engine.stats['chap_a_4'] = { target: 3, current: 0, mistakes: 0, done: false };
    engine.stats['chap_b_1'] = { target: 3, current: 3, mistakes: 0, done: true };
    engine.snoozedQuestions['chap_b_2'] = engine.getTodayDateStr();
    engine.toggleFlagQuestion('chap_a_1');
    engine.toggleFlagQuestion('chap_a_4');

    const counts = engine.getDrillModeCounts([]);
    assert.deepEqual(counts, {
      all: 4,
      mistakes: 1,
      flagged: 2,
      clinical: 2,
      croq: 1,
      unseen: 2
    });

    // Scoped to chap_b only (1 done, 1 snoozed -> 0 active)
    assert.deepEqual(engine.getDrillModeCounts(['chap_b']), {
      all: 0,
      mistakes: 0,
      flagged: 0,
      clinical: 0,
      croq: 0,
      unseen: 0
    });

    // Targeted modes via initSession
    let r = engine.initSession([], { mode: 'mistakes', shuffle: false });
    assert.equal(r.mode, 'mistakes');
    assert.deepEqual(engine.queue, ['chap_a_1']);

    r = engine.initSession([], { mode: 'flagged', shuffle: false });
    assert.equal(r.mode, 'flagged');
    assert.deepEqual(engine.queue, ['chap_a_1', 'chap_a_4']);

    r = engine.initSession([], { mode: 'clinical', shuffle: false });
    assert.equal(r.mode, 'clinical');
    assert.deepEqual(engine.queue, ['chap_a_2', 'chap_a_3']);

    r = engine.initSession([], { mode: 'croq', shuffle: false });
    assert.equal(r.mode, 'croq');
    assert.deepEqual(engine.queue, ['chap_a_4']);

    r = engine.initSession([], { mode: 'unseen', shuffle: false });
    assert.equal(r.mode, 'unseen');
    assert.deepEqual(engine.queue, ['chap_a_3', 'chap_a_4']);

    // customUids skips mastered, snoozed, unknown, and deduplicates
    r = engine.initSession(null, {
      customUids: ['chap_a_4', 'chap_a_1', 'chap_a_4', 'chap_b_1', 'chap_b_2', 'unknown_uid'],
      shuffle: false
    });
    assert.equal(r.mode, 'custom');
    assert.deepEqual(engine.queue, ['chap_a_4', 'chap_a_1']);
  });

  it('exports and imports v3 multi-module backups and maintains legacy v2 backward compatibility', () => {
    const engine = new QueueEngine(SAMPLE_QUESTIONS, SAMPLE_CHAPTERS);
    engine.initSession([], { shuffle: false });
    engine.handleFailure('chap_a_1');
    engine.toggleFlagQuestion('chap_a_2');
    engine.setPersonalNote('chap_a_2', 'Note perso Pédiatrie');
    engine.saveReasoningNote({
      id: 'note_p1',
      questionUid: 'chap_a_1',
      userAnswer: 'B',
      correctAnswer: 'A',
      reasoningNote: 'Piège classique Pédiatrie',
      timestamp: 1700000100000
    });
    engine.incrementTodayCount(5);

    // Seed Psychiatrie module data directly in storage
    localStorage.setItem(resolveStorageKey('drill_state', 'psychiatrie'), JSON.stringify({
      stats: { psy_schizophrenies_1: { target: 4, current: 2, mistakes: 1, done: false } },
      queue: ['psy_schizophrenies_1'],
      cursor: 0,
      flaggedQuestions: { psy_schizophrenies_1: 1700000200000 },
      personalNotes: { psy_schizophrenies_1: 'Critère DSM-5 > 6 mois' }
    }));
    localStorage.setItem(resolveStorageKey('study_history', 'psychiatrie'), JSON.stringify({
      '2026-11-20': { dateStr: '2026-11-20', totalQuestions: 10, correctAnswers: 8, wrongAnswers: 2 }
    }));
    localStorage.setItem(resolveStorageKey('lesson_sessions', 'psychiatrie'), JSON.stringify([
      { id: 'sess_psy_1', lessonName: 'Schizophrénies', moduleId: 'psychiatrie', durationSeconds: 1800, endTime: 1700000300000 }
    ]));

    // Seed global exam dates & reading settings
    setExamDate('2026-12-15', 'pediatrie');
    localStorage.setItem('pedia_theme', 'light');
    localStorage.setItem('pedia_font_size', 'lg');
    localStorage.setItem('pedia_custom_daily_goal', '75');

    const backup = engine.exportFullBackup();
    assert.equal(backup.version, 3);
    assert.equal(backup.app, 'PediaDrill');
    assert.ok(backup.modules.pediatrie);
    assert.ok(backup.modules.psychiatrie);
    assert.equal(backup.global.examDates.pediatrie, '2026-12-15');
    assert.equal(backup.global.settings.theme, 'light');
    assert.equal(backup.global.settings.fontSize, 'lg');
    assert.equal(backup.global.settings.customDailyGoal, 75);

    // Wipe storage and restore from JSON string
    localStorage.clear();
    const fresh = new QueueEngine(SAMPLE_QUESTIONS, SAMPLE_CHAPTERS);
    const importRes = fresh.importFullBackup(JSON.stringify(backup));
    assert.equal(importRes.success, true);
    assert.equal(importRes.version, 3);
    assert.ok(importRes.modulesRestored >= 2);
    assert.equal(fresh.getQuestionStats('chap_a_1').mistakes, 1);
    assert.equal(fresh.isQuestionFlagged('chap_a_2'), true);
    assert.equal(fresh.getPersonalNote('chap_a_2'), 'Note perso Pédiatrie');
    assert.equal(fresh.getRawReasoningNotes('pediatrie').some(n => n.id === 'note_p1'), true);
    assert.equal(fresh.getTodayTracker('pediatrie').count, 5);
    assert.equal(getExamDate('pediatrie'), '2026-12-15');
    assert.equal(localStorage.getItem('pedia_theme'), 'light');
    assert.equal(localStorage.getItem('pedia_font_size'), 'lg');
    assert.equal(localStorage.getItem('pedia_custom_daily_goal'), '75');

    const restoredPsyState = JSON.parse(localStorage.getItem(resolveStorageKey('drill_state', 'psychiatrie')));
    assert.equal(restoredPsyState.stats.psy_schizophrenies_1.current, 2);
    assert.equal(restoredPsyState.personalNotes.psy_schizophrenies_1, 'Critère DSM-5 > 6 mois');

    // Legacy v2 single-module backup compatibility
    const legacyV2Json = JSON.stringify({
      version: 2,
      stats: { chap_b_1: { target: 3, current: 2, mistakes: 0, done: false } },
      queue: ['chap_b_1', 'chap_b_2'],
      cursor: 0,
      reasoningNotes: [{ id: 'legacy_n1', questionUid: 'chap_b_1', reasoningNote: 'Legacy note' }]
    });
    localStorage.clear();
    const legacyEngine = new QueueEngine(SAMPLE_QUESTIONS, SAMPLE_CHAPTERS);
    const v2Res = legacyEngine.importFullBackup(legacyV2Json);
    assert.equal(v2Res.success, true);
    assert.equal(v2Res.version, 2);
    assert.equal(v2Res.modulesRestored, 1);
    assert.equal(legacyEngine.getQuestionStats('chap_b_1').current, 2);
    assert.equal(legacyEngine.getRawReasoningNotes('pediatrie').some(n => n.id === 'legacy_n1'), true);

    // Invalid payloads fail gracefully
    assert.equal(legacyEngine.importFullBackup('not json').success, false);
    assert.equal(legacyEngine.importFullBackup('[]').success, false);
    assert.equal(legacyEngine.importFullBackup({ random: true }).success, false);
  });

  it('tracks dismissedNoteUids so deleted notes never resurrect via autoHealNotesFromMistakes across reloads or v3 backups, and clears on new mistake/re-save/reset', () => {
    const engine = new QueueEngine(SAMPLE_QUESTIONS, SAMPLE_CHAPTERS);
    engine.initSession([], { shuffle: false });

    // Trigger mistakes on chap_a_1 and chap_a_2
    engine.handleFailure('chap_a_1');
    engine.handleFailure('chap_a_2');
    engine.saveReasoningNote({
      id: 'note_a1_1',
      questionUid: 'chap_a_1',
      userAnswer: 'B',
      correctAnswer: 'A',
      reasoningNote: 'Analyse 1'
    });
    engine.saveReasoningNote({
      id: 'note_a2_1',
      questionUid: 'chap_a_2',
      userAnswer: 'B',
      correctAnswer: 'A',
      reasoningNote: 'Analyse 2a'
    });
    engine.saveReasoningNote({
      id: 'note_a2_2',
      questionUid: 'chap_a_2',
      userAnswer: 'B',
      correctAnswer: 'A',
      reasoningNote: 'Analyse 2b'
    });

    // 1. Delete by UID -> sets dismissedNoteUids['chap_a_1'] = true & prevents immediate + reload resurrection
    engine.deleteReasoningNotesByQuestionUid('chap_a_1');
    assert.equal(engine.dismissedNoteUids['chap_a_1'], true);
    assert.equal(engine.getReasoningNotes().some(n => n.questionUid === 'chap_a_1'), false);

    // 2. Delete 1 of 2 notes by ID -> must NOT dismiss chap_a_2 while 1 note remains
    engine.deleteReasoningNote('note_a2_1');
    assert.equal(Boolean(engine.dismissedNoteUids['chap_a_2']), false);
    assert.equal(engine.getRawReasoningNotes().filter(n => n.questionUid === 'chap_a_2').length, 1);

    // Delete last remaining note by ID -> MUST dismiss chap_a_2
    engine.deleteReasoningNote('note_a2_2');
    assert.equal(engine.dismissedNoteUids['chap_a_2'], true);
    assert.equal(engine.getReasoningNotes().some(n => n.questionUid === 'chap_a_2'), false);

    // 3. Reloading QueueEngine must preserve dismissedNoteUids and NOT resurrect either note
    const reloaded = new QueueEngine(SAMPLE_QUESTIONS, SAMPLE_CHAPTERS);
    assert.equal(reloaded.dismissedNoteUids['chap_a_1'], true);
    assert.equal(reloaded.dismissedNoteUids['chap_a_2'], true);
    assert.equal(reloaded.getReasoningNotes().length, 0);

    // 4. v3 backup export/import round-trip preserves dismissedNoteUids without resurrecting deleted notes
    const backup = reloaded.exportFullBackup();
    assert.equal(backup.modules.pediatrie.drillState.dismissedNoteUids['chap_a_1'], true);
    localStorage.clear();
    const restored = new QueueEngine(SAMPLE_QUESTIONS, SAMPLE_CHAPTERS);
    const importRes = restored.importFullBackup(JSON.stringify(backup));
    assert.equal(importRes.success, true);
    assert.equal(restored.dismissedNoteUids['chap_a_1'], true);
    assert.equal(restored.dismissedNoteUids['chap_a_2'], true);
    assert.equal(restored.getReasoningNotes().length, 0);

    // 5. Explicitly re-saving a note clears dismissal for that UID
    restored.saveReasoningNote({
      id: 'note_a1_new',
      questionUid: 'chap_a_1',
      userAnswer: 'B',
      correctAnswer: 'A',
      reasoningNote: 'Nouvelle analyse IA'
    });
    assert.equal(Boolean(restored.dismissedNoteUids['chap_a_1']), false);
    assert.equal(restored.getReasoningNotes().some(n => n.questionUid === 'chap_a_1'), true);

    // 6. A fresh mistake clears dismissal for that UID so auto-heal / Notebook tracks it again
    restored.handleFailure('chap_a_2');
    assert.equal(Boolean(restored.dismissedNoteUids['chap_a_2']), false);
    assert.equal(restored.getReasoningNotes().some(n => n.questionUid === 'chap_a_2'), true);

    // 7. resetSessionProgress clears dismissedNoteUids
    restored.deleteReasoningNotesByQuestionUid('chap_a_1');
    assert.equal(restored.dismissedNoteUids['chap_a_1'], true);
    restored.resetSessionProgress();
    assert.deepEqual(restored.dismissedNoteUids, {});
  });
});
