// ============================================================================
// Utilitaires UI Non-Bloquants (Modales a11y, Toasts empilés, Icônes, Confetti)
// ============================================================================

const UI_MODAL_FOCUSABLE_SELECTOR = [
  'button:not([disabled])',
  '[href]',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])'
].join(', ');

const UI_TOAST_MAX_VISIBLE = 3;
const UI_VALID_TOAST_TYPES = new Set(['info', 'success', 'warning', 'error']);

const uiOpenModalsMap = new Map();
const uiModalStack = [];

export function refreshLucide(container = null) {
  if (typeof window !== 'undefined' && window.lucide && typeof window.lucide.createIcons === 'function') {
    const isDomRoot = container && (
      (typeof Element !== 'undefined' && container instanceof Element) ||
      (typeof DocumentFragment !== 'undefined' && container instanceof DocumentFragment) ||
      (typeof container.querySelectorAll === 'function' && container.nodeType)
    );
    if (isDomRoot) {
      window.lucide.createIcons({ root: container });
    } else {
      window.lucide.createIcons();
    }
  }
}

export function triggerMasteryConfetti() {
  if (typeof window === 'undefined' || typeof window.confetti !== 'function') return;
  if (typeof window.matchMedia === 'function') {
    try {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
      }
    } catch {}
  }
  window.confetti({
    particleCount: 80,
    spread: 70,
    origin: { y: 0.6 },
    useWorker: false
  });
}

function uiResolveModalElement(modalOrId) {
  if (!modalOrId) return null;
  if (typeof modalOrId === 'string') {
    return typeof document !== 'undefined' ? document.getElementById(modalOrId) : null;
  }
  return modalOrId;
}

function uiIsElementVisible(el) {
  if (!el) return false;
  if (el.style && el.style.display === 'none') return false;
  if (typeof window !== 'undefined' && typeof window.getComputedStyle === 'function' && el.nodeType === 1) {
    try {
      const style = window.getComputedStyle(el);
      if (style.display === 'none' || style.visibility === 'hidden') return false;
    } catch {}
  }
  return true;
}

function uiGetModalFocusables(modalEl) {
  if (!modalEl || typeof modalEl.querySelectorAll !== 'function') return [];
  const raw = Array.from(modalEl.querySelectorAll(UI_MODAL_FOCUSABLE_SELECTOR) || []);
  return raw.filter(el => el && !el.disabled && uiIsElementVisible(el));
}

export function isAnyModalOpen() {
  if (uiModalStack.length > 0) {
    for (let i = uiModalStack.length - 1; i >= 0; i--) {
      const el = uiModalStack[i];
      if (el && el.style && el.style.display !== 'none' && el.style.display !== '') {
        return true;
      }
    }
  }
  if (typeof document !== 'undefined' && typeof document.querySelectorAll === 'function') {
    const overlays = Array.from(document.querySelectorAll('.modal-overlay') || []);
    return overlays.some(el => el && el.style && (el.style.display === 'flex' || el.style.display === 'block'));
  }
  return false;
}

export function openModal(modalOrId, { initialFocusSelector = null, onClose = null, onKeyDown = null } = {}) {
  const modalEl = uiResolveModalElement(modalOrId);
  if (!modalEl) return null;

  // Clean up any existing binding if re-opened without closing
  if (uiOpenModalsMap.has(modalEl)) {
    const prevEntry = uiOpenModalsMap.get(modalEl);
    if (prevEntry && prevEntry.keydownHandler && typeof document !== 'undefined' && typeof document.removeEventListener === 'function') {
      document.removeEventListener('keydown', prevEntry.keydownHandler);
    }
    const existingIdx = uiModalStack.indexOf(modalEl);
    if (existingIdx !== -1) uiModalStack.splice(existingIdx, 1);
  }

  if (typeof modalEl.getAttribute === 'function' && typeof modalEl.setAttribute === 'function') {
    if (!modalEl.getAttribute('role')) {
      modalEl.setAttribute('role', 'dialog');
    }
    modalEl.setAttribute('aria-modal', 'true');
  }

  const previousFocus = (typeof document !== 'undefined' && document.activeElement) ? document.activeElement : null;

  modalEl.style.display = 'flex';
  if (typeof document !== 'undefined' && document.body && document.body.classList) {
    document.body.classList.add('modal-open');
  }

  const keydownHandler = (e) => {
    if (!modalEl || modalEl.style.display === 'none') return;
    const topModal = uiModalStack[uiModalStack.length - 1];
    if (topModal !== modalEl) return;

    if (typeof onKeyDown === 'function') {
      const handled = onKeyDown(e);
      if (handled) return;
    }

    if (e.key === 'Escape') {
      e.preventDefault?.();
      e.stopPropagation?.();
      if (typeof onClose === 'function') {
        onClose();
      } else {
        closeModal(modalEl);
      }
      return;
    }

    if (e.key === 'Tab') {
      const focusables = uiGetModalFocusables(modalEl);
      if (focusables.length === 0) {
        e.preventDefault?.();
        return;
      }
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = typeof document !== 'undefined' ? document.activeElement : null;
      const isInside = active && (typeof modalEl.contains === 'function' ? modalEl.contains(active) : focusables.includes(active));

      if (e.shiftKey) {
        if (!isInside || active === first) {
          e.preventDefault?.();
          last.focus?.();
        }
      } else {
        if (!isInside || active === last) {
          e.preventDefault?.();
          first.focus?.();
        }
      }
    }
  };

  uiModalStack.push(modalEl);
  uiOpenModalsMap.set(modalEl, {
    modalEl,
    previousFocus,
    onClose,
    keydownHandler
  });

  if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
    document.addEventListener('keydown', keydownHandler);
  }

  // Focus target element cleanly
  let focusTarget = null;
  if (initialFocusSelector && typeof modalEl.querySelector === 'function') {
    focusTarget = modalEl.querySelector(initialFocusSelector);
  }
  if (!focusTarget) {
    const focusables = uiGetModalFocusables(modalEl);
    focusTarget = focusables[0] || modalEl;
  }
  if (focusTarget && typeof focusTarget.focus === 'function') {
    try {
      focusTarget.focus();
    } catch {}
  }

  return modalEl;
}

export function closeModal(modalOrId) {
  const modalEl = uiResolveModalElement(modalOrId);
  if (!modalEl) return;

  modalEl.style.display = 'none';

  const entry = uiOpenModalsMap.get(modalEl);
  if (entry) {
    if (entry.keydownHandler && typeof document !== 'undefined' && typeof document.removeEventListener === 'function') {
      document.removeEventListener('keydown', entry.keydownHandler);
    }
    uiOpenModalsMap.delete(modalEl);
  }

  const stackIdx = uiModalStack.indexOf(modalEl);
  if (stackIdx !== -1) {
    uiModalStack.splice(stackIdx, 1);
  }

  if (typeof document !== 'undefined' && document.body && document.body.classList && !isAnyModalOpen()) {
    document.body.classList.remove('modal-open');
  }

  if (entry && entry.previousFocus && typeof entry.previousFocus.focus === 'function') {
    const isConnected = entry.previousFocus.isConnected !== false;
    if (isConnected) {
      try {
        entry.previousFocus.focus();
      } catch {}
    }
  }
}

function uiEnsureToastStack() {
  if (typeof document === 'undefined' || !document.body) return null;
  let stack = document.getElementById('pedia-toast-stack');
  if (stack && stack.parentElement) return stack;

  stack = document.createElement('div');
  stack.id = 'pedia-toast-stack';
  stack.className = 'pedia-toast-stack';
  stack.setAttribute?.('role', 'region');
  stack.setAttribute?.('aria-label', 'Notifications');
  document.body.appendChild(stack);
  return stack;
}

export function showAppToast(message, typeOrOptions = null, undoLabel = 'Annuler', durationMs = 4500) {
  if (typeof document === 'undefined' || !document.body) return null;

  let actionCallback = null;
  let effectiveActionLabel = undoLabel || 'Annuler';
  let effectiveDuration = durationMs;
  let toastType = 'info';

  if (typeof typeOrOptions === 'string') {
    toastType = UI_VALID_TOAST_TYPES.has(typeOrOptions) ? typeOrOptions : 'info';
  } else if (typeof typeOrOptions === 'function') {
    actionCallback = typeOrOptions;
  } else if (typeOrOptions && typeof typeOrOptions === 'object') {
    if (typeof typeOrOptions.type === 'string' && UI_VALID_TOAST_TYPES.has(typeOrOptions.type)) {
      toastType = typeOrOptions.type;
    }
    if (typeof typeOrOptions.onAction === 'function') {
      actionCallback = typeOrOptions.onAction;
    } else if (typeof typeOrOptions.onUndo === 'function') {
      actionCallback = typeOrOptions.onUndo;
    }
    if (typeOrOptions.actionLabel) {
      effectiveActionLabel = typeOrOptions.actionLabel;
    } else if (typeOrOptions.undoLabel) {
      effectiveActionLabel = typeOrOptions.undoLabel;
    }
    if (typeof typeOrOptions.duration === 'number') {
      effectiveDuration = typeOrOptions.duration;
    } else if (typeof typeOrOptions.durationMs === 'number') {
      effectiveDuration = typeOrOptions.durationMs;
    }
  }

  const stack = uiEnsureToastStack();
  if (!stack) return null;

  // Keep at most 3 visible toasts in the stack
  while (stack.children && stack.children.length >= UI_TOAST_MAX_VISIBLE) {
    const oldest = stack.children[0];
    if (!oldest) break;
    if (typeof oldest.remove === 'function') {
      oldest.remove();
    } else if (typeof stack.removeChild === 'function') {
      stack.removeChild(oldest);
    } else {
      break;
    }
  }

  const toast = document.createElement('div');
  toast.className = toastType && toastType !== 'info'
    ? `pedia-toast-alert is-${toastType}`
    : 'pedia-toast-alert';
  toast.setAttribute?.('role', toastType === 'error' ? 'alert' : 'status');
  toast.setAttribute?.('aria-live', toastType === 'error' ? 'assertive' : 'polite');
  toast.setAttribute?.('aria-atomic', 'true');

  let dismissTimer = null;
  let dismissed = false;

  const dismissToast = () => {
    if (dismissed) return;
    dismissed = true;
    if (dismissTimer) {
      clearTimeout(dismissTimer);
      dismissTimer = null;
    }
    toast.classList.remove('show');
    setTimeout(() => {
      if (typeof toast.remove === 'function') {
        toast.remove();
      } else if (toast.parentElement && typeof toast.parentElement.removeChild === 'function') {
        toast.parentElement.removeChild(toast);
      }
    }, 260);
  };

  if (actionCallback) {
    const wrap = document.createElement('div');
    wrap.className = 'toast-content';

    const textSpan = document.createElement('span');
    textSpan.textContent = String(message ?? '');
    wrap.appendChild(textSpan);

    const actionBtn = document.createElement('button');
    actionBtn.type = 'button';
    actionBtn.className = 'toast-undo-btn';
    actionBtn.textContent = effectiveActionLabel;
    actionBtn.onclick = () => {
      dismissToast();
      actionCallback();
    };
    wrap.appendChild(actionBtn);
    toast.appendChild(wrap);
  } else {
    toast.textContent = String(message ?? '');
  }

  stack.appendChild(toast);

  const scheduleFrame = typeof requestAnimationFrame === 'function'
    ? requestAnimationFrame
    : (cb) => setTimeout(cb, 16);

  scheduleFrame(() => {
    toast.classList.add('show');
  });

  if (effectiveDuration > 0) {
    dismissTimer = setTimeout(dismissToast, effectiveDuration);
  }

  return toast;
}

let activeConfirmResolver = null;
let activeConfirmIsDanger = false;

export function isConfirmModalDanger() {
  return !!activeConfirmIsDanger;
}

export function resolvePendingConfirmModal(accepted = false) {
  const modal = typeof document !== 'undefined' ? document.getElementById('modal-app-confirm') : null;
  activeConfirmIsDanger = false;
  if (modal) {
    if (modal.dataset) modal.dataset.isDanger = 'false';
    closeModal(modal);
  }
  if (typeof activeConfirmResolver === 'function') {
    const resolve = activeConfirmResolver;
    activeConfirmResolver = null;
    resolve(!!accepted);
  }
}

export function showConfirmModal({
  title = 'Confirmation',
  message = '',
  confirmLabel = 'Confirmer',
  cancelLabel = 'Annuler',
  isDanger = false
} = {}) {
  if (typeof document === 'undefined') return Promise.resolve(false);

  const modal = document.getElementById('modal-app-confirm');
  const titleEl = document.getElementById('confirm-modal-title');
  const msgEl = document.getElementById('confirm-modal-message');
  const okBtn = document.getElementById('btn-confirm-modal-ok');
  const cancelBtn = document.getElementById('btn-confirm-modal-cancel');
  const closeBtn = document.getElementById('btn-close-confirm-modal');

  if (!modal || !okBtn || !cancelBtn) {
    return Promise.resolve(false);
  }

  // Cancel any prior pending confirmation cleanly
  if (activeConfirmResolver) {
    resolvePendingConfirmModal(false);
  }

  activeConfirmIsDanger = !!isDanger;
  if (modal.dataset) modal.dataset.isDanger = isDanger ? 'true' : 'false';

  if (titleEl) titleEl.textContent = title;
  if (msgEl) msgEl.textContent = message;
  okBtn.textContent = confirmLabel;
  cancelBtn.textContent = cancelLabel;
  okBtn.classList.toggle('is-danger', !!isDanger);

  openModal(modal, {
    initialFocusSelector: isDanger ? '#btn-confirm-modal-cancel' : '#btn-confirm-modal-ok',
    onClose: () => resolvePendingConfirmModal(false),
    onKeyDown: (e) => {
      if (e.key !== 'Enter') return false;
      const active = typeof document !== 'undefined' ? document.activeElement : null;
      e.preventDefault?.();
      e.stopPropagation?.();
      if (activeConfirmIsDanger) {
        if (active === okBtn) {
          resolvePendingConfirmModal(true);
        } else if (active === cancelBtn) {
          resolvePendingConfirmModal(false);
        }
        return true;
      }
      if (active === cancelBtn) {
        resolvePendingConfirmModal(false);
      } else {
        resolvePendingConfirmModal(true);
      }
      return true;
    }
  });
  refreshLucide(modal);

  return new Promise((resolve) => {
    activeConfirmResolver = resolve;

    okBtn.onclick = () => resolvePendingConfirmModal(true);
    cancelBtn.onclick = () => resolvePendingConfirmModal(false);
    if (closeBtn) closeBtn.onclick = () => resolvePendingConfirmModal(false);
    modal.onclick = (e) => {
      if (e.target === modal) resolvePendingConfirmModal(false);
    };
  });
}

export function showAppConfirm(options = {}) {
  return showConfirmModal(options);
}
