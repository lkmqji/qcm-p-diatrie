import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

import {
  NOTEBOOK_EXPORT_SCHEMA,
  getAvailableExportCatalog,
  buildNotebookExportPayload
} from '../src/services/notebookExport.js';
import { resolveStorageKey } from '../src/services/storageScope.js';

function createMockDeps() {
  const modules = [
    { id: 'pediatrie', title: 'Pédiatrie & Chirurgie Pédiatrique', shortTitle: 'Pédiatrie' },
    { id: 'psychiatrie', title: 'Psychiatrie & Pédopsychiatrie', shortTitle: 'Psychiatrie' }
  ];

  const questionsByUid = {
    'ped_q1': {
      uid: 'ped_q1',
      chapterTitle: 'Généralités',
      question: 'Question QCM Pédiatrie ?',
      is_croq: false,
      options: [
        { letter: 'A', text: 'Option A', is_correct: true },
        { letter: 'B', text: 'Option B', is_correct: false }
      ],
      explanation: 'Explication officielle A.'
    },
    'ped_q2': {
      uid: 'ped_q2',
      chapterTitle: 'Néonatalogie',
      question: 'Question CROQ Pédiatrie ?',
      is_croq: true,
      croq_answer: 'Réponse CROQ attendue',
      explanation: 'Explication CROQ.'
    },
    'psy_q1': {
      uid: 'psy_q1',
      chapterTitle: 'Généralités',
      question: 'Cas clinique Psychiatrie ?',
      clinical_case: 'Patient âgé de 25 ans...',
      is_croq: false,
      options: [
        { letter: 'A', text: 'Traitement X', is_correct: true }
      ],
      explanation: 'Explication Psy.'
    }
  };

  const notesByModule = {
    pediatrie: [
      {
        id: 'n1',
        questionUid: 'ped_q1',
        chapterTitle: 'Généralités',
        questionText: 'Question QCM Pédiatrie ?',
        userAnswer: 'B',
        modelUsed: 'gemini-2.5-flash',
        reasoningNote: 'Piège classique sur A.',
        timestamp: 1000
      },
      {
        id: 'n2',
        questionUid: 'ped_q2',
        chapterTitle: 'Néonatalogie',
        questionText: 'Question CROQ Pédiatrie ?',
        isCroq: true,
        score: 40,
        userAnswer: 'Ma réponse partielle',
        modelUsed: 'Base Officielle (Auto-Raisonnement)',
        reasoningNote: 'Oubli du critère majeur.',
        timestamp: 2000
      }
    ],
    psychiatrie: [
      {
        id: 'n3',
        questionUid: 'psy_q1',
        chapterTitle: 'Généralités',
        questionText: 'Cas clinique Psychiatrie ?',
        userAnswer: 'B',
        modelUsed: 'gemini-2.5-flash',
        reasoningNote: 'Analyse cas clinique.',
        timestamp: 3000
      }
    ]
  };

  const storageMap = new Map([
    [
      resolveStorageKey('drill_state', 'psychiatrie'),
      JSON.stringify({
        stats: { psy_q1: { done: true, mistakes: 3 } },
        flaggedQuestions: { psy_q1: true },
        personalNotes: { psy_q1: 'Perle psy importante' }
      })
    ]
  ]);

  return {
    getAvailableModules: () => modules,
    getActiveModuleId: () => 'pediatrie',
    findQuestionGlobally: (uid) => questionsByUid[uid] || null,
    localStorage: {
      getItem: (k) => storageMap.get(k) || null
    },
    queueEngine: {
      stats: { ped_q1: { done: false, mistakes: 2 }, ped_q2: { done: false, mistakes: 1 } },
      flaggedQuestions: { ped_q1: true },
      personalNotes: { ped_q1: 'Perle pédiatrie' },
      getReasoningNotes: (modId) => notesByModule[modId] || []
    }
  };
}

test('NotebookExport — builds multi-module catalog and exports selected modules/chapters/statuses/types', () => {
  const deps = createMockDeps();
  const catalog = getAvailableExportCatalog(deps);

  assert.equal(catalog.length, 2);
  assert.equal(catalog[0].moduleId, 'pediatrie');
  assert.equal(catalog[0].totalQuestions, 2);
  assert.equal(catalog[1].moduleId, 'psychiatrie');
  assert.equal(catalog[1].totalQuestions, 1);

  // Full export across both modules
  const fullPayload = buildNotebookExportPayload({
    moduleIds: ['pediatrie', 'psychiatrie'],
    chapterKeys: null,
    statuses: ['all'],
    types: ['qcm', 'croq', 'clinical_case']
  }, deps);

  assert.equal(fullPayload.schema, NOTEBOOK_EXPORT_SCHEMA);
  assert.equal(fullPayload.summary.totalModules, 2);
  assert.equal(fullPayload.summary.totalChapters, 3);
  assert.equal(fullPayload.summary.totalQuestions, 3);
  assert.equal(fullPayload.summary.totalAnalyses, 3);
  assert.equal(fullPayload.summary.totalMistakes, 6);

  // Non-active module metadata (psychiatrie) is accurately hydrated from localStorage
  const psyChap = fullPayload.modules[1].chapters[0];
  assert.equal(psyChap.questions[0].type, 'clinical_case');
  assert.equal(psyChap.questions[0].isMastered, true);
  assert.equal(psyChap.questions[0].isFlagged, true);
  assert.equal(psyChap.questions[0].personalNote, 'Perle psy importante');

  // Filter only "Généralités" in psychiatrie (not pediatrie) + flagged
  const targetedPayload = buildNotebookExportPayload({
    moduleIds: ['pediatrie', 'psychiatrie'],
    chapterKeys: ['psychiatrie::Généralités'],
    statuses: ['flagged'],
    types: ['clinical_case']
  }, deps);

  assert.equal(targetedPayload.summary.totalModules, 1);
  assert.equal(targetedPayload.summary.totalQuestions, 1);
  assert.equal(targetedPayload.modules[0].moduleId, 'psychiatrie');

  // Filter "no-ai" should match ped_q2 (Base Officielle Auto-Raisonnement)
  const noAiPayload = buildNotebookExportPayload({
    moduleIds: ['pediatrie', 'psychiatrie'],
    chapterKeys: null,
    statuses: ['no-ai'],
    types: ['qcm', 'croq', 'clinical_case']
  }, deps);

  assert.equal(noAiPayload.summary.totalQuestions, 1);
  assert.equal(noAiPayload.modules[0].chapters[0].questions[0].uid, 'ped_q2');
  assert.equal(noAiPayload.modules[0].chapters[0].questions[0].type, 'croq');

  // Empty module selection yields 0 questions safely
  const emptyPayload = buildNotebookExportPayload({
    moduleIds: [],
    chapterKeys: [],
    statuses: ['all'],
    types: ['qcm']
  }, deps);
  assert.equal(emptyPayload.summary.totalQuestions, 0);
  assert.deepEqual(emptyPayload.modules, []);
});

test('NotebookExport — UI button and export modal are present in template.html and built index.html', () => {
  const rootDir = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
  for (const rel of ['template.html', 'index.html']) {
    const html = fs.readFileSync(path.join(rootDir, rel), 'utf8');
    assert.ok(html.includes('id="btn-open-notebook-export"'), `${rel} must include btn-open-notebook-export`);
    assert.ok(html.includes('id="modal-notebook-export"'), `${rel} must include modal-notebook-export`);
    assert.ok(html.includes('id="btn-confirm-notebook-export"'), `${rel} must include btn-confirm-notebook-export`);
  }
});
