// Update Management Service for PédiaDrill
// Checks GitHub Releases for new APK versions, notifies the user, and triggers safe direct download.
import { sanitizeUrl } from '../utils/formatters.js';
import { showAppToast, openModal, closeModal } from '../utils/uiDialogs.js';

export const CURRENT_APP_VERSION = '1.8.0';
export const GITHUB_REPO = 'lkmqji/qcm-p-diatrie';
export const GITHUB_API_URL = `https://api.github.com/repos/${GITHUB_REPO}/releases/latest`;
export const UPDATE_CHECK_INTERVAL_MS = 4 * 60 * 60 * 1000; // 4 hours auto-check cooldown
export const UPDATE_FETCH_TIMEOUT_MS = 10000; // 10s network timeout
export const LAST_CHECK_KEY = 'pedia_last_update_check_ts';

const ALLOWED_UPDATE_HOSTS = [
  'github.com',
  'objects.githubusercontent.com',
  'release-assets.githubusercontent.com'
];

function validateUpdateUrl(candidate) {
  if (!candidate || typeof candidate !== 'string') return '';
  if (typeof sanitizeUrl === 'function') {
    return sanitizeUrl(candidate, {
      allowRelative: false,
      allowDataImage: false,
      allowedHosts: ALLOWED_UPDATE_HOSTS
    });
  }
  try {
    const parsed = new URL(candidate.trim());
    if (parsed.protocol !== 'https:') return '';
    const host = parsed.hostname.toLowerCase();
    const ok = ALLOWED_UPDATE_HOSTS.some(h => host === h || host.endsWith(`.${h}`));
    return ok ? parsed.toString() : '';
  } catch {
    return '';
  }
}

export class UpdateService {
  constructor() {
    this.currentVersion = CURRENT_APP_VERSION;
    this.latestRelease = null;
    this.isChecking = false;
  }

  /**
   * Compare two semantic versions (e.g. "1.3.1" vs "1.3.0" or "v1.4" vs "1.3.0")
   * Returns:
   *   1 if v1 > v2
   *  -1 if v1 < v2
   *   0 if v1 === v2
   */
  compareVersions(v1, v2) {
    if (!v1 || !v2) return 0;
    const clean = v => String(v).trim().replace(/^[vV]/, '');
    const parts1 = clean(v1).split('.').map(n => parseInt(n, 10) || 0);
    const parts2 = clean(v2).split('.').map(n => parseInt(n, 10) || 0);

    const maxLength = Math.max(parts1.length, parts2.length);
    for (let i = 0; i < maxLength; i++) {
      const p1 = parts1[i] || 0;
      const p2 = parts2[i] || 0;
      if (p1 > p2) return 1;
      if (p1 < p2) return -1;
    }
    return 0;
  }

  /**
   * Check GitHub API for the latest release
   * @param {boolean} manual Whether this check was triggered manually by user
   */
  async checkForUpdates(manual = false) {
    if (this.isChecking) return;

    const now = Date.now();
    if (!manual) {
      try {
        const lastCheck = parseInt(localStorage.getItem(LAST_CHECK_KEY) || '0', 10);
        if (now - lastCheck < UPDATE_CHECK_INTERVAL_MS) {
          return; // Skipped, cooldown active
        }
      } catch (e) {
        // Ignore localStorage error
      }
    }

    this.isChecking = true;
    this.updateStatusText('Vérification en cours...', true);

    const controller = typeof AbortController === 'function' ? new AbortController() : null;
    const timeoutId = controller ? setTimeout(() => controller.abort(), UPDATE_FETCH_TIMEOUT_MS) : null;

    try {
      const response = await fetch(GITHUB_API_URL, {
        headers: {
          'Accept': 'application/vnd.github.v3+json'
        },
        signal: controller ? controller.signal : undefined
      });

      if (response.status === 404) {
        try { localStorage.setItem(LAST_CHECK_KEY, String(now)); } catch {}
        this.updateStatusText(`Application à jour (v${this.currentVersion}) - Aucun tag sur GitHub.`);
        if (manual) {
          this.showToast(`✅ Vous utilisez la version la plus récente (v${this.currentVersion}).`, { type: 'success' });
        }
        return;
      }

      if (!response.ok) {
        throw new Error(`Erreur GitHub API (${response.status})`);
      }

      const release = await response.json();
      try { localStorage.setItem(LAST_CHECK_KEY, String(now)); } catch {}
      this.latestRelease = release;

      const remoteTag = release.tag_name || release.name || '';
      const isNewer = this.compareVersions(remoteTag, this.currentVersion) > 0;

      if (isNewer) {
        this.updateStatusText(`🎉 Nouvelle version disponible : ${remoteTag}`);
        this.openUpdateModal(release);
      } else {
        this.updateStatusText(`✅ Version à jour (v${this.currentVersion})`);
        if (manual) {
          this.showToast(`✅ Vous êtes à jour avec la dernière version (v${this.currentVersion}).`, { type: 'success' });
        }
      }
    } catch (err) {
      const isTimeout = err && err.name === 'AbortError';
      console.warn('[UpdateService] Check failed:', err);
      this.updateStatusText(isTimeout ? 'Délai dépassé (GitHub)' : 'Impossible de joindre GitHub');
      if (manual) {
        this.showToast(
          isTimeout
            ? '⚠️ Délai dépassé lors de la vérification des mises à jour.'
            : '⚠️ Impossible de vérifier les mises à jour (vérifiez votre connexion Internet).',
          { type: 'warning' }
        );
      }
    } finally {
      if (timeoutId) clearTimeout(timeoutId);
      this.isChecking = false;
    }
  }

  /**
   * Find validated direct APK asset download URL or fallback to release webpage
   */
  getApkDownloadUrl(release) {
    const fallbackUrl = `https://github.com/${GITHUB_REPO}/releases/latest`;
    if (!release) return fallbackUrl;

    if (Array.isArray(release.assets) && release.assets.length > 0) {
      const apkAsset = release.assets.find(a => a && a.name && a.name.toLowerCase().endsWith('.apk'));
      if (apkAsset && apkAsset.browser_download_url) {
        const safeApk = validateUpdateUrl(apkAsset.browser_download_url);
        if (safeApk) return safeApk;
      }
    }

    const safeHtml = validateUpdateUrl(release.html_url);
    return safeHtml || fallbackUrl;
  }

  /**
   * Trigger direct APK download or open in external browser safely
   */
  downloadAndInstall(url) {
    const safeUrl = validateUpdateUrl(url);
    if (!safeUrl) {
      this.showToast('⚠️ Lien de téléchargement invalide ou non autorisé.', { type: 'error' });
      return false;
    }

    try {
      if (typeof window !== 'undefined' && window.Capacitor && typeof window.Capacitor.isNativePlatform === 'function' && window.Capacitor.isNativePlatform()) {
        window.open(safeUrl, '_blank', 'noopener,noreferrer');
      } else {
        const a = document.createElement('a');
        a.href = safeUrl;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      }
      return true;
    } catch (e) {
      if (typeof window !== 'undefined') {
        window.open(safeUrl, '_blank', 'noopener,noreferrer');
      }
      return false;
    }
  }

  /**
   * Displays the update modal with safely formatted release details
   */
  openUpdateModal(release) {
    const modal = document.getElementById('modal-app-update');
    if (!modal) return;

    const currVersionEl = document.getElementById('update-modal-curr-version');
    const newVersionEl = document.getElementById('update-modal-new-version');
    const dateEl = document.getElementById('update-modal-date');
    const notesEl = document.getElementById('update-modal-notes');
    const btnDownload = document.getElementById('btn-download-update');

    const newTag = release.tag_name || release.name || 'Nouvelle version';
    if (currVersionEl) currVersionEl.textContent = `v${this.currentVersion}`;
    if (newVersionEl) newVersionEl.textContent = newTag;

    if (dateEl && release.published_at) {
      const d = new Date(release.published_at);
      if (!Number.isNaN(d.getTime())) {
        dateEl.textContent = `Publiée le ${d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}`;
      }
    }

    if (notesEl) {
      const rawBody = (release.body || 'Mise à jour de maintenance et améliorations de performances.').trim();
      const escapedLines = rawBody
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;')
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .split(/\r?\n/);

      let html = '';
      let inList = false;
      for (const line of escapedLines) {
        const trimmed = line.trim();
        const bullet = trimmed.match(/^[\*\-]\s+(.*)$/);
        if (bullet) {
          if (!inList) {
            html += '<ul>';
            inList = true;
          }
          html += `<li>${bullet[1]}</li>`;
        } else {
          if (inList) {
            html += '</ul>';
            inList = false;
          }
          if (trimmed) {
            html += `<p>${trimmed}</p>`;
          }
        }
      }
      if (inList) html += '</ul>';
      notesEl.innerHTML = html || '<p>Mise à jour de maintenance et améliorations de performances.</p>';
    }

    const downloadUrl = this.getApkDownloadUrl(release);
    if (btnDownload) {
      btnDownload.onclick = () => {
        const started = this.downloadAndInstall(downloadUrl);
        this.closeUpdateModal();
        if (started) {
          this.showToast("🚀 Téléchargement de l'APK en cours...", { type: 'success' });
        }
      };
    }

    if (typeof openModal === 'function') {
      openModal(modal, { onClose: () => this.closeUpdateModal() });
    } else {
      modal.style.display = 'flex';
    }
  }

  closeUpdateModal() {
    const modal = document.getElementById('modal-app-update');
    if (!modal) return;
    if (typeof closeModal === 'function') {
      closeModal(modal);
    } else {
      modal.style.display = 'none';
    }
  }

  updateStatusText(msg, isLoading = false) {
    const statusEl = document.getElementById('settings-update-status');
    const iconEl = document.getElementById('icon-check-updates');
    if (statusEl) statusEl.textContent = msg;
    if (iconEl) {
      if (isLoading) iconEl.classList.add('spin-animation');
      else iconEl.classList.remove('spin-animation');
    }
  }

  showToast(message, options = null) {
    if (typeof showAppToast === 'function') {
      showAppToast(message, options);
    }
  }
}

export const updateService = new UpdateService();
