// ============================================================
// Script de Normalisation des QCM de Gynécologie - Obstétrique
// Convertit qcm-gényco/*.json -> src/data/gyneco_chapters.* & gyneco_questions.*
// ============================================================

const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'qcm-gényco');
const dataDir = path.join(__dirname, 'src', 'data');

if (!fs.existsSync(srcDir)) {
  console.error('[gyneco-builder] Dossier qcm-gényco introuvable !');
  process.exit(1);
}

const RAW_HTML_TAG_RE = /<\/?(?:p|b|i|u|br|div|span|strong|em|ul|ol|li|h[1-6]|table|tr|td|th|font|script|style)\b[^>]*>/gi;

function cleanMedicalText(value) {
  if (value === null || value === undefined) return '';
  const cleaned = String(value)
    .replace(RAW_HTML_TAG_RE, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, ' ')
    .replace(/[ \t]{2,}/g, ' ')
    .trim();
  if (/^(null|undefined|n\/a)$/i.test(cleaned)) {
    return '';
  }
  return cleaned;
}

const files = fs.readdirSync(srcDir).filter(f => f.endsWith('.json')).sort();
console.log(`[gyneco-builder] Traitement de ${files.length} fichiers de cours de gynécologie...`);

const chapters = [];
const allQuestions = [];

files.forEach(f => {
  const filePath = path.join(srcDir, f);
  const raw = fs.readFileSync(filePath, 'utf8');
  const content = JSON.parse(raw);

  const chapterId = f.replace('.json', '');
  const chapterTitle = (content.course && content.course.title)
    ? cleanMedicalText(content.course.title)
    : chapterId.replace(/_/g, ' ');

  const rawQuestions = content.questions || [];
  let croqCount = 0;

  const normalizedQuestions = rawQuestions.map((q, idx) => {
    const isCroq = !!q.is_croq;
    if (isCroq) croqCount++;

    const rawOptions = (q.options || []).map(opt => ({
      id: opt.id || (idx * 10 + 1),
      letter: (opt.letter || '').trim(),
      text: cleanMedicalText(opt.text),
      is_correct: !!opt.is_correct
    }));

    // Déduplique les options au texte identique (en conservant en priorité l'option is_correct: true)
    const optionByNormText = new Map();
    for (const opt of rawOptions) {
      const norm = opt.text.trim().toLowerCase().replace(/\s+/g, ' ');
      if (!norm) continue;
      if (!optionByNormText.has(norm)) {
        optionByNormText.set(norm, opt);
      } else if (opt.is_correct && !optionByNormText.get(norm).is_correct) {
        optionByNormText.set(norm, opt);
      }
    }
    const options = Array.from(optionByNormText.values());

    const correctCount = options.filter(o => o.is_correct).length;
    let qType = 'QCU';
    if (isCroq) {
      qType = 'CROQ';
    } else if (correctCount > 1) {
      qType = 'QCM';
    } else if (q.metadata && q.metadata.type) {
      qType = q.metadata.type === 'QROC' ? 'CROQ' : q.metadata.type;
    }

    const questionText = cleanMedicalText(q.question || q.statement || '');
    let explanationText = cleanMedicalText(q.explanation || '');
    if (!explanationText && q.explanation_html) {
      explanationText = cleanMedicalText(
        String(q.explanation_html).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ')
      );
    }

    const clinicalCaseText = q.clinical_case ? cleanMedicalText(q.clinical_case) : null;
    const sessionText = q.session ? cleanMedicalText(q.session) : '';

    return {
      uid: `gyneco_${chapterId}_${q.id || (idx + 1)}`,
      chapterId: chapterId,
      chapterTitle: chapterTitle,
      id: q.id || (idx + 1),
      type: qType,
      is_croq: isCroq,
      is_cas_clinique: !!(q.is_cas_clinique || q.case_id),
      ...(sessionText ? { session: sessionText } : {}),
      clinical_case: clinicalCaseText,
      question: questionText,
      options: options,
      croq_answer: cleanMedicalText(q.croq_answer || ''),
      explanation: explanationText,
      media_urls: Array.isArray(q.media_urls) ? q.media_urls : []
    };
  });

  chapters.push({
    id: chapterId,
    title: chapterTitle,
    count: normalizedQuestions.length,
    croqCount: croqCount
  });

  allQuestions.push(...normalizedQuestions);
});

console.log(`[gyneco-builder] Compilé : ${chapters.length} chapitres, ${allQuestions.length} questions.`);

// 1. Sauvegarde gyneco_chapters
const chaptersJsonPath = path.join(dataDir, 'gyneco_chapters.json');
fs.writeFileSync(chaptersJsonPath, JSON.stringify(chapters, null, 2), 'utf8');

const chaptersJsPath = path.join(dataDir, 'gyneco_chapters.js');
fs.writeFileSync(chaptersJsPath, `window.GYNECO_CHAPTERS = ${JSON.stringify(chapters, null, 2)};\n`, 'utf8');

// 2. Sauvegarde gyneco_questions
const questionsJsonPath = path.join(dataDir, 'gyneco_questions.json');
fs.writeFileSync(questionsJsonPath, JSON.stringify(allQuestions, null, 2), 'utf8');

const questionsJsPath = path.join(dataDir, 'gyneco_questions.js');
fs.writeFileSync(questionsJsPath, `window.GYNECO_QUESTIONS = ${JSON.stringify(allQuestions)};\n`, 'utf8');

console.log('[gyneco-builder] Fichiers générés avec succès dans src/data/ !');
