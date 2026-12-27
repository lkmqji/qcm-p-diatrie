// Spaced Repetition Queue Engine with Dynamic Penalty, Mastery Thresholds, Targeted Drills, Flagging, Personal Notes & v3 Multi-Module Backup
import {
  getActiveModuleId,
  normalizeModuleId,
  doesQuestionBelongToModule,
  resolveModuleIdForQuestionUid,
  getAllExamDates,
  getExamDatesUpdatedAt,
  setAllExamDates
} from './moduleCatalog.js';
import { resolveStorageKey, getBackupModuleIds } from './storageScope.js';

function getStorageKey(moduleId = null) {
  return typeof resolveStorageKey === 'function' ? resolveStorageKey('drill_state', moduleId) : 'pedia_drill_state_v1';
}

function getReasoningKey(moduleId = null) {
  return typeof resolveStorageKey === 'function' ? resolveStorageKey('reasoning_notes', moduleId) : 'pedia_drill_reasoning_notes_v1';
}

function getTodayTrackerKey(moduleId = null) {
  return typeof resolveStorageKey === 'function' ? resolveStorageKey('today_tracker', moduleId) : 'pedia_today_tracker';
}

/**
 * Strips redundant static question data (questionText, options, clinicalCase, explanation)
 * that is already permanently bundled in question banks. Keeps only user attempt data
 * and AI reasoning note text. Reduces note storage footprint by ~80%.
 */
export function slimNote(note) {
  if (!note || typeof note !== 'object') return note;
  let cleanScore = null;
  if (note.score !== undefined && note.score !== null && String(note.score).trim() !== '') {
    const parsedScore = Number(note.score);
    if (Number.isFinite(parsedScore)) {
      cleanScore = parsedScore;
    }
  }
  return {
    id: note.id || `note_${note.timestamp || Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    questionUid: note.questionUid || '',
    userAnswer: note.userAnswer || '',
    userAnswerLetters: Array.isArray(note.userAnswerLetters)
      ? note.userAnswerLetters
      : (note.userAnswer ? [note.userAnswer] : []),
    correctAnswer: note.correctAnswer || '',
    score: cleanScore,
    isCroq: !!note.isCroq,
    reasoningNote: note.reasoningNote || '',
    modelUsed: note.modelUsed || '',
    timestamp: note.timestamp || Date.now()
  };
}

let cachedQuestionsMap = null;
let lastQuestionsListRef = null;

// Lazy global O(1) question lookup across all loaded datasets
let globalQuestionsIndexMap = null;
let globalPediaRef = null;
let globalPsyRef = null;
let globalGynecoRef = null;
let globalDatasetsRef = null;

export function invalidateGlobalQuestionsIndex() {
  globalQuestionsIndexMap = null;
  globalPediaRef = null;
  globalPsyRef = null;
  globalGynecoRef = null;
  globalDatasetsRef = null;
}

function ensureGlobalQuestionsIndex() {
  if (typeof window === 'undefined') return null;
  const pedia = Array.isArray(window.PEDIA_QUESTIONS) ? window.PEDIA_QUESTIONS : null;
  const psy = Array.isArray(window.PSY_QUESTIONS) ? window.PSY_QUESTIONS : null;
  const gyneco = Array.isArray(window.GYNECO_QUESTIONS) ? window.GYNECO_QUESTIONS : null;
  const extra = (window.MODULE_DATASETS && typeof window.MODULE_DATASETS === 'object') ? window.MODULE_DATASETS : null;

  if (
    globalQuestionsIndexMap &&
    globalPediaRef === pedia &&
    globalPsyRef === psy &&
    globalGynecoRef === gyneco &&
    globalDatasetsRef === extra
  ) {
    return globalQuestionsIndexMap;
  }

  const map = new Map();
  if (pedia) {
    for (let i = 0; i < pedia.length; i++) {
      const q = pedia[i];
      if (q && q.uid) map.set(q.uid, q);
    }
  }
  if (psy) {
    for (let i = 0; i < psy.length; i++) {
      const q = psy[i];
      if (q && q.uid) map.set(q.uid, q);
    }
  }
  if (gyneco) {
    for (let i = 0; i < gyneco.length; i++) {
      const q = gyneco[i];
      if (q && q.uid) map.set(q.uid, q);
    }
  }
  if (extra) {
    for (const ds of Object.values(extra)) {
      if (ds && Array.isArray(ds.questions)) {
        for (let i = 0; i < ds.questions.length; i++) {
          const q = ds.questions[i];
          if (q && q.uid) map.set(q.uid, q);
        }
      }
    }
  }

  globalQuestionsIndexMap = map;
  globalPediaRef = pedia;
  globalPsyRef = psy;
  globalGynecoRef = gyneco;
  globalDatasetsRef = extra;
  return map;
}

export function getQuestionsMap(questionsList = []) {
  if (questionsList instanceof Map) return questionsList;
  if (!cachedQuestionsMap || lastQuestionsListRef !== questionsList) {
    lastQuestionsListRef = questionsList;
    cachedQuestionsMap = new Map((Array.isArray(questionsList) ? questionsList : []).map(q => [q.uid, q]));
  }
  return cachedQuestionsMap;
}

/**
 * O(1) lookup of a question across a provided Map/Array and all globally loaded datasets
 */
export function findQuestionGlobally(uid, fallbackQuestionsList = null) {
  if (!uid) return null;
  if (fallbackQuestionsList instanceof Map) {
    const found = fallbackQuestionsList.get(uid);
    if (found) return found;
  } else if (Array.isArray(fallbackQuestionsList) && fallbackQuestionsList.length > 0) {
    const found = getQuestionsMap(fallbackQuestionsList).get(uid);
    if (found) return found;
  }
  const globalMap = ensureGlobalQuestionsIndex();
  if (globalMap && globalMap.has(uid)) {
    return globalMap.get(uid);
  }
  return null;
}

/**
 * Re-hydrates a slim note with full question metadata from the question bank in O(1).
 */
export function hydrateNote(note, questionsList = []) {
  if (!note || typeof note !== 'object') return note;
  const q = findQuestionGlobally(note.questionUid, questionsList);
  const resolvedMod = resolveModuleIdForQuestionUid(note.questionUid, getActiveModuleId());
  const defaultChapter = resolvedMod === 'psychiatrie'
    ? 'Psychiatrie Générale'
    : (resolvedMod === 'gynecologie_5' ? 'Gynécologie Générale' : 'Pédiatrie Générale');

  if (!q) {
    return {
      ...note,
      chapterTitle: note.chapterTitle || defaultChapter,
      options: note.options || [],
      questionText: note.questionText || '',
      clinicalCase: note.clinicalCase || null,
      officialExplanation: note.officialExplanation || ''
    };
  }
  return {
    ...note,
    questionText: note.questionText || q.question || q.statement || '',
    clinicalCase: note.clinicalCase !== undefined ? note.clinicalCase : (q.clinical_case || null),
    chapterTitle: note.chapterTitle || q.chapterTitle || defaultChapter,
    options: (note.options && note.options.length > 0) ? note.options : (q.options || []),
    media_urls: (note.media_urls && note.media_urls.length > 0) ? note.media_urls : (q.media_urls || []),
    officialExplanation: note.officialExplanation || q.explanation || '',
    correctAnswer: note.correctAnswer || (q.is_croq ? q.croq_answer : '') || ''
  };
}

export class QueueEngine {
  constructor(allQuestions = [], chapters = []) {
    this.activeModuleId = getActiveModuleId();
    this.allQuestions = allQuestions;
    this.chapters = chapters;
    this.questionsMap = getQuestionsMap(allQuestions);
    this._cachedMetrics = null;
    this._moduleNoteCountCache = new Map();

    this.selectedChapterIds = []; // Empty = all chapters (Grand Mix)
    this.selectedChaptersUpdatedAt = 0;
    this.activeDrillMode = 'all'; // 'all' | 'mistakes' | 'flagged' | 'clinical' | 'croq' | 'unseen' | 'custom'

    // Per-question state map: uid -> { target: number, current: number, mistakes: number, done: boolean }
    this.stats = {};
    this.queue = [];
    this.cursor = 0;
    this.totalMistakesCount = 0;

    // Per-question snoozed map: uid -> 'YYYY-MM-DD'
    this.snoozedQuestions = {};

    // Per-question bookmarks, personal notes & dismissed notebook auto-heal tombstones (persisted & cloud-synced)
    this.flaggedQuestions = {}; // uid -> timestamp
    this.personalNotes = {};    // uid -> string
    this.personalNotesUpdatedAt = {}; // uid -> timestamp
    this.dismissedNoteUids = {}; // uid -> true

    this.loadState();
  }

  _invalidateNoteCountCache(moduleId = null) {
    if (!this._moduleNoteCountCache) this._moduleNoteCountCache = new Map();
    if (moduleId) {
      this._moduleNoteCountCache.delete(normalizeModuleId(moduleId));
    } else {
      this._moduleNoteCountCache.clear();
    }
  }

  setQuestions(allQuestions, chapters) {
    this.allQuestions = allQuestions || [];
    this.chapters = chapters || [];
    this.questionsMap = getQuestionsMap(this.allQuestions);
    this._cachedMetrics = null;
    if (this.queue.length === 0 && this.allQuestions.length > 0) {
      this.initSession(this.selectedChapterIds, { preserveTimestamp: true });
    }
  }

  _resetInMemoryState() {
    this.stats = {};
    this.queue = [];
    this.cursor = 0;
    this.selectedChapterIds = [];
    this.selectedChaptersUpdatedAt = 0;
    this.totalMistakesCount = 0;
    this.snoozedQuestions = {};
    this.flaggedQuestions = {};
    this.personalNotes = {};
    this.personalNotesUpdatedAt = {};
    this.dismissedNoteUids = {};
    this.activeDrillMode = 'all';
    this._cachedMetrics = null;
  }

  loadState(moduleId = null) {
    try {
      const activeMod = normalizeModuleId(moduleId || getActiveModuleId());
      this.activeModuleId = activeMod;
      this._resetInMemoryState();
      this._invalidateNoteCountCache(activeMod);
      this.sanitizeReasoningNotesStorage(activeMod);

      const saved = typeof localStorage !== 'undefined' ? localStorage.getItem(getStorageKey(activeMod)) : null;
      if (saved) {
        const parsed = JSON.parse(saved);
        const rawStats = parsed.stats || {};
        for (const [uid, st] of Object.entries(rawStats)) {
          if (!doesQuestionBelongToModule(uid, activeMod)) continue;
          if (st && typeof st === 'object') {
            this.stats[uid] = {
              ...st,
              target: typeof st.target === 'number' && st.target > 10 ? 10 : (st.target || 3)
            };
          }
        }
        this.queue = Array.isArray(parsed.queue)
          ? parsed.queue.filter(uid => doesQuestionBelongToModule(uid, activeMod))
          : [];
        this.cursor = Math.min(Math.max(0, parsed.cursor || 0), Math.max(0, this.queue.length - 1));
        this.selectedChapterIds = Array.isArray(parsed.selectedChapterIds) ? parsed.selectedChapterIds : [];
        this.selectedChaptersUpdatedAt = Number(parsed.selectedChaptersUpdatedAt || 0);
        this.totalMistakesCount = this._computeScopedMistakesCount(this.stats, activeMod);
        this.activeDrillMode = typeof parsed.activeDrillMode === 'string' ? parsed.activeDrillMode : 'all';

        const rawSnoozed = (parsed.snoozedQuestions && typeof parsed.snoozedQuestions === 'object') ? parsed.snoozedQuestions : {};
        for (const [uid, dateStr] of Object.entries(rawSnoozed)) {
          if (doesQuestionBelongToModule(uid, activeMod)) {
            this.snoozedQuestions[uid] = dateStr;
          }
        }

        const rawFlagged = (parsed.flaggedQuestions && typeof parsed.flaggedQuestions === 'object') ? parsed.flaggedQuestions : {};
        for (const [uid, ts] of Object.entries(rawFlagged)) {
          if (ts && doesQuestionBelongToModule(uid, activeMod)) {
            this.flaggedQuestions[uid] = Number(ts) || Date.now();
          }
        }

        const rawNotes = (parsed.personalNotes && typeof parsed.personalNotes === 'object') ? parsed.personalNotes : {};
        for (const [uid, txt] of Object.entries(rawNotes)) {
          if (typeof txt === 'string' && txt.trim() && doesQuestionBelongToModule(uid, activeMod)) {
            this.personalNotes[uid] = txt;
          }
        }

        const rawNotesTs = (parsed.personalNotesUpdatedAt && typeof parsed.personalNotesUpdatedAt === 'object') ? parsed.personalNotesUpdatedAt : {};
        for (const [uid, ts] of Object.entries(rawNotesTs)) {
          if (doesQuestionBelongToModule(uid, activeMod) && Number.isFinite(Number(ts))) {
            this.personalNotesUpdatedAt[uid] = Number(ts);
          }
        }

        const rawDismissed = (parsed.dismissedNoteUids && typeof parsed.dismissedNoteUids === 'object') ? parsed.dismissedNoteUids : {};
        for (const [uid, flag] of Object.entries(rawDismissed)) {
          if (flag && doesQuestionBelongToModule(uid, activeMod)) {
            this.dismissedNoteUids[uid] = true;
          }
        }

        this.cleanExpiredSnoozes();
      }
      this.autoHealNotesFromMistakes();
    } catch (err) {
      console.warn("Failed to load queue engine state:", err);
    }
  }

  /**
   * Automatically reconstructs baseline reasoning notes for any question
   * that was missed in training (mistakes >= 1) if no note currently exists in storage.
   */
  autoHealNotesFromMistakes() {
    if (typeof localStorage === 'undefined') return;
    try {
      const activeMod = normalizeModuleId(this.activeModuleId || getActiveModuleId());
      const rawNotes = this.getRawReasoningNotes(activeMod);
      const existingUids = new Set(rawNotes.map(n => n && n.questionUid).filter(Boolean));
      const healedNotes = [];

      for (const [uid, stat] of Object.entries(this.stats || {})) {
        if (!stat || !stat.mistakes || stat.mistakes <= 0) continue;
        if (!doesQuestionBelongToModule(uid, activeMod)) continue;
        if (this.dismissedNoteUids && this.dismissedNoteUids[uid]) continue;
        if (existingUids.has(uid)) continue;

        const q = (this.questionsMap && this.questionsMap.get(uid)) || null;
        if (!q) continue;

        const isCroq = !!q.is_croq;
        const correctLetters = isCroq ? [] : (q.options || []).filter(o => o.is_correct).map(o => o.letter);
        const correctText = isCroq
          ? (q.croq_answer || '')
          : (q.options || []).filter(o => o.is_correct).map(o => `${o.letter}. ${o.text}`).join(' | ');

        const defaultChap = activeMod === 'psychiatrie'
          ? 'Psychiatrie Générale'
          : (activeMod === 'gynecologie_5' ? 'Gynécologie Générale' : 'Pédiatrie Générale');
        const chapTitle = q.chapterTitle || defaultChap;
        const expText = (q.explanation && q.explanation.trim())
          ? q.explanation.trim()
          : `Référence clinique officielle pour le cours ${chapTitle}.`;

        const noteText = `### 1. 🎯 ANALYSE DE L'ERREUR & CONTEXTE :
* **Statut de révision :** Question manquée lors de votre entraînement (${stat.mistakes} faute${stat.mistakes > 1 ? 's' : ''}).
* **Ancrage du bon réflexe :** Vous pouvez déclencher une analyse IA approfondie (Gemini Flash) ou réviser la démarche ci-dessous.

### 2. 📋 EXPLICATION & RÉPONSE OFFICIELLE :
${expText}`;

        healedNotes.push({
          id: `note_auto_${uid}`,
          questionUid: uid,
          questionText: q.question || q.statement || '',
          chapterTitle: chapTitle,
          options: q.options || [],
          userAnswer: isCroq ? 'Révision nécessaire' : (correctLetters.length > 0 ? `Non cochée (${correctLetters.join(', ')})` : 'Erreur'),
          userAnswerLetters: [],
          correctAnswer: correctText,
          officialExplanation: q.explanation || '',
          score: null,
          isCroq: isCroq,
          reasoningNote: noteText,
          modelUsed: 'Base Officielle (Auto-Raisonnement)',
          timestamp: Date.now() - 1000
        });
        existingUids.add(uid);
      }

      if (healedNotes.length > 0) {
        console.log(`[QueueEngine] Auto-healed ${healedNotes.length} reasoning note(s) for module ${activeMod}.`);
        const updated = [...healedNotes, ...rawNotes].slice(0, 500);
        localStorage.setItem(getReasoningKey(activeMod), JSON.stringify(updated.map(n => slimNote(n))));
        this._invalidateNoteCountCache(activeMod);
      }
    } catch (err) {
      console.warn('[QueueEngine] Auto-heal notes failed:', err);
    }
  }

  /**
   * Migrate and optimize any legacy bloated notes in localStorage to lean format
   */
  sanitizeReasoningNotesStorage(moduleId = null) {
    try {
      const targetMod = normalizeModuleId(moduleId || this.activeModuleId || getActiveModuleId());
      const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(getReasoningKey(targetMod)) : null;
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        const hasBloated = parsed.some(n => n && (n.questionText || n.options || n.clinicalCase || n.officialExplanation));
        if (hasBloated) {
          console.log(`[Storage] Optimizing ${parsed.length} reasoning notes to lean format...`);
          const slimmed = parsed.map(n => slimNote(n));
          localStorage.setItem(getReasoningKey(targetMod), JSON.stringify(slimmed));
          this._invalidateNoteCountCache(targetMod);
        }
      }
    } catch (e) {
      console.warn("Failed to sanitize reasoning notes storage:", e);
    }
  }

  saveState() {
    this._cachedMetrics = null;
    try {
      if (typeof localStorage === 'undefined') return;
      const targetMod = normalizeModuleId(this.activeModuleId || getActiveModuleId());
      const data = {
        stats: this.stats,
        queue: this.queue,
        cursor: this.cursor,
        selectedChapterIds: this.selectedChapterIds,
        selectedChaptersUpdatedAt: this.selectedChaptersUpdatedAt || 0,
        totalMistakesCount: this.totalMistakesCount,
        snoozedQuestions: this.snoozedQuestions || {},
        flaggedQuestions: this.flaggedQuestions || {},
        personalNotes: this.personalNotes || {},
        personalNotesUpdatedAt: this.personalNotesUpdatedAt || {},
        dismissedNoteUids: this.dismissedNoteUids || {},
        activeDrillMode: this.activeDrillMode || 'all',
        lastUpdated: Date.now()
      };
      localStorage.setItem(getStorageKey(targetMod), JSON.stringify(data));
    } catch (err) {
      console.warn("Failed to save state:", err);
    }
  }

  _setNoteDismissalState(questionUid, isDismissed, moduleId = null) {
    if (!questionUid) return;
    const targetMod = normalizeModuleId(moduleId || resolveModuleIdForQuestionUid(questionUid, this.activeModuleId || getActiveModuleId()));
    const activeMod = normalizeModuleId(this.activeModuleId || getActiveModuleId());

    if (targetMod === activeMod) {
      if (!this.dismissedNoteUids || typeof this.dismissedNoteUids !== 'object') {
        this.dismissedNoteUids = {};
      }
      if (isDismissed) {
        if (!this.dismissedNoteUids[questionUid]) {
          this.dismissedNoteUids[questionUid] = true;
          this.saveState();
        }
      } else if (this.dismissedNoteUids[questionUid]) {
        delete this.dismissedNoteUids[questionUid];
        this.saveState();
      }
      return;
    }

    // Also keep dismissedNoteUids synced in localStorage when editing a non-active module's notes
    if (typeof localStorage === 'undefined') return;
    try {
      const storageKey = getStorageKey(targetMod);
      const raw = localStorage.getItem(storageKey);
      const parsed = raw ? JSON.parse(raw) : {};
      if (!parsed || typeof parsed !== 'object') return;
      if (!parsed.dismissedNoteUids || typeof parsed.dismissedNoteUids !== 'object') {
        parsed.dismissedNoteUids = {};
      }
      if (isDismissed) {
        parsed.dismissedNoteUids[questionUid] = true;
      } else {
        delete parsed.dismissedNoteUids[questionUid];
      }
      localStorage.setItem(storageKey, JSON.stringify(parsed));
    } catch {}
  }

  // ============================================================================
  // BOOKMARKING / FLAGGING & PERSONAL NOTES
  // ============================================================================
  toggleFlagQuestion(uid) {
    if (!uid) return false;
    if (!this.flaggedQuestions) this.flaggedQuestions = {};
    let isNowFlagged = false;
    if (this.flaggedQuestions[uid]) {
      delete this.flaggedQuestions[uid];
      isNowFlagged = false;
    } else {
      this.flaggedQuestions[uid] = Date.now();
      isNowFlagged = true;
    }
    this.saveState();
    return isNowFlagged;
  }

  isQuestionFlagged(uid) {
    return Boolean(uid && this.flaggedQuestions && this.flaggedQuestions[uid]);
  }

  getFlaggedCount() {
    if (!this.flaggedQuestions) return 0;
    return Object.keys(this.flaggedQuestions).length;
  }

  getPersonalNote(uid) {
    if (!uid || !this.personalNotes) return '';
    return typeof this.personalNotes[uid] === 'string' ? this.personalNotes[uid] : '';
  }

  setPersonalNote(uid, text) {
    if (!uid) return '';
    if (!this.personalNotes) this.personalNotes = {};
    if (!this.personalNotesUpdatedAt) this.personalNotesUpdatedAt = {};
    const clean = String(text || '').trim();
    const now = Date.now();
    if (clean) {
      this.personalNotes[uid] = clean;
    } else {
      delete this.personalNotes[uid];
    }
    this.personalNotesUpdatedAt[uid] = now;
    this.saveState();
    return clean;
  }

  /**
   * Compute available unmastered/unsnoozed question counts for every targeted drill mode
   */
  getDrillModeCounts(chapterIds = null) {
    const scopeChapters = Array.isArray(chapterIds) ? chapterIds : (this.selectedChapterIds || []);
    let pool = this.allQuestions || [];
    if (scopeChapters.length > 0) {
      const chSet = new Set(scopeChapters);
      pool = pool.filter(q => chSet.has(q.chapterId));
    }

    const todayStr = this.getTodayDateStr();
    const counts = {
      all: 0,
      mistakes: 0,
      flagged: 0,
      clinical: 0,
      croq: 0,
      unseen: 0
    };

    for (let i = 0; i < pool.length; i++) {
      const q = pool[i];
      if (!q || !q.uid) continue;
      const st = this.stats[q.uid] || { target: 3, current: 0, mistakes: 0, done: false };
      if (st.done || this.isQuestionSnoozed(q.uid, todayStr)) continue;

      counts.all++;
      if ((st.mistakes || 0) > 0) counts.mistakes++;
      if (this.isQuestionFlagged(q.uid)) counts.flagged++;
      if (q.clinical_case && String(q.clinical_case).trim().length > 0) counts.clinical++;
      if (q.is_croq) counts.croq++;
      if ((st.current || 0) === 0 && (st.mistakes || 0) === 0) counts.unseen++;
    }

    return counts;
  }

  /**
   * Initialize or reset a session with selected chapters, targeted drill mode, or custom UIDs.
   * @param {string[]|null} chapterIds Array of chapterIds ([] = all), or null to keep current selection
   * @param {object} options { preserveTimestamp?: boolean, mode?: string|null, customUids?: string[]|null, shuffle?: boolean }
   */
  initSession(chapterIds = null, options = {}) {
    const opts = (options && typeof options === 'object') ? options : {};

    if (Array.isArray(chapterIds)) {
      this.selectedChapterIds = [...chapterIds];
      if (!opts.preserveTimestamp) {
        this.selectedChaptersUpdatedAt = Date.now();
      }
    } else if (!Array.isArray(this.selectedChapterIds)) {
      this.selectedChapterIds = [];
    }

    // Ensure all questions across the entire bank have a stats entry if not already present
    for (let i = 0; i < this.allQuestions.length; i++) {
      const q = this.allQuestions[i];
      if (q && q.uid && !this.stats[q.uid]) {
        this.stats[q.uid] = {
          target: 3,
          current: 0,
          mistakes: 0,
          done: false
        };
      }
    }

    const todayStr = this.getTodayDateStr();
    this.cleanExpiredSnoozes(todayStr);

    let candidateUids = [];

    if (Array.isArray(opts.customUids)) {
      this.activeDrillMode = opts.mode || 'custom';
      const seen = new Set();
      for (const uid of opts.customUids) {
        if (!uid || seen.has(uid)) continue;
        if (!this.questionsMap || !this.questionsMap.has(uid)) continue;
        seen.add(uid);
        const st = this.getQuestionStats(uid);
        if (!st.done && !this.isQuestionSnoozed(uid, todayStr)) {
          candidateUids.push(uid);
        }
      }
      this.queue = opts.shuffle === false ? candidateUids : this.shuffleArray(candidateUids);
      this.cursor = 0;
      this.saveState();
      return { queueLength: this.queue.length, mode: this.activeDrillMode };
    }

    const effectiveMode = opts.mode || 'all';
    this.activeDrillMode = effectiveMode;

    let filtered = this.allQuestions;
    if (this.selectedChapterIds && this.selectedChapterIds.length > 0) {
      const set = new Set(this.selectedChapterIds);
      filtered = this.allQuestions.filter(q => set.has(q.chapterId));
    }

    candidateUids = filtered
      .filter(q => {
        if (!q || !q.uid) return false;
        const st = this.stats[q.uid] || { target: 3, current: 0, mistakes: 0, done: false };
        if (st.done || this.isQuestionSnoozed(q.uid, todayStr)) return false;

        if (effectiveMode === 'mistakes') return (st.mistakes || 0) > 0;
        if (effectiveMode === 'flagged') return this.isQuestionFlagged(q.uid);
        if (effectiveMode === 'clinical') return Boolean(q.clinical_case && String(q.clinical_case).trim().length > 0);
        if (effectiveMode === 'croq') return Boolean(q.is_croq);
        if (effectiveMode === 'unseen') return (st.current || 0) === 0 && (st.mistakes || 0) === 0;
        return true;
      })
      .map(q => q.uid);

    this.queue = opts.shuffle === false ? candidateUids : this.shuffleArray(candidateUids);
    this.cursor = 0;
    this.saveState();
    return { queueLength: this.queue.length, mode: this.activeDrillMode };
  }

  shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  /**
   * Remove all occurrences of uid from queue while preserving cursor alignment
   */
  _removeUidFromQueue(uid) {
    let idx;
    let removed = false;
    while ((idx = this.queue.indexOf(uid)) !== -1) {
      this.queue.splice(idx, 1);
      removed = true;
      if (idx < this.cursor && this.cursor > 0) {
        this.cursor--;
      }
    }
    if (this.cursor >= this.queue.length && this.queue.length > 0) {
      this.cursor = 0;
    } else if (this.queue.length === 0) {
      this.cursor = 0;
    }
    return removed;
  }

  getCurrentQuestion() {
    if (this.queue.length === 0) return null;

    const todayStr = this.getTodayDateStr();
    const maxIter = this.queue.length;
    let mutated = false;

    for (let iterations = 0; iterations < maxIter && this.queue.length > 0; iterations++) {
      if (this.cursor >= this.queue.length || this.cursor < 0) {
        this.cursor = 0;
      }
      const uid = this.queue[this.cursor];
      const isSnoozed = this.isQuestionSnoozed(uid, todayStr);
      const isDone = Boolean(this.stats[uid] && this.stats[uid].done);
      const question = (this.questionsMap ? this.questionsMap.get(uid) : this.allQuestions.find(q => q.uid === uid)) || null;

      if (isSnoozed || isDone || !question) {
        this.queue.splice(this.cursor, 1);
        mutated = true;
      } else {
        if (mutated) {
          this.saveState();
        }
        return question;
      }
    }

    if (mutated) {
      this.cursor = 0;
      this.saveState();
    }
    return null;
  }

  getTodayDateStr() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  isQuestionSnoozed(uid, dateStr = this.getTodayDateStr()) {
    if (!this.snoozedQuestions || !this.snoozedQuestions[uid]) return false;
    return this.snoozedQuestions[uid] === dateStr;
  }

  cleanExpiredSnoozes(currentDateStr = this.getTodayDateStr()) {
    if (!this.snoozedQuestions || typeof this.snoozedQuestions !== 'object') {
      this.snoozedQuestions = {};
      return;
    }
    let changed = false;
    for (const [uid, dateStr] of Object.entries(this.snoozedQuestions)) {
      if (dateStr !== currentDateStr) {
        delete this.snoozedQuestions[uid];
        changed = true;
      }
    }
    if (changed) {
      this.saveState();
    }
  }

  snoozeQuestionForToday(uid) {
    if (!uid) return null;
    const today = this.getTodayDateStr();
    if (!this.snoozedQuestions) this.snoozedQuestions = {};
    this.snoozedQuestions[uid] = today;

    this._removeUidFromQueue(uid);

    this.saveState();
    return {
      uid,
      snoozedDate: today,
      remainingInQueue: this.queue.length,
      totalSnoozedToday: this.getSnoozedCountToday(today)
    };
  }

  unsnoozeQuestion(uid) {
    if (!uid || !this.snoozedQuestions) return false;
    if (this.snoozedQuestions[uid]) {
      delete this.snoozedQuestions[uid];
      const st = this.getQuestionStats(uid);
      if (!st.done && !this.queue.includes(uid)) {
        this.queue.splice(this.cursor, 0, uid);
      }
      this.saveState();
      return true;
    }
    return false;
  }

  unsnoozeAllForToday() {
    const today = this.getTodayDateStr();
    let count = 0;
    if (this.snoozedQuestions) {
      for (const [uid, dateStr] of Object.entries(this.snoozedQuestions)) {
        if (dateStr === today) {
          delete this.snoozedQuestions[uid];
          const st = this.getQuestionStats(uid);
          if (!st.done && !this.queue.includes(uid)) {
            this.queue.push(uid);
          }
          count++;
        }
      }
    }
    if (count > 0) {
      this.queue = this.shuffleArray(this.queue);
      this.cursor = 0;
      this.saveState();
    }
    return count;
  }

  getSnoozedCountToday(today = this.getTodayDateStr()) {
    if (!this.snoozedQuestions) return 0;
    return Object.values(this.snoozedQuestions).filter(d => d === today).length;
  }

  getQuestionStats(uid) {
    if (!this.stats[uid]) {
      this.stats[uid] = { target: 3, current: 0, mistakes: 0, done: false };
    }
    if (this.stats[uid].target > 10) {
      this.stats[uid].target = 10;
    }
    return this.stats[uid];
  }

  /**
   * Process a correct response
   */
  handleSuccess(uid) {
    const st = this.getQuestionStats(uid);
    const now = Date.now();
    const DAY_MS = 24 * 60 * 60 * 1000;
    const INTERVAL_SCHEDULE = [1, 3, 7, 14, 30, 60];
    st.current += 1;
    st.lastReviewedAt = now;
    const intervalIdx = Math.min(INTERVAL_SCHEDULE.length - 1, Math.max(0, st.current - 1));
    st.intervalDays = INTERVAL_SCHEDULE[intervalIdx];
    st.nextReviewAt = now + st.intervalDays * DAY_MS;

    let permanentlyRemoved = false;
    let isPenultimate = false;
    let pushDistance = 0;

    // Safely locate and remove uid (never blindly splicing this.cursor)
    this._removeUidFromQueue(uid);

    if (st.current >= st.target) {
      st.done = true;
      permanentlyRemoved = true;
    } else {
      const remainingNeeded = st.target - st.current;
      let insertIndex;

      if (remainingNeeded === 1) {
        isPenultimate = true;
        const remainingCount = this.queue.length - this.cursor;
        if (remainingCount <= 2) {
          insertIndex = this.queue.length;
        } else {
          const halfOffset = Math.floor(remainingCount * 0.5);
          const randomOffset = halfOffset + Math.floor(Math.random() * (remainingCount - halfOffset + 1));
          insertIndex = Math.min(this.queue.length, this.cursor + randomOffset);
        }
        pushDistance = insertIndex - this.cursor;
      } else {
        pushDistance = Math.floor(Math.random() * 51) + 50; // 50 à 100 questions
        insertIndex = Math.min(this.queue.length, this.cursor + pushDistance);
      }

      this.queue.splice(insertIndex, 0, uid);
    }

    if (this.cursor >= this.queue.length && this.queue.length > 0) {
      this.cursor = 0;
    }

    this.saveState();

    return {
      permanentlyRemoved,
      isPenultimate,
      newCurrent: st.current,
      target: st.target,
      pushDistance,
      remainingInQueue: this.queue.length
    };
  }

  /**
   * Process an incorrect response
   */
  handleFailure(uid) {
    const st = this.getQuestionStats(uid);
    const targetWasAtMax = st.target >= 10;
    const previousCurrent = st.current;
    let decremented = false;

    st.mistakes += 1;
    st.done = false;
    st.lastReviewedAt = Date.now();
    st.intervalDays = 0;
    st.nextReviewAt = st.lastReviewedAt;
    this.totalMistakesCount += 1;
    if (this.dismissedNoteUids && this.dismissedNoteUids[uid]) {
      delete this.dismissedNoteUids[uid];
    }

    if (targetWasAtMax) {
      if (st.current > 0) {
        st.current -= 1;
        decremented = true;
      }
    } else {
      st.target = Math.min(10, 3 + st.mistakes);
    }

    // Safely remove uid from wherever it sits in queue and re-insert in 5 to 7 cards
    this._removeUidFromQueue(uid);
    const pushDistance = Math.floor(Math.random() * 3) + 5; // 5 to 7
    const insertIndex = Math.min(this.queue.length, this.cursor + pushDistance);
    this.queue.splice(insertIndex, 0, uid);

    if (this.cursor >= this.queue.length && this.queue.length > 0) {
      this.cursor = 0;
    }

    this.saveState();

    return {
      newTarget: st.target,
      current: st.current,
      previousCurrent,
      decremented,
      mistakes: st.mistakes,
      pushDistance,
      remainingInQueue: this.queue.length
    };
  }

  /**
   * Retourne les UIDs dont l'échéance de révision temporelle (nextReviewAt) est arrivée.
   */
  getDueReviewUids(nowMs = Date.now()) {
    const due = [];
    const stats = this.stats || {};
    for (const [uid, st] of Object.entries(stats)) {
      if (!st || !st.nextReviewAt) continue;
      if (st.nextReviewAt <= nowMs && !this.isQuestionSnoozed(uid)) {
        due.push(uid);
      }
    }
    return due;
  }

  getDueForReviewCount(nowMs = Date.now()) {
    return this.getDueReviewUids(nowMs).length;
  }

  /**
   * Process full clinical case validation when 100% of questions are answered correctly
   */
  handleClinicalCaseSuccess(uids = []) {
    if (!Array.isArray(uids) || uids.length === 0) return { success: true, count: 0, activeCreditedCount: 0, alreadyMasteredCount: 0, newlyMasteredCount: 0 };
    const results = [];
    let newlyMasteredCount = 0;
    let alreadyMasteredCount = 0;
    let activeCreditedCount = 0;

    uids.forEach(uid => this._removeUidFromQueue(uid));

    uids.forEach(uid => {
      const st = this.getQuestionStats(uid);
      const wasAlreadyDone = !!st.done;

      if (wasAlreadyDone) {
        alreadyMasteredCount++;
        results.push({
          uid,
          wasAlreadyDone: true,
          newCurrent: st.current,
          target: st.target,
          permanentlyRemoved: false,
          pushDistance: 0
        });
        return;
      }

      activeCreditedCount++;
      st.current += 1;
      let permanentlyRemoved = false;
      let pushDistance = 0;

      if (st.current >= st.target) {
        st.done = true;
        permanentlyRemoved = true;
        newlyMasteredCount++;
      } else {
        const remainingNeeded = st.target - st.current;
        let insertIndex;

        if (remainingNeeded === 1) {
          const remainingCount = this.queue.length - this.cursor;
          if (remainingCount <= 2) {
            insertIndex = this.queue.length;
          } else {
            const halfOffset = Math.floor(remainingCount * 0.5);
            const randomOffset = halfOffset + Math.floor(Math.random() * (remainingCount - halfOffset + 1));
            insertIndex = Math.min(this.queue.length, this.cursor + randomOffset);
          }
          pushDistance = insertIndex - this.cursor;
        } else {
          pushDistance = Math.floor(Math.random() * 51) + 50;
          insertIndex = Math.min(this.queue.length, this.cursor + pushDistance);
        }
        this.queue.splice(insertIndex, 0, uid);
      }

      results.push({
        uid,
        wasAlreadyDone: false,
        newCurrent: st.current,
        target: st.target,
        permanentlyRemoved,
        pushDistance
      });
    });

    if (this.cursor >= this.queue.length && this.queue.length > 0) {
      this.cursor = 0;
    }

    this.saveState();
    return {
      success: true,
      totalCount: uids.length,
      activeCreditedCount,
      alreadyMasteredCount,
      newlyMasteredCount,
      masteredCount: newlyMasteredCount,
      results,
      remainingInQueue: this.queue.length
    };
  }

  /**
   * Process full clinical case validation when at least 1 question is incorrect
   */
  handleClinicalCaseFailure(allCaseUids = [], failedUids = []) {
    if (!Array.isArray(allCaseUids) || allCaseUids.length === 0) return { success: false, failedCount: 0 };

    failedUids.forEach(uid => {
      const st = this.getQuestionStats(uid);
      const targetWasAtMax = st.target >= 10;
      st.mistakes += 1;
      st.done = false;
      this.totalMistakesCount += 1;
      if (this.dismissedNoteUids && this.dismissedNoteUids[uid]) {
        delete this.dismissedNoteUids[uid];
      }

      if (targetWasAtMax) {
        if (st.current > 0) st.current -= 1;
      } else {
        st.target = Math.min(10, 3 + st.mistakes);
      }
    });

    allCaseUids.forEach(uid => this._removeUidFromQueue(uid));

    // Only re-insert non-mastered sub-questions contiguously in 5 to 7 cards
    const uidsToReinsert = allCaseUids.filter(uid => {
      const st = this.stats[uid];
      return !(st && st.done);
    });

    const pushDistance = Math.floor(Math.random() * 3) + 5; // 5 to 7
    const insertIndex = Math.min(this.queue.length, this.cursor + pushDistance);

    if (uidsToReinsert.length > 0) {
      this.queue.splice(insertIndex, 0, ...uidsToReinsert);
    }

    if (this.cursor >= this.queue.length && this.queue.length > 0) {
      this.cursor = 0;
    }

    this.saveState();

    return {
      success: false,
      totalCount: allCaseUids.length,
      failedCount: failedUids.length,
      pushDistance,
      remainingInQueue: this.queue.length
    };
  }

  /**
   * Compute live dashboard metrics across the full active module bank
   */
  getDashboardMetrics() {
    if (this._cachedMetrics) {
      return this._cachedMetrics;
    }
    const totalPoolCount = this.allQuestions.length;
    let remainingDistinctQuestions = 0;
    let totalIterationsRequired = 0;
    let masteredCount = 0;
    let totalMistakes = 0;

    for (let i = 0; i < totalPoolCount; i++) {
      const q = this.allQuestions[i];
      const st = this.stats[q.uid] || { target: 3, current: 0, mistakes: 0, done: false };
      if (typeof st.mistakes === 'number' && st.mistakes > 0) {
        totalMistakes += st.mistakes;
      }
      if (st.done) {
        masteredCount++;
      } else {
        remainingDistinctQuestions++;
        const needed = Math.max(0, st.target - st.current);
        totalIterationsRequired += needed;
      }
    }

    const progressPct = totalPoolCount > 0
      ? Math.round((masteredCount / totalPoolCount) * 100)
      : 0;

    this._cachedMetrics = {
      totalPoolCount,
      remainingDistinctQuestions,
      totalIterationsRequired,
      masteredCount,
      progressPct,
      queueLength: this.queue.length,
      totalMistakes,
      selectedChaptersCount: this.selectedChapterIds ? this.selectedChapterIds.length : 0,
      flaggedCount: this.getFlaggedCount(),
      activeDrillMode: this.activeDrillMode || 'all'
    };
    return this._cachedMetrics;
  }

  /**
   * Save a reasoning note to the dedicated notebook in lean format (scoped to note's module)
   */
  saveReasoningNote(noteData) {
    try {
      const targetMod = resolveModuleIdForQuestionUid(noteData?.questionUid, getActiveModuleId());
      const existing = this.getRawReasoningNotes(targetMod);
      const slimmed = slimNote(noteData);
      const updated = [slimmed, ...existing.filter(n => n.questionUid !== noteData.questionUid || n.id !== noteData.id)];
      localStorage.setItem(getReasoningKey(targetMod), JSON.stringify(updated.slice(0, 500)));
      this._invalidateNoteCountCache(targetMod);
      if (noteData?.questionUid) {
        this._setNoteDismissalState(noteData.questionUid, false, targetMod);
      }
    } catch (err) {
      console.warn("Failed to save reasoning note:", err);
    }
  }

  getRawReasoningNotes(moduleId = null) {
    try {
      const targetMod = normalizeModuleId(moduleId || getActiveModuleId());
      const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(getReasoningKey(targetMod)) : null;
      if (!raw) {
        if (this._moduleNoteCountCache) this._moduleNoteCountCache.set(targetMod, 0);
        return [];
      }
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      const filtered = parsed.filter(n => n && typeof n === 'object' && (!n.questionUid || doesQuestionBelongToModule(n.questionUid, targetMod)));
      if (this._moduleNoteCountCache) this._moduleNoteCountCache.set(targetMod, filtered.length);
      return filtered;
    } catch {
      return [];
    }
  }

  /**
   * Cached O(1) note count per module for fast Notebook nav pill rendering
   */
  getModuleNoteCount(moduleId = null) {
    const targetMod = normalizeModuleId(moduleId || getActiveModuleId());
    if (this._moduleNoteCountCache && this._moduleNoteCountCache.has(targetMod)) {
      return this._moduleNoteCountCache.get(targetMod);
    }
    return this.getRawReasoningNotes(targetMod).length;
  }

  getReasoningNotes(moduleId = null) {
    try {
      const targetMod = normalizeModuleId(moduleId || getActiveModuleId());
      const activeMod = normalizeModuleId(getActiveModuleId());
      if (targetMod === activeMod) {
        this.autoHealNotesFromMistakes();
      }
      const rawNotes = this.getRawReasoningNotes(targetMod);
      const qListOrMap = targetMod === activeMod
        ? (this.questionsMap || getQuestionsMap(this.allQuestions))
        : null;
      return rawNotes.map(n => hydrateNote(n, qListOrMap));
    } catch {
      return [];
    }
  }

  _computeScopedMistakesCount(statsObj = this.stats, moduleId = null) {
    if (!statsObj || typeof statsObj !== 'object') return 0;
    const targetMod = normalizeModuleId(moduleId || this.activeModuleId || getActiveModuleId());
    let sum = 0;
    for (const [uid, st] of Object.entries(statsObj)) {
      if (doesQuestionBelongToModule(uid, targetMod) && st && typeof st.mistakes === 'number' && st.mistakes > 0) {
        sum += st.mistakes;
      }
    }
    return sum;
  }

  getModuleMistakesCount(moduleId = null) {
    try {
      const targetMod = normalizeModuleId(moduleId || getActiveModuleId());
      const activeMod = normalizeModuleId(getActiveModuleId());
      let statsObj = null;
      if (targetMod === activeMod) {
        statsObj = this.stats || {};
      } else if (typeof localStorage !== 'undefined') {
        const raw = localStorage.getItem(getStorageKey(targetMod));
        if (raw) {
          const parsed = JSON.parse(raw);
          statsObj = (parsed && parsed.stats) || {};
        }
      }
      if (!statsObj) return 0;
      return this._computeScopedMistakesCount(statsObj, targetMod);
    } catch {
      return 0;
    }
  }

  deleteReasoningNote(id, moduleId = null) {
    try {
      const targetMod = normalizeModuleId(moduleId || getActiveModuleId());
      const existing = this.getRawReasoningNotes(targetMod);
      const removedNotes = existing.filter(n => n.id === id);
      const notes = existing.filter(n => n.id !== id);
      localStorage.setItem(getReasoningKey(targetMod), JSON.stringify(notes));
      this._invalidateNoteCountCache(targetMod);
      for (const removed of removedNotes) {
        const uid = removed?.questionUid;
        if (uid && !notes.some(n => n.questionUid === uid)) {
          this._setNoteDismissalState(uid, true, targetMod);
        }
      }
    } catch {}
  }

  deleteReasoningNotesByQuestionUid(questionUid) {
    if (!questionUid) return;
    try {
      const targetMod = resolveModuleIdForQuestionUid(questionUid, getActiveModuleId());
      const notes = this.getRawReasoningNotes(targetMod).filter(n => n.questionUid !== questionUid);
      localStorage.setItem(getReasoningKey(targetMod), JSON.stringify(notes));
      this._invalidateNoteCountCache(targetMod);
      this._setNoteDismissalState(questionUid, true, targetMod);
    } catch {}
  }

  /**
   * Reset session progress for active module (clears stats, queue, snoozes, dismissed notes, drill mode)
   */
  resetSessionProgress() {
    this.stats = {};
    this.queue = [];
    this.cursor = 0;
    this.totalMistakesCount = 0;
    this.snoozedQuestions = {};
    this.dismissedNoteUids = {};
    this.activeDrillMode = 'all';
    this.initSession(this.selectedChapterIds, { preserveTimestamp: true });
  }

  /**
   * Daily QCM counter for current day (strictly aligned with local calendar date)
   */
  getTodayTracker(moduleId = null) {
    const targetMod = normalizeModuleId(moduleId || this.activeModuleId || getActiveModuleId());
    const todayStr = this.getTodayDateStr();
    try {
      const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(getTodayTrackerKey(targetMod)) : null;
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.dateStr === todayStr) {
          return parsed;
        }
      }
    } catch {}
    const fresh = { dateStr: todayStr, count: 0 };
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(getTodayTrackerKey(targetMod), JSON.stringify(fresh));
      }
    } catch {}
    return fresh;
  }

  incrementTodayCount(amount = 1) {
    const targetMod = normalizeModuleId(this.activeModuleId || getActiveModuleId());
    const tracker = this.getTodayTracker(targetMod);
    tracker.count = (tracker.count || 0) + (amount > 0 ? amount : 1);
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(getTodayTrackerKey(targetMod), JSON.stringify(tracker));
      }
    } catch {}
    return tracker.count;
  }

  /**
   * Switch active module dataset while preserving target module's saved queue, spacing, cursor & timestamps
   */
  switchModule(newQuestions, newChapters, newModuleId = null) {
    this.saveState();
    this.activeModuleId = normalizeModuleId(newModuleId || getActiveModuleId());
    this.allQuestions = newQuestions || [];
    this.chapters = newChapters || [];
    this.questionsMap = getQuestionsMap(this.allQuestions);
    this._cachedMetrics = null;

    this.loadState(this.activeModuleId);

    // Ensure every question in the new dataset has a stats slot without disturbing saved queue order
    for (let i = 0; i < this.allQuestions.length; i++) {
      const q = this.allQuestions[i];
      if (q && q.uid && !this.stats[q.uid]) {
        this.stats[q.uid] = { target: 3, current: 0, mistakes: 0, done: false };
      }
    }

    // Only build a fresh queue if the saved queue is empty (never clobber an active saved queue!)
    if (this.queue.length === 0 && this.allQuestions.length > 0) {
      this.initSession(this.selectedChapterIds, { preserveTimestamp: true });
    } else {
      this.saveState();
    }
  }

  /**
   * Return raw state object with lean notes representation
   */
  getStateObject() {
    const targetMod = normalizeModuleId(this.activeModuleId || getActiveModuleId());
    return {
      version: 2,
      exportedAt: new Date().toISOString(),
      stats: this.stats,
      queue: this.queue,
      cursor: this.cursor,
      selectedChapterIds: this.selectedChapterIds,
      selectedChaptersUpdatedAt: this.selectedChaptersUpdatedAt || 0,
      totalMistakesCount: this.totalMistakesCount,
      snoozedQuestions: this.snoozedQuestions || {},
      flaggedQuestions: this.flaggedQuestions || {},
      personalNotes: this.personalNotes || {},
      personalNotesUpdatedAt: this.personalNotesUpdatedAt || {},
      dismissedNoteUids: this.dismissedNoteUids || {},
      activeDrillMode: this.activeDrillMode || 'all',
      reasoningNotes: this.getRawReasoningNotes(targetMod).map(n => slimNote(n)),
      todayTracker: this.getTodayTracker(targetMod)
    };
  }

  exportState() {
    return JSON.stringify(this.getStateObject(), null, 2);
  }

  /**
   * Export full v3 multi-module backup (all modules' drill state, reasoning notes, study history,
   * first-pass records, lesson sessions, today tracker, plus global exam dates & UI settings).
   */
  exportFullBackup() {
    this.saveState();
    const modIds = typeof getBackupModuleIds === 'function'
      ? getBackupModuleIds()
      : ['pediatrie', 'psychiatrie', 'gynecologie_5'];

    const readJsonKey = (key, fallback) => {
      try {
        if (typeof localStorage === 'undefined') return fallback;
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch {
        return fallback;
      }
    };

    const modules = {};
    for (const modId of modIds) {
      const drillState = readJsonKey(resolveStorageKey('drill_state', modId), null);
      const reasoningNotes = readJsonKey(resolveStorageKey('reasoning_notes', modId), []);
      const studyHistory = readJsonKey(resolveStorageKey('study_history', modId), {});
      const firstPassRecords = readJsonKey(resolveStorageKey('first_pass_records', modId), {});
      const todayTracker = readJsonKey(resolveStorageKey('today_tracker', modId), null);
      const lessonSessions = readJsonKey(resolveStorageKey('lesson_sessions', modId), []);

      modules[modId] = {
        drillState,
        reasoningNotes: Array.isArray(reasoningNotes) ? reasoningNotes.map(n => slimNote(n)) : [],
        studyHistory: (studyHistory && typeof studyHistory === 'object') ? studyHistory : {},
        firstPassRecords: (firstPassRecords && typeof firstPassRecords === 'object') ? firstPassRecords : {},
        todayTracker,
        lessonSessions: Array.isArray(lessonSessions) ? lessonSessions : []
      };
    }

    let settings = {
      clinicalCaseMode: 'sequential',
      highlightTranslateEnabled: true,
      highlightTranslateLang: 'ar',
      quickGesturesEnabled: true,
      theme: 'dark',
      fontSize: 'md',
      customDailyGoal: null
    };
    if (typeof localStorage !== 'undefined') {
      try {
        const rawCustomGoal = Number(localStorage.getItem('pedia_custom_daily_goal') || 0);
        settings = {
          clinicalCaseMode: localStorage.getItem('pedia_clinical_case_mode') || 'sequential',
          highlightTranslateEnabled: localStorage.getItem('pedia_translate_enabled') !== 'false',
          highlightTranslateLang: localStorage.getItem('pedia_translate_lang') || 'ar',
          quickGesturesEnabled: localStorage.getItem('pedia_quick_gestures_enabled') !== 'false',
          theme: localStorage.getItem('pedia_theme') || 'dark',
          fontSize: localStorage.getItem('pedia_font_size') || 'md',
          customDailyGoal: (Number.isFinite(rawCustomGoal) && rawCustomGoal > 0) ? Math.round(rawCustomGoal) : null
        };
      } catch {}
    }

    return {
      version: 3,
      app: 'PediaDrill',
      exportedAt: new Date().toISOString(),
      activeModuleId: getActiveModuleId(),
      modules,
      global: {
        examDates: typeof getAllExamDates === 'function' ? getAllExamDates() : {},
        examDatesUpdatedAt: typeof getExamDatesUpdatedAt === 'function' ? getExamDatesUpdatedAt() : Date.now(),
        settings
      }
    };
  }

  /**
   * Import either a v3 full multi-module backup or a legacy v1/v2 single-module backup.
   * Returns { success, version, modulesRestored, notesRestored, error? }
   */
  importFullBackup(dataOrJson) {
    try {
      const parsed = typeof dataOrJson === 'string' ? JSON.parse(dataOrJson) : dataOrJson;
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        return { success: false, version: 0, modulesRestored: 0, notesRestored: 0, error: 'Objet JSON invalide.' };
      }

      // 1. Modern v3 multi-module backup
      if (parsed.version === 3 && parsed.modules && typeof parsed.modules === 'object') {
        let modulesRestored = 0;
        let notesRestored = 0;
        const activeMod = normalizeModuleId(getActiveModuleId());

        for (const [rawModId, modBundle] of Object.entries(parsed.modules)) {
          if (!modBundle || typeof modBundle !== 'object') continue;
          if (!/^[a-z0-9_]+$/i.test(rawModId)) continue;
          const modId = normalizeModuleId(rawModId);

          if (typeof localStorage !== 'undefined') {
            if (modBundle.drillState && typeof modBundle.drillState === 'object') {
              const existingRaw = localStorage.getItem(resolveStorageKey('drill_state', modId));
              const existingState = existingRaw ? JSON.parse(existingRaw) : {};
              const mergedStats = { ...(existingState.stats || {}) };
              for (const [uid, st] of Object.entries(modBundle.drillState.stats || {})) {
                if (!st || typeof st !== 'object' || !doesQuestionBelongToModule(uid, modId)) continue;
                const cur = mergedStats[uid];
                if (!cur) {
                  mergedStats[uid] = { ...st, target: Math.min(10, st.target || 3) };
                } else {
                  mergedStats[uid] = {
                    current: Math.max(cur.current || 0, st.current || 0),
                    target: Math.min(10, Math.max(cur.target || 3, st.target || 3)),
                    mistakes: Math.max(cur.mistakes || 0, st.mistakes || 0),
                    done: !!(cur.done || st.done)
                  };
                }
              }

              const nextDrillState = {
                ...existingState,
                ...modBundle.drillState,
                stats: mergedStats,
                queue: Array.isArray(modBundle.drillState.queue)
                  ? modBundle.drillState.queue.filter(uid => doesQuestionBelongToModule(uid, modId))
                  : (existingState.queue || []),
                flaggedQuestions: {
                  ...(existingState.flaggedQuestions || {}),
                  ...(modBundle.drillState.flaggedQuestions || {})
                },
                personalNotes: {
                  ...(existingState.personalNotes || {}),
                  ...(modBundle.drillState.personalNotes || {})
                },
                personalNotesUpdatedAt: {
                  ...(existingState.personalNotesUpdatedAt || {}),
                  ...(modBundle.drillState.personalNotesUpdatedAt || {})
                },
                dismissedNoteUids: {
                  ...(existingState.dismissedNoteUids || {}),
                  ...(modBundle.drillState.dismissedNoteUids || {})
                }
              };
              localStorage.setItem(resolveStorageKey('drill_state', modId), JSON.stringify(nextDrillState));
            }

            if (Array.isArray(modBundle.reasoningNotes)) {
              const existingNotes = this.getRawReasoningNotes(modId);
              const notesMap = new Map();
              for (const n of [...existingNotes, ...modBundle.reasoningNotes]) {
                if (!n || typeof n !== 'object') continue;
                const slim = slimNote(n);
                if (slim.questionUid && !doesQuestionBelongToModule(slim.questionUid, modId)) continue;
                const key = slim.id || `${slim.questionUid}_${slim.timestamp}`;
                notesMap.set(key, slim);
              }
              const mergedNotes = Array.from(notesMap.values())
                .sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0))
                .slice(0, 500);
              localStorage.setItem(resolveStorageKey('reasoning_notes', modId), JSON.stringify(mergedNotes));
              notesRestored += modBundle.reasoningNotes.length;
              this._invalidateNoteCountCache(modId);
            }

            if (modBundle.studyHistory && typeof modBundle.studyHistory === 'object') {
              const histKey = resolveStorageKey('study_history', modId);
              const curHist = (() => { try { return JSON.parse(localStorage.getItem(histKey) || '{}'); } catch { return {}; } })();
              const combinedHist = { ...curHist, ...modBundle.studyHistory };
              localStorage.setItem(histKey, JSON.stringify(combinedHist));
            }

            if (modBundle.firstPassRecords && typeof modBundle.firstPassRecords === 'object') {
              const fpKey = resolveStorageKey('first_pass_records', modId);
              const curFp = (() => { try { return JSON.parse(localStorage.getItem(fpKey) || '{}'); } catch { return {}; } })();
              const combinedFp = { ...curFp, ...modBundle.firstPassRecords };
              localStorage.setItem(fpKey, JSON.stringify(combinedFp));
            }

            if (modBundle.todayTracker && typeof modBundle.todayTracker === 'object') {
              const todayKey = resolveStorageKey('today_tracker', modId);
              const curToday = this.getTodayTracker(modId);
              if (modBundle.todayTracker.dateStr === curToday.dateStr) {
                curToday.count = Math.max(curToday.count || 0, Number(modBundle.todayTracker.count) || 0);
                localStorage.setItem(todayKey, JSON.stringify(curToday));
              }
            }

            if (Array.isArray(modBundle.lessonSessions)) {
              const sessKey = resolveStorageKey('lesson_sessions', modId);
              const curSess = (() => { try { return JSON.parse(localStorage.getItem(sessKey) || '[]'); } catch { return []; } })();
              const sessMap = new Map();
              for (const s of [...(Array.isArray(curSess) ? curSess : []), ...modBundle.lessonSessions]) {
                if (s && s.id) sessMap.set(s.id, s);
              }
              const mergedSess = Array.from(sessMap.values()).sort((a, b) => (b.endTime || 0) - (a.endTime || 0));
              localStorage.setItem(sessKey, JSON.stringify(mergedSess));
            }
          }

          modulesRestored++;
        }

        // Restore global exam dates & UI settings
        if (parsed.global && typeof parsed.global === 'object') {
          if (parsed.global.examDates && typeof parsed.global.examDates === 'object' && typeof setAllExamDates === 'function') {
            setAllExamDates(parsed.global.examDates, parsed.global.examDatesUpdatedAt || Date.now(), false);
          }
          if (parsed.global.settings && typeof parsed.global.settings === 'object' && typeof localStorage !== 'undefined') {
            const s = parsed.global.settings;
            if (s.clinicalCaseMode === 'scroll' || s.clinicalCaseMode === 'sequential') {
              localStorage.setItem('pedia_clinical_case_mode', s.clinicalCaseMode);
            }
            if (typeof s.highlightTranslateEnabled === 'boolean') {
              localStorage.setItem('pedia_translate_enabled', s.highlightTranslateEnabled ? 'true' : 'false');
            }
            if (typeof s.highlightTranslateLang === 'string' && s.highlightTranslateLang) {
              localStorage.setItem('pedia_translate_lang', s.highlightTranslateLang);
            }
            if (typeof s.quickGesturesEnabled === 'boolean') {
              localStorage.setItem('pedia_quick_gestures_enabled', s.quickGesturesEnabled ? 'true' : 'false');
            }
            if (s.theme === 'light' || s.theme === 'dark') {
              localStorage.setItem('pedia_theme', s.theme);
            }
            if (s.fontSize === 'sm' || s.fontSize === 'md' || s.fontSize === 'lg') {
              localStorage.setItem('pedia_font_size', s.fontSize);
            }
            if (typeof s.customDailyGoal === 'number' && s.customDailyGoal > 0) {
              localStorage.setItem('pedia_custom_daily_goal', String(Math.round(s.customDailyGoal)));
            }
          }
        }

        this.loadState(activeMod);
        return { success: true, version: 3, modulesRestored, notesRestored };
      }

      // 2. Legacy v1/v2 single-module backup compatibility
      const hasLegacyShape = Boolean(
        (parsed.stats && typeof parsed.stats === 'object') ||
        Array.isArray(parsed.queue) ||
        Array.isArray(parsed.reasoningNotes)
      );
      if (!hasLegacyShape) {
        return { success: false, version: 0, modulesRestored: 0, notesRestored: 0, error: 'Format de sauvegarde non reconnu.' };
      }

      const ok = this.applyMergedState(parsed);
      return {
        success: ok,
        version: Number(parsed.version) || 2,
        modulesRestored: ok ? 1 : 0,
        notesRestored: Array.isArray(parsed.reasoningNotes) ? parsed.reasoningNotes.length : 0
      };
    } catch (err) {
      console.error('importFullBackup failed:', err);
      return { success: false, version: 0, modulesRestored: 0, notesRestored: 0, error: err.message || 'Fichier JSON invalide.' };
    }
  }

  /**
   * Apply merged state object safely, ensuring notes, stats, flags and personal notes are scoped to the active module
   */
  applyMergedState(merged) {
    if (!merged || typeof merged !== 'object') return false;
    try {
      const activeMod = normalizeModuleId(this.activeModuleId || getActiveModuleId());

      if (merged.stats && typeof merged.stats === 'object') {
        const scopedStats = {};
        for (const [uid, st] of Object.entries(merged.stats)) {
          if (doesQuestionBelongToModule(uid, activeMod)) {
            scopedStats[uid] = st;
          }
        }
        this.stats = scopedStats;
      }
      if (Array.isArray(merged.queue)) {
        this.queue = merged.queue.filter(uid => doesQuestionBelongToModule(uid, activeMod));
      }
      if (typeof merged.cursor === 'number') {
        this.cursor = Math.min(Math.max(0, merged.cursor), Math.max(0, this.queue.length - 1));
      }
      if (Array.isArray(merged.selectedChapterIds)) {
        const prevChapters = (this.selectedChapterIds || []).slice().sort().join(',');
        const newChapters = (merged.selectedChapterIds || []).slice().sort().join(',');
        this.selectedChapterIds = merged.selectedChapterIds;
        if (typeof merged.selectedChaptersUpdatedAt === 'number') {
          this.selectedChaptersUpdatedAt = merged.selectedChaptersUpdatedAt;
        }
        if (prevChapters !== newChapters) {
          this.initSession(this.selectedChapterIds, { preserveTimestamp: true });
        }
      }
      this.totalMistakesCount = this._computeScopedMistakesCount(this.stats, activeMod);
      if (typeof merged.activeDrillMode === 'string') this.activeDrillMode = merged.activeDrillMode;

      if (merged.snoozedQuestions && typeof merged.snoozedQuestions === 'object') {
        const combinedSnoozed = { ...(this.snoozedQuestions || {}), ...merged.snoozedQuestions };
        this.snoozedQuestions = {};
        for (const [uid, dateStr] of Object.entries(combinedSnoozed)) {
          if (doesQuestionBelongToModule(uid, activeMod)) {
            this.snoozedQuestions[uid] = dateStr;
          }
        }
        this.cleanExpiredSnoozes();
      }

      if (merged.flaggedQuestions && typeof merged.flaggedQuestions === 'object') {
        const scopedFlags = {};
        for (const [uid, ts] of Object.entries(merged.flaggedQuestions)) {
          if (ts && doesQuestionBelongToModule(uid, activeMod)) {
            scopedFlags[uid] = Number(ts) || Date.now();
          }
        }
        this.flaggedQuestions = scopedFlags;
      }

      if (merged.personalNotes && typeof merged.personalNotes === 'object') {
        const scopedNotes = {};
        for (const [uid, txt] of Object.entries(merged.personalNotes)) {
          if (typeof txt === 'string' && txt.trim() && doesQuestionBelongToModule(uid, activeMod)) {
            scopedNotes[uid] = txt;
          }
        }
        this.personalNotes = scopedNotes;
      }

      if (merged.personalNotesUpdatedAt && typeof merged.personalNotesUpdatedAt === 'object') {
        const scopedTs = {};
        for (const [uid, ts] of Object.entries(merged.personalNotesUpdatedAt)) {
          if (doesQuestionBelongToModule(uid, activeMod) && Number.isFinite(Number(ts))) {
            scopedTs[uid] = Number(ts);
          }
        }
        this.personalNotesUpdatedAt = scopedTs;
      }

      if (merged.dismissedNoteUids && typeof merged.dismissedNoteUids === 'object') {
        const scopedDismissed = {};
        for (const [uid, flag] of Object.entries(merged.dismissedNoteUids)) {
          if (flag && doesQuestionBelongToModule(uid, activeMod)) {
            scopedDismissed[uid] = true;
          }
        }
        this.dismissedNoteUids = scopedDismissed;
      }

      if (Array.isArray(merged.reasoningNotes)) {
        const activeNotes = [];
        const foreignNotesByMod = new Map();

        merged.reasoningNotes.forEach(n => {
          if (!n || typeof n !== 'object') return;
          const slim = slimNote(n);
          const targetMod = slim.questionUid
            ? resolveModuleIdForQuestionUid(slim.questionUid, activeMod)
            : activeMod;
          if (targetMod === activeMod) {
            activeNotes.push(slim);
          } else {
            if (!foreignNotesByMod.has(targetMod)) foreignNotesByMod.set(targetMod, []);
            foreignNotesByMod.get(targetMod).push(slim);
          }
        });

        localStorage.setItem(getReasoningKey(activeMod), JSON.stringify(activeNotes.slice(0, 500)));
        this._invalidateNoteCountCache(activeMod);

        for (const [otherMod, notesList] of foreignNotesByMod.entries()) {
          try {
            const existingOther = this.getRawReasoningNotes(otherMod);
            const existingKeys = new Set(existingOther.map(x => x.id || `${x.questionUid}_${x.timestamp}`));
            const mergedOther = [...existingOther];
            notesList.forEach(x => {
              const key = x.id || `${x.questionUid}_${x.timestamp}`;
              if (!existingKeys.has(key)) {
                mergedOther.push(x);
                existingKeys.add(key);
              }
            });
            localStorage.setItem(getReasoningKey(otherMod), JSON.stringify(mergedOther.slice(0, 500)));
            this._invalidateNoteCountCache(otherMod);
          } catch {}
        }
      }
      if (merged.todayTracker && typeof merged.todayTracker === 'object') {
        const currentTracker = this.getTodayTracker(activeMod);
        if (merged.todayTracker.dateStr === currentTracker.dateStr) {
          currentTracker.count = Math.max(currentTracker.count, merged.todayTracker.count || 0);
          localStorage.setItem(getTodayTrackerKey(activeMod), JSON.stringify(currentTracker));
        }
      }
      this.saveState();
      this.autoHealNotesFromMistakes();
      return true;
    } catch (err) {
      console.error("applyMergedState failed:", err);
      return false;
    }
  }

  /**
   * Import state from JSON string (supports v1/v2 and v3 backups)
   */
  importState(jsonString) {
    const res = this.importFullBackup(jsonString);
    return Boolean(res && res.success);
  }
}
