// Firebase Authentication (Google Sign-In) & Firestore Real-time Sync Service for PédiaDrill
// Provides seamless multi-device progress sync across PC, Smartphone, and Tablet.
// Supports multi-modules, global profile sync (exam dates, reading prefs, timers),
// serialized push queue with clientWriteId echo filtering, and chunked anti-quota reasoning notes.

const FIREBASE_CONFIG_STORAGE_KEY = 'pedia_firebase_config';

// Official production Firebase configuration for qcm-pediatr
const DEFAULT_FIREBASE_CONFIG = {
  apiKey: "AIzaSyAyTJf9A0mMtcnPM1cGfVzFoLZu2rA0qpA",
  authDomain: "qcm-pediatr.firebaseapp.com",
  projectId: "qcm-pediatr",
  storageBucket: "qcm-pediatr.firebasestorage.app",
  messagingSenderId: "1028938391462",
  appId: "1:1028938391462:web:c37c4f146fe3e72b633967"
};

import { slimNote } from './queueEngine.js';
import { studyTracker } from './studyTracker.js';
import { lessonTracker } from './lessonTracker.js';
import {
  getActiveModuleId,
  normalizeModuleId,
  getAllExamDates,
  setAllExamDates,
  getExamDatesUpdatedAt
} from './moduleCatalog.js';
import {
  isHighlightTranslateEnabled,
  setHighlightTranslateEnabled,
  getHighlightTranslateLang,
  setHighlightTranslateLang
} from './translateService.js';

function getLocalDateStr() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function hasLegacyGeminiFieldsInSettings(settings) {
  if (!settings || typeof settings !== 'object') return false;
  return (
    Object.prototype.hasOwnProperty.call(settings, 'geminiApiKey') ||
    Object.prototype.hasOwnProperty.call(settings, 'syncGeminiKeys')
  );
}

function toSlimNote(note) {
  if (typeof slimNote === 'function') return slimNote(note);
  if (!note || typeof note !== 'object') return note;
  let cleanScore = null;
  if (note.score !== undefined && note.score !== null && String(note.score).trim() !== '') {
    const num = Number(note.score);
    if (Number.isFinite(num)) cleanScore = num;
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

/**
 * Pure, intelligent module state merger: unites local and remote progress non-destructively.
 * - Preserves decrement penalties when target === 10 (uses mistakes count tie-breaker)
 * - Fixes cursor=0 jump when using local queue
 * - Merges flaggedQuestions and personalNotes (per-UID LWW timestamps)
 * - Full union of all unique AI reasoning notes in lean format
 * - Never mutates global studyTracker singleton (caller applies studyHistory/firstPassRecords explicitly per moduleId)
 */
export function mergeStates(local, remote) {
  if (!remote || typeof remote !== 'object') return local;
  if (!local || typeof local !== 'object') return remote;

  const useLocalQueue = Array.isArray(local.queue) && local.queue.length > 0;
  const resolvedQueue = useLocalQueue
    ? local.queue
    : (Array.isArray(remote.queue) ? remote.queue : []);
  const resolvedCursor = useLocalQueue
    ? (typeof local.cursor === 'number' && Number.isFinite(local.cursor) ? local.cursor : 0)
    : (typeof remote.cursor === 'number' && Number.isFinite(remote.cursor) ? remote.cursor : 0);

  const merged = {
    version: 2,
    exportedAt: new Date().toISOString(),
    stats: {},
    queue: resolvedQueue,
    cursor: Math.min(Math.max(0, resolvedCursor), Math.max(0, resolvedQueue.length - 1)),
    selectedChapterIds: (() => {
      const localTs = Number(local.selectedChaptersUpdatedAt || 0);
      const remoteTs = Number(remote.selectedChaptersUpdatedAt || 0);
      if (remoteTs > localTs) {
        return Array.isArray(remote.selectedChapterIds) ? remote.selectedChapterIds : [];
      } else if (localTs > remoteTs) {
        return Array.isArray(local.selectedChapterIds) ? local.selectedChapterIds : [];
      }
      return (Array.isArray(remote.selectedChapterIds) && remote.selectedChapterIds.length > 0)
        ? remote.selectedChapterIds
        : (Array.isArray(local.selectedChapterIds) ? local.selectedChapterIds : []);
    })(),
    selectedChaptersUpdatedAt: Math.max(Number(local.selectedChaptersUpdatedAt || 0), Number(remote.selectedChaptersUpdatedAt || 0)),
    totalMistakesCount: 0,
    snoozedQuestions: {
      ...((remote && remote.snoozedQuestions) || {}),
      ...((local && local.snoozedQuestions) || {})
    },
    flaggedQuestions: {
      ...((remote && remote.flaggedQuestions) || {}),
      ...((local && local.flaggedQuestions) || {})
    },
    personalNotes: {},
    personalNotesUpdatedAt: {},
    dismissedNoteUids: (() => {
      const mergedDismissed = {};
      const rDismissed = (remote && remote.dismissedNoteUids && typeof remote.dismissedNoteUids === 'object') ? remote.dismissedNoteUids : {};
      const lDismissed = (local && local.dismissedNoteUids && typeof local.dismissedNoteUids === 'object') ? local.dismissedNoteUids : {};
      for (const [uid, flag] of Object.entries({ ...rDismissed, ...lDismissed })) {
        if (flag) mergedDismissed[uid] = true;
      }
      return mergedDismissed;
    })(),
    activeDrillMode: local.activeDrillMode || remote.activeDrillMode || 'all',
    reasoningNotes: []
  };

  // Merge personalNotes per-UID using LWW timestamps
  const lNotes = (local.personalNotes && typeof local.personalNotes === 'object') ? local.personalNotes : {};
  const rNotes = (remote.personalNotes && typeof remote.personalNotes === 'object') ? remote.personalNotes : {};
  const lNotesTs = (local.personalNotesUpdatedAt && typeof local.personalNotesUpdatedAt === 'object') ? local.personalNotesUpdatedAt : {};
  const rNotesTs = (remote.personalNotesUpdatedAt && typeof remote.personalNotesUpdatedAt === 'object') ? remote.personalNotesUpdatedAt : {};
  const allNoteUids = new Set([
    ...Object.keys(lNotes),
    ...Object.keys(rNotes),
    ...Object.keys(lNotesTs),
    ...Object.keys(rNotesTs)
  ]);
  for (const uid of allNoteUids) {
    const lt = Number(lNotesTs[uid] || 0);
    const rt = Number(rNotesTs[uid] || 0);
    let chosenText = '';
    let chosenTs = Math.max(lt, rt);
    if (rt > lt) {
      chosenText = typeof rNotes[uid] === 'string' ? rNotes[uid] : '';
    } else if (lt > rt) {
      chosenText = typeof lNotes[uid] === 'string' ? lNotes[uid] : '';
    } else {
      chosenText = (typeof lNotes[uid] === 'string' && lNotes[uid].trim())
        ? lNotes[uid]
        : (typeof rNotes[uid] === 'string' ? rNotes[uid] : '');
    }
    if (chosenText && chosenText.trim()) {
      merged.personalNotes[uid] = chosenText;
    }
    if (chosenTs > 0) {
      merged.personalNotesUpdatedAt[uid] = chosenTs;
    }
  }

  // Merge question stats (preserving target === 10 decrement penalties when mistakes increased)
  const allUids = new Set([
    ...Object.keys(local.stats || {}),
    ...Object.keys(remote.stats || {})
  ]);

  for (const uid of allUids) {
    const l = (local.stats && local.stats[uid]) || null;
    const r = (remote.stats && remote.stats[uid]) || null;

    if (l && r) {
      const target = Math.min(10, Math.max(l.target || 3, r.target || 3));
      const lMistakes = l.mistakes || 0;
      const rMistakes = r.mistakes || 0;
      const mistakes = Math.max(lMistakes, rMistakes);

      let current;
      let done;
      if (target >= 10 && lMistakes !== rMistakes) {
        // Side with more mistakes carries the newer penalty decrement at cap 10
        const newerSide = rMistakes > lMistakes ? r : l;
        current = newerSide.current || 0;
        done = Boolean(newerSide.done && current >= target);
      } else {
        current = Math.max(l.current || 0, r.current || 0);
        done = Boolean(l.done || r.done || current >= target);
      }

      merged.stats[uid] = { current, target, mistakes, done };
    } else if (l) {
      merged.stats[uid] = { ...l, target: Math.min(10, l.target || 3) };
    } else if (r) {
      merged.stats[uid] = { ...r, target: Math.min(10, r.target || 3) };
    }
  }

  // Always derive totalMistakesCount from merged per-question stats to avoid cross-module leaks
  let mergedMistakesSum = 0;
  for (const st of Object.values(merged.stats)) {
    if (st && typeof st.mistakes === 'number' && st.mistakes > 0) {
      mergedMistakesSum += st.mistakes;
    }
  }
  merged.totalMistakesCount = mergedMistakesSum;

  // Merge reasoning notes without loss in lean format (excluding dismissed auto-healed notes)
  const notesMap = new Map();
  const localNotes = Array.isArray(local.reasoningNotes) ? local.reasoningNotes : [];
  const remoteNotes = Array.isArray(remote.reasoningNotes) ? remote.reasoningNotes : [];

  for (const rawNote of [...remoteNotes, ...localNotes]) {
    if (!rawNote) continue;
    const note = toSlimNote(rawNote);
    if (note.questionUid && merged.dismissedNoteUids[note.questionUid]) {
      continue;
    }
    const key = note.id || `${note.questionUid}_${note.timestamp}`;
    notesMap.set(key, note);
  }

  merged.reasoningNotes = Array.from(notesMap.values()).sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));

  // Merge today's QCM count non-destructively (local calendar date)
  const todayStr = getLocalDateStr();
  const effectiveDate = (local.todayTracker?.dateStr === remote.todayTracker?.dateStr && local.todayTracker?.dateStr)
    ? local.todayTracker.dateStr
    : todayStr;
  const localToday = (local.todayTracker && local.todayTracker.dateStr === effectiveDate) ? (local.todayTracker.count || 0) : 0;
  const remoteToday = (remote.todayTracker && remote.todayTracker.dateStr === effectiveDate) ? (remote.todayTracker.count || 0) : 0;
  merged.todayTracker = {
    dateStr: effectiveDate,
    count: Math.max(localToday, remoteToday)
  };

  return merged;
}

/**
 * Sanitize plain data objects for Firestore: converts undefined to null.
 * IMPORTANT: Never pass FieldValue.serverTimestamp() inside this function; attach sentinels AFTER sanitizing!
 */
export function sanitizeForFirestore(obj) {
  if (obj === undefined) return null;
  return JSON.parse(JSON.stringify(obj, (key, value) => {
    return value === undefined ? null : value;
  }));
}

export class FirebaseSyncService {
  constructor(queueEngine, onStateChange = null, onDataMerged = null, onRemoteModuleSwitch = null) {
    this.queueEngine = queueEngine;
    this.onStateChange = onStateChange;
    this.onDataMerged = onDataMerged;
    this.onRemoteModuleSwitch = onRemoteModuleSwitch;
    this.user = null;
    this.isInitialized = false;

    // Separate Firestore & Auth listeners
    this.authUnsubscribe = null;
    this.profileUnsubscribe = null;
    this.moduleUnsubscribe = null;
    this.activeListeningModuleId = null;

    // Concurrency & echo-loop protection
    this.clientId = `dev_${Math.random().toString(36).slice(2, 10)}_${Date.now().toString(36)}`;
    this._recentWriteIds = new Set();
    this.autoPushTimer = null;
    this.isPushing = false;
    this._pendingPush = false;
    this._remoteSnapshotDepth = 0;
    this.lastLocalModuleSwitchTimestamp = Date.now();
    this._syncLoginPromise = null;

    this.lastSyncedAt = (typeof localStorage !== 'undefined' ? localStorage.getItem('pedia_firebase_last_synced') : null) || null;
    this.status = 'idle';
  }

  get isApplyingRemoteSnapshot() {
    return this._remoteSnapshotDepth > 0;
  }

  set isApplyingRemoteSnapshot(val) {
    if (val) this._remoteSnapshotDepth++;
    else this._remoteSnapshotDepth = Math.max(0, this._remoteSnapshotDepth - 1);
  }

  _nextClientWriteId() {
    const id = `${this.clientId}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    this._recentWriteIds.add(id);
    if (this._recentWriteIds.size > 30) {
      const oldest = this._recentWriteIds.values().next().value;
      this._recentWriteIds.delete(oldest);
    }
    return id;
  }

  _isOwnEchoWrite(doc, data) {
    if (doc && doc.metadata && doc.metadata.hasPendingWrites) return true;
    if (data && data.lastWriteId && this._recentWriteIds.has(data.lastWriteId)) return true;
    return false;
  }

  getSavedConfig() {
    try {
      const saved = typeof localStorage !== 'undefined' ? localStorage.getItem(FIREBASE_CONFIG_STORAGE_KEY) : null;
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.warn('Error reading saved Firebase config:', e);
    }
    return DEFAULT_FIREBASE_CONFIG;
  }

  saveConfig(config) {
    try {
      localStorage.setItem(FIREBASE_CONFIG_STORAGE_KEY, JSON.stringify(config));
      this.init(true);
      return true;
    } catch (e) {
      console.error('Error saving Firebase config:', e);
      return false;
    }
  }

  hasConfig() {
    const config = this.getSavedConfig();
    return !!(config && config.apiKey && config.projectId);
  }

  init(forceReinit = false) {
    if (typeof window === 'undefined' || !window.firebase) {
      console.warn('Firebase SDK not loaded in window.');
      return false;
    }

    const config = this.getSavedConfig();
    if (!config || !config.apiKey || !config.projectId) {
      this.isInitialized = false;
      this.updateStatus('idle', 'Compte Google prêt à être configuré');
      return false;
    }

    try {
      if (window.firebase.apps.length > 0) {
        if (forceReinit) {
          this.unsubscribeAllListeners();
          if (this.authUnsubscribe) {
            this.authUnsubscribe();
            this.authUnsubscribe = null;
          }
          window.firebase.app().delete().then(() => {
            window.firebase.initializeApp(config);
            this.configureFirestoreSettings();
            this.isInitialized = true;
            this.setupAuthListener();
          }).catch((delErr) => {
            console.error('Firebase re-init error:', delErr);
            this.isInitialized = false;
            this.updateStatus('error', `Erreur réinitialisation Firebase: ${delErr.message}`);
          });
          return true;
        }
      } else {
        window.firebase.initializeApp(config);
      }

      this.configureFirestoreSettings();
      this.isInitialized = true;
      this.setupAuthListener();
      return true;
    } catch (err) {
      console.error('Firebase initialization error:', err);
      this.updateStatus('error', `Erreur initialisation Firebase: ${err.message}`);
      return false;
    }
  }

  configureFirestoreSettings() {
    try {
      if (window.firebase && window.firebase.firestore) {
        const db = window.firebase.firestore();
        db.settings({ ignoreUndefinedProperties: true });
      }
    } catch (e) {
      // Settings can only be applied before any firestore operation
    }
  }

  updateStatus(status, detail = '') {
    this.status = status;
    if (typeof this.onStateChange === 'function') {
      this.onStateChange(this.status, detail, this.user, this.getLastSyncedText());
    }
  }

  getLastSyncedText() {
    if (!this.lastSyncedAt) return 'Jamais synchronisé avec Firestore';
    try {
      const date = new Date(Number(this.lastSyncedAt));
      if (Number.isNaN(date.getTime())) return 'Synchronisé';
      const hours = date.getHours().toString().padStart(2, '0');
      const mins = date.getMinutes().toString().padStart(2, '0');

      const now = new Date();
      const todayUtc = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
      const syncUtc = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
      const diffDays = Math.round((todayUtc - syncUtc) / 86400000);

      if (diffDays === 0) {
        return `Synchronisé aujourd'hui à ${hours}:${mins}`;
      }
      if (diffDays === 1) {
        return `Synchronisé hier à ${hours}:${mins}`;
      }
      const dayStr = String(date.getDate()).padStart(2, '0');
      const monthStr = String(date.getMonth() + 1).padStart(2, '0');
      return `Synchronisé le ${dayStr}/${monthStr} à ${hours}:${mins}`;
    } catch {
      return 'Synchronisé';
    }
  }

  setupAuthListener() {
    if (!window.firebase || !window.firebase.auth) return;

    if (this.authUnsubscribe) {
      this.authUnsubscribe();
      this.authUnsubscribe = null;
    }

    this.authUnsubscribe = window.firebase.auth().onAuthStateChanged(async (user) => {
      this.user = user;
      if (user) {
        console.log('Firebase User logged in:', user.displayName || user.email);
        this.updateStatus('syncing', `Connecté : ${user.displayName || user.email}`);
        await this.syncOnLogin();
      } else {
        console.log('Firebase User logged out.');
        this.unsubscribeAllListeners();
        this.updateStatus('idle', 'Non connecté');
      }
    });
  }

  unsubscribeAllListeners() {
    if (this.profileUnsubscribe) {
      this.profileUnsubscribe();
      this.profileUnsubscribe = null;
    }
    if (this.moduleUnsubscribe) {
      this.moduleUnsubscribe();
      this.moduleUnsubscribe = null;
    }
    this.activeListeningModuleId = null;
  }

  /**
   * Launch official Google Sign-In: uses native Google dialog on Android/Capacitor,
   * with fallback to popup/redirect on Web/Desktop (respecting user popup cancellation).
   */
  async signInWithGoogle() {
    if (!this.isInitialized) {
      const ok = this.init();
      if (!ok) {
        return {
          success: false,
          error: 'Veuillez renseigner votre configuration Firebase dans les Paramètres pour activer la connexion Google.'
        };
      }
    }

    const isNative = typeof window.Capacitor !== 'undefined' &&
                     typeof window.Capacitor.isNativePlatform === 'function' &&
                     window.Capacitor.isNativePlatform();
    const nativeAuth = window.Capacitor?.Plugins?.FirebaseAuthentication;

    if (isNative && nativeAuth && typeof nativeAuth.signInWithGoogle === 'function') {
      try {
        this.updateStatus('syncing', 'Ouverture du compte Google natif...');
        const nativeResult = await nativeAuth.signInWithGoogle();

        if (nativeResult?.credential?.idToken && window.firebase?.auth) {
          const credential = window.firebase.auth.GoogleAuthProvider.credential(nativeResult.credential.idToken);
          const webUserCred = await window.firebase.auth().signInWithCredential(credential);
          this.user = webUserCred.user;
        } else if (nativeResult?.user) {
          this.user = nativeResult.user;
        }

        await this.syncOnLogin();
        this.updateStatus('synced', `Connecté avec ${this.user.displayName || this.user.email}`);
        return { success: true, user: this.user };
      } catch (nativeErr) {
        console.error('Native Google Sign-In failed:', nativeErr);
        if (nativeErr.code === '12501' || nativeErr.message?.includes('cancel') || nativeErr.message?.includes('12501')) {
          this.updateStatus('idle', 'Connexion annulée.');
          return { success: false, error: 'Connexion annulée par l\'utilisateur.' };
        }
        const friendlyMsg = this.getFriendlyAuthError(nativeErr);
        this.updateStatus('error', friendlyMsg);
        return { success: false, error: friendlyMsg };
      }
    }

    // Web / Desktop flow (never force redirect if user intentionally closed the popup)
    try {
      this.updateStatus('syncing', 'Ouverture de la fenêtre Google...');
      const provider = new window.firebase.auth.GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });

      try {
        const result = await window.firebase.auth().signInWithPopup(provider);
        this.user = result.user;
        await this.syncOnLogin();
        this.updateStatus('synced', `Connecté avec ${this.user.displayName || this.user.email}`);
        return { success: true, user: this.user };
      } catch (popupErr) {
        if (popupErr.code === 'auth/popup-blocked') {
          console.warn('Popup blocked, attempting signInWithRedirect...');
          await window.firebase.auth().signInWithRedirect(provider);
          return { success: true, redirecting: true };
        }
        if (popupErr.code === 'auth/popup-closed-by-user' || popupErr.code === 'auth/cancelled-popup-request') {
          this.updateStatus('idle', 'Connexion annulée.');
          return { success: false, error: "Connexion annulée par l'utilisateur." };
        }
        throw popupErr;
      }
    } catch (err) {
      console.error('Google Sign-In error:', err);
      const friendlyMsg = this.getFriendlyAuthError(err);
      this.updateStatus('error', friendlyMsg);
      return { success: false, error: friendlyMsg };
    }
  }

  async signOut() {
    const isNative = typeof window.Capacitor !== 'undefined' &&
                     typeof window.Capacitor.isNativePlatform === 'function' &&
                     window.Capacitor.isNativePlatform();
    const nativeAuth = window.Capacitor?.Plugins?.FirebaseAuthentication;
    if (isNative && nativeAuth && typeof nativeAuth.signOut === 'function') {
      try { await nativeAuth.signOut(); } catch (e) { console.warn('Native signOut error:', e); }
    }

    if (!window.firebase || !window.firebase.auth) return;
    try {
      this.unsubscribeAllListeners();
      await window.firebase.auth().signOut();
      this.user = null;
      this.updateStatus('idle', 'Déconnecté du compte Google');
      return { success: true };
    } catch (err) {
      console.error('Sign out error:', err);
      return { success: false, error: err.message };
    }
  }

  /**
   * Fetch reasoning notes from chunked Firestore subcollection `modules/{id}/notes_chunks/chunk_{i}`
   */
  async fetchRemoteNotes(moduleDocRef, remoteData) {
    const notes = [];
    if (remoteData && typeof remoteData.notesChunksCount === 'number' && remoteData.notesChunksCount > 0) {
      try {
        const chunkPromises = [];
        for (let i = 0; i < remoteData.notesChunksCount; i++) {
          chunkPromises.push(moduleDocRef.collection('notes_chunks').doc(`chunk_${i}`).get());
        }
        const chunkSnaps = await Promise.all(chunkPromises);
        for (const snap of chunkSnaps) {
          if (snap.exists) {
            const data = snap.data();
            if (Array.isArray(data?.notes)) {
              notes.push(...data.notes);
            }
          }
        }
      } catch (e) {
        console.warn('Error fetching note chunks from Firestore subcollection:', e);
      }
    }

    if (notes.length === 0 && Array.isArray(remoteData?.reasoningNotes) && remoteData.reasoningNotes.length > 0) {
      notes.push(...remoteData.reasoningNotes);
    }

    return notes.map(n => toSlimNote(n));
  }

  /**
   * Fetch legacy notes stored directly as `users/{uid}/pedia/notes_{i}` documents
   */
  async fetchLegacyPediaNotes(legacyPediaCollectionRef, legacyData) {
    const notes = [];
    const chunksCount = Number(legacyData?.notesChunksCount || 0);
    if (chunksCount > 0 && legacyPediaCollectionRef && typeof legacyPediaCollectionRef.doc === 'function') {
      try {
        const promises = [];
        for (let i = 0; i < chunksCount; i++) {
          promises.push(legacyPediaCollectionRef.doc(`notes_${i}`).get());
        }
        const snaps = await Promise.all(promises);
        for (const snap of snaps) {
          if (snap.exists && Array.isArray(snap.data()?.notes)) {
            notes.push(...snap.data().notes);
          }
        }
      } catch (e) {
        console.warn('Error fetching legacy pedia note chunks:', e);
      }
    }
    if (notes.length === 0 && Array.isArray(legacyData?.reasoningNotes)) {
      notes.push(...legacyData.reasoningNotes);
    }
    return notes.map(n => toSlimNote(n));
  }

  /**
   * Migrate legacy data from `users/{uid}/pedia/progress` to `profile/state` + `modules/pediatrie`
   */
  async checkAndMigrateLegacyData(db) {
    if (!this.user) return false;
    try {
      const userDocRef = db.collection('users').doc(this.user.uid);
      const newProfileDoc = await userDocRef.collection('profile').doc('state').get();
      const newPediaDoc = await userDocRef.collection('modules').doc('pediatrie').get();

      if (newProfileDoc.exists || newPediaDoc.exists) {
        return false;
      }

      const legacyPediaRef = userDocRef.collection('pedia');
      const legacyProgressSnap = await legacyPediaRef.doc('progress').get();
      if (!legacyProgressSnap.exists) {
        return false;
      }

      console.log('🔄 Migrating legacy PediaDrill data to modern multi-module architecture...');
      this.updateStatus('syncing', 'Migration automatique des données vers le format multi-modules...');

      const legacyData = legacyProgressSnap.data() || {};
      const legacyNotes = await this.fetchLegacyPediaNotes(legacyPediaRef, legacyData);

      const currentExamDates = typeof getAllExamDates === 'function' ? getAllExamDates() : {};
      const currentClinicalMode = localStorage.getItem('pedia_clinical_case_mode') || 'sequential';
      const currentTranslateEnabled = typeof isHighlightTranslateEnabled === 'function' ? isHighlightTranslateEnabled() : true;
      const currentTranslateLang = typeof getHighlightTranslateLang === 'function' ? getHighlightTranslateLang() : 'ar';
      const settingsObj = {
        clinicalCaseMode: currentClinicalMode,
        highlightTranslateEnabled: currentTranslateEnabled,
        highlightTranslateLang: currentTranslateLang,
        quickGesturesEnabled: localStorage.getItem('pedia_quick_gestures_enabled') !== 'false'
      };

      const writeId = this._nextClientWriteId();

      const profileData = sanitizeForFirestore({
        activeModuleId: 'pediatrie',
        activeModuleUpdatedAt: Date.now(),
        examDates: currentExamDates,
        examDatesUpdatedAt: Date.now(),
        settings: settingsObj,
        settingsUpdatedAt: Date.now(),
        activeLessonTimer: legacyData.activeLessonTimer || null,
        activeLessonTimerUpdatedAt: legacyData.activeLessonTimerUpdatedAt || Date.now(),
        lessonSessions: legacyData.lessonSessions || [],
        deletedLessonSessionIds: [],
        userEmail: this.user.email || '',
        userDisplayName: this.user.displayName || '',
        lastWriteId: writeId
      });
      profileData.updatedAt = window.firebase.firestore.FieldValue.serverTimestamp();

      const moduleData = sanitizeForFirestore({
        moduleId: 'pediatrie',
        version: 2,
        exportedAt: legacyData.exportedAt || new Date().toISOString(),
        stats: legacyData.stats || {},
        queue: legacyData.queue || [],
        cursor: legacyData.cursor || 0,
        selectedChapterIds: legacyData.selectedChapterIds || [],
        selectedChaptersUpdatedAt: legacyData.selectedChaptersUpdatedAt || Date.now(),
        totalMistakesCount: legacyData.totalMistakesCount || 0,
        snoozedQuestions: legacyData.snoozedQuestions || {},
        flaggedQuestions: {},
        personalNotes: {},
        personalNotesUpdatedAt: {},
        dismissedNoteUids: {},
        todayTracker: legacyData.todayTracker || null,
        studyHistory: legacyData.studyHistory || {},
        firstPassRecords: {},
        notesCount: legacyNotes.length,
        notesChunksCount: Math.ceil(legacyNotes.length / 50),
        reasoningNotes: [],
        lastWriteId: writeId
      });
      moduleData.updatedAt = window.firebase.firestore.FieldValue.serverTimestamp();

      const batch = db.batch();
      batch.set(userDocRef.collection('profile').doc('state'), profileData);

      const newPediaRef = userDocRef.collection('modules').doc('pediatrie');
      batch.set(newPediaRef, moduleData);

      const CHUNK_SIZE = 50;
      for (let i = 0; i < legacyNotes.length; i += CHUNK_SIZE) {
        const chunkIndex = Math.floor(i / CHUNK_SIZE);
        const chunkNotes = legacyNotes.slice(i, i + CHUNK_SIZE).map(n => toSlimNote(n));
        const chunkRef = newPediaRef.collection('notes_chunks').doc(`chunk_${chunkIndex}`);
        const chunkPayload = sanitizeForFirestore({
          chunkIndex,
          totalChunks: Math.ceil(legacyNotes.length / CHUNK_SIZE),
          notes: chunkNotes
        });
        chunkPayload.updatedAt = window.firebase.firestore.FieldValue.serverTimestamp();
        batch.set(chunkRef, chunkPayload);
      }

      await batch.commit();
      console.log('✅ Migration to multi-module Firestore completed successfully!');
      return true;
    } catch (e) {
      console.error('Migration error:', e);
      return false;
    }
  }

  /**
   * Set up real-time listener on the user's global profile state (uses clientWriteId echo filter)
   */
  setupProfileListener() {
    if (!this.user || !window.firebase || !window.firebase.firestore) return;

    if (this.profileUnsubscribe) {
      this.profileUnsubscribe();
      this.profileUnsubscribe = null;
    }

    try {
      const db = window.firebase.firestore();
      const profileDocRef = db.collection('users').doc(this.user.uid).collection('profile').doc('state');

      this.profileUnsubscribe = profileDocRef.onSnapshot((doc) => {
        if (!doc.exists) return;
        const remoteProfile = doc.data();
        if (!remoteProfile) return;
        if (this._isOwnEchoWrite(doc, remoteProfile)) return;

        this.handleRemoteProfileUpdate(remoteProfile);
      }, (err) => {
        console.warn('Profile snapshot error:', err);
      });
    } catch (e) {
      console.warn('Could not setup profile listener:', e);
    }
  }

  /**
   * Set up real-time listener on the current active module progress (uses clientWriteId echo filter)
   */
  setupModuleListener(moduleId = getActiveModuleId()) {
    if (!this.user || !window.firebase || !window.firebase.firestore) return;

    const normalizedMod = normalizeModuleId(moduleId);

    if (this.moduleUnsubscribe) {
      this.moduleUnsubscribe();
      this.moduleUnsubscribe = null;
    }

    this.activeListeningModuleId = normalizedMod;

    try {
      const db = window.firebase.firestore();
      const moduleDocRef = db.collection('users').doc(this.user.uid).collection('modules').doc(normalizedMod);

      this.moduleUnsubscribe = moduleDocRef.onSnapshot(async (doc) => {
        if (!doc.exists) return;
        const remoteData = doc.data();
        if (!remoteData) return;
        if (this._isOwnEchoWrite(doc, remoteData)) return;

        await this.handleRemoteModuleUpdate(normalizedMod, moduleDocRef, remoteData);
      }, (err) => {
        console.warn(`Module snapshot error for ${normalizedMod}:`, err);
        const friendly = this.getFriendlyFirestoreError(err);
        this.updateStatus('error', friendly);
      });
    } catch (e) {
      console.warn(`Could not setup module listener for ${normalizedMod}:`, e);
    }
  }

  /**
   * Handle incoming remote profile updates (settings, reading prefs, exam dates, stopwatch, active module)
   */
  handleRemoteProfileUpdate(remoteProfile, options = {}) {
    if (!remoteProfile) return;
    if (!options.allowNested && this.isApplyingRemoteSnapshot) return;
    this._remoteSnapshotDepth++;

    try {
      let uiNeedsRefresh = false;

      // 1. Sync Exam Dates
      if (remoteProfile.examDates && typeof remoteProfile.examDates === 'object') {
        if (typeof setAllExamDates === 'function') {
          const remoteExamTs = Number(remoteProfile.examDatesUpdatedAt || 0);
          const localExamTs = typeof getExamDatesUpdatedAt === 'function' ? getExamDatesUpdatedAt() : 0;
          if (remoteExamTs >= localExamTs) {
            const changed = setAllExamDates(remoteProfile.examDates, remoteExamTs, true);
            if (changed) uiNeedsRefresh = true;
          }
        }
      }

      // 2. Sync Settings (Clinical Mode, Reading Prefs, Custom Goal, Translate)
      if (remoteProfile.settings && typeof remoteProfile.settings === 'object') {
        // Purge one-time any legacy Gemini key fields still stored in Firestore
        if (hasLegacyGeminiFieldsInSettings(remoteProfile.settings)) {
          this._cleanupLegacyGeminiFieldsInProfile();
        }

        const remoteSettingsTs = Number(remoteProfile.settingsUpdatedAt || 0);
        const localSettingsTs = Number(localStorage.getItem('pedia_settings_updated_at') || 0);
        const canApplySettings = remoteSettingsTs === 0 || remoteSettingsTs >= localSettingsTs;

        if (canApplySettings) {
          const {
            clinicalCaseMode,
            highlightTranslateEnabled,
            highlightTranslateLang,
            quickGesturesEnabled,
            theme,
            fontSize,
            customDailyGoal
          } = remoteProfile.settings;

          if (clinicalCaseMode) {
            const localMode = localStorage.getItem('pedia_clinical_case_mode');
            if (localMode !== clinicalCaseMode) {
              localStorage.setItem('pedia_clinical_case_mode', clinicalCaseMode);
              uiNeedsRefresh = true;
            }
          }
          if (typeof highlightTranslateEnabled === 'boolean' && typeof setHighlightTranslateEnabled === 'function') {
            if (isHighlightTranslateEnabled() !== highlightTranslateEnabled) {
              setHighlightTranslateEnabled(highlightTranslateEnabled);
              uiNeedsRefresh = true;
            }
          }
          if (typeof highlightTranslateLang === 'string' && highlightTranslateLang.trim() && typeof setHighlightTranslateLang === 'function') {
            if (getHighlightTranslateLang() !== highlightTranslateLang.trim().toLowerCase()) {
              setHighlightTranslateLang(highlightTranslateLang);
              uiNeedsRefresh = true;
            }
          }
          if (typeof quickGesturesEnabled === 'boolean') {
            const localGestures = localStorage.getItem('pedia_quick_gestures_enabled') !== 'false';
            if (localGestures !== quickGesturesEnabled) {
              localStorage.setItem('pedia_quick_gestures_enabled', quickGesturesEnabled ? 'true' : 'false');
              if (typeof window !== 'undefined' && typeof window.setQuickGesturesEnabled === 'function') {
                window.setQuickGesturesEnabled(quickGesturesEnabled);
              }
              uiNeedsRefresh = true;
            }
          }
          if (theme === 'light' || theme === 'dark') {
            if (localStorage.getItem('pedia_theme') !== theme) {
              localStorage.setItem('pedia_theme', theme);
              if (typeof window !== 'undefined' && typeof window.applyReadingPrefs === 'function') {
                window.applyReadingPrefs();
              }
              uiNeedsRefresh = true;
            }
          }
          if (fontSize === 'sm' || fontSize === 'md' || fontSize === 'lg') {
            if (localStorage.getItem('pedia_font_size') !== fontSize) {
              localStorage.setItem('pedia_font_size', fontSize);
              if (typeof window !== 'undefined' && typeof window.applyReadingPrefs === 'function') {
                window.applyReadingPrefs();
              }
              uiNeedsRefresh = true;
            }
          }
          if (customDailyGoal !== undefined) {
            const numGoal = Number(customDailyGoal);
            if (Number.isFinite(numGoal) && numGoal > 0) {
              localStorage.setItem('pedia_custom_daily_goal', String(Math.round(numGoal)));
            } else if (customDailyGoal === null && remoteSettingsTs > localSettingsTs) {
              localStorage.removeItem('pedia_custom_daily_goal');
            }
            uiNeedsRefresh = true;
          }
          if (remoteSettingsTs > 0) {
            localStorage.setItem('pedia_settings_updated_at', String(remoteSettingsTs));
          }
        }
      }

      // 3. Sync Active Stopwatch Timer
      if (typeof lessonTracker !== 'undefined' && lessonTracker && typeof lessonTracker.mergeActiveTimer === 'function') {
        const remoteTimer = remoteProfile.activeLessonTimer || null;
        const remoteTimerUpdatedAt = remoteProfile.activeLessonTimerUpdatedAt || (remoteTimer ? remoteTimer.updatedAt : null);
        if (lessonTracker.mergeActiveTimer(remoteTimer, remoteTimerUpdatedAt)) {
          uiNeedsRefresh = true;
        }
      }

      // 4. Sync Lesson Sessions + Deletion Tombstones
      if (typeof lessonTracker !== 'undefined' && lessonTracker && typeof lessonTracker.mergeSessions === 'function') {
        const remoteSessions = Array.isArray(remoteProfile.lessonSessions) ? remoteProfile.lessonSessions : [];
        const remoteDeleted = Array.isArray(remoteProfile.deletedLessonSessionIds) ? remoteProfile.deletedLessonSessionIds : [];
        if (remoteSessions.length > 0 || remoteDeleted.length > 0) {
          const changed = lessonTracker.mergeSessions(remoteSessions, remoteDeleted);
          if (changed) uiNeedsRefresh = true;
        }
      }

      // 5. Active Module Cross-Device Sync
      if (remoteProfile.activeModuleId && normalizeModuleId(remoteProfile.activeModuleId) !== getActiveModuleId()) {
        const remoteTs = Number(remoteProfile.activeModuleUpdatedAt || 0);
        if (remoteTs > this.lastLocalModuleSwitchTimestamp) {
          const targetMod = normalizeModuleId(remoteProfile.activeModuleId);
          console.log(`📡 Remote module switch requested: ${targetMod}`);
          if (typeof this.onRemoteModuleSwitch === 'function') {
            this.onRemoteModuleSwitch(targetMod);
          }
        }
      }

      if (uiNeedsRefresh && !options.suppressCallback && typeof this.onDataMerged === 'function') {
        this.onDataMerged(null);
      }
    } finally {
      this._remoteSnapshotDepth = Math.max(0, this._remoteSnapshotDepth - 1);
    }
  }

  /**
   * Apply remote studyHistory & firstPassRecords strictly to targetModuleId
   */
  _applyRemoteTrackerDataForModule(targetModuleId, remoteData) {
    if (!remoteData || typeof remoteData !== 'object') return;
    if (remoteData.studyHistory && typeof remoteData.studyHistory === 'object') {
      if (typeof studyTracker !== 'undefined' && studyTracker) {
        if (typeof studyTracker.mergeHistoryForModule === 'function') {
          studyTracker.mergeHistoryForModule(targetModuleId, remoteData.studyHistory);
        } else if (typeof studyTracker.mergeHistory === 'function') {
          studyTracker.mergeHistory(remoteData.studyHistory);
        }
      }
    }
    if (remoteData.firstPassRecords && typeof remoteData.firstPassRecords === 'object') {
      if (typeof studyTracker !== 'undefined' && studyTracker) {
        if (typeof studyTracker.mergeFirstPassRecordsForModule === 'function') {
          studyTracker.mergeFirstPassRecordsForModule(targetModuleId, remoteData.firstPassRecords);
        } else if (typeof studyTracker.mergeFirstPassRecords === 'function') {
          studyTracker.mergeFirstPassRecords(remoteData.firstPassRecords);
        }
      }
    }
  }

  /**
   * Handle incoming remote module updates (SRS stats, queue, cursor, studyHistory, notes)
   */
  async handleRemoteModuleUpdate(moduleId, moduleDocRef, remoteData) {
    if (!remoteData || this.isApplyingRemoteSnapshot) return;
    const normalizedMod = normalizeModuleId(moduleId);
    if (normalizedMod !== getActiveModuleId()) return;

    this._remoteSnapshotDepth++;
    try {
      console.log(`📡 Real-time update received for module ${normalizedMod}`);

      const remoteNotes = await this.fetchRemoteNotes(moduleDocRef, remoteData);
      remoteData.reasoningNotes = remoteNotes;

      // Re-verify active module did not switch while awaiting note chunks
      if (normalizedMod !== getActiveModuleId()) return;

      this._applyRemoteTrackerDataForModule(normalizedMod, remoteData);

      const localState = this.queueEngine.getStateObject();
      const merged = mergeStates(localState, remoteData);
      this.queueEngine.applyMergedState(merged);

      this.lastSyncedAt = Date.now().toString();
      localStorage.setItem('pedia_firebase_last_synced', this.lastSyncedAt);

      if (typeof this.onDataMerged === 'function') {
        this.onDataMerged(merged);
      }

      const notesCount = (merged.reasoningNotes || []).length;
      this.updateStatus('synced', `En direct (${normalizedMod}) : ${notesCount} note${notesCount > 1 ? 's' : ''} synchronisée${notesCount > 1 ? 's' : ''}`);
    } finally {
      this._remoteSnapshotDepth = Math.max(0, this._remoteSnapshotDepth - 1);
    }
  }

  /**
   * Switch the active Firestore listener when student changes module
   */
  switchListeningModule(newModuleId) {
    const normalizedMod = normalizeModuleId(newModuleId);
    this.lastLocalModuleSwitchTimestamp = Date.now();
    // Cancel any pending debounced push from the previous module so it never writes into the new module
    if (this.autoPushTimer) {
      clearTimeout(this.autoPushTimer);
      this.autoPushTimer = null;
    }
    if (!this.user || !this.isInitialized) return;
    if (this.activeListeningModuleId === normalizedMod) return;

    this.setupModuleListener(normalizedMod);
    this.pushProfileToFirestore();
  }

  /**
   * Full synchronisation on login: migrates if needed, pulls profile & active module, sets listeners, pushes back
   */
  async syncOnLogin() {
    if (!this.user || !window.firebase || !window.firebase.firestore) return;
    if (this._syncLoginPromise) return this._syncLoginPromise;

    this._syncLoginPromise = (async () => {
      try {
        const db = window.firebase.firestore();

        await this.checkAndMigrateLegacyData(db);

        // Pull and merge initial remote state FIRST (may switch active module from profile!)
        await this.pullFromFirestore();

        // Setup listeners on the resolved active module
        const resolvedModId = getActiveModuleId();
        this.setupProfileListener();
        this.setupModuleListener(resolvedModId);

        // Push combined state back
        await this.pushToFirestore();

        this.lastSyncedAt = Date.now().toString();
        localStorage.setItem('pedia_firebase_last_synced', this.lastSyncedAt);
        this.updateStatus('synced', 'Profil & progression synchronisés avec votre compte Google !');
      } catch (err) {
        console.error('Sync on login error:', err);
        const friendly = this.getFriendlyFirestoreError(err);
        this.updateStatus('error', friendly);
      } finally {
        this._syncLoginPromise = null;
      }
    })();

    return this._syncLoginPromise;
  }

  /**
   * Pull global profile and active module state from Firestore safely without cross-module corruption
   */
  async pullFromFirestore() {
    if (!this.user || !window.firebase || !window.firebase.firestore) {
      return { success: false, error: 'Veuillez vous connecter avec votre compte Google.' };
    }

    this.updateStatus('syncing', 'Récupération depuis Google Cloud...');
    this._remoteSnapshotDepth++;

    try {
      const db = window.firebase.firestore();
      const userDocRef = db.collection('users').doc(this.user.uid);

      // 1. Pull Profile FIRST (may trigger a remote module switch)
      const profileSnap = await userDocRef.collection('profile').doc('state').get();
      if (profileSnap.exists) {
        this.handleRemoteProfileUpdate(profileSnap.data(), { allowNested: true, suppressCallback: true });
      }

      // 2. Re-read effective activeModuleId AFTER profile update!
      const effectiveModId = getActiveModuleId();
      const modDocRef = userDocRef.collection('modules').doc(effectiveModId);
      const modSnap = await modDocRef.get();

      let merged = null;
      if (modSnap.exists) {
        const remoteData = modSnap.data() || {};
        const remoteNotes = await this.fetchRemoteNotes(modDocRef, remoteData);
        remoteData.reasoningNotes = remoteNotes;

        // Ensure module did not switch while awaiting chunks
        if (effectiveModId === getActiveModuleId()) {
          this._applyRemoteTrackerDataForModule(effectiveModId, remoteData);
          const localState = this.queueEngine.getStateObject();
          merged = mergeStates(localState, remoteData);
          this.queueEngine.applyMergedState(merged);
        }
      } else if (effectiveModId === 'pediatrie') {
        const legacyPediaCollection = userDocRef.collection('pedia');
        const legacySnap = await legacyPediaCollection.doc('progress').get();
        if (legacySnap.exists) {
          const legacyData = legacySnap.data() || {};
          const legacyNotes = await this.fetchLegacyPediaNotes(legacyPediaCollection, legacyData);
          legacyData.reasoningNotes = legacyNotes;

          if (effectiveModId === getActiveModuleId()) {
            this._applyRemoteTrackerDataForModule('pediatrie', legacyData);
            const localState = this.queueEngine.getStateObject();
            merged = mergeStates(localState, legacyData);
            this.queueEngine.applyMergedState(merged);
          }
        }
      }

      this.lastSyncedAt = Date.now().toString();
      localStorage.setItem('pedia_firebase_last_synced', this.lastSyncedAt);

      if (typeof this.onDataMerged === 'function') {
        this.onDataMerged(merged);
      }

      const notesCount = (merged?.reasoningNotes || this.queueEngine.getRawReasoningNotes() || []).length;
      this.updateStatus('synced', `Succès : Données & ${notesCount} note${notesCount > 1 ? 's' : ''} IA synchronisées !`);
      return { success: true, merged };
    } catch (err) {
      console.error('Pull from Firestore error:', err);
      const friendly = this.getFriendlyFirestoreError(err);
      this.updateStatus('error', friendly);
      return { success: false, error: friendly };
    } finally {
      this._remoteSnapshotDepth = Math.max(0, this._remoteSnapshotDepth - 1);
    }
  }

  /**
   * One-time automatic deletion of legacy client Gemini key fields in Firestore profile doc
   */
  async _cleanupLegacyGeminiFieldsInProfile() {
    if (!this.user || !window.firebase || !window.firebase.firestore) return false;
    try {
      const db = window.firebase.firestore();
      const deleteSentinel = window.firebase.firestore.FieldValue && typeof window.firebase.firestore.FieldValue.delete === 'function'
        ? window.firebase.firestore.FieldValue.delete()
        : null;
      if (!deleteSentinel) return false;
      const profileDocRef = db.collection('users').doc(this.user.uid).collection('profile').doc('state');
      if (typeof profileDocRef.update !== 'function') return false;
      await profileDocRef.update({
        'settings.geminiApiKey': deleteSentinel,
        'settings.syncGeminiKeys': deleteSentinel
      });
      console.log('🧹 Legacy Gemini API key fields purged from Firestore profile.');
      return true;
    } catch (err) {
      console.warn('Could not purge legacy Gemini fields from Firestore:', err);
      return false;
    }
  }

  /**
   * Push profile state (exam dates, reading prefs, active module, timer, sessions & tombstones)
   */
  async pushProfileToFirestore() {
    if (!this.user || !window.firebase || !window.firebase.firestore) return;

    try {
      const db = window.firebase.firestore();
      const profileDocRef = db.collection('users').doc(this.user.uid).collection('profile').doc('state');

      const examDates = typeof getAllExamDates === 'function' ? getAllExamDates() : {};
      const examDatesUpdatedAt = typeof getExamDatesUpdatedAt === 'function' ? getExamDatesUpdatedAt() : 0;
      const clinicalMode = localStorage.getItem('pedia_clinical_case_mode') || 'sequential';
      const highlightTranslateEnabled = typeof isHighlightTranslateEnabled === 'function' ? isHighlightTranslateEnabled() : true;
      const highlightTranslateLang = typeof getHighlightTranslateLang === 'function' ? getHighlightTranslateLang() : 'ar';
      const theme = localStorage.getItem('pedia_theme') || 'dark';
      const fontSize = localStorage.getItem('pedia_font_size') || 'md';
      const rawCustomGoal = Number(localStorage.getItem('pedia_custom_daily_goal') || 0);
      const customDailyGoal = (Number.isFinite(rawCustomGoal) && rawCustomGoal > 0) ? Math.round(rawCustomGoal) : null;
      const settingsUpdatedAt = Number(localStorage.getItem('pedia_settings_updated_at') || 0);

      const settingsPayload = {
        clinicalCaseMode: clinicalMode,
        highlightTranslateEnabled,
        highlightTranslateLang,
        quickGesturesEnabled: localStorage.getItem('pedia_quick_gestures_enabled') !== 'false',
        theme,
        fontSize,
        customDailyGoal
      };

      const writeId = this._nextClientWriteId();

      const profilePayload = sanitizeForFirestore({
        activeModuleId: getActiveModuleId(),
        activeModuleUpdatedAt: this.lastLocalModuleSwitchTimestamp || Date.now(),
        examDates,
        examDatesUpdatedAt: examDatesUpdatedAt || Date.now(),
        settings: settingsPayload,
        settingsUpdatedAt: settingsUpdatedAt || Date.now(),
        activeLessonTimer: (typeof lessonTracker !== 'undefined' && lessonTracker && typeof lessonTracker.getActiveTimer === 'function')
          ? lessonTracker.getActiveTimer()
          : null,
        activeLessonTimerUpdatedAt: (typeof lessonTracker !== 'undefined' && lessonTracker && typeof lessonTracker.getLastTimerUpdatedAt === 'function')
          ? lessonTracker.getLastTimerUpdatedAt()
          : Date.now(),
        lessonSessions: (typeof lessonTracker !== 'undefined' && lessonTracker && typeof lessonTracker.getRawSessions === 'function')
          ? lessonTracker.getRawSessions()
          : [],
        deletedLessonSessionIds: (typeof lessonTracker !== 'undefined' && lessonTracker && typeof lessonTracker.getDeletedSessionIds === 'function')
          ? lessonTracker.getDeletedSessionIds()
          : [],
        userEmail: this.user.email || '',
        userDisplayName: this.user.displayName || '',
        lastWriteId: writeId
      });

      // Attach FieldValue sentinel AFTER sanitizeForFirestore
      profilePayload.updatedAt = window.firebase.firestore.FieldValue.serverTimestamp();

      await profileDocRef.set(profilePayload, { merge: true });
    } catch (e) {
      console.warn('pushProfileToFirestore error:', e);
    }
  }

  /**
   * Push module state (SRS stats, queue, cursor, flags, personal notes, studyHistory, firstPassRecords, chunked notes)
   */
  async pushModuleToFirestore(moduleId = getActiveModuleId(), explicitState = null) {
    if (!this.user || !window.firebase || !window.firebase.firestore) {
      return { success: false, error: 'Non connecté à Google' };
    }

    const normalizedMod = normalizeModuleId(moduleId);

    try {
      const db = window.firebase.firestore();
      const modDocRef = db.collection('users').doc(this.user.uid).collection('modules').doc(normalizedMod);

      const state = explicitState || this.queueEngine.getStateObject();
      const rawNotes = Array.isArray(state.reasoningNotes) ? state.reasoningNotes : [];
      const slimmedNotes = rawNotes.map(n => toSlimNote(n));

      // Chunk notes by serialized byte budget (~350 Ko max per chunk) to stay safely under Firestore's 1 MiB limit
      const MAX_CHUNK_ITEMS = 50;
      const MAX_CHUNK_BYTES = 350000;
      const noteChunks = [];
      let currentChunk = [];
      let currentChunkBytes = 0;
      for (const note of slimmedNotes) {
        const noteBytes = (() => {
          try { return JSON.stringify(note).length; } catch { return 2000; }
        })();
        if (currentChunk.length > 0 && (currentChunk.length >= MAX_CHUNK_ITEMS || currentChunkBytes + noteBytes > MAX_CHUNK_BYTES)) {
          noteChunks.push(currentChunk);
          currentChunk = [];
          currentChunkBytes = 0;
        }
        currentChunk.push(note);
        currentChunkBytes += noteBytes;
      }
      if (currentChunk.length > 0) {
        noteChunks.push(currentChunk);
      }

      // Compact question stats (omit untouched questions)
      const compactStats = {};
      const rawStats = state.stats || {};
      for (const [uid, st] of Object.entries(rawStats)) {
        if (!st) continue;
        if (st.current > 0 || st.mistakes > 0 || st.done || (st.target && st.target !== 3)) {
          compactStats[uid] = {
            current: st.current || 0,
            target: Math.min(10, st.target || 3),
            mistakes: st.mistakes || 0,
            done: !!st.done
          };
        }
      }

      const firstPassRecords = (typeof studyTracker !== 'undefined' && studyTracker && typeof studyTracker.getRawFirstPassRecords === 'function')
        ? studyTracker.getRawFirstPassRecords()
        : {};

      const studyHistory = (typeof studyTracker !== 'undefined' && studyTracker && typeof studyTracker.getRawHistory === 'function')
        ? studyTracker.getRawHistory()
        : (state.studyHistory || {});

      const writeId = this._nextClientWriteId();

      const modulePayload = sanitizeForFirestore({
        moduleId: normalizedMod,
        version: 2,
        exportedAt: state.exportedAt || new Date().toISOString(),
        stats: compactStats,
        queue: state.queue || [],
        cursor: state.cursor || 0,
        selectedChapterIds: state.selectedChapterIds || [],
        selectedChaptersUpdatedAt: state.selectedChaptersUpdatedAt || 0,
        totalMistakesCount: state.totalMistakesCount || 0,
        snoozedQuestions: state.snoozedQuestions || {},
        flaggedQuestions: state.flaggedQuestions || {},
        personalNotes: state.personalNotes || {},
        personalNotesUpdatedAt: state.personalNotesUpdatedAt || {},
        dismissedNoteUids: state.dismissedNoteUids || {},
        activeDrillMode: state.activeDrillMode || 'all',
        todayTracker: state.todayTracker || null,
        studyHistory,
        firstPassRecords,
        notesCount: slimmedNotes.length,
        notesChunksCount: noteChunks.length,
        reasoningNotes: [],
        lastWriteId: writeId
      });

      modulePayload.updatedAt = window.firebase.firestore.FieldValue.serverTimestamp();

      const batch = db.batch();
      batch.set(modDocRef, modulePayload, { merge: true });

      for (let i = 0; i < noteChunks.length; i++) {
        const chunkRef = modDocRef.collection('notes_chunks').doc(`chunk_${i}`);
        const chunkData = sanitizeForFirestore({
          chunkIndex: i,
          totalChunks: noteChunks.length,
          notes: noteChunks[i]
        });
        chunkData.updatedAt = window.firebase.firestore.FieldValue.serverTimestamp();
        batch.set(chunkRef, chunkData);
      }

      const chunkTrackingKey = `pedia_firebase_chunks_${normalizedMod}`;
      const prevChunksCount = Number(localStorage.getItem(chunkTrackingKey) || 0);
      if (prevChunksCount > noteChunks.length) {
        for (let i = noteChunks.length; i < prevChunksCount; i++) {
          batch.delete(modDocRef.collection('notes_chunks').doc(`chunk_${i}`));
        }
      }
      localStorage.setItem(chunkTrackingKey, String(noteChunks.length));

      await batch.commit();
      return { success: true, notesCount: slimmedNotes.length };
    } catch (err) {
      console.error(`Push to Firestore error for module ${normalizedMod}:`, err);
      throw err;
    }
  }

  /**
   * Push current state (Profile + Active Module) to Firestore with serialized queue protection
   */
  async pushToFirestore(explicitState = null) {
    if (!this.user || !window.firebase || !window.firebase.firestore) {
      return { success: false, error: 'Non connecté à Google' };
    }

    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      this._pendingPush = true;
      this.updateStatus('offline', 'Hors-ligne — sync en attente');
      return { success: false, error: 'Hors-ligne', queued: true };
    }

    if (this.isApplyingRemoteSnapshot) {
      return { success: true, skipped: 'Receiving remote snapshot' };
    }

    if (!this._onlineListenerBound && typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
      this._onlineListenerBound = true;
      window.addEventListener('online', () => {
        if (this.user && this._pendingPush) {
          this._pendingPush = false;
          this.pushToFirestore().catch(() => {});
        }
      });
    }

    if (this.isPushing) {
      this._pendingPush = true;
      return { success: true, queued: true };
    }

    this.isPushing = true;
    this.updateStatus('syncing', 'Sauvegarde vers Google Cloud...');

    try {
      const activeModId = getActiveModuleId();
      await this.pushProfileToFirestore();
      const res = await this.pushModuleToFirestore(activeModId, explicitState);

      this.lastSyncedAt = Date.now().toString();
      localStorage.setItem('pedia_firebase_last_synced', this.lastSyncedAt);

      const notesCount = res?.notesCount || 0;
      this.updateStatus('synced', `Enregistré : Profil & ${notesCount} note${notesCount > 1 ? 's' : ''} sauvegardée${notesCount > 1 ? 's' : ''} sur Google Cloud`);
      return { success: true };
    } catch (err) {
      console.error('Push to Firestore error:', err);
      const friendly = this.getFriendlyFirestoreError(err);
      this.updateStatus('error', friendly);
      return { success: false, error: friendly };
    } finally {
      this.isPushing = false;
      if (this._pendingPush) {
        this._pendingPush = false;
        this.pushToFirestore();
      }
    }
  }

  /**
   * Debounced automatic push
   */
  triggerAutoPush(immediate = false) {
    if (!this.user || !this.isInitialized) return;
    if (this.isApplyingRemoteSnapshot) return;

    if (this.autoPushTimer) {
      clearTimeout(this.autoPushTimer);
      this.autoPushTimer = null;
    }

    if (immediate) {
      this.pushToFirestore();
      return;
    }

    this.autoPushTimer = setTimeout(() => {
      this.autoPushTimer = null;
      this.pushToFirestore();
    }, 1200);
  }

  pushState(immediate = true) {
    return this.triggerAutoPush(immediate);
  }

  getFriendlyFirestoreError(err) {
    if (!err) return 'Erreur Firestore inconnue';
    const msg = err.message || '';
    if (err.code === 'permission-denied' || msg.includes('Missing or insufficient permissions') || msg.includes('PERMISSION_DENIED')) {
      return '⚠️ Permissions Firestore refusées. Veuillez activer les règles de lecture/écriture dans la console Firebase (Firestore > Règles).';
    }
    if (err.code === 'unavailable' || msg.includes('unavailable')) {
      return 'Connexion Firestore temporairement indisponible (vérifiez votre connexion internet).';
    }
    if (msg.includes('exceeds the maximum allowed size') || (msg.includes('size') && msg.includes('1048576'))) {
      return '⚠️ Limite de taille Firestore dépassée. Le partitionnement automatique des notes a été appliqué.';
    }
    return msg || 'Erreur Firestore';
  }

  getFriendlyAuthError(err) {
    if (!err) return 'Erreur inconnue';
    const msg = err.message || '';
    const code = String(err.code || '');

    if (code === '10' || msg.includes('10:') || msg.includes('DEVELOPER_ERROR')) {
      return '⚠️ Configuration Google Android (Code 10) : L\'empreinte SHA-1 doit être ajoutée dans la Console Firebase (Paramètres du projet > Vos applications > Empreinte SHA).';
    }
    if (code === '12501' || msg.includes('12501') || msg.includes('canceled') || msg.includes('cancelled')) {
      return 'Connexion annulée par l\'utilisateur.';
    }
    if (msg.includes('missing initial state') || code.includes('missing-initial-state')) {
      return 'Erreur de session du navigateur. Utilisez la connexion native Android intégrée.';
    }

    switch (code) {
      case 'auth/popup-blocked':
        return 'La fenêtre de connexion Google a été bloquée par le navigateur. Veuillez autoriser les popups.';
      case 'auth/popup-closed-by-user':
        return 'Connexion annulée par l\'utilisateur.';
      case 'auth/network-request-failed':
        return 'Erreur réseau : vérifiez votre connexion Internet.';
      case 'auth/unauthorized-domain':
        return 'Ce domaine n\'est pas encore autorisé dans la console Firebase (Authentication > Settings > Authorized Domains).';
      case 'auth/operation-not-allowed':
        return 'La connexion Google n\'est pas encore activée dans la console Firebase (Authentication > Sign-in method > Google).';
      default:
        return msg || 'Erreur de connexion Google';
    }
  }
}
