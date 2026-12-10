import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { installMockBrowserEnv } from './helpers/mockDom.js';

installMockBrowserEnv();

const { MEDICAL_YEARS } = await import('../src/services/moduleCatalog.js');

const ROOT_DIR = path.resolve(import.meta.dirname, '..');
const DATA_DIR = path.join(ROOT_DIR, 'src', 'data');

const DATASETS = [
  {
    moduleId: 'pediatrie',
    label: 'Pédiatrie',
    questionsJson: 'questions.json',
    questionsJs: 'questions.js',
    questionsGlobal: 'PEDIA_QUESTIONS',
    chaptersJson: 'chapters.json',
    chaptersJs: 'chapters.js',
    chaptersGlobal: 'PEDIA_CHAPTERS',
    expectedPrefix: ''
  },
  {
    moduleId: 'psychiatrie',
    label: 'Psychiatrie',
    questionsJson: 'psy_questions.json',
    questionsJs: 'psy_questions.js',
    questionsGlobal: 'PSY_QUESTIONS',
    chaptersJson: 'psy_chapters.json',
    chaptersJs: 'psy_chapters.js',
    chaptersGlobal: 'PSY_CHAPTERS',
    expectedPrefix: 'psy_'
  },
  {
    moduleId: 'gynecologie_5',
    label: 'Gynécologie',
    questionsJson: 'gyneco_questions.json',
    questionsJs: 'gyneco_questions.js',
    questionsGlobal: 'GYNECO_QUESTIONS',
    chaptersJson: 'gyneco_chapters.json',
    chaptersJs: 'gyneco_chapters.js',
    chaptersGlobal: 'GYNECO_CHAPTERS',
    expectedPrefix: 'gyneco_'
  }
];

function loadJsonData(filename) {
  return JSON.parse(fs.readFileSync(path.join(DATA_DIR, filename), 'utf8'));
}

function loadJsGlobalData(filename, globalProp) {
  const code = fs.readFileSync(path.join(DATA_DIR, filename), 'utf8');
  const sandbox = { window: {} };
  vm.runInNewContext(code, sandbox, { filename });
  // Normalize VM-realm prototypes into host realm for strict deepEqual comparison
  return JSON.parse(JSON.stringify(sandbox.window[globalProp]));
}

const ASCII_CONTROL_CHAR_RE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/;
const RAW_HTML_TAG_RE = /<\/?(?:p|b|i|u|br|div|span|strong|em|ul|ol|li|h[1-6]|table|tr|td|th|font|script|style)\b[^>]*>/i;

describe('Medical Question Bank Data Integrity (Pédiatrie, Psychiatrie & Gynécologie)', () => {
  const loaded = DATASETS.map(ds => ({
    ...ds,
    questions: loadJsonData(ds.questionsJson),
    chapters: loadJsonData(ds.chaptersJson)
  }));

  it('maintains 100% .json <-> .js parity for questions and chapters in both modules', () => {
    for (const ds of loaded) {
      const jsQuestions = loadJsGlobalData(ds.questionsJs, ds.questionsGlobal);
      const jsChapters = loadJsGlobalData(ds.chaptersJs, ds.chaptersGlobal);

      assert.ok(Array.isArray(jsQuestions) && jsQuestions.length > 0, `${ds.questionsJs} must define non-empty array`);
      assert.ok(Array.isArray(jsChapters) && jsChapters.length > 0, `${ds.chaptersJs} must define non-empty array`);

      assert.deepEqual(jsQuestions, ds.questions, `${ds.label}: ${ds.questionsJs} diverges from ${ds.questionsJson}`);
      assert.deepEqual(jsChapters, ds.chapters, `${ds.label}: ${ds.chaptersJs} diverges from ${ds.chaptersJson}`);
    }
  });

  it('matches MEDICAL_YEARS Year 5 declared course and QCM counts for available modules', () => {
    const year5 = MEDICAL_YEARS.find(y => y.year === 5);
    assert.ok(year5, 'Year 5 must exist in MEDICAL_YEARS');

    for (const ds of loaded) {
      const modMeta = year5.modules.find(m => m.id === ds.moduleId);
      assert.ok(modMeta, `${ds.moduleId} must exist in Year 5 catalog`);
      assert.equal(modMeta.courses, ds.chapters.length, `${ds.label}: catalog courses count mismatch`);
      assert.equal(modMeta.qcm, ds.questions.length, `${ds.label}: catalog QCM count mismatch`);
    }
  });

  it('has 0 duplicate UIDs within each module and globally across both modules, with valid UID prefixes', () => {
    const globalUids = new Set();

    for (const ds of loaded) {
      const moduleUids = new Set();
      const duplicates = [];
      const badPrefixes = [];

      for (const q of ds.questions) {
        assert.ok(typeof q.uid === 'string' && q.uid.trim().length > 0, `${ds.label}: question missing uid`);
        if (moduleUids.has(q.uid) || globalUids.has(q.uid)) {
          duplicates.push(q.uid);
        }
        moduleUids.add(q.uid);
        globalUids.add(q.uid);

        if (ds.expectedPrefix) {
          if (!q.uid.startsWith(ds.expectedPrefix)) badPrefixes.push(q.uid);
        } else if (q.uid.startsWith('psy_') || q.uid.startsWith('gyneco_')) {
          badPrefixes.push(q.uid);
        }
      }

      assert.deepEqual(duplicates, [], `${ds.label}: duplicate UIDs found`);
      assert.deepEqual(badPrefixes, [], `${ds.label}: invalid UID prefix(es)`);
    }
  });

  it('has 0 orphaned chapter IDs and 0 chapter count / croqCount mismatches', () => {
    for (const ds of loaded) {
      const chapterIds = new Set(ds.chapters.map(c => c.id));
      const actualCounts = new Map();
      const actualCroqCounts = new Map();
      const orphans = [];

      for (const q of ds.questions) {
        if (!chapterIds.has(q.chapterId)) {
          orphans.push(`${q.uid} -> ${q.chapterId}`);
        }
        actualCounts.set(q.chapterId, (actualCounts.get(q.chapterId) || 0) + 1);
        if (q.is_croq) {
          actualCroqCounts.set(q.chapterId, (actualCroqCounts.get(q.chapterId) || 0) + 1);
        }
      }

      assert.deepEqual(orphans, [], `${ds.label}: orphaned chapterId(s)`);

      const mismatches = [];
      let declaredTotal = 0;
      for (const ch of ds.chapters) {
        declaredTotal += ch.count;
        const actual = actualCounts.get(ch.id) || 0;
        if (actual !== ch.count) {
          mismatches.push(`${ch.id}: declared count=${ch.count}, actual=${actual}`);
        }
        if (typeof ch.croqCount === 'number') {
          const actualCroq = actualCroqCounts.get(ch.id) || 0;
          if (actualCroq !== ch.croqCount) {
            mismatches.push(`${ch.id}: declared croqCount=${ch.croqCount}, actual=${actualCroq}`);
          }
        }
      }

      assert.deepEqual(mismatches, [], `${ds.label}: chapter count mismatch(es)`);
      assert.equal(declaredTotal, ds.questions.length, `${ds.label}: sum of chapter counts must equal questions.length`);
    }
  });

  it('has 0 empty croq_answer on is_croq questions and normalizes QROC -> CROQ', () => {
    for (const ds of loaded) {
      const emptyCroqs = [];
      const legacyQrocTypes = [];

      for (const q of ds.questions) {
        if (q.type === 'QROC') {
          legacyQrocTypes.push(q.uid);
        }
        if (q.is_croq) {
          if (typeof q.croq_answer !== 'string' || q.croq_answer.trim().length === 0) {
            emptyCroqs.push(q.uid);
          }
        }
      }

      assert.deepEqual(emptyCroqs, [], `${ds.label}: is_croq question(s) missing croq_answer`);
      assert.deepEqual(legacyQrocTypes, [], `${ds.label}: unnormalized QROC type found`);
    }
  });

  it('has 0 contradictory duplicate options (same option text with mixed is_correct flags)', () => {
    for (const ds of loaded) {
      const contradictions = [];

      for (const q of ds.questions) {
        if (!Array.isArray(q.options) || q.options.length === 0) continue;
        const seenTextToCorrect = new Map();
        for (const opt of q.options) {
          const normalized = String(opt?.text || '').trim().toLowerCase().replace(/\s+/g, ' ');
          if (!normalized) continue;
          const flag = Boolean(opt.is_correct);
          if (seenTextToCorrect.has(normalized) && seenTextToCorrect.get(normalized) !== flag) {
            contradictions.push(`${q.uid}: "${opt.text}"`);
          }
          seenTextToCorrect.set(normalized, flag);
        }
      }

      assert.deepEqual(contradictions, [], `${ds.label}: contradictory duplicate option(s) found`);
    }
  });

  it('has 0 ASCII control chars, 0 raw HTML tags (<p >, <b >, etc.), and 0 literal "null" explanations', () => {
    for (const ds of loaded) {
      const ctrlHits = [];
      const htmlHits = [];
      const literalNullHits = [];

      for (const q of ds.questions) {
        const fields = [
          ['question', q.question],
          ['clinical_case', q.clinical_case],
          ['croq_answer', q.croq_answer],
          ['explanation', q.explanation],
          ...(Array.isArray(q.options) ? q.options.map((o, idx) => [`option[${idx}]`, o?.text]) : [])
        ];

        for (const [fieldName, val] of fields) {
          if (typeof val !== 'string' || !val) continue;
          if (ASCII_CONTROL_CHAR_RE.test(val)) {
            ctrlHits.push(`${q.uid}.${fieldName}`);
          }
          if (RAW_HTML_TAG_RE.test(val)) {
            htmlHits.push(`${q.uid}.${fieldName}: ${val.match(RAW_HTML_TAG_RE)[0]}`);
          }
          if (val.trim().toLowerCase() === 'null') {
            literalNullHits.push(`${q.uid}.${fieldName}`);
          }
        }
      }

      assert.deepEqual(ctrlHits, [], `${ds.label}: ASCII control characters found`);
      assert.deepEqual(htmlHits, [], `${ds.label}: raw HTML tags found`);
      assert.deepEqual(literalNullHits, [], `${ds.label}: literal "null" text found`);
    }
  });

  it('includes ECOS 1 and ECOS 2 series in Psychiatrie with complete options, correct answers, and explanations', () => {
    const psy = loaded.find(ds => ds.moduleId === 'psychiatrie');
    assert.ok(psy, 'Psychiatrie dataset must be loaded');

    const ecos1Chapter = psy.chapters.find(c => c.id === 'ecos_1');
    const ecos2Chapter = psy.chapters.find(c => c.id === 'ecos_2');
    assert.deepEqual(ecos1Chapter, { id: 'ecos_1', title: 'ECOS 1', count: 20, croqCount: 0 });
    assert.deepEqual(ecos2Chapter, { id: 'ecos_2', title: 'ECOS 2', count: 20, croqCount: 0 });

    const ecos1Qs = psy.questions.filter(q => q.chapterId === 'ecos_1');
    const ecos2Qs = psy.questions.filter(q => q.chapterId === 'ecos_2');
    assert.equal(ecos1Qs.length, 20);
    assert.equal(ecos2Qs.length, 20);
    assert.equal(ecos1Qs.filter(q => q.is_cas_clinique).length, 20);
    assert.equal(ecos2Qs.filter(q => !q.is_cas_clinique).length, 10);
    assert.equal(ecos2Qs.filter(q => q.is_cas_clinique).length, 10);

    for (const q of [...ecos1Qs, ...ecos2Qs]) {
      assert.ok(Array.isArray(q.options) && q.options.length >= 4, `${q.uid}: must have >= 4 options`);
      assert.ok(q.options.some(o => o.is_correct), `${q.uid}: must have at least 1 correct option`);
      assert.ok(typeof q.explanation === 'string' && q.explanation.trim().length > 10, `${q.uid}: must have explanation`);
      assert.ok(/\((?:RJ|RF)\)/i.test(q.question) || /\bsauf\b/i.test(q.question), `${q.uid}: must clearly state RJ/RF/sauf`);
    }
  });
});
