// Lesson Timer & Study Time Tracking Service for PédiaDrill
// Tracks focused study time per lesson/chapter with persistent global stopwatch, background tracking, deletion tombstones, and multi-module analytics.
import { resolveStorageKey } from './storageScope.js';
import { getActiveModuleId, MEDICAL_YEARS, findModuleById, normalizeModuleId } from './moduleCatalog.js';

const GLOBAL_LESSON_TIMER_KEY = 'pedia_lesson_tracker_state_v1';
const GLOBAL_LESSON_CLEARED_KEY = 'pedia_lesson_timer_cleared_at';
const GLOBAL_DELETED_LESSON_SESSIONS_KEY = 'pedia_deleted_lesson_session_ids_v1';

function getAllLessonSessionStorageKeys() {
  const keys = new Set(['pedia_lesson_sessions_v1', 'mod_psychiatrie_lesson_sessions']);
  if (Array.isArray(MEDICAL_YEARS)) {
    MEDICAL_YEARS.forEach(year => {
      (year.modules || []).forEach(mod => {
        if (mod && mod.id && typeof resolveStorageKey === 'function') {
          keys.add(resolveStorageKey('lesson_sessions', mod.id));
        }
      });
    });
  }
  return Array.from(keys);
}

function inferModuleFromStorageKey(storageKey) {
  if (!storageKey || storageKey === 'pedia_lesson_sessions_v1') return 'pediatrie';
  const match = storageKey.match(/^mod_(.+)_lesson_sessions$/);
  return match ? normalizeModuleId(match[1]) : 'pediatrie';
}

export function identifySessionModule(sess, fallbackMod = 'pediatrie') {
  if (sess && sess.moduleId) {
    return normalizeModuleId(sess.moduleId);
  }
  const chId = sess && sess.chapterId;
  const name = sess && sess.lessonName ? sess.lessonName.trim().toLowerCase() : '';

  // 0. Check dynamic MODULE_DATASETS registry if present (scales to unlimited future modules)
  if (typeof window !== 'undefined' && window.MODULE_DATASETS && typeof window.MODULE_DATASETS === 'object') {
    for (const [modId, dataset] of Object.entries(window.MODULE_DATASETS)) {
      const chapters = dataset && Array.isArray(dataset.chapters) ? dataset.chapters : null;
      if (!chapters) continue;
      if (chId && chapters.some(c => c.id === chId && c.id !== 'autres')) {
        return normalizeModuleId(modId);
      }
      if (name && chapters.some(c => c.title && c.title.trim().toLowerCase() === name && c.id !== 'autres')) {
        return normalizeModuleId(modId);
      }
    }
  }

  // 1. Check psychiatrie chapters
  if (typeof window !== 'undefined' && Array.isArray(window.PSY_CHAPTERS)) {
    if (chId && window.PSY_CHAPTERS.some(c => c.id === chId && c.id !== 'autres')) {
      return 'psychiatrie';
    }
    if (name && window.PSY_CHAPTERS.some(c => c.title && c.title.trim().toLowerCase() === name && c.id !== 'autres')) {
      return 'psychiatrie';
    }
  }

  // 2. Check gynecologie chapters
  if (typeof window !== 'undefined' && Array.isArray(window.GYNECO_CHAPTERS)) {
    if (chId && window.GYNECO_CHAPTERS.some(c => c.id === chId && c.id !== 'autres')) {
      return 'gynecologie_5';
    }
    if (name && window.GYNECO_CHAPTERS.some(c => c.title && c.title.trim().toLowerCase() === name && c.id !== 'autres')) {
      return 'gynecologie_5';
    }
  }

  // 2. Check pediatrie chapters
  if (typeof window !== 'undefined' && Array.isArray(window.PEDIA_CHAPTERS)) {
    if (chId && window.PEDIA_CHAPTERS.some(c => c.id === chId)) {
      return 'pediatrie';
    }
    if (name && window.PEDIA_CHAPTERS.some(c => c.title && c.title.trim().toLowerCase() === name)) {
      return 'pediatrie';
    }
  }

  return normalizeModuleId(fallbackMod || 'pediatrie');
}

function getLessonStateKey() {
  // Always stored globally (matching Firestore profile/state.activeLessonTimer) so switching modules never kills a running stopwatch
  return GLOBAL_LESSON_TIMER_KEY;
}

function getLessonSessionsKey(moduleId = null) {
  return typeof resolveStorageKey === 'function' ? resolveStorageKey('lesson_sessions', moduleId) : 'pedia_lesson_sessions_v1';
}

function getLessonClearedKey() {
  return GLOBAL_LESSON_CLEARED_KEY;
}

export class LessonTracker {
  constructor() {
    this.activeTimer = this.loadActiveTimer();
    this.sessions = this.loadSessions();
    this.deletedSessionIds = this.loadDeletedSessionIds();
    this.lastTimerClearedAt = (typeof localStorage !== 'undefined') ? Number(localStorage.getItem(getLessonClearedKey()) || 0) : 0;
  }

  reloadForModule() {
    // Keep global activeTimer intact when switching modules; only reload scoped sessions & tombstones
    this.sessions = this.loadSessions();
    this.deletedSessionIds = this.loadDeletedSessionIds();
  }

  loadActiveTimer() {
    try {
      if (typeof localStorage === 'undefined') return null;
      let raw = localStorage.getItem(getLessonStateKey());
      // One-time migration fallback if a legacy per-module active timer existed
      if (!raw && typeof resolveStorageKey === 'function') {
        const legacyScopedKey = resolveStorageKey('lesson_tracker_state');
        if (legacyScopedKey !== getLessonStateKey()) {
          raw = localStorage.getItem(legacyScopedKey);
          if (raw) {
            localStorage.setItem(getLessonStateKey(), raw);
            localStorage.removeItem(legacyScopedKey);
          }
        }
      }
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object' && parsed.lessonName) {
        return parsed;
      }
      return null;
    } catch (e) {
      console.warn('Failed to load active lesson timer:', e);
      return null;
    }
  }

  saveActiveTimer() {
    try {
      if (typeof localStorage === 'undefined') return;
      if (this.activeTimer) {
        localStorage.setItem(getLessonStateKey(), JSON.stringify(this.activeTimer));
      } else {
        localStorage.removeItem(getLessonStateKey());
        localStorage.setItem(getLessonClearedKey(), String(this.lastTimerClearedAt || Date.now()));
      }
    } catch (e) {
      console.warn('Failed to save active lesson timer:', e);
    }
  }

  loadSessions(moduleId = null) {
    try {
      if (typeof localStorage === 'undefined') return [];
      const raw = localStorage.getItem(getLessonSessionsKey(moduleId));
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      console.warn('Failed to load lesson sessions:', e);
      return [];
    }
  }

  saveSessions(moduleId = null, sessionsList = null) {
    try {
      if (typeof localStorage === 'undefined') return;
      const targetList = Array.isArray(sessionsList) ? sessionsList : this.sessions;
      localStorage.setItem(getLessonSessionsKey(moduleId), JSON.stringify(targetList));
    } catch (e) {
      console.warn('Failed to save lesson sessions:', e);
    }
  }

  loadDeletedSessionIds() {
    try {
      if (typeof localStorage === 'undefined') return new Set();
      const raw = localStorage.getItem(GLOBAL_DELETED_LESSON_SESSIONS_KEY);
      if (!raw) return new Set();
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? new Set(parsed.filter(Boolean)) : new Set();
    } catch {
      return new Set();
    }
  }

  saveDeletedSessionIds() {
    try {
      if (typeof localStorage === 'undefined') return;
      const list = Array.from(this.deletedSessionIds).slice(-500);
      localStorage.setItem(GLOBAL_DELETED_LESSON_SESSIONS_KEY, JSON.stringify(list));
    } catch {}
  }

  getDeletedSessionIds() {
    return Array.from(this.deletedSessionIds || []);
  }

  getTodayDateStr() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  getActiveTimer() {
    return this.activeTimer ? { ...this.activeTimer } : null;
  }

  getLastTimerUpdatedAt() {
    return this.activeTimer ? (this.activeTimer.updatedAt || 0) : (this.lastTimerClearedAt || 0);
  }

  /**
   * Start a new lesson stopwatch timer with optional initial offset in seconds
   */
  startTimer(lessonName, chapterId = null, offsetSeconds = 0, moduleId = null) {
    const cleanName = (lessonName || '').trim() || 'Leçon sans titre';
    const now = Date.now();
    const offsetMs = Math.max(0, Math.floor((Number(offsetSeconds) || 0) * 1000));
    const activeModId = normalizeModuleId(moduleId || (typeof getActiveModuleId === 'function' ? getActiveModuleId() : 'pediatrie'));

    this.activeTimer = {
      lessonName: cleanName,
      chapterId: chapterId || null,
      moduleId: activeModId,
      isRunning: true,
      isPaused: false,
      startTimestamp: now,
      accumulatedMs: offsetMs,
      initialStartTimestamp: now - offsetMs,
      updatedAt: now
    };

    this.saveActiveTimer();
    return this.activeTimer;
  }

  pauseTimer() {
    if (!this.activeTimer || !this.activeTimer.isRunning || this.activeTimer.isPaused) {
      return this.activeTimer;
    }

    const now = Date.now();
    if (this.activeTimer.startTimestamp) {
      this.activeTimer.accumulatedMs += (now - this.activeTimer.startTimestamp);
    }
    this.activeTimer.startTimestamp = null;
    this.activeTimer.isPaused = true;
    this.activeTimer.updatedAt = now;
    this.saveActiveTimer();
    return this.activeTimer;
  }

  resumeTimer() {
    if (!this.activeTimer || !this.activeTimer.isRunning || !this.activeTimer.isPaused) {
      return this.activeTimer;
    }

    const now = Date.now();
    this.activeTimer.startTimestamp = now;
    this.activeTimer.isPaused = false;
    this.activeTimer.updatedAt = now;
    this.saveActiveTimer();
    return this.activeTimer;
  }

  /**
   * Merge remote active timer from multi-device Firestore synchronization
   * Strictly honors timestamps so stale remote snapshots NEVER resurrect a locally stopped/cancelled timer.
   */
  mergeActiveTimer(remoteTimer, remoteUpdatedAt = null) {
    const localUpdatedAt = this.getLastTimerUpdatedAt();
    const rUpdatedAt = (remoteTimer && Number(remoteTimer.updatedAt)) || Number(remoteUpdatedAt) || 0;

    if (!remoteTimer) {
      if (rUpdatedAt > localUpdatedAt && this.activeTimer) {
        this.activeTimer = null;
        this.lastTimerClearedAt = rUpdatedAt;
        this.saveActiveTimer();
        return true;
      }
      return false;
    }

    if (rUpdatedAt > localUpdatedAt) {
      this.activeTimer = { ...remoteTimer };
      this.saveActiveTimer();
      return true;
    }

    return false;
  }

  getElapsedTimeMs() {
    if (!this.activeTimer || !this.activeTimer.isRunning) return 0;
    let totalMs = this.activeTimer.accumulatedMs || 0;
    if (!this.activeTimer.isPaused && this.activeTimer.startTimestamp) {
      totalMs += (Date.now() - this.activeTimer.startTimestamp);
    }
    return totalMs;
  }

  getElapsedTimeSeconds() {
    return Math.floor(this.getElapsedTimeMs() / 1000);
  }

  /**
   * Persist a new session into its own module's storage partition
   */
  _persistSessionToModuleStorage(session) {
    const targetMod = normalizeModuleId(session.moduleId || getActiveModuleId());
    const activeMod = normalizeModuleId(typeof getActiveModuleId === 'function' ? getActiveModuleId() : 'pediatrie');

    if (targetMod === activeMod) {
      this.sessions.unshift(session);
      this.saveSessions(targetMod, this.sessions);
    } else {
      const modSessions = this.loadSessions(targetMod);
      modSessions.unshift(session);
      this.saveSessions(targetMod, modSessions);
    }
  }

  /**
   * Record a completed session directly (e.g. studied offline without starting timer)
   */
  addManualSession(sessionData) {
    if (!sessionData) return null;
    const cleanName = (sessionData.lessonName || '').trim() || 'Leçon sans titre';
    const durationSeconds = Math.max(1, Math.floor(Number(sessionData.durationSeconds) || 0));
    const now = Date.now();
    const dateStr = sessionData.dateStr || this.getTodayDateStr();
    const targetModId = normalizeModuleId(sessionData.moduleId || (typeof getActiveModuleId === 'function' ? getActiveModuleId() : 'pediatrie'));

    const session = {
      id: `sess_manual_${now}_${Math.random().toString(36).substring(2, 7)}`,
      lessonName: cleanName,
      chapterId: sessionData.chapterId || null,
      moduleId: targetModId,
      startTime: now - (durationSeconds * 1000),
      endTime: now,
      durationSeconds,
      dateStr,
      isManual: true
    };

    this._persistSessionToModuleStorage(session);
    return session;
  }

  /**
   * Stop active timer and record session in its originating module's persistent history
   */
  stopAndSaveSession() {
    if (!this.activeTimer) return null;

    const durationSeconds = this.getElapsedTimeSeconds();
    if (durationSeconds < 1) {
      this.cancelTimer();
      return null;
    }

    const now = Date.now();
    const originModId = normalizeModuleId(this.activeTimer.moduleId || (typeof getActiveModuleId === 'function' ? getActiveModuleId() : 'pediatrie'));
    const session = {
      id: `sess_${now}_${Math.random().toString(36).substring(2, 7)}`,
      lessonName: this.activeTimer.lessonName,
      chapterId: this.activeTimer.chapterId || null,
      moduleId: originModId,
      startTime: this.activeTimer.initialStartTimestamp || (now - durationSeconds * 1000),
      endTime: now,
      durationSeconds,
      dateStr: this.getTodayDateStr()
    };

    this._persistSessionToModuleStorage(session);

    this.activeTimer = null;
    this.lastTimerClearedAt = now;
    this.saveActiveTimer();

    return session;
  }

  cancelTimer() {
    this.activeTimer = null;
    this.lastTimerClearedAt = Date.now();
    this.saveActiveTimer();
  }

  /**
   * Delete an existing session across memory & storage keys, recording a tombstone to prevent sync resurrection
   */
  deleteSession(sessionId) {
    if (!sessionId) return false;
    let modified = false;

    if (!this.deletedSessionIds) this.deletedSessionIds = new Set();
    if (!this.deletedSessionIds.has(sessionId)) {
      this.deletedSessionIds.add(sessionId);
      this.saveDeletedSessionIds();
    }

    const initialLen = this.sessions.length;
    this.sessions = this.sessions.filter(s => s && s.id !== sessionId);
    if (this.sessions.length !== initialLen) {
      this.saveSessions();
      modified = true;
    }

    if (typeof localStorage !== 'undefined') {
      const storageKeys = getAllLessonSessionStorageKeys();
      storageKeys.forEach(k => {
        try {
          const raw = localStorage.getItem(k);
          if (raw) {
            const list = JSON.parse(raw);
            if (Array.isArray(list)) {
              const filtered = list.filter(s => s && s.id !== sessionId);
              if (filtered.length !== list.length) {
                localStorage.setItem(k, JSON.stringify(filtered));
                modified = true;
              }
            }
          }
        } catch (e) {}
      });
    }

    return modified;
  }

  /**
   * Loads all sessions across all medical modules with deterministic attribution
   */
  getAllSessions() {
    try {
      const sessionMap = new Map();
      const deletedSet = this.deletedSessionIds || new Set();
      const activeMod = normalizeModuleId(typeof getActiveModuleId === 'function' ? getActiveModuleId() : 'pediatrie');

      // 1. In-memory sessions
      (this.sessions || []).forEach(s => {
        if (s && s.id && !deletedSet.has(s.id)) {
          const modId = identifySessionModule(s, activeMod);
          sessionMap.set(s.id, { ...s, moduleId: modId });
        }
      });

      // 2. Module storage partitions in localStorage (dynamic across all modules)
      if (typeof localStorage !== 'undefined') {
        const storageKeys = getAllLessonSessionStorageKeys();
        storageKeys.forEach(k => {
          try {
            const raw = localStorage.getItem(k);
            if (raw) {
              const parsed = JSON.parse(raw);
              if (Array.isArray(parsed)) {
                const fallbackMod = inferModuleFromStorageKey(k);
                parsed.forEach(s => {
                  if (s && s.id && !deletedSet.has(s.id) && !sessionMap.has(s.id)) {
                    const modId = identifySessionModule(s, fallbackMod);
                    sessionMap.set(s.id, { ...s, moduleId: modId });
                  }
                });
              }
            }
          } catch (e) {}
        });
      }

      const all = Array.from(sessionMap.values());
      all.sort((a, b) => (b.endTime || 0) - (a.endTime || 0));
      return all;
    } catch (e) {
      console.warn('Failed to load all sessions across modules:', e);
      return this.sessions || [];
    }
  }

  getSessions(filterModuleId = 'all') {
    const all = this.getAllSessions();
    if (!filterModuleId || filterModuleId === 'all') {
      return all;
    }
    const targetMod = normalizeModuleId(filterModuleId);
    return all.filter(s => normalizeModuleId(s.moduleId || identifySessionModule(s)) === targetMod);
  }

  /**
   * Aggregates study metrics per lesson (keyed by moduleId::lessonName to prevent cross-module name collisions)
   */
  getLessonSummaries(filterModuleId = 'all') {
    const map = new Map();
    const sessions = this.getSessions(filterModuleId);

    sessions.forEach(sess => {
      if (!sess || !sess.lessonName) return;
      const modId = normalizeModuleId(sess.moduleId || identifySessionModule(sess));
      const key = `${modId}::${sess.lessonName.trim().toLowerCase()}`;

      if (!map.has(key)) {
        const modMeta = typeof findModuleById === 'function' ? findModuleById(modId) : null;
        const moduleTitle = modId === 'psychiatrie'
          ? 'Psychiatrie'
          : (modId === 'gynecologie_5' ? 'Gynécologie' : (modId === 'pediatrie' ? 'Pédiatrie' : (modMeta?.title || modId)));
        map.set(key, {
          lessonName: sess.lessonName.trim(),
          chapterId: sess.chapterId || null,
          moduleId: modId,
          moduleTitle,
          totalDurationSeconds: 0,
          sessionsCount: 0,
          lastSessionTimestamp: 0,
          lastSessionDateStr: ''
        });
      }

      const item = map.get(key);
      item.totalDurationSeconds += (sess.durationSeconds || 0);
      item.sessionsCount += 1;
      const sessEnd = sess.endTime || 0;
      if (sessEnd > item.lastSessionTimestamp) {
        item.lastSessionTimestamp = sessEnd;
        item.lastSessionDateStr = sess.dateStr || '';
      }
    });

    const summaries = Array.from(map.values());
    summaries.sort((a, b) => b.totalDurationSeconds - a.totalDurationSeconds || b.lastSessionTimestamp - a.lastSessionTimestamp);
    return summaries;
  }

  /**
   * Merge remote sessions & deletion tombstones from Firestore multi-device synchronization
   */
  mergeSessions(remoteSessions, remoteDeletedIds = []) {
    let changed = false;

    // 1. Apply incoming deletion tombstones first
    if (Array.isArray(remoteDeletedIds) && remoteDeletedIds.length > 0) {
      for (const delId of remoteDeletedIds) {
        if (!delId) continue;
        if (!this.deletedSessionIds.has(delId)) {
          this.deletedSessionIds.add(delId);
          changed = true;
        }
        if (this.deleteSession(delId)) {
          changed = true;
        }
      }
      this.saveDeletedSessionIds();
    }

    if (!Array.isArray(remoteSessions) || remoteSessions.length === 0) return changed;

    const allExisting = this.getAllSessions();
    const existingIds = new Set(allExisting.map(s => s && s.id).filter(Boolean));
    const toAdd = [];

    remoteSessions.forEach(remoteSess => {
      if (!remoteSess || !remoteSess.lessonName || !remoteSess.durationSeconds) return;
      if (remoteSess.id && this.deletedSessionIds.has(remoteSess.id)) {
        return; // Respect tombstone
      }
      if (remoteSess.id && existingIds.has(remoteSess.id)) {
        return;
      }

      const isDuplicate = allExisting.some(s =>
        s && s.lessonName === remoteSess.lessonName &&
        Math.abs((s.startTime || 0) - (remoteSess.startTime || 0)) < 5000
      );

      if (!isDuplicate) {
        const enriched = { ...remoteSess, moduleId: identifySessionModule(remoteSess) };
        toAdd.push(enriched);
        if (remoteSess.id) existingIds.add(remoteSess.id);
      }
    });

    if (toAdd.length > 0) {
      if (typeof localStorage !== 'undefined') {
        const groupedByMod = new Map();
        toAdd.forEach(s => {
          const modId = normalizeModuleId(s.moduleId || 'pediatrie');
          if (!groupedByMod.has(modId)) groupedByMod.set(modId, []);
          groupedByMod.get(modId).push(s);
        });

        for (const [modId, items] of groupedByMod.entries()) {
          const storageKey = typeof resolveStorageKey === 'function'
            ? resolveStorageKey('lesson_sessions', modId)
            : `mod_${modId}_lesson_sessions`;
          try {
            const raw = localStorage.getItem(storageKey);
            const list = (raw && Array.isArray(JSON.parse(raw))) ? JSON.parse(raw) : [];
            const combined = [...list, ...items].sort((a, b) => (b.endTime || 0) - (a.endTime || 0));
            localStorage.setItem(storageKey, JSON.stringify(combined));
          } catch (e) {}
        }
      }

      this.sessions = this.loadSessions();
      return true;
    }
    return changed;
  }

  getRawSessions() {
    return this.getAllSessions();
  }
}

export const lessonTracker = new LessonTracker();
