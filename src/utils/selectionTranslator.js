// ============================================================================
// Bulle Flottante de Traduction Instantanée au Surlignage (Desktop & Mobile)
// ============================================================================
import {
  SUPPORTED_TRANSLATE_LANGUAGES,
  getTranslateLanguageMeta,
  isHighlightTranslateEnabled,
  getHighlightTranslateLang,
  setHighlightTranslateLang,
  translateWithGoogle
} from '../services/translateService.js';
import { geminiService } from '../services/gemini.js';
import { appState, getEffectiveArenaQuestion, getActiveChatQuestion } from '../state/appState.js';
import { escapeHtml, parseMarkdownInline } from './formatters.js';
import { refreshLucide } from './uiDialogs.js';

const MEDICAL_CONTENT_SELECTORS = [
  '#view-arena',
  '#view-notebook',
  '#modal-error',
  '#modal-clinical-case-summary',
  '#modal-search-bank',
  '#modal-exam-sim',
  '#arena-ai-chatbox'
];

const EXCLUDED_SELECTION_SELECTORS = [
  '.selection-translate-popover',
  'input',
  'textarea',
  'select',
  'button',
  '[contenteditable="true"]',
  '.chapter-title-badge.is-blurred',
  '.chatbox-chapter-blurred.is-blurred',
  '.arena-top-bar',
  '.arena-session-hud',
  '.arena-actions-bar',
  '.clinical-run-bar',
  '.clinical-sequential-stepper-wrap',
  '.clinical-scroll-master-actions',
  '.clinical-case-header',
  '.arena-explanation-header',
  '.arena-success-banner',
  '.arena-subquestion-badge',
  '.option-letter',
  '.clinical-card-opt-letter',
  '.option-status-badge',
  '.modal-header',
  '.notebook-toolbar'
];

let isTranslatorInitialized = false;
let popoverEl = null;
let activeAbortController = null;
let selectionDebounceTimer = null;
let pointerUpTimer = null;
let lastPointerUpAt = 0;
let suppressSelectionUntil = 0;
let lastMouseDownStartedOnGlyph = true;
let selTransTranslateReqSeq = 0;
let selTransAiReqSeq = 0;
let selTransResizeRafId = null;
let selTransScrollRafId = null;

const translatorState = {
  isOpen: false,
  selectedText: '',
  targetLang: 'ar',
  detectedSourceLang: '',
  translatedText: '',
  provider: 'google',
  status: 'idle', // 'idle' | 'loading' | 'success' | 'error'
  errorMessage: '',
  aiStatus: 'idle', // 'idle' | 'loading' | 'success' | 'error'
  aiText: '',
  aiModelUsed: '',
  aiErrorMessage: '',
  anchorRect: null,
  sourceElement: null
};

/**
 * Return true if the user currently has a non-empty text selection inside the document.
 * Used as an accidental-click guard on interactive QCM option cards.
 */
export function hasActiveTextSelection() {
  if (typeof window === 'undefined' || typeof window.getSelection !== 'function') return false;
  const sel = window.getSelection();
  return Boolean(sel && !sel.isCollapsed && String(sel.toString() || '').trim().length > 0);
}

export function clearBrowserTextSelection() {
  if (typeof window === 'undefined' || typeof window.getSelection !== 'function') return;
  try {
    const sel = window.getSelection();
    if (sel && typeof sel.removeAllRanges === 'function') {
      sel.removeAllRanges();
    }
  } catch {}
}

function doesTextNodeContainPoint(range, textNode, x, y) {
  if (!textNode || textNode.nodeType !== 3) return false;
  const raw = textNode.nodeValue || '';
  if (!raw) return false;
  const leadMatch = raw.match(/^\s*/);
  const trailMatch = raw.match(/\s*$/);
  const lead = leadMatch ? leadMatch[0].length : 0;
  const trail = trailMatch ? trailMatch[0].length : 0;
  const end = raw.length - trail;
  if (lead >= end) return false;

  try {
    range.setStart(textNode, lead);
    range.setEnd(textNode, end);
    const rects = typeof range.getClientRects === 'function' ? range.getClientRects() : null;
    if (!rects) return false;
    for (let i = 0; i < rects.length; i++) {
      const r = rects[i];
      if (!r || r.width <= 0 || r.height <= 0) continue;
      if (x >= r.left - 2 && x <= r.right + 2 && y >= r.top - 2 && y <= r.bottom + 2) {
        return true;
      }
    }
  } catch {}
  return false;
}

/**
 * Return true ONLY when (clientX, clientY) falls directly on actual rendered non-whitespace
 * text glyphs (not in empty flex/block width, padding, margins, or UI headers).
 */
export function isPointStrictlyOverTextGlyph(clientX, clientY, target) {
  if (typeof document === 'undefined' || typeof document.createRange !== 'function') {
    return false;
  }
  const x = Number(clientX);
  const y = Number(clientY);
  if (!Number.isFinite(x) || !Number.isFinite(y)) return false;

  const el = getElementFromNode(target);
  if (!el || typeof el.closest !== 'function') return false;
  if (EXCLUDED_SELECTION_SELECTORS.some(sel => Boolean(el.closest(sel)))) {
    return false;
  }
  if (typeof window !== 'undefined' && typeof window.getComputedStyle === 'function') {
    const cs = window.getComputedStyle(el);
    if (cs && (cs.userSelect === 'none' || cs.webkitUserSelect === 'none')) {
      return false;
    }
  }

  const range = document.createRange();

  // 1. Fast check via browser caret hit-test
  let caretNode = null;
  if (typeof document.caretPositionFromPoint === 'function') {
    const pos = document.caretPositionFromPoint(x, y);
    caretNode = pos ? pos.offsetNode : null;
  } else if (typeof document.caretRangeFromPoint === 'function') {
    const cr = document.caretRangeFromPoint(x, y);
    caretNode = cr ? cr.startContainer : null;
  }
  if (caretNode && caretNode.nodeType === 3) {
    const caretEl = caretNode.parentElement;
    if (
      caretEl &&
      typeof caretEl.closest === 'function' &&
      !EXCLUDED_SELECTION_SELECTORS.some(sel => Boolean(caretEl.closest(sel))) &&
      doesTextNodeContainPoint(range, caretNode, x, y)
    ) {
      return true;
    }
  }

  // 2. Pruned subtree check on target element
  let inspectedTextNodes = 0;
  const checkSubtree = (node) => {
    if (!node || inspectedTextNodes >= 64) return false;
    if (node.nodeType === 3) {
      inspectedTextNodes++;
      return doesTextNodeContainPoint(range, node, x, y);
    }
    if (node.nodeType !== 1) return false;
    if (typeof node.matches === 'function' && EXCLUDED_SELECTION_SELECTORS.some(sel => node.matches(sel))) {
      return false;
    }
    if (typeof node.getBoundingClientRect === 'function') {
      const box = node.getBoundingClientRect();
      if (box && (box.width > 0 || box.height > 0)) {
        if (x < box.left - 3 || x > box.right + 3 || y < box.top - 3 || y > box.bottom + 3) {
          return false;
        }
      }
    }
    if (typeof window !== 'undefined' && typeof window.getComputedStyle === 'function') {
      const ncs = window.getComputedStyle(node);
      if (ncs && (ncs.userSelect === 'none' || ncs.webkitUserSelect === 'none')) {
        return false;
      }
    }
    const children = node.childNodes;
    if (!children) return false;
    for (let i = 0; i < children.length; i++) {
      if (checkSubtree(children[i])) return true;
    }
    return false;
  };

  return checkSubtree(el);
}

export function isSelectionTranslatePopoverOpen() {
  return Boolean(translatorState.isOpen && popoverEl && popoverEl.style.display !== 'none');
}

export function closeSelectionTranslatePopover({ clearSelection = false } = {}) {
  selTransTranslateReqSeq++;
  selTransAiReqSeq++;
  if (pointerUpTimer) {
    clearTimeout(pointerUpTimer);
    pointerUpTimer = null;
  }
  if (selectionDebounceTimer) {
    clearTimeout(selectionDebounceTimer);
    selectionDebounceTimer = null;
  }
  if (clearSelection) {
    suppressSelectionUntil = Date.now() + 160;
    clearBrowserTextSelection();
  }
  if (activeAbortController) {
    try { activeAbortController.abort(); } catch {}
    activeAbortController = null;
  }
  if (selTransScrollRafId && typeof cancelAnimationFrame === 'function') {
    cancelAnimationFrame(selTransScrollRafId);
    selTransScrollRafId = null;
  }
  if (selTransResizeRafId && typeof cancelAnimationFrame === 'function') {
    cancelAnimationFrame(selTransResizeRafId);
    selTransResizeRafId = null;
  }
  translatorState.isOpen = false;
  translatorState.selectedText = '';
  translatorState.translatedText = '';
  translatorState.status = 'idle';
  translatorState.errorMessage = '';
  translatorState.aiStatus = 'idle';
  translatorState.aiText = '';
  translatorState.aiErrorMessage = '';
  translatorState.anchorRect = null;
  translatorState.sourceElement = null;

  if (popoverEl) {
    popoverEl.style.display = 'none';
  }
}

function getElementFromNode(node) {
  if (!node) return null;
  if (node.nodeType === 1) return node;
  return node.parentElement || null;
}

function isSelectionInsideMedicalZone(selection) {
  if (!selection || selection.rangeCount === 0 || selection.isCollapsed) return false;
  const range = selection.getRangeAt(0);
  const startEl = getElementFromNode(range.startContainer);
  const endEl = getElementFromNode(range.endContainer);
  const commonEl = getElementFromNode(range.commonAncestorContainer);

  const candidates = [startEl, endEl, commonEl].filter(Boolean);
  if (candidates.length === 0) return false;

  const isInMedicalContainer = candidates.some(el =>
    MEDICAL_CONTENT_SELECTORS.some(sel => Boolean(el.closest && el.closest(sel)))
  );
  if (!isInMedicalContainer) return false;

  const isExcluded = candidates.some(el =>
    EXCLUDED_SELECTION_SELECTORS.some(sel => Boolean(el.closest && el.closest(sel)))
  );
  if (isExcluded) return false;

  return true;
}

function getSelectionBoundingRect(selection) {
  if (!selection || selection.rangeCount === 0) return null;
  const range = selection.getRangeAt(0);
  const rect = range.getBoundingClientRect();
  if (rect && (rect.width > 0 || rect.height > 0)) {
    return rect;
  }
  const clientRects = range.getClientRects ? range.getClientRects() : null;
  if (clientRects && clientRects.length > 0) {
    return clientRects[0];
  }
  return null;
}

function ensurePopoverElement() {
  if (typeof document === 'undefined' || !document.body) return null;
  if (popoverEl && document.body.contains(popoverEl)) return popoverEl;

  const el = document.createElement('div');
  el.id = 'selection-translate-popover';
  el.className = 'selection-translate-popover';
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-label', 'Traduction instantanée');
  el.style.display = 'none';

  el.addEventListener('mousedown', (e) => e.stopPropagation());
  el.addEventListener('touchstart', (e) => e.stopPropagation(), { passive: true });
  el.addEventListener('click', (e) => {
    e.stopPropagation();
    handlePopoverClick(e);
  });

  document.body.appendChild(el);
  popoverEl = el;
  return popoverEl;
}

function positionPopoverNearRect(rect) {
  if (!popoverEl || !rect || typeof window === 'undefined') return;

  const margin = 10;
  const vw = window.innerWidth || 360;
  const vh = window.innerHeight || 640;

  popoverEl.style.display = 'flex';
  popoverEl.style.visibility = 'hidden';
  popoverEl.style.left = '0px';
  popoverEl.style.top = '0px';

  const popRect = popoverEl.getBoundingClientRect();
  const popWidth = popRect.width || Math.min(360, vw - margin * 2);
  const popHeight = popRect.height || 180;

  const centerX = rect.left + rect.width / 2;
  let left = Math.round(centerX - popWidth / 2);
  left = Math.max(margin, Math.min(left, vw - popWidth - margin));

  const spaceAbove = rect.top - margin;
  const spaceBelow = vh - rect.bottom - margin;
  const isCoarsePointer = typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse)').matches;

  let top;
  if (isCoarsePointer) {
    // Prefer below selection on touch/Android to avoid colliding with native Copy/Share bar
    if (spaceBelow >= popHeight + 12 || spaceBelow >= spaceAbove) {
      top = Math.round(rect.bottom + 14);
      if (top + popHeight > vh - margin && spaceAbove >= popHeight + 10) {
        top = Math.round(rect.top - popHeight - 10);
      }
    } else {
      top = Math.round(rect.top - popHeight - 10);
    }
  } else if (spaceAbove >= popHeight + 8 || spaceAbove >= spaceBelow) {
    top = Math.round(rect.top - popHeight - 10);
    if (top < margin) top = Math.round(rect.bottom + 10);
  } else {
    top = Math.round(rect.bottom + 10);
  }
  top = Math.max(margin, Math.min(top, vh - popHeight - margin));

  popoverEl.style.left = `${left}px`;
  popoverEl.style.top = `${top}px`;
  popoverEl.style.visibility = 'visible';
}

function renderPopover() {
  const el = ensurePopoverElement();
  if (!el || !translatorState.isOpen) return;

  const langMeta = getTranslateLanguageMeta(translatorState.targetLang);
  const dirAttr = langMeta.rtl ? 'rtl' : 'ltr';
  const sourceBadge = translatorState.detectedSourceLang
    ? `${escapeHtml(translatorState.detectedSourceLang.toUpperCase())} → ${escapeHtml(langMeta.code.toUpperCase())}`
    : `AUTO → ${escapeHtml(langMeta.code.toUpperCase())}`;

  const langButtonsHtml = SUPPORTED_TRANSLATE_LANGUAGES.map(lang => {
    const activeClass = lang.code === langMeta.code ? 'is-active' : '';
    return `<button type="button" class="translate-lang-chip ${activeClass}" data-translate-lang="${escapeHtml(lang.code)}" title="${escapeHtml(lang.label)}">${lang.flag} ${escapeHtml(lang.code.toUpperCase())}</button>`;
  }).join('');

  let bodyHtml = '';
  if (translatorState.status === 'loading') {
    bodyHtml = `
      <div class="translate-popover-loading">
        <span class="translate-spinner"></span>
        <span>Traduction vers ${escapeHtml(langMeta.label)}...</span>
      </div>
    `;
  } else if (translatorState.status === 'error') {
    bodyHtml = `
      <div class="translate-popover-error">
        <div class="translate-error-msg">⚠️ ${escapeHtml(translatorState.errorMessage || 'Impossible de traduire pour le moment.')}</div>
        <div class="translate-error-actions">
          <button type="button" class="btn-translate-gemini-fallback" data-translate-action="fallback-gemini">
            <i data-lucide="sparkles" style="width:13px;height:13px;"></i>
            <span>Traduire avec Gemini IA</span>
          </button>
          <button type="button" class="btn-translate-retry" data-translate-action="retry-google">
            <i data-lucide="refresh-cw" style="width:13px;height:13px;"></i>
            <span>Réessayer</span>
          </button>
        </div>
      </div>
    `;
  } else if (translatorState.status === 'success') {
    const providerBadge = translatorState.provider === 'gemini'
      ? `<span class="translate-provider-tag is-gemini">✨ Gemini Flash</span>`
      : `<span class="translate-provider-tag">Google Traduction</span>`;
    bodyHtml = `
      <div class="translate-result-box" dir="${dirAttr}">
        <div class="translate-result-text">${escapeHtml(translatorState.translatedText)}</div>
      </div>
      <div class="translate-result-meta">
        ${providerBadge}
      </div>
    `;
  }

  let aiBoxHtml = '';
  if (translatorState.aiStatus === 'loading') {
    aiBoxHtml = `
      <div class="translate-ai-explain-box">
        <div class="translate-popover-loading" style="padding:6px 0;">
          <span class="translate-spinner"></span>
          <span>Analyse médicale Gemini en cours...</span>
        </div>
      </div>
    `;
  } else if (translatorState.aiStatus === 'success') {
    aiBoxHtml = `
      <div class="translate-ai-explain-box" dir="${dirAttr}">
        <div class="translate-ai-explain-header">
          <span>💡 Sens médical (${escapeHtml(translatorState.aiModelUsed || 'Gemini Flash')})</span>
        </div>
        <div class="translate-ai-explain-text">${parseMarkdownInline(translatorState.aiText)}</div>
      </div>
    `;
  } else if (translatorState.aiStatus === 'error') {
    const needsKey = translatorState.aiErrorMessage && translatorState.aiErrorMessage.includes('NO_API_KEY_CONFIGURED');
    aiBoxHtml = `
      <div class="translate-ai-explain-box is-error">
        <div class="translate-error-msg">
          ${needsKey
            ? '🔑 Configurez une clé API Gemini dans les Paramètres pour activer le sens médical IA.'
            : escapeHtml(translatorState.aiErrorMessage || 'Analyse médicale IA indisponible.')}
        </div>
        ${needsKey ? `<button type="button" class="btn-translate-open-settings" data-translate-action="open-settings">Ouvrir Paramètres</button>` : ''}
      </div>
    `;
  }

  el.innerHTML = `
    <div class="translate-popover-header">
      <div class="translate-popover-title">
        <span>🌐</span>
        <span class="translate-direction-badge">${sourceBadge}</span>
      </div>
      <div class="translate-header-controls">
        <div class="translate-lang-switcher">${langButtonsHtml}</div>
        <button type="button" class="translate-close-btn" data-translate-action="close-popover" aria-label="Fermer" title="Fermer (Échap)">&times;</button>
      </div>
    </div>
    <div class="translate-source-preview" title="${escapeHtml(translatorState.selectedText)}">
      « ${escapeHtml(translatorState.selectedText)} »
    </div>
    <div class="translate-popover-body">
      ${bodyHtml}
      ${aiBoxHtml}
    </div>
    <div class="translate-popover-footer">
      <button type="button" class="btn-translate-footer is-ai" data-translate-action="explain-ai">
        <i data-lucide="sparkles" style="width:13px;height:13px;"></i>
        <span>Sens médical (IA)</span>
      </button>
      <button type="button" class="btn-translate-footer is-chat" data-translate-action="mention-chat" title="Mentionner ce passage dans le chat avec l'IA">
        <i data-lucide="message-square-plus" style="width:13px;height:13px;"></i>
        <span>Mentionner</span>
      </button>
    </div>
  `;

  refreshLucide(el);
  if (translatorState.anchorRect) {
    positionPopoverNearRect(translatorState.anchorRect);
  }
}

async function runGoogleTranslationForCurrentSelection() {
  const text = translatorState.selectedText;
  const targetLang = translatorState.targetLang;
  if (!text) return;

  const reqSeq = ++selTransTranslateReqSeq;

  if (activeAbortController) {
    try { activeAbortController.abort(); } catch {}
  }
  activeAbortController = typeof AbortController === 'function' ? new AbortController() : null;

  translatorState.status = 'loading';
  translatorState.translatedText = '';
  translatorState.detectedSourceLang = '';
  translatorState.errorMessage = '';
  translatorState.provider = 'google';
  renderPopover();

  try {
    const res = await translateWithGoogle(text, targetLang, {
      signal: activeAbortController ? activeAbortController.signal : undefined
    });
    if (reqSeq !== selTransTranslateReqSeq || !translatorState.isOpen || translatorState.selectedText !== text || translatorState.targetLang !== targetLang) {
      return;
    }
    translatorState.status = 'success';
    translatorState.translatedText = res.translatedText;
    translatorState.detectedSourceLang = res.detectedSourceLang || '';
    translatorState.provider = 'google';
    renderPopover();
  } catch (err) {
    if (err && err.code === 'ABORTED') return;
    if (reqSeq !== selTransTranslateReqSeq || !translatorState.isOpen || translatorState.selectedText !== text) return;
    translatorState.status = 'error';
    translatorState.errorMessage = (err && err.message) ? err.message : 'Traduction Google indisponible.';
    renderPopover();
  }
}

async function runGeminiTranslationFallback() {
  const text = translatorState.selectedText;
  const targetLang = translatorState.targetLang;
  if (!text) return;

  const reqSeq = ++selTransTranslateReqSeq;

  translatorState.status = 'loading';
  translatorState.errorMessage = '';
  renderPopover();

  try {
    const { question } = resolveQuestionContextForSelection(translatorState.sourceElement, text);
    const res = await geminiService.translateWithGemini(text, targetLang, question);
    if (reqSeq !== selTransTranslateReqSeq || !translatorState.isOpen || translatorState.selectedText !== text || translatorState.targetLang !== targetLang) {
      return;
    }
    translatorState.status = 'success';
    translatorState.translatedText = res.translatedText;
    translatorState.provider = 'gemini';
    renderPopover();
  } catch (err) {
    if (reqSeq !== selTransTranslateReqSeq || !translatorState.isOpen) return;
    translatorState.status = 'error';
    const msg = String(err && err.message || '');
    translatorState.errorMessage = msg.includes('NO_API_KEY_CONFIGURED')
      ? 'Aucune clé API Gemini configurée (ajoutez-en une dans Paramètres).'
      : (msg || 'Échec de la traduction Gemini.');
    renderPopover();
  }
}

async function runGeminiMedicalExplanation() {
  const text = translatorState.selectedText;
  const targetLang = translatorState.targetLang;
  if (!text || translatorState.aiStatus === 'loading') return;

  const aiSeq = ++selTransAiReqSeq;

  translatorState.aiStatus = 'loading';
  translatorState.aiText = '';
  translatorState.aiErrorMessage = '';
  renderPopover();

  try {
    const { question } = resolveQuestionContextForSelection(translatorState.sourceElement, text);
    const res = await geminiService.explainMedicalTerm(text, targetLang, question);
    if (aiSeq !== selTransAiReqSeq || !translatorState.isOpen || translatorState.selectedText !== text || translatorState.targetLang !== targetLang) {
      return;
    }
    translatorState.aiStatus = 'success';
    translatorState.aiText = res.explanation;
    translatorState.aiModelUsed = res.modelUsed || 'Gemini Flash';
    renderPopover();
  } catch (err) {
    if (aiSeq !== selTransAiReqSeq || !translatorState.isOpen) return;
    translatorState.aiStatus = 'error';
    translatorState.aiErrorMessage = String(err && err.message || 'Erreur lors de l’explication IA.');
    renderPopover();
  }
}

function resolveQuestionByUidLocal(uid) {
  if (!uid) return null;
  if (appState && appState.questionsMap && appState.questionsMap.has(uid)) {
    return appState.questionsMap.get(uid);
  }
  if (typeof window !== 'undefined') {
    if (Array.isArray(window.PEDIA_QUESTIONS)) {
      const found = window.PEDIA_QUESTIONS.find(q => q && q.uid === uid);
      if (found) return found;
    }
    if (Array.isArray(window.PSY_QUESTIONS)) {
      const found = window.PSY_QUESTIONS.find(q => q && q.uid === uid);
      if (found) return found;
    }
    if (Array.isArray(window.GYNECO_QUESTIONS)) {
      const found = window.GYNECO_QUESTIONS.find(q => q && q.uid === uid);
      if (found) return found;
    }
  }
  return null;
}

function resolveQuestionContextForSelection(sourceEl, selectedText) {
  const cardWithUid = sourceEl && sourceEl.closest
    ? sourceEl.closest('[data-question-uid]')
    : null;

  if (cardWithUid) {
    const uid = cardWithUid.getAttribute('data-question-uid') || '';
    const fullQ = resolveQuestionByUidLocal(uid);
    if (fullQ) {
      return { question: fullQ, isOverride: true };
    }
    const chapterTitle = cardWithUid.querySelector?.('.note-chapter')?.textContent?.trim() || "Carnet d'erreurs";
    const questionText = cardWithUid.querySelector?.('.question-collapsed-text')?.textContent?.trim() || selectedText;
    return {
      question: {
        uid: uid || `notebook_ctx_${Date.now()}`,
        chapterTitle,
        question: questionText
      },
      isOverride: true
    };
  }

  const activeQ = typeof getActiveChatQuestion === 'function'
    ? getActiveChatQuestion()
    : (typeof getEffectiveArenaQuestion === 'function' ? getEffectiveArenaQuestion() : null);
  if (activeQ) {
    return {
      question: activeQ,
      isOverride: Boolean(appState && appState.chatContextQuestionOverride)
    };
  }

  return {
    question: {
      uid: `selection_ctx_${Date.now()}`,
      chapterTitle: 'Question médicale',
      question: selectedText
    },
    isOverride: true
  };
}

function mentionSelectionInAiChat() {
  const text = translatorState.selectedText;
  if (!text) return;

  const { question, isOverride } = resolveQuestionContextForSelection(translatorState.sourceElement, text);
  if (appState) {
    appState.chatContextQuestionOverride = isOverride ? question : null;
  }

  if (selectionDebounceTimer) {
    clearTimeout(selectionDebounceTimer);
    selectionDebounceTimer = null;
  }
  closeSelectionTranslatePopover();
  if (typeof window !== 'undefined' && typeof window.getSelection === 'function') {
    try { window.getSelection().removeAllRanges(); } catch {}
  }
  if (typeof window !== 'undefined' && typeof window.toggleArenaChat === 'function') {
    window.toggleArenaChat(true);
  }

  const inputEl = typeof document !== 'undefined' ? document.getElementById('chatbox-text-input') : null;
  if (inputEl) {
    const existing = String(inputEl.value || '').trim();
    const mention = `« ${text} »`;
    inputEl.value = existing ? `${existing} ${mention} — ` : `${mention} — `;
    setTimeout(() => {
      inputEl.focus();
      const len = inputEl.value.length;
      if (typeof inputEl.setSelectionRange === 'function') {
        inputEl.setSelectionRange(len, len);
      }
    }, 160);
  }
}

function handlePopoverClick(e) {
  const langBtn = e.target.closest('[data-translate-lang]');
  if (langBtn) {
    const newLang = langBtn.getAttribute('data-translate-lang');
    const cleanLang = setHighlightTranslateLang(newLang);
    if (translatorState.targetLang !== cleanLang || translatorState.status === 'error') {
      selTransAiReqSeq++;
      translatorState.targetLang = cleanLang;
      translatorState.aiStatus = 'idle';
      translatorState.aiText = '';
      translatorState.aiErrorMessage = '';
      runGoogleTranslationForCurrentSelection();
    }
    return;
  }

  const actionBtn = e.target.closest('[data-translate-action]');
  if (!actionBtn) return;

  const action = actionBtn.getAttribute('data-translate-action');
  if (action === 'close-popover') {
    closeSelectionTranslatePopover();
  } else if (action === 'retry-google') {
    runGoogleTranslationForCurrentSelection();
  } else if (action === 'fallback-gemini') {
    runGeminiTranslationFallback();
  } else if (action === 'explain-ai') {
    runGeminiMedicalExplanation();
  } else if (action === 'mention-chat') {
    mentionSelectionInAiChat();
  } else if (action === 'open-settings') {
    closeSelectionTranslatePopover();
    if (typeof window !== 'undefined' && typeof window.openSettingsFromAi === 'function') {
      window.openSettingsFromAi();
    }
  }
}

function processCurrentSelection() {
  if (!isHighlightTranslateEnabled()) {
    closeSelectionTranslatePopover();
    return;
  }

  if (Date.now() < suppressSelectionUntil) {
    return;
  }

  if (!lastMouseDownStartedOnGlyph) {
    closeSelectionTranslatePopover({ clearSelection: true });
    return;
  }

  if (typeof window === 'undefined' || typeof window.getSelection !== 'function') return;
  const selection = window.getSelection();
  if (!selection || selection.isCollapsed) return;

  const selectedText = String(selection.toString() || '').replace(/\s+/g, ' ').trim();
  if (!selectedText) return;

  if (!isSelectionInsideMedicalZone(selection)) {
    return;
  }

  const rect = getSelectionBoundingRect(selection);
  if (!rect) return;

  const sourceElement = selection.rangeCount > 0
    ? getElementFromNode(selection.getRangeAt(0).commonAncestorContainer)
    : null;

  if (translatorState.isOpen && translatorState.selectedText === selectedText) {
    translatorState.anchorRect = rect;
    translatorState.sourceElement = sourceElement;
    positionPopoverNearRect(rect);
    return;
  }

  selTransAiReqSeq++;
  translatorState.isOpen = true;
  translatorState.selectedText = selectedText;
  translatorState.targetLang = getHighlightTranslateLang();
  translatorState.aiStatus = 'idle';
  translatorState.aiText = '';
  translatorState.aiErrorMessage = '';
  translatorState.anchorRect = rect;
  translatorState.sourceElement = sourceElement;

  runGoogleTranslationForCurrentSelection();
}

export function initSelectionTranslator() {
  if (isTranslatorInitialized || typeof document === 'undefined') return;
  isTranslatorInitialized = true;

  const onMouseDownCapture = (e) => {
    if (!e || (e.button !== undefined && e.button !== 0)) return;
    if (popoverEl && e.target && typeof popoverEl.contains === 'function' && popoverEl.contains(e.target)) {
      lastMouseDownStartedOnGlyph = true;
      return;
    }

    const el = getElementFromNode(e.target);
    if (!el || typeof el.closest !== 'function' || typeof document.createRange !== 'function') {
      lastMouseDownStartedOnGlyph = true;
      return;
    }

    // Never interfere with native inputs, links, buttons, or editable elements
    if (el.closest('input, textarea, select, button, a, label, summary, [contenteditable="true"], .selection-translate-popover')) {
      lastMouseDownStartedOnGlyph = true;
      return;
    }

    const inMedicalZone = MEDICAL_CONTENT_SELECTORS.some(sel => Boolean(el.closest(sel)));
    if (!inMedicalZone) {
      lastMouseDownStartedOnGlyph = true;
      return;
    }

    const onGlyph = isPointStrictlyOverTextGlyph(e.clientX, e.clientY, el);
    lastMouseDownStartedOnGlyph = onGlyph;

    if (!onGlyph) {
      const active = document.activeElement;
      if (
        active &&
        typeof active.matches === 'function' &&
        active.matches('input, textarea, select, [contenteditable="true"]')
      ) {
        active.blur?.();
      }
      closeSelectionTranslatePopover({ clearSelection: true });
      e.preventDefault?.();
    }
  };

  document.addEventListener('mousedown', onMouseDownCapture, true);
  document.addEventListener('touchstart', () => {
    lastMouseDownStartedOnGlyph = true;
  }, { passive: true });

  const onPointerRelease = (e) => {
    if (e && e.target && popoverEl && popoverEl.contains(e.target)) return;
    if (Date.now() < suppressSelectionUntil || !lastMouseDownStartedOnGlyph) return;
    lastPointerUpAt = Date.now();
    if (pointerUpTimer) clearTimeout(pointerUpTimer);
    pointerUpTimer = setTimeout(() => {
      pointerUpTimer = null;
      processCurrentSelection();
    }, 20);
  };

  document.addEventListener('mouseup', onPointerRelease);
  document.addEventListener('touchend', onPointerRelease, { passive: true });

  document.addEventListener('selectionchange', () => {
    if (!isHighlightTranslateEnabled()) return;
    if (Date.now() < suppressSelectionUntil || !lastMouseDownStartedOnGlyph) return;
    if (selectionDebounceTimer) clearTimeout(selectionDebounceTimer);
    selectionDebounceTimer = setTimeout(() => {
      selectionDebounceTimer = null;
      if (Date.now() < suppressSelectionUntil || !lastMouseDownStartedOnGlyph) return;
      // Avoid duplicate rapid trigger right after mouseup/touchend
      if (Date.now() - lastPointerUpAt < 180) return;
      const sel = typeof window !== 'undefined' && window.getSelection ? window.getSelection() : null;
      if (!sel || sel.isCollapsed || !String(sel.toString() || '').trim()) {
        return;
      }
      processCurrentSelection();
    }, 340);
  });

  const handleOutsideInteraction = (e) => {
    if (!isSelectionTranslatePopoverOpen()) return;
    if (popoverEl && popoverEl.contains(e.target)) return;
    // Allow new selection gestures to finish cleanly before deciding to close
    setTimeout(() => {
      if (!isSelectionTranslatePopoverOpen()) return;
      const sel = typeof window !== 'undefined' && window.getSelection ? window.getSelection() : null;
      const hasSel = sel && !sel.isCollapsed && String(sel.toString() || '').trim().length > 0;
      if (!hasSel || !isSelectionInsideMedicalZone(sel)) {
        closeSelectionTranslatePopover();
      }
    }, 10);
  };

  document.addEventListener('mousedown', handleOutsideInteraction);
  document.addEventListener('touchstart', handleOutsideInteraction, { passive: true });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isSelectionTranslatePopoverOpen()) {
      closeSelectionTranslatePopover();
    }
  });

  // Reposition or close popover on scroll (ignoring scrolls inside the popover itself)
  document.addEventListener('scroll', (e) => {
    if (!isSelectionTranslatePopoverOpen()) return;
    if (popoverEl && e && e.target && (e.target === popoverEl || (typeof popoverEl.contains === 'function' && popoverEl.contains(e.target)))) {
      return;
    }
    if (selTransScrollRafId) return;
    const sched = typeof requestAnimationFrame === 'function' ? requestAnimationFrame : (cb) => setTimeout(cb, 16);
    selTransScrollRafId = sched(() => {
      selTransScrollRafId = null;
      if (!isSelectionTranslatePopoverOpen()) return;
      const sel = typeof window !== 'undefined' && typeof window.getSelection === 'function' ? window.getSelection() : null;
      const rect = sel && !sel.isCollapsed ? getSelectionBoundingRect(sel) : null;
      const vh = typeof window !== 'undefined' ? (window.innerHeight || 640) : 640;
      if (!rect || rect.bottom < 0 || rect.top > vh) {
        closeSelectionTranslatePopover();
        return;
      }
      translatorState.anchorRect = rect;
      positionPopoverNearRect(rect);
    });
  }, true);

  if (typeof window !== 'undefined') {
    window.addEventListener('resize', () => {
      if (!isSelectionTranslatePopoverOpen() || !translatorState.anchorRect) return;
      if (selTransResizeRafId) return;
      const sched = typeof requestAnimationFrame === 'function' ? requestAnimationFrame : (cb) => setTimeout(cb, 16);
      selTransResizeRafId = sched(() => {
        selTransResizeRafId = null;
        if (!isSelectionTranslatePopoverOpen()) return;
        const sel = typeof window.getSelection === 'function' ? window.getSelection() : null;
        const rect = (sel && !sel.isCollapsed ? getSelectionBoundingRect(sel) : null) || translatorState.anchorRect;
        if (rect) {
          translatorState.anchorRect = rect;
          positionPopoverNearRect(rect);
        }
      });
    });
  }
}
