import { describe, it, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createMemoryStorage } from './helpers/mockDom.js';

const ROOT_DIR = path.resolve(import.meta.dirname, '..');

if (!globalThis.localStorage) {
  globalThis.localStorage = createMemoryStorage();
}

const {
  SUPPORTED_TRANSLATE_LANGUAGES,
  isHighlightTranslateEnabled,
  setHighlightTranslateEnabled,
  getHighlightTranslateLang,
  setHighlightTranslateLang,
  splitTextIntoTranslateChunks,
  translateWithGoogle
} = await import('../src/services/translateService.js');
const { geminiService } = await import('../src/services/gemini.js');
const { FirebaseSyncService } = await import('../src/services/firebaseSyncService.js');
const { hasActiveTextSelection } = await import('../src/utils/selectionTranslator.js');

describe('TranslateService, SelectionTranslator & Sync Preferences', () => {
  let originalFetch;
  let originalNavigatorDesc;
  let originalWindow;

  beforeEach(() => {
    originalFetch = globalThis.fetch;
    originalNavigatorDesc = Object.getOwnPropertyDescriptor(globalThis, 'navigator');
    originalWindow = globalThis.window;
    globalThis.localStorage.clear();
  });

  afterEach(() => {
    globalThis.fetch = originalFetch;
    if (originalNavigatorDesc) {
      Object.defineProperty(globalThis, 'navigator', originalNavigatorDesc);
    } else {
      delete globalThis.navigator;
    }
    if (originalWindow === undefined) {
      delete globalThis.window;
    } else {
      globalThis.window = originalWindow;
    }
    globalThis.localStorage.clear();
  });

  it('preferences default to enabled=true and lang=ar, and validate allowed languages', () => {
    assert.deepEqual(
      SUPPORTED_TRANSLATE_LANGUAGES.map(l => l.code),
      ['ar', 'en', 'fr', 'de']
    );
    assert.equal(isHighlightTranslateEnabled(), true);
    assert.equal(getHighlightTranslateLang(), 'ar');

    setHighlightTranslateEnabled(false);
    assert.equal(isHighlightTranslateEnabled(), false);

    setHighlightTranslateEnabled(true);
    assert.equal(isHighlightTranslateEnabled(), true);

    setHighlightTranslateLang('de');
    assert.equal(getHighlightTranslateLang(), 'de');

    // Invalid language falls back to default 'ar'
    setHighlightTranslateLang('xx');
    assert.equal(getHighlightTranslateLang(), 'ar');
  });

  it('splits long text into chunks under max length without dropping content', () => {
    const sentence = 'La déshydratation aiguë du nourrisson nécessite une réhydratation orale rapide. ';
    const longText = sentence.repeat(35).trim(); // ~2800 chars
    const chunks = splitTextIntoTranslateChunks(longText, 900);

    assert.ok(chunks.length >= 3, 'Expected at least 3 chunks for ~2800 chars');
    for (const chunk of chunks) {
      assert.ok(chunk.length <= 900, `Chunk exceeded max length: ${chunk.length}`);
    }
    assert.equal(chunks.join(' ').replace(/\s+/g, ' '), longText.replace(/\s+/g, ' '));
  });

  it('translateWithGoogle parses Google response, handles long text, and reports offline error cleanly', async () => {
    const requestedUrls = [];
    Object.defineProperty(globalThis, 'navigator', {
      value: { onLine: true },
      configurable: true
    });
    globalThis.fetch = async (url) => {
      requestedUrls.push(String(url));
      return {
        ok: true,
        status: 200,
        async json() {
          return [
            [['ترجمة طبية ', 'Medical translation ', null, null, 1], ['دقيقة.', 'accurate.', null, null, 1]],
            null,
            'fr'
          ];
        }
      };
    };

    const res = await translateWithGoogle('Medical translation accurate.', 'ar');
    assert.equal(res.translatedText, 'ترجمة طبية دقيقة.');
    assert.equal(res.detectedSourceLang, 'fr');
    assert.equal(res.provider, 'google');
    assert.ok(requestedUrls[0].includes('translate.googleapis.com/translate_a/single'));
    assert.ok(requestedUrls[0].includes('tl=ar'));

    // Offline failure should reject with explicit OFFLINE_ERROR code
    Object.defineProperty(globalThis, 'navigator', {
      value: { onLine: false },
      configurable: true
    });
    await assert.rejects(
      () => translateWithGoogle('Ictère néonatal', 'ar'),
      (err) => err && err.code === 'OFFLINE_ERROR'
    );
  });

  it('translateWithGoogle preserves paragraph breaks (\\n\\n) across multi-paragraph and multi-chunk translations', async () => {
    Object.defineProperty(globalThis, 'navigator', {
      value: { onLine: true },
      configurable: true
    });

    const receivedChunks = [];
    globalThis.fetch = async (url) => {
      const parsed = new URL(String(url));
      const q = parsed.searchParams.get('q') || '';
      receivedChunks.push(q);
      return {
        ok: true,
        status: 200,
        async json() {
          return [[[`[TR:${receivedChunks.length}] ${q.slice(0, 18)}`, q, null, null, 1]], null, 'fr'];
        }
      };
    };

    const longParagraph1 = 'La bronchiolite aiguë du nourrisson est majoritairement due au VRS. '.repeat(20).trim(); // > 900 chars -> 2 chunks
    const paragraph2 = 'La prise en charge repose sur la désobstruction rhinopharyngée et l\'hydratation.';
    const paragraph3 = 'Critères d\'hospitalisation : âge < 6 semaines, SpO2 < 92%, apnées.';

    const input = `${longParagraph1}\n\n${paragraph2}\n\n\n${paragraph3}`;
    const res = await translateWithGoogle(input, 'en');

    // Paragraph 1 split into >= 2 chunks, plus paragraph 2 and paragraph 3
    assert.ok(receivedChunks.length >= 4, `Expected >= 4 chunks, got ${receivedChunks.length}`);

    const outParagraphs = res.translatedText.split('\n\n');
    assert.equal(outParagraphs.length, 3, 'Must preserve exact 3 paragraphs separated by \\n\\n');
    assert.ok(outParagraphs[0].includes('[TR:1]') && outParagraphs[0].includes('[TR:2]'), 'Multi-chunk paragraph 1 joined within same paragraph');
    assert.ok(outParagraphs[1].startsWith(`[TR:${receivedChunks.length - 1}]`), 'Paragraph 2 separated by \\n\\n');
    assert.ok(outParagraphs[2].startsWith(`[TR:${receivedChunks.length}]`), 'Paragraph 3 separated by \\n\\n');
  });

  it('GeminiService: translateWithGemini and explainMedicalTerm fail fast without user API keys when server proxy is offline/unconfigured', async () => {
    globalThis.fetch = async () => ({
      ok: false,
      status: 503,
      statusText: 'Service Unavailable',
      async json() {
        return { error: 'PROXY_NOT_CONFIGURED', message: 'Offline test mock' };
      }
    });
    geminiService.setApiKey('');

    await assert.rejects(
      () => geminiService.translateWithGemini('Déshydratation', 'ar'),
      (err) => err && err.code === 'NO_API_KEY_CONFIGURED'
    );

    await assert.rejects(
      () => geminiService.explainMedicalTerm('RCIU', 'ar'),
      (err) => err && err.code === 'NO_API_KEY_CONFIGURED'
    );
  });

  it('Settings UI and bundle include translation toggle button and 4 languages', () => {
    const templateHtml = fs.readFileSync(path.join(ROOT_DIR, 'template.html'), 'utf8');
    const distIndexHtml = fs.readFileSync(path.join(ROOT_DIR, 'dist', 'index.html'), 'utf8');

    for (const html of [templateHtml, distIndexHtml]) {
      assert.ok(html.includes('id="btn-toggle-translate-enabled"'), 'Missing translate toggle button in settings');
      assert.ok(html.includes('id="settings-translate-lang"'), 'Missing translate language select in settings');
      assert.ok(html.includes('value="ar"'), 'Missing Arabic option');
      assert.ok(html.includes('value="en"'), 'Missing English option');
      assert.ok(html.includes('value="fr"'), 'Missing French option');
      assert.ok(html.includes('value="de"'), 'Missing German option');
    }
  });

  it('FirebaseSyncService syncs highlightTranslateEnabled and highlightTranslateLang from remote profile', () => {
    const sync = new FirebaseSyncService();
    localStorage.setItem('pedia_settings_updated_at', '1000');

    sync.handleRemoteProfileUpdate({
      settingsUpdatedAt: 5000,
      settings: {
        clinicalCaseMode: 'sequential',
        highlightTranslateEnabled: false,
        highlightTranslateLang: 'de'
      }
    });

    assert.equal(isHighlightTranslateEnabled(), false);
    assert.equal(getHighlightTranslateLang(), 'de');
  });

  it('SelectionTranslator: hasActiveTextSelection detects non-empty selection cleanly', () => {
    globalThis.window = {
      getSelection: () => ({ isCollapsed: true, toString: () => '' })
    };
    assert.equal(hasActiveTextSelection(), false);

    globalThis.window = {
      getSelection: () => ({ isCollapsed: false, toString: () => 'bronchiolite' })
    };
    assert.equal(hasActiveTextSelection(), true);
  });
});
