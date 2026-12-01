// Study Progress & Analytics Tracking Service for PédiaDrill
// Manages daily study history, intelligent sessions, precise question timers, streaks, first-pass discovery tracking, and analytics.
import { resolveStorageKey } from './storageScope.js';
import { getActiveModuleId } from './moduleCatalog.js';

function getStudyHistoryKey(moduleId = null) {
  return typeof resolveStorageKey === 'function' ? resolveStorageKey('study_history', moduleId) : 'pedia_study_history_v1';
}

function getFirstPassKey(moduleId = null) {
  return typeof resolveStorageKey === 'function' ? resolveStorageKey('first_pass_records', moduleId) : 'pedia_first_pass_records_v2';
}

function readCustomDailyGoalOverride() {
  try {
    if (typeof localStorage === 'undefined') return null;
    const raw = Number(localStorage.getItem('pedia_custom_daily_goal') || 0);
    return (Number.isFinite(raw) && raw > 0) ? Math.round(raw) : null;
  } catch {
    return null;
  }
}

function formatCalendarDateStr(year, monthIndex, day) {
  const d = new Date(year, monthIndex, day);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${dd}`;
}

function parseCalendarDateStr(dateStr) {
  const parts = String(dateStr || '').split('-').map(Number);
  if (parts.length !== 3 || parts.some(n => !Number.isFinite(n))) return null;
  return { year: parts[0], month: parts[1], day: parts[2] };
}

function dateStrToUtcDayNumber(dateStr) {
  const p = parseCalendarDateStr(dateStr);
  if (!p) return null;
  return Math.floor(Date.UTC(p.year, p.month - 1, p.day) / 86400000);
}

function addCalendarDaysToStr(dateStr, deltaDays) {
  const p = parseCalendarDateStr(dateStr);
  if (!p) return dateStr;
  return formatCalendarDateStr(p.year, p.month - 1, p.day + deltaDays);
}

function createEmptyDayRecord(dateStr) {
  return {
    dateStr,
    totalQuestions: 0,
    correctAnswers: 0,
    wrongAnswers: 0,
    totalTimeSeconds: 0,
    sessionsCount: 0,
    avgTimePerQuestion: 0,
    totalTimeCorrect: 0,
    totalTimeWrong: 0,
    avgTimeCorrect: 0,
    avgTimeWrong: 0,
    firstPassQuestions: 0,
    firstPassCorrect: 0,
    firstPassWrong: 0,
    chaptersStats: {},
    lastActivityTimestamp: 0
  };
}

function mergeHistoryObjects(targetHistory, remoteHistory) {
  if (!remoteHistory || typeof remoteHistory !== 'object') return false;
  const target = (targetHistory && typeof targetHistory === 'object') ? targetHistory : {};

  for (const [dateStr, rDay] of Object.entries(remoteHistory)) {
    if (!rDay || typeof rDay !== 'object') continue;
    const lDay = target[dateStr];

    if (!lDay) {
      const copy = { ...createEmptyDayRecord(dateStr), ...rDay, dateStr };
      const cor = Math.max(0, Number(copy.correctAnswers) || 0);
      const wr = Math.max(0, Number(copy.wrongAnswers) || 0);
      copy.correctAnswers = cor;
      copy.wrongAnswers = wr;
      copy.totalQuestions = cor + wr;
      target[dateStr] = copy;
    } else {
      const maxCorrect = Math.max(lDay.correctAnswers || 0, rDay.correctAnswers || 0);
      const maxWrong = Math.max(lDay.wrongAnswers || 0, rDay.wrongAnswers || 0);
      const totalQuestions = maxCorrect + maxWrong;

      const lTimeCor = (typeof lDay.totalTimeCorrect === 'number' && lDay.totalTimeCorrect > 0)
        ? lDay.totalTimeCorrect
        : Math.round((lDay.avgTimeCorrect || 0) * (lDay.correctAnswers || 0));
      const rTimeCor = (typeof rDay.totalTimeCorrect === 'number' && rDay.totalTimeCorrect > 0)
        ? rDay.totalTimeCorrect
        : Math.round((rDay.avgTimeCorrect || 0) * (rDay.correctAnswers || 0));
      const maxTimeCorrect = Math.max(lTimeCor, rTimeCor);

      const lTimeWr = (typeof lDay.totalTimeWrong === 'number' && lDay.totalTimeWrong > 0)
        ? lDay.totalTimeWrong
        : Math.round((lDay.avgTimeWrong || 0) * (lDay.wrongAnswers || 0));
      const rTimeWr = (typeof rDay.totalTimeWrong === 'number' && rDay.totalTimeWrong > 0)
        ? rDay.totalTimeWrong
        : Math.round((rDay.avgTimeWrong || 0) * (rDay.wrongAnswers || 0));
      const maxTimeWrong = Math.max(lTimeWr, rTimeWr);

      const maxTime = Math.max(
        lDay.totalTimeSeconds || 0,
        rDay.totalTimeSeconds || 0,
        maxTimeCorrect + maxTimeWrong
      );
      const maxSessions = Math.max(lDay.sessionsCount || 0, rDay.sessionsCount || 0);

      lDay.correctAnswers = maxCorrect;
      lDay.wrongAnswers = maxWrong;
      lDay.totalQuestions = totalQuestions;
      lDay.totalTimeCorrect = maxTimeCorrect;
      lDay.totalTimeWrong = maxTimeWrong;
      lDay.totalTimeSeconds = maxTime;
      lDay.sessionsCount = maxSessions;
      lDay.avgTimePerQuestion = totalQuestions > 0 ? Math.round((maxTime / totalQuestions) * 10) / 10 : 0;
      lDay.avgTimeCorrect = maxCorrect > 0 ? Math.round((maxTimeCorrect / maxCorrect) * 10) / 10 : 0;
      lDay.avgTimeWrong = maxWrong > 0 ? Math.round((maxTimeWrong / maxWrong) * 10) / 10 : 0;
      lDay.lastActivityTimestamp = Math.max(lDay.lastActivityTimestamp || 0, rDay.lastActivityTimestamp || 0);

      lDay.firstPassCorrect = Math.max(lDay.firstPassCorrect || 0, rDay.firstPassCorrect || 0);
      lDay.firstPassWrong = Math.max(lDay.firstPassWrong || 0, rDay.firstPassWrong || 0);
      lDay.firstPassQuestions = Math.max(
        lDay.firstPassQuestions || 0,
        rDay.firstPassQuestions || 0,
        lDay.firstPassCorrect + lDay.firstPassWrong
      );

      if ((typeof lDay.dailyGoal !== 'number' || lDay.dailyGoal <= 0) && typeof rDay.dailyGoal === 'number' && rDay.dailyGoal > 0) {
        lDay.dailyGoal = rDay.dailyGoal;
      }

      if (rDay.chaptersStats && typeof rDay.chaptersStats === 'object') {
        if (!lDay.chaptersStats) lDay.chaptersStats = {};
        for (const [chId, rCh] of Object.entries(rDay.chaptersStats)) {
          if (!rCh || typeof rCh !== 'object') continue;
          const lCh = lDay.chaptersStats[chId] || { correct: 0, wrong: 0, timeSeconds: 0 };
          lCh.correct = Math.max(lCh.correct || 0, rCh.correct || 0);
          lCh.wrong = Math.max(lCh.wrong || 0, rCh.wrong || 0);
          lCh.timeSeconds = Math.max(lCh.timeSeconds || 0, rCh.timeSeconds || 0);
          lDay.chaptersStats[chId] = lCh;
        }
      }
    }
  }
  return true;
}

export const INACTIVITY_THRESHOLD_MS = 2 * 60 * 1000; // 2 minutes: pause timer
export const SESSION_GAP_THRESHOLD_MS = 5 * 60 * 1000; // 5 minutes: new session
export const MAX_QUESTION_TIME_CAP_SEC = 180; // 3 minutes cap per question to prevent outlier skew

export class StudyTracker {
  constructor() {
    this.history = this.loadHistory();
    this.firstPassRecords = this.loadFirstPassRecords(); // questionUid -> boolean (true = correct on 1st pass, false = wrong)
    this.currentQuestionStartTime = null;
    this.accumulatedQuestionTimeMs = 0;
    this.isTimerPaused = false;
    this.lastPauseTimestamp = null;
    this.activeSessionStarted = false;
    this.lastActionTimestamp = Date.now();
    this.dailyGoalProvider = null;
  }

  /**
   * Register a callback returning the current daily QCM goal (e.g. dailyIterationsRequired)
   */
  setDailyGoalProvider(providerFn) {
    this.dailyGoalProvider = typeof providerFn === 'function' ? providerFn : null;
  }

  /**
   * Resolve effective daily goal, honoring customDailyGoal override when configured
   */
  resolveEffectiveDailyGoal() {
    const customOverride = readCustomDailyGoalOverride();
    if (customOverride && customOverride > 0) {
      return customOverride;
    }
    if (typeof this.dailyGoalProvider === 'function') {
      try {
        const goal = Number(this.dailyGoalProvider());
        if (Number.isFinite(goal) && goal > 0) {
          return Math.round(goal);
        }
      } catch (e) {
        console.warn("Failed to resolve daily goal:", e);
      }
    }
    return null;
  }

  reloadForModule() {
    this.history = this.loadHistory();
    this.firstPassRecords = this.loadFirstPassRecords();
    this.currentQuestionStartTime = null;
    this.accumulatedQuestionTimeMs = 0;
    this.isTimerPaused = false;
    this.lastPauseTimestamp = null;
    this.activeSessionStarted = false;
    this.lastActionTimestamp = Date.now();
  }

  loadHistory(moduleId = null) {
    try {
      if (typeof localStorage === 'undefined') return {};
      const raw = localStorage.getItem(getStudyHistoryKey(moduleId));
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return (parsed && typeof parsed === 'object') ? parsed : {};
    } catch (e) {
      console.warn("Failed to load study history:", e);
      return {};
    }
  }

  saveHistory(moduleId = null, historyObj = null) {
    try {
      if (typeof localStorage === 'undefined') return;
      const payload = historyObj || this.history;
      localStorage.setItem(getStudyHistoryKey(moduleId), JSON.stringify(payload));
    } catch (e) {
      console.warn("Failed to save study history:", e);
    }
  }

  loadFirstPassRecords(moduleId = null) {
    try {
      if (typeof localStorage === 'undefined') return {};
      const key = getFirstPassKey(moduleId);
      // Purge legacy biased v1 store if migrating to v2
      if (!moduleId && localStorage.getItem('pedia_first_pass_records_v1') && !localStorage.getItem(key)) {
        localStorage.removeItem('pedia_first_pass_records_v1');
      }
      const raw = localStorage.getItem(key);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return (parsed && typeof parsed === 'object') ? parsed : {};
    } catch (e) {
      console.warn("Failed to load first-pass records:", e);
      return {};
    }
  }

  saveFirstPassRecords(moduleId = null, recordsObj = null) {
    try {
      if (typeof localStorage === 'undefined') return;
      const payload = recordsObj || this.firstPassRecords;
      localStorage.setItem(getFirstPassKey(moduleId), JSON.stringify(payload));
    } catch (e) {
      console.warn("Failed to save first-pass records:", e);
    }
  }

  /**
   * Seed first-pass records from pre-existing queueEngine.stats and reasoning notes
   */
  seedFirstPassFromExistingStats(queueStats, rawReasoningNotes = []) {
    if (!queueStats || typeof queueStats !== 'object') return;

    const notebookMistakeUids = new Set();
    if (Array.isArray(rawReasoningNotes)) {
      rawReasoningNotes.forEach(note => {
        if (note && note.questionUid) {
          notebookMistakeUids.add(note.questionUid);
        }
      });
    }

    let modified = false;
    for (const [uid, st] of Object.entries(queueStats)) {
      if (!st || typeof this.firstPassRecords[uid] !== 'undefined') continue;

      const hasMistakes = (st.mistakes > 0) || notebookMistakeUids.has(uid);
      const hasAttempts = (st.current > 0) || (st.mistakes > 0);

      if (!hasAttempts) continue;

      if (hasMistakes) {
        this.firstPassRecords[uid] = false;
        modified = true;
      } else if (st.current > 0 && st.mistakes === 0) {
        this.firstPassRecords[uid] = true;
        modified = true;
      }
    }

    if (modified) {
      this.saveFirstPassRecords();
    }
  }

  getTodayDateStr() {
    const now = new Date();
    return formatCalendarDateStr(now.getFullYear(), now.getMonth(), now.getDate());
  }

  /**
   * Read-only day record lookup: NEVER mutates this.history for missing dates
   */
  getDayRecord(dateStr = this.getTodayDateStr()) {
    if (this.history && this.history[dateStr]) {
      return this.history[dateStr];
    }
    return createEmptyDayRecord(dateStr);
  }

  /**
   * Get or initialize daily study record (write path)
   */
  getOrCreateDayRecord(dateStr = this.getTodayDateStr()) {
    if (!this.history[dateStr]) {
      this.history[dateStr] = {
        ...createEmptyDayRecord(dateStr),
        lastActivityTimestamp: Date.now()
      };
    }
    return this.history[dateStr];
  }

  /**
   * Called when a question is displayed in the Arena
   */
  startQuestionTimer() {
    const now = Date.now();
    const dayRecord = this.getOrCreateDayRecord();

    const timeSinceLastAction = now - (dayRecord.lastActivityTimestamp || 0);
    if (!this.activeSessionStarted || timeSinceLastAction > SESSION_GAP_THRESHOLD_MS) {
      dayRecord.sessionsCount = (dayRecord.sessionsCount || 0) + 1;
      this.activeSessionStarted = true;
    }

    dayRecord.lastActivityTimestamp = now;
    this.currentQuestionStartTime = now;
    this.accumulatedQuestionTimeMs = 0;
    this.isTimerPaused = false;
    this.lastPauseTimestamp = null;
    this.lastActionTimestamp = now;
  }

  /**
   * Pause timer when user leaves tab/window or becomes inactive
   */
  pauseTimer() {
    if (this.currentQuestionStartTime && !this.isTimerPaused) {
      const now = Date.now();
      this.accumulatedQuestionTimeMs += (now - this.currentQuestionStartTime);
      this.currentQuestionStartTime = null;
      this.isTimerPaused = true;
      this.lastPauseTimestamp = now;
    }
  }

  /**
   * Resume timer when user comes back
   */
  resumeTimer() {
    if (this.isTimerPaused) {
      this.currentQuestionStartTime = Date.now();
      this.isTimerPaused = false;
      this.lastPauseTimestamp = null;
      this.lastActionTimestamp = Date.now();
    }
  }

  /**
   * Called when a question is answered (right or wrong)
   * Optional explicitDurationSeconds allows clinical cases to distribute elapsed time evenly
   */
  recordAnswer(isCorrect, chapterId = 'general', questionUid = null, explicitDurationSeconds = null) {
    const now = Date.now();
    let durationSeconds;

    if (typeof explicitDurationSeconds === 'number' && Number.isFinite(explicitDurationSeconds) && explicitDurationSeconds > 0) {
      durationSeconds = Math.min(MAX_QUESTION_TIME_CAP_SEC, Math.max(1, Math.round(explicitDurationSeconds)));
    } else {
      let durationMs = this.accumulatedQuestionTimeMs;
      if (this.currentQuestionStartTime && !this.isTimerPaused) {
        const elapsed = now - this.currentQuestionStartTime;
        // Enforce INACTIVITY_THRESHOLD_MS cap on single unbroken segment
        durationMs += Math.min(elapsed, INACTIVITY_THRESHOLD_MS);
      }
      durationSeconds = Math.round(durationMs / 1000);
      if (durationSeconds < 1) durationSeconds = 1;
      if (durationSeconds > MAX_QUESTION_TIME_CAP_SEC) {
        durationSeconds = MAX_QUESTION_TIME_CAP_SEC;
      }
    }

    const todayStr = this.getTodayDateStr();
    const day = this.getOrCreateDayRecord(todayStr);

    // Freeze initial daily goal on the first QCM answered today (honoring customDailyGoal override)
    if (typeof day.dailyGoal !== 'number' || day.dailyGoal <= 0) {
      const effectiveGoal = this.resolveEffectiveDailyGoal();
      if (effectiveGoal && effectiveGoal > 0) {
        day.dailyGoal = effectiveGoal;
      }
    }

    day.totalQuestions += 1;
    day.totalTimeSeconds += durationSeconds;

    if (isCorrect) {
      day.correctAnswers += 1;
      day.totalTimeCorrect = (day.totalTimeCorrect || 0) + durationSeconds;
    } else {
      day.wrongAnswers += 1;
      day.totalTimeWrong = (day.totalTimeWrong || 0) + durationSeconds;
    }

    // First-pass discovery tracking (unique question encounter)
    if (questionUid && typeof this.firstPassRecords[questionUid] === 'undefined') {
      this.firstPassRecords[questionUid] = !!isCorrect;
      this.saveFirstPassRecords();

      day.firstPassQuestions = (day.firstPassQuestions || 0) + 1;
      if (isCorrect) {
        day.firstPassCorrect = (day.firstPassCorrect || 0) + 1;
      } else {
        day.firstPassWrong = (day.firstPassWrong || 0) + 1;
      }
    }

    day.avgTimePerQuestion = day.totalQuestions > 0
      ? Math.round((day.totalTimeSeconds / day.totalQuestions) * 10) / 10
      : 0;

    day.avgTimeCorrect = day.correctAnswers > 0
      ? Math.round((day.totalTimeCorrect / day.correctAnswers) * 10) / 10
      : 0;

    day.avgTimeWrong = day.wrongAnswers > 0
      ? Math.round((day.totalTimeWrong / day.wrongAnswers) * 10) / 10
      : 0;

    if (chapterId) {
      if (!day.chaptersStats) day.chaptersStats = {};
      if (!day.chaptersStats[chapterId]) {
        day.chaptersStats[chapterId] = { correct: 0, wrong: 0, timeSeconds: 0 };
      }
      const ch = day.chaptersStats[chapterId];
      if (isCorrect) ch.correct += 1;
      else ch.wrong += 1;
      ch.timeSeconds += durationSeconds;
    }

    day.lastActivityTimestamp = now;
    this.lastActionTimestamp = now;

    this.currentQuestionStartTime = null;
    this.accumulatedQuestionTimeMs = 0;
    this.isTimerPaused = false;

    this.saveHistory();
    return durationSeconds;
  }

  /**
   * First pass accuracy analytics across all recorded unique questions
   */
  getFirstPassAnalytics() {
    const records = Object.values(this.firstPassRecords);
    const total = records.length;
    const correct = records.filter(r => r === true).length;
    const wrong = total - correct;
    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
    return { total, correct, wrong, pct };
  }

  /**
   * First pass analytics for a specific subset of days
   */
  getFirstPassInDays(days = []) {
    let total = 0;
    let correct = 0;
    let wrong = 0;
    for (const d of days) {
      if (!d) continue;
      total += (d.firstPassQuestions || 0);
      correct += (d.firstPassCorrect || 0);
      wrong += (d.firstPassWrong || 0);
    }
    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
    return { total, correct, wrong, pct };
  }

  /**
   * Calculate consecutive days study streak using DST-safe calendar arithmetic
   */
  getStreakMetrics() {
    const dates = Object.keys(this.history)
      .filter(d => this.history[d] && (this.history[d].totalQuestions || 0) > 0 && dateStrToUtcDayNumber(d) !== null)
      .sort();

    if (dates.length === 0) {
      return { currentStreak: 0, maxStreak: 0, isStudiedToday: false };
    }

    const todayStr = this.getTodayDateStr();
    const isStudiedToday = Boolean(this.history[todayStr] && (this.history[todayStr].totalQuestions || 0) > 0);

    // DST-safe integer UTC day numbers for max streak calculation
    const dayNumbers = dates.map(d => dateStrToUtcDayNumber(d)).sort((a, b) => a - b);

    let maxStreak = 0;
    let tempStreak = 0;
    for (let i = 0; i < dayNumbers.length; i++) {
      if (i === 0) {
        tempStreak = 1;
      } else {
        const diffDays = dayNumbers[i] - dayNumbers[i - 1];
        if (diffDays === 1) {
          tempStreak += 1;
        } else if (diffDays > 1) {
          tempStreak = 1;
        }
      }
      if (tempStreak > maxStreak) {
        maxStreak = tempStreak;
      }
    }

    // DST-safe backward calendar date walk for current streak
    const activeDateSet = new Set(dates);
    const yesterdayStr = addCalendarDaysToStr(todayStr, -1);
    let checkDateStr = isStudiedToday ? todayStr : yesterdayStr;
    let currentStreak = 0;

    while (activeDateSet.has(checkDateStr)) {
      currentStreak += 1;
      checkDateStr = addCalendarDaysToStr(checkDateStr, -1);
    }

    return {
      currentStreak,
      maxStreak: Math.max(maxStreak, currentStreak),
      isStudiedToday
    };
  }

  /**
   * Get aggregated statistics for a specific subset or range of day records
   */
  getAnalyticsForDays(days = []) {
    let totalQuestions = 0;
    let totalCorrect = 0;
    let totalWrong = 0;
    let totalTimeSeconds = 0;
    let totalSessions = 0;
    let totalTimeCorrect = 0;
    let totalTimeWrong = 0;

    const chapterTotals = {};

    for (const d of days) {
      if (!d) continue;
      totalQuestions += (d.totalQuestions || 0);
      totalCorrect += (d.correctAnswers || 0);
      totalWrong += (d.wrongAnswers || 0);
      totalTimeSeconds += (d.totalTimeSeconds || 0);
      totalSessions += (d.sessionsCount || 0);

      const timeCorrect = (typeof d.totalTimeCorrect === 'number' && d.totalTimeCorrect > 0)
        ? d.totalTimeCorrect
        : Math.round((d.avgTimeCorrect || 0) * (d.correctAnswers || 0));
      const timeWrong = (typeof d.totalTimeWrong === 'number' && d.totalTimeWrong > 0)
        ? d.totalTimeWrong
        : Math.round((d.avgTimeWrong || 0) * (d.wrongAnswers || 0));

      totalTimeCorrect += timeCorrect;
      totalTimeWrong += timeWrong;

      if (d.chaptersStats) {
        for (const [chId, st] of Object.entries(d.chaptersStats)) {
          if (!chapterTotals[chId]) {
            chapterTotals[chId] = { correct: 0, wrong: 0, timeSeconds: 0 };
          }
          chapterTotals[chId].correct += (st.correct || 0);
          chapterTotals[chId].wrong += (st.wrong || 0);
          chapterTotals[chId].timeSeconds += (st.timeSeconds || 0);
        }
      }
    }

    const accuracyPct = totalQuestions > 0 ? Math.min(100, Math.round((totalCorrect / totalQuestions) * 100)) : 0;
    const avgTimePerQuestion = totalQuestions > 0 ? Math.round((totalTimeSeconds / totalQuestions) * 10) / 10 : 0;
    const avgTimeCorrect = totalCorrect > 0 ? Math.round((totalTimeCorrect / totalCorrect) * 10) / 10 : 0;
    const avgTimeWrong = totalWrong > 0 ? Math.round((totalTimeWrong / totalWrong) * 10) / 10 : 0;

    const activeDays = days.filter(d => (d && (d.totalQuestions || 0) > 0));
    const streak = this.getStreakMetrics();
    const firstPass = this.getFirstPassInDays(days);

    return {
      totalDaysActive: activeDays.length,
      totalQuestions,
      totalCorrect,
      totalWrong,
      accuracyPct,
      totalTimeSeconds,
      totalSessions,
      avgTimePerQuestion,
      avgTimeCorrect,
      avgTimeWrong,
      currentStreak: streak.currentStreak,
      maxStreak: streak.maxStreak,
      isStudiedToday: streak.isStudiedToday,
      firstPass,
      chapterTotals,
      days
    };
  }

  /**
   * Get aggregated global statistics across all recorded days
   */
  getGlobalAnalytics() {
    const allDays = Object.values(this.history).sort((a, b) => a.dateStr.localeCompare(b.dateStr));
    const analytics = this.getAnalyticsForDays(allDays);
    analytics.firstPass = this.getFirstPassAnalytics();
    return analytics;
  }

  /**
   * Get days filtered by range: 'today' | '7' | '30' | 'all' (read-only, never mutates history)
   */
  getDaysByRange(range = '30') {
    if (range === 'today') {
      return [this.getDayRecord(this.getTodayDateStr())];
    }

    const allDays = Object.values(this.history)
      .filter(d => d && d.dateStr)
      .sort((a, b) => a.dateStr.localeCompare(b.dateStr));
    if (range === 'all') {
      return allDays.length > 0 ? allDays : [this.getDayRecord(this.getTodayDateStr())];
    }

    const numDays = parseInt(range, 10) || 30;
    const now = new Date();
    const result = [];

    for (let i = numDays - 1; i >= 0; i--) {
      const dateStr = formatCalendarDateStr(now.getFullYear(), now.getMonth(), now.getDate() - i);
      result.push(this.getDayRecord(dateStr));
    }

    return result;
  }

  /**
   * Get days filtered by custom date range: [startDateStr, endDateStr] using DST-safe calendar dates
   */
  getDaysByCustomRange(startDateStr, endDateStr) {
    if (!startDateStr || !endDateStr) return this.getDaysByRange('7');
    let start = startDateStr;
    let end = endDateStr;
    if (start > end) {
      [start, end] = [end, start];
    }

    const pStart = parseCalendarDateStr(start);
    const startUtcDay = dateStrToUtcDayNumber(start);
    const endUtcDay = dateStrToUtcDayNumber(end);
    if (!pStart || startUtcDay === null || endUtcDay === null) {
      return this.getDaysByRange('7');
    }

    const diffDays = Math.min(365, Math.max(0, endUtcDay - startUtcDay));
    const result = [];

    for (let i = 0; i <= diffDays; i++) {
      const dateStr = formatCalendarDateStr(pStart.year, pStart.month - 1, pStart.day + i);
      result.push(this.getDayRecord(dateStr));
    }

    return result;
  }

  /**
   * Merge external study history object into active module
   */
  mergeHistory(remoteHistory) {
    if (!mergeHistoryObjects(this.history, remoteHistory)) return false;
    this.saveHistory();
    return true;
  }

  /**
   * Merge external study history safely into a specific module without cross-module pollution
   */
  mergeHistoryForModule(moduleId, remoteHistory) {
    if (!remoteHistory || typeof remoteHistory !== 'object') return false;
    const activeMod = typeof getActiveModuleId === 'function' ? getActiveModuleId() : 'pediatrie';
    if (!moduleId || moduleId === activeMod) {
      return this.mergeHistory(remoteHistory);
    }
    const modHistory = this.loadHistory(moduleId);
    mergeHistoryObjects(modHistory, remoteHistory);
    this.saveHistory(moduleId, modHistory);
    return true;
  }

  getRawHistory() {
    return this.history;
  }

  getRawFirstPassRecords() {
    return this.firstPassRecords || {};
  }

  mergeFirstPassRecords(remoteRecords) {
    if (!remoteRecords || typeof remoteRecords !== 'object') return false;
    let modified = false;
    for (const [uid, remoteVal] of Object.entries(remoteRecords)) {
      if (typeof this.firstPassRecords[uid] === 'undefined') {
        this.firstPassRecords[uid] = !!remoteVal;
        modified = true;
      } else if (remoteVal === true && this.firstPassRecords[uid] === false) {
        this.firstPassRecords[uid] = true;
        modified = true;
      }
    }
    if (modified) {
      this.saveFirstPassRecords();
    }
    return modified;
  }

  mergeFirstPassRecordsForModule(moduleId, remoteRecords) {
    if (!remoteRecords || typeof remoteRecords !== 'object') return false;
    const activeMod = typeof getActiveModuleId === 'function' ? getActiveModuleId() : 'pediatrie';
    if (!moduleId || moduleId === activeMod) {
      return this.mergeFirstPassRecords(remoteRecords);
    }
    const modRecords = this.loadFirstPassRecords(moduleId);
    let modified = false;
    for (const [uid, remoteVal] of Object.entries(remoteRecords)) {
      if (typeof modRecords[uid] === 'undefined') {
        modRecords[uid] = !!remoteVal;
        modified = true;
      } else if (remoteVal === true && modRecords[uid] === false) {
        modRecords[uid] = true;
        modified = true;
      }
    }
    if (modified) {
      this.saveFirstPassRecords(moduleId, modRecords);
    }
    return modified;
  }
}

export const studyTracker = new StudyTracker();
