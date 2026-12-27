// ============================================================================
// Dashboard, Sélecteur de Modules, Paramètres & Synchronisation Google UI
// ============================================================================
import {
  appState,
  getDatasetForModule,
  queueEngine,
  getClinicalModePreference,
  setClinicalModePreference,
  getDomModals,
  navigateToView,
  resetArenaSessionState,
  getReadingPrefs,
  setReadingPrefs,
  getCustomDailyGoal,
  setCustomDailyGoal,
  isQuickGesturesEnabled,
  setQuickGesturesEnabled
} from '../state/appState.js';
import {
  getActiveModuleId,
  setActiveModuleId,
  getActiveModule,
  getAllYearsWithModules,
  getExamDate,
  getExamCountdown
} from '../services/moduleCatalog.js';
import { geminiService } from '../services/gemini.js';
import { studyTracker } from '../services/studyTracker.js';
import { lessonTracker } from '../services/lessonTracker.js';
import { formatNumber, escapeHtml } from '../utils/formatters.js';
import {
  refreshLucide,
  showAppToast,
  showConfirmModal,
  openModal,
  closeModal
} from '../utils/uiDialogs.js';
import {
  isHighlightTranslateEnabled,
  setHighlightTranslateEnabled,
  getHighlightTranslateLang,
  setHighlightTranslateLang
} from '../services/translateService.js';
import { loadNextArenaQuestion, loadAiExplanationsCache } from './arenaView.js';
import {
  renderNotebookUI,
  resetNotebookViewFilters,
  setNotebookStatusFilter
} from './notebookView.js';
import { renderStatsUI } from './statsView.js';
import { resetLessonViewFilters } from './lessonView.js';

const DASH_ONBOARDING_DISMISSED_KEY = 'pedia_onboarding_dismissed';
const DASH_THEME_MODE_KEY = 'pedia_theme_mode';

let dashListenersBound = false;

export function resolveSelectedTheme(rawMode) {
  if (rawMode === 'light' || rawMode === 'dark') {
    try { localStorage.setItem(DASH_THEME_MODE_KEY, rawMode); } catch {}
    return rawMode;
  }
  if (rawMode === 'system') {
    try { localStorage.setItem(DASH_THEME_MODE_KEY, 'system'); } catch {}
    const prefersLight = typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-color-scheme: light)').matches;
    return prefersLight ? 'light' : 'dark';
  }
  return getReadingPrefs().theme || 'dark';
}

export function syncThemeToggleButton() {
  if (typeof document === 'undefined') return;
  const btn = document.getElementById('btn-toggle-theme');
  if (!btn) return;
  const currentTheme = getReadingPrefs().theme || 'dark';
  const isLight = currentTheme === 'light';
  btn.innerHTML = `<i data-lucide="${isLight ? 'moon' : 'sun'}"></i>`;
  btn.setAttribute('aria-label', isLight ? 'Passer au thème sombre clinique' : 'Passer au thème clair médical');
  btn.title = isLight ? 'Passer en thème sombre' : 'Passer en thème clair';
  refreshLucide(btn);
}

export function updateModalLocalSummary() {
  const summaryEl = document.getElementById('sync-local-summary');
  if (!summaryEl) return;
  const metrics = queueEngine.getDashboardMetrics();
  const notesCount = queueEngine.getRawReasoningNotes().length;
  summaryEl.textContent = `${metrics.masteredCount} maîtrisées • ${notesCount} note${notesCount > 1 ? 's' : ''} IA`;
}

export function updateGoogleAccountUI(status, detail, user, lastSyncText) {
  const btnHeaderLogin = document.getElementById('btn-header-google-login');
  const badgeUserProfile = document.getElementById('btn-open-user-profile');
  const headerAvatar = document.getElementById('header-user-avatar');
  const headerName = document.getElementById('header-user-name');

  const cardDisconnected = document.getElementById('google-disconnected-card');
  const cardConnected = document.getElementById('google-connected-card');
  const modalAvatar = document.getElementById('modal-user-avatar');
  const modalName = document.getElementById('modal-user-name');
  const modalEmail = document.getElementById('modal-user-email');

  const defaultAvatar = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%2310b981'><circle cx='12' cy='8' r='4'/><path d='M20 21a8 8 0 0 0-16 0'/></svg>";

  if (user) {
    if (btnHeaderLogin) btnHeaderLogin.style.display = 'none';
    if (badgeUserProfile) badgeUserProfile.style.display = 'inline-flex';

    const avatarUrl = user.photoURL || defaultAvatar;
    const firstName = user.displayName ? user.displayName.split(' ')[0] : (user.email ? user.email.split('@')[0] : 'Google');

    if (headerAvatar) headerAvatar.src = avatarUrl;
    if (headerName) headerName.textContent = firstName;

    if (cardDisconnected) cardDisconnected.style.display = 'none';
    if (cardConnected) cardConnected.style.display = 'flex';
    if (modalAvatar) modalAvatar.src = avatarUrl;
    if (modalName) modalName.textContent = user.displayName || 'Utilisateur Google';
    if (modalEmail) modalEmail.textContent = user.email || '';
  } else {
    if (btnHeaderLogin) btnHeaderLogin.style.display = 'inline-flex';
    if (badgeUserProfile) badgeUserProfile.style.display = 'none';

    if (cardDisconnected) cardDisconnected.style.display = 'flex';
    if (cardConnected) cardConnected.style.display = 'none';
  }

  const modalStatus = document.getElementById('sync-status-msg');
  if (modalStatus) {
    const accountTag = user ? `[${user.email || 'Google'}]` : '[Non connecté]';
    modalStatus.textContent = detail ? `${lastSyncText} • ${accountTag} (${detail})` : `${lastSyncText} • ${accountTag}`;
  }

  updateModalLocalSummary();
  updateDashboardOnboardingCard();

  const headerEl = typeof document !== 'undefined' ? document.querySelector?.('.app-header') : null;
  if (headerEl) refreshLucide(headerEl);
  const syncModalEl = typeof document !== 'undefined' ? document.getElementById('modal-sync') : null;
  if (syncModalEl) refreshLucide(syncModalEl);
}

export function setupFirebaseService() {
  const fbService = appState.firebaseSyncService;
  if (!fbService) return;
  fbService.init();

  const cfg = fbService.getSavedConfig();
  if (cfg) {
    const keyEl = document.getElementById('fb-api-key');
    const projEl = document.getElementById('fb-project-id');
    const authEl = document.getElementById('fb-auth-domain');
    const appEl = document.getElementById('fb-app-id');
    if (keyEl && cfg.apiKey) keyEl.value = cfg.apiKey;
    if (projEl && cfg.projectId) projEl.value = cfg.projectId;
    if (authEl && cfg.authDomain) authEl.value = cfg.authDomain;
    if (appEl && cfg.appId) appEl.value = cfg.appId;
  }
}

export function getExamCountdownMetrics(totalIterationsRequired) {
  const cd = getExamCountdown();
  let daysLeft = 28;
  let examDateStr = 'Non définie';

  if (cd.hasDate) {
    examDateStr = cd.shortFormattedDate || (cd.dateString ? cd.dateString.split('-').reverse().slice(0, 2).join('/') : cd.formattedDate);
    if (cd.isToday || cd.isExpired) {
      daysLeft = 1;
    } else {
      daysLeft = Math.max(1, cd.daysRemaining);
    }
  }

  const autoDailyIterations = Math.ceil(Math.max(0, totalIterationsRequired) / daysLeft);
  const customGoal = typeof getCustomDailyGoal === 'function' ? getCustomDailyGoal() : null;
  const isCustomGoal = Boolean(customGoal && customGoal > 0);
  const dailyIterationsRequired = isCustomGoal ? customGoal : autoDailyIterations;

  return {
    examDateStr,
    shortFormattedDate: examDateStr,
    fullFormattedDate: cd.formattedDate || examDateStr,
    daysLeft: cd.hasDate ? (cd.isToday ? 0 : cd.daysRemaining) : null,
    effectiveDaysLeft: daysLeft,
    dailyIterationsRequired,
    autoDailyIterations,
    customDailyGoal: isCustomGoal ? customGoal : null,
    isCustomGoal,
    isToday: cd.isToday,
    isExpired: cd.isExpired,
    hasDate: cd.hasDate,
    rawCountdown: cd
  };
}

export function updateArenaDailyBadge() {
  const dailyBadge = document.getElementById('arena-daily-pill');
  if (!dailyBadge) return;
  const metrics = queueEngine.getDashboardMetrics();
  const countdown = getExamCountdownMetrics(metrics.totalIterationsRequired);
  const todayTracker = queueEngine.getTodayTracker();
  const jText = countdown.hasDate
    ? (countdown.isToday ? 'Jour J' : `J-${countdown.daysLeft}`)
    : (countdown.isCustomGoal ? 'Fixe' : 'Obj.');
  dailyBadge.innerHTML = `<i data-lucide="target" style="width:12px;height:12px;display:inline;"></i> <span>${todayTracker.count}/${countdown.dailyIterationsRequired} auj. (${jText})</span>`;
  refreshLucide(dailyBadge);
}

export function updateActiveModuleBadge() {
  const activePill = document.getElementById('settings-active-module-pill');
  const mod = getActiveModule();
  if (activePill && mod) {
    activePill.textContent = `${mod.title} (${mod.yearNumber || 5}ème Année)`;
  }
}

export function updateSettingsCountdownPreview(dateStr) {
  const previewBadge = document.getElementById('settings-countdown-preview');
  const previewText = document.getElementById('settings-countdown-preview-text');
  if (!previewBadge || !previewText) return;

  if (!dateStr || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    previewBadge.className = 'exam-countdown-preview-badge';
    previewText.textContent = 'Date non définie';
    return;
  }

  const now = new Date();
  const todayUtc = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const [yr, mo, dy] = dateStr.split('-').map(n => parseInt(n, 10));
  const examUtc = Date.UTC(yr, mo - 1, dy);
  const diffDays = Math.round((examUtc - todayUtc) / 86400000);

  if (diffDays === 0) {
    previewBadge.className = 'exam-countdown-preview-badge today';
    previewText.textContent = "Jour J ! (Aujourd'hui)";
  } else if (diffDays < 0) {
    previewBadge.className = 'exam-countdown-preview-badge expired';
    previewText.textContent = `Examen passé (+${Math.abs(diffDays)} j)`;
  } else {
    previewBadge.className = 'exam-countdown-preview-badge';
    previewText.textContent = `⏳ J-${diffDays} jours restants`;
  }
}

export function updateAiServiceStatusUI(health = null) {
  const badge = document.getElementById('settings-ai-status-badge');
  const summary = document.getElementById('settings-ai-status-summary');
  if (!badge && !summary) return;

  if (!health) {
    if (badge) {
      badge.textContent = 'Vérification...';
      badge.className = 'ai-status-pill is-checking';
    }
    if (summary) {
      summary.textContent = 'Géré automatiquement côté serveur sécurisé — aucune clé API requise sur cet appareil.';
    }
    return;
  }

  if (health.ok) {
    if (badge) {
      badge.textContent = 'En ligne';
      badge.className = 'ai-status-pill is-online';
    }
    if (summary) {
      const modelTxt = health.activeModel ? ` • Modèle actif : ${health.activeModel}` : '';
      const poolTxt = health.keyCount > 1 ? ` • ${health.healthyKeyCount || health.keyCount}/${health.keyCount} slots actifs` : '';
      summary.textContent = `Service Cloud PédiaDrill opérationnel${modelTxt}${poolTxt}.`;
    }
  } else {
    if (badge) {
      badge.textContent = health.status === 'offline' ? 'Hors-ligne' : 'Indisponible';
      badge.className = 'ai-status-pill is-offline';
    }
    if (summary) {
      summary.textContent = health.detail || 'Service IA momentanément indisponible.';
    }
  }
}

export function switchActiveModule(moduleId, fromRemote = false) {
  const mod = setActiveModuleId(moduleId);
  const nextDataset = getDatasetForModule(mod.id);

  // Lazy-load externalized module dataset if not yet in memory (Web / PWA / Capacitor)
  if (
    (!nextDataset || !Array.isArray(nextDataset.questions) || nextDataset.questions.length === 0) &&
    typeof window !== 'undefined' &&
    typeof window.ensureModuleDatasetLoaded === 'function'
  ) {
    if (typeof showAppToast === 'function') {
      showAppToast(`⏳ Chargement de la banque ${mod.title}...`, { duration: 2200 });
    }
    window.ensureModuleDatasetLoaded(mod.id).then((loaded) => {
      if (loaded) {
        switchActiveModule(mod.id, fromRemote);
      } else if (typeof showAppToast === 'function') {
        showAppToast(`Impossible de charger le module ${mod.title} hors-ligne.`, { type: 'error' });
      }
    });
    return;
  }

  // Module switch hygiene: reset active Arena/clinical/chat session state cleanly
  resetArenaSessionState();
  const arenaChatbox = typeof document !== 'undefined' ? document.getElementById('arena-ai-chatbox') : null;
  const arenaAiBtn = typeof document !== 'undefined' ? document.getElementById('btn-arena-ai-chat') : null;
  if (arenaChatbox) arenaChatbox.style.display = 'none';
  if (arenaAiBtn) arenaAiBtn.classList.remove('is-active');

  appState.activeDataset = nextDataset;
  appState.allQuestions = nextDataset.questions;
  appState.allChapters = nextDataset.chapters;
  appState.questionsMap = new Map(appState.allQuestions.map(q => [q.uid, q]));
  appState.chaptersMap = new Map(appState.allChapters.map(c => [c.id, c]));

  queueEngine.switchModule(appState.allQuestions, appState.allChapters, mod.id);
  if (studyTracker && typeof studyTracker.reloadForModule === 'function') {
    studyTracker.reloadForModule();
  }
  if (lessonTracker && typeof lessonTracker.reloadForModule === 'function') {
    lessonTracker.reloadForModule();
  }

  const fbService = appState.firebaseSyncService;
  if (fbService) {
    if (fromRemote) {
      fbService.setupModuleListener(mod.id);
    } else {
      fbService.switchListeningModule(mod.id);
    }
  }

  resetLessonViewFilters(mod.id);
  resetNotebookViewFilters();

  if (typeof loadAiExplanationsCache === 'function') {
    appState.aiExplanationsCache = loadAiExplanationsCache();
  }

  const headerSubtitle = typeof document !== 'undefined' ? document.querySelector?.('.brand-subtitle') : null;
  if (headerSubtitle) {
    headerSubtitle.textContent = `${mod.title} • Répétition Espacée & Raisonnement IA`;
  }

  const chatTutorTitle = document.getElementById('chatbox-tutor-title');
  if (chatTutorTitle) {
    chatTutorTitle.textContent = `Tuteur IA ${mod.title}`;
  }

  const lightboxImg = document.getElementById('media-lightbox-img');
  if (lightboxImg) {
    lightboxImg.alt = `Iconographie ${mod.title} HD`;
  }

  updateActiveModuleBadge();
  renderModuleSelectorUI();
  updateDashboardUI();
  updateArenaDailyBadge();

  if (appState.currentView === 'arena') {
    loadNextArenaQuestion();
  } else if (appState.currentView === 'notebook') {
    renderNotebookUI();
  } else if (appState.currentView === 'stats') {
    renderStatsUI();
  }

  showAppToast(`✅ Module ${mod.title} activé ! (${appState.allQuestions.length} QCM)`, { type: 'success' });
}

export function renderModuleSelectorUI() {
  const container = document.getElementById('settings-years-accordion');
  if (!container) return;

  const yearsData = getAllYearsWithModules();
  const activeModuleId = getActiveModuleId();
  const availableModuleNames = yearsData
    .flatMap(y => y.modules)
    .filter(m => m.available)
    .map(m => m.title);

  let html = '';
  yearsData.forEach(y => {
    const hasActive = y.modules.some(m => m.id === activeModuleId);
    const isOpen = hasActive || y.year === 5;

    html += `
      <div class="year-accordion-item ${isOpen ? 'open' : ''} ${hasActive ? 'has-active' : ''}" data-year-id="${escapeHtml(String(y.id))}">
        <button type="button" class="year-accordion-trigger" data-year-toggle="${escapeHtml(String(y.id))}" aria-expanded="${isOpen ? 'true' : 'false'}">
          <div class="year-trigger-left">
            <div class="year-number-badge">${y.year}</div>
            <div>
              <div class="year-title-text">${escapeHtml(y.title)}</div>
              <div class="year-meta-text">${y.modules.length} modules • ${y.coursesCount} cours • ${formatNumber(y.qcmCount)} QCM</div>
            </div>
          </div>
          <div class="year-trigger-right">
            ${hasActive ? '<span class="module-card-badge available active-badge" style="font-size:0.65rem;">Actif</span>' : ''}
            <i data-lucide="chevron-down" class="year-chevron-icon"></i>
          </div>
        </button>

        <div class="year-accordion-content">
          <div class="modules-grid-container">
    `;

    y.modules.forEach(m => {
      const isAvailable = m.available;
      const isActive = m.id === activeModuleId;

      if (isAvailable) {
        html += `
          <div class="module-card available ${isActive ? 'active' : ''}" role="button" tabindex="0" aria-pressed="${isActive ? 'true' : 'false'}" data-module-select="${escapeHtml(m.id)}" title="Module actif et disponible">
            <div class="module-card-header">
              <span class="module-card-badge available ${isActive ? 'active-badge' : ''}">
                ${isActive ? '✓ Actif' : 'Disponible'}
              </span>
              <i data-lucide="${isActive ? 'check-circle' : 'book-open'}" style="width:14px;height:14px;color:${isActive ? 'var(--emerald)' : 'var(--cyan)'};"></i>
            </div>
            <div class="module-card-title">${escapeHtml(m.title)}</div>
            <div class="module-card-stats">
              <span><i data-lucide="file-text" style="width:11px;height:11px;"></i> ${m.courses} cours</span>
              <span>•</span>
              <span><i data-lucide="help-circle" style="width:11px;height:11px;"></i> ${formatNumber(m.qcm)} QCM</span>
            </div>
          </div>
        `;
      } else {
        html += `
          <div class="module-card skeleton-disabled" role="button" tabindex="0" aria-disabled="true" data-module-locked="${escapeHtml(m.id)}" data-module-title="${escapeHtml(m.title)}" title="Module en cours de numérisation (QCM à venir)">
            <div class="module-card-header">
              <span class="module-card-badge soon">Bientôt</span>
              <i data-lucide="lock" style="width:12px;height:12px;color:var(--text-dim);"></i>
            </div>
            <div class="module-card-title">${escapeHtml(m.title)}</div>
            <div class="module-card-stats">
              <span><i data-lucide="file-text" style="width:11px;height:11px;"></i> ${m.courses} cours</span>
              <span>•</span>
              <span><i data-lucide="help-circle" style="width:11px;height:11px;"></i> ${formatNumber(m.qcm)} QCM</span>
            </div>
          </div>
        `;
      }
    });

    html += `
          </div>
        </div>
      </div>
    `;
  });

  container.innerHTML = html;

  container.querySelectorAll('[data-year-toggle]').forEach(trigger => {
    trigger.onclick = (e) => {
      e.preventDefault();
      const item = trigger.closest('.year-accordion-item');
      if (item) {
        const nowOpen = item.classList.toggle('open');
        trigger.setAttribute('aria-expanded', nowOpen ? 'true' : 'false');
        refreshLucide(item);
      }
    };
  });

  container.querySelectorAll('[data-module-select]').forEach(card => {
    const activateModule = (e) => {
      e.preventDefault();
      const modId = card.getAttribute('data-module-select');
      try {
        switchActiveModule(modId);
      } catch (err) {
        showAppToast(err.message, { type: 'error' });
      }
    };
    card.onclick = activateModule;
    card.onkeydown = (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        activateModule(e);
      }
    };
  });

  container.querySelectorAll('[data-module-locked]').forEach(card => {
    const notifyLocked = (e) => {
      e.preventDefault();
      const modTitle = card.getAttribute('data-module-title') || 'Ce module';
      card.classList.remove('module-shake');
      void card.offsetWidth;
      card.classList.add('module-shake');
      const availText = availableModuleNames.length > 0 ? availableModuleNames.join(', ') : 'Pédiatrie';
      showAppToast(`🔒 ${modTitle} : questions en cours de numérisation. Disponibles : ${availText}.`);
    };
    card.onclick = notifyLocked;
    card.onkeydown = (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        notifyLocked(e);
      }
    };
  });

  refreshLucide(container);
}

const COMPACT_MODULE_LABELS = {
  pediatrie: 'Pédiatrie',
  locomoteur_5: 'Locomoteur',
  gynecologie_5: 'Gynéco-Obst.',
  urologie_nephro_5: 'Uro-Néphro',
  endocrinologie_5: 'Endocrino',
  psychiatrie: 'Psychiatrie'
};

function getCompactModuleLabel(mod) {
  if (!mod) return '';
  if (COMPACT_MODULE_LABELS[mod.id]) return COMPACT_MODULE_LABELS[mod.id];
  return String(mod.title || '')
    .split('&')[0]
    .split('(')[0]
    .split(' - ')[0]
    .trim();
}

export function renderDashboardExamBanner(countdown, _metrics) {
  const container = document.getElementById('dashboard-exam-banner-container');
  if (!container) return;

  const activeMod = getActiveModule();
  const activeModId = getActiveModuleId();
  const modTitle = activeMod ? activeMod.title : 'Pédiatrie';
  const activeYearNumber = activeMod ? (activeMod.yearNumber || 5) : 5;
  const yearTitle = `${activeYearNumber}ème Année`;

  const activeYearData = getAllYearsWithModules().find(y => y.year === activeYearNumber);
  const yearModules = activeYearData ? activeYearData.modules : [];

  let dateText = '';
  if (countdown.hasDate) {
    const daysInfo = countdown.isToday ? '• Jour J !' : (countdown.isExpired ? '• Passé' : `• J-${countdown.daysLeft}`);
    dateText = `Date d'examen : <strong>${escapeHtml(countdown.fullFormattedDate)}</strong> <span class="header-date-badge">${daysInfo}</span>`;
  } else if (countdown.isCustomGoal) {
    dateText = `Objectif fixe : <strong>${formatNumber(countdown.customDailyGoal)} QCM/j</strong> • <em>Définir la date d'examen</em>`;
  } else {
    dateText = `Aucune date d'examen définie • <em>Cliquer pour fixer la date</em>`;
  }

  const pillsHtml = yearModules.map(m => {
    const isActive = m.id === activeModId;
    const isAvailable = Boolean(m.available);
    const shortLabel = getCompactModuleLabel(m);
    const titleAttr = isAvailable
      ? `Activer le module ${m.title}`
      : `${m.title} — En cours de numérisation`;
    return `
      <button type="button" class="dash-mod-pill ${isActive ? 'active' : ''}${isAvailable ? '' : ' is-unavailable'}" data-dash-module="${escapeHtml(m.id)}" aria-pressed="${isActive ? 'true' : 'false'}" ${isAvailable ? '' : 'disabled aria-disabled="true"'} title="${escapeHtml(titleAttr)}">
        <span>${escapeHtml(shortLabel)}</span>
      </button>
    `;
  }).join('');

  container.innerHTML = `
    <div class="dashboard-module-header is-non-nested">
      <div class="module-header-left">
        <div class="module-header-title-row">
          <i data-lucide="book-open" class="module-header-icon"></i>
          <h2 class="module-header-name">${escapeHtml(modTitle)}</h2>
          <span class="module-header-year-pill">${escapeHtml(yearTitle)}</span>
        </div>
        <button type="button" class="module-header-date-sub" id="btn-banner-open-settings" style="background:none;border:none;padding:2px 0;text-align:left;cursor:pointer;font:inherit;color:inherit;" title="Modifier la date d'examen ou l'objectif quotidien">
          <i data-lucide="calendar" style="width:13px;height:13px;color:var(--text-dim);flex-shrink:0;"></i>
          <span class="module-header-date-text">${dateText}</span>
        </button>
      </div>
      <div class="module-header-right">
        <div class="dashboard-module-pills" id="dashboard-module-pills" role="group" aria-label="Changer de module actif">
          ${pillsHtml}
        </div>
        <button type="button" class="btn-change-module-pill" id="btn-open-module-catalog" title="Ouvrir le cursus complet (1ère à 6ème année) et les paramètres">
          <i data-lucide="sliders-horizontal" style="width:13px;height:13px;"></i>
          <span>Cursus</span>
        </button>
      </div>
    </div>
  `;

  const dateBtn = document.getElementById('btn-banner-open-settings');
  if (dateBtn) {
    dateBtn.onclick = () => {
      openSettingsModal({ focusSelector: '#settings-exam-date' });
    };
  }

  const catalogBtn = document.getElementById('btn-open-module-catalog');
  if (catalogBtn) {
    catalogBtn.onclick = () => {
      openSettingsModal();
    };
  }

  const pillsWrap = document.getElementById('dashboard-module-pills');
  if (pillsWrap && typeof pillsWrap.querySelectorAll === 'function') {
    pillsWrap.querySelectorAll('[data-dash-module]:not([disabled])').forEach(btn => {
      btn.onclick = () => {
        const targetId = btn.getAttribute('data-dash-module');
        if (!targetId || targetId === getActiveModuleId()) return;
        try {
          switchActiveModule(targetId);
        } catch (err) {
          showAppToast(err.message || 'Impossible de changer de module.', { type: 'error' });
        }
      };
    });
  }

  refreshLucide(container);
}

export function updateDashboardOnboardingCard() {
  const card = document.getElementById('dashboard-onboarding-card');
  if (!card) return;

  let dismissed = false;
  try {
    dismissed = typeof localStorage !== 'undefined' && localStorage.getItem(DASH_ONBOARDING_DISMISSED_KEY) === '1';
  } catch {}

  const hasExamDate = Boolean(getExamDate());
  const isGoogleSignedIn = Boolean(appState.firebaseSyncService && appState.firebaseSyncService.user);

  const allComplete = hasExamDate && isGoogleSignedIn;
  if (dismissed || allComplete) {
    card.style.display = 'none';
    return;
  }

  card.style.display = 'flex';

  const applyStepState = (id, done, doneLabel, todoLabel) => {
    const btn = document.getElementById(id);
    if (!btn) return;
    btn.classList.toggle('is-done', done);
    btn.setAttribute('aria-pressed', done ? 'true' : 'false');
    const span = btn.querySelector?.('span');
    if (span) {
      span.textContent = done ? `✓ ${doneLabel}` : todoLabel;
    }
  };

  applyStepState('btn-onboard-exam-date', hasExamDate, "Date d'examen configurée", "Fixer la date d'examen");
  applyStepState('btn-onboard-sync', isGoogleSignedIn, 'Google Cloud connecté', 'Synchroniser Google Cloud');
}

export function updateDashboardDrillModes(metrics = null) {
  const container = document.getElementById('dashboard-drill-modes');
  const counts = typeof queueEngine.getDrillModeCounts === 'function'
    ? queueEngine.getDrillModeCounts()
    : { all: metrics?.queueLength || 0, mistakes: 0, flagged: 0, clinical: 0, croq: 0, unseen: 0 };
  const activeMode = queueEngine.activeDrillMode || 'all';

  if (container && typeof container.querySelectorAll === 'function') {
    const pills = container.querySelectorAll('.drill-mode-pill[data-mode]');
    pills.forEach(pill => {
      const mode = pill.getAttribute('data-mode');
      const count = counts[mode] || 0;
      const isActive = mode === activeMode;
      pill.classList.toggle('active', isActive);
      pill.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      pill.classList.toggle('is-empty', mode !== 'all' && count === 0);

      const countEl = pill.querySelector?.(`[data-mode-count="${mode}"]`) || pill.querySelector?.('.drill-mode-count');
      if (countEl) {
        countEl.textContent = formatNumber(count);
      }
    });
  }

  return counts;
}

export function updateDashboardPrimaryCta(metrics = null, modeCounts = null) {
  const ctaBtn = document.getElementById('btn-start-random') || document.getElementById('btn-launch-arena');
  if (!ctaBtn) return;
  const labelSpan = ctaBtn.querySelector?.('span');
  if (!labelSpan) return;

  const m = metrics || queueEngine.getDashboardMetrics();
  const activeMode = queueEngine.activeDrillMode || 'all';
  const totalChaps = Array.isArray(appState.allChapters) ? appState.allChapters.length : 0;
  const isFilteredChaps = m.selectedChaptersCount > 0 && m.selectedChaptersCount < totalChaps;
  const hasModeCount = activeMode !== 'all' && activeMode !== 'custom' && modeCounts && typeof modeCounts[activeMode] === 'number';
  const qCount = hasModeCount
    ? modeCounts[activeMode]
    : (Array.isArray(queueEngine.queue) ? queueEngine.queue.length : (m.queueLength || 0));
  const formattedCount = formatNumber(qCount);

  if (qCount === 0) {
    if (activeMode !== 'all') {
      const fallbackTotal = modeCounts ? (modeCounts.all || 0) : m.remainingDistinctQuestions;
      labelSpan.textContent = fallbackTotal > 0
        ? `Aucune question dans ce filtre (0 Q)`
        : `Programme maîtrisé ! (0 Q)`;
    } else {
      labelSpan.textContent = `Programme maîtrisé ! (0 Q)`;
    }
    return;
  }

  switch (activeMode) {
    case 'mistakes':
      labelSpan.textContent = `Driller mes fautes (${formattedCount} Q)`;
      break;
    case 'flagged':
      labelSpan.textContent = `Réviser mes favoris (${formattedCount} Q)`;
      break;
    case 'clinical':
      labelSpan.textContent = `Cas Cliniques (${formattedCount} Q)`;
      break;
    case 'croq':
      labelSpan.textContent = `Entraînement CROQ (${formattedCount} Q)`;
      break;
    case 'unseen':
      labelSpan.textContent = `Questions inédites (${formattedCount} Q)`;
      break;
    case 'custom':
      labelSpan.textContent = `Driller ma sélection (${formattedCount} Q)`;
      break;
    default:
      labelSpan.textContent = isFilteredChaps
        ? `Driller ${m.selectedChaptersCount} cours sélectionné${m.selectedChaptersCount > 1 ? 's' : ''} (${formattedCount} Q)`
        : `Lancer le Grand Mix (${formattedCount} Q)`;
      break;
  }
}

export function setupDashboardEventListeners() {
  if (dashListenersBound || typeof document === 'undefined') return;
  dashListenersBound = true;

  // 1. Targeted drill mode pills
  const drillModesEl = document.getElementById('dashboard-drill-modes');
  if (drillModesEl) {
    drillModesEl.onclick = (e) => {
      const pill = e.target && typeof e.target.closest === 'function'
        ? e.target.closest('.drill-mode-pill[data-mode]')
        : null;
      if (!pill) return;
      const mode = pill.getAttribute('data-mode');
      if (!mode) return;

      const counts = typeof queueEngine.getDrillModeCounts === 'function'
        ? queueEngine.getDrillModeCounts()
        : null;
      if (mode !== 'all' && counts && (counts[mode] || 0) === 0) {
        const emptyMessages = {
          mistakes: 'Aucune question en erreur active dans les cours sélectionnés.',
          flagged: 'Aucune question épinglée (À revoir) dans les cours sélectionnés.',
          clinical: 'Aucun cas clinique restant dans les cours sélectionnés.',
          croq: 'Aucune question CROQ restante dans les cours sélectionnés.',
          unseen: 'Toutes les questions de votre sélection ont déjà été vues !'
        };
        showAppToast(emptyMessages[mode] || 'Aucune question disponible pour ce mode.', { type: 'info' });
        return;
      }

      queueEngine.initSession(queueEngine.selectedChapterIds, { mode, preserveTimestamp: true });
      updateDashboardUI();
      appState.firebaseSyncService?.triggerAutoPush?.();
    };
  }

  // 2. Onboarding checklist actions
  const btnOnboardExam = document.getElementById('btn-onboard-exam-date');
  if (btnOnboardExam) {
    btnOnboardExam.onclick = () => openSettingsModal({ focusSelector: '#settings-exam-date' });
  }
  const btnOnboardSync = document.getElementById('btn-onboard-sync');
  if (btnOnboardSync) {
    btnOnboardSync.onclick = () => {
      if (typeof window !== 'undefined' && typeof window.openSyncModal === 'function') {
        window.openSyncModal();
      } else {
        const modals = getDomModals();
        if (modals.sync) openModal(modals.sync);
      }
    };
  }
  const btnDismissOnboarding = document.getElementById('btn-dismiss-onboarding');
  if (btnDismissOnboarding) {
    btnDismissOnboarding.onclick = () => {
      try { localStorage.setItem(DASH_ONBOARDING_DISMISSED_KEY, '1'); } catch {}
      const card = document.getElementById('dashboard-onboarding-card');
      if (card) card.style.display = 'none';
    };
  }

  // 3. Clickable Dashboard Sub-Stats deep links
  const btnStatMistakes = document.getElementById('btn-dash-stat-mistakes');
  if (btnStatMistakes) {
    btnStatMistakes.onclick = () => {
      if (typeof setNotebookStatusFilter === 'function') {
        setNotebookStatusFilter('unmastered');
      }
      navigateToView('notebook');
    };
  }
  const btnStatMastered = document.getElementById('btn-dash-stat-mastered');
  if (btnStatMastered) {
    btnStatMastered.onclick = () => navigateToView('stats');
  }
  const btnStatAssimilation = document.getElementById('btn-dash-stat-assimilation');
  if (btnStatAssimilation) {
    btnStatAssimilation.onclick = () => navigateToView('stats');
  }

  // 4. Settings live controls (theme, font-size, daily goal mode, reset progress)
  const themeSelect = document.getElementById('settings-theme-select');
  if (themeSelect) {
    themeSelect.onchange = (e) => {
      const resolved = resolveSelectedTheme(e.target.value);
      setReadingPrefs({ theme: resolved });
      syncThemeToggleButton();
    };
  }

  const fontSizeSelect = document.getElementById('settings-font-size-select');
  if (fontSizeSelect) {
    fontSizeSelect.onchange = (e) => {
      setReadingPrefs({ fontSize: e.target.value });
    };
  }

  const dailyGoalModeSelect = document.getElementById('settings-daily-goal-mode');
  const dailyGoalValueInput = document.getElementById('settings-daily-goal-value');
  if (dailyGoalModeSelect) {
    dailyGoalModeSelect.onchange = (e) => {
      const isCustom = e.target.value === 'custom';
      if (dailyGoalValueInput) {
        dailyGoalValueInput.style.display = isCustom ? 'inline-block' : 'none';
        if (isCustom && (!dailyGoalValueInput.value || Number(dailyGoalValueInput.value) < 10)) {
          dailyGoalValueInput.value = String(getCustomDailyGoal() || 60);
        }
      }
    };
  }

  const btnResetProgress = document.getElementById('btn-settings-reset-progress');
  if (btnResetProgress) {
    btnResetProgress.onclick = async () => {
      const activeMod = getActiveModule();
      const modTitle = activeMod ? activeMod.title : 'ce module';
      const confirmed = await showConfirmModal({
        title: `Réinitialiser ${modTitle} (2ème tour) ?`,
        message: `Toutes les progressions de maîtrise, fautes actives et reports du module ${modTitle} seront remis à zéro pour démarrer un 2ème tour complet. Votre Carnet de Raisonnement IA et votre historique d'étude sont conservés.`,
        confirmLabel: 'Réinitialiser le module',
        cancelLabel: 'Annuler',
        isDanger: true
      });
      if (!confirmed) return;

      queueEngine.resetSessionProgress();
      resetArenaSessionState();
      appState.firebaseSyncService?.triggerAutoPush?.(true);
      updateDashboardUI();
      updateArenaDailyBadge();
      updateModalLocalSummary();
      if (appState.currentView === 'arena') {
        loadNextArenaQuestion();
      } else if (appState.currentView === 'stats') {
        renderStatsUI();
      }
      const modals = getDomModals();
      if (modals.settings) closeModal(modals.settings);
      showAppToast(`🔄 Progression de ${modTitle} réinitialisée — bon 2ème tour !`, { type: 'success' });
    };
  }
}

export function openSettingsModal(options = {}) {
  const testResultBox = document.getElementById('settings-ai-test-result');
  if (testResultBox) {
    testResultBox.style.display = 'none';
    testResultBox.innerHTML = '';
  }

  // Vérification légère non bloquante de l'état du service IA serveur (/api/ai)
  updateAiServiceStatusUI(null);
  if (geminiService && typeof geminiService.checkServiceHealth === 'function') {
    geminiService.checkServiceHealth()
      .then((health) => updateAiServiceStatusUI(health))
      .catch(() => updateAiServiceStatusUI({ ok: false, status: 'unavailable', detail: 'Service IA momentanément indisponible.' }));
  }

  const examDateInput = document.getElementById('settings-exam-date');
  const savedDate = getExamDate();
  if (examDateInput) {
    examDateInput.value = savedDate;
    updateSettingsCountdownPreview(savedDate);
  }

  const clinicalModeSelect = document.getElementById('settings-clinical-mode-select');
  if (clinicalModeSelect) {
    const curMode = getClinicalModePreference();
    clinicalModeSelect.value = curMode;
    const badgeEl = document.getElementById('settings-clinical-mode-badge');
    if (badgeEl) badgeEl.textContent = curMode === 'scroll' ? 'Déroulant' : 'Séquentiel';
  }

  const prefs = getReadingPrefs();
  const themeSelect = document.getElementById('settings-theme-select');
  if (themeSelect) {
    let savedMode = prefs.theme || 'dark';
    try {
      if (typeof localStorage !== 'undefined' && localStorage.getItem(DASH_THEME_MODE_KEY) === 'system') {
        savedMode = 'system';
      }
    } catch {}
    themeSelect.value = savedMode;
  }

  const fontSizeSelect = document.getElementById('settings-font-size-select');
  if (fontSizeSelect) {
    fontSizeSelect.value = prefs.fontSize || 'md';
  }

  const customGoal = getCustomDailyGoal();
  const dailyGoalModeSelect = document.getElementById('settings-daily-goal-mode');
  const dailyGoalValueInput = document.getElementById('settings-daily-goal-value');
  if (dailyGoalModeSelect) {
    dailyGoalModeSelect.value = customGoal ? 'custom' : 'auto';
  }
  if (dailyGoalValueInput) {
    dailyGoalValueInput.value = String(customGoal || 60);
    dailyGoalValueInput.style.display = customGoal ? 'inline-block' : 'none';
  }

  setHighlightTranslateEnabled(isHighlightTranslateEnabled());
  setHighlightTranslateLang(getHighlightTranslateLang());
  setQuickGesturesEnabled(isQuickGesturesEnabled());

  updateActiveModuleBadge();
  renderModuleSelectorUI();

  const modals = getDomModals();
  if (modals.settings) {
    const focusSelector = options && typeof options.focusSelector === 'string' ? options.focusSelector : null;
    openModal(modals.settings, { initialFocusSelector: focusSelector });
    refreshLucide(modals.settings);
    if (focusSelector && typeof modals.settings.querySelector === 'function') {
      const targetEl = modals.settings.querySelector(focusSelector);
      if (targetEl && typeof targetEl.scrollIntoView === 'function') {
        try {
          targetEl.scrollIntoView({ block: 'center', behavior: 'auto' });
        } catch {}
      }
    }
  }
}

export function updateDashboardUI() {
  const metrics = queueEngine.getDashboardMetrics();
  const countdown = getExamCountdownMetrics(metrics.totalIterationsRequired);

  const elRem = document.getElementById('stat-remaining-questions');
  const elIter = document.getElementById('stat-required-iterations');
  const elMast = document.getElementById('stat-mastered-count');
  const elMist = document.getElementById('stat-mistakes-count');
  const elPct = document.getElementById('stat-progress-pct');

  if (elRem) elRem.textContent = formatNumber(metrics.remainingDistinctQuestions);
  if (elIter) elIter.textContent = formatNumber(metrics.totalIterationsRequired);
  if (elMast) elMast.textContent = formatNumber(metrics.masteredCount);
  if (elMist) elMist.textContent = formatNumber(metrics.totalMistakes);
  if (elPct) elPct.textContent = `${metrics.progressPct}%`;

  const badgeCountdown = document.getElementById('badge-exam-countdown');
  if (badgeCountdown) {
    if (countdown.hasDate) {
      if (countdown.isToday) {
        badgeCountdown.textContent = "⏳ Jour J • Examen aujourd'hui";
      } else if (countdown.isExpired) {
        badgeCountdown.textContent = `⏳ Examen passé (+${Math.abs(countdown.daysLeft)} j)`;
      } else {
        badgeCountdown.textContent = `⏳ J-${countdown.daysLeft} • Examen ${countdown.examDateStr}`;
      }
    } else if (countdown.isCustomGoal) {
      badgeCountdown.textContent = `🎯 Objectif fixe : ${formatNumber(countdown.customDailyGoal)}/j`;
    } else {
      badgeCountdown.textContent = '⏳ Estimation par défaut (28 j)';
    }
  }

  renderDashboardExamBanner(countdown, metrics);
  updateDashboardOnboardingCard();

  const dailyTargetEl = document.getElementById('stat-daily-target');
  if (dailyTargetEl) {
    dailyTargetEl.textContent = formatNumber(countdown.dailyIterationsRequired);
  }

  const todayTracker = queueEngine.getTodayTracker();
  const todayDoneEl = document.getElementById('stat-today-done');
  if (todayDoneEl) {
    todayDoneEl.textContent = formatNumber(todayTracker.count);
  }

  const todayGoalEl = document.getElementById('stat-today-goal');
  if (todayGoalEl) {
    todayGoalEl.textContent = `${formatNumber(countdown.dailyIterationsRequired)} requises`;
  }

  const todayPctEl = document.getElementById('stat-today-pct');
  const todayFillEl = document.getElementById('daily-progress-fill');
  const pct = countdown.dailyIterationsRequired > 0
    ? Math.min(100, Math.round((todayTracker.count / countdown.dailyIterationsRequired) * 100))
    : 100;

  if (todayPctEl) todayPctEl.textContent = `${pct}%`;
  if (todayFillEl) todayFillEl.style.width = `${pct}%`;

  const poolInfoEl = document.getElementById('badge-pool-info');
  if (poolInfoEl) poolInfoEl.textContent = `Sur ${formatNumber(metrics.totalPoolCount)}`;

  const remainingDescEl = document.getElementById('stat-remaining-desc');
  if (remainingDescEl) {
    remainingDescEl.textContent = `Questions distinctes à éliminer sur l'ensemble des ${appState.allChapters.length} cours`;
  }

  const iterationsDescEl = document.getElementById('stat-iterations-desc');
  if (iterationsDescEl) {
    if (countdown.isCustomGoal) {
      iterationsDescEl.textContent = countdown.hasDate
        ? `Objectif quotidien personnalisé (${formatNumber(countdown.customDailyGoal)} QCM/j) • Examen prévu le ${countdown.examDateStr}.`
        : `Objectif quotidien personnalisé (${formatNumber(countdown.customDailyGoal)} QCM/j).`;
    } else if (countdown.hasDate) {
      iterationsDescEl.textContent = `Réponses justes cumulées pour tout nettoyer (programme complet) avant le ${countdown.examDateStr}.`;
    } else {
      iterationsDescEl.textContent = `Estimation par défaut (28 j) — définissez votre date d'examen dans les paramètres pour une cadence exacte.`;
    }
  }

  const cadenceWrapEl = document.getElementById('metric-sub-target-cadence');
  if (cadenceWrapEl) {
    const subLabel = cadenceWrapEl.querySelector?.('.sub-target-label');
    if (subLabel) {
      subLabel.textContent = countdown.isCustomGoal ? 'OBJECTIF FIXE / JOUR' : 'À FAIRE PAR JOUR';
    }
    if (countdown.isCustomGoal) {
      cadenceWrapEl.title = `Objectif quotidien fixe défini dans les paramètres (${countdown.customDailyGoal} QCM/jour)`;
    } else if (countdown.hasDate) {
      cadenceWrapEl.title = `Cadence calculée automatiquement pour éliminer tous les QCM avant le ${countdown.examDateStr}`;
    } else {
      cadenceWrapEl.title = `Estimation par défaut sur 28 jours — définissez votre date d'examen dans les paramètres`;
    }
  }

  const chaptersBtnLabel = document.getElementById('btn-chapters-label');
  if (chaptersBtnLabel) {
    if (metrics.selectedChaptersCount === 0 || metrics.selectedChaptersCount === appState.allChapters.length) {
      chaptersBtnLabel.textContent = `Tous les cours (${appState.allChapters.length})`;
    } else {
      chaptersBtnLabel.textContent = `${metrics.selectedChaptersCount} cours sélectionné${metrics.selectedChaptersCount > 1 ? 's' : ''} (${metrics.queueLength} QCM en file)`;
    }
  }

  const modeCounts = updateDashboardDrillModes(metrics);
  updateDashboardPrimaryCta(metrics, modeCounts);

  const snoozedCount = queueEngine.getSnoozedCountToday();
  const snoozedAlert = document.getElementById('dashboard-snoozed-alert');
  const snoozedText = document.getElementById('dashboard-snoozed-text');
  if (snoozedAlert) {
    if (snoozedCount > 0) {
      snoozedAlert.style.display = 'flex';
      if (snoozedText) {
        snoozedText.textContent = `${snoozedCount} question${snoozedCount > 1 ? 's' : ''} reportée${snoozedCount > 1 ? 's' : ''} à demain`;
      }
    } else {
      snoozedAlert.style.display = 'none';
    }
  }

  const notesCount = queueEngine.getRawReasoningNotes().length;
  const badgeEl = document.getElementById('notebook-count-badge');
  if (badgeEl) badgeEl.textContent = notesCount;
}
