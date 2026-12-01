import { describe, it, beforeEach, afterEach, mock } from 'node:test';
import assert from 'node:assert/strict';
import { installMockBrowserEnv } from './helpers/mockDom.js';

installMockBrowserEnv();

const { StudyTracker, MAX_QUESTION_TIME_CAP_SEC } = await import('../src/services/studyTracker.js');
const { LessonTracker, identifySessionModule } = await import('../src/services/lessonTracker.js');
const { setActiveModuleId } = await import('../src/services/moduleCatalog.js');
const { resolveStorageKey } = await import('../src/services/storageScope.js');

describe('StudyTracker — DST-Safe Streaks, Ranges, Merge Invariants & Goal Override', () => {
  beforeEach(() => {
    globalThis.localStorage.clear();
  });

  afterEach(() => {
    mock.timers.reset();
    globalThis.localStorage.clear();
  });

  it('getDayRecord is strictly read-only and never mutates tracker.history', () => {
    const tracker = new StudyTracker();
    assert.deepEqual(Object.keys(tracker.history), []);

    const rec = tracker.getDayRecord('2026-01-15');
    assert.equal(rec.dateStr, '2026-01-15');
    assert.equal(rec.totalQuestions, 0);
    assert.equal('2026-01-15' in tracker.history, false, 'getDayRecord must NOT insert phantom days into history');
    assert.deepEqual(Object.keys(tracker.history), []);

    // getDaysByRange and getDaysByCustomRange must also remain read-only
    tracker.getDaysByRange('7');
    tracker.getDaysByCustomRange('2026-03-27', '2026-04-01');
    assert.deepEqual(Object.keys(tracker.history), []);
  });

  it('computes DST-safe streaks across spring-forward and fall-back calendar transitions', () => {
    // Spring-forward weekend (2026-03-29): 4 consecutive days including today
    mock.timers.enable({ apis: ['Date'], now: new Date(2026, 2, 30, 14, 0, 0) });
    const tracker = new StudyTracker();
    for (const d of ['2026-03-27', '2026-03-28', '2026-03-29', '2026-03-30']) {
      tracker.history[d] = { dateStr: d, totalQuestions: 10, correctAnswers: 8, wrongAnswers: 2 };
    }
    const springStreak = tracker.getStreakMetrics();
    assert.deepEqual(springStreak, {
      currentStreak: 4,
      maxStreak: 4,
      isStudiedToday: true
    });

    // Autumn fall-back weekend (2026-10-25): studied through yesterday (2026-10-26), today is 2026-10-27
    mock.timers.setTime(new Date(2026, 9, 27, 9, 0, 0).getTime());
    const autumnTracker = new StudyTracker();
    for (const d of ['2026-10-23', '2026-10-24', '2026-10-25', '2026-10-26']) {
      autumnTracker.history[d] = { dateStr: d, totalQuestions: 5, correctAnswers: 4, wrongAnswers: 1 };
    }
    // Earlier historical streak of 2 days (separated by gap)
    autumnTracker.history['2026-10-10'] = { dateStr: '2026-10-10', totalQuestions: 3, correctAnswers: 3, wrongAnswers: 0 };
    autumnTracker.history['2026-10-11'] = { dateStr: '2026-10-11', totalQuestions: 3, correctAnswers: 3, wrongAnswers: 0 };

    const autumnStreak = autumnTracker.getStreakMetrics();
    assert.deepEqual(autumnStreak, {
      currentStreak: 4,
      maxStreak: 4,
      isStudiedToday: false
    });
  });

  it('generates DST-safe getDaysByCustomRange without duplicate or skipped dates', () => {
    const tracker = new StudyTracker();

    const springRange = tracker.getDaysByCustomRange('2026-03-27', '2026-04-01');
    assert.deepEqual(
      springRange.map(d => d.dateStr),
      ['2026-03-27', '2026-03-28', '2026-03-29', '2026-03-30', '2026-03-31', '2026-04-01']
    );

    const autumnRange = tracker.getDaysByCustomRange('2026-10-23', '2026-10-27');
    assert.deepEqual(
      autumnRange.map(d => d.dateStr),
      ['2026-10-23', '2026-10-24', '2026-10-25', '2026-10-26', '2026-10-27']
    );

    // Reversed start/end swaps cleanly
    const swapped = tracker.getDaysByCustomRange('2026-10-27', '2026-10-25');
    assert.deepEqual(
      swapped.map(d => d.dateStr),
      ['2026-10-25', '2026-10-26', '2026-10-27']
    );
  });

  it('mergeHistory preserves totalQuestions = correctAnswers + wrongAnswers invariant and time breakdowns', () => {
    const tracker = new StudyTracker();
    tracker.history['2026-11-24'] = {
      dateStr: '2026-11-24',
      totalQuestions: 12,
      correctAnswers: 10,
      wrongAnswers: 2,
      totalTimeCorrect: 120,
      totalTimeWrong: 40,
      totalTimeSeconds: 160,
      sessionsCount: 1,
      chaptersStats: { meningo: { correct: 10, wrong: 2, timeSeconds: 160 } }
    };

    const remoteHistory = {
      '2026-11-24': {
        dateStr: '2026-11-24',
        totalQuestions: 13,
        correctAnswers: 8,
        wrongAnswers: 5,
        totalTimeCorrect: 100,
        totalTimeWrong: 110,
        totalTimeSeconds: 210,
        sessionsCount: 2,
        chaptersStats: {
          meningo: { correct: 8, wrong: 5, timeSeconds: 210 },
          mpe: { correct: 3, wrong: 1, timeSeconds: 50 }
        }
      },
      '2026-11-23': {
        dateStr: '2026-11-23',
        totalQuestions: 99, // Corrupted total on remote must be recomputed to 6+3=9
        correctAnswers: 6,
        wrongAnswers: 3,
        totalTimeSeconds: 90
      }
    };

    assert.equal(tracker.mergeHistory(remoteHistory), true);

    const d24 = tracker.history['2026-11-24'];
    assert.equal(d24.correctAnswers, 10);
    assert.equal(d24.wrongAnswers, 5);
    assert.equal(d24.totalQuestions, 15, 'totalQuestions must strictly equal correctAnswers + wrongAnswers');
    assert.equal(d24.totalTimeCorrect, 120);
    assert.equal(d24.totalTimeWrong, 110);
    assert.equal(d24.totalTimeSeconds, 230, 'totalTimeSeconds must be >= totalTimeCorrect + totalTimeWrong');
    assert.equal(d24.avgTimeCorrect, 12);
    assert.equal(d24.avgTimeWrong, 22);
    assert.equal(d24.sessionsCount, 2);
    assert.deepEqual(d24.chaptersStats.meningo, { correct: 10, wrong: 5, timeSeconds: 210 });
    assert.deepEqual(d24.chaptersStats.mpe, { correct: 3, wrong: 1, timeSeconds: 50 });

    const d23 = tracker.history['2026-11-23'];
    assert.equal(d23.totalQuestions, 9);

    // mergeHistoryForModule for another module must NOT pollute active Pédiatrie history
    tracker.mergeHistoryForModule('psychiatrie', {
      '2026-11-22': { dateStr: '2026-11-22', correctAnswers: 7, wrongAnswers: 1, totalQuestions: 8 }
    });
    assert.equal('2026-11-22' in tracker.history, false, 'Psychiatrie merge must not leak into active Pédiatrie history');
    const psyStored = JSON.parse(localStorage.getItem(resolveStorageKey('study_history', 'psychiatrie')));
    assert.equal(psyStored['2026-11-22'].totalQuestions, 8);
  });

  it('honors custom daily goal override in resolveEffectiveDailyGoal and freezes it on recordAnswer', () => {
    const tracker = new StudyTracker();
    tracker.setDailyGoalProvider(() => 45);
    assert.equal(tracker.resolveEffectiveDailyGoal(), 45);

    localStorage.setItem('pedia_custom_daily_goal', '85');
    assert.equal(tracker.resolveEffectiveDailyGoal(), 85);

    tracker.recordAnswer(true, 'meningo', 'meningo_1', 15);
    const today = tracker.getDayRecord();
    assert.equal(today.dailyGoal, 85);
  });

  it('supports explicitDurationSeconds (with MAX_QUESTION_TIME_CAP_SEC clamp) and single-shot first-pass tracking', () => {
    const tracker = new StudyTracker();

    const d1 = tracker.recordAnswer(true, 'meningo', 'meningo_1', 27);
    assert.equal(d1, 27);

    const d2 = tracker.recordAnswer(false, 'meningo', 'meningo_2', 999);
    assert.equal(d2, MAX_QUESTION_TIME_CAP_SEC);

    // Re-answering meningo_1 should not alter its first-pass result or double-count firstPassQuestions
    tracker.recordAnswer(false, 'meningo', 'meningo_1', 12);

    const today = tracker.getDayRecord();
    assert.equal(today.totalQuestions, 3);
    assert.equal(today.correctAnswers, 1);
    assert.equal(today.wrongAnswers, 2);
    assert.equal(today.totalTimeCorrect, 27);
    assert.equal(today.totalTimeWrong, MAX_QUESTION_TIME_CAP_SEC + 12);
    assert.equal(today.firstPassQuestions, 2);
    assert.equal(today.firstPassCorrect, 1);
    assert.equal(today.firstPassWrong, 1);
    assert.equal(tracker.firstPassRecords['meningo_1'], true);
    assert.equal(tracker.firstPassRecords['meningo_2'], false);
  });
});

describe('LessonTracker — Stale Timer Guard, Global Stopwatch, Per-Module Storage, Tombstones & Summary Isolation', () => {
  beforeEach(() => {
    globalThis.localStorage.clear();
  });

  afterEach(() => {
    mock.timers.reset();
    delete globalThis.window.PSY_CHAPTERS;
    delete globalThis.window.PEDIA_CHAPTERS;
    globalThis.localStorage.clear();
  });

  it('prevents stale remote active timer snapshots from resurrecting a locally stopped/cancelled timer', () => {
    mock.timers.enable({ apis: ['Date'], now: 100_000 });
    const tracker = new LessonTracker();

    tracker.startTimer('Méningites', 'meningo-encephalites', 0, 'pediatrie');
    mock.timers.setTime(120_000);
    tracker.cancelTimer();

    assert.equal(tracker.getActiveTimer(), null);
    assert.equal(tracker.getLastTimerUpdatedAt(), 120_000);

    // Stale remote snapshot (updatedAt 110_000 < local clearedAt 120_000) must NOT resurrect timer
    const resurrected = tracker.mergeActiveTimer(
      { lessonName: 'Méningites', isRunning: true, isPaused: false, startTimestamp: 100_000, updatedAt: 110_000 },
      110_000
    );
    assert.equal(resurrected, false);
    assert.equal(tracker.getActiveTimer(), null);

    // Genuinely newer remote timer (updatedAt 130_000 > 120_000) IS accepted
    const adopted = tracker.mergeActiveTimer(
      { lessonName: 'Bronchiolite', isRunning: true, isPaused: false, startTimestamp: 130_000, updatedAt: 130_000 },
      130_000
    );
    assert.equal(adopted, true);
    assert.equal(tracker.getActiveTimer().lessonName, 'Bronchiolite');

    // Newer remote clear (null with remoteUpdatedAt 140_000) stops local timer
    const cleared = tracker.mergeActiveTimer(null, 140_000);
    assert.equal(cleared, true);
    assert.equal(tracker.getActiveTimer(), null);
    assert.equal(tracker.getLastTimerUpdatedAt(), 140_000);
  });

  it('keeps active stopwatch alive globally across module switches and saves session to originating module partition', () => {
    mock.timers.enable({ apis: ['Date'], now: 1_000_000 });
    setActiveModuleId('pediatrie');

    const tracker = new LessonTracker();
    tracker.startTimer('Anémies carentielles', 'anemies_carentielles', 0, 'pediatrie');

    // Switch active module to Psychiatrie and reload tracker
    setActiveModuleId('psychiatrie');
    tracker.reloadForModule();
    assert.ok(tracker.getActiveTimer(), 'Global active timer must remain alive after module switch');
    assert.equal(tracker.getActiveTimer().lessonName, 'Anémies carentielles');
    assert.equal(tracker.getActiveTimer().moduleId, 'pediatrie');

    // Fresh instance initialized while in Psychiatrie also sees the global timer
    const freshInPsy = new LessonTracker();
    assert.equal(freshInPsy.getActiveTimer().lessonName, 'Anémies carentielles');

    // Advance 90 seconds and stop while still in Psychiatrie -> must persist in Pédiatrie partition!
    mock.timers.setTime(1_090_000);
    const saved = freshInPsy.stopAndSaveSession();
    assert.ok(saved);
    assert.equal(saved.moduleId, 'pediatrie');
    assert.equal(saved.durationSeconds, 90);

    const pediaStored = JSON.parse(localStorage.getItem(resolveStorageKey('lesson_sessions', 'pediatrie')) || '[]');
    const psyStored = JSON.parse(localStorage.getItem(resolveStorageKey('lesson_sessions', 'psychiatrie')) || '[]');
    assert.equal(pediaStored.some(s => s.id === saved.id), true, 'Session must be stored in originating Pédiatrie partition');
    assert.equal(psyStored.some(s => s.id === saved.id), false, 'Session must NOT be stored in Psychiatrie partition');
  });

  it('stores manual sessions per module and honors deletion tombstones during mergeSessions', () => {
    setActiveModuleId('pediatrie');
    const tracker = new LessonTracker();

    const sPedia = tracker.addManualSession({
      lessonName: 'Vaccination',
      chapterId: 'vaccination',
      moduleId: 'pediatrie',
      durationSeconds: 1200,
      dateStr: '2026-11-24'
    });
    const sPsy = tracker.addManualSession({
      lessonName: 'Schizophrénies',
      chapterId: 'schizophrenies',
      moduleId: 'psychiatrie',
      durationSeconds: 2400,
      dateStr: '2026-11-24'
    });

    assert.equal(tracker.getSessions('pediatrie').length, 1);
    assert.equal(tracker.getSessions('psychiatrie').length, 1);
    assert.equal(tracker.getSessions('all').length, 2);

    // Delete sPedia -> records tombstone
    assert.equal(tracker.deleteSession(sPedia.id), true);
    assert.ok(tracker.getDeletedSessionIds().includes(sPedia.id));
    assert.equal(tracker.getSessions('pediatrie').length, 0);

    // Reloading tracker preserves tombstone and refuses to resurrect sPedia from remote sync
    const reloaded = new LessonTracker();
    assert.ok(reloaded.getDeletedSessionIds().includes(sPedia.id));
    const mergedStale = reloaded.mergeSessions([sPedia], []);
    assert.equal(mergedStale, false);
    assert.equal(reloaded.getSessions('all').some(s => s.id === sPedia.id), false, 'Deleted session must never be resurrected');

    // Remote tombstone deletes existing local session sPsy
    const mergedRemoteDelete = reloaded.mergeSessions([], [sPsy.id]);
    assert.equal(mergedRemoteDelete, true);
    assert.equal(reloaded.getSessions('all').some(s => s.id === sPsy.id), false);
    assert.ok(reloaded.getDeletedSessionIds().includes(sPsy.id));
  });

  it('isolates lesson summaries by moduleId::lessonName even when two modules share an identical lesson title', () => {
    const tracker = new LessonTracker();
    tracker.addManualSession({
      lessonName: 'Autres',
      chapterId: 'autres',
      moduleId: 'pediatrie',
      durationSeconds: 600,
      dateStr: '2026-11-24'
    });
    tracker.addManualSession({
      lessonName: 'autres',
      chapterId: 'autres',
      moduleId: 'psychiatrie',
      durationSeconds: 1500,
      dateStr: '2026-11-24'
    });

    const summaries = tracker.getLessonSummaries('all');
    assert.equal(summaries.length, 2, 'Same lesson name in two modules must NOT merge into one summary');

    const psySummary = summaries.find(s => s.moduleId === 'psychiatrie');
    const pediaSummary = summaries.find(s => s.moduleId === 'pediatrie');
    assert.ok(psySummary && pediaSummary);
    assert.equal(psySummary.totalDurationSeconds, 1500);
    assert.equal(pediaSummary.totalDurationSeconds, 600);

    // Verify identifySessionModule respects fallbackMod cleanly
    assert.equal(identifySessionModule({ lessonName: 'Cours inconnu' }, 'psychiatrie'), 'psychiatrie');
  });
});
