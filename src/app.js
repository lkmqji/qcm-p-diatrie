// ============================================================================
// PédiaDrill - Application Controller & Orchestration
// ============================================================================
import { geminiService } from './services/gemini.js';
import { FirebaseSyncService } from './services/firebaseSyncService.js';
import { studyTracker } from './services/studyTracker.js';
import { lessonTracker } from './services/lessonTracker.js';
import { updateService, CURRENT_APP_VERSION } from './services/updateService.js';
import { getActiveModuleId, setExamDate } from './services/moduleCatalog.js';
import {
  isHighlightTranslateEnabled,
  setHighlightTranslateEnabled,
  setHighlightTranslateLang
} from './services/translateService.js';
import {
  initSelectionTranslator,
  closeSelectionTranslatePopover,
  isSelectionTranslatePopoverOpen
} from './utils/selectionTranslator.js';
import {
  initQuickGestures,
  isQuestionTransitionCooldownActive
} from './utils/quickGestures.js';
import {
  appState,
  queueEngine,
  registerViewNavigator,
  registerModuleSwitcher,
  getClinicalModePreference,
  setClinicalModePreference,
  getDomViews,
  getDomModals,
  resetArenaSessionState,
  getReadingPrefs,
  setReadingPrefs,
  applyReadingPrefs,
  getCustomDailyGoal,
  setCustomDailyGoal,
  setSyncGeminiKeysPreference,
  isQuickGesturesEnabled,
  setQuickGesturesEnabled
} from './state/appState.js';
import { debounce, escapeHtml } from './utils/formatters.js';
import {
  refreshLucide,
  showAppToast,
  showConfirmModal,
  resolvePendingConfirmModal,
  openModal,
  closeModal,
  isAnyModalOpen
} from './utils/uiDialogs.js';
import {
  updateModalLocalSummary,
  updateGoogleAccountUI,
  setupFirebaseService,
  updateArenaDailyBadge,
  getExamCountdownMetrics,
  updateSettingsCountdownPreview,
  updateGeminiKeyCounterBadge,
  switchActiveModule,
  openSettingsModal,
  updateDashboardUI,
  syncThemeToggleButton,
  resolveSelectedTheme,
  setupDashboardEventListeners
} from './views/dashboardView.js';
import {
  loadAiExplanationsCache,
  scrubCorruptedAiExplanations,
  loadNextArenaQuestion,
  selectOptionByIndex,
  handleSubmitQcm,
  handleSubmitCroq,
  closeErrorModalAndContinue,
  navigateToDistinctPreviousQuestion,
  toggleCurrentQuestionFlag,
  toggleArenaChapterSpoiler,
  toggleArenaMediaSpoiler,
  isAiChatboxOpen,
  closeAiChatbox,
  toggleAiChatbox
} from './views/arenaView.js';
import {
  renderNotebookUI,
  setNotebookSortBy,
  toggleNotebookSortOrder,
  setNotebookViewMode,
  setNotebookSelectedChapter,
  openChaptersModal,
  applyChapterSelection
} from './views/notebookView.js';
import {
  renderStatsUI,
  setupStatsEventListeners
} from './views/statsView.js';
import {
  initLessonTracker,
  renderLessonTrackerUI,
  updateLessonTimerTick
} from './views/lessonView.js';
import {
  initSearchBankView,
  openSearchBankModal,
  closeSearchBankModal
} from './views/searchBankView.js';
import {
  initExamSimView,
  openExamSimModal,
  closeExamSimModal,
  isExamSimActive,
  examSimStep
} from './views/examSimView.js';

let _appGlobalListenersBound = false;
let _appVisibilityListenerBound = false;
let _appSwRegistered = false;
let _appSwUpdateToastShown = false;

// Instantiate cloud sync service & register globally on appState
export const firebaseSyncService = new FirebaseSyncService(
  queueEngine,
  (status, detail, user, lastSyncText) => {
    updateGoogleAccountUI(status, detail, user, lastSyncText);
  },
  (_mergedState) => {
    applyReadingPrefs();
    syncThemeToggleButton();
    updateDashboardUI();
    if (appState.currentView === 'notebook') renderNotebookUI();
    if (appState.currentView === 'stats') renderStatsUI();
    updateArenaDailyBadge();
    updateModalLocalSummary();
    renderLessonTrackerUI();
    updateLessonTimerTick();

    const views = getDomViews();
    if (views[appState.currentView]) {
      refreshLucide(views[appState.currentView]);
    }
    const headerEl = typeof document !== 'undefined' ? document.querySelector?.('.app-header') : null;
    if (headerEl) refreshLucide(headerEl);
  },
  (newRemoteModuleId) => {
    if (!newRemoteModuleId || newRemoteModuleId === getActiveModuleId()) return;
    if (appState.currentView === 'arena' && !appState.isCurrentQuestionAnswered) {
      showAppToast(`📡 Module ${newRemoteModuleId} activé sur un autre appareil.`);
    } else {
      switchActiveModule(newRemoteModuleId, true);
    }
  }
);
appState.firebaseSyncService = firebaseSyncService;

// ============================================================================
// MODAL HELPERS (SYNC & SHORTCUTS)
// ============================================================================
export function openSyncModal() {
  updateModalLocalSummary();
  const currentUser = firebaseSyncService.user;
  updateGoogleAccountUI(
    firebaseSyncService.status,
    '',
    currentUser,
    currentUser ? firebaseSyncService.getLastSyncedText() : 'Non connecté'
  );
  const modals = getDomModals();
  if (modals.sync) {
    openModal(modals.sync);
    refreshLucide(modals.sync);
  }
}

export function openShortcutsModal() {
  const modals = getDomModals();
  if (modals.shortcuts) {
    openModal(modals.shortcuts);
    refreshLucide(modals.shortcuts);
  }
}

function appToggleZenMode() {
  const prefs = getReadingPrefs();
  const nextZen = !prefs.zenMode;
  setReadingPrefs({ zenMode: nextZen });
  const zenBtn = typeof document !== 'undefined' ? document.getElementById('btn-toggle-zen') : null;
  if (zenBtn) {
    zenBtn.classList.toggle('is-active', nextZen);
    zenBtn.setAttribute('aria-pressed', nextZen ? 'true' : 'false');
  }
  showAppToast(
    nextZen ? '🧘 Mode Focus Zen activé (Z pour quitter)' : 'Mode Focus Zen désactivé',
    { type: 'info', durationMs: 2000 }
  );
}

function appCheckAiChatboxOpen() {
  const chatbox = typeof document !== 'undefined' ? document.getElementById('arena-ai-chatbox') : null;
  if (!chatbox || !chatbox.style) return false;
  const disp = chatbox.style.display;
  if (!disp || disp === 'none') return false;
  if (typeof isAiChatboxOpen === 'function') {
    return Boolean(isAiChatboxOpen());
  }
  return disp === 'flex' || disp === 'block';
}

function appCloseAiChatbox() {
  if (typeof closeAiChatbox === 'function') {
    closeAiChatbox();
  } else if (typeof window !== 'undefined' && typeof window.toggleArenaChat === 'function') {
    window.toggleArenaChat(false);
  } else {
    const chatbox = typeof document !== 'undefined' ? document.getElementById('arena-ai-chatbox') : null;
    if (chatbox) chatbox.style.display = 'none';
  }
}

function appToggleAiChatbox() {
  if (typeof toggleAiChatbox === 'function') {
    toggleAiChatbox();
  } else if (typeof window !== 'undefined' && typeof window.toggleArenaChat === 'function') {
    window.toggleArenaChat();
  }
}

// ============================================================================
// VIEW NAVIGATION
// ============================================================================
export function switchView(viewName, options = {}) {
  const force = Boolean(options && options.force);

  // Guard leaving an active clinical run so unsubmitted progress isn't silently lost
  if (!force && viewName !== 'arena' && appState.currentView === 'arena' && appState.isClinicalRunActive) {
    showConfirmModal({
      title: 'Quitter le cas clinique en cours ?',
      message: 'Un cas clinique est actuellement ouvert. Vos réponses non validées sur ce cas seront réinitialisées si vous quittez l\'Arène.',
      confirmLabel: 'Quitter le cas',
      cancelLabel: 'Continuer le cas',
      isDanger: true
    }).then((confirmed) => {
      if (confirmed) {
        resetArenaSessionState();
        switchView(viewName, { force: true });
      }
    });
    return;
  }

  closeSelectionTranslatePopover();

  // Always exit Zen focus mode when leaving Arena so navigation header is restored
  if (viewName !== 'arena' && getReadingPrefs().zenMode) {
    setReadingPrefs({ zenMode: false });
    const zenBtn = typeof document !== 'undefined' ? document.getElementById('btn-toggle-zen') : null;
    if (zenBtn) {
      zenBtn.classList.remove('is-active');
      zenBtn.setAttribute('aria-pressed', 'false');
    }
  }

  appState.currentView = viewName;
  const views = getDomViews();
  Object.keys(views).forEach(v => {
    if (views[v]) {
      views[v].style.display = (v === viewName) ? 'flex' : 'none';
    }
  });

  if (viewName === 'dashboard') {
    updateDashboardUI();
  } else if (viewName === 'arena') {
    loadNextArenaQuestion();
  } else if (viewName === 'notebook') {
    const searchVal = document.getElementById('notebook-search-input')?.value || '';
    renderNotebookUI(searchVal);
  } else if (viewName === 'stats') {
    renderStatsUI();
  }

  const floatingAiBtn = document.getElementById('btn-arena-ai-chat');
  const arenaChatbox = document.getElementById('arena-ai-chatbox');
  if (floatingAiBtn) {
    floatingAiBtn.style.display = (viewName === 'arena') ? 'flex' : 'none';
  }
  if (viewName !== 'arena' && arenaChatbox) {
    arenaChatbox.style.display = 'none';
    if (floatingAiBtn) floatingAiBtn.classList.remove('is-active');
  }

  if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
  if (views[viewName]) {
    refreshLucide(views[viewName]);
  }
}

// ============================================================================
// FULL MULTI-MODULE v3 LOCAL BACKUP & RESTORE
// ============================================================================
function appExportFullBackupFile() {
  try {
    const backupObj = typeof queueEngine.exportFullBackup === 'function'
      ? queueEngine.exportFullBackup()
      : JSON.parse(queueEngine.exportState());
    const jsonString = JSON.stringify(backupObj, null, 2);

    const now = new Date();
    const dateStamp = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    const filename = `pediadrill_backup_${dateStamp}.json`;

    let href = '';
    let objectUrl = null;
    if (typeof Blob !== 'undefined' && typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function') {
      const blob = new Blob([jsonString], { type: 'application/json;charset=utf-8' });
      objectUrl = URL.createObjectURL(blob);
      href = objectUrl;
    } else {
      href = 'data:application/json;charset=utf-8,' + encodeURIComponent(jsonString);
    }

    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', href);
    downloadAnchor.setAttribute('download', filename);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();

    if (objectUrl && typeof URL.revokeObjectURL === 'function') {
      setTimeout(() => {
        try { URL.revokeObjectURL(objectUrl); } catch {}
      }, 1500);
    }

    showAppToast(`💾 Sauvegarde complète exportée (${filename}).`, { type: 'success' });
  } catch (err) {
    console.error('Export backup failed:', err);
    showAppToast('❌ Échec de l\'export de la sauvegarde.', { type: 'error' });
  }
}

function appBuildBackupPreviewMessage(parsed) {
  let dateLabel = '';
  if (parsed.exportedAt) {
    const dt = new Date(parsed.exportedAt);
    if (!Number.isNaN(dt.getTime())) {
      dateLabel = ` du ${dt.toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' })}`;
    }
  }

  if (parsed.version === 3 && parsed.modules && typeof parsed.modules === 'object') {
    const modEntries = Object.entries(parsed.modules);
    let totalTracked = 0;
    let totalNotes = 0;
    let totalSessions = 0;
    const modNames = [];
    for (const [modId, bundle] of modEntries) {
      if (!bundle || typeof bundle !== 'object') continue;
      const statsCount = bundle.drillState && bundle.drillState.stats ? Object.keys(bundle.drillState.stats).length : 0;
      const notesCount = Array.isArray(bundle.reasoningNotes) ? bundle.reasoningNotes.length : 0;
      const sessCount = Array.isArray(bundle.lessonSessions) ? bundle.lessonSessions.length : 0;
      if (statsCount > 0 || notesCount > 0 || sessCount > 0) {
        modNames.push(modId);
        totalTracked += statsCount;
        totalNotes += notesCount;
        totalSessions += sessCount;
      }
    }
    return `Sauvegarde complète v3${dateLabel} détectée (${modNames.length || modEntries.length} module(s), ${totalTracked} QCM suivis, ${totalNotes} fiche(s) IA, ${totalSessions} session(s) de cours). Vos données actuelles seront fusionnées sans perte.`;
  }

  const statsCount = parsed.stats && typeof parsed.stats === 'object' ? Object.keys(parsed.stats).length : 0;
  const notesCount = Array.isArray(parsed.reasoningNotes) ? parsed.reasoningNotes.length : 0;
  return `Sauvegarde classique${dateLabel} détectée (${statsCount} QCM suivis, ${notesCount} fiche(s) IA) pour le module actif. Souhaitez-vous restaurer ces données ?`;
}

// ============================================================================
// NATIVE CAPACITOR HARDWARE BACK BUTTON (ANDROID)
// ============================================================================
let isCapacitorBackBound = false;

export function setupNativeCapacitorBackButton() {
  if (isCapacitorBackBound || typeof window === 'undefined') return;
  const capApp = window.Capacitor?.Plugins?.App;
  if (!capApp || typeof capApp.addListener !== 'function') return;

  isCapacitorBackBound = true;
  capApp.addListener('backButton', () => {
    if (isSelectionTranslatePopoverOpen()) {
      closeSelectionTranslatePopover();
      return;
    }

    const confirmModal = document.getElementById('modal-app-confirm');
    if (confirmModal && confirmModal.style.display === 'flex') {
      resolvePendingConfirmModal(false);
      return;
    }

    const lightboxModal = document.getElementById('media-lightbox-modal');
    if (lightboxModal && lightboxModal.style.display === 'flex') {
      window.closeMediaLightbox?.();
      return;
    }

    if (appCheckAiChatboxOpen()) {
      appCloseAiChatbox();
      return;
    }

    const modals = getDomModals();
    if (modals.clinicalSummary && modals.clinicalSummary.style.display === 'flex') {
      window.closeClinicalCaseSummaryModal?.();
      return;
    }

    if (modals.error && modals.error.style.display === 'flex') {
      closeErrorModalAndContinue();
      return;
    }

    if ((modals.examSim && modals.examSim.style.display === 'flex') || (typeof isExamSimActive === 'function' && isExamSimActive())) {
      if (typeof closeExamSimModal === 'function') {
        closeExamSimModal();
      } else if (modals.examSim) {
        closeModal(modals.examSim);
      }
      return;
    }

    if (modals.searchBank && modals.searchBank.style.display === 'flex') {
      if (typeof closeSearchBankModal === 'function') {
        closeSearchBankModal();
      } else {
        closeModal(modals.searchBank);
      }
      return;
    }

    if (modals.update && modals.update.style.display === 'flex') {
      if (updateService && typeof updateService.closeUpdateModal === 'function') {
        updateService.closeUpdateModal();
      } else {
        closeModal(modals.update);
      }
      return;
    }

    const closeableModals = [
      modals.chapters,
      modals.sync,
      modals.settings,
      modals.shortcuts,
      modals.manualLesson
    ];
    const activeModalEl = closeableModals.find(m => m && m.style.display === 'flex');
    if (activeModalEl) {
      closeModal(activeModalEl);
      return;
    }

    if (appState.currentView !== 'dashboard') {
      switchView('dashboard');
      return;
    }

    if (typeof capApp.exitApp === 'function') {
      capApp.exitApp();
    }
  });
}

// ============================================================================
// INITIALIZATION
// ============================================================================
export function initApp() {
  // Apply persisted reading preferences (theme + font size) immediately on boot
  try {
    if (typeof localStorage !== 'undefined' && localStorage.getItem('pedia_theme_mode') === 'system') {
      setReadingPrefs({ theme: resolveSelectedTheme('system') });
    } else {
      applyReadingPrefs();
    }
  } catch {
    applyReadingPrefs();
  }
  syncThemeToggleButton();

  registerViewNavigator(switchView);
  registerModuleSwitcher(switchActiveModule);

  if (typeof window !== 'undefined') {
    window.switchView = switchView;
    window.openSettingsModal = openSettingsModal;
    window.openSettingsFromAi = (opts) => openSettingsModal(opts || { focusSelector: '#settings-gemini-key' });
    window.openSyncModal = openSyncModal;
    window.openShortcutsModal = openShortcutsModal;
  }

  queueEngine.setQuestions(appState.allQuestions, appState.allChapters);
  appState.aiExplanationsCache = loadAiExplanationsCache();
  scrubCorruptedAiExplanations();

  studyTracker.setDailyGoalProvider(() => {
    const metrics = queueEngine.getDashboardMetrics();
    return getExamCountdownMetrics(metrics.totalIterationsRequired).dailyIterationsRequired;
  });
  studyTracker.seedFirstPassFromExistingStats(queueEngine.stats, queueEngine.getRawReasoningNotes());

  if (typeof initSearchBankView === 'function') {
    initSearchBankView({
      navigateToView: switchView,
      renderDashboard: updateDashboardUI
    });
  }
  if (typeof initExamSimView === 'function') {
    initExamSimView({
      navigateToView: switchView,
      renderDashboard: updateDashboardUI,
      renderNotebook: renderNotebookUI,
      renderStats: renderStatsUI
    });
  }

  updateDashboardUI();
  setupDashboardEventListeners();
  setupEventListeners();
  setupKeyboardShortcuts();
  setupNativeCapacitorBackButton();
  initSelectionTranslator();
  initQuickGestures({
    loadNextArenaQuestion,
    closeErrorModalAndContinue,
    navigateToDistinctPreviousQuestion,
    isAiChatboxOpen,
    isExamSimActive,
    examSimStep
  });
  setupFirebaseService();
  initLessonTracker();

  const headerEl = typeof document !== 'undefined' ? document.querySelector?.('.app-header') : null;
  if (headerEl) refreshLucide(headerEl);
  const views = getDomViews();
  if (views.dashboard) refreshLucide(views.dashboard);

  // Register Service Worker on Web/PWA only (skip inside Capacitor native Android WebView)
  const isCapacitorNative = Boolean(
    typeof window !== 'undefined' &&
    window.Capacitor &&
    typeof window.Capacitor.isNativePlatform === 'function' &&
    window.Capacitor.isNativePlatform()
  );

  if (!_appSwRegistered && !isCapacitorNative && typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
    _appSwRegistered = true;

    const notifySwUpdateReady = () => {
      if (_appSwUpdateToastShown) return;
      _appSwUpdateToastShown = true;
      showAppToast('Mise à jour prête !', {
        type: 'info',
        duration: 0,
        actionLabel: 'Recharger',
        onAction: () => window.location.reload()
      });
    };

    navigator.serviceWorker.register('./sw.js').then((reg) => {
      reg.addEventListener('updatefound', () => {
        const installingWorker = reg.installing;
        if (installingWorker) {
          installingWorker.addEventListener('statechange', () => {
            if (installingWorker.state === 'installed' && navigator.serviceWorker.controller) {
              notifySwUpdateReady();
            }
          });
        }
      });
    }).catch(err => {
      console.warn('SW registration:', err);
    });

    navigator.serviceWorker.addEventListener('controllerchange', () => {
      notifySwUpdateReady();
    });
  }

  setTimeout(() => {
    if (typeof updateService !== 'undefined' && updateService) {
      updateService.checkForUpdates(false);
    }
  }, 3000);
}

// ============================================================================
// EVENT LISTENERS & KEYBOARD BINDINGS
// ============================================================================
export function setupEventListeners() {
  const modals = getDomModals();

  const bindClick = (id, handler) => {
    const el = document.getElementById(id);
    if (el) el.onclick = handler;
    return el;
  };

  bindClick('btn-home-logo', () => switchView('dashboard'));
  bindClick('btn-leave-arena', () => switchView('dashboard'));
  bindClick('btn-leave-notebook', () => switchView('dashboard'));
  bindClick('btn-leave-stats', () => switchView('dashboard'));
  bindClick('btn-open-notebook', () => switchView('notebook'));
  bindClick('btn-open-notebook-icon', () => switchView('notebook'));
  bindClick('btn-open-stats', () => switchView('stats'));
  bindClick('btn-open-stats-icon', () => switchView('stats'));

  // Header & Dashboard v2.0 controls
  bindClick('btn-open-search-bank', () => {
    if (typeof openSearchBankModal === 'function') openSearchBankModal();
  });

  bindClick('btn-toggle-theme', () => {
    const current = getReadingPrefs().theme || 'dark';
    const nextTheme = current === 'light' ? 'dark' : 'light';
    resolveSelectedTheme(nextTheme);
    setReadingPrefs({ theme: nextTheme });
    syncThemeToggleButton();
    const themeSel = document.getElementById('settings-theme-select');
    if (themeSel) themeSel.value = nextTheme;
    try {
      localStorage.setItem('pedia_settings_updated_at', String(Date.now()));
    } catch {}
    firebaseSyncService.pushProfileToFirestore();
    showAppToast(
      nextTheme === 'light' ? '☀️ Thème clair médical activé.' : '🌙 Thème sombre clinique activé.',
      { type: 'info', durationMs: 2000 }
    );
  });

  bindClick('btn-open-shortcuts', openShortcutsModal);
  bindClick('btn-close-shortcuts', () => {
    if (modals.shortcuts) closeModal(modals.shortcuts);
  });

  bindClick('btn-launch-exam-sim', () => {
    if (typeof openExamSimModal === 'function') openExamSimModal();
  });

  setupStatsEventListeners();

  if (!_appVisibilityListenerBound && typeof document !== 'undefined') {
    _appVisibilityListenerBound = true;
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        studyTracker.pauseTimer();
      } else {
        studyTracker.resumeTimer();
      }
    });
  }

  bindClick('btn-start-random', () => {
    if (queueEngine.queue.length === 0) {
      const mode = queueEngine.activeDrillMode || 'all';
      if (mode === 'all' && (!queueEngine.selectedChapterIds || queueEngine.selectedChapterIds.length === 0)) {
        queueEngine.initSession([]);
      } else if (mode !== 'all') {
        const counts = typeof queueEngine.getDrillModeCounts === 'function' ? queueEngine.getDrillModeCounts() : null;
        if (!counts || (counts[mode] || 0) === 0) {
          queueEngine.initSession(queueEngine.selectedChapterIds, { mode: 'all', preserveTimestamp: true });
          updateDashboardUI();
          showAppToast('Toutes les questions de ce filtre sont maîtrisées ! Retour sur le mode Tout.', { type: 'info' });
        } else {
          queueEngine.initSession(queueEngine.selectedChapterIds, { mode, preserveTimestamp: true });
        }
      }
    }
    switchView('arena');
  });

  bindClick('btn-open-chapters', openChaptersModal);
  bindClick('btn-toggle-all-chapters', () => {
    const items = document.querySelectorAll('.chapter-select-item input');
    const shouldCheck = Array.from(items).some(i => !i.checked);
    items.forEach(i => {
      i.checked = shouldCheck;
      i.closest('.chapter-select-item')?.classList.toggle('checked', shouldCheck);
    });
  });
  bindClick('btn-apply-chapters', applyChapterSelection);
  bindClick('btn-close-chapters-modal', () => {
    if (modals.chapters) closeModal(modals.chapters);
  });

  bindClick('btn-submit-answer', handleSubmitQcm);
  bindClick('btn-submit-croq', handleSubmitCroq);
  bindClick('btn-next-question', () => loadNextArenaQuestion());

  bindClick('btn-history-prev', () => window.navigateHistoryPrev?.());
  bindClick('btn-history-next', () => window.navigateHistoryNext?.());
  bindClick('btn-history-resume-action', () => window.resumeActiveDrill?.());

  bindClick('btn-continue-after-error', closeErrorModalAndContinue);
  bindClick('btn-close-error-modal', closeErrorModalAndContinue);

  const notebookSearchInput = document.getElementById('notebook-search-input');
  if (notebookSearchInput) {
    const debouncedSearch = debounce(() => renderNotebookUI(notebookSearchInput.value || ''), 200);
    notebookSearchInput.oninput = () => {
      const liveVal = notebookSearchInput.value || '';
      const clearBtn = document.getElementById('btn-clear-notebook-search');
      if (clearBtn) clearBtn.style.display = liveVal.trim().length > 0 ? 'inline-flex' : 'none';
      debouncedSearch();
    };
  }

  const notebookSortSelect = document.getElementById('notebook-sort-by');
  if (notebookSortSelect) {
    notebookSortSelect.onchange = (e) => {
      setNotebookSortBy(e.target.value);
      renderNotebookUI(notebookSearchInput?.value || '');
    };
  }

  bindClick('btn-toggle-sort-order', () => {
    toggleNotebookSortOrder();
    renderNotebookUI(notebookSearchInput?.value || '');
  });

  const btnViewChapter = document.getElementById('btn-view-mode-chapter');
  const btnViewFlat = document.getElementById('btn-view-mode-flat');
  if (btnViewChapter && btnViewFlat) {
    btnViewChapter.onclick = () => {
      setNotebookViewMode('chapter');
      btnViewChapter.classList.add('active');
      btnViewFlat.classList.remove('active');
      renderNotebookUI(notebookSearchInput?.value || '');
    };
    btnViewFlat.onclick = () => {
      setNotebookViewMode('flat');
      btnViewFlat.classList.add('active');
      btnViewChapter.classList.remove('active');
      renderNotebookUI(notebookSearchInput?.value || '');
    };
  }

  const notebookChapFilter = document.getElementById('notebook-chapter-filter');
  if (notebookChapFilter) {
    notebookChapFilter.onchange = (e) => {
      setNotebookSelectedChapter(e.target.value);
      renderNotebookUI(notebookSearchInput?.value || '');
    };
  }

  const chaptersSearchInput = document.getElementById('chapters-search-input');
  if (chaptersSearchInput) {
    chaptersSearchInput.oninput = (e) => {
      const filter = e.target.value.toLowerCase();
      const clearChapBtn = document.getElementById('btn-clear-chapters-search');
      if (clearChapBtn) clearChapBtn.style.display = filter.trim().length > 0 ? 'inline-flex' : 'none';
      document.querySelectorAll('.chapter-select-item').forEach(item => {
        const title = item.querySelector('span')?.textContent?.toLowerCase() || '';
        item.style.display = title.includes(filter) ? 'flex' : 'none';
      });
    };
  }

  bindClick('btn-header-google-login', openSyncModal);
  bindClick('btn-open-user-profile', openSyncModal);
  bindClick('btn-close-sync-modal', () => {
    if (modals.sync) closeModal(modals.sync);
  });

  const btnModalGoogleLogin = document.getElementById('btn-modal-google-login');
  if (btnModalGoogleLogin) {
    const defaultGoogleBtnHtml = `
      <svg class="google-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
      </svg>
      <span>Se connecter avec Google</span>
    `;

    btnModalGoogleLogin.onclick = async () => {
      if (!firebaseSyncService.hasConfig()) {
        const panel = document.getElementById('firebase-config-panel');
        if (panel) panel.style.display = 'flex';
        const chevron = document.getElementById('firebase-chevron');
        if (chevron) chevron.style.transform = 'rotate(180deg)';
        showAppToast('Veuillez renseigner les identifiants de votre projet Firebase dans le panneau ci-dessous pour connecter Google.', { type: 'warning' });
        return;
      }

      btnModalGoogleLogin.disabled = true;
      btnModalGoogleLogin.innerHTML = '<span>Connexion Google en cours...</span>';

      try {
        const res = await firebaseSyncService.signInWithGoogle();
        if (res && res.success && res.user) {
          updateDashboardUI();
          if (appState.currentView === 'notebook') renderNotebookUI(notebookSearchInput?.value || '');
          showAppToast(`✅ Bienvenue ${res.user.displayName || res.user.email} ! Progression synchronisée avec Google.`, { type: 'success' });
        } else if (res && !res.success && res.error) {
          showAppToast(`❌ ${res.error}`, { type: 'error' });
        }
      } catch (err) {
        console.error('Google login error:', err);
        showAppToast(`❌ ${err?.message || 'Erreur lors de la connexion Google.'}`, { type: 'error' });
      } finally {
        btnModalGoogleLogin.disabled = false;
        btnModalGoogleLogin.innerHTML = defaultGoogleBtnHtml;
      }
    };
  }

  const btnGoogleLogout = document.getElementById('btn-google-logout');
  if (btnGoogleLogout) {
    btnGoogleLogout.onclick = async () => {
      const ok = await showConfirmModal({
        title: 'Déconnexion Google',
        message: 'Voulez-vous vous déconnecter de votre compte Google sur cet appareil ? (Vos données locales restent conservées)',
        confirmLabel: 'Se déconnecter',
        isDanger: true
      });
      if (ok) {
        try {
          await firebaseSyncService.signOut();
          updateDashboardUI();
          showAppToast('Déconnecté du compte Google.');
        } catch (err) {
          showAppToast(`❌ ${err?.message || 'Échec de déconnexion.'}`, { type: 'error' });
        }
      }
    };
  }

  const btnFirestorePush = document.getElementById('btn-firestore-push');
  if (btnFirestorePush) {
    btnFirestorePush.onclick = async () => {
      btnFirestorePush.disabled = true;
      btnFirestorePush.innerHTML = '<span>Sauvegarde vers le Cloud...</span>';
      try {
        const res = await firebaseSyncService.pushToFirestore();
        if (res && res.success) {
          showAppToast('✅ Progression & notes de raisonnement sauvegardées sur Google Cloud !', { type: 'success' });
        } else {
          showAppToast('❌ ' + ((res && res.error) || 'Échec de sauvegarde'), { type: 'error' });
        }
      } catch (err) {
        console.error('Force push error:', err);
        showAppToast(`❌ ${err?.message || 'Échec de sauvegarde Cloud.'}`, { type: 'error' });
      } finally {
        btnFirestorePush.disabled = false;
        btnFirestorePush.innerHTML = '<i data-lucide="upload-cloud"></i> <span>Envoyer au Cloud</span>';
        refreshLucide(btnFirestorePush);
        updateModalLocalSummary();
      }
    };
  }

  const btnFirestorePull = document.getElementById('btn-firestore-pull');
  if (btnFirestorePull) {
    btnFirestorePull.onclick = async () => {
      btnFirestorePull.disabled = true;
      btnFirestorePull.innerHTML = '<span>Récupération du Cloud...</span>';
      try {
        const res = await firebaseSyncService.pullFromFirestore();
        if (res && res.success) {
          applyReadingPrefs();
          syncThemeToggleButton();
          updateDashboardUI();
          if (appState.currentView === 'notebook') renderNotebookUI(notebookSearchInput?.value || '');
          if (appState.currentView === 'stats') renderStatsUI();
          showAppToast('✅ Progression et notes récupérées et fusionnées avec succès depuis Google Cloud !', { type: 'success' });
        } else {
          showAppToast('❌ ' + ((res && res.error) || 'Échec de récupération'), { type: 'error' });
        }
      } catch (err) {
        console.error('Force pull error:', err);
        showAppToast(`❌ ${err?.message || 'Échec de récupération Cloud.'}`, { type: 'error' });
      } finally {
        btnFirestorePull.disabled = false;
        btnFirestorePull.innerHTML = '<i data-lucide="download-cloud"></i> <span>Récupérer du Cloud</span>';
        refreshLucide(btnFirestorePull);
        updateModalLocalSummary();
      }
    };
  }

  bindClick('btn-toggle-firebase-config', () => {
    const panel = document.getElementById('firebase-config-panel');
    if (!panel) return;
    const isHidden = panel.style.display === 'none';
    panel.style.display = isHidden ? 'flex' : 'none';
    const chevron = document.getElementById('firebase-chevron');
    if (chevron) chevron.style.transform = isHidden ? 'rotate(180deg)' : 'none';
  });

  bindClick('btn-save-firebase-config', () => {
    const config = {
      apiKey: document.getElementById('fb-api-key')?.value?.trim() || '',
      projectId: document.getElementById('fb-project-id')?.value?.trim() || '',
      authDomain: document.getElementById('fb-auth-domain')?.value?.trim() || '',
      appId: document.getElementById('fb-app-id')?.value?.trim() || ''
    };

    if (!config.apiKey || !config.projectId) {
      showAppToast("Veuillez renseigner au minimum la clé API et l'ID de projet Firebase.", { type: 'warning' });
      return;
    }

    firebaseSyncService.saveConfig(config);
    showAppToast('✅ Configuration Firebase enregistrée et initialisée ! Vous pouvez maintenant vous connecter avec Google.', { type: 'success' });
  });

  // Multi-module v3 Local Backup Export (wired in both Sync & Settings modals)
  bindClick('btn-export-json', appExportFullBackupFile);
  bindClick('btn-export-backup', appExportFullBackupFile);
  bindClick('btn-settings-export-backup', appExportFullBackupFile);

  // Multi-module v3 Local Backup Import trigger (wired in both Sync & Settings modals)
  const triggerFileImport = () => {
    const input = document.getElementById('file-import-input');
    if (input) {
      input.value = '';
      input.click();
    }
  };
  bindClick('btn-import-json', triggerFileImport);
  bindClick('btn-import-backup', triggerFileImport);
  bindClick('btn-settings-import-backup', triggerFileImport);

  const fileImportInput = document.getElementById('file-import-input');
  if (fileImportInput) {
    fileImportInput.onchange = (e) => {
      const file = e.target.files?.[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onerror = () => {
        fileImportInput.value = '';
        showAppToast('❌ Impossible de lire ce fichier de sauvegarde.', { type: 'error' });
      };
      reader.onload = async (event) => {
        const rawText = String(event?.target?.result || '');
        fileImportInput.value = '';

        let parsed;
        try {
          parsed = JSON.parse(rawText);
        } catch {
          showAppToast('❌ Fichier JSON invalide ou corrompu.', { type: 'error' });
          return;
        }

        const isValidV3 = Boolean(parsed && typeof parsed === 'object' && parsed.version === 3 && parsed.modules && typeof parsed.modules === 'object');
        const isValidLegacy = Boolean(parsed && typeof parsed === 'object' && !Array.isArray(parsed) && (
          (parsed.stats && typeof parsed.stats === 'object') ||
          Array.isArray(parsed.queue) ||
          Array.isArray(parsed.reasoningNotes)
        ));

        if (!isValidV3 && !isValidLegacy) {
          showAppToast('❌ Format de sauvegarde PédiaDrill non reconnu.', { type: 'error' });
          return;
        }

        const previewMsg = appBuildBackupPreviewMessage(parsed);
        const confirmed = await showConfirmModal({
          title: 'Restaurer la sauvegarde ?',
          message: previewMsg,
          confirmLabel: 'Restaurer et fusionner',
          cancelLabel: 'Annuler',
          isDanger: false
        });

        if (!confirmed) return;

        const res = typeof queueEngine.importFullBackup === 'function'
          ? queueEngine.importFullBackup(parsed)
          : { success: queueEngine.importState(rawText), version: 2, modulesRestored: 1, notesRestored: 0 };

        if (res && res.success) {
          if (studyTracker && typeof studyTracker.reloadForModule === 'function') {
            studyTracker.reloadForModule();
          }
          if (lessonTracker && typeof lessonTracker.reloadForModule === 'function') {
            lessonTracker.reloadForModule();
          }

          // Rehydrate restored UI preferences immediately
          try {
            if (typeof localStorage !== 'undefined') {
              const savedTheme = localStorage.getItem('pedia_theme');
              const savedFont = localStorage.getItem('pedia_font_size');
              const savedGoal = localStorage.getItem('pedia_custom_daily_goal');
              const savedGestures = localStorage.getItem('pedia_quick_gestures_enabled');
              setReadingPrefs({
                theme: savedTheme === 'light' || savedTheme === 'dark' ? savedTheme : undefined,
                fontSize: savedFont === 'sm' || savedFont === 'md' || savedFont === 'lg' ? savedFont : undefined
              });
              setCustomDailyGoal(savedGoal);
              if (savedGestures !== null) {
                setQuickGesturesEnabled(savedGestures !== 'false');
              }
            }
          } catch {}
          syncThemeToggleButton();

          resetArenaSessionState();
          firebaseSyncService.triggerAutoPush(true);
          updateDashboardUI();
          updateArenaDailyBadge();
          updateModalLocalSummary();
          renderLessonTrackerUI();

          if (appState.currentView === 'notebook') {
            renderNotebookUI(notebookSearchInput?.value || '');
          } else if (appState.currentView === 'stats') {
            renderStatsUI();
          } else if (appState.currentView === 'arena') {
            loadNextArenaQuestion();
          }

          if (modals.sync && modals.sync.style.display === 'flex') closeModal(modals.sync);
          if (modals.settings && modals.settings.style.display === 'flex') closeModal(modals.settings);

          showAppToast(
            `✅ Sauvegarde restaurée (${res.modulesRestored || 1} module(s), ${res.notesRestored || 0} fiche(s) IA) !`,
            { type: 'success' }
          );
        } else {
          showAppToast(`❌ ${(res && res.error) || 'Échec de la restauration JSON.'}`, { type: 'error' });
        }
      };
      reader.readAsText(file);
    };
  }

  const versionBadgeEl = document.getElementById('settings-current-app-version');
  if (versionBadgeEl && typeof CURRENT_APP_VERSION !== 'undefined') {
    versionBadgeEl.textContent = `v${CURRENT_APP_VERSION}`;
  }

  bindClick('btn-open-settings', () => openSettingsModal());
  bindClick('btn-close-settings-modal', () => {
    if (modals.settings) closeModal(modals.settings);
  });

  const geminiKeyInput = document.getElementById('settings-gemini-key');
  if (geminiKeyInput) {
    geminiKeyInput.oninput = (e) => updateGeminiKeyCounterBadge(e.target.value);
  }

  const toggleMaskBtn = document.getElementById('btn-toggle-gemini-key-mask');
  if (toggleMaskBtn && geminiKeyInput) {
    toggleMaskBtn.onclick = () => {
      const masked = geminiKeyInput.classList.toggle('is-masked');
      toggleMaskBtn.innerHTML = masked
        ? '<i data-lucide="eye" style="width:13px;height:13px;"></i> <span>Afficher les clés</span>'
        : '<i data-lucide="eye-off" style="width:13px;height:13px;"></i> <span>Masquer les clés</span>';
      refreshLucide(toggleMaskBtn);
    };
  }

  const clearGeminiKeysBtn = document.getElementById('btn-clear-gemini-keys');
  if (clearGeminiKeysBtn) {
    clearGeminiKeysBtn.onclick = () => {
      if (geminiKeyInput) geminiKeyInput.value = '';
      geminiService.setApiKey('');
      updateGeminiKeyCounterBadge('');
      try {
        localStorage.setItem('pedia_settings_updated_at', String(Date.now()));
      } catch {}
      firebaseSyncService.pushProfileToFirestore();
      if (testResultBox) {
        testResultBox.style.display = 'block';
        testResultBox.style.borderColor = 'rgba(16,185,129,0.45)';
        testResultBox.innerHTML = '<div style="color:var(--emerald);font-weight:700;">✅ Anciennes clés locales effacées ! L’application utilise désormais automatiquement le Cloud sécurisé Vercel.</div>';
      }
      showAppToast('✅ Clés locales effacées — mode Cloud sécurisé Vercel actif !', { type: 'success' });
    };
  }

  const testGeminiBtn = document.getElementById('btn-test-gemini-connection');
  const testResultBox = document.getElementById('settings-gemini-test-result');
  if (testGeminiBtn) {
    testGeminiBtn.onclick = async () => {
      const candidateRaw = geminiKeyInput ? geminiKeyInput.value.trim() : '';
      testGeminiBtn.disabled = true;
      testGeminiBtn.innerHTML = '<i data-lucide="loader" class="spin" style="width:13px;height:13px;"></i> <span>Test en cours...</span>';
      refreshLucide(testGeminiBtn);

      if (testResultBox) {
        testResultBox.style.display = 'block';
        testResultBox.style.borderColor = 'rgba(0,212,255,0.35)';
        testResultBox.style.color = 'var(--text-main)';
        testResultBox.textContent = 'Purge des quarantaines et vérification en direct auprès de Google Gemini...';
      }

      try {
        const report = await geminiService.testConnection(candidateRaw);
        if (testResultBox) {
          const lines = [];
          if (report.ok && report.firstWorking) {
            testResultBox.style.borderColor = 'rgba(16,185,129,0.45)';
            lines.push(`<div style="color:var(--emerald);font-weight:700;margin-bottom:4px;">✅ Connexion IA opérationnelle — ${escapeHtml(report.firstWorking.source)} (${escapeHtml(report.firstWorking.model)}, ${report.firstWorking.latencyMs} ms)</div>`);
          } else {
            testResultBox.style.borderColor = 'rgba(244,63,94,0.45)';
            lines.push('<div style="color:var(--rose);font-weight:700;margin-bottom:4px;">❌ Aucune clé ou connexion IA active n’a répondu</div>');
          }

          for (const kr of (report.keyReports || [])) {
            const icon = kr.ok ? '🟢' : '🔴';
            lines.push(`<div>${icon} <strong>${escapeHtml(kr.alias)}</strong> : ${escapeHtml(kr.detail)}</div>`);
          }
          if (report.proxyReport) {
            const pIcon = report.proxyReport.ok ? '🟢' : (report.proxyReport.unconfigured ? '⚪' : '🔴');
            lines.push(`<div>${pIcon} <strong>Cloud Vercel</strong> : ${escapeHtml(report.proxyReport.detail)}</div>`);
          }
          if (report.ok && candidateRaw) {
            lines.push('<div style="margin-top:4px;color:var(--text-dim);">💡 Pensez à cliquer sur <strong>Enregistrer</strong> en bas pour sauvegarder vos clés.</div>');
          }
          testResultBox.innerHTML = lines.join('');
        }
      } catch (err) {
        if (testResultBox) {
          testResultBox.style.borderColor = 'rgba(244,63,94,0.45)';
          testResultBox.innerHTML = `<div style="color:var(--rose);font-weight:700;">❌ Échec du test : ${escapeHtml(String(err?.message || err))}</div>`;
        }
      } finally {
        testGeminiBtn.disabled = false;
        testGeminiBtn.innerHTML = '<i data-lucide="activity" style="width:13px;height:13px;"></i> <span>Tester la connexion IA</span>';
        refreshLucide(testGeminiBtn);
      }
    };
  }

  const examDateInput = document.getElementById('settings-exam-date');
  if (examDateInput) {
    examDateInput.oninput = (e) => updateSettingsCountdownPreview(e.target.value);
  }

  bindClick('btn-clear-exam-date', () => {
    if (examDateInput) examDateInput.value = '';
    updateSettingsCountdownPreview('');
  });

  const clinicalModeSelect = document.getElementById('settings-clinical-mode-select');
  if (clinicalModeSelect) {
    clinicalModeSelect.onchange = (e) => {
      setClinicalModePreference(e.target.value);
    };
  }

  const translateToggleBtn = document.getElementById('btn-toggle-translate-enabled');
  if (translateToggleBtn) {
    translateToggleBtn.onclick = () => {
      const nextState = !isHighlightTranslateEnabled();
      setHighlightTranslateEnabled(nextState);
      if (!nextState) {
        closeSelectionTranslatePopover();
      }
      try {
        localStorage.setItem('pedia_settings_updated_at', String(Date.now()));
      } catch {}
      firebaseSyncService.pushProfileToFirestore();
      showAppToast(
        nextState
          ? '🌐 Traduction au surlignage activée.'
          : '🔇 Traduction au surlignage désactivée.',
        { type: nextState ? 'success' : 'info', durationMs: 2200 }
      );
    };
  }

  const translateLangSelect = document.getElementById('settings-translate-lang');
  if (translateLangSelect) {
    translateLangSelect.onchange = (e) => {
      setHighlightTranslateLang(e.target.value);
    };
  }

  const quickGesturesToggleBtn = document.getElementById('btn-toggle-quick-gestures');
  if (quickGesturesToggleBtn) {
    quickGesturesToggleBtn.onclick = () => {
      const nextState = !isQuickGesturesEnabled();
      setQuickGesturesEnabled(nextState);
      try {
        localStorage.setItem('pedia_settings_updated_at', String(Date.now()));
      } catch {}
      firebaseSyncService.pushProfileToFirestore();
      showAppToast(
        nextState
          ? '⚡ Gestes rapides souris/tactile activés.'
          : '🔇 Gestes rapides souris/tactile désactivés.',
        { type: nextState ? 'success' : 'info', durationMs: 2200 }
      );
    };
  }

  bindClick('btn-save-settings', () => {
    const rawKeyInput = document.getElementById('settings-gemini-key')?.value?.trim() || '';
    geminiService.setApiKey(rawKeyInput);
    updateGeminiKeyCounterBadge(rawKeyInput);

    if (examDateInput) {
      setExamDate(examDateInput.value);
    }

    if (clinicalModeSelect) {
      setClinicalModePreference(clinicalModeSelect.value);
    } else {
      getClinicalModePreference();
    }

    const themeSelect = document.getElementById('settings-theme-select');
    const fontSizeSelect = document.getElementById('settings-font-size-select');
    if (themeSelect || fontSizeSelect) {
      const nextTheme = themeSelect ? resolveSelectedTheme(themeSelect.value) : undefined;
      const nextFontSize = fontSizeSelect ? fontSizeSelect.value : undefined;
      setReadingPrefs({ theme: nextTheme, fontSize: nextFontSize });
      syncThemeToggleButton();
    }

    const dailyGoalModeSelect = document.getElementById('settings-daily-goal-mode');
    const dailyGoalValueInput = document.getElementById('settings-daily-goal-value');
    if (dailyGoalModeSelect) {
      if (dailyGoalModeSelect.value === 'custom') {
        const parsedGoal = Number(dailyGoalValueInput?.value || 60);
        setCustomDailyGoal(Number.isFinite(parsedGoal) && parsedGoal >= 10 ? parsedGoal : 60);
      } else {
        setCustomDailyGoal(null);
      }
    }

    const syncGeminiChk = document.getElementById('settings-sync-gemini-keys');
    if (syncGeminiChk) {
      setSyncGeminiKeysPreference(Boolean(syncGeminiChk.checked));
    }

    if (translateLangSelect) {
      setHighlightTranslateLang(translateLangSelect.value);
    }
    setHighlightTranslateEnabled(isHighlightTranslateEnabled());

    try {
      localStorage.setItem('pedia_settings_updated_at', String(Date.now()));
    } catch {}

    firebaseSyncService.pushProfileToFirestore();

    const keyCount = geminiService.getKeyCount();
    const keyInfo = keyCount > 0 ? `${keyCount} clé${keyCount > 1 ? 's' : ''} Gemini` : 'Aucune clé Gemini';
    showAppToast(`✅ Paramètres enregistrés (${keyInfo}) !`, { type: 'success' });
    if (modals.settings) closeModal(modals.settings);

    updateDashboardUI();
    updateArenaDailyBadge();
    if (appState.currentView === 'stats') renderStatsUI();
  });

  bindClick('btn-check-updates-manual', () => {
    updateService?.checkForUpdates(true);
  });

  bindClick('btn-close-update-modal', () => {
    if (updateService) updateService.closeUpdateModal();
    else if (modals.update) closeModal(modals.update);
  });

  bindClick('btn-update-later', () => {
    if (updateService) updateService.closeUpdateModal();
    else if (modals.update) closeModal(modals.update);
  });

  // Safe, state-aware modal backdrop click handler (never blindly hides #modal-error or active exam)
  window.onclick = (e) => {
    const mMap = getDomModals();
    const target = e.target;
    if (!target) return;

    if (mMap.error && target === mMap.error) {
      closeErrorModalAndContinue();
      return;
    }
    if (mMap.clinicalSummary && target === mMap.clinicalSummary) {
      window.closeClinicalCaseSummaryModal?.();
      return;
    }
    if (mMap.examSim && target === mMap.examSim) {
      if (typeof closeExamSimModal === 'function') closeExamSimModal();
      else closeModal(mMap.examSim);
      return;
    }
    if (mMap.searchBank && target === mMap.searchBank) {
      if (typeof closeSearchBankModal === 'function') closeSearchBankModal();
      else closeModal(mMap.searchBank);
      return;
    }
    if (mMap.confirm && target === mMap.confirm) {
      resolvePendingConfirmModal(false);
      return;
    }
    if (mMap.update && target === mMap.update) {
      if (updateService && typeof updateService.closeUpdateModal === 'function') {
        updateService.closeUpdateModal();
      } else {
        closeModal(mMap.update);
      }
      return;
    }

    const simpleBackdropModals = [
      mMap.chapters,
      mMap.sync,
      mMap.settings,
      mMap.shortcuts,
      mMap.manualLesson
    ];
    for (const m of simpleBackdropModals) {
      if (m && target === m) {
        closeModal(m);
        return;
      }
    }
  };
}

// ============================================================================
// KEYBOARD SHORTCUTS
// ============================================================================
export function setupKeyboardShortcuts() {
  if (_appGlobalListenersBound || typeof window === 'undefined') return;
  _appGlobalListenersBound = true;

  window.addEventListener('keydown', (e) => {
    const keyLower = typeof e.key === 'string' ? e.key.toLowerCase() : '';

    // 1. Ctrl+K / Cmd+K -> Global Question Bank Search
    if ((e.ctrlKey || e.metaKey) && !e.altKey && keyLower === 'k') {
      const confirmEl = document.getElementById('modal-app-confirm');
      if (confirmEl && confirmEl.style.display === 'flex') return;
      if (typeof isExamSimActive === 'function' && isExamSimActive()) return;
      e.preventDefault();
      if (typeof openSearchBankModal === 'function') openSearchBankModal();
      return;
    }

    // 2. Ctrl+Enter / Cmd+Enter inside CROQ textarea -> Evaluate CROQ
    if ((e.ctrlKey || e.metaKey) && !e.altKey && e.key === 'Enter') {
      const activeEl = document.activeElement;
      if (activeEl && activeEl.id === 'arena-croq-input') {
        e.preventDefault();
        if (isQuestionTransitionCooldownActive()) {
          return;
        }
        handleSubmitCroq();
        return;
      }
    }

    // 3. Never fire single-key shortcuts when Ctrl/Meta/Alt modifiers are pressed (protects Ctrl+C, Ctrl+A, etc.)
    if (e.ctrlKey || e.metaKey || e.altKey) {
      return;
    }

    // 4. Confirm modal: handled by uiDialogs.js openModal (danger-safe); block background shortcuts
    const confirmModal = document.getElementById('modal-app-confirm');
    if (confirmModal && confirmModal.style.display === 'flex') {
      return;
    }

    // 5. Lightbox modal
    const lightboxModal = document.getElementById('media-lightbox-modal');
    if (lightboxModal && lightboxModal.style.display === 'flex') {
      if (e.key === 'Escape') {
        e.preventDefault();
        window.closeMediaLightbox?.();
      }
      return;
    }

    // 6. Error modal: Enter or Escape closes cleanly; Space scrolls normally (NEVER dismisses!)
    const modals = getDomModals();
    if (modals.error && modals.error.style.display === 'flex') {
      if (e.key === 'Enter' || e.key === 'Escape') {
        e.preventDefault();
        closeErrorModalAndContinue();
      }
      return;
    }

    // 7. Clinical Case Summary modal: Enter or Escape closes; Space scrolls normally
    if (modals.clinicalSummary && modals.clinicalSummary.style.display === 'flex') {
      if (e.key === 'Enter' || e.key === 'Escape') {
        e.preventDefault();
        window.closeClinicalCaseSummaryModal?.();
      }
      return;
    }

    // 8. Any other modal open -> let openModal's own Escape/Tab handlers handle it, block Arena shortcuts
    if (isAnyModalOpen()) {
      return;
    }

    // 9. AI Chatbox open: Escape closes chatbox; block Arena single-key shortcuts while open
    if (appCheckAiChatboxOpen()) {
      if (e.key === 'Escape') {
        e.preventDefault();
        appCloseAiChatbox();
      }
      return;
    }

    // 10. Ignore single-key shortcuts while typing in inputs, textareas, selects, or editable zones
    const activeEl = document.activeElement;
    const activeTag = activeEl && activeEl.tagName ? activeEl.tagName.toLowerCase() : '';
    if (activeTag === 'input' || activeTag === 'textarea' || activeTag === 'select' || (activeEl && activeEl.isContentEditable)) {
      return;
    }

    // 11. Global '?' shortcut -> Keyboard Shortcuts Cheatsheet
    if (e.key === '?') {
      e.preventDefault();
      openShortcutsModal();
      return;
    }

    // 12. Arena-specific keyboard shortcuts
    if (appState.currentView === 'arena') {
      const isScrollClinical = Boolean(
        appState.isClinicalRunActive &&
        appState.clinicalRunState &&
        appState.clinicalRunState.mode === 'scroll'
      );

      // Always-available Arena tool shortcuts
      if (keyLower === 'z') {
        e.preventDefault();
        appToggleZenMode();
        return;
      }
      if (keyLower === 't') {
        e.preventDefault();
        appToggleAiChatbox();
        return;
      }
      if (keyLower === 'h') {
        e.preventDefault();
        if (typeof toggleArenaChapterSpoiler === 'function') toggleArenaChapterSpoiler();
        return;
      }
      if (keyLower === 'f') {
        e.preventDefault();
        if (typeof toggleCurrentQuestionFlag === 'function') toggleCurrentQuestionFlag();
        return;
      }
      if (e.key === 'E') {
        e.preventDefault();
        if (typeof toggleArenaMediaSpoiler === 'function') toggleArenaMediaSpoiler();
        return;
      }

      // Clinical case sub-question navigation (sequential & scroll modes)
      if (appState.isClinicalRunActive && appState.clinicalRunState) {
        if (appState.clinicalRunState.mode === 'sequential') {
          if (e.key === 'ArrowLeft') {
            e.preventDefault();
            window.navClinicalSequentialStep?.(-1);
            return;
          }
          if (e.key === 'ArrowRight') {
            e.preventDefault();
            window.navClinicalSequentialStep?.(1);
            return;
          }
        } else if (appState.clinicalRunState.mode === 'scroll') {
          if (e.key === 'ArrowLeft') {
            e.preventDefault();
            window.navClinicalScrollStep?.(-1);
            return;
          }
          if (e.key === 'ArrowRight') {
            e.preventDefault();
            window.navClinicalScrollStep?.(1);
            return;
          }
        }
      }

      // Disable single-question history / QCM / snooze shortcuts during scroll clinical mode
      if (isScrollClinical) {
        return;
      }

      if (e.key === 'ArrowLeft') {
        if (appState.historyCursor >= 0) {
          const histEntry = appState.answeredHistory[appState.historyCursor];
          if (histEntry?.type === 'clinical_case' && (histEntry.activeSubIndex || 0) > 0) {
            e.preventDefault();
            window.navClinicalSequentialStep?.(-1);
            return;
          }
        }
        if (appState.answeredHistory.length > 0 && appState.historyCursor < appState.answeredHistory.length - 1) {
          e.preventDefault();
          window.navigateHistoryPrev?.();
          return;
        }
      } else if (e.key === 'ArrowRight') {
        if (appState.historyCursor >= 0) {
          const histEntry = appState.answeredHistory[appState.historyCursor];
          if (histEntry?.type === 'clinical_case' && Array.isArray(histEntry.subQuestions) && (histEntry.activeSubIndex || 0) < histEntry.subQuestions.length - 1) {
            e.preventDefault();
            window.navClinicalSequentialStep?.(1);
            return;
          }
          e.preventDefault();
          window.navigateHistoryNext?.();
          return;
        }
      }

      if (appState.historyCursor >= 0) {
        if (e.key === 'Enter') {
          e.preventDefault();
          window.resumeActiveDrill?.();
        }
        return;
      }

      if (['1', '2', '3', '4', '5'].includes(e.key)) {
        e.preventDefault();
        selectOptionByIndex(parseInt(e.key, 10) - 1);
      } else if (['a', 'b', 'c', 'd'].includes(keyLower)) {
        e.preventDefault();
        const idx = keyLower.charCodeAt(0) - 97;
        selectOptionByIndex(idx);
      } else if (e.key === 'e') {
        const hasOptionE = Boolean(
          !appState.isCurrentQuestionAnswered &&
          appState.currentQuestion &&
          !appState.currentQuestion.is_croq &&
          Array.isArray(appState.currentQuestion.options) &&
          appState.currentQuestion.options.length >= 5
        );
        e.preventDefault();
        if (hasOptionE) {
          selectOptionByIndex(4);
        } else if (typeof toggleArenaMediaSpoiler === 'function') {
          toggleArenaMediaSpoiler();
        }
      } else if (keyLower === 's') {
        if (!appState.isCurrentQuestionAnswered) {
          e.preventDefault();
          window.snoozeCurrentQuestionForToday?.();
        }
      } else if (e.key === 'Enter') {
        const focusedBtn = activeEl && typeof activeEl.closest === 'function' ? activeEl.closest('button, a') : null;
        const isPrimaryDrillBtn = focusedBtn && [
          'btn-submit-answer',
          'btn-next-question',
          'btn-submit-croq'
        ].includes(focusedBtn.id);
        if (focusedBtn && !isPrimaryDrillBtn) {
          return;
        }
        e.preventDefault();
        const successBanner = document.getElementById('arena-success-banner');
        const submitBtn = document.getElementById('btn-submit-answer');
        const croqBtn = document.getElementById('btn-submit-croq');
        if (successBanner && successBanner.style.display !== 'none' && successBanner.style.display !== '') {
          loadNextArenaQuestion();
        } else {
          const isAdvancingClinical = Boolean(
            appState.isClinicalRunActive &&
            appState.clinicalRunState?.mode === 'sequential' &&
            appState.clinicalRunState.cardEvaluations?.[appState.currentQuestion?.uid]
          );
          if (submitBtn && submitBtn.style.display !== 'none' && !submitBtn.disabled) {
            if (!isAdvancingClinical && isQuestionTransitionCooldownActive()) {
              return;
            }
            handleSubmitQcm();
          } else if (croqBtn && croqBtn.style.display !== 'none' && !croqBtn.disabled) {
            if (!isAdvancingClinical && isQuestionTransitionCooldownActive()) {
              return;
            }
            handleSubmitCroq();
          }
        }
      }
    }
  });
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }
}
