// ============================================================================
// Service d'Extraction JSON Personnalisée du Carnet de Raisonnement IA
// ============================================================================
import {
  getActiveModuleId,
  getAvailableModules,
  doesQuestionBelongToModule,
  normalizeModuleId
} from './moduleCatalog.js';
import {
  resolveStorageKey
} from './storageScope.js';
import {
  findQuestionGlobally
} from './queueEngine.js';

export const NOTEBOOK_EXPORT_SCHEMA = 'pediadrill.notebook.export.v1';
export const NOTEBOOK_EXPORT_TYPES = ['qcm', 'croq', 'clinical_case'];
export const NOTEBOOK_EXPORT_STATUSES = ['unmastered', 'mastered', 'no-ai', 'flagged'];

function isRealAiAttempt(attempt) {
  if (!attempt || !attempt.modelUsed) return false;
  const model = String(attempt.modelUsed).toLowerCase().trim();
  if (!model) return false;
  if (
    model.includes('auto-raisonnement') ||
    model.includes('hors-ligne') ||
    model.includes('base officielle') ||
    model.includes('examen blanc') ||
    model.includes('locale')
  ) {
    return false;
  }
  return true;
}

function resolveDefaultChapter(moduleId) {
  const norm = normalizeModuleId(moduleId);
  if (norm === 'psychiatrie') return 'Psychiatrie Générale';
  if (norm === 'gynecologie_5') return 'Gynécologie Générale';
  return 'Pédiatrie Générale';
}

function readModuleScopedDrillMeta(moduleId, deps = {}) {
  const targetMod = normalizeModuleId(moduleId);
  const activeMod = normalizeModuleId(
    typeof deps.getActiveModuleId === 'function' ? deps.getActiveModuleId() : getActiveModuleId()
  );
  const qe = deps.queueEngine || (typeof queueEngine !== 'undefined' ? queueEngine : null);

  if (targetMod === activeMod && qe) {
    return {
      stats: qe.stats || {},
      flaggedQuestions: qe.flaggedQuestions || {},
      personalNotes: qe.personalNotes || {}
    };
  }

  const storage = deps.localStorage || (typeof localStorage !== 'undefined' ? localStorage : null);
  if (!storage || typeof storage.getItem !== 'function') {
    return { stats: {}, flaggedQuestions: {}, personalNotes: {} };
  }

  try {
    const key = resolveStorageKey('drill_state', targetMod);
    const raw = storage.getItem(key);
    if (!raw) return { stats: {}, flaggedQuestions: {}, personalNotes: {} };
    const parsed = JSON.parse(raw);
    return {
      stats: (parsed && parsed.stats) || {},
      flaggedQuestions: (parsed && parsed.flaggedQuestions) || {},
      personalNotes: (parsed && parsed.personalNotes) || {}
    };
  } catch {
    return { stats: {}, flaggedQuestions: {}, personalNotes: {} };
  }
}

function resolveQuestionType(primary, fullQ) {
  if (fullQ && fullQ.clinical_case && String(fullQ.clinical_case).trim().length > 0) {
    return 'clinical_case';
  }
  if (primary && primary.isClinicalCase) {
    return 'clinical_case';
  }
  if ((primary && primary.isCroq) || (fullQ && fullQ.is_croq)) {
    return 'croq';
  }
  return 'qcm';
}

function extractCorrectAnswers(primary, fullQ, type) {
  if (type === 'croq') {
    const ans = (fullQ && fullQ.croq_answer) || (primary && primary.correctAnswer) || '';
    return ans ? [ans] : [];
  }
  const opts = (fullQ && Array.isArray(fullQ.options) && fullQ.options.length > 0)
    ? fullQ.options
    : (Array.isArray(primary?.options) ? primary.options : []);
  return opts
    .filter(o => o && o.is_correct)
    .map(o => `${o.letter}. ${o.text}`);
}

export function collectModuleNotebookSnapshot(moduleId, deps = {}) {
  const targetMod = normalizeModuleId(moduleId);
  const qe = deps.queueEngine || (typeof queueEngine !== 'undefined' ? queueEngine : null);
  const lookupFn = deps.findQuestionGlobally || (uid => {
    if (qe && typeof qe.findQuestionGlobally === 'function') {
      return qe.findQuestionGlobally(uid);
    }
    return findQuestionGlobally(uid);
  });

  const rawNotes = qe && typeof qe.getReasoningNotes === 'function'
    ? qe.getReasoningNotes(targetMod)
    : [];

  const scopedNotes = (Array.isArray(rawNotes) ? rawNotes : []).filter(
    n => n && (!n.questionUid || doesQuestionBelongToModule(n.questionUid, targetMod))
  );

  const meta = readModuleScopedDrillMeta(targetMod, deps);
  const defaultChap = resolveDefaultChapter(targetMod);
  const chapterMap = new Map();

  scopedNotes.forEach(note => {
    const fullQ = note.questionUid ? lookupFn(note.questionUid) : null;
    const chapTitle = (fullQ && fullQ.chapterTitle) || (note.chapterTitle && note.chapterTitle.trim()) || defaultChap;
    const qKey = note.questionUid || (fullQ && fullQ.question) || note.questionText || note.id;

    if (!chapterMap.has(chapTitle)) {
      chapterMap.set(chapTitle, new Map());
    }
    const qMap = chapterMap.get(chapTitle);
    if (!qMap.has(qKey)) {
      qMap.set(qKey, []);
    }
    qMap.get(qKey).push(note);
  });

  const chapters = [];
  for (const [chapTitle, qMap] of chapterMap.entries()) {
    const questions = [];
    for (const [, attempts] of qMap.entries()) {
      attempts.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
      const primary = attempts[0];
      const uid = primary.questionUid || '';
      const fullQ = uid ? lookupFn(uid) : null;
      const statsEntry = (uid && meta.stats[uid]) || null;
      const isMastered = Boolean(statsEntry && statsEntry.done);
      const isFlagged = Boolean(uid && meta.flaggedQuestions && meta.flaggedQuestions[uid]);
      const personalNote = uid && meta.personalNotes && typeof meta.personalNotes[uid] === 'string'
        ? meta.personalNotes[uid]
        : '';
      const hasRealAi = isRealAiAttempt(primary);
      const qType = resolveQuestionType(primary, fullQ);
      const totalMistakes = Math.max(attempts.length, statsEntry ? (statsEntry.mistakes || 0) : 0);

      const optionsList = (fullQ && Array.isArray(fullQ.options) && fullQ.options.length > 0)
        ? fullQ.options.map(o => ({ letter: o.letter, text: o.text, isCorrect: Boolean(o.is_correct) }))
        : (Array.isArray(primary.options) ? primary.options.map(o => ({ letter: o.letter, text: o.text, isCorrect: Boolean(o.is_correct) })) : []);

      questions.push({
        uid,
        type: qType,
        question: (fullQ && (fullQ.question || fullQ.statement)) || primary.questionText || '',
        clinicalCase: (fullQ && fullQ.clinical_case) || null,
        options: optionsList,
        correctAnswers: extractCorrectAnswers(primary, fullQ, qType),
        officialExplanation: (fullQ && fullQ.explanation) || primary.officialExplanation || '',
        isMastered,
        isFlagged,
        hasRealAi,
        totalMistakes,
        latestTimestamp: primary.timestamp || 0,
        personalNote,
        attempts: attempts.map(a => ({
          id: a.id || null,
          timestamp: a.timestamp || null,
          userAnswer: a.userAnswer || '',
          score: (a.score !== undefined && a.score !== null) ? a.score : null,
          modelUsed: a.modelUsed || '',
          reasoningNote: a.reasoningNote || ''
        }))
      });
    }

    questions.sort((a, b) => (b.latestTimestamp || 0) - (a.latestTimestamp || 0));
    chapters.push({
      chapterTitle: chapTitle,
      chapterKey: `${targetMod}::${chapTitle}`,
      totalQuestions: questions.length,
      totalNotes: questions.reduce((s, q) => s + q.attempts.length, 0),
      totalMistakes: questions.reduce((s, q) => s + q.totalMistakes, 0),
      questions
    });
  }

  chapters.sort((a, b) => a.chapterTitle.localeCompare(b.chapterTitle, 'fr'));
  return {
    moduleId: targetMod,
    chapters
  };
}

export function getAvailableExportCatalog(deps = {}) {
  const modules = typeof deps.getAvailableModules === 'function'
    ? deps.getAvailableModules()
    : getAvailableModules();

  return (Array.isArray(modules) ? modules : []).map(mod => {
    const snapshot = collectModuleNotebookSnapshot(mod.id, deps);
    const totalQuestions = snapshot.chapters.reduce((s, c) => s + c.totalQuestions, 0);
    const totalNotes = snapshot.chapters.reduce((s, c) => s + c.totalNotes, 0);
    return {
      moduleId: mod.id,
      moduleTitle: mod.title,
      shortTitle: mod.shortTitle || mod.title,
      totalQuestions,
      totalNotes,
      chapters: snapshot.chapters.map(ch => ({
        chapterTitle: ch.chapterTitle,
        chapterKey: ch.chapterKey,
        totalQuestions: ch.totalQuestions,
        totalNotes: ch.totalNotes
      }))
    };
  });
}

function matchesStatusFilter(question, statuses) {
  if (!statuses || statuses.length === 0 || statuses.includes('all')) return true;
  return statuses.some(st => {
    if (st === 'unmastered') return !question.isMastered;
    if (st === 'mastered') return question.isMastered;
    if (st === 'no-ai') return !question.hasRealAi;
    if (st === 'flagged') return question.isFlagged;
    return false;
  });
}

export function buildNotebookExportPayload(selection = {}, deps = {}) {
  const modules = typeof deps.getAvailableModules === 'function'
    ? deps.getAvailableModules()
    : getAvailableModules();

  const selectedModuleIds = Array.isArray(selection.moduleIds) && selection.moduleIds.length > 0
    ? new Set(selection.moduleIds.map(normalizeModuleId))
    : new Set();

  const selectedChapterKeys = selection.chapterKeys instanceof Set
    ? selection.chapterKeys
    : (Array.isArray(selection.chapterKeys) ? new Set(selection.chapterKeys) : null);

  const selectedStatuses = Array.isArray(selection.statuses) && selection.statuses.length > 0
    ? selection.statuses
    : ['all'];

  const selectedTypes = Array.isArray(selection.types) && selection.types.length > 0
    ? new Set(selection.types)
    : new Set(NOTEBOOK_EXPORT_TYPES);

  const exportedModules = [];
  let totalChapters = 0;
  let totalQuestions = 0;
  let totalAnalyses = 0;
  let totalMistakes = 0;

  (Array.isArray(modules) ? modules : []).forEach(mod => {
    const modId = normalizeModuleId(mod.id);
    if (!selectedModuleIds.has(modId)) return;

    const snapshot = collectModuleNotebookSnapshot(modId, deps);
    const filteredChapters = [];

    snapshot.chapters.forEach(ch => {
      if (selectedChapterKeys !== null && !selectedChapterKeys.has(ch.chapterKey)) {
        return;
      }

      const filteredQuestions = ch.questions.filter(q => {
        if (!selectedTypes.has(q.type)) return false;
        if (!matchesStatusFilter(q, selectedStatuses)) return false;
        return true;
      });

      if (filteredQuestions.length === 0) return;

      totalChapters += 1;
      totalQuestions += filteredQuestions.length;
      totalAnalyses += filteredQuestions.reduce((s, q) => s + q.attempts.length, 0);
      totalMistakes += filteredQuestions.reduce((s, q) => s + q.totalMistakes, 0);

      filteredChapters.push({
        chapterTitle: ch.chapterTitle,
        totalQuestions: filteredQuestions.length,
        questions: filteredQuestions.map(q => ({
          uid: q.uid,
          type: q.type,
          question: q.question,
          ...(q.clinicalCase ? { clinicalCase: q.clinicalCase } : {}),
          options: q.options,
          correctAnswers: q.correctAnswers,
          officialExplanation: q.officialExplanation,
          isMastered: q.isMastered,
          isFlagged: q.isFlagged,
          hasRealAi: q.hasRealAi,
          totalMistakes: q.totalMistakes,
          personalNote: q.personalNote,
          attempts: q.attempts
        }))
      });
    });

    if (filteredChapters.length > 0) {
      exportedModules.push({
        moduleId: modId,
        moduleTitle: mod.title,
        chapters: filteredChapters
      });
    }
  });

  return {
    schema: NOTEBOOK_EXPORT_SCHEMA,
    exportedAt: new Date().toISOString(),
    filters: {
      modules: Array.from(selectedModuleIds),
      chapters: selectedChapterKeys === null ? 'all' : Array.from(selectedChapterKeys),
      statuses: selectedStatuses,
      types: Array.from(selectedTypes)
    },
    summary: {
      totalModules: exportedModules.length,
      totalChapters,
      totalQuestions,
      totalAnalyses,
      totalMistakes
    },
    modules: exportedModules
  };
}

export function downloadNotebookJsonFile(payload, customFilename = null) {
  if (typeof document === 'undefined' || typeof Blob === 'undefined' || typeof URL === 'undefined') {
    throw new Error('Environnement navigateur requis pour le téléchargement.');
  }
  const datePart = new Date().toISOString().slice(0, 10);
  const filename = customFilename || `pediadrill-carnet-${datePart}.json`;
  const jsonString = JSON.stringify(payload, null, 2);
  const blob = new Blob([jsonString], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => {
    try {
      URL.revokeObjectURL(url);
    } catch {
      // ignore
    }
  }, 1000);
  return filename;
}
