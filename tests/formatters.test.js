import { describe, it, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { installMockBrowserEnv } from './helpers/mockDom.js';

installMockBrowserEnv();

const {
  escapeHtml,
  sanitizeUrl,
  parseMarkdownInline,
  formatMedicalContent,
  extractQuestionDateOrSession,
  debounce
} = await import('../src/utils/formatters.js');

describe('Formatters, URL Sanitization & XSS/HTML Escaping', () => {
  beforeEach(() => {
    globalThis.localStorage?.clear();
  });

  afterEach(() => {
    globalThis.localStorage?.clear();
  });

  it('escapes medical angle brackets cleanly so < and > never break HTML rendering', () => {
    const raw1 = 'TRC < 3 secondes';
    const raw2 = 'Leucocytes < 500/mm3 et fièvre > 38°C';
    const raw3 = '<b>Injection</b>';

    assert.equal(escapeHtml(raw1), 'TRC &lt; 3 secondes');
    assert.equal(parseMarkdownInline(raw2), 'Leucocytes &lt; 500/mm3 et fièvre &gt; 38°C');
    assert.equal(parseMarkdownInline(raw3), '&lt;b&gt;Injection&lt;/b&gt;');
  });

  it('normalizes exam session badges from metadata or text', () => {
    assert.equal(extractQuestionDateOrSession({ session: 'Rattrapage 2021' }), 'Rattrapage 2021');
    assert.equal(extractQuestionDateOrSession({ explanation: 'Source : Diapo 2024 Dr Nafai • Résidanat 2022' }), 'Résidanat 2022');
  });

  it('formats glued medical content into structured HTML blocks', () => {
    const out = formatMedicalContent('Rappel : Signe clé\nA-Vrai : Justification');
    assert.ok(out.includes('medical-section-title'));
    assert.ok(out.includes('<strong>A) Vrai</strong>'));
  });

  it('debounces rapid calls and invokes only the trailing call', async () => {
    let count = 0;
    let lastVal = null;
    const fn = debounce((val) => {
      count++;
      lastVal = val;
    }, 30);

    fn('a');
    fn('ab');
    fn('abc');
    assert.equal(count, 0);

    await new Promise(r => setTimeout(r, 60));
    assert.equal(count, 1);
    assert.equal(lastVal, 'abc');
  });

  it('sanitizeUrl blocks dangerous schemes, SVG/HTML data URIs, protocol-relative URLs, and invalid inputs', () => {
    assert.equal(sanitizeUrl('javascript:alert(1)'), '');
    assert.equal(sanitizeUrl('  \x00JaVa\tScRiPt:alert(1)'), '');
    assert.equal(sanitizeUrl('vbscript:msgbox(1)'), '');
    assert.equal(sanitizeUrl('file:///etc/passwd'), '');
    assert.equal(sanitizeUrl('blob:https://example.com/1234'), '');
    assert.equal(sanitizeUrl('data:text/html,<script>alert(1)</script>'), '');
    assert.equal(sanitizeUrl('data:text/html;base64,PHNjcmlwdD4=', { allowDataImage: true }), '');
    assert.equal(sanitizeUrl('data:image/svg+xml;base64,PHN2Zz4=', { allowDataImage: true }), '');
    assert.equal(sanitizeUrl('//evil.com/payload.png'), '');
    assert.equal(sanitizeUrl('ftp://example.com/file.png'), '');
    assert.equal(sanitizeUrl('example.com/no-scheme'), '');
    assert.equal(sanitizeUrl(''), '');
    assert.equal(sanitizeUrl(null), '');
    assert.equal(sanitizeUrl(undefined), '');
    assert.equal(sanitizeUrl(42), '');
  });

  it('sanitizeUrl allows https, relative paths when enabled, and raster base64 data images only when opted in', () => {
    assert.equal(
      sanitizeUrl('https://mmrusadmemqimglqgtzf.supabase.co/storage/v1/object/public/img.jpg'),
      'https://mmrusadmemqimglqgtzf.supabase.co/storage/v1/object/public/img.jpg'
    );
    assert.equal(sanitizeUrl('http://localhost:3000/test.png'), 'http://localhost:3000/test.png');

    assert.equal(sanitizeUrl('./assets/radio.png'), './assets/radio.png');
    assert.equal(sanitizeUrl('../img/ecg.jpg'), '../img/ecg.jpg');
    assert.equal(sanitizeUrl('/icon-192.png'), '/icon-192.png');
    assert.equal(sanitizeUrl('./assets/radio.png', { allowRelative: false }), '');
    assert.equal(sanitizeUrl('/icon-192.png', { allowRelative: false }), '');

    const pngData = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAAB';
    const webpData = 'data:image/webp;base64,UklGRh4AAABXRUJQ';
    assert.equal(sanitizeUrl(pngData), '');
    assert.equal(sanitizeUrl(pngData, { allowDataImage: true }), pngData);
    assert.equal(sanitizeUrl(webpData, { allowDataImage: true }), webpData);
  });

  it('sanitizeUrl enforces allowedHosts strictly with HTTPS and subdomain matching without host spoofing', () => {
    const opts = {
      allowRelative: false,
      allowDataImage: false,
      allowedHosts: ['github.com', 'objects.githubusercontent.com']
    };

    assert.equal(
      sanitizeUrl('https://github.com/lkmqji/qcm-p-diatrie/releases/download/v1.7.0/PediaDrill.apk', opts),
      'https://github.com/lkmqji/qcm-p-diatrie/releases/download/v1.7.0/PediaDrill.apk'
    );
    assert.equal(
      sanitizeUrl('https://cdn.objects.githubusercontent.com/assets/PediaDrill.apk', opts),
      'https://cdn.objects.githubusercontent.com/assets/PediaDrill.apk'
    );

    // Must enforce HTTPS when allowedHosts is specified
    assert.equal(sanitizeUrl('http://github.com/lkmqji/qcm-p-diatrie/releases/latest', opts), '');
    // Must block spoofed suffixes / unrelated hosts
    assert.equal(sanitizeUrl('https://evil-github.com/PediaDrill.apk', opts), '');
    assert.equal(sanitizeUrl('https://github.com.evil.org/PediaDrill.apk', opts), '');
    assert.equal(sanitizeUrl('https://attacker.io/PediaDrill.apk', opts), '');
    assert.equal(sanitizeUrl('./local.apk', opts), '');

    // Relative paths remain allowed if allowRelative is true
    assert.equal(
      sanitizeUrl('./local.png', { allowRelative: true, allowedHosts: ['github.com'] }),
      './local.png'
    );
  });

  it('formatMedicalContent preserves medical acronyms, camelCase proper nouns, and URLs while splitting glued sentences', () => {
    const medicalSample = [
      'Déficit en IgA et sIgA, dosage HbA1c, perfusion de NaCl 0,9%, pH < 7,20 et K+ en mEq/L.',
      'Syndrome de DiGeorge, milieu de MacConkey, signe de McBurney sur PédiaDrill et UpToDate.',
      'Référence : https://example.org/CoursPediatrie/CasClinique2026',
      'Enfant non vaccinéContamination à partir d\'un foyer ORL.'
    ].join('\n');

    const html = formatMedicalContent(medicalSample);

    for (const token of ['IgA', 'sIgA', 'HbA1c', 'NaCl', 'pH', 'mEq', 'DiGeorge', 'MacConkey', 'McBurney', 'PédiaDrill', 'UpToDate']) {
      assert.ok(html.includes(token), `Expected medical term "${token}" to remain intact`);
      assert.equal(html.includes(`${token.slice(0, 2)}.`), false, `Term "${token}" should not be split`);
    }

    assert.ok(
      html.includes('https://example.org/CoursPediatrie/CasClinique2026'),
      'Expected URL containing camelCase segments to remain intact'
    );

    // Glued French sentence should still be cleanly separated
    assert.equal(html.includes('vaccinéContamination'), false, 'Expected glued French prose to be split');
    assert.ok(html.includes('vacciné.') && html.includes('Contamination'), 'Expected split into distinct sentences');
  });

  it('formatMedicalContent strips hidden ASCII control characters and zero-width markers', () => {
    const dirty = 'Diagnostic\u0007 clinique\u001F :\u200B fièvre persistante\u000B';
    const html = formatMedicalContent(dirty);
    assert.equal(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u200B]/.test(html), false);
    assert.ok(html.includes('Diagnostic'));
    assert.ok(html.includes('fièvre persistante'));
  });
});
