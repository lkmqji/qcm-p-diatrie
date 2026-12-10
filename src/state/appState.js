// ============================================================================
// État Global Partagé, Préférences de Lecture & Accès aux Jeux de Données
// ============================================================================
import { getActiveModuleId, normalizeModuleId } from '../services/moduleCatalog.js';
import { QueueEngine } from '../services/queueEngine.js';

const THEME_STORAGE_KEY = 'pedia_theme';
const FONT_SIZE_STORAGE_KEY = 'pedia_font_size';
const CUSTOM_DAILY_GOAL_KEY = 'pedia_custom_daily_goal';
const SYNC_GEMINI_KEYS_KEY = 'pedia_sync_gemini_keys';
const QUICK_GESTURES_STORAGE_KEY = 'pedia_quick_gestures_enabled';

function loadReadingPrefs() {
  let theme = 'dark';
  let fontSize = 'md';
  try {
    if (typeof localStorage !== 'undefined') {
      const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
      if (savedTheme === 'light' || savedTheme === 'dark') theme = savedTheme;
      const savedSize = localStorage.getItem(FONT_SIZE_STORAGE_KEY);
      if (savedSize === 'sm' || savedSize === 'md' || savedSize === 'lg') fontSize = savedSize;
    }
  } catch {}
  return { theme, fontSize, zenMode: false };
}

function loadCustomDailyGoal() {
  try {
    if (typeof localStorage === 'undefined') return null;
    const raw = Number(localStorage.getItem(CUSTOM_DAILY_GOAL_KEY) || 0);
    return (Number.isFinite(raw) && raw > 0) ? Math.round(raw) : null;
  } catch {
    return null;
  }
}

function loadSyncGeminiKeys() {
  try {
    if (typeof localStorage === 'undefined') return false;
    return localStorage.getItem(SYNC_GEMINI_KEYS_KEY) === 'true';
  } catch {
    return false;
  }
}

function loadQuickGesturesEnabled() {
  try {
    if (typeof localStorage === 'undefined') return true;
    const raw = localStorage.getItem(QUICK_GESTURES_STORAGE_KEY);
    return raw !== 'false';
  } catch {
    return true;
  }
}

export function getDatasetForModule(moduleId) {
  const modId = normalizeModuleId(moduleId || getActiveModuleId());
  if (typeof window !== 'undefined') {
    if (window.MODULE_DATASETS && window.MODULE_DATASETS[modId]) {
      const ds = window.MODULE_DATASETS[modId];
      return {
        questions: Array.isArray(ds.questions) ? ds.questions : [],
        chapters: Array.isArray(ds.chapters) ? ds.chapters : []
      };
    }
    if (modId === 'psychiatrie' && window.PSY_QUESTIONS && window.PSY_CHAPTERS) {
      return {
        questions: window.PSY_QUESTIONS,
        chapters: window.PSY_CHAPTERS
      };
    }
    if (modId === 'gynecologie_5' && window.GYNECO_QUESTIONS && window.GYNECO_CHAPTERS) {
      return {
        questions: window.GYNECO_QUESTIONS,
        chapters: window.GYNECO_CHAPTERS
      };
    }
    return {
      questions: window.PEDIA_QUESTIONS || [],
      chapters: window.PEDIA_CHAPTERS || []
    };
  }
  return { questions: [], chapters: [] };
}

const initialDataset = getDatasetForModule(getActiveModuleId());

export const appState = {
  activeDataset: initialDataset,
  allQuestions: initialDataset.questions,
  allChapters: initialDataset.chapters,
  questionsMap: new Map(initialDataset.questions.map(q => [q.uid, q])),
  chaptersMap: new Map(initialDataset.chapters.map(c => [c.id, c])),
  currentQuestion: null,
  selectedOptionIds: new Set(),
  eliminatedOptionIds: new Set(),
  isEvaluating: false,
  currentView: 'dashboard',
  answeredHistory: [],
  historyCursor: -1,
  isCurrentQuestionAnswered: false,
  isClinicalAccordionOpen: false,
  isClinicalRunActive: false,
  clinicalRunState: null,
  sessionStats: { answered: 0, correct: 0 },
  readingPrefs: loadReadingPrefs(),
  customDailyGoal: loadCustomDailyGoal(),
  syncGeminiKeys: loadSyncGeminiKeys(),
  quickGesturesEnabled: loadQuickGesturesEnabled(),
  aiExplanationsCache: {},
  arenaChatHistory: [],
  questionChatHistories: {},
  chatContextQuestionOverride: null,
  queueEngine: null,
  firebaseSyncService: null,
  switchViewHandler: null,
  switchModuleHandler: null
};

export const queueEngine = new QueueEngine(appState.allQuestions, appState.allChapters);
appState.queueEngine = queueEngine;

export function resetArenaSessionState() {
  appState.currentQuestion = null;
  appState.selectedOptionIds.clear();
  appState.eliminatedOptionIds.clear();
  appState.isEvaluating = false;
  appState.answeredHistory = [];
  appState.historyCursor = -1;
  appState.isCurrentQuestionAnswered = false;
  appState.isClinicalAccordionOpen = false;
  appState.isClinicalRunActive = false;
  appState.clinicalRunState = null;
  appState.arenaChatHistory = [];
  appState.chatContextQuestionOverride = null;
  appState.sessionStats = { answered: 0, correct: 0 };
}

export function getReadingPrefs() {
  return { ...appState.readingPrefs };
}

export function applyReadingPrefs() {
  const { theme, fontSize, zenMode } = appState.readingPrefs || loadReadingPrefs();
  if (typeof document === 'undefined') return;

  const root = document.documentElement;
  if (root) {
    root.dataset.theme = theme === 'light' ? 'light' : 'dark';
    root.dataset.fontSize = (fontSize === 'sm' || fontSize === 'lg') ? fontSize : 'md';
  }
  if (document.body) {
    document.body.classList.toggle('arena-zen-mode', Boolean(zenMode));
  }
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) {
    themeMeta.setAttribute('content', theme === 'light' ? '#f4f7fb' : '#070b14');
  }
  const themeSelect = document.getElementById('settings-theme-select');
  if (themeSelect) themeSelect.value = theme === 'light' ? 'light' : 'dark';
  const fontSelect = document.getElementById('settings-font-size-select');
  if (fontSelect) fontSelect.value = (fontSize === 'sm' || fontSize === 'lg') ? fontSize : 'md';
}

export function setReadingPrefs(partial = {}) {
  if (!partial || typeof partial !== 'object') return getReadingPrefs();
  if (partial.theme === 'light' || partial.theme === 'dark') {
    appState.readingPrefs.theme = partial.theme;
    try { localStorage.setItem(THEME_STORAGE_KEY, partial.theme); } catch {}
  }
  if (partial.fontSize === 'sm' || partial.fontSize === 'md' || partial.fontSize === 'lg') {
    appState.readingPrefs.fontSize = partial.fontSize;
    try { localStorage.setItem(FONT_SIZE_STORAGE_KEY, partial.fontSize); } catch {}
  }
  if (typeof partial.zenMode === 'boolean') {
    appState.readingPrefs.zenMode = partial.zenMode;
  }
  applyReadingPrefs();
  return getReadingPrefs();
}

export function getCustomDailyGoal() {
  return appState.customDailyGoal;
}

export function setCustomDailyGoal(goal) {
  const num = Number(goal);
  const clean = (Number.isFinite(num) && num > 0) ? Math.min(2000, Math.round(num)) : null;
  appState.customDailyGoal = clean;
  try {
    if (clean) {
      localStorage.setItem(CUSTOM_DAILY_GOAL_KEY, String(clean));
    } else {
      localStorage.removeItem(CUSTOM_DAILY_GOAL_KEY);
    }
  } catch {}
  return clean;
}

export function getSyncGeminiKeysPreference() {
  return Boolean(appState.syncGeminiKeys);
}

export function setSyncGeminiKeysPreference(enabled) {
  const clean = Boolean(enabled);
  appState.syncGeminiKeys = clean;
  try {
    localStorage.setItem(SYNC_GEMINI_KEYS_KEY, clean ? 'true' : 'false');
  } catch {}
  if (typeof document !== 'undefined') {
    const chk = document.getElementById('settings-sync-gemini-keys');
    if (chk) chk.checked = clean;
  }
  return clean;
}

export function isQuickGesturesEnabled() {
  if (typeof appState.quickGesturesEnabled === 'boolean') {
    return appState.quickGesturesEnabled;
  }
  return loadQuickGesturesEnabled();
}

export function setQuickGesturesEnabled(enabled) {
  const clean = enabled !== false && enabled !== 'false';
  appState.quickGesturesEnabled = clean;
  try {
    localStorage.setItem(QUICK_GESTURES_STORAGE_KEY, clean ? 'true' : 'false');
  } catch {}
  if (typeof document !== 'undefined') {
    const btn = document.getElementById('btn-toggle-quick-gestures');
    const badge = document.getElementById('settings-quick-gestures-badge');
    if (btn) {
      btn.classList.toggle('is-active', clean);
      btn.setAttribute('aria-pressed', clean ? 'true' : 'false');
      const labelEl = btn.querySelector?.('[data-quick-gestures-label]');
      if (labelEl) {
        labelEl.textContent = clean
          ? 'Gestes rapides activés (Cliquer pour désactiver)'
          : 'Gestes rapides désactivés (Cliquer pour activer)';
      }
    }
    if (badge) {
      badge.textContent = clean ? 'Activés' : 'Désactivés';
      badge.classList.toggle('is-disabled', !clean);
    }
  }
  return clean;
}

export function registerViewNavigator(fn) {
  appState.switchViewHandler = typeof fn === 'function' ? fn : null;
}

export function navigateToView(viewName) {
  if (typeof appState.switchViewHandler === 'function') {
    appState.switchViewHandler(viewName);
  }
}

export function registerModuleSwitcher(fn) {
  appState.switchModuleHandler = typeof fn === 'function' ? fn : null;
}

export function switchToModule(moduleId, fromRemote = false) {
  if (typeof appState.switchModuleHandler === 'function') {
    appState.switchModuleHandler(moduleId, fromRemote);
  }
}

export function getClinicalModePreference() {
  try {
    return localStorage.getItem('pedia_clinical_case_mode') || 'sequential';
  } catch {
    return 'sequential';
  }
}

export function setClinicalModePreference(mode) {
  const cleanMode = mode === 'scroll' ? 'scroll' : 'sequential';
  try {
    localStorage.setItem('pedia_clinical_case_mode', cleanMode);
  } catch {}
  if (typeof document !== 'undefined') {
    const selectEl = document.getElementById('settings-clinical-mode-select');
    if (selectEl) selectEl.value = cleanMode;
    const badgeEl = document.getElementById('settings-clinical-mode-badge');
    if (badgeEl) badgeEl.textContent = cleanMode === 'scroll' ? 'Déroulant' : 'Séquentiel';
  }
}

export function isArenaChapterRevealed() {
  if (appState.historyCursor >= 0) return true;
  if (appState.isCurrentQuestionAnswered) return true;
  if (typeof document !== 'undefined') {
    const badge = document.getElementById('arena-chapter-title');
    if (badge && badge.classList.contains('is-revealed')) return true;
  }
  return false;
}

export function getEffectiveArenaQuestion() {
  if (appState.historyCursor >= 0 && appState.answeredHistory[appState.historyCursor]) {
    const entry = appState.answeredHistory[appState.historyCursor];
    if (entry.type === 'clinical_case' && Array.isArray(entry.subQuestions) && entry.subQuestions.length > 0) {
      const idx = Math.max(0, Math.min(entry.activeSubIndex || 0, entry.subQuestions.length - 1));
      return entry.subQuestions[idx] || entry.question;
    }
    return entry.question;
  }
  return appState.currentQuestion;
}

export function getActiveChatQuestion() {
  return appState.chatContextQuestionOverride || getEffectiveArenaQuestion();
}

export function getDomViews() {
  if (typeof document === 'undefined') return {};
  return {
    dashboard: document.getElementById('view-dashboard'),
    arena: document.getElementById('view-arena'),
    notebook: document.getElementById('view-notebook'),
    stats: document.getElementById('view-stats')
  };
}

export function getDomModals() {
  if (typeof document === 'undefined') return {};
  return {
    error: document.getElementById('modal-error'),
    chapters: document.getElementById('modal-chapters'),
    sync: document.getElementById('modal-sync'),
    settings: document.getElementById('modal-settings'),
    update: document.getElementById('modal-app-update'),
    clinicalSummary: document.getElementById('modal-clinical-case-summary'),
    manualLesson: document.getElementById('modal-manual-lesson-session'),
    confirm: document.getElementById('modal-app-confirm'),
    searchBank: document.getElementById('modal-search-bank'),
    examSim: document.getElementById('modal-exam-sim'),
    shortcuts: document.getElementById('modal-shortcuts')
  };
}

if (typeof window !== 'undefined') {
  window.applyReadingPrefs = applyReadingPrefs;
  window.navigateToView = navigateToView;
  window.setQuickGesturesEnabled = setQuickGesturesEnabled;
}
applyReadingPrefs();
