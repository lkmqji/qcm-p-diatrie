// ==========================================
// PédiaDrill Unified Client Bundle
// ==========================================
(function() {
// --- src/services/moduleCatalog.js ---
// ============================================================
// Service de Catalogue des Modules et Gestion du Cursus Médical
// Cartographie intégrale des 6 années et 46 modules (Mystidia Exams)
// ============================================================

const MEDICAL_YEARS = [
  {
    year: 1,
    id: "year_1",
    title: "1ère Année de Médecine (PCEM 1)",
    shortTitle: "1ère Année",
    cycle: "Cycle Pré-clinique Fondamental",
    modulesCount: 9,
    coursesCount: 99,
    qcmCount: 5189,
    modules: [
      { id: "anatomie_1", title: "Anatomie", courses: 22, qcm: 875, available: false },
      { id: "biochimie_1", title: "Biochimie", courses: 18, qcm: 1113, available: false },
      { id: "cytologie_1", title: "Cytologie", courses: 15, qcm: 915, available: false },
      { id: "physiologie_1", title: "Physiologie", courses: 12, qcm: 597, available: false },
      { id: "embryologie_1", title: "Embryologie", courses: 12, qcm: 574, available: false },
      { id: "histologie_1", title: "Histologie", courses: 10, qcm: 563, available: false },
      { id: "ssh_1", title: "Sciences Humaines & Sociales (SSH)", courses: 8, qcm: 477, available: false },
      { id: "chimie_1", title: "Chimie", courses: 1, qcm: 42, available: false },
      { id: "biophysique_1", title: "Biophysique", courses: 1, qcm: 33, available: false }
    ]
  },
  {
    year: 2,
    id: "year_2",
    title: "2ème Année de Médecine (PCEM 2)",
    shortTitle: "2ème Année",
    cycle: "Cycle Pré-clinique Intégré",
    modulesCount: 7,
    coursesCount: 186,
    qcmCount: 8272,
    modules: [
      { id: "neurosensorielle_2", title: "Unité Neurosensorielle", courses: 52, qcm: 2342, available: false },
      { id: "cardio_respi_2", title: "Unité Cardio-Respiratoire", courses: 37, qcm: 1762, available: false },
      { id: "endocrinienne_2", title: "Unité Endocrinienne", courses: 35, qcm: 1547, available: false },
      { id: "digestive_2", title: "Unité Digestive", courses: 19, qcm: 891, available: false },
      { id: "genetique_2", title: "Unité Génétique", courses: 19, qcm: 764, available: false },
      { id: "renale_2", title: "Unité Rénale", courses: 12, qcm: 477, available: false },
      { id: "immunologique_2", title: "Unité Immunologique", courses: 12, qcm: 489, available: false }
    ]
  },
  {
    year: 3,
    id: "year_3",
    title: "3ème Année de Médecine (DCEM 1)",
    shortTitle: "3ème Année",
    cycle: "Sémiologie & Paraclinique",
    modulesCount: 9,
    coursesCount: 243,
    qcmCount: 10364,
    modules: [
      { id: "semio_cardio_respi_3", title: "Sémiologie Cardio-Respiratoire & Psycho", courses: 48, qcm: 2245, available: false },
      { id: "microbiologie_3", title: "Microbiologie Médicale", courses: 31, qcm: 1319, available: false },
      { id: "parasitologie_3", title: "Parasitologie - Mycologie", courses: 29, qcm: 1202, available: false },
      { id: "pharmacologie_3", title: "Pharmacologie Clinique", courses: 28, qcm: 1129, available: false },
      { id: "acp_3", title: "Anatomie & Cytologie Pathologique (ACP)", courses: 24, qcm: 1027, available: false },
      { id: "semio_neuro_loco_3", title: "Sémiologie Neuro, Locomoteur & Cutané", courses: 23, qcm: 915, available: false },
      { id: "semio_endocrine_urinaire_3", title: "Sémiologie Endocrine, Repro & Urinaire", courses: 23, qcm: 897, available: false },
      { id: "semio_digestive_hemato_3", title: "Sémiologie Digestive & Hématopoïèse", courses: 22, qcm: 887, available: false },
      { id: "immunologie_3", title: "Immunologie Médicale", courses: 15, qcm: 743, available: false }
    ]
  },
  {
    year: 4,
    id: "year_4",
    title: "4ème Année de Médecine (DCEM 2)",
    shortTitle: "4ème Année",
    cycle: "Pathologie Médicale & Chirurgicale I",
    modulesCount: 6,
    coursesCount: 200,
    qcmCount: 9704,
    modules: [
      { id: "gastro_enterologie_4", title: "Gastro-Entérologie & Chirurgie Digestive", courses: 52, qcm: 2342, available: false },
      { id: "cardiologie_4", title: "Cardiologie & Chirurgie Vasculaire", courses: 33, qcm: 1733, available: false },
      { id: "infectieuses_4", title: "Maladies Infectieuses", courses: 32, qcm: 1614, available: false },
      { id: "neurologie_4", title: "Neurologie & Neurochirurgie", courses: 31, qcm: 1544, available: false },
      { id: "onco_hematologie_4", title: "Onco-Hématologie", courses: 27, qcm: 1294, available: false },
      { id: "pneumologie_4", title: "Pneumologie & Chirurgie Thoracique", courses: 25, qcm: 1177, available: false }
    ]
  },
  {
    year: 5,
    id: "year_5",
    title: "5ème Année de Médecine (DCEM 3)",
    shortTitle: "5ème Année",
    cycle: "Pathologie Médicale & Chirurgicale II",
    modulesCount: 6,
    coursesCount: 211,
    qcmCount: 9537,
    modules: [
      { id: "pediatrie", title: "Pédiatrie & Chirurgie Pédiatrique", courses: 35, qcm: 1905, available: true },
      { id: "locomoteur_5", title: "Appareil Locomoteur (Ortho & Rhumato)", courses: 47, qcm: 2089, available: false },
      { id: "gynecologie_5", title: "Gynécologie - Obstétrique", courses: 44, qcm: 1977, available: false },
      { id: "urologie_nephro_5", title: "Urologie & Néphrologie", courses: 42, qcm: 1789, available: false },
      { id: "endocrinologie_5", title: "Endocrinologie - Diabétologie", courses: 23, qcm: 915, available: false },
      { id: "psychiatrie", title: "Psychiatrie & Pédopsychiatrie", courses: 20, qcm: 862, available: true }
    ]
  },
  {
    year: 6,
    id: "year_6",
    title: "6ème Année de Médecine (DCEM 4)",
    shortTitle: "6ème Année",
    cycle: "Spécialités & Santé Publique",
    modulesCount: 9,
    coursesCount: 215,
    qcmCount: 6631,
    modules: [
      { id: "epidemiologie_6", title: "Épidémiologie & Économie de la Santé", courses: 34, qcm: 1143, available: false },
      { id: "orl_6", title: "ORL (Oto-Rhino-Laryngologie)", courses: 31, qcm: 978, available: false },
      { id: "travail_6", title: "Santé au Travail & Environnement", courses: 27, qcm: 867, available: false },
      { id: "geriatrie_6", title: "Gériatrie & Gérontologie", courses: 26, qcm: 742, available: false },
      { id: "umc_6", title: "UMC (Urgences Médico-Chirurgicales)", courses: 22, qcm: 689, available: false },
      { id: "systeme_6", title: "Maladies de Système & Médecine Interne", courses: 21, qcm: 615, available: false },
      { id: "legale_6", title: "Médecine Légale & Droit Médical", courses: 20, qcm: 642, available: false },
      { id: "ophtalmologie_6", title: "Ophtalmologie", courses: 17, qcm: 497, available: false },
      { id: "dermatologie_6", title: "Dermatologie - Vénérologie", courses: 17, qcm: 458, available: false }
    ]
  }
];

// Module actif courant (persistance LocalStorage)
const ACTIVE_MODULE_STORAGE_KEY = 'pediadrill_active_module_id';
const EXAM_DATE_STORAGE_PREFIX = 'pediadrill_exam_date_';
const EXAM_DATES_UPDATED_AT_KEY = 'pediadrill_exam_dates_updated_at';

function getActiveModuleId() {
  try {
    return localStorage.getItem(ACTIVE_MODULE_STORAGE_KEY) || 'pediatrie';
  } catch (e) {
    return 'pediatrie';
  }
}

function setActiveModuleId(moduleId) {
  const mod = findModuleById(moduleId);
  if (!mod || !mod.available) {
    throw new Error(`Le module ${moduleId} n'est pas encore disponible.`);
  }
  try {
    localStorage.setItem(ACTIVE_MODULE_STORAGE_KEY, moduleId);
  } catch (e) {
    console.error('[moduleCatalog] Erreur de sauvegarde du module actif', e);
  }
  return mod;
}

function findModuleById(moduleId) {
  const targetId = (moduleId === 'psychiatrie_5') ? 'psychiatrie' : moduleId;
  for (const y of MEDICAL_YEARS) {
    for (const m of y.modules) {
      if (m.id === targetId) {
        return { ...m, yearNumber: y.year, yearTitle: y.title, cycle: y.cycle };
      }
    }
  }
  return null;
}

function getActiveModule() {
  const activeId = getActiveModuleId();
  return findModuleById(activeId) || findModuleById('pediatrie');
}

function getAllYearsWithModules() {
  const activeId = getActiveModuleId();
  return MEDICAL_YEARS.map(y => ({
    ...y,
    modules: y.modules.map(m => ({
      ...m,
      isActive: m.id === activeId
    }))
  }));
}

function getAvailableModules() {
  const activeId = getActiveModuleId();
  const available = [];
  for (const y of MEDICAL_YEARS) {
    for (const m of y.modules) {
      if (m.available) {
        const shortTitle = m.title.split('&')[0].split('(')[0].trim();
        available.push({
          ...m,
          shortTitle,
          yearNumber: y.year,
          yearTitle: y.title,
          cycle: y.cycle,
          isActive: m.id === activeId
        });
      }
    }
  }
  return available;
}

function resolveModuleIdForQuestionUid(questionUid, fallbackModuleId = null) {
  if (questionUid && typeof questionUid === 'string') {
    if (questionUid.startsWith('psy_')) {
      return 'psychiatrie';
    }
    return 'pediatrie';
  }
  const fb = fallbackModuleId || getActiveModuleId();
  return (fb === 'psychiatrie_5') ? 'psychiatrie' : fb;
}

function doesQuestionBelongToModule(questionUid, moduleId = null) {
  const targetMod = (moduleId === 'psychiatrie_5') ? 'psychiatrie' : (moduleId || getActiveModuleId());
  if (!questionUid) {
    return targetMod === 'pediatrie';
  }
  return resolveModuleIdForQuestionUid(questionUid, targetMod) === targetMod;
}

// Gestion de la date d'examen
function getExamDate(moduleId) {
  const targetId = moduleId || getActiveModuleId();
  try {
    return localStorage.getItem(EXAM_DATE_STORAGE_PREFIX + targetId) || '';
  } catch (e) {
    return '';
  }
}

function getExamDatesUpdatedAt() {
  try {
    return Number(localStorage.getItem(EXAM_DATES_UPDATED_AT_KEY) || 0);
  } catch (e) {
    return 0;
  }
}

function setExamDatesUpdatedAt(ts = Date.now()) {
  try {
    localStorage.setItem(EXAM_DATES_UPDATED_AT_KEY, String(Number(ts) || Date.now()));
  } catch (e) {}
}

function setExamDate(dateStr, moduleId) {
  const targetId = moduleId || getActiveModuleId();
  try {
    if (!dateStr) {
      localStorage.removeItem(EXAM_DATE_STORAGE_PREFIX + targetId);
    } else {
      localStorage.setItem(EXAM_DATE_STORAGE_PREFIX + targetId, dateStr);
    }
    setExamDatesUpdatedAt(Date.now());
  } catch (e) {
    console.error('[moduleCatalog] Erreur sauvegarde date examen', e);
  }
}

function getAllExamDates() {
  const dates = {};
  try {
    for (const y of MEDICAL_YEARS) {
      for (const m of y.modules) {
        const d = getExamDate(m.id);
        if (d) dates[m.id] = d;
      }
    }
  } catch (e) {
    console.warn('[moduleCatalog] Erreur lecture all exam dates:', e);
  }
  return dates;
}

function setAllExamDates(datesMap, remoteUpdatedAt = null, syncDeletions = false) {
  if (!datesMap || typeof datesMap !== 'object') return false;
  const localTs = getExamDatesUpdatedAt();
  if (remoteUpdatedAt !== null && Number(remoteUpdatedAt) < localTs) {
    return false;
  }

  let changed = false;
  if (syncDeletions) {
    for (const y of MEDICAL_YEARS) {
      for (const m of y.modules) {
        const nextVal = datesMap[m.id] || '';
        const current = getExamDate(m.id);
        if (current !== nextVal) {
          if (!nextVal) {
            localStorage.removeItem(EXAM_DATE_STORAGE_PREFIX + m.id);
          } else {
            localStorage.setItem(EXAM_DATE_STORAGE_PREFIX + m.id, nextVal);
          }
          changed = true;
        }
      }
    }
  } else {
    for (const [modId, dateStr] of Object.entries(datesMap)) {
      const current = getExamDate(modId);
      if (current !== dateStr) {
        if (!dateStr) {
          localStorage.removeItem(EXAM_DATE_STORAGE_PREFIX + modId);
        } else {
          localStorage.setItem(EXAM_DATE_STORAGE_PREFIX + modId, dateStr);
        }
        changed = true;
      }
    }
  }

  if (remoteUpdatedAt !== null) {
    setExamDatesUpdatedAt(Number(remoteUpdatedAt));
  } else if (changed) {
    setExamDatesUpdatedAt(Date.now());
  }
  return changed;
}

function getExamCountdown(moduleId) {
  const dateStr = getExamDate(moduleId);
  if (!dateStr) {
    return {
      hasDate: false,
      dateString: '',
      formattedDate: '',
      shortFormattedDate: '',
      daysRemaining: null,
      isToday: false,
      isExpired: false,
      statusLabel: 'Date non définie'
    };
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const parts = dateStr.split('-');
  const exam = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
  exam.setHours(0, 0, 0, 0);

  const diffTime = exam.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  const formattedDate = exam.toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  const shortFormattedDate = (parts.length >= 3) ? `${parts[2]}/${parts[1]}` : formattedDate;

  if (diffDays === 0) {
    return {
      hasDate: true,
      dateString: dateStr,
      formattedDate,
      shortFormattedDate,
      daysRemaining: 0,
      isToday: true,
      isExpired: false,
      statusLabel: "Jour J ! C'est le jour de l'examen"
    };
  } else if (diffDays < 0) {
    return {
      hasDate: true,
      dateString: dateStr,
      formattedDate,
      shortFormattedDate,
      daysRemaining: Math.abs(diffDays),
      isToday: false,
      isExpired: true,
      statusLabel: `Examen passé il y a ${Math.abs(diffDays)} j`
    };
  } else {
    return {
      hasDate: true,
      dateString: dateStr,
      formattedDate,
      shortFormattedDate,
      daysRemaining: diffDays,
      isToday: false,
      isExpired: false,
      statusLabel: `J-${diffDays}`
    };
  }
}

if (typeof window !== 'undefined') {
  window.ModuleCatalog = {
    MEDICAL_YEARS,
    getActiveModuleId,
    setActiveModuleId,
    findModuleById,
    getActiveModule,
    getAllYearsWithModules,
    getAvailableModules,
    resolveModuleIdForQuestionUid,
    doesQuestionBelongToModule,
    getExamDate,
    setExamDate,
    getAllExamDates,
    setAllExamDates,
    getExamDatesUpdatedAt,
    setExamDatesUpdatedAt,
    getExamCountdown
  };
}


// --- src/services/storageScope.js ---
// ============================================================
// Service de Partitionnement du Stockage Local (Scoped Storage)
// Isole les données par module médical sans aucune perte de données
// ============================================================


const LEGACY_PEDIA_KEY_MAP = {
  drill_state: 'pedia_drill_state_v1',
  today_tracker: 'pedia_today_tracker',
  first_pass_records: 'pedia_first_pass_records_v2',
  first_pass_records_v1: 'pedia_first_pass_records_v1',
  lesson_tracker: 'pedia_lesson_tracker_v1',
  lesson_tracker_state: 'pedia_lesson_tracker_state_v1',
  lesson_sessions: 'pedia_lesson_sessions_v1',
  reasoning_notes: 'pedia_drill_reasoning_notes_v1',
  study_history: 'pedia_study_history_v1',
  ai_cache: 'pedia_ai_explanations_cache',
  lesson_timer_cleared: 'pedia_lesson_timer_cleared_at',
  selected_chapters: 'pedia_selected_chapters_v1',
  snoozed_questions: 'pedia_snoozed_questions_v1'
};

function resolveStorageKey(baseKey, moduleId) {
  const modId = moduleId || getActiveModuleId();
  if (modId === 'pediatrie' && LEGACY_PEDIA_KEY_MAP[baseKey]) {
    return LEGACY_PEDIA_KEY_MAP[baseKey];
  }
  return `mod_${modId}_${baseKey}`;
}

function getScopedItem(baseKey, moduleId) {
  const key = resolveStorageKey(baseKey, moduleId);
  try {
    return localStorage.getItem(key);
  } catch (e) {
    console.error(`[storageScope] Erreur de lecture pour ${key}:`, e);
    return null;
  }
}

function setScopedItem(baseKey, value, moduleId) {
  const key = resolveStorageKey(baseKey, moduleId);
  try {
    if (value === null || value === undefined) {
      localStorage.removeItem(key);
    } else {
      localStorage.setItem(key, typeof value === 'string' ? value : JSON.stringify(value));
    }
  } catch (e) {
    console.error(`[storageScope] Erreur d'écriture pour ${key}:`, e);
  }
}

function removeScopedItem(baseKey, moduleId) {
  const key = resolveStorageKey(baseKey, moduleId);
  try {
    localStorage.removeItem(key);
  } catch (e) {
    console.error(`[storageScope] Erreur de suppression pour ${key}:`, e);
  }
}

function migrateReasoningNotesBetweenModules() {
  if (typeof localStorage === 'undefined') return;
  try {
    const pediaKey = 'pedia_drill_reasoning_notes_v1';
    const psyKey = 'mod_psychiatrie_reasoning_notes';
    
    let pediaNotes = [];
    let psyNotes = [];
    try { pediaNotes = JSON.parse(localStorage.getItem(pediaKey)) || []; } catch {}
    try { psyNotes = JSON.parse(localStorage.getItem(psyKey)) || []; } catch {}
    
    if (!Array.isArray(pediaNotes)) pediaNotes = [];
    if (!Array.isArray(psyNotes)) psyNotes = [];

    // Migrate any psychiatry notes found in pediatrics storage
    const psyInPedia = pediaNotes.filter(n => n && n.questionUid && n.questionUid.startsWith('psy_'));
    const pediaInPsy = psyNotes.filter(n => n && n.questionUid && !n.questionUid.startsWith('psy_'));

    let pediaChanged = false;
    let psyChanged = false;

    if (psyInPedia.length > 0) {
      console.log(`[storageScope] Migrating ${psyInPedia.length} psychiatry note(s) from pediatrics storage to mod_psychiatrie_reasoning_notes...`);
      const existingPsyUids = new Set(psyNotes.map(n => n.questionUid));
      psyInPedia.forEach(n => {
        if (!existingPsyUids.has(n.questionUid)) {
          psyNotes.push(n);
          existingPsyUids.add(n.questionUid);
        }
      });
      pediaNotes = pediaNotes.filter(n => !n || !n.questionUid || !n.questionUid.startsWith('psy_'));
      pediaChanged = true;
      psyChanged = true;
    }

    if (pediaInPsy.length > 0) {
      console.log(`[storageScope] Migrating ${pediaInPsy.length} pediatrics note(s) from psychiatry storage to pedia_drill_reasoning_notes_v1...`);
      const existingPediaUids = new Set(pediaNotes.map(n => n.questionUid));
      pediaInPsy.forEach(n => {
        if (!existingPediaUids.has(n.questionUid)) {
          pediaNotes.push(n);
          existingPediaUids.add(n.questionUid);
        }
      });
      psyNotes = psyNotes.filter(n => !n || !n.questionUid || n.questionUid.startsWith('psy_'));
      pediaChanged = true;
      psyChanged = true;
    }

    if (pediaChanged) {
      localStorage.setItem(pediaKey, JSON.stringify(pediaNotes));
    }
    if (psyChanged) {
      localStorage.setItem(psyKey, JSON.stringify(psyNotes));
    }
  } catch (err) {
    console.warn('[storageScope] Error during reasoning notes cross-module migration:', err);
  }
}

function migrateStatsBetweenModules() {
  if (typeof localStorage === 'undefined') return;
  try {
    const pediaStateKey = resolveStorageKey('drill_state', 'pediatrie');
    const psyStateKey = resolveStorageKey('drill_state', 'psychiatrie');

    let pediaState = null;
    let psyState = null;
    try { pediaState = JSON.parse(localStorage.getItem(pediaStateKey) || 'null'); } catch {}
    try { psyState = JSON.parse(localStorage.getItem(psyStateKey) || 'null'); } catch {}

    const mergeStatEntry = (targetStats, uid, incoming) => {
      const existing = targetStats[uid];
      if (!existing) {
        targetStats[uid] = { ...incoming };
      } else {
        targetStats[uid] = {
          current: Math.max(existing.current || 0, incoming.current || 0),
          target: Math.min(10, Math.max(existing.target || 3, incoming.target || 3)),
          mistakes: Math.max(existing.mistakes || 0, incoming.mistakes || 0),
          done: !!(existing.done || incoming.done)
        };
      }
    };

    let pediaChanged = false;
    let psyChanged = false;

    if (pediaState && pediaState.stats && typeof pediaState.stats === 'object') {
      const psyEntries = Object.entries(pediaState.stats).filter(([uid]) => !doesQuestionBelongToModule(uid, 'pediatrie'));
      if (psyEntries.length > 0) {
        if (!psyState || typeof psyState !== 'object') {
          psyState = { stats: {}, queue: [], cursor: 0, selectedChapterIds: [], totalMistakesCount: 0, snoozedQuestions: {} };
        }
        if (!psyState.stats || typeof psyState.stats !== 'object') psyState.stats = {};

        let migratedMistakes = 0;
        psyEntries.forEach(([uid, st]) => {
          if (st && typeof st === 'object') {
            migratedMistakes += (st.mistakes || 0);
            mergeStatEntry(psyState.stats, uid, st);
          }
          delete pediaState.stats[uid];
        });
        if (Array.isArray(pediaState.queue)) {
          pediaState.queue = pediaState.queue.filter(uid => doesQuestionBelongToModule(uid, 'pediatrie'));
        }
        if (pediaState.snoozedQuestions && typeof pediaState.snoozedQuestions === 'object') {
          Object.keys(pediaState.snoozedQuestions).forEach(uid => {
            if (!doesQuestionBelongToModule(uid, 'pediatrie')) delete pediaState.snoozedQuestions[uid];
          });
        }
        const scopedPediaMistakes = Object.values(pediaState.stats).reduce((s, st) => s + ((st && st.mistakes) || 0), 0);
        if (typeof pediaState.totalMistakesCount === 'number' && migratedMistakes > 0) {
          pediaState.totalMistakesCount = Math.max(scopedPediaMistakes, pediaState.totalMistakesCount - migratedMistakes);
        }
        const scopedPsyMistakes = Object.values(psyState.stats).reduce((s, st) => s + ((st && st.mistakes) || 0), 0);
        psyState.totalMistakesCount = Math.max(psyState.totalMistakesCount || 0, scopedPsyMistakes);

        pediaChanged = true;
        psyChanged = true;
      }
    }

    if (psyState && psyState.stats && typeof psyState.stats === 'object') {
      const pediaEntries = Object.entries(psyState.stats).filter(([uid]) => !doesQuestionBelongToModule(uid, 'psychiatrie'));
      if (pediaEntries.length > 0) {
        if (!pediaState || typeof pediaState !== 'object') {
          pediaState = { stats: {}, queue: [], cursor: 0, selectedChapterIds: [], totalMistakesCount: 0, snoozedQuestions: {} };
        }
        if (!pediaState.stats || typeof pediaState.stats !== 'object') pediaState.stats = {};

        let migratedMistakes = 0;
        pediaEntries.forEach(([uid, st]) => {
          if (st && typeof st === 'object') {
            migratedMistakes += (st.mistakes || 0);
            mergeStatEntry(pediaState.stats, uid, st);
          }
          delete psyState.stats[uid];
        });
        if (Array.isArray(psyState.queue)) {
          psyState.queue = psyState.queue.filter(uid => doesQuestionBelongToModule(uid, 'psychiatrie'));
        }
        if (psyState.snoozedQuestions && typeof psyState.snoozedQuestions === 'object') {
          Object.keys(psyState.snoozedQuestions).forEach(uid => {
            if (!doesQuestionBelongToModule(uid, 'psychiatrie')) delete psyState.snoozedQuestions[uid];
          });
        }
        const scopedPsyMistakes = Object.values(psyState.stats).reduce((s, st) => s + ((st && st.mistakes) || 0), 0);
        if (typeof psyState.totalMistakesCount === 'number' && migratedMistakes > 0) {
          psyState.totalMistakesCount = Math.max(scopedPsyMistakes, psyState.totalMistakesCount - migratedMistakes);
        }
        const scopedPediaMistakes = Object.values(pediaState.stats).reduce((s, st) => s + ((st && st.mistakes) || 0), 0);
        pediaState.totalMistakesCount = Math.max(pediaState.totalMistakesCount || 0, scopedPediaMistakes);

        pediaChanged = true;
        psyChanged = true;
      }
    }

    if (pediaChanged && pediaState) {
      localStorage.setItem(pediaStateKey, JSON.stringify(pediaState));
    }
    if (psyChanged && psyState) {
      localStorage.setItem(psyStateKey, JSON.stringify(psyState));
    }
  } catch (err) {
    console.warn('[storageScope] Error during stats cross-module migration:', err);
  }
}

// Run cross-module notes and stats migration once at initialization
if (typeof localStorage !== 'undefined') {
  migrateReasoningNotesBetweenModules();
  migrateStatsBetweenModules();
}

if (typeof window !== 'undefined') {
  window.StorageScope = {
    resolveStorageKey,
    getScopedItem,
    setScopedItem,
    removeScopedItem,
    migrateReasoningNotesBetweenModules,
    migrateStatsBetweenModules
  };
}


// --- src/services/translateService.js ---
// ============================================================================
// Service de Traduction Directe au Surlignage (Google Translate + Préférences)
// ============================================================================

const TRANSLATE_ENABLED_KEY = 'pedia_translate_enabled';
const TRANSLATE_LANG_KEY = 'pedia_translate_lang';

const SUPPORTED_TRANSLATE_LANGUAGES = [
  { code: 'ar', label: 'Arabe', nativeLabel: 'العربية', flag: '🇩🇿', rtl: true },
  { code: 'en', label: 'Anglais', nativeLabel: 'English', flag: '🇬🇧', rtl: false },
  { code: 'fr', label: 'Français', nativeLabel: 'Français', flag: '🇫🇷', rtl: false },
  { code: 'de', label: 'Allemand', nativeLabel: 'Deutsch', flag: '🇩🇪', rtl: false }
];

const DEFAULT_TRANSLATE_LANG = 'ar';

/**
 * Resolve metadata for a supported target language code.
 */
function getTranslateLanguageMeta(langCode) {
  const normalized = String(langCode || '').trim().toLowerCase();
  return (
    SUPPORTED_TRANSLATE_LANGUAGES.find(lang => lang.code === normalized) ||
    SUPPORTED_TRANSLATE_LANGUAGES[0]
  );
}

/**
 * Return whether highlight-to-translate is enabled (defaults to true).
 */
function isHighlightTranslateEnabled() {
  try {
    const raw = localStorage.getItem(TRANSLATE_ENABLED_KEY);
    if (raw === null || raw === undefined || raw === '') return true;
    return raw !== 'false' && raw !== '0';
  } catch {
    return true;
  }
}

/**
 * Persist highlight-to-translate enabled preference and synchronize settings UI if present.
 */
function setHighlightTranslateEnabled(enabled) {
  const isEnabled = Boolean(enabled);
  try {
    localStorage.setItem(TRANSLATE_ENABLED_KEY, isEnabled ? 'true' : 'false');
  } catch {}
  if (typeof document !== 'undefined') {
    const toggleBtn = document.getElementById('btn-toggle-translate-enabled');
    const toggleBadge = document.getElementById('settings-translate-status-badge');
    const toggleInput = document.getElementById('settings-translate-enabled');
    if (toggleInput) {
      toggleInput.checked = isEnabled;
    }
    if (toggleBtn) {
      toggleBtn.setAttribute('aria-pressed', isEnabled ? 'true' : 'false');
      toggleBtn.classList.toggle('is-active', isEnabled);
      toggleBtn.classList.toggle('is-disabled', !isEnabled);
      const labelEl = toggleBtn.querySelector('[data-translate-toggle-label]');
      if (labelEl) {
        labelEl.textContent = isEnabled
          ? 'Traduction activée (Cliquer pour désactiver)'
          : 'Traduction désactivée (Cliquer pour activer)';
      }
    }
    if (toggleBadge) {
      toggleBadge.textContent = isEnabled ? 'Activée' : 'Désactivée';
      toggleBadge.classList.toggle('is-off', !isEnabled);
    }
  }
  return isEnabled;
}

/**
 * Return configured target translation language code (defaults to 'ar').
 */
function getHighlightTranslateLang() {
  try {
    const raw = String(localStorage.getItem(TRANSLATE_LANG_KEY) || '').trim().toLowerCase();
    const match = SUPPORTED_TRANSLATE_LANGUAGES.find(l => l.code === raw);
    return match ? match.code : DEFAULT_TRANSLATE_LANG;
  } catch {
    return DEFAULT_TRANSLATE_LANG;
  }
}

/**
 * Persist target translation language code (falls back to 'ar' if unsupported).
 */
function setHighlightTranslateLang(langCode) {
  const normalized = String(langCode || '').trim().toLowerCase();
  const match = SUPPORTED_TRANSLATE_LANGUAGES.find(l => l.code === normalized);
  const cleanLang = match ? match.code : DEFAULT_TRANSLATE_LANG;
  try {
    localStorage.setItem(TRANSLATE_LANG_KEY, cleanLang);
  } catch {}
  if (typeof document !== 'undefined') {
    const selectEl = document.getElementById('settings-translate-lang');
    if (selectEl) selectEl.value = cleanLang;
  }
  return cleanLang;
}

/**
 * Split arbitrarily long text into chunks under maxChunkLen on sentence/word boundaries.
 */
function splitTextIntoTranslateChunks(text, maxChunkLen = 900) {
  const normalized = String(text || '').trim();
  if (!normalized) return [];
  if (normalized.length <= maxChunkLen) return [normalized];

  const chunks = [];
  let remaining = normalized;

  while (remaining.length > maxChunkLen) {
    const slice = remaining.slice(0, maxChunkLen);
    let splitIdx = -1;

    // Prefer splitting on newline or sentence boundary first, then whitespace
    const sentenceMatches = [...slice.matchAll(/[\n.!?؛؟]+(?=\s|$)/g)];
    if (sentenceMatches.length > 0) {
      const last = sentenceMatches[sentenceMatches.length - 1];
      if (last.index >= Math.floor(maxChunkLen * 0.35)) {
        splitIdx = last.index + last[0].length;
      }
    }

    if (splitIdx === -1) {
      const lastSpace = slice.lastIndexOf(' ');
      if (lastSpace >= Math.floor(maxChunkLen * 0.3)) {
        splitIdx = lastSpace;
      } else {
        splitIdx = maxChunkLen;
      }
    }

    const piece = remaining.slice(0, splitIdx).trim();
    if (piece) chunks.push(piece);
    remaining = remaining.slice(splitIdx).trim();
  }

  if (remaining) chunks.push(remaining);
  return chunks;
}

function createTranslateError(code, message) {
  const err = new Error(message);
  err.code = code;
  return err;
}

function parseGoogleTranslateResponse(payload) {
  if (!Array.isArray(payload) || !Array.isArray(payload[0])) {
    throw createTranslateError('INVALID_RESPONSE', 'Format de réponse Google Traduction invalide.');
  }

  const translatedText = payload[0]
    .map(segment => (Array.isArray(segment) && typeof segment[0] === 'string' ? segment[0] : ''))
    .join('')
    .trim();

  if (!translatedText) {
    throw createTranslateError('EMPTY_TRANSLATION', 'Aucune traduction retournée.');
  }

  const detectedSourceLang = typeof payload[2] === 'string' ? payload[2].toLowerCase() : '';
  return { translatedText, detectedSourceLang };
}

/**
 * Translate arbitrary-length text directly via Google Translate without persistent local cache.
 */
async function translateWithGoogle(text, targetLang = getHighlightTranslateLang(), options = {}) {
  const cleanText = String(text || '').trim();
  if (!cleanText) {
    throw createTranslateError('EMPTY_TEXT', 'Aucun texte sélectionné à traduire.');
  }

  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    throw createTranslateError(
      'OFFLINE_ERROR',
      'Traduction indisponible hors-ligne. Vérifiez votre connexion Internet.'
    );
  }

  if (typeof fetch !== 'function') {
    throw createTranslateError('NETWORK_UNAVAILABLE', 'API réseau fetch indisponible.');
  }

  const langMeta = getTranslateLanguageMeta(targetLang);
  const chunks = splitTextIntoTranslateChunks(cleanText, 900);
  const timeoutMs = Number(options.timeoutMs) > 0 ? Number(options.timeoutMs) : 6500;
  const externalSignal = options.signal || null;

  const translatedParts = [];
  let detectedSourceLang = '';

  for (const chunk of chunks) {
    const controller = typeof AbortController === 'function' ? new AbortController() : null;
    let timeoutId = null;
    let abortListener = null;

    if (controller) {
      if (externalSignal) {
        if (externalSignal.aborted) {
          throw createTranslateError('ABORTED', 'Traduction annulée.');
        }
        abortListener = () => controller.abort();
        externalSignal.addEventListener('abort', abortListener, { once: true });
      }
      timeoutId = setTimeout(() => controller.abort(), timeoutMs);
    }

    const url =
      `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${encodeURIComponent(langMeta.code)}&dt=t&q=${encodeURIComponent(chunk)}`;

    try {
      const response = await fetch(url, {
        method: 'GET',
        signal: controller ? controller.signal : undefined
      });

      if (!response || !response.ok) {
        const status = response ? response.status : 0;
        throw createTranslateError(
          status === 429 ? 'RATE_LIMITED' : 'HTTP_ERROR',
          status === 429
            ? 'Limite temporaire Google Traduction atteinte.'
            : `Erreur Google Traduction (HTTP ${status || 'inconnu'}).`
        );
      }

      const data = await response.json();
      const parsed = parseGoogleTranslateResponse(data);
      translatedParts.push(parsed.translatedText);
      if (!detectedSourceLang && parsed.detectedSourceLang) {
        detectedSourceLang = parsed.detectedSourceLang;
      }
    } catch (err) {
      if (err && err.name === 'AbortError') {
        if (externalSignal && externalSignal.aborted) {
          throw createTranslateError('ABORTED', 'Traduction annulée.');
        }
        throw createTranslateError('TIMEOUT_ERROR', 'Délai dépassé lors de la connexion à Google Traduction.');
      }
      if (err && err.code) {
        throw err;
      }
      if (typeof navigator !== 'undefined' && navigator.onLine === false) {
        throw createTranslateError(
          'OFFLINE_ERROR',
          'Traduction indisponible hors-ligne. Vérifiez votre connexion Internet.'
        );
      }
      throw createTranslateError(
        'NETWORK_ERROR',
        'Impossible de joindre Google Traduction pour le moment.'
      );
    } finally {
      if (timeoutId) clearTimeout(timeoutId);
      if (externalSignal && abortListener) {
        externalSignal.removeEventListener('abort', abortListener);
      }
    }
  }

  return {
    translatedText: translatedParts.join(' ').trim(),
    detectedSourceLang,
    targetLang: langMeta.code,
    provider: 'google'
  };
}


// --- src/services/gemini.js ---
// Gemini API Service with User Multi-Key Pool, Round-Robin Rotation, Resilience Cascade & Local Fallback (100% Modèles Flash)

function resolveAiModuleContext(question = null) {
  const uid = question && question.uid ? String(question.uid) : '';
  const activeModId = (typeof getActiveModuleId === 'function') ? getActiveModuleId() : 'pediatrie';
  const modId = uid.startsWith('psy_') ? 'psychiatrie' : activeModId;
  const modMeta = (typeof findModuleById === 'function') ? findModuleById(modId) : null;

  if (modId === 'psychiatrie') {
    return {
      moduleId: 'psychiatrie',
      moduleName: 'Psychiatrie',
      specialtyTitle: 'psychiatrie et pédopsychiatrie',
      tutorTitle: 'Tuteur IA Psychiatrie',
      defaultChapter: 'Psychiatrie Générale',
      populationContext: 'le tableau clinique et les critères diagnostiques (DSM/CIM)'
    };
  }

  const title = (modMeta && modMeta.title) ? modMeta.title : 'Pédiatrie & Chirurgie Pédiatrique';
  const shortName = modId === 'pediatrie' ? 'Pédiatrie' : title;
  return {
    moduleId: modId,
    moduleName: shortName,
    specialtyTitle: modId === 'pediatrie' ? 'pédiatrie et chirurgie pédiatrique' : title.toLowerCase(),
    tutorTitle: `Tuteur IA ${shortName}`,
    defaultChapter: `${shortName} Générale`,
    populationContext: modId === 'pediatrie'
      ? "les données de l'âge de l'enfant"
      : 'les éléments sémiologiques et paracliniques clés'
  };
}

/**
 * Cascade de résilience ordonnée : EXCLUSIVEMENT des modèles Flash
 * Priorise la vitesse éclair de Gemini 3 (1.9s à 4.6s) avec le roc de stabilité gemini-2.5-flash en filet de sécurité
 */
const MODEL_CASCADE = [
  "gemini-3-flash-preview",    // Priorité #1 : modèle Flash Génération 3 ultra-rapide (testé à ~1.9s - 4.6s)
  "gemini-flash-lite-latest",  // Secours #2 : Flash Lite Génération 3 ultra-véloce (testé à ~2.6s)
  "gemini-2.5-flash",          // Secours #3 : Roc de stabilité absolue en cas de pic 503 (débloqué via PediaDrill4)
  "gemini-3.5-flash-lite",     // Secours #4 : Flash Lite haute disponibilité
  "gemini-3.1-flash-lite",     // Secours #5 : Flash Lite secours
  "gemini-3.8-flash"           // Secours #6 : Flash secours
];

/**
 * Nettoyeur et convertisseur de formules / balises LaTeX en texte clair médical lisible.
 * Supprime les syntaxes cryptiques (\\text{}, \\mathbf{}, \\times, \\frac, etc.) générées parfois par les LLMs.
 */
function cleanLatexMath(str) {
  if (!str || typeof str !== 'string') return '';
  let res = str;

  // 1. Délimiteurs de blocs mathématiques : $$...$$, $...$, \[...\], \(...\)
  res = res.replace(/\$\$([\s\S]*?)\$\$/g, '$1');
  res = res.replace(/\\\[([\s\S]*?)\\\]/g, '$1');
  res = res.replace(/\\\(([\s\S]*?)\\\)/g, '$1');
  res = res.replace(/\$([^\$\n]+)\$/g, '$1');

  // 2. Symboles et opérateurs mathématiques courants
  const symbols = [
    [/\\times\b/g, '×'],
    [/\\cdot\b/g, '·'],
    [/\\div\b/g, '÷'],
    [/\\pm\b/g, '±'],
    [/\\mp\b/g, '∓'],
    [/\\leq?\b/g, '≤'],
    [/\\geq?\b/g, '≥'],
    [/\\neq?\b/g, '≠'],
    [/\\approx\b/g, '≈'],
    [/\\sim\b/g, '∼'],
    [/\\equiv\b/g, '≡'],
    [/\\infty\b/g, '∞'],
    [/\\[rR]ightarrow\b|\\to\b/g, '→'],
    [/\\[lL]eftarrow\b/g, '←'],
    [/\\implies\b|\\Rightarrow\b/g, '⇒'],
    [/\\iff\b|\\Leftrightarrow\b/g, '⇔'],
    [/\\mu(?:m|g|l|mol)?\b/g, (m) => m.replace(/\\mu/, 'µ')],
    [/\\alpha\b/g, 'α'],
    [/\\beta\b/g, 'β'],
    [/\\gamma\b/g, 'γ'],
    [/\\delta\b/g, 'δ'],
    [/\\Delta\b/g, 'Δ'],
    [/\\lambda\b/g, 'λ'],
    [/\\theta\b/g, 'θ'],
    [/\\pi\b/g, 'π'],
    [/\\sigma\b/g, 'σ'],
    [/\\Sigma\b/g, 'Σ'],
    [/\\Omega\b/g, 'Ω'],
    [/\\(?:left|right)\s*([()[\]{}|])/g, '$1'],
    [/\\\{/g, '{'],
    [/\\\}/g, '}'],
    [/\\%/g, '%'],
    [/\\_/g, '_'],
    [/\\&/g, '&'],
    [/\\(?:quad|qquad|;|,|:)/g, ' '],
    [/\\\s+/g, ' '],
    [/\^\{\\circ\}\s*C\b|\^\\circ\s*C\b/g, '°C'],
    [/\^\{\\circ\}|\^\\circ/g, '°']
  ];
  for (const [re, repl] of symbols) {
    res = res.replace(re, repl);
  }

  // 3. Déballage styles Gras / Italique LaTeX : \mathbf{...}, \textbf{...}, \mathit{...}, \textit{...}
  let prev;
  do {
    prev = res;
    res = res.replace(/\\(?:mathbf|textbf)\{([^{}]+)\}/g, '**$1**');
    res = res.replace(/\\(?:mathit|textit)\{([^{}]+)\}/g, '*$1*');
  } while (res !== prev);

  // 4. Déballage texte brut : \text{...}, \mathrm{...}, \operatorname{...}, etc.
  do {
    prev = res;
    res = res.replace(/\\(?:text|mathrm|textrm|textnormal|operatorname)\{([^{}]*)\}/g, '$1');
  } while (res !== prev);

  // 5. Fractions : \(?:d)?frac{A}{B} -> (A / B)
  do {
    prev = res;
    res = res.replace(/\\d?frac\{([^{}]+)\}\{([^{}]+)\}/g, '($1 / $2)');
  } while (res !== prev);

  // 6. Racines carrées : \sqrt{A} -> √(A)
  do {
    prev = res;
    res = res.replace(/\\sqrt(?:\[[^\]]*\])?\{([^{}]+)\}/g, '√($1)');
  } while (res !== prev);

  // 7. Commandes résiduelles : \nom{contenu} -> contenu
  do {
    prev = res;
    res = res.replace(/\\[a-zA-Z]+\{([^{}]*)\}/g, '$1');
  } while (res !== prev);

  // 8. Exposants et indices : ^{2} -> ², _{2} -> ₂
  const superMap = {'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','+':'⁺','-':'⁻'};
  const subMap = {'0':'₀','1':'₁','2':'₂','3':'₃','4':'₄','5':'₅','6':'₆','7':'₇','8':'₈','9':'₉'};
  res = res.replace(/\^\{?([0-9+-])\}?/g, (m, d) => superMap[d] || m);
  res = res.replace(/_\{?([0-9])\}?/g, (m, d) => subMap[d] || m);

  // 9. Nettoyage des antislashs orphelins résiduels devant des mots
  res = res.replace(/\\([a-zA-Z]+)/g, '$1');

  // 10. Espacements propres
  res = res.replace(/[ \t]{2,}/g, ' ');
  res = res.replace(/\s+([,.:;?!])/g, '$1');

  return res.trim();
}

class GeminiService {
  constructor() {
    this._loadKeys();
    // Filtrage strict : seuls les modèles comportant 'flash' sont admis
    this.allowedModels = MODEL_CASCADE.filter(m => m.toLowerCase().includes('flash'));
    this.activeModel = this.allowedModels[0] || "gemini-3-flash-preview";
    this.lastSuccessfulModel = null;
    this.keyIndex = 0;
    this._loadQuarantines();
    this.callLogs = [];
  }

  _loadKeys() {
    let stored = '';
    try {
      stored = (typeof localStorage !== 'undefined' ? localStorage.getItem('pedia_gemini_key') || '' : '').trim();
    } catch (_) {}

    if (stored) {
      // Supporte une clé unique ou plusieurs clés séparées par virgule, point-virgule ou retour à la ligne
      const parsed = stored.split(/[\n,;]+/).map(k => k.trim()).filter(Boolean);
      this.apiKeys = Array.from(new Set(parsed));
    } else {
      this.apiKeys = [];
    }
  }

  hasApiKeys() {
    return Array.isArray(this.apiKeys) && this.apiKeys.length > 0;
  }

  getKeyCount() {
    return Array.isArray(this.apiKeys) ? this.apiKeys.length : 0;
  }

  _loadQuarantines() {
    this.quarantinedModels = new Map(); // model -> timestamp expiry
    this.quarantinedKeys = new Map();   // key -> timestamp expiry
    try {
      if (typeof localStorage === 'undefined') return;
      const now = Date.now();
      const qk = JSON.parse(localStorage.getItem('pedia_gemini_quarantined_keys') || '{}');
      for (const [k, exp] of Object.entries(qk)) {
        if (exp > now) this.quarantinedKeys.set(k, exp);
      }
      const qm = JSON.parse(localStorage.getItem('pedia_gemini_quarantined_models') || '{}');
      for (const [m, exp] of Object.entries(qm)) {
        // Ignorer les vieilles quarantaines excessives (> 60s) pour ne pas figer les modèles
        if (exp > now && (exp - now) <= 60 * 1000) this.quarantinedModels.set(m, exp);
      }
    } catch (_) {}
  }

  _saveQuarantines() {
    try {
      if (typeof localStorage === 'undefined') return;
      const qkObj = Object.fromEntries(this.quarantinedKeys);
      localStorage.setItem('pedia_gemini_quarantined_keys', JSON.stringify(qkObj));
      const qmObj = Object.fromEntries(this.quarantinedModels);
      localStorage.setItem('pedia_gemini_quarantined_models', JSON.stringify(qmObj));
    } catch (_) {}
  }

  setApiKey(key) {
    if (typeof localStorage !== 'undefined') {
      if (key && key.trim()) {
        localStorage.setItem('pedia_gemini_key', key.trim());
      } else {
        localStorage.removeItem('pedia_gemini_key');
      }
    }
    this._loadKeys();
  }

  getApiKey() {
    return this.apiKeys.join('\n');
  }

  _isModelQuarantined(model) {
    if (!this.quarantinedModels.has(model)) return false;
    const expiry = this.quarantinedModels.get(model);
    if (Date.now() > expiry) {
      this.quarantinedModels.delete(model);
      this._saveQuarantines();
      return false;
    }
    return true;
  }

  _isKeyQuarantined(key) {
    if (!this.quarantinedKeys.has(key)) return false;
    const expiry = this.quarantinedKeys.get(key);
    if (Date.now() > expiry) {
      this.quarantinedKeys.delete(key);
      this._saveQuarantines();
      return false;
    }
    return true;
  }

  _quarantineKey(key, durationMs = 15 * 60 * 1000) {
    this.quarantinedKeys.set(key, Date.now() + durationMs);
    this._saveQuarantines();
  }

  _quarantineModel(model, durationMs = 60 * 1000) {
    this.quarantinedModels.set(model, Date.now() + durationMs);
    this._saveQuarantines();
  }

  _getKeyAlias(key) {
    if (!key) return 'Inconnue';
    const idx = this.apiKeys.indexOf(key);
    const prefix = idx >= 0 ? `Clé #${idx + 1}` : 'Clé';
    return `${prefix} (${key.slice(0, 8)}...)`;
  }

  /**
   * Exécution avec Pool Multi-Clés, Rotation Round-Robin, Circuit-Breaker persistant et Cascade :
   * - Alterne équitablement les requêtes sur le pool de clés API pour ne pas saturer les RPM/RPD
   * - En cas de 429 sur une clé, bascule instantanément sur la clé suivante pour le même modèle
   * - Quarantaine intelligente mémorisée dans localStorage pour éliminer les latences réseau mortes
   * - Timeout adaptatif (7s ou 18s)
   */
  async callWithFallback(prompt, systemInstruction = '', maxTokens = 2048) {
    if (!this.hasApiKeys()) {
      const noKeyErr = new Error('NO_API_KEY_CONFIGURED: Aucune clé API Gemini configurée dans les Paramètres.');
      noKeyErr.code = 'NO_API_KEY_CONFIGURED';
      throw noKeyErr;
    }

    const errors = [];

    // Déterminer le modèle prioritaire (dernier modèle ayant réussi ou activeModel non-quarantiné)
    const primary = (this.lastSuccessfulModel && !this._isModelQuarantined(this.lastSuccessfulModel))
      ? this.lastSuccessfulModel
      : (!this._isModelQuarantined(this.activeModel) ? this.activeModel : null);

    const candidateModels = primary
      ? [primary, ...this.allowedModels.filter(m => m !== primary)]
      : [...this.allowedModels];

    for (const model of candidateModels) {
      if (!model.toLowerCase().includes('flash')) continue;

      // Saut immédiat des modèles indisponibles ou sous quota
      if (this._isModelQuarantined(model)) {
        continue;
      }

      // Construction de la liste des clés ordonnées par Round-Robin
      const numKeys = this.apiKeys.length;
      const startIdx = this.keyIndex % (numKeys || 1);
      const orderedKeys = [];
      for (let i = 0; i < numKeys; i++) {
        orderedKeys.push(this.apiKeys[(startIdx + i) % numKeys]);
      }

      let allKeysFailed429 = true;

      for (const key of orderedKeys) {
        if (this._isKeyQuarantined(key)) {
          continue;
        }

        allKeysFailed429 = false;
        const keyAlias = this._getKeyAlias(key);

        try {
          this.activeModel = model;
          const result = await this._callModel(model, prompt, systemInstruction, maxTokens, key);
          if (result && result.text) {
            this.lastSuccessfulModel = model;
            this.quarantinedModels.delete(model);
            this.quarantinedKeys.delete(key);
            this._saveQuarantines();
            // Rotation de la clé pour le prochain appel
            this.keyIndex = (this.keyIndex + 1) % (numKeys || 1);
            this.callLogs.push({ model, key: keyAlias, success: true, timestamp: Date.now() });
            return { text: result.text, modelUsed: model };
          }
        } catch (err) {
          const errMsg = err.message || '';
          errors.push({ model, key: keyAlias, error: errMsg });

          const is429 = errMsg.includes('429') || errMsg.includes('RESOURCE_EXHAUSTED');
          const isInvalidKey = errMsg.includes('403') || errMsg.includes('401') || errMsg.includes('API_KEY_INVALID') || errMsg.includes('PERMISSION_DENIED');
          const is404 = errMsg.includes('404') || errMsg.includes('not available to new users') || errMsg.includes('NOT_FOUND');
          const is503 = errMsg.includes('503') || errMsg.includes('UNAVAILABLE') || errMsg.includes('high demand');

          if (isInvalidKey) {
            console.warn(`[Gemini Multi-Key] Clé ${keyAlias} non autorisée ou API désactivée (403) -> Quarantaine 24h.`);
            this._quarantineKey(key, 24 * 60 * 60 * 1000);
            continue;
          } else if (is429) {
            console.warn(`[Gemini Multi-Key] Clé ${keyAlias} quota épuisé (429) sur ${model} -> Quarantaine clé 15 min & bascule clé suivante.`);
            this._quarantineKey(key, 15 * 60 * 1000);
            continue;
          } else if (is404) {
            console.warn(`[Gemini Multi-Key] Modèle ${model} non disponible pour la clé ${keyAlias} (404) -> Bascule clé suivante.`);
            // Une clé spécifique peut ne pas avoir accès (projet récent vs legacy), on teste les autres clés
            continue;
          } else if (is503) {
            console.warn(`[Gemini Multi-Key] Modèle ${model} sous tension Google (503) avec ${keyAlias} -> Bascule clé suivante.`);
            // Tenter une autre clé du pool qui peut être sur un autre compte/projet
            continue;
          } else {
            console.warn(`[Gemini Flash Cascade] ${model} avec ${keyAlias} échoué (${errMsg}) -> Bascule modèle suivant.`);
            break;
          }
        }
      }

      // Si toutes les clés ont retourné 429 pour ce modèle spécifique
      if (allKeysFailed429) {
        this._quarantineModel(model, 15 * 60 * 1000);
      } else {
        // En cas de 503 global sur toutes les clés, courte quarantaine de 60s
        this._quarantineModel(model, 60 * 1000);
      }
    }

    throw new Error(`All Gemini Flash models and keys failed: ${JSON.stringify(errors)}`);
  }

  async _callModel(model, prompt, systemInstruction, maxTokens, apiKey) {
    if (!model.toLowerCase().includes('flash')) {
      throw new Error(`Modèle non autorisé (${model}) : seuls les modèles Flash sont autorisés.`);
    }

    const keyToUse = apiKey || (this.apiKeys.length > 0 ? this.apiKeys[this.keyIndex % this.apiKeys.length] : '');
    if (!keyToUse) {
      throw new Error('NO_API_KEY_CONFIGURED: Aucune clé API Gemini configurée.');
    }
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${keyToUse}`;
    
    const contents = [
      {
        role: "user",
        parts: [{ text: prompt }]
      }
    ];

    const generationConfig = {
      temperature: 0.2,
      maxOutputTokens: maxTokens
    };

    // Optimisation de latence : désactiver le budget de pensée cachée pour les modèles compatibles
    if (model.includes('gemini-3-flash-preview') || model.includes('gemini-2.5-flash')) {
      generationConfig.thinkingConfig = { thinkingBudget: 0 };
    }

    const body = {
      contents,
      generationConfig
    };

    if (systemInstruction) {
      body.systemInstruction = {
        parts: [{ text: systemInstruction }]
      };
    }

    const controller = new AbortController();
    // Timeout adaptatif : 7s pour requêtes courtes (CROQ/Tuteur), 18s pour notes cliniques exhaustives (2500 tokens)
    const timeoutMs = maxTokens >= 2000 ? 18000 : 7000;
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: controller.signal
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      throw new Error(`HTTP ${response.status}: ${errData.error?.message || response.statusText}`);
    }

    const data = await response.json();
    const candidate = data.candidates?.[0];
    const textPart = candidate?.content?.parts?.find(p => p.text);
    if (!textPart || !textPart.text) {
      throw new Error("No candidate text returned");
    }

    return { text: cleanLatexMath(textPart.text.trim()) };
  }

  /**
   * Evaluate CROQ free text answer against standard official answer
   * Must return score (0-100), isValid (>= 75%), explanation, modelUsed
   */
  async evaluateCroq(questionText, clinicalCase, expectedAnswer, userAnswer, question = null) {
    const ctx = resolveAiModuleContext(question);
    const systemPrompt = `Tu es un professeur expert en ${ctx.specialtyTitle} et jury de concours de résidanat et de 5ème année de médecine.
Ta mission est d'évaluer la réponse d'un étudiant à une question ouverte (CROQ / QROC) médicale par rapport à la réponse type attendue.
Critères d'évaluation :
- Sois rigoureux sur le plan sémantique et médical (synonymes médicaux, acronymes reconnus, termes équivalents doivent être acceptés).
- Attribue une note de 0 à 100%.
- Si le score est >= 75%, la réponse est considérée comme juste.
- Fournis une analyse détaillée et complète sans abréger.
- N'utilise JAMAIS de syntaxe ou balises LaTeX (interdit : \\text{}, \\mathbf{}, \\times, etc.) dans tes explications, feedback ou reasoningNote.
- Réponds STRICTEMENT au format JSON valide suivant, sans aucun markdown ni texte avant ou après :
{
  "score": 85,
  "isValid": true,
  "feedback": "Analyse exhaustive de la réponse : éléments clés validés, oublis et précisions cliniques requises.",
  "reasoningNote": "Conseil méthodologique et réflexe clinique complet pour retenir ce point."
}`;

    const userPrompt = `CONTEXTE CLINIQUE : ${clinicalCase || "Aucun"}
QUESTION CROQ : ${questionText}
RÉPONSE MODÈLE OFFICIELLE : ${expectedAnswer}
RÉPONSE DONNÉE PAR L'ÉTUDIANT : ${userAnswer}

Évalue la réponse de l'étudiant et retourne UNIQUEMENT l'objet JSON complet.`;

    try {
      const result = await this.callWithFallback(userPrompt, systemPrompt, 1024);
      const cleaned = result.text.replace(/```json/g, '').replace(/```/g, '').trim();
      const parsed = JSON.parse(cleaned);
      const score = Math.max(0, Math.min(100, Math.round(Number(parsed.score) || 0)));
      return {
        score,
        isValid: score >= 75,
        feedback: cleanLatexMath(parsed.feedback || (score >= 75 ? "Réponse conforme aux critères attendus." : "Réponse incomplète ou imprécise.")),
        reasoningNote: cleanLatexMath(parsed.reasoningNote || "Raisonnement clinique analysé."),
        modelUsed: result.modelUsed
      };
    } catch (err) {
      if (err && String(err.message || '').includes('NO_API_KEY_CONFIGURED')) {
        console.info("CROQ evaluation using local semantic evaluator (no Gemini API key configured).");
      } else {
        console.warn("Gemini CROQ evaluation failed, fallback to local semantic evaluation:", err);
      }
      return this.localEvaluateCroq(expectedAnswer, userAnswer);
    }
  }

  /**
   * Offline / Local semantic matcher for CROQ when offline or API exhausted
   */
  localEvaluateCroq(expectedAnswer, userAnswer) {
    if (!userAnswer || !userAnswer.trim()) {
      return {
        score: 0,
        isValid: false,
        feedback: "Aucune réponse saisie.",
        reasoningNote: "Prenez le temps de formuler les mots-clés essentiels.",
        modelUsed: "Moteur sémantique local"
      };
    }

    const clean = (s) => (s || "")
      .toLowerCase()
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .filter(w => w.length > 2);

    const expWords = clean(expectedAnswer);
    const userWords = clean(userAnswer);

    if (expWords.length === 0) {
      return { score: 100, isValid: true, feedback: "Réponse validée.", reasoningNote: "OK", modelUsed: "Local" };
    }

    const expSet = new Set(expWords);
    let matched = 0;
    for (const w of expSet) {
      if (userWords.some(uw => uw.includes(w) || w.includes(uw))) {
        matched++;
      }
    }

    const ratio = matched / expSet.size;
    const score = Math.round(ratio * 100);
    return {
      score,
      isValid: score >= 75,
      feedback: `Évaluation locale hors-ligne : ${matched}/${expSet.size} concepts clés retrouvés.`,
      reasoningNote: "Vérifiez la concordance avec les termes précis de la réponse officielle.",
      modelUsed: "Moteur Local Hors-Ligne"
    };
  }

  /**
   * Generate complete, exhaustive clinical reasoning note for mistake or review
   */
  async generateReasoningNote(question, selectedLetters, isCroq = false, studentCroq = "", clinicalCaseContext = null) {
    const correctOptions = (question.options || []).filter(o => o.is_correct);
    const correctLetters = correctOptions.map(o => o.letter).join(", ");
    const allOptionsText = (question.options || []).map(o => `${o.letter}) ${o.text}`).join("\n");

    let clinicalPromptSection = '';
    if (clinicalCaseContext && clinicalCaseContext.isClinicalCase) {
      clinicalPromptSection = `
DOSSIER CLINIQUE COMPLET (Cas Clinique ${clinicalCaseContext.casePrefix || ''} - Question ${clinicalCaseContext.currentNum}/${clinicalCaseContext.totalCount}) :
VIGNETTE CLINIQUE :
"${clinicalCaseContext.caseStatement}"

DÉROULEMENT CHRONOLOGIQUE DU CAS DEPUIS LA QUESTION 1 JUSQU'À CETTE QUESTION (${clinicalCaseContext.currentNum}/${clinicalCaseContext.totalCount}) :
${clinicalCaseContext.chronologySummary}
`;
    }

    const ctx = resolveAiModuleContext(question);
    const specialtyTitle = ctx.specialtyTitle;
    const moduleName = ctx.moduleName;
    const defaultChapter = ctx.defaultChapter;
    const populationContext = ctx.populationContext;

    const systemPrompt = `Tu es un Professeur de ${specialtyTitle} et jury de concours de résidanat en médecine.
L'étudiant s'entraîne sur un QCM/CROQ et a besoin d'une explication CLINIQUE COMPLÈTE, PARFAITEMENT STRUCTURÉE et PERCUTANTE.
Va directement au but avec un style médical soigné, rigoureux et précis (mots-clés en gras, listes à puces pour une lecture rapide).
IMPORTANT : Rédige DIRECTEMENT l'analyse médicale sans aucune formule de politesse, salutation ou phrase d'introduction (commence immédiatement par la section 1).
La réponse doit être TOTALE et NE DOIT JAMAIS ÊTRE COUPÉE.
${clinicalPromptSection ? "Prends impérativement en compte l'histoire clinique évolutive et les décisions prises lors des questions précédentes du cas pour éclairer cette étape." : ''}
Structure OBLIGATOIREMENT ton retour selon ces 4 sections détaillées :

1. 🎯 PIÈGE CLINIQUE & ANALYSE DE L'ERREUR :
Explique précisément pourquoi la réponse cochée par l'étudiant est fausse, le piège classique posé dans l'énoncé et la confusion fréquente en ${moduleName.toLowerCase()}.

2. 📋 JUSTIFICATION PROPOSITION PAR PROPOSITION (EXHAUSTIVE & COMPLÈTE) :
Passe impérativement en revue TOUTES les propositions (A, B, C, D, E le cas échéant) SANS AUCUNE EXCEPTION NI OUBLI.
Pour CHAQUE proposition (A, B, C, D, E), donne la lettre, l'énoncé de la proposition et justifie rigoureusement pourquoi elle est VRAIE ou FAUSSE sur les plans sémiologique, physiopathologique ou thérapeutique. Chaque proposition doit avoir sa justification détaillée et complète jusqu'au bout.

3. 🩺 DÉMARCHE DE RAISONNEMENT & CONDUITE CLINIQUE :
Détaille la démarche diagnostique et thérapeutique pas-à-pas : quel est le maître-symptôme, quelles données (${populationContext}) orientent immédiatement, et comment éliminer les diagnostics différentiels.

4. 💡 RÈGLE D'OR & MÉMO CONCOURS :
Formule une règle mémo claire, percutante et mémorisable pour ne plus jamais hésiter sur ce dossier au concours.

5. 🚫 RÈGLE STRICTE SUR LES CALCULS, FORMULES ET UNITÉS :
- INTERDICTION TOTALE d'utiliser la syntaxe ou des balises LaTeX (strictement interdit : \\text{}, \\mathbf{}, \\times, \\frac{}, etc.).
- Écris TOUJOURS les calculs, posologies, poids et unités en texte français clair et direct (exemples : "14 g/dl", "3 kg", "×", "/").

Rédige en français médical soigné, rigoureux, direct et complet. Ne coupe aucune phrase, ne saute aucune étape.`;

    const userPrompt = `MODULE : ${moduleName} - ${question.chapterTitle || defaultChapter}
QUESTION : ${question.question || question.statement}
${clinicalPromptSection ? clinicalPromptSection : (question.clinical_case ? `CAS CLINIQUE COMPLET : ${question.clinical_case}\n` : "")}
PROPOSITIONS PROPOSÉES :
${allOptionsText || "Question ouverte (CROQ)"}

RÉPONSE(S) OFFICIELLEMENT CORRECTE(S) : ${correctLetters || question.croq_answer}
RÉPONSE SÉLECTIONNÉE PAR L'ÉTUDIANT : ${isCroq ? studentCroq : (selectedLetters.join(", ") || "Aucune")}
EXPLICATION OFFICIELLE DISPONIBLE DANS LA BASE : ${question.explanation || "Aucune explication fournie dans la base."}

Rédige l'explication clinique complète et approfondie sans aucune coupure. ${clinicalPromptSection ? "Prends impérativement en compte l'histoire clinique et l'évolution depuis la question 1 pour éclairer cette étape." : ''} À l'étape 2, justifie impérativement et de façon complète chaque proposition une par une.`;

    try {
      const result = await this.callWithFallback(userPrompt, systemPrompt, 2500);
      return {
        note: cleanLatexMath(result.text),
        modelUsed: result.modelUsed
      };
    } catch (err) {
      console.warn("Reasoning note generation failed, fallback to structured official explanation:", err);
      const chosenStr = isCroq ? studentCroq : (selectedLetters.join(", ") || "Aucune");
      const expStr = question.explanation ? question.explanation.trim() : `Se référer aux critères diagnostiques officiels de ${moduleName.toLowerCase()}.`;
      const corrStr = correctLetters || question.croq_answer || "Réponse officielle";

      let localNote = `### 1. 🎯 PIÈGE CLINIQUE & ANALYSE DE L'ERREUR :\n`;
      localNote += `* **Votre sélection :** ${chosenStr}\n`;
      localNote += `* **Réponse attendue :** ${corrStr}\n`;
      localNote += `* **Analyse & Piège :** ${expStr}\n\n`;

      localNote += `### 2. 📋 JUSTIFICATION PROPOSITION PAR PROPOSITION :\n`;
      if (question.options && question.options.length > 0) {
        question.options.forEach(o => {
          const status = o.is_correct ? "VRAIE" : "FAUSSE";
          localNote += `* **${o.letter}) ${o.text}** : **${status}**\n`;
        });
      } else {
        localNote += `* **Réponse type attendue :** ${question.croq_answer || expStr}\n`;
      }
      localNote += `\n`;

      localNote += `### 3. 🩺 DÉMARCHE DE RAISONNEMENT & CONDUITE CLINIQUE :\n`;
      localNote += `* **Thème clé :** *${question.chapterTitle || defaultChapter}*\n`;
      if (question.clinical_case) {
        localNote += `* **Contexte clinique :** ${question.clinical_case.slice(0, 180)}...\n`;
      }
      localNote += `* **Conduite pratique :** Toujours hiérarchiser les signes de gravité vitale avant tout examen invasif ou traitement d'épreuve.\n\n`;

      localNote += `### 4. 💡 RÈGLE D'OR & MÉMO CONCOURS :\n`;
      localNote += `> **Règle d'or :** En ${moduleName.toLowerCase()} (*${question.chapterTitle || moduleName}*), toujours retenir la notion clé : **${corrStr}** (conforme aux recommandations et consensus officiels).`;

      return {
        note: cleanLatexMath(localNote),
        modelUsed: "Synthèse Clinique Locale (Hors-Ligne)"
      };
    }
  }


  /**
   * Generate a consolidated clinical case synthesis note (Flash models)
   * Explains the clinical case, highlights the traps of failed questions,
   * provides clinical reasoning and a high-yield exam memo.
   */
  async generateClinicalCaseSynthesisNote(clinicalCaseText, subQuestions = [], results = [], chapterTitle = null) {
    const ctx = resolveAiModuleContext(subQuestions && subQuestions[0] ? subQuestions[0] : null);
    const effectiveChapterTitle = chapterTitle || ctx.moduleName;
    let questionsBreakdown = "";
    subQuestions.forEach((sq, idx) => {
      const res = results[idx] || {};
      const statusIcon = res.isCorrect ? "✅ JUSTE" : "❌ FAUX";
      const userAns = res.userAnswer || "Aucune";
      const correctAns = res.correctAnswer || sq.croq_answer || "N/A";
      questionsBreakdown += `Question ${idx + 1} (${statusIcon}) :\n`;
      questionsBreakdown += `- Énoncé : ${sq.question || sq.statement || ""}\n`;
      questionsBreakdown += `- Réponse étudiant : ${userAns}\n`;
      questionsBreakdown += `- Réponse attendue : ${correctAns}\n`;
      if (sq.explanation) questionsBreakdown += `- Explication base : ${sq.explanation}\n`;
      questionsBreakdown += `\n`;
    });

    const failedQuestions = results.filter(r => !r.isCorrect);

    const systemPrompt = `Tu es un Professeur de ${ctx.specialtyTitle} et membre du jury du concours de résidanat.
L'étudiant vient de résoudre l'intégralité d'un dossier de Cas Clinique et a commis des erreurs.
Tu dois rédiger UNE SEULE NOTE DE SYNTHÈSE CLINIQUE CONSOLIDÉE, claire, percutante et haut rendement concours.
Va droit au but avec un style médical soigné, rigoureux et précis (mots-clés en gras, listes à puces).
IMPORTANT : Rédige DIRECTEMENT la synthèse sans aucune formule de politesse, salutation ou phrase d'introduction (commence immédiatement par la section 1).
La réponse doit être TOTALE et NE DOIT JAMAIS ÊTRE COUPÉE.
Structure OBLIGATOIREMENT ton retour selon ces 4 sections détaillées :

1. 🎯 SYNTHÈSE DU CAS CLINIQUE & ERREURS COMMISES :
Résume la présentation clinique du patient (âge, symptômes cardinaux, terrain) et explique synthétiquement où se situaient les pièges majeurs ayant conduit aux fautes.

2. 📋 ANALYSE POINT PAR POINT DES QUESTIONS ÉCHOUÉES :
Pour chaque question ratée par l'étudiant, analyse précisément la confusion médicale commise, pourquoi son choix était erroné et la justification formelle de la réponse attendue.

3. 🩺 DÉMARCHE DIAGNOSTIQUE & STRATÉGIE THÉRAPEUTIQUE DU CAS :
Détaille la conduite clinique pas-à-pas : arbre décisionnel, examens de première intention vs contre-indiqués, hiérarchie de la prise en charge (urgences vitales d'abord).

4. 💡 RÈGLE D'OR CONCOURS & MÉMO DU CAS :
Formule une règle mémo percutante pour ne plus jamais se faire piéger sur ce type de cas clinique au concours.

5. 🚫 RÈGLE STRICTE SUR LES CALCULS, FORMULES ET UNITÉS :
- INTERDICTION TOTALE d'utiliser la syntaxe LaTeX (\\text, \\mathbf, \\frac, \\times...).
- Écris tout en français médical clair ("12 g/dl", "5 mg/kg", "x", "/").`;

    const userPrompt = `MODULE : ${ctx.moduleName} - ${effectiveChapterTitle}
ÉNONCÉ DU CAS CLINIQUE :
${clinicalCaseText}

BILAN DES SOUS-QUESTIONS (${failedQuestions.length} faute(s) sur ${subQuestions.length} questions) :
${questionsBreakdown}

Rédige la note de synthèse clinique complète consolidée.`;

    try {
      const result = await this.callWithFallback(userPrompt, systemPrompt, 2500);
      return {
        note: cleanLatexMath(result.text),
        modelUsed: result.modelUsed
      };
    } catch (err) {
      console.warn("Clinical case synthesis note generation failed, fallback to local summary:", err);
      let localNote = `### 1. 🎯 SYNTHÈSE DU CAS CLINIQUE & ERREURS COMMISES :\n`;
      localNote += `* **Cas Clinique :** ${clinicalCaseText.slice(0, 220)}...\n`;
      localNote += `* **Bilan global :** ${failedQuestions.length} erreur(s) sur ${subQuestions.length} sous-questions.\n\n`;

      localNote += `### 2. 📋 ANALYSE DES QUESTIONS ÉCHOUÉES :\n`;
      subQuestions.forEach((sq, idx) => {
        const res = results[idx] || {};
        if (!res.isCorrect) {
          localNote += `* **Question ${idx + 1} :** Réponse donnée : *${res.userAnswer || 'Vide'}* | Réponse attendue : **${res.correctAnswer || sq.croq_answer || 'N/A'}**\n`;
          if (sq.explanation) localNote += `  ↳ *Justification :* ${sq.explanation.trim()}\n`;
        }
      });
      localNote += `\n`;

      localNote += `### 3. 🩺 DÉMARCHE DE RAISONNEMENT GLOBALE :\n`;
      localNote += `* **Cours associé :** *${effectiveChapterTitle}*\n`;
      localNote += `* **Priorité clinique :** Dans les cas cliniques à questions liées, toujours analyser le tableau dans sa globalité sans se précipiter sur un diagnostic hâtif.\n\n`;

      localNote += `### 4. 💡 RÈGLE D'OR CONCOURS :\n`;
      localNote += `> **Mémo :** En présence d'un cas clinique progressif, chaque sous-question s'appuie sur la cohérence physiopathologique des précédentes.`;

      return {
        note: cleanLatexMath(localNote),
        modelUsed: "Synthèse Clinique Locale (Hors-Ligne)"
      };
    }
  }

  /**
   * Question-in-context AI chat tutor (Flash models only)
   * Answers student queries specifically focused on the current QCM / CROQ
   */
  async askAboutQuestion(question, conversationHistory = [], userMessage, clinicalCaseContext = null) {
    if (!question) {
      return {
        text: "Aucune question active n'est actuellement chargée dans l'Arène.",
        modelUsed: "Tuteur Local"
      };
    }

    const correctOptions = (question.options || []).filter(o => o.is_correct);
    const correctLetters = correctOptions.map(o => o.letter).join(", ");
    const allOptionsText = (question.options || []).map(o => `${o.letter}) ${o.text}`).join("\n");

    let clinicalSection = '';
    if (clinicalCaseContext && clinicalCaseContext.isClinicalCase) {
      clinicalSection = `
================================================================================
DOSSIER CLINIQUE COMPLET (Cas Clinique ${clinicalCaseContext.casePrefix || ''} - Progression : Question ${clinicalCaseContext.currentNum}/${clinicalCaseContext.totalCount})
================================================================================
VIGNETTE CLINIQUE INITIALE DU CAS :
"${clinicalCaseContext.caseStatement}"

HISTORIQUE & ÉVOLUTION DU CAS DEPUIS LA QUESTION 1 JUSQU'À LA QUESTION ACTUELLE (${clinicalCaseContext.currentNum}/${clinicalCaseContext.totalCount}) :
${clinicalCaseContext.chronologySummary}
================================================================================
`;
    }

    const ctx = resolveAiModuleContext(question);
    const systemInstruction = `Tu es le ${ctx.tutorTitle} de PédiaDrill, professeur universitaire et chef de clinique en ${ctx.specialtyTitle}.
L'étudiant s'entraîne sur un QCM/CROQ précis et te pose une question directe pour mieux comprendre.
Tu as le contexte médical complet sous les yeux :
- Module : ${ctx.moduleName} (${question.chapterTitle || ctx.defaultChapter})
- Énoncé de la question active : "${question.question || question.statement || ''}"
${clinicalSection ? clinicalSection : (question.clinical_case ? `- Cas clinique : "${question.clinical_case}"\n` : '')}
${allOptionsText ? `- Propositions de la question active :\n${allOptionsText}\n` : '- Type : Question ouverte (CROQ)\n'}
- Bonne(s) réponse(s) officielle(s) de la question active : ${correctLetters || question.croq_answer || 'Non précisé'}
${question.explanation ? `- Explication officielle de la question active : "${question.explanation}"\n` : ''}

Consignes pédagogiques strictes :
1. Réponds en français médical rigoureux, clair, bienveillant et concis (va droit au but).
2. Si un DOSSIER CLINIQUE COMPLET est fourni ci-dessus, intègre obligatoirement l'ensemble de l'histoire clinique et l'évolution chronologique depuis la question 1 pour éclairer la question ${clinicalCaseContext ? clinicalCaseContext.currentNum : 'en cours'} avec une rigueur sémiologique et diagnostique absolue.
3. Mets en valeur les mots-clés en gras et structure avec des tirets/puces pour une lecture rapide pendant le drill.
4. Justifie sur le plan physiopathologique, sémiologique ou thérapeutique pourquoi telle proposition est vraie ou fausse.
5. Signale les pièges fréquents au concours de résidanat si pertinent.
6. 🚫 RÈGLE STRICTE SUR LES CALCULS, DOSES ET FORMULES :
- INTERDICTION TOTALE d'utiliser la syntaxe ou des balises LaTeX (strictement interdit : \\text{}, \\mathbf{}, \\times, \\frac{}, \\cdot, etc.).
- Écris TOUJOURS les calculs, posologies, poids et unités en texte français clair et direct (exemples : "14 g/dl" et JAMAIS "14\\text{ g/dl}", "Poids = 3 kg" et JAMAIS "\\mathbf{3}\\text{ kg}", "Déficit = 4 g/dl", "×" ou "x" au lieu de "\\times", "/" au lieu de "\\frac").`;

    let promptWithContext = '';
    if (!conversationHistory || conversationHistory.length === 0) {
      promptWithContext = `Voici ma question sur ce QCM : "${userMessage}"`;
    } else {
      const historyStr = conversationHistory.map(m => `${m.role === 'user' ? 'Étudiant' : 'Tuteur IA'} : ${m.text}`).join('\n\n');
      promptWithContext = `Historique de la discussion :\n${historyStr}\n\nNouvelle question de l'étudiant : "${userMessage}"`;
    }

    try {
      const result = await this.callWithFallback(promptWithContext, systemInstruction, 2048);
      return {
        text: cleanLatexMath(result.text),
        modelUsed: result.modelUsed
      };
    } catch (err) {
      console.warn("askAboutQuestion failed:", err);
      const corrStr = correctLetters || question.croq_answer || "Réponse officielle";
      return {
        text: cleanLatexMath(`⚠️ **Mode Hors-Ligne (Quota ou Réseau)** : Le Tuteur Flash est momentanément indisponible.\n\n*Rappel de la base pour ce QCM :*\n- **Bonne réponse :** **${corrStr}**\n- **Explication :** ${question.explanation || 'Consultez le cours de référence.'}`),
        modelUsed: "Secours Local Hors-Ligne"
      };
    }
  }

  /**
   * Translate arbitrary highlighted medical text via Gemini Flash (manual fallback when Google Translate fails)
   */
  async translateWithGemini(text, targetLang = 'ar', question = null) {
    const cleanText = String(text || '').trim();
    if (!cleanText) {
      throw new Error('Aucun texte à traduire.');
    }

    const langNames = {
      ar: 'arabe (العربية)',
      en: 'anglais',
      fr: 'français',
      de: 'allemand'
    };
    const langLabel = langNames[String(targetLang || 'ar').toLowerCase()] || 'arabe (العربية)';
    const ctx = resolveAiModuleContext(question);

    const systemInstruction = `Tu es un traducteur médical expert en ${ctx.specialtyTitle}.
Traduis fidèlement le texte fourni vers la langue : ${langLabel}.
Règles strictes :
- Conserve l'exactitude terminologique médicale (et développe entre parenthèses les sigles médicaux si utile à la compréhension).
- Retourne UNIQUEMENT la traduction directe, sans introduction ni formule de politesse.
- N'utilise aucune balise LaTeX.`;

    const prompt = `Texte médical à traduire en ${langLabel} :\n"""\n${cleanText}\n"""`;
    const result = await this.callWithFallback(prompt, systemInstruction, 1500);
    return {
      translatedText: cleanLatexMath(result.text).trim(),
      targetLang: String(targetLang || 'ar').toLowerCase(),
      modelUsed: result.modelUsed,
      provider: 'gemini'
    };
  }

  /**
   * Explain a highlighted medical term, abbreviation or phrase concisely using Gemini Flash
   */
  async explainMedicalTerm(text, targetLang = 'ar', question = null) {
    const cleanText = String(text || '').trim();
    if (!cleanText) {
      throw new Error('Aucun terme médical à expliquer.');
    }

    const langNames = {
      ar: 'arabe (العربية) avec équivalent médical français/international entre parenthèses si utile',
      en: 'anglais',
      fr: 'français',
      de: 'allemand'
    };
    const langLabel = langNames[String(targetLang || 'ar').toLowerCase()] || 'français';
    const ctx = resolveAiModuleContext(question);
    const qSnippet = question
      ? `Contexte QCM (${ctx.moduleName} - ${question.chapterTitle || ctx.defaultChapter}) : "${String(question.question || question.statement || '').slice(0, 260)}"`
      : `Spécialité : ${ctx.moduleName}`;

    const systemInstruction = `Tu es le ${ctx.tutorTitle} de PédiaDrill (${ctx.specialtyTitle}).
Explique de façon claire, médicale et concise le terme, sigle ou passage sélectionné, en ${langLabel}.
Règles strictes :
- Va droit au but en 2 à 4 phrases courtes maximum (définition clinique + intérêt diagnostique ou piège fréquent si pertinent).
- Pas d'introduction, pas de politesse, pas de syntaxe LaTeX.`;

    const prompt = `${qSnippet}\n\nTerme ou passage sélectionné à expliquer :\n"${cleanText}"`;
    const result = await this.callWithFallback(prompt, systemInstruction, 900);
    return {
      explanation: cleanLatexMath(result.text).trim(),
      targetLang: String(targetLang || 'ar').toLowerCase(),
      modelUsed: result.modelUsed
    };
  }

}
const geminiService = new GeminiService();

if (typeof window !== 'undefined') {
  window.geminiService = geminiService;
}




// --- src/services/queueEngine.js ---
// Spaced Repetition Queue Engine with Dynamic Penalty & Mastery Thresholds

function getStorageKey(moduleId = null) {
  return typeof resolveStorageKey === 'function' ? resolveStorageKey('drill_state', moduleId) : 'pedia_drill_state_v1';
}

function getReasoningKey(moduleId = null) {
  return typeof resolveStorageKey === 'function' ? resolveStorageKey('reasoning_notes', moduleId) : 'pedia_drill_reasoning_notes_v1';
}

function getTodayTrackerKey(moduleId = null) {
  return typeof resolveStorageKey === 'function' ? resolveStorageKey('today_tracker', moduleId) : 'pedia_today_tracker';
}

/**
 * Strips redundant static question data (questionText, options, clinicalCase, explanation)
 * that is already permanently bundled in PEDIA_QUESTIONS. Keeps only user attempt data
 * and AI reasoning note text. Reduces note storage footprint by ~80%.
 */
function slimNote(note) {
  if (!note || typeof note !== 'object') return note;
  return {
    id: note.id || `note_${note.timestamp || Date.now()}_${Math.random().toString(36).substr(2, 6)}`,
    questionUid: note.questionUid || '',
    userAnswer: note.userAnswer || '',
    userAnswerLetters: Array.isArray(note.userAnswerLetters)
      ? note.userAnswerLetters
      : (note.userAnswer ? [note.userAnswer] : []),
    correctAnswer: note.correctAnswer || '',
    score: (note.score !== undefined && note.score !== null) ? Number(note.score) : null,
    isCroq: !!note.isCroq,
    reasoningNote: note.reasoningNote || '',
    modelUsed: note.modelUsed || '',
    timestamp: note.timestamp || Date.now()
  };
}

let cachedQuestionsMap = null;
let lastQuestionsListRef = null;

function getQuestionsMap(questionsList = []) {
  if (questionsList instanceof Map) return questionsList;
  if (!cachedQuestionsMap || lastQuestionsListRef !== questionsList) {
    lastQuestionsListRef = questionsList;
    cachedQuestionsMap = new Map((Array.isArray(questionsList) ? questionsList : []).map(q => [q.uid, q]));
  }
  return cachedQuestionsMap;
}

/**
 * Re-hydrates a slim note with full question metadata from the question bank.
 */
function hydrateNote(note, questionsList = []) {
  if (!note || typeof note !== 'object') return note;
  const qMap = getQuestionsMap(questionsList);
  let q = qMap.get(note.questionUid) || null;
  if (!q && typeof window !== 'undefined') {
    if (note.questionUid && note.questionUid.startsWith('psy_') && window.PSY_QUESTIONS) {
      q = window.PSY_QUESTIONS.find(x => x.uid === note.questionUid) || null;
    } else if (window.PEDIA_QUESTIONS) {
      q = window.PEDIA_QUESTIONS.find(x => x.uid === note.questionUid) || null;
    }
  }

  const defaultChapter = (note.questionUid && note.questionUid.startsWith('psy_'))
    ? 'Psychiatrie Générale'
    : 'Pédiatrie Générale';

  if (!q) {
    return {
      ...note,
      chapterTitle: note.chapterTitle || defaultChapter,
      options: note.options || [],
      questionText: note.questionText || '',
      clinicalCase: note.clinicalCase || null,
      officialExplanation: note.officialExplanation || ''
    };
  }
  return {
    ...note,
    questionText: note.questionText || q.question || q.statement || '',
    clinicalCase: note.clinicalCase !== undefined ? note.clinicalCase : (q.clinical_case || null),
    chapterTitle: note.chapterTitle || q.chapterTitle || defaultChapter,
    options: (note.options && note.options.length > 0) ? note.options : (q.options || []),
    media_urls: (note.media_urls && note.media_urls.length > 0) ? note.media_urls : (q.media_urls || []),
    officialExplanation: note.officialExplanation || q.explanation || '',
    correctAnswer: note.correctAnswer || (q.is_croq ? q.croq_answer : '') || ''
  };
}

class QueueEngine {
  constructor(allQuestions = [], chapters = []) {
    this.activeModuleId = getActiveModuleId();
    this.allQuestions = allQuestions;
    this.chapters = chapters;
    this.questionsMap = getQuestionsMap(allQuestions);
    this._cachedMetrics = null;
    this.selectedChapterIds = []; // Empty = all chapters (Grand Mix)
    this.selectedChaptersUpdatedAt = 0; // Timestamp of last chapter selection change
    
    // Per-question state map: uid -> { target: number, current: number, mistakes: number, done: boolean }
    this.stats = {};
    
    // Ordered array of question UIDs currently in the spaced queue
    this.queue = [];
    
    // Index of the current question in this.queue
    this.cursor = 0;
    
    // Total mistakes counter
    this.totalMistakesCount = 0;

    // Per-question snoozed map: uid -> 'YYYY-MM-DD'
    this.snoozedQuestions = {};

    // Load persisted state if exists
    this.loadState();
  }

  setQuestions(allQuestions, chapters) {
    this.allQuestions = allQuestions;
    this.chapters = chapters;
    this.questionsMap = getQuestionsMap(allQuestions);
    this._cachedMetrics = null;
    if (this.queue.length === 0) {
      this.initSession();
    }
  }

  loadState(moduleId = null) {
    try {
      const activeMod = moduleId || this.activeModuleId || getActiveModuleId();
      this.activeModuleId = activeMod;
      this.sanitizeReasoningNotesStorage(activeMod);
      const saved = localStorage.getItem(getStorageKey(activeMod));
      if (saved) {
        const parsed = JSON.parse(saved);
        const rawStats = parsed.stats || {};
        this.stats = {};
        for (const [uid, st] of Object.entries(rawStats)) {
          if (!doesQuestionBelongToModule(uid, activeMod)) continue;
          if (st && typeof st === 'object') {
            this.stats[uid] = {
              ...st,
              target: typeof st.target === 'number' && st.target > 10 ? 10 : (st.target || 3)
            };
          }
        }
        this.queue = Array.isArray(parsed.queue)
          ? parsed.queue.filter(uid => doesQuestionBelongToModule(uid, activeMod))
          : [];
        this.cursor = Math.min(parsed.cursor || 0, Math.max(0, this.queue.length - 1));
        this.selectedChapterIds = parsed.selectedChapterIds || [];
        this.selectedChaptersUpdatedAt = parsed.selectedChaptersUpdatedAt || 0;
        this.totalMistakesCount = parsed.totalMistakesCount || 0;
        const rawSnoozed = (parsed.snoozedQuestions && typeof parsed.snoozedQuestions === 'object') ? parsed.snoozedQuestions : {};
        this.snoozedQuestions = {};
        for (const [uid, dateStr] of Object.entries(rawSnoozed)) {
          if (doesQuestionBelongToModule(uid, activeMod)) {
            this.snoozedQuestions[uid] = dateStr;
          }
        }
        this.cleanExpiredSnoozes();
      }
      this.autoHealNotesFromMistakes();
    } catch (err) {
      console.warn("Failed to load queue engine state:", err);
    }
  }

  /**
   * Automatically reconstructs baseline reasoning notes for any question
   * that was missed in training (mistakes >= 1) if no note currently exists in storage.
   * Strictly scoped to the active module's questions.
   */
  autoHealNotesFromMistakes() {
    if (typeof localStorage === 'undefined') return;
    try {
      const activeMod = getActiveModuleId();
      const rawNotes = this.getRawReasoningNotes(activeMod);
      const existingUids = new Set(rawNotes.map(n => n && n.questionUid).filter(Boolean));
      const healedNotes = [];

      for (const [uid, stat] of Object.entries(this.stats || {})) {
        if (!stat || !stat.mistakes || stat.mistakes <= 0) continue;
        if (!doesQuestionBelongToModule(uid, activeMod)) continue;
        if (existingUids.has(uid)) continue;

        const q = (this.questionsMap && this.questionsMap.get(uid)) || null;
        if (!q) continue;

        const isCroq = !!q.is_croq;
        const correctLetters = isCroq ? [] : (q.options || []).filter(o => o.is_correct).map(o => o.letter);
        const correctText = isCroq 
          ? (q.croq_answer || '') 
          : (q.options || []).filter(o => o.is_correct).map(o => `${o.letter}. ${o.text}`).join(' | ');

        const defaultChap = uid.startsWith('psy_') ? 'Psychiatrie Générale' : 'Pédiatrie Générale';
        const chapTitle = q.chapterTitle || defaultChap;
        const expText = (q.explanation && q.explanation.trim()) 
          ? q.explanation.trim() 
          : `Référence clinique officielle pour le cours ${chapTitle}.`;

        const noteText = `### 1. 🎯 ANALYSE DE L'ERREUR & CONTEXTE :
* **Statut de révision :** Question manquée lors de votre entraînement (${stat.mistakes} faute${stat.mistakes > 1 ? 's' : ''}).
* **Ancrage du bon réflexe :** Vous pouvez déclencher une analyse IA approfondie (Gemini Flash) ou réviser la démarche ci-dessous.

### 2. 📋 EXPLICATION & RÉPONSE OFFICIELLE :
${expText}`;

        healedNotes.push({
          id: `note_auto_${uid}`,
          questionUid: uid,
          questionText: q.question || q.statement || '',
          chapterTitle: chapTitle,
          options: q.options || [],
          userAnswer: isCroq ? 'Révision nécessaire' : (correctLetters.length > 0 ? `Non cochée (${correctLetters.join(', ')})` : 'Erreur'),
          userAnswerLetters: [],
          correctAnswer: correctText,
          officialExplanation: q.explanation || '',
          score: null,
          isCroq: isCroq,
          reasoningNote: noteText,
          modelUsed: 'Base Officielle (Auto-Raisonnement)',
          timestamp: Date.now() - 1000
        });
        existingUids.add(uid);
      }

      if (healedNotes.length > 0) {
        console.log(`[QueueEngine] Auto-healed ${healedNotes.length} reasoning note(s) for module ${activeMod}.`);
        const updated = [...healedNotes, ...rawNotes].slice(0, 500);
        localStorage.setItem(getReasoningKey(activeMod), JSON.stringify(updated.map(n => slimNote(n))));
      }
    } catch (err) {
      console.warn('[QueueEngine] Auto-heal notes failed:', err);
    }
  }

  /**
   * Migrate and optimize any legacy bloated notes in localStorage to lean format
   */
  sanitizeReasoningNotesStorage(moduleId = null) {
    try {
      const targetMod = moduleId || this.activeModuleId || getActiveModuleId();
      const raw = localStorage.getItem(getReasoningKey(targetMod));
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        const hasBloated = parsed.some(n => n && (n.questionText || n.options || n.clinicalCase || n.officialExplanation));
        if (hasBloated) {
          console.log(`[Storage] Optimizing ${parsed.length} reasoning notes to lean format...`);
          const slimmed = parsed.map(n => slimNote(n));
          localStorage.setItem(getReasoningKey(targetMod), JSON.stringify(slimmed));
        }
      }
    } catch (e) {
      console.warn("Failed to sanitize reasoning notes storage:", e);
    }
  }

  saveState() {
    this._cachedMetrics = null;
    try {
      const targetMod = this.activeModuleId || getActiveModuleId();
      const data = {
        stats: this.stats,
        queue: this.queue,
        cursor: this.cursor,
        selectedChapterIds: this.selectedChapterIds,
        selectedChaptersUpdatedAt: this.selectedChaptersUpdatedAt || Date.now(),
        totalMistakesCount: this.totalMistakesCount,
        snoozedQuestions: this.snoozedQuestions || {},
        lastUpdated: Date.now()
      };
      localStorage.setItem(getStorageKey(targetMod), JSON.stringify(data));
    } catch (err) {
      console.warn("Failed to save state:", err);
    }
  }

  /**
   * Initialize or reset a session with selected chapters (or all)
   */
  initSession(chapterIds = []) {
    this.selectedChapterIds = chapterIds;
    this.selectedChaptersUpdatedAt = Date.now();
    
    // Filter questions
    let filtered = this.allQuestions;
    if (chapterIds && chapterIds.length > 0) {
      const set = new Set(chapterIds);
      filtered = this.allQuestions.filter(q => set.has(q.chapterId));
    }

    // Ensure all questions across the entire bank have a stats entry if not already present
    this.allQuestions.forEach(q => {
      if (!this.stats[q.uid]) {
        this.stats[q.uid] = {
          target: 3,
          current: 0,
          mistakes: 0,
          done: false
        };
      }
    });

    const todayStr = this.getTodayDateStr();
    this.cleanExpiredSnoozes(todayStr);

    // Build initial queue from unmastered and un-snoozed questions in randomized order
    const unmasteredUids = filtered
      .filter(q => !this.stats[q.uid].done && !this.isQuestionSnoozed(q.uid, todayStr))
      .map(q => q.uid);

    // Shuffle
    this.queue = this.shuffleArray(unmasteredUids);
    this.cursor = 0;
    this.saveState();
  }

  shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  getCurrentQuestion() {
    if (this.queue.length === 0) return null;

    const todayStr = this.getTodayDateStr();
    let iterations = 0;
    while (this.queue.length > 0 && iterations < this.queue.length) {
      if (this.cursor >= this.queue.length) {
        this.cursor = 0;
      }
      const uid = this.queue[this.cursor];
      const isSnoozed = this.isQuestionSnoozed(uid, todayStr);
      const isDone = this.stats[uid] && this.stats[uid].done;

      if (isSnoozed || isDone) {
        this.queue.splice(this.cursor, 1);
      } else {
        return (this.questionsMap ? this.questionsMap.get(uid) : this.allQuestions.find(q => q.uid === uid)) || null;
      }
      iterations++;
    }

    return null;
  }

  getTodayDateStr() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  isQuestionSnoozed(uid, dateStr = this.getTodayDateStr()) {
    if (!this.snoozedQuestions || !this.snoozedQuestions[uid]) return false;
    return this.snoozedQuestions[uid] === dateStr;
  }

  cleanExpiredSnoozes(currentDateStr = this.getTodayDateStr()) {
    if (!this.snoozedQuestions || typeof this.snoozedQuestions !== 'object') {
      this.snoozedQuestions = {};
      return;
    }
    let changed = false;
    for (const [uid, dateStr] of Object.entries(this.snoozedQuestions)) {
      if (dateStr !== currentDateStr) {
        delete this.snoozedQuestions[uid];
        changed = true;
      }
    }
    if (changed) {
      this.saveState();
    }
  }

  snoozeQuestionForToday(uid) {
    if (!uid) return null;
    const today = this.getTodayDateStr();
    if (!this.snoozedQuestions) this.snoozedQuestions = {};
    this.snoozedQuestions[uid] = today;

    // Retirer la question de la file active du jour
    const indexInQueue = this.queue.indexOf(uid);
    if (indexInQueue !== -1) {
      this.queue.splice(indexInQueue, 1);
      if (this.cursor >= this.queue.length && this.queue.length > 0) {
        this.cursor = 0;
      }
    }

    this.saveState();
    return {
      uid,
      snoozedDate: today,
      remainingInQueue: this.queue.length,
      totalSnoozedToday: this.getSnoozedCountToday(today)
    };
  }

  unsnoozeQuestion(uid) {
    if (!uid || !this.snoozedQuestions) return false;
    if (this.snoozedQuestions[uid]) {
      delete this.snoozedQuestions[uid];
      const st = this.getQuestionStats(uid);
      if (!st.done && !this.queue.includes(uid)) {
        this.queue.splice(this.cursor, 0, uid);
      }
      this.saveState();
      return true;
    }
    return false;
  }

  unsnoozeAllForToday() {
    const today = this.getTodayDateStr();
    let count = 0;
    if (this.snoozedQuestions) {
      for (const [uid, dateStr] of Object.entries(this.snoozedQuestions)) {
        if (dateStr === today) {
          delete this.snoozedQuestions[uid];
          const st = this.getQuestionStats(uid);
          if (!st.done && !this.queue.includes(uid)) {
            this.queue.push(uid);
          }
          count++;
        }
      }
    }
    if (count > 0) {
      this.queue = this.shuffleArray(this.queue);
      this.cursor = 0;
      this.saveState();
    }
    return count;
  }

  getSnoozedCountToday(today = this.getTodayDateStr()) {
    if (!this.snoozedQuestions) return 0;
    return Object.values(this.snoozedQuestions).filter(d => d === today).length;
  }

  getQuestionStats(uid) {
    if (!this.stats[uid]) {
      this.stats[uid] = { target: 3, current: 0, mistakes: 0, done: false };
    }
    if (this.stats[uid].target > 10) {
      this.stats[uid].target = 10;
    }
    return this.stats[uid];
  }

  /**
   * Process a correct response
   * - Normally reappears after 50 to 100 questions
   * - When exactly 1 answer remains to permanently clear the question:
   *   reappears randomly within the last 50% of total remaining questions in the queue!
   * - If threshold met (st.current >= st.target), permanently removed from the queue!
   */
  handleSuccess(uid) {
    const st = this.getQuestionStats(uid);
    st.current += 1;

    let permanentlyRemoved = false;
    let isPenultimate = false;
    let pushDistance = 0;

    if (st.current >= st.target) {
      // MASTERED! Remove permanently
      st.done = true;
      permanentlyRemoved = true;
      // Remove from queue completely
      this.queue.splice(this.cursor, 1);
      // Cursor stays on next item (which slid into current index)
    } else {
      // Remove from current position first
      this.queue.splice(this.cursor, 1);

      const remainingNeeded = st.target - st.current;
      let insertIndex;

      if (remainingNeeded === 1) {
        // Quand il reste une seule réponse pour clear la question :
        // La question est placée parmi les 50% dernières questions totales restantes
        isPenultimate = true;
        const remainingCount = this.queue.length - this.cursor;
        if (remainingCount <= 2) {
          insertIndex = this.queue.length;
        } else {
          const halfOffset = Math.floor(remainingCount * 0.5);
          const randomOffset = halfOffset + Math.floor(Math.random() * (remainingCount - halfOffset + 1));
          insertIndex = Math.min(this.queue.length, this.cursor + randomOffset);
        }
        pushDistance = insertIndex - this.cursor;
      } else {
        // En cas de bonne réponse normale : réapparition après 50 à 100 questions
        pushDistance = Math.floor(Math.random() * 51) + 50; // 50 à 100 questions
        insertIndex = Math.min(this.queue.length, this.cursor + pushDistance);
      }

      this.queue.splice(insertIndex, 0, uid);
      // Cursor stays on current position (points to next item)
    }

    if (this.cursor >= this.queue.length && this.queue.length > 0) {
      this.cursor = 0;
    }

    this.saveState();

    return {
      permanentlyRemoved,
      isPenultimate,
      newCurrent: st.current,
      target: st.target,
      pushDistance,
      remainingInQueue: this.queue.length
    };
  }

  /**
   * Process an incorrect response
   * - Increases repetitions required to clear question up to a maximum cap of 10
   * - When target 10 is reached (st.target >= 10): a wrong answer decrements current successes
   *   (e.g., 7/10 becomes 6/10, bounded at minimum 0)
   * - Reappears in 5 to 7 cards to reinforce the reflex
   */
  handleFailure(uid) {
    const st = this.getQuestionStats(uid);
    const targetWasAtMax = st.target >= 10;
    const previousCurrent = st.current;
    let decremented = false;

    st.mistakes += 1;
    this.totalMistakesCount += 1;

    if (targetWasAtMax) {
      // Quand le plafond de 10 est atteint, une réponse fausse diminue le nombre de réussites (ex: 7/10 devient 6/10)
      if (st.current > 0) {
        st.current -= 1;
        decremented = true;
      }
    } else {
      // Sinon, la faute augmente le nombre de répétitions jusqu'à max 10
      st.target = Math.min(10, 3 + st.mistakes);
    }

    // Remove from current position and re-insert in 5 to 7 cards
    const pushDistance = Math.floor(Math.random() * 3) + 5; // 5 to 7
    this.queue.splice(this.cursor, 1);

    const insertIndex = Math.min(this.queue.length, this.cursor + pushDistance);
    this.queue.splice(insertIndex, 0, uid);

    if (this.cursor >= this.queue.length && this.queue.length > 0) {
      this.cursor = 0;
    }

    this.saveState();

    return {
      newTarget: st.target,
      current: st.current,
      previousCurrent,
      decremented,
      mistakes: st.mistakes,
      pushDistance,
      remainingInQueue: this.queue.length
    };
  }

  /**
   * Process full clinical case validation when 100% of questions are answered correctly
   * - Advances all questions of the case (+1 current success)
   * - Marks mastered questions if current >= target
   * - Distributes remaining questions in the queue
   */
  handleClinicalCaseSuccess(uids = []) {
    if (!Array.isArray(uids) || uids.length === 0) return { success: true, count: 0, activeCreditedCount: 0, alreadyMasteredCount: 0, newlyMasteredCount: 0 };
    const results = [];
    let newlyMasteredCount = 0;
    let alreadyMasteredCount = 0;
    let activeCreditedCount = 0;

    // Remove all case uids from their current positions in the queue
    uids.forEach(uid => {
      let idx;
      while ((idx = this.queue.indexOf(uid)) !== -1) {
        this.queue.splice(idx, 1);
        if (idx < this.cursor && this.cursor > 0) {
          this.cursor--;
        }
      }
    });

    // Advance each question: ONLY non-cleaned questions advance and count
    uids.forEach(uid => {
      const st = this.getQuestionStats(uid);
      const wasAlreadyDone = !!st.done;

      if (wasAlreadyDone) {
        alreadyMasteredCount++;
        results.push({
          uid,
          wasAlreadyDone: true,
          newCurrent: st.current,
          target: st.target,
          permanentlyRemoved: false,
          pushDistance: 0
        });
        return;
      }

      // Question active (non encore nettoyée)
      activeCreditedCount++;
      st.current += 1;
      let permanentlyRemoved = false;
      let pushDistance = 0;

      if (st.current >= st.target) {
        st.done = true;
        permanentlyRemoved = true;
        newlyMasteredCount++;
      } else {
        const remainingNeeded = st.target - st.current;
        let insertIndex;

        if (remainingNeeded === 1) {
          const remainingCount = this.queue.length - this.cursor;
          if (remainingCount <= 2) {
            insertIndex = this.queue.length;
          } else {
            const halfOffset = Math.floor(remainingCount * 0.5);
            const randomOffset = halfOffset + Math.floor(Math.random() * (remainingCount - halfOffset + 1));
            insertIndex = Math.min(this.queue.length, this.cursor + randomOffset);
          }
          pushDistance = insertIndex - this.cursor;
        } else {
          pushDistance = Math.floor(Math.random() * 51) + 50;
          insertIndex = Math.min(this.queue.length, this.cursor + pushDistance);
        }
        this.queue.splice(insertIndex, 0, uid);
      }

      results.push({
        uid,
        wasAlreadyDone: false,
        newCurrent: st.current,
        target: st.target,
        permanentlyRemoved,
        pushDistance
      });
    });

    if (this.cursor >= this.queue.length && this.queue.length > 0) {
      this.cursor = 0;
    }

    this.saveState();
    return {
      success: true,
      totalCount: uids.length,
      activeCreditedCount,
      alreadyMasteredCount,
      newlyMasteredCount,
      masteredCount: newlyMasteredCount,
      results,
      remainingInQueue: this.queue.length
    };
  }

  /**
   * Process full clinical case validation when at least 1 question is incorrect
   * Strict Rule:
   * - ZERO question is credited with a success (none of the questions advance)
   * - Failed questions get mistakes++ and target incremented (or decremented if target >= 10)
   * - ALL questions of the clinical case are removed from their current positions
   *   and re-inserted as a contiguous block in 5 to 7 cards to reappear together for retrieval!
   */
  handleClinicalCaseFailure(allCaseUids = [], failedUids = []) {
    if (!Array.isArray(allCaseUids) || allCaseUids.length === 0) return { success: false, failedCount: 0 };
    const failedSet = new Set(failedUids);

    // Apply penalties to failed questions
    failedUids.forEach(uid => {
      const st = this.getQuestionStats(uid);
      const targetWasAtMax = st.target >= 10;
      st.mistakes += 1;
      this.totalMistakesCount += 1;

      if (targetWasAtMax) {
        if (st.current > 0) st.current -= 1;
      } else {
        st.target = Math.min(10, 3 + st.mistakes);
      }
    });

    // Remove ALL questions of the case from the queue first
    allCaseUids.forEach(uid => {
      let idx;
      while ((idx = this.queue.indexOf(uid)) !== -1) {
        this.queue.splice(idx, 1);
        if (idx < this.cursor && this.cursor > 0) {
          this.cursor--;
        }
      }
    });

    // Re-insert the whole clinical case GROUPED CONTIGUOUSLY in 5 to 7 cards
    const pushDistance = Math.floor(Math.random() * 3) + 5; // 5 to 7
    const insertIndex = Math.min(this.queue.length, this.cursor + pushDistance);

    // Splice in the contiguous case questions
    this.queue.splice(insertIndex, 0, ...allCaseUids);

    if (this.cursor >= this.queue.length && this.queue.length > 0) {
      this.cursor = 0;
    }

    this.saveState();

    return {
      success: false,
      totalCount: allCaseUids.length,
      failedCount: failedUids.length,
      pushDistance,
      remainingInQueue: this.queue.length
    };
  }

  /**
   * Compute live dashboard metrics
   * Toujours calculé sur l'intégralité des 1 905 questions (tous les cours confondus)
   * afin que le total d'itérations pour tout clearer (5 715) et la cadence journalière
   * d'examen (ex: 205 QCM/j) reflètent fidèlement l'objectif global de tout nettoyer
   * et ne diffèrent jamais lorsqu'un cours spécifique est sélectionné pour l'entraînement.
   */
  getDashboardMetrics() {
    if (this._cachedMetrics) {
      return this._cachedMetrics;
    }
    const totalPoolCount = this.allQuestions.length;
    let remainingDistinctQuestions = 0;
    let totalIterationsRequired = 0;
    let masteredCount = 0;

    for (let i = 0; i < totalPoolCount; i++) {
      const q = this.allQuestions[i];
      const st = this.stats[q.uid] || { target: 3, current: 0, mistakes: 0, done: false };
      if (st.done) {
        masteredCount++;
      } else {
        remainingDistinctQuestions++;
        const needed = Math.max(0, st.target - st.current);
        totalIterationsRequired += needed;
      }
    }

    const progressPct = totalPoolCount > 0 
      ? Math.round((masteredCount / totalPoolCount) * 100) 
      : 0;

    this._cachedMetrics = {
      totalPoolCount,
      remainingDistinctQuestions,
      totalIterationsRequired,
      masteredCount,
      progressPct,
      queueLength: this.queue.length,
      totalMistakes: this.totalMistakesCount,
      selectedChaptersCount: this.selectedChapterIds ? this.selectedChapterIds.length : 0
    };
    return this._cachedMetrics;
  }

  /**
   * Save a reasoning note to the dedicated notebook in lean format (scoped to note's module)
   */
  saveReasoningNote(noteData) {
    try {
      const targetMod = resolveModuleIdForQuestionUid(noteData?.questionUid, getActiveModuleId());
      const existing = this.getRawReasoningNotes(targetMod);
      const slimmed = slimNote(noteData);
      const updated = [slimmed, ...existing.filter(n => n.questionUid !== noteData.questionUid || n.id !== noteData.id)];
      localStorage.setItem(getReasoningKey(targetMod), JSON.stringify(updated.slice(0, 500))); // Keep up to 500 notes
    } catch (err) {
      console.warn("Failed to save reasoning note:", err);
    }
  }

  getRawReasoningNotes(moduleId = null) {
    try {
      const targetMod = moduleId || getActiveModuleId();
      const raw = localStorage.getItem(getReasoningKey(targetMod));
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(n => n && typeof n === 'object' && (!n.questionUid || doesQuestionBelongToModule(n.questionUid, targetMod)));
    } catch {
      return [];
    }
  }

  getReasoningNotes(moduleId = null) {
    try {
      const targetMod = moduleId || getActiveModuleId();
      const activeMod = getActiveModuleId();
      if (targetMod === activeMod) {
        this.autoHealNotesFromMistakes();
      }
      const rawNotes = this.getRawReasoningNotes(targetMod);
      let qListOrMap;
      if (targetMod === activeMod) {
        qListOrMap = this.questionsMap || getQuestionsMap(this.allQuestions);
      } else if (typeof window !== 'undefined') {
        qListOrMap = targetMod === 'psychiatrie' ? (window.PSY_QUESTIONS || []) : (window.PEDIA_QUESTIONS || []);
      } else {
        qListOrMap = [];
      }
      return rawNotes.map(n => hydrateNote(n, qListOrMap));
    } catch {
      return [];
    }
  }

  getModuleMistakesCount(moduleId = null) {
    try {
      const targetMod = moduleId || getActiveModuleId();
      const activeMod = getActiveModuleId();
      let statsObj = null;
      if (targetMod === activeMod) {
        statsObj = this.stats || {};
      } else if (typeof localStorage !== 'undefined') {
        const raw = localStorage.getItem(getStorageKey(targetMod));
        if (raw) {
          const parsed = JSON.parse(raw);
          statsObj = (parsed && parsed.stats) || {};
        }
      }
      if (!statsObj) return 0;
      let sum = 0;
      for (const [uid, st] of Object.entries(statsObj)) {
        if (doesQuestionBelongToModule(uid, targetMod) && st && typeof st.mistakes === 'number') {
          sum += st.mistakes;
        }
      }
      return sum;
    } catch {
      return 0;
    }
  }

  deleteReasoningNote(id) {
    try {
      const notes = this.getRawReasoningNotes().filter(n => n.id !== id);
      localStorage.setItem(getReasoningKey(), JSON.stringify(notes));
    } catch {}
  }

  deleteReasoningNotesByQuestionUid(questionUid) {
    if (!questionUid) return;
    try {
      const targetMod = resolveModuleIdForQuestionUid(questionUid, getActiveModuleId());
      const notes = this.getRawReasoningNotes(targetMod).filter(n => n.questionUid !== questionUid);
      localStorage.setItem(getReasoningKey(targetMod), JSON.stringify(notes));
    } catch {}
  }

  /**
   * Reset session progress
   */
  resetSessionProgress() {
    this.stats = {};
    this.queue = [];
    this.cursor = 0;
    this.totalMistakesCount = 0;
    this.initSession(this.selectedChapterIds);
  }

  /**
   * Daily QCM counter for current day (strictly aligned with local calendar date)
   */
  getTodayTracker() {
    const todayStr = this.getTodayDateStr();
    try {
      const raw = localStorage.getItem(getTodayTrackerKey());
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.dateStr === todayStr) {
          return parsed;
        }
      }
    } catch {}
    const fresh = { dateStr: todayStr, count: 0 };
    try {
      localStorage.setItem(getTodayTrackerKey(), JSON.stringify(fresh));
    } catch {}
    return fresh;
  }

  incrementTodayCount(amount = 1) {
    const tracker = this.getTodayTracker();
    tracker.count = (tracker.count || 0) + (amount > 0 ? amount : 1);
    try {
      localStorage.setItem(getTodayTrackerKey(), JSON.stringify(tracker));
    } catch {}
    return tracker.count;
  }

  /**
   * Switch active module dataset and reinitialize queue/stats
   */
  switchModule(newQuestions, newChapters, newModuleId = null) {
    this.saveState();
    this.activeModuleId = newModuleId || getActiveModuleId();
    this.allQuestions = newQuestions || [];
    this.chapters = newChapters || [];
    this.questionsMap = getQuestionsMap(this.allQuestions);
    this._cachedMetrics = null;
    this.stats = {};
    this.queue = [];
    this.cursor = 0;
    this.totalMistakesCount = 0;
    this.selectedChapterIds = [];
    this.snoozedQuestions = {};
    this.loadState(this.activeModuleId);
    this.initSession(this.selectedChapterIds);
  }

  /**
   * Return raw state object with lean notes representation
   */
  getStateObject() {
    return {
      version: 2,
      exportedAt: new Date().toISOString(),
      stats: this.stats,
      queue: this.queue,
      cursor: this.cursor,
      selectedChapterIds: this.selectedChapterIds,
      selectedChaptersUpdatedAt: this.selectedChaptersUpdatedAt || Date.now(),
      totalMistakesCount: this.totalMistakesCount,
      snoozedQuestions: this.snoozedQuestions || {},
      reasoningNotes: this.getRawReasoningNotes().map(n => slimNote(n)),
      todayTracker: this.getTodayTracker()
    };
  }

  /**
   * Export state as JSON string
   */
  exportState() {
    return JSON.stringify(this.getStateObject(), null, 2);
  }

  /**
   * Apply merged state object safely, ensuring notes and stats are strictly scoped to the active module
   */
  applyMergedState(merged) {
    if (!merged || typeof merged !== 'object') return false;
    try {
      const activeMod = getActiveModuleId();

      if (merged.stats && typeof merged.stats === 'object') {
        const scopedStats = {};
        for (const [uid, st] of Object.entries(merged.stats)) {
          if (doesQuestionBelongToModule(uid, activeMod)) {
            scopedStats[uid] = st;
          }
        }
        this.stats = scopedStats;
      }
      if (Array.isArray(merged.queue)) {
        this.queue = merged.queue.filter(uid => doesQuestionBelongToModule(uid, activeMod));
      }
      if (typeof merged.cursor === 'number') {
        this.cursor = Math.min(merged.cursor, Math.max(0, this.queue.length - 1));
      }
      if (Array.isArray(merged.selectedChapterIds)) {
        const prevChapters = (this.selectedChapterIds || []).slice().sort().join(',');
        const newChapters = (merged.selectedChapterIds || []).slice().sort().join(',');
        this.selectedChapterIds = merged.selectedChapterIds;
        if (typeof merged.selectedChaptersUpdatedAt === 'number') {
          this.selectedChaptersUpdatedAt = merged.selectedChaptersUpdatedAt;
        }
        if (prevChapters !== newChapters) {
          // Re-filter and initialize session queue to immediately reflect synchronized chapters
          this.initSession(this.selectedChapterIds);
        }
      }
      if (typeof merged.totalMistakesCount === 'number') this.totalMistakesCount = merged.totalMistakesCount;
      if (merged.snoozedQuestions && typeof merged.snoozedQuestions === 'object') {
        const combinedSnoozed = { ...(this.snoozedQuestions || {}), ...merged.snoozedQuestions };
        this.snoozedQuestions = {};
        for (const [uid, dateStr] of Object.entries(combinedSnoozed)) {
          if (doesQuestionBelongToModule(uid, activeMod)) {
            this.snoozedQuestions[uid] = dateStr;
          }
        }
        this.cleanExpiredSnoozes();
      }
      if (Array.isArray(merged.reasoningNotes)) {
        const activeNotes = [];
        const foreignNotesByMod = new Map();

        merged.reasoningNotes.forEach(n => {
          if (!n || typeof n !== 'object') return;
          const slim = slimNote(n);
          const targetMod = slim.questionUid
            ? resolveModuleIdForQuestionUid(slim.questionUid, activeMod)
            : activeMod;
          if (targetMod === activeMod) {
            activeNotes.push(slim);
          } else {
            if (!foreignNotesByMod.has(targetMod)) foreignNotesByMod.set(targetMod, []);
            foreignNotesByMod.get(targetMod).push(slim);
          }
        });

        localStorage.setItem(getReasoningKey(activeMod), JSON.stringify(activeNotes.slice(0, 500)));

        // Safely rescue any cross-module notes from legacy remote snapshots into their own module storage
        for (const [otherMod, notesList] of foreignNotesByMod.entries()) {
          try {
            const existingOther = this.getRawReasoningNotes(otherMod);
            const existingKeys = new Set(existingOther.map(x => x.id || `${x.questionUid}_${x.timestamp}`));
            const mergedOther = [...existingOther];
            notesList.forEach(x => {
              const key = x.id || `${x.questionUid}_${x.timestamp}`;
              if (!existingKeys.has(key)) {
                mergedOther.push(x);
                existingKeys.add(key);
              }
            });
            localStorage.setItem(getReasoningKey(otherMod), JSON.stringify(mergedOther.slice(0, 500)));
          } catch {}
        }
      }
      if (merged.todayTracker && typeof merged.todayTracker === 'object') {
        const currentTracker = this.getTodayTracker();
        if (merged.todayTracker.dateStr === currentTracker.dateStr) {
          currentTracker.count = Math.max(currentTracker.count, merged.todayTracker.count || 0);
          localStorage.setItem(getTodayTrackerKey(), JSON.stringify(currentTracker));
        }
      }
      this.saveState();
      this.autoHealNotesFromMistakes();
      return true;
    } catch (err) {
      console.error("applyMergedState failed:", err);
      return false;
    }
  }

  /**
   * Import state from JSON string
   */
  importState(jsonString) {
    try {
      const parsed = JSON.parse(jsonString);
      return this.applyMergedState(parsed);
    } catch (err) {
      console.error("Import failed:", err);
      return false;
    }
  }
}


// --- src/services/studyTracker.js ---
// Study Progress & Analytics Tracking Service for PédiaDrill
// Manages daily study history, intelligent sessions, precise question timers, streaks, first-pass discovery tracking, and analytics.

function getStudyHistoryKey() {
  return typeof resolveStorageKey === 'function' ? resolveStorageKey('study_history') : 'pedia_study_history_v1';
}

function getFirstPassKey() {
  return typeof resolveStorageKey === 'function' ? resolveStorageKey('first_pass_records') : 'pedia_first_pass_records_v2';
}

const INACTIVITY_THRESHOLD_MS = 2 * 60 * 1000; // 2 minutes: pause timer
const SESSION_GAP_THRESHOLD_MS = 5 * 60 * 1000; // 5 minutes: new session
const MAX_QUESTION_TIME_CAP_SEC = 180; // 3 minutes cap per question to prevent outlier skew

class StudyTracker {
  constructor() {
    this.history = this.loadHistory();
    this.firstPassRecords = this.loadFirstPassRecords(); // questionUid -> boolean (true = correct on 1st pass, false = wrong)
    this.currentQuestionStartTime = null;
    this.accumulatedQuestionTimeMs = 0;
    this.isTimerPaused = false;
    this.lastPauseTimestamp = null;
    this.activeSessionStarted = false;
    this.lastActionTimestamp = Date.now();
    this.dailyGoalProvider = null;
  }

  /**
   * Register a callback returning the current daily QCM goal (e.g. dailyIterationsRequired)
   */
  setDailyGoalProvider(providerFn) {
    this.dailyGoalProvider = typeof providerFn === 'function' ? providerFn : null;
  }

  reloadForModule() {
    this.history = this.loadHistory();
    this.firstPassRecords = this.loadFirstPassRecords();
    this.currentQuestionStartTime = null;
    this.accumulatedQuestionTimeMs = 0;
    this.isTimerPaused = false;
    this.lastPauseTimestamp = null;
    this.activeSessionStarted = false;
    this.lastActionTimestamp = Date.now();
  }

  loadHistory() {
    try {
      if (typeof localStorage === 'undefined') return {};
      const raw = localStorage.getItem(getStudyHistoryKey());
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return (parsed && typeof parsed === 'object') ? parsed : {};
    } catch (e) {
      console.warn("Failed to load study history:", e);
      return {};
    }
  }

  saveHistory() {
    try {
      if (typeof localStorage === 'undefined') return;
      localStorage.setItem(getStudyHistoryKey(), JSON.stringify(this.history));
    } catch (e) {
      console.warn("Failed to save study history:", e);
    }
  }

  loadFirstPassRecords() {
    try {
      if (typeof localStorage === 'undefined') return {};
      // Purge legacy biased v1 store if migrating to v2
      if (localStorage.getItem('pedia_first_pass_records_v1') && !localStorage.getItem(getFirstPassKey())) {
        localStorage.removeItem('pedia_first_pass_records_v1');
      }
      const raw = localStorage.getItem(getFirstPassKey());
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return (parsed && typeof parsed === 'object') ? parsed : {};
    } catch (e) {
      console.warn("Failed to load first-pass records:", e);
      return {};
    }
  }

  saveFirstPassRecords() {
    try {
      if (typeof localStorage === 'undefined') return;
      localStorage.setItem(getFirstPassKey(), JSON.stringify(this.firstPassRecords));
    } catch (e) {
      console.warn("Failed to save first-pass records:", e);
    }
  }

  /**
   * Seed first-pass records from pre-existing queueEngine.stats and reasoning notes
   * Option B: Reconstructs realistic discovery history:
   * - Any question with registered mistakes (st.mistakes > 0 or in reasoningNotes notebook)
   *   is identified as failed upon 1st discovery encounter.
   * - Any question cleared without mistakes (st.current > 0 && st.mistakes === 0)
   *   is identified as succeeded on 1st discovery encounter.
   */
  seedFirstPassFromExistingStats(queueStats, rawReasoningNotes = []) {
    if (!queueStats || typeof queueStats !== 'object') return;

    // Collect mistake question UIDs from AI reasoning notebook
    const notebookMistakeUids = new Set();
    if (Array.isArray(rawReasoningNotes)) {
      rawReasoningNotes.forEach(note => {
        if (note && note.questionUid) {
          notebookMistakeUids.add(note.questionUid);
        }
      });
    }

    let modified = false;
    for (const [uid, st] of Object.entries(queueStats)) {
      if (!st || typeof this.firstPassRecords[uid] !== 'undefined') continue;

      const hasMistakes = (st.mistakes > 0) || notebookMistakeUids.has(uid);
      const hasAttempts = (st.current > 0) || (st.mistakes > 0);

      if (!hasAttempts) continue; // Unanswered question

      if (hasMistakes) {
        // Option B reconstruction: In SRS, any question with an error was failed on discovery pass
        this.firstPassRecords[uid] = false;
        modified = true;
      } else if (st.current > 0 && st.mistakes === 0) {
        // Cleared flawlessly with 0 mistakes
        this.firstPassRecords[uid] = true;
        modified = true;
      }
    }

    if (modified) {
      this.saveFirstPassRecords();
    }
  }

  getTodayDateStr() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  /**
   * Get or initialize daily study record
   */
  getOrCreateDayRecord(dateStr = this.getTodayDateStr()) {
    if (!this.history[dateStr]) {
      this.history[dateStr] = {
        dateStr,
        totalQuestions: 0,
        correctAnswers: 0,
        wrongAnswers: 0,
        totalTimeSeconds: 0,
        sessionsCount: 0,
        avgTimePerQuestion: 0,
        totalTimeCorrect: 0,
        totalTimeWrong: 0,
        avgTimeCorrect: 0,
        avgTimeWrong: 0,
        firstPassQuestions: 0,
        firstPassCorrect: 0,
        firstPassWrong: 0,
        chaptersStats: {}, // chapterId -> { correct: 0, wrong: 0, timeSeconds: 0 }
        lastActivityTimestamp: Date.now()
      };
    }
    return this.history[dateStr];
  }

  /**
   * Called when a question is displayed in the Arena
   */
  startQuestionTimer() {
    const now = Date.now();
    const dayRecord = this.getOrCreateDayRecord();

    // Check if we need to increment session count
    const timeSinceLastAction = now - (dayRecord.lastActivityTimestamp || 0);
    if (!this.activeSessionStarted || timeSinceLastAction > SESSION_GAP_THRESHOLD_MS) {
      dayRecord.sessionsCount = (dayRecord.sessionsCount || 0) + 1;
      this.activeSessionStarted = true;
    }

    dayRecord.lastActivityTimestamp = now;
    this.currentQuestionStartTime = now;
    this.accumulatedQuestionTimeMs = 0;
    this.isTimerPaused = false;
    this.lastPauseTimestamp = null;
    this.lastActionTimestamp = now;
  }

  /**
   * Pause timer when user leaves tab/window or becomes inactive
   */
  pauseTimer() {
    if (this.currentQuestionStartTime && !this.isTimerPaused) {
      const now = Date.now();
      this.accumulatedQuestionTimeMs += (now - this.currentQuestionStartTime);
      this.currentQuestionStartTime = null;
      this.isTimerPaused = true;
      this.lastPauseTimestamp = now;
    }
  }

  /**
   * Resume timer when user comes back
   */
  resumeTimer() {
    if (this.isTimerPaused) {
      this.currentQuestionStartTime = Date.now();
      this.isTimerPaused = false;
      this.lastPauseTimestamp = null;
      this.lastActionTimestamp = Date.now();
    }
  }

  /**
   * Called when a question is answered (right or wrong)
   * Returns elapsed time in seconds for this question
   */
  recordAnswer(isCorrect, chapterId = 'general', questionUid = null) {
    const now = Date.now();
    let durationMs = this.accumulatedQuestionTimeMs;

    if (this.currentQuestionStartTime && !this.isTimerPaused) {
      durationMs += (now - this.currentQuestionStartTime);
    }

    // Default to at least 1 second if answered very quickly, and cap at max to avoid idle inflation
    let durationSeconds = Math.round(durationMs / 1000);
    if (durationSeconds < 1) durationSeconds = 1;
    if (durationSeconds > MAX_QUESTION_TIME_CAP_SEC) {
      durationSeconds = MAX_QUESTION_TIME_CAP_SEC;
    }

    const todayStr = this.getTodayDateStr();
    const day = this.getOrCreateDayRecord(todayStr);

    // Freeze initial daily goal on the first QCM answered today
    if ((typeof day.dailyGoal !== 'number' || day.dailyGoal <= 0) && typeof this.dailyGoalProvider === 'function') {
      try {
        const goal = Number(this.dailyGoalProvider());
        if (Number.isFinite(goal) && goal > 0) {
          day.dailyGoal = Math.round(goal);
        }
      } catch (e) {
        console.warn("Failed to resolve daily goal:", e);
      }
    }

    day.totalQuestions += 1;
    day.totalTimeSeconds += durationSeconds;

    if (isCorrect) {
      day.correctAnswers += 1;
      day.totalTimeCorrect = (day.totalTimeCorrect || 0) + durationSeconds;
    } else {
      day.wrongAnswers += 1;
      day.totalTimeWrong = (day.totalTimeWrong || 0) + durationSeconds;
    }

    // First-pass discovery tracking (unique question encounter)
    if (questionUid && typeof this.firstPassRecords[questionUid] === 'undefined') {
      this.firstPassRecords[questionUid] = !!isCorrect;
      this.saveFirstPassRecords();

      day.firstPassQuestions = (day.firstPassQuestions || 0) + 1;
      if (isCorrect) {
        day.firstPassCorrect = (day.firstPassCorrect || 0) + 1;
      } else {
        day.firstPassWrong = (day.firstPassWrong || 0) + 1;
      }
    }

    // Averages
    day.avgTimePerQuestion = day.totalQuestions > 0 
      ? Math.round((day.totalTimeSeconds / day.totalQuestions) * 10) / 10 
      : 0;

    day.avgTimeCorrect = day.correctAnswers > 0
      ? Math.round((day.totalTimeCorrect / day.correctAnswers) * 10) / 10
      : 0;

    day.avgTimeWrong = day.wrongAnswers > 0
      ? Math.round((day.totalTimeWrong / day.wrongAnswers) * 10) / 10
      : 0;

    // Chapter breakdown
    if (chapterId) {
      if (!day.chaptersStats) day.chaptersStats = {};
      if (!day.chaptersStats[chapterId]) {
        day.chaptersStats[chapterId] = { correct: 0, wrong: 0, timeSeconds: 0 };
      }
      const ch = day.chaptersStats[chapterId];
      if (isCorrect) ch.correct += 1;
      else ch.wrong += 1;
      ch.timeSeconds += durationSeconds;
    }

    day.lastActivityTimestamp = now;
    this.lastActionTimestamp = now;

    // Reset current question timers
    this.currentQuestionStartTime = null;
    this.accumulatedQuestionTimeMs = 0;
    this.isTimerPaused = false;

    this.saveHistory();
    return durationSeconds;
  }

  /**
   * First pass accuracy analytics across all recorded unique questions
   */
  getFirstPassAnalytics() {
    const records = Object.values(this.firstPassRecords);
    const total = records.length;
    const correct = records.filter(r => r === true).length;
    const wrong = total - correct;
    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
    return {
      total,
      correct,
      wrong,
      pct
    };
  }

  /**
   * First pass analytics for a specific subset of days
   */
  getFirstPassInDays(days = []) {
    let total = 0;
    let correct = 0;
    let wrong = 0;
    for (const d of days) {
      total += (d.firstPassQuestions || 0);
      correct += (d.firstPassCorrect || 0);
      wrong += (d.firstPassWrong || 0);
    }
    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
    return { total, correct, wrong, pct };
  }

  /**
   * Calculate consecutive days study streak
   */
  getStreakMetrics() {
    const dates = Object.keys(this.history)
      .filter(d => this.history[d].totalQuestions > 0)
      .sort();

    if (dates.length === 0) {
      return { currentStreak: 0, maxStreak: 0, isStudiedToday: false };
    }

    const todayStr = this.getTodayDateStr();
    const isStudiedToday = (this.history[todayStr] && this.history[todayStr].totalQuestions > 0);

    // Date math
    const oneDayMs = 24 * 60 * 60 * 1000;
    let currentStreak = 0;
    let maxStreak = 0;
    let tempStreak = 0;

    // Parse all active dates as midnight timestamps
    const activeTimestamps = dates.map(d => {
      const parts = d.split('-').map(Number);
      return new Date(parts[0], parts[1] - 1, parts[2]).getTime();
    }).sort((a, b) => a - b);

    // Calculate max streak across all time
    for (let i = 0; i < activeTimestamps.length; i++) {
      if (i === 0) {
        tempStreak = 1;
      } else {
        const diffDays = Math.round((activeTimestamps[i] - activeTimestamps[i - 1]) / oneDayMs);
        if (diffDays === 1) {
          tempStreak += 1;
        } else if (diffDays > 1) {
          tempStreak = 1;
        }
      }
      if (tempStreak > maxStreak) {
        maxStreak = tempStreak;
      }
    }

    // Calculate current streak backwards from today or yesterday
    const now = new Date();
    const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const yesterdayMidnight = todayMidnight - oneDayMs;

    let checkTime = isStudiedToday ? todayMidnight : yesterdayMidnight;
    const activeSet = new Set(activeTimestamps);

    while (activeSet.has(checkTime)) {
      currentStreak += 1;
      checkTime -= oneDayMs;
    }

    return {
      currentStreak,
      maxStreak: Math.max(maxStreak, currentStreak),
      isStudiedToday: !!isStudiedToday
    };
  }

  /**
   * Get aggregated statistics for a specific subset or range of day records
   */
  getAnalyticsForDays(days = []) {
    let totalQuestions = 0;
    let totalCorrect = 0;
    let totalWrong = 0;
    let totalTimeSeconds = 0;
    let totalSessions = 0;
    let totalTimeCorrect = 0;
    let totalTimeWrong = 0;

    const chapterTotals = {}; // chapterId -> { correct: 0, wrong: 0, timeSeconds: 0 }

    for (const d of days) {
      if (!d) continue;
      totalQuestions += (d.totalQuestions || 0);
      totalCorrect += (d.correctAnswers || 0);
      totalWrong += (d.wrongAnswers || 0);
      totalTimeSeconds += (d.totalTimeSeconds || 0);
      totalSessions += (d.sessionsCount || 0);

      const timeCorrect = (typeof d.totalTimeCorrect === 'number' && d.totalTimeCorrect > 0)
        ? d.totalTimeCorrect
        : Math.round((d.avgTimeCorrect || 0) * (d.correctAnswers || 0));
      const timeWrong = (typeof d.totalTimeWrong === 'number' && d.totalTimeWrong > 0)
        ? d.totalTimeWrong
        : Math.round((d.avgTimeWrong || 0) * (d.wrongAnswers || 0));

      totalTimeCorrect += timeCorrect;
      totalTimeWrong += timeWrong;

      if (d.chaptersStats) {
        for (const [chId, st] of Object.entries(d.chaptersStats)) {
          if (!chapterTotals[chId]) {
            chapterTotals[chId] = { correct: 0, wrong: 0, timeSeconds: 0 };
          }
          chapterTotals[chId].correct += (st.correct || 0);
          chapterTotals[chId].wrong += (st.wrong || 0);
          chapterTotals[chId].timeSeconds += (st.timeSeconds || 0);
        }
      }
    }

    const accuracyPct = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;
    const avgTimePerQuestion = totalQuestions > 0 ? Math.round((totalTimeSeconds / totalQuestions) * 10) / 10 : 0;
    const avgTimeCorrect = totalCorrect > 0 ? Math.round((totalTimeCorrect / totalCorrect) * 10) / 10 : 0;
    const avgTimeWrong = totalWrong > 0 ? Math.round((totalTimeWrong / totalWrong) * 10) / 10 : 0;

    const activeDays = days.filter(d => (d && (d.totalQuestions || 0) > 0));
    const streak = this.getStreakMetrics();
    const firstPass = this.getFirstPassInDays(days);

    return {
      totalDaysActive: activeDays.length,
      totalQuestions,
      totalCorrect,
      totalWrong,
      accuracyPct,
      totalTimeSeconds,
      totalSessions,
      avgTimePerQuestion,
      avgTimeCorrect,
      avgTimeWrong,
      currentStreak: streak.currentStreak,
      maxStreak: streak.maxStreak,
      isStudiedToday: streak.isStudiedToday,
      firstPass,
      chapterTotals,
      days
    };
  }

  /**
   * Get aggregated global statistics across all recorded days
   */
  getGlobalAnalytics() {
    const allDays = Object.values(this.history).sort((a, b) => a.dateStr.localeCompare(b.dateStr));
    const analytics = this.getAnalyticsForDays(allDays);
    // For global analytics, firstPass covers all unique records ever
    analytics.firstPass = this.getFirstPassAnalytics();
    return analytics;
  }

  /**
   * Get days filtered by range: 'today' | '7' | '30' | 'all'
   */
  getDaysByRange(range = '30') {
    if (range === 'today') {
      const todayStr = this.getTodayDateStr();
      return [this.getOrCreateDayRecord(todayStr)];
    }

    const allDays = Object.values(this.history).sort((a, b) => a.dateStr.localeCompare(b.dateStr));
    if (range === 'all') {
      return allDays.length > 0 ? allDays : [this.getOrCreateDayRecord(this.getTodayDateStr())];
    }

    const numDays = parseInt(range, 10) || 30;
    const now = new Date();
    const result = [];

    for (let i = numDays - 1; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      const dateStr = `${year}-${month}-${day}`;
      result.push(this.history[dateStr] || {
        dateStr,
        totalQuestions: 0,
        correctAnswers: 0,
        wrongAnswers: 0,
        totalTimeSeconds: 0,
        sessionsCount: 0,
        avgTimePerQuestion: 0,
        firstPassQuestions: 0,
        firstPassCorrect: 0,
        firstPassWrong: 0,
        chaptersStats: {}
      });
    }

    return result;
  }

  /**
   * Get days filtered by custom date range: [startDateStr, endDateStr]
   */
  getDaysByCustomRange(startDateStr, endDateStr) {
    if (!startDateStr || !endDateStr) return this.getDaysByRange('7');
    let start = startDateStr;
    let end = endDateStr;
    if (start > end) {
      [start, end] = [end, start];
    }

    const partsStart = start.split('-').map(Number);
    const partsEnd = end.split('-').map(Number);
    const dStart = new Date(partsStart[0], partsStart[1] - 1, partsStart[2]);
    const dEnd = new Date(partsEnd[0], partsEnd[1] - 1, partsEnd[2]);

    const result = [];
    const oneDayMs = 24 * 60 * 60 * 1000;
    const diffDays = Math.min(365, Math.round((dEnd.getTime() - dStart.getTime()) / oneDayMs));

    for (let i = 0; i <= diffDays; i++) {
      const cur = new Date(dStart.getTime() + i * oneDayMs);
      const y = cur.getFullYear();
      const m = String(cur.getMonth() + 1).padStart(2, '0');
      const d = String(cur.getDate()).padStart(2, '0');
      const dateStr = `${y}-${m}-${d}`;
      result.push(this.history[dateStr] || {
        dateStr,
        totalQuestions: 0,
        correctAnswers: 0,
        wrongAnswers: 0,
        totalTimeSeconds: 0,
        sessionsCount: 0,
        avgTimePerQuestion: 0,
        firstPassQuestions: 0,
        firstPassCorrect: 0,
        firstPassWrong: 0,
        chaptersStats: {}
      });
    }

    return result;
  }

  /**
   * Merge external study history object (e.g. from Google Cloud Firestore)
   */
  mergeHistory(remoteHistory) {
    if (!remoteHistory || typeof remoteHistory !== 'object') return false;

    for (const [dateStr, rDay] of Object.entries(remoteHistory)) {
      if (!rDay || typeof rDay !== 'object') continue;
      const lDay = this.history[dateStr];

      if (!lDay) {
        this.history[dateStr] = { ...rDay };
      } else {
        // Non-destructive combination: retain highest question volume or combine sessions
        const maxQuestions = Math.max(lDay.totalQuestions || 0, rDay.totalQuestions || 0);
        const maxCorrect = Math.max(lDay.correctAnswers || 0, rDay.correctAnswers || 0);
        const maxWrong = Math.max(lDay.wrongAnswers || 0, rDay.wrongAnswers || 0);
        const maxTime = Math.max(lDay.totalTimeSeconds || 0, rDay.totalTimeSeconds || 0);
        const maxSessions = Math.max(lDay.sessionsCount || 0, rDay.sessionsCount || 0);

        lDay.totalQuestions = maxQuestions;
        lDay.correctAnswers = maxCorrect;
        lDay.wrongAnswers = maxWrong;
        lDay.totalTimeSeconds = maxTime;
        lDay.sessionsCount = maxSessions;
        lDay.avgTimePerQuestion = maxQuestions > 0 ? Math.round((maxTime / maxQuestions) * 10) / 10 : 0;
        lDay.lastActivityTimestamp = Math.max(lDay.lastActivityTimestamp || 0, rDay.lastActivityTimestamp || 0);

        lDay.firstPassQuestions = Math.max(lDay.firstPassQuestions || 0, rDay.firstPassQuestions || 0);
        lDay.firstPassCorrect = Math.max(lDay.firstPassCorrect || 0, rDay.firstPassCorrect || 0);
        lDay.firstPassWrong = Math.max(lDay.firstPassWrong || 0, rDay.firstPassWrong || 0);

        if ((typeof lDay.dailyGoal !== 'number' || lDay.dailyGoal <= 0) && typeof rDay.dailyGoal === 'number' && rDay.dailyGoal > 0) {
          lDay.dailyGoal = rDay.dailyGoal;
        }

        // Merge chapter stats
        if (rDay.chaptersStats) {
          if (!lDay.chaptersStats) lDay.chaptersStats = {};
          for (const [chId, rCh] of Object.entries(rDay.chaptersStats)) {
            const lCh = lDay.chaptersStats[chId] || { correct: 0, wrong: 0, timeSeconds: 0 };
            lCh.correct = Math.max(lCh.correct || 0, rCh.correct || 0);
            lCh.wrong = Math.max(lCh.wrong || 0, rCh.wrong || 0);
            lCh.timeSeconds = Math.max(lCh.timeSeconds || 0, rCh.timeSeconds || 0);
            lDay.chaptersStats[chId] = lCh;
          }
        }
      }
    }

    this.saveHistory();
    return true;
  }

  getRawHistory() {
    return this.history;
  }

  getRawFirstPassRecords() {
    return this.firstPassRecords || {};
  }

  mergeFirstPassRecords(remoteRecords) {
    if (!remoteRecords || typeof remoteRecords !== 'object') return false;
    let modified = false;
    for (const [uid, remoteVal] of Object.entries(remoteRecords)) {
      if (typeof this.firstPassRecords[uid] === 'undefined') {
        this.firstPassRecords[uid] = !!remoteVal;
        modified = true;
      } else if (remoteVal === true && this.firstPassRecords[uid] === false) {
        this.firstPassRecords[uid] = true;
        modified = true;
      }
    }
    if (modified) {
      this.saveFirstPassRecords();
    }
    return modified;
  }
}

const studyTracker = new StudyTracker();


// --- src/services/lessonTracker.js ---
// Lesson Timer & Study Time Tracking Service for PédiaDrill
// Tracks focused study time per lesson/chapter with persistent stopwatch, background tracking, and summary analytics.

function getAllLessonSessionStorageKeys() {
  const keys = new Set(['pedia_lesson_sessions_v1', 'mod_psychiatrie_lesson_sessions']);
  if (Array.isArray(MEDICAL_YEARS)) {
    MEDICAL_YEARS.forEach(year => {
      (year.modules || []).forEach(mod => {
        if (mod && mod.id && typeof resolveStorageKey === 'function') {
          keys.add(resolveStorageKey('lesson_sessions', mod.id));
        }
      });
    });
  }
  return Array.from(keys);
}

function inferModuleFromStorageKey(storageKey) {
  if (!storageKey || storageKey === 'pedia_lesson_sessions_v1') return 'pediatrie';
  const match = storageKey.match(/^mod_(.+)_lesson_sessions$/);
  return match ? match[1] : 'pediatrie';
}

function identifySessionModule(sess) {
  if (sess && sess.moduleId) {
    return (sess.moduleId === 'psychiatrie_5') ? 'psychiatrie' : sess.moduleId;
  }
  const chId = sess && sess.chapterId;
  const name = sess && sess.lessonName ? sess.lessonName.trim().toLowerCase() : '';

  // 1. Check psychiatrie chapters
  if (typeof window !== 'undefined' && Array.isArray(window.PSY_CHAPTERS)) {
    if (chId && window.PSY_CHAPTERS.some(c => c.id === chId && c.id !== 'autres')) {
      return 'psychiatrie';
    }
    if (name && window.PSY_CHAPTERS.some(c => c.title && c.title.trim().toLowerCase() === name && c.id !== 'autres')) {
      return 'psychiatrie';
    }
  }

  // 2. Check pediatrie chapters
  if (typeof window !== 'undefined' && Array.isArray(window.PEDIA_CHAPTERS)) {
    if (chId && window.PEDIA_CHAPTERS.some(c => c.id === chId)) {
      return 'pediatrie';
    }
    if (name && window.PEDIA_CHAPTERS.some(c => c.title && c.title.trim().toLowerCase() === name)) {
      return 'pediatrie';
    }
  }

  return 'pediatrie';
}

function getLessonStateKey() {
  return typeof resolveStorageKey === 'function' ? resolveStorageKey('lesson_tracker_state') : 'pedia_lesson_tracker_state_v1';
}

function getLessonSessionsKey() {
  return typeof resolveStorageKey === 'function' ? resolveStorageKey('lesson_sessions') : 'pedia_lesson_sessions_v1';
}

function getLessonClearedKey() {
  return typeof resolveStorageKey === 'function' ? resolveStorageKey('lesson_timer_cleared') : 'pedia_lesson_timer_cleared_at';
}

class LessonTracker {
  constructor() {
    this.activeTimer = this.loadActiveTimer();
    this.sessions = this.loadSessions();
    this.lastTimerClearedAt = (typeof localStorage !== 'undefined') ? Number(localStorage.getItem(getLessonClearedKey()) || 0) : 0;
  }

  reloadForModule() {
    this.activeTimer = this.loadActiveTimer();
    this.sessions = this.loadSessions();
    this.lastTimerClearedAt = (typeof localStorage !== 'undefined') ? Number(localStorage.getItem(getLessonClearedKey()) || 0) : 0;
  }

  loadActiveTimer() {
    try {
      if (typeof localStorage === 'undefined') return null;
      const raw = localStorage.getItem(getLessonStateKey());
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object' && parsed.lessonName) {
        return parsed;
      }
      return null;
    } catch (e) {
      console.warn('Failed to load active lesson timer:', e);
      return null;
    }
  }

  saveActiveTimer() {
    try {
      if (typeof localStorage === 'undefined') return;
      if (this.activeTimer) {
        localStorage.setItem(getLessonStateKey(), JSON.stringify(this.activeTimer));
      } else {
        localStorage.removeItem(getLessonStateKey());
        localStorage.setItem(getLessonClearedKey(), String(this.lastTimerClearedAt || Date.now()));
      }
    } catch (e) {
      console.warn('Failed to save active lesson timer:', e);
    }
  }

  loadSessions() {
    try {
      if (typeof localStorage === 'undefined') return [];
      const raw = localStorage.getItem(getLessonSessionsKey());
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      console.warn('Failed to load lesson sessions:', e);
      return [];
    }
  }

  saveSessions() {
    try {
      if (typeof localStorage === 'undefined') return;
      localStorage.setItem(getLessonSessionsKey(), JSON.stringify(this.sessions));
    } catch (e) {
      console.warn('Failed to save lesson sessions:', e);
    }
  }

  getTodayDateStr() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  getActiveTimer() {
    return this.activeTimer ? { ...this.activeTimer } : null;
  }

  getLastTimerUpdatedAt() {
    return this.activeTimer ? (this.activeTimer.updatedAt || 0) : (this.lastTimerClearedAt || 0);
  }

  /**
   * Start a new lesson stopwatch timer with optional initial offset in seconds
   */
  startTimer(lessonName, chapterId = null, offsetSeconds = 0, moduleId = null) {
    const cleanName = (lessonName || '').trim() || 'Leçon sans titre';
    const now = Date.now();
    const offsetMs = Math.max(0, Math.floor((Number(offsetSeconds) || 0) * 1000));
    const activeModId = moduleId || (typeof getActiveModuleId === 'function' ? getActiveModuleId() : 'pediatrie');

    this.activeTimer = {
      lessonName: cleanName,
      chapterId: chapterId || null,
      moduleId: activeModId,
      isRunning: true,
      isPaused: false,
      startTimestamp: now,
      accumulatedMs: offsetMs,
      initialStartTimestamp: now - offsetMs,
      updatedAt: now
    };

    this.saveActiveTimer();
    return this.activeTimer;
  }

  /**
   * Pause the active timer
   */
  pauseTimer() {
    if (!this.activeTimer || !this.activeTimer.isRunning || this.activeTimer.isPaused) {
      return this.activeTimer;
    }

    const now = Date.now();
    if (this.activeTimer.startTimestamp) {
      this.activeTimer.accumulatedMs += (now - this.activeTimer.startTimestamp);
    }
    this.activeTimer.startTimestamp = null;
    this.activeTimer.isPaused = true;
    this.activeTimer.updatedAt = now;
    this.saveActiveTimer();
    return this.activeTimer;
  }

  /**
   * Resume the active timer
   */
  resumeTimer() {
    if (!this.activeTimer || !this.activeTimer.isRunning || !this.activeTimer.isPaused) {
      return this.activeTimer;
    }

    const now = Date.now();
    this.activeTimer.startTimestamp = now;
    this.activeTimer.isPaused = false;
    this.activeTimer.updatedAt = now;
    this.saveActiveTimer();
    return this.activeTimer;
  }

  /**
   * Merge remote active timer from multi-device Firestore synchronization
   */
  mergeActiveTimer(remoteTimer, remoteUpdatedAt = null) {
    const localUpdatedAt = this.getLastTimerUpdatedAt();
    const rUpdatedAt = (remoteTimer && remoteTimer.updatedAt) || Number(remoteUpdatedAt) || 0;

    // If remote explicitly cleared the timer more recently than local update
    if (!remoteTimer) {
      if (rUpdatedAt > localUpdatedAt && this.activeTimer) {
        this.activeTimer = null;
        this.lastTimerClearedAt = rUpdatedAt;
        this.saveActiveTimer();
        return true;
      }
      return false;
    }

    // Remote has an active timer:
    // If local has no active timer, or remote is strictly newer
    if (!this.activeTimer || rUpdatedAt > localUpdatedAt) {
      this.activeTimer = { ...remoteTimer };
      this.saveActiveTimer();
      return true;
    }

    return false;
  }

  /**
   * Get total elapsed time in milliseconds
   */
  getElapsedTimeMs() {
    if (!this.activeTimer || !this.activeTimer.isRunning) return 0;
    let totalMs = this.activeTimer.accumulatedMs || 0;
    if (!this.activeTimer.isPaused && this.activeTimer.startTimestamp) {
      totalMs += (Date.now() - this.activeTimer.startTimestamp);
    }
    return totalMs;
  }

  /**
   * Get total elapsed time in whole seconds
   */
  getElapsedTimeSeconds() {
    return Math.floor(this.getElapsedTimeMs() / 1000);
  }

  /**
   * Record a completed session directly (e.g. studied offline without starting timer)
   */
  addManualSession(sessionData) {
    if (!sessionData) return null;
    const cleanName = (sessionData.lessonName || '').trim() || 'Leçon sans titre';
    const durationSeconds = Math.max(1, Math.floor(Number(sessionData.durationSeconds) || 0));
    const now = Date.now();
    const dateStr = sessionData.dateStr || this.getTodayDateStr();
    const activeModId = sessionData.moduleId || (typeof getActiveModuleId === 'function' ? getActiveModuleId() : 'pediatrie');

    const session = {
      id: `sess_manual_${now}_${Math.random().toString(36).substring(2, 7)}`,
      lessonName: cleanName,
      chapterId: sessionData.chapterId || null,
      moduleId: activeModId,
      startTime: now - (durationSeconds * 1000),
      endTime: now,
      durationSeconds,
      dateStr,
      isManual: true
    };

    this.sessions.unshift(session);
    this.saveSessions();
    return session;
  }

  /**
   * Stop active timer and record session in persistent history
   */
  stopAndSaveSession() {
    if (!this.activeTimer) return null;

    const durationSeconds = this.getElapsedTimeSeconds();
    if (durationSeconds < 1) {
      // Too short to record as a meaningful session
      this.cancelTimer();
      return null;
    }

    const now = Date.now();
    const activeModId = this.activeTimer.moduleId || (typeof getActiveModuleId === 'function' ? getActiveModuleId() : 'pediatrie');
    const session = {
      id: `sess_${now}_${Math.random().toString(36).substring(2, 7)}`,
      lessonName: this.activeTimer.lessonName,
      chapterId: this.activeTimer.chapterId || null,
      moduleId: activeModId,
      startTime: this.activeTimer.initialStartTimestamp || (now - durationSeconds * 1000),
      endTime: now,
      durationSeconds,
      dateStr: this.getTodayDateStr()
    };

    this.sessions.unshift(session);
    this.saveSessions();

    this.activeTimer = null;
    this.lastTimerClearedAt = now;
    this.saveActiveTimer();

    return session;
  }

  /**
   * Cancel active timer without saving
   */
  cancelTimer() {
    this.activeTimer = null;
    this.lastTimerClearedAt = Date.now();
    this.saveActiveTimer();
  }

  /**
   * Delete an existing session from history across memory and storage keys
   */
  deleteSession(sessionId) {
    if (!sessionId) return false;
    let modified = false;

    const initialLen = this.sessions.length;
    this.sessions = this.sessions.filter(s => s && s.id !== sessionId);
    if (this.sessions.length !== initialLen) {
      this.saveSessions();
      modified = true;
    }

    if (typeof localStorage !== 'undefined') {
      const storageKeys = getAllLessonSessionStorageKeys();
      storageKeys.forEach(k => {
        try {
          const raw = localStorage.getItem(k);
          if (raw) {
            const list = JSON.parse(raw);
            if (Array.isArray(list)) {
              const filtered = list.filter(s => s && s.id !== sessionId);
              if (filtered.length !== list.length) {
                localStorage.setItem(k, JSON.stringify(filtered));
                modified = true;
              }
            }
          }
        } catch (e) {}
      });
    }

    return modified;
  }

  /**
   * Loads all sessions across all medical modules with deterministic attribution
   */
  getAllSessions() {
    try {
      const sessionMap = new Map();

      // 1. In-memory sessions
      (this.sessions || []).forEach(s => {
        if (s && s.id) {
          const modId = identifySessionModule(s);
          sessionMap.set(s.id, { ...s, moduleId: modId });
        }
      });

      // 2. Module storage partitions in localStorage (dynamic across all modules)
      if (typeof localStorage !== 'undefined') {
        const storageKeys = getAllLessonSessionStorageKeys();
        storageKeys.forEach(k => {
          try {
            const raw = localStorage.getItem(k);
            if (raw) {
              const parsed = JSON.parse(raw);
              if (Array.isArray(parsed)) {
                const fallbackMod = inferModuleFromStorageKey(k);
                parsed.forEach(s => {
                  if (s && s.id && !sessionMap.has(s.id)) {
                    const modId = (s.moduleId ? identifySessionModule(s) : null) || identifySessionModule(s) || fallbackMod;
                    sessionMap.set(s.id, { ...s, moduleId: modId });
                  }
                });
              }
            }
          } catch (e) {}
        });
      }

      const all = Array.from(sessionMap.values());
      all.sort((a, b) => (b.endTime || 0) - (a.endTime || 0));
      return all;
    } catch (e) {
      console.warn('Failed to load all sessions across modules:', e);
      return this.sessions || [];
    }
  }

  /**
   * Get recorded sessions, optionally filtered by module ('all' | moduleId)
   */
  getSessions(filterModuleId = 'all') {
    const all = this.getAllSessions();
    if (!filterModuleId || filterModuleId === 'all') {
      return all;
    }
    return all.filter(s => (s.moduleId || identifySessionModule(s)) === filterModuleId);
  }

  /**
   * Aggregates study metrics per lesson, optionally filtered by module
   * Returns array sorted by total duration descending
   */
  getLessonSummaries(filterModuleId = 'all') {
    const map = new Map();
    const sessions = this.getSessions(filterModuleId);

    sessions.forEach(sess => {
      if (!sess || !sess.lessonName) return;
      const key = sess.lessonName.trim().toLowerCase();

      if (!map.has(key)) {
        const modId = sess.moduleId || identifySessionModule(sess);
        const modMeta = typeof findModuleById === 'function' ? findModuleById(modId) : null;
        const moduleTitle = modId === 'psychiatrie' ? 'Psychiatrie' : (modId === 'pediatrie' ? 'Pédiatrie' : (modMeta?.title || modId));
        map.set(key, {
          lessonName: sess.lessonName.trim(),
          chapterId: sess.chapterId || null,
          moduleId: modId,
          moduleTitle,
          totalDurationSeconds: 0,
          sessionsCount: 0,
          lastSessionTimestamp: 0,
          lastSessionDateStr: ''
        });
      }

      const item = map.get(key);
      item.totalDurationSeconds += (sess.durationSeconds || 0);
      item.sessionsCount += 1;
      const sessEnd = sess.endTime || 0;
      if (sessEnd > item.lastSessionTimestamp) {
        item.lastSessionTimestamp = sessEnd;
        item.lastSessionDateStr = sess.dateStr || '';
      }
    });

    const summaries = Array.from(map.values());
    summaries.sort((a, b) => b.totalDurationSeconds - a.totalDurationSeconds || b.lastSessionTimestamp - a.lastSessionTimestamp);
    return summaries;
  }

  /**
   * Merge remote sessions from Firestore multi-device synchronization
   */
  mergeSessions(remoteSessions) {
    if (!Array.isArray(remoteSessions) || remoteSessions.length === 0) return false;

    const allExisting = this.getAllSessions();
    const existingIds = new Set(allExisting.map(s => s && s.id).filter(Boolean));
    const toAdd = [];

    remoteSessions.forEach(remoteSess => {
      if (!remoteSess || !remoteSess.lessonName || !remoteSess.durationSeconds) return;

      if (remoteSess.id && existingIds.has(remoteSess.id)) {
        return; // Already present
      }

      // Check for fuzzy duplicate (same lesson, same start time within 5s window)
      const isDuplicate = allExisting.some(s => 
        s && s.lessonName === remoteSess.lessonName &&
        Math.abs((s.startTime || 0) - (remoteSess.startTime || 0)) < 5000
      );

      if (!isDuplicate) {
        const enriched = { ...remoteSess, moduleId: identifySessionModule(remoteSess) };
        toAdd.push(enriched);
        if (remoteSess.id) existingIds.add(remoteSess.id);
      }
    });

    if (toAdd.length > 0) {
      if (typeof localStorage !== 'undefined') {
        const groupedByMod = new Map();
        toAdd.forEach(s => {
          const modId = s.moduleId || 'pediatrie';
          if (!groupedByMod.has(modId)) groupedByMod.set(modId, []);
          groupedByMod.get(modId).push(s);
        });

        for (const [modId, items] of groupedByMod.entries()) {
          const storageKey = typeof resolveStorageKey === 'function'
            ? resolveStorageKey('lesson_sessions', modId)
            : `mod_${modId}_lesson_sessions`;
          try {
            const raw = localStorage.getItem(storageKey);
            const list = (raw && Array.isArray(JSON.parse(raw))) ? JSON.parse(raw) : [];
            const combined = [...list, ...items].sort((a, b) => (b.endTime || 0) - (a.endTime || 0));
            localStorage.setItem(storageKey, JSON.stringify(combined));
          } catch (e) {}
        }
      }

      this.sessions = this.loadSessions();
      return true;
    }
    return false;
  }

  getRawSessions() {
    return this.getAllSessions();
  }
}

const lessonTracker = new LessonTracker();


// --- src/services/firebaseSyncService.js ---
// Firebase Authentication (Google Sign-In) & Firestore Real-time Sync Service for PédiaDrill
// Provides seamless multi-device progress sync across PC, Smartphone, and Tablet.
// Supports multi-modules, global profile sync (exam dates, clinical mode, Gemini API key, timers),
// and chunked anti-quota reasoning notes.

const FIREBASE_CONFIG_STORAGE_KEY = 'pedia_firebase_config';

// Official production Firebase configuration for qcm-pediatr
const DEFAULT_FIREBASE_CONFIG = {
  apiKey: "AIzaSyAyTJf9A0mMtcnPM1cGfVzFoLZu2rA0qpA",
  authDomain: "qcm-pediatr.firebaseapp.com",
  projectId: "qcm-pediatr",
  storageBucket: "qcm-pediatr.firebasestorage.app",
  messagingSenderId: "1028938391462",
  appId: "1:1028938391462:web:c37c4f146fe3e72b633967"
};


function getLocalDateStr() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function toSlimNote(note) {
  if (typeof slimNote === 'function') return slimNote(note);
  if (!note || typeof note !== 'object') return note;
  return {
    id: note.id || `note_${note.timestamp || Date.now()}_${Math.random().toString(36).substr(2, 6)}`,
    questionUid: note.questionUid || '',
    userAnswer: note.userAnswer || '',
    userAnswerLetters: Array.isArray(note.userAnswerLetters)
      ? note.userAnswerLetters
      : (note.userAnswer ? [note.userAnswer] : []),
    correctAnswer: note.correctAnswer || '',
    score: (note.score !== undefined && note.score !== null) ? Number(note.score) : null,
    isCroq: !!note.isCroq,
    reasoningNote: note.reasoningNote || '',
    modelUsed: note.modelUsed || '',
    timestamp: note.timestamp || Date.now()
  };
}

/**
 * Intelligent module state merger: unites local and remote progress non-destructively.
 * - Takes highest current mastery hits
 * - Takes highest penalty target and mistakes
 * - Logical OR for question done state
 * - Full union of all unique AI reasoning notes (no notes deleted) in lean format
 * - Non-destructive merge of study history and first-pass records
 */
function mergeStates(local, remote) {
  if (!remote || typeof remote !== 'object') return local;
  if (!local || typeof local !== 'object') return remote;

  const merged = {
    version: 2,
    exportedAt: new Date().toISOString(),
    stats: {},
    queue: Array.isArray(local.queue) && local.queue.length > 0 ? local.queue : (remote.queue || []),
    cursor: local.cursor || remote.cursor || 0,
    selectedChapterIds: (() => {
      const localTs = Number(local.selectedChaptersUpdatedAt || 0);
      const remoteTs = Number(remote.selectedChaptersUpdatedAt || 0);
      if (remoteTs > localTs) {
        return Array.isArray(remote.selectedChapterIds) ? remote.selectedChapterIds : [];
      } else if (localTs > remoteTs) {
        return Array.isArray(local.selectedChapterIds) ? local.selectedChapterIds : [];
      }
      return (Array.isArray(remote.selectedChapterIds) && remote.selectedChapterIds.length > 0)
        ? remote.selectedChapterIds
        : (Array.isArray(local.selectedChapterIds) ? local.selectedChapterIds : []);
    })(),
    selectedChaptersUpdatedAt: Math.max(Number(local.selectedChaptersUpdatedAt || 0), Number(remote.selectedChaptersUpdatedAt || 0)),
    totalMistakesCount: Math.max(local.totalMistakesCount || 0, remote.totalMistakesCount || 0),
    snoozedQuestions: {
      ...((remote && remote.snoozedQuestions) || {}),
      ...((local && local.snoozedQuestions) || {})
    },
    reasoningNotes: []
  };

  // Merge question stats
  const allUids = new Set([
    ...Object.keys(local.stats || {}),
    ...Object.keys(remote.stats || {})
  ]);

  for (const uid of allUids) {
    const l = (local.stats && local.stats[uid]) || null;
    const r = (remote.stats && remote.stats[uid]) || null;

    if (l && r) {
      merged.stats[uid] = {
        current: Math.max(l.current || 0, r.current || 0),
        target: Math.min(10, Math.max(l.target || 3, r.target || 3)),
        mistakes: Math.max(l.mistakes || 0, r.mistakes || 0),
        done: !!(l.done || r.done)
      };
      if (merged.stats[uid].current >= merged.stats[uid].target) {
        merged.stats[uid].done = true;
      }
    } else if (l) {
      merged.stats[uid] = { ...l, target: Math.min(10, l.target || 3) };
    } else if (r) {
      merged.stats[uid] = { ...r, target: Math.min(10, r.target || 3) };
    }
  }

  // Merge reasoning notes without loss in lean format
  const notesMap = new Map();
  const localNotes = Array.isArray(local.reasoningNotes) ? local.reasoningNotes : [];
  const remoteNotes = Array.isArray(remote.reasoningNotes) ? remote.reasoningNotes : [];

  for (const rawNote of [...remoteNotes, ...localNotes]) {
    if (!rawNote) continue;
    const note = toSlimNote(rawNote);
    const key = note.id || `${note.questionUid}_${note.timestamp}`;
    notesMap.set(key, note);
  }

  merged.reasoningNotes = Array.from(notesMap.values()).sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));

  // Merge today's QCM count non-destructively
  const todayStr = getLocalDateStr();
  const effectiveDate = (local.todayTracker?.dateStr === remote.todayTracker?.dateStr && local.todayTracker?.dateStr)
    ? local.todayTracker.dateStr
    : todayStr;
  const localToday = (local.todayTracker && local.todayTracker.dateStr === effectiveDate) ? (local.todayTracker.count || 0) : 0;
  const remoteToday = (remote.todayTracker && remote.todayTracker.dateStr === effectiveDate) ? (remote.todayTracker.count || 0) : 0;
  merged.todayTracker = {
    dateStr: effectiveDate,
    count: Math.max(localToday, remoteToday)
  };

  // Merge study history across devices non-destructively
  if (remote.studyHistory && typeof remote.studyHistory === 'object') {
    if (typeof studyTracker !== 'undefined' && studyTracker && typeof studyTracker.mergeHistory === 'function') {
      studyTracker.mergeHistory(remote.studyHistory);
    }
  }

  // Merge first pass discovery records across devices
  if (remote.firstPassRecords && typeof remote.firstPassRecords === 'object') {
    if (typeof studyTracker !== 'undefined' && studyTracker && typeof studyTracker.mergeFirstPassRecords === 'function') {
      studyTracker.mergeFirstPassRecords(remote.firstPassRecords);
    }
  }

  return merged;
}

/**
 * Sanitize any object for Firestore: converts undefined to null or omits them
 */
function sanitizeForFirestore(obj) {
  if (obj === undefined) return null;
  return JSON.parse(JSON.stringify(obj, (key, value) => {
    return value === undefined ? null : value;
  }));
}

class FirebaseSyncService {
  constructor(queueEngine, onStateChange = null, onDataMerged = null, onRemoteModuleSwitch = null) {
    this.queueEngine = queueEngine;
    this.onStateChange = onStateChange; // (status, detail, user, lastSyncText) => void
    this.onDataMerged = onDataMerged;   // (mergedState) => void - Re-renders UI
    this.onRemoteModuleSwitch = onRemoteModuleSwitch; // (newModuleId) => void - Called when another device switched module
    this.user = null;
    this.isInitialized = false;

    // Separate Firestore listeners
    this.profileUnsubscribe = null;
    this.moduleUnsubscribe = null;
    this.activeListeningModuleId = null;

    // Protection flags
    this.autoPushTimer = null;
    this.isPushing = false;
    this.isApplyingRemoteSnapshot = false; // Anti ping-pong loop guard
    this.lastLocalModuleSwitchTimestamp = Date.now();
    this._syncLoginPromise = null;

    this.lastSyncedAt = localStorage.getItem('pedia_firebase_last_synced') || null;
    this.status = 'idle'; // 'idle' | 'syncing' | 'synced' | 'error' | 'offline'
  }

  getSavedConfig() {
    try {
      const saved = localStorage.getItem(FIREBASE_CONFIG_STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.warn('Error reading saved Firebase config:', e);
    }
    return DEFAULT_FIREBASE_CONFIG;
  }

  saveConfig(config) {
    try {
      localStorage.setItem(FIREBASE_CONFIG_STORAGE_KEY, JSON.stringify(config));
      this.init(true);
      return true;
    } catch (e) {
      console.error('Error saving Firebase config:', e);
      return false;
    }
  }

  hasConfig() {
    const config = this.getSavedConfig();
    return !!(config && config.apiKey && config.projectId);
  }

  init(forceReinit = false) {
    if (typeof window === 'undefined' || !window.firebase) {
      console.warn('Firebase SDK not loaded in window.');
      return false;
    }

    const config = this.getSavedConfig();
    if (!config || !config.apiKey || !config.projectId) {
      this.isInitialized = false;
      this.updateStatus('idle', 'Compte Google prêt à être configuré');
      return false;
    }

    try {
      if (window.firebase.apps.length > 0) {
        if (forceReinit) {
          window.firebase.app().delete().then(() => {
            window.firebase.initializeApp(config);
            this.configureFirestoreSettings();
            this.setupAuthListener();
          });
          return true;
        }
      } else {
        window.firebase.initializeApp(config);
      }

      this.configureFirestoreSettings();
      this.isInitialized = true;
      this.setupAuthListener();
      return true;
    } catch (err) {
      console.error('Firebase initialization error:', err);
      this.updateStatus('error', `Erreur initialisation Firebase: ${err.message}`);
      return false;
    }
  }

  configureFirestoreSettings() {
    try {
      if (window.firebase && window.firebase.firestore) {
        const db = window.firebase.firestore();
        db.settings({ ignoreUndefinedProperties: true });
      }
    } catch (e) {
      // Settings can only be applied before any firestore operation, ignore if already set
    }
  }

  updateStatus(status, detail = '') {
    this.status = status;
    if (typeof this.onStateChange === 'function') {
      this.onStateChange(this.status, detail, this.user, this.getLastSyncedText());
    }
  }

  getLastSyncedText() {
    if (!this.lastSyncedAt) return 'Jamais synchronisé avec Firestore';
    try {
      const date = new Date(Number(this.lastSyncedAt));
      const hours = date.getHours().toString().padStart(2, '0');
      const mins = date.getMinutes().toString().padStart(2, '0');
      return `Synchronisé aujourd'hui à ${hours}:${mins}`;
    } catch {
      return 'Synchronisé';
    }
  }

  setupAuthListener() {
    if (!window.firebase || !window.firebase.auth) return;

    window.firebase.auth().onAuthStateChanged(async (user) => {
      this.user = user;
      if (user) {
        console.log('Firebase User logged in:', user.displayName || user.email);
        this.updateStatus('syncing', `Connecté : ${user.displayName || user.email}`);
        
        // Initial sync on sign-in: check migration, pull remote profile & module, and setup listeners
        await this.syncOnLogin();
      } else {
        console.log('Firebase User logged out.');
        this.unsubscribeAllListeners();
        this.updateStatus('idle', 'Non connecté');
      }
    });
  }

  unsubscribeAllListeners() {
    if (this.profileUnsubscribe) {
      this.profileUnsubscribe();
      this.profileUnsubscribe = null;
    }
    if (this.moduleUnsubscribe) {
      this.moduleUnsubscribe();
      this.moduleUnsubscribe = null;
    }
    this.activeListeningModuleId = null;
  }

  /**
   * Launch official Google Sign-In: uses native Google dialog on Android/Capacitor,
   * with seamless fallback to popup/redirect on Web/Desktop.
   */
  async signInWithGoogle() {
    if (!this.isInitialized) {
      const ok = this.init();
      if (!ok) {
        return {
          success: false,
          error: 'Veuillez renseigner votre configuration Firebase dans les Paramètres pour activer la connexion Google.'
        };
      }
    }

    // 1. Détection de l'environnement natif Capacitor (Android / iOS)
    const isNative = typeof window.Capacitor !== 'undefined' && 
                     typeof window.Capacitor.isNativePlatform === 'function' && 
                     window.Capacitor.isNativePlatform();
    const nativeAuth = window.Capacitor?.Plugins?.FirebaseAuthentication;

    if (isNative && nativeAuth && typeof nativeAuth.signInWithGoogle === 'function') {
      try {
        this.updateStatus('syncing', 'Ouverture du compte Google natif...');
        const nativeResult = await nativeAuth.signInWithGoogle();

        if (nativeResult?.credential?.idToken && window.firebase?.auth) {
          const credential = window.firebase.auth.GoogleAuthProvider.credential(nativeResult.credential.idToken);
          const webUserCred = await window.firebase.auth().signInWithCredential(credential);
          this.user = webUserCred.user;
        } else if (nativeResult?.user) {
          this.user = nativeResult.user;
        }

        await this.syncOnLogin();
        this.updateStatus('synced', `Connecté avec ${this.user.displayName || this.user.email}`);
        return { success: true, user: this.user };
      } catch (nativeErr) {
        console.error('Native Google Sign-In failed:', nativeErr);
        if (nativeErr.code === '12501' || nativeErr.message?.includes('cancel') || nativeErr.message?.includes('12501')) {
          this.updateStatus('idle', 'Connexion annulée.');
          return { success: false, error: 'Connexion annulée par l\'utilisateur.' };
        }
        const friendlyMsg = this.getFriendlyAuthError(nativeErr);
        this.updateStatus('error', friendlyMsg);
        return { success: false, error: friendlyMsg };
      }
    }

    // 2. Flux Web / PC Desktop (Popup avec secours redirect)
    try {
      this.updateStatus('syncing', 'Ouverture de la fenêtre Google...');
      const provider = new window.firebase.auth.GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });

      try {
        const result = await window.firebase.auth().signInWithPopup(provider);
        this.user = result.user;
        await this.syncOnLogin();
        this.updateStatus('synced', `Connecté avec ${this.user.displayName || this.user.email}`);
        return { success: true, user: this.user };
      } catch (popupErr) {
        if (popupErr.code === 'auth/popup-blocked' || popupErr.code === 'auth/popup-closed-by-user') {
          console.warn('Popup blocked, attempting signInWithRedirect...');
          await window.firebase.auth().signInWithRedirect(provider);
          return { success: true, redirecting: true };
        }
        throw popupErr;
      }
    } catch (err) {
      console.error('Google Sign-In error:', err);
      const friendlyMsg = this.getFriendlyAuthError(err);
      this.updateStatus('error', friendlyMsg);
      return { success: false, error: friendlyMsg };
    }
  }

  async signOut() {
    const isNative = typeof window.Capacitor !== 'undefined' && 
                     typeof window.Capacitor.isNativePlatform === 'function' && 
                     window.Capacitor.isNativePlatform();
    const nativeAuth = window.Capacitor?.Plugins?.FirebaseAuthentication;
    if (isNative && nativeAuth && typeof nativeAuth.signOut === 'function') {
      try { await nativeAuth.signOut(); } catch(e) { console.warn('Native signOut error:', e); }
    }

    if (!window.firebase || !window.firebase.auth) return;
    try {
      this.unsubscribeAllListeners();
      await window.firebase.auth().signOut();
      this.user = null;
      this.updateStatus('idle', 'Déconnecté du compte Google');
      return { success: true };
    } catch (err) {
      console.error('Sign out error:', err);
      return { success: false, error: err.message };
    }
  }

  /**
   * Fetch reasoning notes from chunked Firestore subcollection (or fallback to legacy pedia doc chunks)
   */
  async fetchRemoteNotes(moduleDocRef, remoteData) {
    const notes = [];
    if (remoteData && typeof remoteData.notesChunksCount === 'number' && remoteData.notesChunksCount > 0) {
      try {
        const chunkPromises = [];
        for (let i = 0; i < remoteData.notesChunksCount; i++) {
          chunkPromises.push(moduleDocRef.collection('notes_chunks').doc(`chunk_${i}`).get());
        }
        const chunkSnaps = await Promise.all(chunkPromises);
        for (const snap of chunkSnaps) {
          if (snap.exists) {
            const data = snap.data();
            if (Array.isArray(data?.notes)) {
              notes.push(...data.notes);
            }
          }
        }
      } catch (e) {
        console.warn('Error fetching note chunks from Firestore subcollection:', e);
      }
    }

    // Fallback: Check reasoningNotes embedded in remoteData if chunks failed
    if (notes.length === 0 && Array.isArray(remoteData?.reasoningNotes) && remoteData.reasoningNotes.length > 0) {
      notes.push(...remoteData.reasoningNotes);
    }

    return notes.map(n => toSlimNote(n));
  }

  /**
   * Migrate legacy data from `users/{uid}/pedia/progress` to `profile/state` + `modules/pediatrie`
   */
  async checkAndMigrateLegacyData(db) {
    if (!this.user) return false;
    try {
      const userDocRef = db.collection('users').doc(this.user.uid);
      const newProfileDoc = await userDocRef.collection('profile').doc('state').get();
      const newPediaDoc = await userDocRef.collection('modules').doc('pediatrie').get();

      // If new profile or module already exists, migration is not needed
      if (newProfileDoc.exists || newPediaDoc.exists) {
        return false;
      }

      // Check if legacy data exists
      const legacyPediaRef = userDocRef.collection('pedia');
      const legacyProgressSnap = await legacyPediaRef.doc('progress').get();

      if (!legacyProgressSnap.exists) {
        return false;
      }

      console.log('🔄 Migrating legacy PediaDrill data to modern multi-module architecture...');
      this.updateStatus('syncing', 'Migration automatique des données vers le format multi-modules...');

      const legacyData = legacyProgressSnap.data() || {};

      // 1. Fetch legacy notes chunks
      const legacyNotes = [];
      const legacyChunksCount = Number(legacyData.notesChunksCount || 0);
      if (legacyChunksCount > 0) {
        for (let i = 0; i < legacyChunksCount; i++) {
          try {
            const snap = await legacyPediaRef.doc(`notes_${i}`).get();
            if (snap.exists && Array.isArray(snap.data()?.notes)) {
              legacyNotes.push(...snap.data().notes);
            }
          } catch (e) {}
        }
      }
      if (legacyNotes.length === 0 && Array.isArray(legacyData.reasoningNotes)) {
        legacyNotes.push(...legacyData.reasoningNotes);
      }

      // 2. Prepare modern profile document
      const currentExamDates = typeof getAllExamDates === 'function' ? getAllExamDates() : {};
      const currentClinicalMode = localStorage.getItem('pedia_clinical_case_mode') || 'sequential';
      const currentGeminiKey = localStorage.getItem('pedia_gemini_key') || '';
      const currentTranslateEnabled = typeof isHighlightTranslateEnabled === 'function' ? isHighlightTranslateEnabled() : true;
      const currentTranslateLang = typeof getHighlightTranslateLang === 'function' ? getHighlightTranslateLang() : 'ar';

      const profileData = sanitizeForFirestore({
        activeModuleId: 'pediatrie',
        activeModuleUpdatedAt: Date.now(),
        examDates: currentExamDates,
        examDatesUpdatedAt: Date.now(),
        settings: {
          clinicalCaseMode: currentClinicalMode,
          geminiApiKey: currentGeminiKey,
          highlightTranslateEnabled: currentTranslateEnabled,
          highlightTranslateLang: currentTranslateLang
        },
        settingsUpdatedAt: Date.now(),
        activeLessonTimer: legacyData.activeLessonTimer || null,
        activeLessonTimerUpdatedAt: legacyData.activeLessonTimerUpdatedAt || Date.now(),
        lessonSessions: legacyData.lessonSessions || [],
        userEmail: this.user.email || '',
        userDisplayName: this.user.displayName || '',
        updatedAt: window.firebase.firestore.FieldValue.serverTimestamp()
      });

      // 3. Prepare modern module document for pediatrie
      const moduleData = sanitizeForFirestore({
        moduleId: 'pediatrie',
        version: 2,
        exportedAt: legacyData.exportedAt || new Date().toISOString(),
        stats: legacyData.stats || {},
        queue: legacyData.queue || [],
        cursor: legacyData.cursor || 0,
        selectedChapterIds: legacyData.selectedChapterIds || [],
        selectedChaptersUpdatedAt: legacyData.selectedChaptersUpdatedAt || Date.now(),
        totalMistakesCount: legacyData.totalMistakesCount || 0,
        snoozedQuestions: legacyData.snoozedQuestions || {},
        todayTracker: legacyData.todayTracker || null,
        studyHistory: legacyData.studyHistory || {},
        firstPassRecords: {},
        notesCount: legacyNotes.length,
        notesChunksCount: Math.ceil(legacyNotes.length / 50),
        reasoningNotes: [],
        updatedAt: window.firebase.firestore.FieldValue.serverTimestamp()
      });

      // Batch write migration
      const batch = db.batch();
      batch.set(userDocRef.collection('profile').doc('state'), profileData);
      
      const newPediaRef = userDocRef.collection('modules').doc('pediatrie');
      batch.set(newPediaRef, moduleData);

      // Write chunk notes to subcollection
      const CHUNK_SIZE = 50;
      for (let i = 0; i < legacyNotes.length; i += CHUNK_SIZE) {
        const chunkIndex = Math.floor(i / CHUNK_SIZE);
        const chunkNotes = legacyNotes.slice(i, i + CHUNK_SIZE).map(n => toSlimNote(n));
        const chunkRef = newPediaRef.collection('notes_chunks').doc(`chunk_${chunkIndex}`);
        batch.set(chunkRef, {
          chunkIndex,
          totalChunks: Math.ceil(legacyNotes.length / CHUNK_SIZE),
          notes: chunkNotes,
          updatedAt: window.firebase.firestore.FieldValue.serverTimestamp()
        });
      }

      await batch.commit();
      console.log('✅ Migration to multi-module Firestore completed successfully!');
      return true;
    } catch (e) {
      console.error('Migration error:', e);
      return false;
    }
  }

  /**
   * Set up real-time listener on the user's global profile state
   */
  setupProfileListener() {
    if (!this.user || !window.firebase || !window.firebase.firestore) return;

    if (this.profileUnsubscribe) {
      this.profileUnsubscribe();
      this.profileUnsubscribe = null;
    }

    try {
      const db = window.firebase.firestore();
      const profileDocRef = db.collection('users').doc(this.user.uid).collection('profile').doc('state');

      this.profileUnsubscribe = profileDocRef.onSnapshot((doc) => {
        if (!doc.exists || this.isPushing) return;
        const remoteProfile = doc.data();
        if (!remoteProfile) return;

        this.handleRemoteProfileUpdate(remoteProfile);
      }, (err) => {
        console.warn('Profile snapshot error:', err);
      });
    } catch (e) {
      console.warn('Could not setup profile listener:', e);
    }
  }

  /**
   * Set up real-time listener on the current active module progress
   */
  setupModuleListener(moduleId = getActiveModuleId()) {
    if (!this.user || !window.firebase || !window.firebase.firestore) return;

    if (this.moduleUnsubscribe) {
      this.moduleUnsubscribe();
      this.moduleUnsubscribe = null;
    }

    this.activeListeningModuleId = moduleId;

    try {
      const db = window.firebase.firestore();
      const moduleDocRef = db.collection('users').doc(this.user.uid).collection('modules').doc(moduleId);

      this.moduleUnsubscribe = moduleDocRef.onSnapshot(async (doc) => {
        if (!doc.exists || this.isPushing) return;
        const remoteData = doc.data();
        if (!remoteData) return;

        await this.handleRemoteModuleUpdate(moduleId, moduleDocRef, remoteData);
      }, (err) => {
        console.warn(`Module snapshot error for ${moduleId}:`, err);
        const friendly = this.getFriendlyFirestoreError(err);
        this.updateStatus('error', friendly);
      });
    } catch (e) {
      console.warn(`Could not setup module listener for ${moduleId}:`, e);
    }
  }

  /**
   * Handle incoming remote profile updates (settings, exam dates, stopwatch, active module)
   */
  handleRemoteProfileUpdate(remoteProfile) {
    if (!remoteProfile || this.isApplyingRemoteSnapshot) return;
    this.isApplyingRemoteSnapshot = true;

    try {
      let uiNeedsRefresh = false;

      // 1. Sync Exam Dates (respecting timestamp & propagating deletions)
      if (remoteProfile.examDates && typeof remoteProfile.examDates === 'object') {
        if (typeof setAllExamDates === 'function') {
          const remoteExamTs = Number(remoteProfile.examDatesUpdatedAt || 0);
          const localExamTs = typeof getExamDatesUpdatedAt === 'function' ? getExamDatesUpdatedAt() : 0;
          if (remoteExamTs >= localExamTs) {
            const changed = setAllExamDates(remoteProfile.examDates, remoteExamTs, true);
            if (changed) uiNeedsRefresh = true;
          }
        }
      }

      // 2. Sync Settings (Clinical Mode, Gemini API Key) respecting settingsUpdatedAt
      if (remoteProfile.settings && typeof remoteProfile.settings === 'object') {
        const remoteSettingsTs = Number(remoteProfile.settingsUpdatedAt || 0);
        const localSettingsTs = Number(localStorage.getItem('pedia_settings_updated_at') || 0);
        const canApplySettings = remoteSettingsTs === 0 || remoteSettingsTs >= localSettingsTs;

        if (canApplySettings) {
          const {
            clinicalCaseMode,
            geminiApiKey,
            highlightTranslateEnabled,
            highlightTranslateLang
          } = remoteProfile.settings;
          if (clinicalCaseMode) {
            const localMode = localStorage.getItem('pedia_clinical_case_mode');
            if (localMode !== clinicalCaseMode) {
              localStorage.setItem('pedia_clinical_case_mode', clinicalCaseMode);
              uiNeedsRefresh = true;
            }
          }
          if (typeof highlightTranslateEnabled === 'boolean' && typeof setHighlightTranslateEnabled === 'function') {
            if (isHighlightTranslateEnabled() !== highlightTranslateEnabled) {
              setHighlightTranslateEnabled(highlightTranslateEnabled);
              uiNeedsRefresh = true;
            }
          }
          if (typeof highlightTranslateLang === 'string' && highlightTranslateLang.trim() && typeof setHighlightTranslateLang === 'function') {
            if (getHighlightTranslateLang() !== highlightTranslateLang.trim().toLowerCase()) {
              setHighlightTranslateLang(highlightTranslateLang);
              uiNeedsRefresh = true;
            }
          }
          if (typeof geminiApiKey === 'string') {
            const trimmedRemoteKey = geminiApiKey.trim();
            const localKey = (localStorage.getItem('pedia_gemini_key') || '').trim();
            if (trimmedRemoteKey && localKey !== trimmedRemoteKey) {
              localStorage.setItem('pedia_gemini_key', trimmedRemoteKey);
              if (typeof window !== 'undefined' && window.geminiService) {
                window.geminiService.setApiKey(trimmedRemoteKey);
              }
              uiNeedsRefresh = true;
            } else if (!trimmedRemoteKey && remoteSettingsTs > localSettingsTs && localKey) {
              localStorage.removeItem('pedia_gemini_key');
              if (typeof window !== 'undefined' && window.geminiService) {
                window.geminiService.setApiKey('');
              }
              uiNeedsRefresh = true;
            }
          }
          if (remoteSettingsTs > 0) {
            localStorage.setItem('pedia_settings_updated_at', String(remoteSettingsTs));
          }
        }
      }

      // 3. Sync Active Stopwatch Timer
      if (typeof lessonTracker !== 'undefined' && lessonTracker && typeof lessonTracker.mergeActiveTimer === 'function') {
        const remoteTimer = remoteProfile.activeLessonTimer || null;
        const remoteTimerUpdatedAt = remoteProfile.activeLessonTimerUpdatedAt || (remoteTimer ? remoteTimer.updatedAt : null);
        lessonTracker.mergeActiveTimer(remoteTimer, remoteTimerUpdatedAt);
        uiNeedsRefresh = true;
      }

      // 4. Sync Lesson Sessions
      if (Array.isArray(remoteProfile.lessonSessions) && remoteProfile.lessonSessions.length > 0) {
        if (typeof lessonTracker !== 'undefined' && lessonTracker && typeof lessonTracker.mergeSessions === 'function') {
          const added = lessonTracker.mergeSessions(remoteProfile.lessonSessions);
          if (added) uiNeedsRefresh = true;
        }
      }

      // 5. Active Module Cross-Device Sync
      if (remoteProfile.activeModuleId && remoteProfile.activeModuleId !== getActiveModuleId()) {
        const remoteTs = Number(remoteProfile.activeModuleUpdatedAt || 0);
        if (remoteTs > this.lastLocalModuleSwitchTimestamp) {
          console.log(`📡 Remote module switch requested: ${remoteProfile.activeModuleId}`);
          if (typeof this.onRemoteModuleSwitch === 'function') {
            this.onRemoteModuleSwitch(remoteProfile.activeModuleId);
          }
        }
      }

      if (uiNeedsRefresh && typeof this.onDataMerged === 'function') {
        this.onDataMerged(null);
      }
    } finally {
      this.isApplyingRemoteSnapshot = false;
    }
  }

  /**
   * Handle incoming remote module updates (SRS stats, queue, cursor, studyHistory, notes)
   */
  async handleRemoteModuleUpdate(moduleId, moduleDocRef, remoteData) {
    if (!remoteData || this.isApplyingRemoteSnapshot) return;
    if (moduleId !== getActiveModuleId()) return;

    this.isApplyingRemoteSnapshot = true;
    try {
      console.log(`📡 Real-time update received for module ${moduleId}`);

      // Fetch chunked reasoning notes
      const remoteNotes = await this.fetchRemoteNotes(moduleDocRef, remoteData);
      remoteData.reasoningNotes = remoteNotes;

      const localState = this.queueEngine.getStateObject();
      const merged = mergeStates(localState, remoteData);
      this.queueEngine.applyMergedState(merged);

      this.lastSyncedAt = Date.now().toString();
      localStorage.setItem('pedia_firebase_last_synced', this.lastSyncedAt);

      if (typeof this.onDataMerged === 'function') {
        this.onDataMerged(merged);
      }

      const notesCount = (merged.reasoningNotes || []).length;
      this.updateStatus('synced', `En direct (${moduleId}) : ${notesCount} note${notesCount > 1 ? 's' : ''} synchronisée${notesCount > 1 ? 's' : ''}`);
    } finally {
      this.isApplyingRemoteSnapshot = false;
    }
  }

  /**
   * Switch the active Firestore listener when student changes module
   */
  switchListeningModule(newModuleId) {
    this.lastLocalModuleSwitchTimestamp = Date.now();
    if (!this.user || !this.isInitialized) return;
    if (this.activeListeningModuleId === newModuleId) return;

    this.setupModuleListener(newModuleId);
    // Push new active module to profile in background
    this.pushProfileToFirestore();
  }

  /**
   * Full synchronisation on login: migrates if needed, pulls profile, pulls active module, sets listeners, pushes back
   */
  async syncOnLogin() {
    if (!this.user || !window.firebase || !window.firebase.firestore) return;
    if (this._syncLoginPromise) return this._syncLoginPromise;

    this._syncLoginPromise = (async () => {
      try {
        const db = window.firebase.firestore();
        
        // 1. Run transparent migration if legacy format detected
        await this.checkAndMigrateLegacyData(db);

        // 2. Setup listeners
        const currentModId = getActiveModuleId();
        this.setupProfileListener();
        this.setupModuleListener(currentModId);

        // 3. Pull and merge initial remote state
        await this.pullFromFirestore();

        // 4. Push combined state back
        await this.pushToFirestore();

        this.lastSyncedAt = Date.now().toString();
        localStorage.setItem('pedia_firebase_last_synced', this.lastSyncedAt);
        this.updateStatus('synced', `Profil & progression synchronisés avec votre compte Google !`);
      } catch (err) {
        console.error('Sync on login error:', err);
        const friendly = this.getFriendlyFirestoreError(err);
        this.updateStatus('error', friendly);
      } finally {
        this._syncLoginPromise = null;
      }
    })();

    return this._syncLoginPromise;
  }

  /**
   * Pull global profile and active module state from Firestore
   */
  async pullFromFirestore() {
    if (!this.user || !window.firebase || !window.firebase.firestore) {
      return { success: false, error: 'Veuillez vous connecter avec votre compte Google.' };
    }

    this.updateStatus('syncing', 'Récupération depuis Google Cloud...');

    try {
      const db = window.firebase.firestore();
      const userDocRef = db.collection('users').doc(this.user.uid);
      const activeModId = getActiveModuleId();

      // 1. Pull Profile
      const profileSnap = await userDocRef.collection('profile').doc('state').get();
      if (profileSnap.exists) {
        this.handleRemoteProfileUpdate(profileSnap.data());
      }

      // 2. Pull Active Module Progress
      const modDocRef = userDocRef.collection('modules').doc(activeModId);
      const modSnap = await modDocRef.get();

      let merged = null;
      if (modSnap.exists) {
        const remoteData = modSnap.data() || {};
        const remoteNotes = await this.fetchRemoteNotes(modDocRef, remoteData);
        remoteData.reasoningNotes = remoteNotes;

        const localState = this.queueEngine.getStateObject();
        merged = mergeStates(localState, remoteData);
        this.queueEngine.applyMergedState(merged);
      } else {
        // Fallback: If modules/pediatrie does not exist yet, check legacy pedia
        if (activeModId === 'pediatrie') {
          const legacySnap = await userDocRef.collection('pedia').doc('progress').get();
          if (legacySnap.exists) {
            const legacyData = legacySnap.data() || {};
            const legacyNotes = await this.fetchRemoteNotes(userDocRef.collection('pedia'), legacyData);
            legacyData.reasoningNotes = legacyNotes;
            const localState = this.queueEngine.getStateObject();
            merged = mergeStates(localState, legacyData);
            this.queueEngine.applyMergedState(merged);
          }
        }
      }

      this.lastSyncedAt = Date.now().toString();
      localStorage.setItem('pedia_firebase_last_synced', this.lastSyncedAt);

      if (typeof this.onDataMerged === 'function') {
        this.onDataMerged(merged);
      }

      const notesCount = (merged?.reasoningNotes || this.queueEngine.getRawReasoningNotes() || []).length;
      this.updateStatus('synced', `Succès : Données & ${notesCount} note${notesCount > 1 ? 's' : ''} IA synchronisées !`);
      return { success: true, merged };
    } catch (err) {
      console.error('Pull from Firestore error:', err);
      const friendly = this.getFriendlyFirestoreError(err);
      this.updateStatus('error', friendly);
      return { success: false, error: friendly };
    }
  }

  /**
   * Push profile state (exam dates, settings, active module, timer, sessions)
   */
  async pushProfileToFirestore() {
    if (!this.user || !window.firebase || !window.firebase.firestore) return;

    try {
      const db = window.firebase.firestore();
      const profileDocRef = db.collection('users').doc(this.user.uid).collection('profile').doc('state');

      const examDates = typeof getAllExamDates === 'function' ? getAllExamDates() : {};
      const examDatesUpdatedAt = typeof getExamDatesUpdatedAt === 'function' ? getExamDatesUpdatedAt() : 0;
      const clinicalMode = localStorage.getItem('pedia_clinical_case_mode') || 'sequential';
      const geminiKey = localStorage.getItem('pedia_gemini_key') || '';
      const highlightTranslateEnabled = typeof isHighlightTranslateEnabled === 'function' ? isHighlightTranslateEnabled() : true;
      const highlightTranslateLang = typeof getHighlightTranslateLang === 'function' ? getHighlightTranslateLang() : 'ar';
      const settingsUpdatedAt = Number(localStorage.getItem('pedia_settings_updated_at') || 0);

      const profilePayload = sanitizeForFirestore({
        activeModuleId: getActiveModuleId(),
        activeModuleUpdatedAt: this.lastLocalModuleSwitchTimestamp || Date.now(),
        examDates,
        examDatesUpdatedAt: examDatesUpdatedAt || Date.now(),
        settings: {
          clinicalCaseMode: clinicalMode,
          geminiApiKey: geminiKey,
          highlightTranslateEnabled,
          highlightTranslateLang
        },
        settingsUpdatedAt: settingsUpdatedAt || Date.now(),
        activeLessonTimer: (typeof lessonTracker !== 'undefined' && lessonTracker && typeof lessonTracker.getActiveTimer === 'function')
          ? lessonTracker.getActiveTimer()
          : null,
        activeLessonTimerUpdatedAt: (typeof lessonTracker !== 'undefined' && lessonTracker && typeof lessonTracker.getLastTimerUpdatedAt === 'function')
          ? lessonTracker.getLastTimerUpdatedAt()
          : Date.now(),
        lessonSessions: (typeof lessonTracker !== 'undefined' && lessonTracker && typeof lessonTracker.getRawSessions === 'function')
          ? lessonTracker.getRawSessions()
          : [],
        userEmail: this.user.email || '',
        userDisplayName: this.user.displayName || '',
        updatedAt: window.firebase.firestore.FieldValue.serverTimestamp()
      });

      await profileDocRef.set(profilePayload, { merge: true });
    } catch (e) {
      console.warn('pushProfileToFirestore error:', e);
    }
  }

  /**
   * Push module state (SRS stats, queue, cursor, studyHistory, firstPassRecords, chunked notes)
   */
  async pushModuleToFirestore(moduleId = getActiveModuleId(), explicitState = null) {
    if (!this.user || !window.firebase || !window.firebase.firestore) {
      return { success: false, error: 'Non connecté à Google' };
    }

    try {
      const db = window.firebase.firestore();
      const modDocRef = db.collection('users').doc(this.user.uid).collection('modules').doc(moduleId);

      const state = explicitState || this.queueEngine.getStateObject();
      const rawNotes = Array.isArray(state.reasoningNotes) ? state.reasoningNotes : [];
      const slimmedNotes = rawNotes.map(n => toSlimNote(n));

      // 1. Chunk reasoning notes into batches of 50 (~60 KB each)
      const CHUNK_SIZE = 50;
      const noteChunks = [];
      for (let i = 0; i < slimmedNotes.length; i += CHUNK_SIZE) {
        noteChunks.push(slimmedNotes.slice(i, i + CHUNK_SIZE));
      }

      // 2. Compact question stats (omit untouched questions)
      const compactStats = {};
      const rawStats = state.stats || {};
      for (const [uid, st] of Object.entries(rawStats)) {
        if (!st) continue;
        if (st.current > 0 || st.mistakes > 0 || st.done || (st.target && st.target !== 3)) {
          compactStats[uid] = {
            current: st.current || 0,
            target: Math.min(10, st.target || 3),
            mistakes: st.mistakes || 0,
            done: !!st.done
          };
        }
      }

      // 3. Collect module first-pass discovery records
      const firstPassRecords = (typeof studyTracker !== 'undefined' && studyTracker && typeof studyTracker.getRawFirstPassRecords === 'function')
        ? studyTracker.getRawFirstPassRecords()
        : {};

      // 4. Collect study history
      const studyHistory = (typeof studyTracker !== 'undefined' && studyTracker && typeof studyTracker.getRawHistory === 'function')
        ? studyTracker.getRawHistory()
        : (state.studyHistory || {});

      // 5. Build module progress payload (~25-35 KB, guaranteed far below 1MB)
      const modulePayload = sanitizeForFirestore({
        moduleId,
        version: 2,
        exportedAt: state.exportedAt || new Date().toISOString(),
        stats: compactStats,
        queue: state.queue || [],
        cursor: state.cursor || 0,
        selectedChapterIds: state.selectedChapterIds || [],
        selectedChaptersUpdatedAt: state.selectedChaptersUpdatedAt || Date.now(),
        totalMistakesCount: state.totalMistakesCount || 0,
        snoozedQuestions: state.snoozedQuestions || {},
        todayTracker: state.todayTracker || null,
        studyHistory,
        firstPassRecords,
        notesCount: slimmedNotes.length,
        notesChunksCount: noteChunks.length,
        reasoningNotes: [] // Explicitly cleared from main document
      });

      modulePayload.updatedAt = window.firebase.firestore.FieldValue.serverTimestamp();

      // 6. Atomic batch write for module progress doc and all chunk documents
      const batch = db.batch();
      batch.set(modDocRef, modulePayload, { merge: true });

      for (let i = 0; i < noteChunks.length; i++) {
        const chunkRef = modDocRef.collection('notes_chunks').doc(`chunk_${i}`);
        const chunkData = sanitizeForFirestore({
          chunkIndex: i,
          totalChunks: noteChunks.length,
          notes: noteChunks[i],
          updatedAt: window.firebase.firestore.FieldValue.serverTimestamp()
        });
        batch.set(chunkRef, chunkData);
      }

      // 7. Clean up any excess chunk docs if note count decreased
      const chunkTrackingKey = `pedia_firebase_chunks_${moduleId}`;
      const prevChunksCount = Number(localStorage.getItem(chunkTrackingKey) || 0);
      if (prevChunksCount > noteChunks.length) {
        for (let i = noteChunks.length; i < prevChunksCount; i++) {
          batch.delete(modDocRef.collection('notes_chunks').doc(`chunk_${i}`));
        }
      }
      localStorage.setItem(chunkTrackingKey, String(noteChunks.length));

      await batch.commit();
      return { success: true, notesCount: slimmedNotes.length };
    } catch (err) {
      console.error(`Push to Firestore error for module ${moduleId}:`, err);
      throw err;
    }
  }

  /**
   * Push current state (Profile + Active Module) to Firestore atomically
   */
  async pushToFirestore(explicitState = null) {
    if (!this.user || !window.firebase || !window.firebase.firestore) {
      return { success: false, error: 'Non connecté à Google' };
    }

    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      this.updateStatus('offline', 'Hors-ligne');
      return { success: false, error: 'Hors-ligne' };
    }

    if (this.isApplyingRemoteSnapshot) {
      return { success: true, skipped: 'Receiving remote snapshot' };
    }

    this.isPushing = true;
    this.updateStatus('syncing', 'Sauvegarde vers Google Cloud...');

    try {
      const activeModId = getActiveModuleId();

      // Push profile & active module
      await this.pushProfileToFirestore();
      const res = await this.pushModuleToFirestore(activeModId, explicitState);

      this.lastSyncedAt = Date.now().toString();
      localStorage.setItem('pedia_firebase_last_synced', this.lastSyncedAt);

      const notesCount = res?.notesCount || 0;
      this.updateStatus('synced', `Enregistré : Profil & ${notesCount} note${notesCount > 1 ? 's' : ''} sauvegardée${notesCount > 1 ? 's' : ''} sur Google Cloud`);
      this.isPushing = false;
      return { success: true };
    } catch (err) {
      this.isPushing = false;
      console.error('Push to Firestore error:', err);
      const friendly = this.getFriendlyFirestoreError(err);
      this.updateStatus('error', friendly);
      return { success: false, error: friendly };
    }
  }

  /**
   * Debounced automatic push: triggered automatically after each answered question or timer change
   */
  triggerAutoPush(immediate = false) {
    if (!this.user || !this.isInitialized) return;
    if (this.isApplyingRemoteSnapshot) return;

    if (this.autoPushTimer) {
      clearTimeout(this.autoPushTimer);
      this.autoPushTimer = null;
    }

    if (immediate) {
      this.pushToFirestore();
      return;
    }

    this.autoPushTimer = setTimeout(() => {
      this.pushToFirestore();
    }, 1200);
  }

  pushState(immediate = true) {
    return this.triggerAutoPush(immediate);
  }

  getFriendlyFirestoreError(err) {
    if (!err) return 'Erreur Firestore inconnue';
    const msg = err.message || '';
    if (err.code === 'permission-denied' || msg.includes('Missing or insufficient permissions') || msg.includes('PERMISSION_DENIED')) {
      return '⚠️ Permissions Firestore refusées. Veuillez activer les règles de lecture/écriture dans la console Firebase (Firestore > Règles).';
    }
    if (err.code === 'unavailable' || msg.includes('unavailable')) {
      return 'Connexion Firestore temporairement indisponible (vérifiez votre connexion internet).';
    }
    if (msg.includes('exceeds the maximum allowed size') || (msg.includes('size') && msg.includes('1048576'))) {
      return '⚠️ Limite de taille Firestore dépassée. Le partitionnement automatique des notes a été appliqué.';
    }
    return msg || 'Erreur Firestore';
  }

  getFriendlyAuthError(err) {
    if (!err) return 'Erreur inconnue';
    const msg = err.message || '';
    const code = String(err.code || '');

    if (code === '10' || msg.includes('10:') || msg.includes('DEVELOPER_ERROR')) {
      return '⚠️ Configuration Google Android (Code 10) : L\'empreinte SHA-1 doit être ajoutée dans la Console Firebase (Paramètres du projet > Vos applications > Empreinte SHA).';
    }
    if (code === '12501' || msg.includes('12501') || msg.includes('canceled') || msg.includes('cancelled')) {
      return 'Connexion annulée par l\'utilisateur.';
    }
    if (msg.includes('missing initial state') || code.includes('missing-initial-state')) {
      return 'Erreur de session du navigateur. Utilisez la connexion native Android intégrée.';
    }

    switch (code) {
      case 'auth/popup-blocked':
        return 'La fenêtre de connexion Google a été bloquée par le navigateur. Veuillez autoriser les popups.';
      case 'auth/popup-closed-by-user':
        return 'Connexion annulée par l\'utilisateur.';
      case 'auth/network-request-failed':
        return 'Erreur réseau : vérifiez votre connexion Internet.';
      case 'auth/unauthorized-domain':
        return 'Ce domaine n\'est pas encore autorisé dans la console Firebase (Authentication > Settings > Authorized Domains).';
      case 'auth/operation-not-allowed':
        return 'La connexion Google n\'est pas encore activée dans la console Firebase (Authentication > Sign-in method > Google).';
      default:
        return msg || 'Erreur de connexion Google';
    }
  }
}


// --- src/services/updateService.js ---
// Update Management Service for PédiaDrill
// Checks GitHub Releases for new APK versions, notifies the user, and triggers direct download.

const CURRENT_APP_VERSION = '1.6.9';
const GITHUB_REPO = 'lkmqji/qcm-p-diatrie';
const GITHUB_API_URL = `https://api.github.com/repos/${GITHUB_REPO}/releases/latest`;
const UPDATE_CHECK_INTERVAL_MS = 4 * 60 * 60 * 1000; // 4 hours auto-check cooldown
const LAST_CHECK_KEY = 'pedia_last_update_check_ts';

class UpdateService {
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

    // Cooldown check for automatic background check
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

    try {
      const response = await fetch(GITHUB_API_URL, {
        headers: {
          'Accept': 'application/vnd.github.v3+json',
          'User-Agent': 'PediaDrill-App'
        }
      });

      try {
        localStorage.setItem(LAST_CHECK_KEY, String(now));
      } catch (e) {}

      if (response.status === 404) {
        // No releases published yet on GitHub
        this.updateStatusText(`Application à jour (v${this.currentVersion}) - Aucun tag sur GitHub.`);
        if (manual) {
          this.showToast(`✅ Vous utilisez la version la plus récente (v${this.currentVersion}).`);
        }
        return;
      }

      if (!response.ok) {
        throw new Error(`Erreur GitHub API (${response.status})`);
      }

      const release = await response.json();
      this.latestRelease = release;

      const remoteTag = release.tag_name || release.name || '';
      const isNewer = this.compareVersions(remoteTag, this.currentVersion) > 0;

      if (isNewer) {
        this.updateStatusText(`🎉 Nouvelle version disponible : ${remoteTag}`);
        this.openUpdateModal(release);
      } else {
        this.updateStatusText(`✅ Version à jour (v${this.currentVersion})`);
        if (manual) {
          this.showToast(`✅ Vous êtes à jour avec la dernière version (v${this.currentVersion}).`);
        }
      }
    } catch (err) {
      console.warn('[UpdateService] Check failed:', err);
      this.updateStatusText('Impossible de joindre GitHub');
      if (manual) {
        this.showToast('⚠️ Impossible de vérifier les mises à jour (vérifiez votre connexion Internet).');
      }
    } finally {
      this.isChecking = false;
    }
  }

  /**
   * Find direct APK asset download URL or fallback to release webpage
   */
  getApkDownloadUrl(release) {
    if (!release) return `https://github.com/${GITHUB_REPO}/releases/latest`;

    if (Array.isArray(release.assets) && release.assets.length > 0) {
      // Prioritize PediaDrill.apk or any .apk file
      const apkAsset = release.assets.find(a => a.name && a.name.toLowerCase().endsWith('.apk'));
      if (apkAsset && apkAsset.browser_download_url) {
        return apkAsset.browser_download_url;
      }
    }

    // Fallback to release page
    return release.html_url || `https://github.com/${GITHUB_REPO}/releases/latest`;
  }

  /**
   * Trigger direct APK download or open in external system browser on Android
   */
  downloadAndInstall(url) {
    if (!url) return;

    try {
      // On Android Capacitor native shell, open in system browser to trigger download manager
      if (typeof window !== 'undefined' && window.Capacitor && window.Capacitor.isNativePlatform()) {
        window.open(url, '_system');
      } else {
        const a = document.createElement('a');
        a.href = url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      }
    } catch (e) {
      window.location.href = url;
    }
  }

  /**
   * Displays the update modal with release details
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
      dateEl.textContent = `Publiée le ${d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}`;
    }

    if (notesEl) {
      const rawBody = (release.body || 'Mise à jour de maintenance et améliorations de performances.').trim();
      // Format simple markdown lines (bullet points, bold)
      const formatted = rawBody
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/^[\*\-]\s+(.*)$/gm, '<li>$1</li>')
        .replace(/\n\n/g, '<br><br>');

      notesEl.innerHTML = formatted.includes('<li>') ? `<ul>${formatted}</ul>` : formatted;
    }

    const downloadUrl = this.getApkDownloadUrl(release);
    if (btnDownload) {
      btnDownload.onclick = () => {
        this.downloadAndInstall(downloadUrl);
        modal.style.display = 'none';
        this.showToast('🚀 Téléchargement de l\'APK en cours dans vos notifications Android...');
      };
    }

    modal.style.display = 'flex';
  }

  closeUpdateModal() {
    const modal = document.getElementById('modal-app-update');
    if (modal) modal.style.display = 'none';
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

  showToast(message) {
    const existing = document.getElementById('pedia-toast-alert');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.id = 'pedia-toast-alert';
    toast.className = 'pedia-toast-alert';
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('show');
    }, 50);

    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300);
    }, 4500);
  }
}

const updateService = new UpdateService();


// --- src/utils/formatters.js ---
// ============================================================================
// Utilitaires de Formatage Médical, Dates, Markdown & Debounce
// ============================================================================

function debounce(fn, delay = 200) {
  let timerId = null;
  return function debounced(...args) {
    if (timerId) clearTimeout(timerId);
    timerId = setTimeout(() => {
      timerId = null;
      fn.apply(this, args);
    }, delay);
  };
}

function formatNumber(num) {
  return new Intl.NumberFormat('fr-FR').format(num || 0);
}

function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function parseMarkdownInline(text) {
  if (!text) return '';
  const clean = (typeof cleanLatexMath === 'function' ? cleanLatexMath(String(text)) : String(text))
    .replace(/\$SpO_2\$/gi, 'SpO₂')
    .replace(/\$SpO2\$/gi, 'SpO₂')
    .replace(/SpO_2/gi, 'SpO₂')
    .replace(/\$PaO_2\$/gi, 'PaO₂')
    .replace(/\$PaCO_2\$/gi, 'PaCO₂')
    .replace(/\$([^\$]+)\$/g, '$1');

  let res = escapeHtml(clean);
  res = res.replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
  res = res.replace(/\*\*\*(.*?)\*\*\*/g, '<strong><em>$1</em></strong>');
  res = res.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  res = res.replace(/(^|[^*])\*(?!\*)(.*?)(?<!\*)\*([^*]|$)/g, '$1<em>$2</em>$3');
  return res;
}

function formatMedicalContent(raw) {
  if (!raw || typeof raw !== 'string') return '';

  let text = typeof cleanLatexMath === 'function' ? cleanLatexMath(raw) : raw.trim();
  text = text.replace(/[\u200B-\u200D\uFEFF]/g, '');
  text = text.replace(/([^\n\r])\s*([➢⁃•►▶✔✓])\s*/g, '$1\n$2 ');
  text = text.replace(/[\u00a0\s]{3,}([A-ZÀÂÄÉÈÊËÎÏÔÖÙÛÜÇ0-9<])/g, '\n- $1');
  text = text.replace(/([a-zàâäéèêëîïôöùûüç]{3,})([A-ZÀÂÄÉÈÊËÎÏÔÖÙÛÜÇ][a-zàâäéèêëîïôöùûüç]{2,})/g, '$1.\n\n$2');
  text = text.replace(/([a-z0-9\)])\s*\.\s*([A-ZÀÂÄÉÈÊËÎÏÔÖÙÛÜÇ])/g, '$1. $2');
  text = text.replace(/([a-z0-9\)])\s*\.\s*(Amyotrophie|H[ée]patom[ée]galie|Distension|L[ée]sions|Biologie|An[ée]mie|Troubles?|Signes?|Phase|Aspect|Examens?|Culture|Ponction|Traitement|Diagnostic|Pronostic|Surveillance|Lutte|Am[ée]lioration|Inconv[ée]nient|Lorsque|Elle|Il|Les|La|Le|Des|En|Pour|Dans)\b/g, '$1.\n\n$2');
  text = text.replace(/(^|[^\n\r])\s*([a-eA-E])\s*[-–/:]\s*(?:-?\s*)?(Vrai|Faux|VRAI|FAUX|Fausse|Juste|Perplexe)\b/gi, '$1\n- **$2) $3** : ');
  text = text.replace(/(^|[^\n\r])\s*(\d+)\s*[-–/:]\s*(?:-?\s*)?(Vrai|Faux|VRAI|FAUX|Fausse|Juste|Perplexe)\b/gi, '$1\n- **Item $2 ($3)** : ');

  const headings = [
    'Rappel\\s*:',
    'Rappel\\s+sur[^:]+:',
    'DEFINITION\\s+D[\'’]UNE[^:]+:',
    'D[ée]finition(?:\\s+d[\'’][\\w\\s]+)?\\s*:',
    'Remarque\\s*:',
    'Source(?:\\s+[\\w\\s0-9]+)?\\s*[:;]',
    'NB\\s*:',
    'Attention\\s*:',
    'Conduite\\s+[aà]\\s+tenir\\s*:',
    'CAT\\s*:',
    'Traitement\\s*:',
    'Diagnostic\\s*:',
    'Crit[èe]res\\s*:',
    'Signes\\s+(?:cliniques|physiques|fonctionnels|biologiques|dermatologiques)\\s*:',
    'Tableau\\s+clinique(?:\\s+de[^:]+)?\\s*:',
    'Examens?\\s+(?:compl[ée]mentaires?|syst[ée]matiques?)\\s*:',
    'Physiopathologie\\s*:',
    'Biologie\\s*:',
    'Causes?\\s*:',
    '[ÉEe]tiologies\\s*:',
    'Troubles?\\s+(?:du\\s+comportement|digestifs|neurologiques|h[ée]modynamiques|des\\s+phan[èe]res|cutan[ée]s)\\s*:',
    'L[ée]sions\\s+dermatologiques\\s*:',
    'Phase\\s+d[\'’][ée]tat\\s*:',
    'Aspect\\s+g[ée]n[ée]ral\\s*:',
    'Classifications?(?:\\s+des\\s+MPE)?\\s*:',
    'Classification\\s+de\\s+[\\w\\s]+:',
    'Chez\\s+le\\s+(?:jeune\\s+)?nourrisson(?:\\s+de\\s+[^:]+)?\\s*:',
    'Chez\\s+l[\'’]enfant\\s*:',
    '2\\s+ans\\s+et\\s+grand\\s+enfant\\s*:',
    'Le\\s+kwashiorkor(?:\\s+marastique)?\\s*:',
    'Le\\s+marasme\\s*:',
    'La\\s+m[ée]ningite(?:\\s+[aà][^:]+)?\\s*:',
    'Question\\s*\\d+\\s*:',
    'Q\\d+\\s*:',
    'En\\s+r[ée]sum[ée]\\s*:'
  ];

  headings.forEach(pattern => {
    const re = new RegExp('([^\\n\\r])\\s*(' + pattern + ')', 'gi');
    text = text.replace(re, '$1\n\n$2');
  });

  text = text.replace(/([^\n\r])\s*(Source\s+diapositive|Source\s*[:;])/gi, '$1\n\n$2');
  text = text.replace(/^[-•*➢⁃►▶✔✓]\s*(\d+[\.\)-]\s+)/gm, '$1');
  text = text.replace(/([^\n\r\-•*➢⁃►▶✔✓])\s+(\d+[\.\)-]\s+[A-ZÀÂÄÉÈÊËÎÏÔÖÙÛÜÇ])/g, '$1\n$2');
  text = text.replace(/([^\n\r\-•*➢⁃►▶✔✓])\s+([a-eA-E][\.\)]\s+[A-ZÀÂÄÉÈÊËÎÏÔÖÙÛÜÇ])/g, '$1\n$2');
  text = text.replace(/\n{3,}/g, '\n\n');

  const lines = text.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  let html = '<div class="medical-formatted-content">';
  let inBulletList = false;
  let inNumList = false;

  const closeLists = () => {
    if (inBulletList) { html += '</ul>'; inBulletList = false; }
    if (inNumList) { html += '</ul>'; inNumList = false; }
  };

  lines.forEach(line => {
    const headerMatch = line.match(/^((?:Rappel|D[ée]finition|DEFINITION|Remarque|Source|NB|Attention|Conduite|CAT|Traitement|Diagnostic|Crit[èe]res|Signes|Tableau|Examens|Physiopathologie|Biologie|Causes|Etiologies|[ÉEe]tiologies|Troubles|L[ée]sions|Phase|Aspect|Classifications?|Chez|2\s+ans|Le\s+kwashiorkor|Le\s+marasme|La\s+m[ée]ningite|Question\s*\d+|Q\d+)[^:]*[:;])\s*(.*)$/i);

    if (headerMatch) {
      closeLists();
      const titleText = headerMatch[1].trim();
      const afterText = headerMatch[2] ? headerMatch[2].trim() : '';

      let icon = 'info';
      let titleClass = 'medical-section-title';
      if (/rappel/i.test(titleText)) {
        icon = 'bookmark';
        titleClass += ' title-rappel';
      } else if (/source/i.test(titleText)) {
        icon = 'book-open';
        titleClass += ' title-source';
      } else if (/question|q\d+/i.test(titleText)) {
        icon = 'help-circle';
        titleClass += ' title-question';
      } else if (/biologie|examen/i.test(titleText)) {
        icon = 'activity';
        titleClass += ' title-bio';
      } else if (/signe|tableau|trouble/i.test(titleText)) {
        icon = 'stethoscope';
        titleClass += ' title-clinical';
      }

      html += `<div class="${titleClass}"><i data-lucide="${icon}"></i><span>${parseMarkdownInline(titleText)}</span></div>`;
      if (afterText) {
        html += `<p class="medical-paragraph">${parseMarkdownInline(afterText)}</p>`;
      }
      return;
    }

    const bulletMatch = line.match(/^([➢⁃•►▶✔✓\*\-]\s*)(.*)$/);
    if (bulletMatch) {
      if (inNumList) { html += '</ul>'; inNumList = false; }
      if (!inBulletList) { html += '<ul class="medical-bullet-list">'; inBulletList = true; }
      const bulletChar = bulletMatch[1].trim() || '•';
      const content = bulletMatch[2].trim();
      html += `<li class="medical-bullet-item"><span class="medical-bullet-icon">${escapeHtml(bulletChar)}</span><div class="medical-bullet-text">${parseMarkdownInline(content)}</div></li>`;
      return;
    }

    const numMatch = line.match(/^(\d+)(?:[-–\.]|\))\s+(.*)$/);
    if (numMatch) {
      if (inBulletList) { html += '</ul>'; inBulletList = false; }
      if (!inNumList) { html += '<ul class="medical-num-list">'; inNumList = true; }
      const num = numMatch[1];
      const content = numMatch[2].trim();
      html += `<li class="medical-num-item"><span class="medical-num-badge">${escapeHtml(num)}</span><div class="medical-num-text">${parseMarkdownInline(content)}</div></li>`;
      return;
    }

    closeLists();
    html += `<p class="medical-paragraph">${parseMarkdownInline(line)}</p>`;
  });

  closeLists();
  html += '</div>';
  return html;
}

if (typeof window !== 'undefined') {
  window.cleanLatexMath = cleanLatexMath;
  window.formatMedicalContent = formatMedicalContent;
}

function formatReasoningNote(noteText) {
  if (!noteText || typeof noteText !== 'string' || !noteText.trim()) {
    return '<div class="reasoning-cards-container"><div class="reasoning-card card-method"><div class="reasoning-card-body">Aucune note de raisonnement clinique disponible.</div></div></div>';
  }

  const raw = typeof cleanLatexMath === 'function' ? cleanLatexMath(noteText) : noteText.trim();

  const sec1Regex = /(?:###\s*|\*\*|#\s*)?(?:1[\.\)]\s*)?🎯\s*PI[ÈÉEeèéê]GE[^\n:]*[:\n]([\s\S]*?)(?=(?:###\s*|\*\*|#\s*)?(?:2[\.\)]\s*)?📋\s*JUSTIFICATION|(?:###\s*|\*\*|#\s*)?(?:3[\.\)]\s*)?🩺\s*D[ÉEèéê]MARCHE|(?:###\s*|\*\*|#\s*)?(?:2[\.\)]\s*)?🩺\s*M[ÉEèéê]THODE|$)/i;
  const sec2Regex = /(?:###\s*|\*\*|#\s*)?(?:2[\.\)]\s*)?📋\s*JUSTIFICATION[^\n:]*[:\n]([\s\S]*?)(?=(?:###\s*|\*\*|#\s*)?(?:3[\.\)]\s*)?🩺\s*D[ÉEèéê]MARCHE|(?:###\s*|\*\*|#\s*)?(?:4[\.\)]\s*)?💡\s*R[ÈÉEeèéê]GLE|$)/i;
  const sec3Regex = /(?:###\s*|\*\*|#\s*)?(?:[23][\.\)]\s*)?🩺\s*(?:D[ÉEèéê]MARCHE|M[ÉEèéê]THODE)[^\n:]*[:\n]([\s\S]*?)(?=(?:###\s*|\*\*|#\s*)?(?:[34][\.\)]\s*)?💡\s*R[ÈÉEeèéê]GLE|$)/i;
  const sec4Regex = /(?:###\s*|\*\*|#\s*)?(?:[34][\.\)]\s*)?💡\s*R[ÈÉEeèéê]GLE[^\n:]*[:\n]([\s\S]*?)$/i;

  const match1 = raw.match(sec1Regex);
  const match2 = raw.match(sec2Regex);
  const match3 = raw.match(sec3Regex);
  const match4 = raw.match(sec4Regex);

  const renderSectionContent = (contentRaw) => {
    if (!contentRaw) return '';
    const clean = contentRaw.trim()
      .replace(/^[\s\-–—*]{3,}\s*$/gm, '')
      .trim();

    const lines = clean.split('\n').map(l => l.trim()).filter(Boolean);
    let out = '';
    let inList = false;
    let inQuote = false;

    lines.forEach(line => {
      if (/^[\-–—*]{3,}$/.test(line)) return;

      const quoteMatch = line.match(/^>\s*(.*)$/);
      if (quoteMatch) {
        if (inList) { out += '</ul>'; inList = false; }
        if (!inQuote) { out += '<blockquote class="reasoning-callout-quote">'; inQuote = true; }
        out += `<p>${parseMarkdownInline(quoteMatch[1])}</p>`;
        return;
      } else if (inQuote) {
        out += '</blockquote>';
        inQuote = false;
      }

      if (/^[-•*]\s+/.test(line)) {
        if (!inList) {
          out += '<ul class="reasoning-list">';
          inList = true;
        }
        const bulletText = line.replace(/^[-•*]\s+/, '');
        out += `<li class="reasoning-list-item">${parseMarkdownInline(bulletText)}</li>`;
      } else {
        if (inList) {
          out += '</ul>';
          inList = false;
        }
        out += `<p class="reasoning-paragraph">${parseMarkdownInline(line)}</p>`;
      }
    });

    if (inList) out += '</ul>';
    if (inQuote) out += '</blockquote>';
    return out;
  };

  if (match1 || match2 || match3 || match4) {
    let html = '<div class="reasoning-cards-container">';

    if (match1 && match1[1] && match1[1].trim()) {
      html += `
        <div class="reasoning-card card-trap">
          <div class="reasoning-card-header">
            <span class="reasoning-badge badge-trap">
              <span class="badge-icon">🎯</span>
              <span>Piège Clinique & Analyse de l'Erreur</span>
            </span>
          </div>
          <div class="reasoning-card-body">${renderSectionContent(match1[1])}</div>
        </div>`;
    }

    if (match2 && match2[1] && match2[1].trim()) {
      html += `
        <div class="reasoning-card card-options-analysis">
          <div class="reasoning-card-header">
            <span class="reasoning-badge badge-options-analysis">
              <span class="badge-icon">📋</span>
              <span>Justification Proposition par Proposition</span>
            </span>
          </div>
          <div class="reasoning-card-body">${renderSectionContent(match2[1])}</div>
        </div>`;
    }

    if (match3 && match3[1] && match3[1].trim()) {
      html += `
        <div class="reasoning-card card-method">
          <div class="reasoning-card-header">
            <span class="reasoning-badge badge-method">
              <span class="badge-icon">🩺</span>
              <span>Démarche Clinique & Raisonnement</span>
            </span>
          </div>
          <div class="reasoning-card-body">${renderSectionContent(match3[1])}</div>
        </div>`;
    }

    if (match4 && match4[1] && match4[1].trim()) {
      html += `
        <div class="reasoning-card card-rule">
          <div class="reasoning-card-header">
            <span class="reasoning-badge badge-rule">
              <span class="badge-icon">💡</span>
              <span>Règle d'Or & Mémo Concours</span>
            </span>
          </div>
          <div class="reasoning-card-body">${renderSectionContent(match4[1])}</div>
        </div>`;
    }

    html += '</div>';
    return html;
  }

  return `<div class="reasoning-cards-container"><div class="reasoning-card card-method"><div class="reasoning-card-body">${renderSectionContent(raw)}</div></div></div>`;
}

function formatCroqAnswer(answerText) {
  if (!answerText || typeof answerText !== 'string' || !answerText.trim()) {
    return '<div class="empty-answer">Non renseignée</div>';
  }

  const trimmed = answerText.trim();
  const hasDashes = /(?:^|\s|\.)-\s*[A-ZÀ-ÖØ-öø-ÿ0-9]/.test(trimmed) || trimmed.startsWith('-');
  const hasNumberedPoints = /(?:^|\n|\s)\d+[\.\)]\s+/.test(trimmed);

  if (hasDashes) {
    const firstDashMatch = trimmed.match(/(?:^|\s|\.)-\s*([A-ZÀ-ÖØ-öø-ÿ0-9])/i);
    let intro = '';
    let itemsRaw = trimmed;

    if (firstDashMatch && firstDashMatch.index > 0) {
      intro = trimmed.slice(0, firstDashMatch.index).trim();
      intro = intro.replace(/[:\-]$/, '').trim();
      itemsRaw = trimmed.slice(firstDashMatch.index);
    }

    const points = itemsRaw
      .split(/(?:^|\s|\.)-\s*/)
      .map(p => p.trim())
      .filter(p => p.length > 0 && p !== '-');

    let html = '<div class="croq-structured-answer">';
    if (intro) {
      html += `<div class="croq-intro">${parseMarkdownInline(intro)} :</div>`;
    }
    if (points.length > 0) {
      html += '<ul class="croq-points-list">';
      points.forEach(point => {
        const cleanPt = point.replace(/^-\s*/, '').replace(/\s*\.\s*$/, '');
        if (cleanPt) {
          html += `<li class="croq-point-item"><span class="croq-point-check">✓</span><span class="croq-point-text">${parseMarkdownInline(cleanPt)}</span></li>`;
        }
      });
      html += '</ul>';
    }
    html += '</div>';
    return html;
  }

  if (hasNumberedPoints) {
    const points = trimmed.split(/(?:^|\n|\s)\d+[\.\)]\s+/).map(p => p.trim()).filter(Boolean);
    let html = '<div class="croq-structured-answer"><ul class="croq-points-list">';
    points.forEach((point, idx) => {
      html += `<li class="croq-point-item"><span class="croq-point-number">${idx + 1}</span><span class="croq-point-text">${parseMarkdownInline(point)}</span></li>`;
    });
    html += '</ul></div>';
    return html;
  }

  return `<div class="croq-simple-answer">${parseMarkdownInline(trimmed)}</div>`;
}

function extractQuestionDateOrSession(q) {
  if (!q) return '';
  let rawDate = '';

  if (q.session && typeof q.session === 'string' && q.session.trim()) rawDate = q.session.trim();
  else if (q.session_type && (q.year || q.annee)) rawDate = String(q.session_type).trim() + ' ' + String(q.year || q.annee).trim();
  else if (q.date && typeof q.date === 'string' && q.date.trim()) rawDate = q.date.trim();
  else if (q.source_date && typeof q.source_date === 'string') rawDate = q.source_date.trim();
  else if (q.year && (typeof q.year === 'string' || typeof q.year === 'number')) rawDate = String(q.year).trim();

  if (!rawDate) {
    const texts = [q.explanation || '', q.clinical_case || '', q.question || ''];
    const full = texts.join(' \n ');

    const resMatch = full.match(/\b(R[ée]sidanat(?:\s+[A-Za-z]+)?\s*[-_:/]?\s*(?:20\d\d|19\d\d|\b[0-2]\d\b))\b/i);
    if (resMatch) {
      rawDate = resMatch[1].trim();
    } else {
      const ratMatch = full.match(/\b(Rat(?:t)?rapage\s*[-_:/]?\s*(?:20\d\d|19\d\d|\b[0-2]\d\b)|\bR\s*[-_:/]?\s*(?:20\d\d))\b/i);
      if (ratMatch) {
        rawDate = ratMatch[1].trim();
      } else {
        const pMatch = full.match(/\b(Principale\s*[-_:/]?\s*(?:20\d\d|19\d\d|\b[0-2]\d\b)|\bP\s*[12]?\s*[-_:/]?\s*(?:20\d\d))\b/i);
        if (pMatch) {
          rawDate = pMatch[1].trim();
        } else {
          const emdMatch = full.match(/\b(EMD\s*[123]?\s*[-_:/]?\s*(?:20\d\d|19\d\d|\b[0-2]\d\b)|Session\s*[-_:/]?\s*(?:20\d\d|19\d\d))\b/i);
          if (emdMatch) {
            rawDate = emdMatch[1].trim();
          } else {
            const sourceMatch = full.match(/\b(Diapo(?:sitive)?|iKb|Guide|Cours|Uptodate|R[ée]f[ée]rentiel|Recommandation|HAS)\b\s*[^.,;\n]*20\d\d(?:\/20\d\d)?/i);
            if (sourceMatch) {
              const cleaned = sourceMatch[0].replace(/^(?:Source\s*[:;]?\s*)/i, '').trim();
              if (cleaned.length <= 35) rawDate = cleaned;
            }
          }
        }
      }
    }
  }

  if (!rawDate) return '';

  let m = rawDate.match(/r[ée]sidanat(?:\s+([a-z]+))?\s*[-_/:]?\s*('?(?:20\d\d|19\d\d|[0-2]\d))\b/i);
  if (m) {
    let year = m[2].replace("'", '');
    if (year.length === 2) year = (parseInt(year, 10) > 50 ? '19' : '20') + year;
    const city = m[1] ? (' ' + m[1].charAt(0).toUpperCase() + m[1].slice(1).toLowerCase()) : '';
    return 'Résidanat' + city + ' ' + year;
  }

  m = rawDate.match(/(?:rat(?:t)?rapage|(?:\bR))\s*([12])?\s*[-_/:]?\s*('?(?:20\d\d|19\d\d|[0-2]\d))\b/i);
  if (m) {
    let year = m[2].replace("'", '');
    if (year.length === 2) year = (parseInt(year, 10) > 50 ? '19' : '20') + year;
    return 'Rattrapage ' + year;
  }

  m = rawDate.match(/(?:principale|(?:\bP))\s*([12])?\s*[-_/:]?\s*('?(?:20\d\d|19\d\d|[0-2]\d))\b/i);
  if (m) {
    const pNum = m[1] ? m[1] : '';
    let year = m[2].replace("'", '');
    if (year.length === 2) year = (parseInt(year, 10) > 50 ? '19' : '20') + year;
    return 'P' + (pNum ? pNum + ' ' : ' ') + year;
  }

  m = rawDate.match(/emd\s*([123])?\s*[-_/:]?\s*('?(?:20\d\d|19\d\d|[0-2]\d))\b/i);
  if (m) {
    const emdNum = m[1] ? m[1] : '';
    let year = m[2].replace("'", '');
    if (year.length === 2) year = (parseInt(year, 10) > 50 ? '19' : '20') + year;
    return 'EMD' + (emdNum ? emdNum + ' ' : ' ') + year;
  }

  return rawDate.charAt(0).toUpperCase() + rawDate.slice(1);
}

function getDateStrWithOffset(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function getDayLabelForOffset(offsetDays = 0) {
  if (offsetDays === 0) return "Aujourd'hui";
  if (offsetDays === -1) return "Hier";
  if (offsetDays === -2) return "Avant-hier";
  const dateStr = getDateStrWithOffset(offsetDays);
  return formatDateFr(dateStr);
}

function formatDuration(totalSeconds) {
  if (!totalSeconds || totalSeconds <= 0) return '0m';
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  if (hours > 0) {
    return `${hours}h ${minutes > 0 ? minutes + 'm' : ''}`;
  }
  if (minutes > 0) {
    return `${minutes}m ${seconds > 0 ? seconds + 's' : ''}`;
  }
  return `${seconds}s`;
}

function formatDateFr(dateStr) {
  if (!dateStr) return '';
  const parts = dateStr.split('-');
  if (parts.length !== 3) return dateStr;
  const d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  const options = { weekday: 'short', day: 'numeric', month: 'short' };
  return d.toLocaleDateString('fr-FR', options);
}

function formatDigitalClockTime(totalSeconds) {
  const sec = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(sec / 3600);
  const mins = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(hrs)}:${pad(mins)}:${pad(s)}`;
}


// --- src/utils/uiDialogs.js ---
// ============================================================================
// Utilitaires UI Non-Bloquants (Toasts, Modales de Confirmation, Icônes, Confetti)
// ============================================================================

function refreshLucide(container = null) {
  if (typeof window !== 'undefined' && window.lucide && typeof window.lucide.createIcons === 'function') {
    if (container && (container instanceof Element || container instanceof DocumentFragment)) {
      window.lucide.createIcons({ root: container });
    } else {
      window.lucide.createIcons();
    }
  }
}

function triggerMasteryConfetti() {
  if (typeof window !== 'undefined' && typeof window.confetti === 'function') {
    window.confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
  }
}

function showAppToast(message, optionsOrUndo = null, undoLabel = 'Annuler', durationMs = 4500) {
  if (typeof document === 'undefined' || !document.body) return;

  const existing = document.getElementById('pedia-toast-alert');
  if (existing) existing.remove();

  let onUndo = null;
  let effectiveUndoLabel = undoLabel;
  let effectiveDuration = durationMs;
  let toastType = 'info';

  if (typeof optionsOrUndo === 'function') {
    onUndo = optionsOrUndo;
  } else if (optionsOrUndo && typeof optionsOrUndo === 'object') {
    toastType = optionsOrUndo.type || 'info';
    if (typeof optionsOrUndo.onUndo === 'function') onUndo = optionsOrUndo.onUndo;
    if (optionsOrUndo.undoLabel) effectiveUndoLabel = optionsOrUndo.undoLabel;
    if (typeof optionsOrUndo.durationMs === 'number') effectiveDuration = optionsOrUndo.durationMs;
  }

  const toast = document.createElement('div');
  toast.id = 'pedia-toast-alert';
  toast.className = 'pedia-toast-alert';
  if (toastType && toastType !== 'info') {
    toast.classList.add(`is-${toastType}`);
  }

  let dismissTimer = null;

  if (onUndo) {
    const wrap = document.createElement('div');
    wrap.className = 'toast-content';

    const textSpan = document.createElement('span');
    textSpan.textContent = message;
    wrap.appendChild(textSpan);

    const undoBtn = document.createElement('button');
    undoBtn.type = 'button';
    undoBtn.className = 'toast-undo-btn';
    undoBtn.textContent = effectiveUndoLabel;
    undoBtn.onclick = () => {
      if (dismissTimer) clearTimeout(dismissTimer);
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 250);
      onUndo();
    };
    wrap.appendChild(undoBtn);
    toast.appendChild(wrap);
  } else {
    toast.textContent = message;
  }

  document.body.appendChild(toast);

  const scheduleFrame = typeof requestAnimationFrame === 'function'
    ? requestAnimationFrame
    : (cb) => setTimeout(cb, 16);

  scheduleFrame(() => {
    toast.classList.add('show');
  });

  dismissTimer = setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, effectiveDuration);
}

let activeConfirmResolver = null;

function resolvePendingConfirmModal(accepted = false) {
  const modal = typeof document !== 'undefined' ? document.getElementById('modal-app-confirm') : null;
  if (modal) modal.style.display = 'none';
  if (typeof activeConfirmResolver === 'function') {
    const resolve = activeConfirmResolver;
    activeConfirmResolver = null;
    resolve(!!accepted);
  }
}

function showConfirmModal({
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

  if (titleEl) titleEl.textContent = title;
  if (msgEl) msgEl.textContent = message;
  okBtn.textContent = confirmLabel;
  cancelBtn.textContent = cancelLabel;
  okBtn.classList.toggle('is-danger', !!isDanger);

  modal.style.display = 'flex';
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


// --- src/state/appState.js ---
// ============================================================================
// État Global Partagé & Accès aux Jeux de Données
// ============================================================================

function getDatasetForModule(moduleId) {
  const modId = moduleId || getActiveModuleId();
  if ((modId === 'psychiatrie' || modId === 'psychiatrie_5') && typeof window !== 'undefined' && window.PSY_QUESTIONS && window.PSY_CHAPTERS) {
    return {
      questions: window.PSY_QUESTIONS,
      chapters: window.PSY_CHAPTERS
    };
  }
  return {
    questions: (typeof window !== 'undefined' && window.PEDIA_QUESTIONS) || [],
    chapters: (typeof window !== 'undefined' && window.PEDIA_CHAPTERS) || []
  };
}

const initialDataset = getDatasetForModule(getActiveModuleId());

const appState = {
  activeDataset: initialDataset,
  allQuestions: initialDataset.questions,
  allChapters: initialDataset.chapters,
  questionsMap: new Map(initialDataset.questions.map(q => [q.uid, q])),
  chaptersMap: new Map(initialDataset.chapters.map(c => [c.id, c])),
  currentQuestion: null,
  selectedOptionIds: new Set(),
  isEvaluating: false,
  currentView: 'dashboard',
  answeredHistory: [],
  historyCursor: -1,
  isCurrentQuestionAnswered: false,
  isClinicalAccordionOpen: false,
  isClinicalRunActive: false,
  clinicalRunState: null,
  aiExplanationsCache: {},
  arenaChatHistory: [],
  questionChatHistories: {},
  chatContextQuestionOverride: null,
  firebaseSyncService: null,
  switchViewHandler: null,
  switchModuleHandler: null
};

const queueEngine = new QueueEngine(appState.allQuestions, appState.allChapters);

function registerViewNavigator(fn) {
  appState.switchViewHandler = typeof fn === 'function' ? fn : null;
}

function navigateToView(viewName) {
  if (typeof appState.switchViewHandler === 'function') {
    appState.switchViewHandler(viewName);
  }
}

function registerModuleSwitcher(fn) {
  appState.switchModuleHandler = typeof fn === 'function' ? fn : null;
}

function switchToModule(moduleId, fromRemote = false) {
  if (typeof appState.switchModuleHandler === 'function') {
    appState.switchModuleHandler(moduleId, fromRemote);
  }
}

function getClinicalModePreference() {
  try {
    return localStorage.getItem('pedia_clinical_case_mode') || 'sequential';
  } catch {
    return 'sequential';
  }
}

function setClinicalModePreference(mode) {
  const cleanMode = mode === 'scroll' ? 'scroll' : 'sequential';
  try {
    localStorage.setItem('pedia_clinical_case_mode', cleanMode);
  } catch {}
  if (typeof document !== 'undefined') {
    const selectEl = document.getElementById('settings-clinical-mode-select');
    if (selectEl) selectEl.value = cleanMode;
    const badgeEl = document.getElementById('settings-clinical-mode-badge');
    if (badgeEl) badgeEl.textContent = cleanMode === 'scroll' ? 'Déroulant' : 'Séquentiel';
  }
}

function isArenaChapterRevealed() {
  if (appState.historyCursor >= 0) return true;
  if (appState.isCurrentQuestionAnswered) return true;
  if (typeof document !== 'undefined') {
    const badge = document.getElementById('arena-chapter-title');
    if (badge && badge.classList.contains('is-revealed')) return true;
  }
  return false;
}

function getEffectiveArenaQuestion() {
  if (appState.historyCursor >= 0 && appState.answeredHistory[appState.historyCursor]) {
    return appState.answeredHistory[appState.historyCursor].question;
  }
  return appState.currentQuestion;
}

function getActiveChatQuestion() {
  return appState.chatContextQuestionOverride || getEffectiveArenaQuestion();
}

function getDomViews() {
  if (typeof document === 'undefined') return {};
  return {
    dashboard: document.getElementById('view-dashboard'),
    arena: document.getElementById('view-arena'),
    notebook: document.getElementById('view-notebook'),
    stats: document.getElementById('view-stats')
  };
}

function getDomModals() {
  if (typeof document === 'undefined') return {};
  return {
    error: document.getElementById('modal-error'),
    chapters: document.getElementById('modal-chapters'),
    sync: document.getElementById('modal-sync'),
    settings: document.getElementById('modal-settings'),
    update: document.getElementById('modal-app-update'),
    clinicalSummary: document.getElementById('modal-clinical-case-summary'),
    manualLesson: document.getElementById('modal-manual-lesson-session'),
    confirm: document.getElementById('modal-app-confirm')
  };
}


// --- src/utils/selectionTranslator.js ---
// ============================================================================
// Bulle Flottante de Traduction Instantanée au Surlignage (Desktop & Mobile)
// ============================================================================

const MEDICAL_CONTENT_SELECTORS = [
  '#view-arena',
  '#view-notebook',
  '#modal-error',
  '#modal-clinical-case-summary',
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
  '.arena-header',
  '.arena-footer-actions',
  '.arena-clinical-actions',
  '.notebook-toolbar',
  '.notebook-controls'
];

let isTranslatorInitialized = false;
let popoverEl = null;
let activeAbortController = null;
let selectionDebounceTimer = null;
let lastPointerUpAt = 0;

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
function hasActiveTextSelection() {
  if (typeof window === 'undefined' || typeof window.getSelection !== 'function') return false;
  const sel = window.getSelection();
  return Boolean(sel && !sel.isCollapsed && String(sel.toString() || '').trim().length > 0);
}

function isSelectionTranslatePopoverOpen() {
  return Boolean(translatorState.isOpen && popoverEl && popoverEl.style.display !== 'none');
}

function closeSelectionTranslatePopover() {
  if (activeAbortController) {
    try { activeAbortController.abort(); } catch {}
    activeAbortController = null;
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

  let top;
  if (spaceAbove >= popHeight + 8 || spaceAbove >= spaceBelow) {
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
      <div class="translate-lang-switcher">${langButtonsHtml}</div>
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
    if (!translatorState.isOpen || translatorState.selectedText !== text || translatorState.targetLang !== targetLang) {
      return;
    }
    translatorState.status = 'success';
    translatorState.translatedText = res.translatedText;
    translatorState.detectedSourceLang = res.detectedSourceLang || '';
    translatorState.provider = 'google';
    renderPopover();
  } catch (err) {
    if (err && err.code === 'ABORTED') return;
    if (!translatorState.isOpen || translatorState.selectedText !== text) return;
    translatorState.status = 'error';
    translatorState.errorMessage = (err && err.message) ? err.message : 'Traduction Google indisponible.';
    renderPopover();
  }
}

async function runGeminiTranslationFallback() {
  const text = translatorState.selectedText;
  const targetLang = translatorState.targetLang;
  if (!text) return;

  translatorState.status = 'loading';
  translatorState.errorMessage = '';
  renderPopover();

  try {
    const question = typeof getEffectiveArenaQuestion === 'function' ? getEffectiveArenaQuestion() : null;
    const res = await geminiService.translateWithGemini(text, targetLang, question);
    if (!translatorState.isOpen || translatorState.selectedText !== text) return;
    translatorState.status = 'success';
    translatorState.translatedText = res.translatedText;
    translatorState.provider = 'gemini';
    renderPopover();
  } catch (err) {
    if (!translatorState.isOpen) return;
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

  translatorState.aiStatus = 'loading';
  translatorState.aiText = '';
  translatorState.aiErrorMessage = '';
  renderPopover();

  try {
    const question = typeof getEffectiveArenaQuestion === 'function' ? getEffectiveArenaQuestion() : null;
    const res = await geminiService.explainMedicalTerm(text, targetLang, question);
    if (!translatorState.isOpen || translatorState.selectedText !== text) return;
    translatorState.aiStatus = 'success';
    translatorState.aiText = res.explanation;
    translatorState.aiModelUsed = res.modelUsed || 'Gemini Flash';
    renderPopover();
  } catch (err) {
    if (!translatorState.isOpen) return;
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
  }
  return null;
}

function resolveQuestionContextForSelection(sourceEl, selectedText) {
  const notebookCard = sourceEl && sourceEl.closest
    ? sourceEl.closest('.grouped-question-card[data-question-uid]')
    : null;

  if (notebookCard) {
    const uid = notebookCard.getAttribute('data-question-uid') || '';
    const fullQ = resolveQuestionByUidLocal(uid);
    if (fullQ) {
      return { question: fullQ, isOverride: true };
    }
    const chapterTitle = notebookCard.querySelector('.note-chapter')?.textContent?.trim() || "Carnet d'erreurs";
    const questionText = notebookCard.querySelector('.question-collapsed-text')?.textContent?.trim() || selectedText;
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
      translatorState.targetLang = cleanLang;
      translatorState.aiStatus = 'idle';
      translatorState.aiText = '';
      runGoogleTranslationForCurrentSelection();
    }
    return;
  }

  const actionBtn = e.target.closest('[data-translate-action]');
  if (!actionBtn) return;

  const action = actionBtn.getAttribute('data-translate-action');
  if (action === 'retry-google') {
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

function initSelectionTranslator() {
  if (isTranslatorInitialized || typeof document === 'undefined') return;
  isTranslatorInitialized = true;

  const onPointerRelease = (e) => {
    if (e && e.target && popoverEl && popoverEl.contains(e.target)) return;
    lastPointerUpAt = Date.now();
    setTimeout(processCurrentSelection, 20);
  };

  document.addEventListener('mouseup', onPointerRelease);
  document.addEventListener('touchend', onPointerRelease, { passive: true });

  document.addEventListener('selectionchange', () => {
    if (!isHighlightTranslateEnabled()) return;
    if (selectionDebounceTimer) clearTimeout(selectionDebounceTimer);
    selectionDebounceTimer = setTimeout(() => {
      selectionDebounceTimer = null;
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

  if (typeof window !== 'undefined') {
    window.addEventListener('resize', () => {
      if (isSelectionTranslatePopoverOpen() && translatorState.anchorRect) {
        positionPopoverNearRect(translatorState.anchorRect);
      }
    });
  }
}


// --- src/views/dashboardView.js ---
// ============================================================================
// Dashboard, Sélecteur de Modules, Paramètres & Synchronisation Google UI
// ============================================================================

function updateModalLocalSummary() {
  const summaryEl = document.getElementById('sync-local-summary');
  if (!summaryEl) return;
  const metrics = queueEngine.getDashboardMetrics();
  const notesCount = queueEngine.getRawReasoningNotes().length;
  summaryEl.textContent = `${metrics.masteredCount} maîtrisées • ${notesCount} note${notesCount > 1 ? 's' : ''} IA`;
}

function updateGoogleAccountUI(status, detail, user, lastSyncText) {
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
  refreshLucide();
}

function setupFirebaseService() {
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

function getExamCountdownMetrics(totalIterationsRequired) {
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

  const dailyIterationsRequired = Math.ceil(Math.max(0, totalIterationsRequired) / daysLeft);

  return {
    examDateStr,
    shortFormattedDate: examDateStr,
    fullFormattedDate: cd.formattedDate || examDateStr,
    daysLeft: cd.hasDate ? (cd.isToday ? 0 : cd.daysRemaining) : null,
    effectiveDaysLeft: daysLeft,
    dailyIterationsRequired,
    isToday: cd.isToday,
    isExpired: cd.isExpired,
    hasDate: cd.hasDate,
    rawCountdown: cd
  };
}

function updateArenaDailyBadge() {
  const dailyBadge = document.getElementById('arena-daily-pill');
  if (!dailyBadge) return;
  const metrics = queueEngine.getDashboardMetrics();
  const countdown = getExamCountdownMetrics(metrics.totalIterationsRequired);
  const todayTracker = queueEngine.getTodayTracker();
  const jText = countdown.hasDate ? (countdown.isToday ? 'Jour J' : `J-${countdown.daysLeft}`) : 'Obj.';
  dailyBadge.innerHTML = `<i data-lucide="target" style="width:12px;height:12px;display:inline;"></i> <span>${todayTracker.count}/${countdown.dailyIterationsRequired} auj. (${jText})</span>`;
  refreshLucide(dailyBadge);
}

function updateActiveModuleBadge() {
  const activePill = document.getElementById('settings-active-module-pill');
  const mod = getActiveModule();
  if (activePill && mod) {
    activePill.textContent = `${mod.title} (${mod.yearNumber || 5}ème Année)`;
  }
}

function updateSettingsCountdownPreview(dateStr) {
  const previewBadge = document.getElementById('settings-countdown-preview');
  const previewText = document.getElementById('settings-countdown-preview-text');
  if (!previewBadge || !previewText) return;

  if (!dateStr) {
    previewBadge.className = 'exam-countdown-preview-badge';
    previewText.textContent = 'Date non définie';
    return;
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const parts = dateStr.split('-');
  const exam = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
  exam.setHours(0, 0, 0, 0);

  const diffTime = exam.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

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

function updateGeminiKeyCounterBadge(rawText = null) {
  const countBadge = document.getElementById('settings-gemini-keys-count');
  if (!countBadge) return;
  const source = rawText !== null
    ? String(rawText)
    : (document.getElementById('settings-gemini-key')?.value || geminiService.getApiKey() || '');
  const keys = Array.from(new Set(
    source.split(/[\n,;]+/).map(k => k.trim()).filter(k => k.length > 0)
  ));
  const count = keys.length;
  countBadge.textContent = `${count} clé${count > 1 ? 's' : ''} configurée${count > 1 ? 's' : ''}`;
  countBadge.classList.toggle('is-empty', count === 0);
  countBadge.classList.toggle('is-multi', count > 1);
}

function switchActiveModule(moduleId, fromRemote = false) {
  const mod = setActiveModuleId(moduleId);
  const nextDataset = getDatasetForModule(mod.id);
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

  const headerSubtitle = document.querySelector('.brand-subtitle');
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

function renderModuleSelectorUI() {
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
      <div class="year-accordion-item ${isOpen ? 'open' : ''} ${hasActive ? 'has-active' : ''}" data-year-id="${y.id}">
        <button type="button" class="year-accordion-trigger" data-year-toggle="${y.id}">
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
          <div class="module-card available ${isActive ? 'active' : ''}" data-module-select="${m.id}" title="Module actif et disponible">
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
          <div class="module-card skeleton-disabled" data-module-locked="${m.id}" data-module-title="${escapeHtml(m.title)}" title="Module en cours de numérisation (QCM à venir)">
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
      if (item) item.classList.toggle('open');
      refreshLucide(item);
    };
  });

  container.querySelectorAll('[data-module-select]').forEach(card => {
    card.onclick = (e) => {
      e.preventDefault();
      const modId = card.getAttribute('data-module-select');
      try {
        switchActiveModule(modId);
      } catch (err) {
        showAppToast(err.message, { type: 'error' });
      }
    };
  });

  container.querySelectorAll('[data-module-locked]').forEach(card => {
    card.onclick = (e) => {
      e.preventDefault();
      const modTitle = card.getAttribute('data-module-title') || 'Ce module';
      card.classList.remove('module-shake');
      void card.offsetWidth;
      card.classList.add('module-shake');
      const availText = availableModuleNames.length > 0 ? availableModuleNames.join(', ') : 'Pédiatrie';
      showAppToast(`🔒 ${modTitle} : questions en cours de numérisation. Disponibles : ${availText}.`);
    };
  });

  refreshLucide(container);
}

function renderDashboardExamBanner(countdown, _metrics) {
  const container = document.getElementById('dashboard-exam-banner-container');
  if (!container) return;

  const activeMod = getActiveModule();
  const modTitle = activeMod ? activeMod.title : 'Pédiatrie';
  const yearTitle = activeMod ? `${activeMod.yearNumber || 5}ème Année` : '5ème Année';

  let dateText = '';
  if (countdown.hasDate) {
    const daysInfo = countdown.isToday ? '• Jour J !' : (countdown.isExpired ? '• Passé' : `• J-${countdown.daysLeft}`);
    dateText = `Date d'examen : <strong>${escapeHtml(countdown.fullFormattedDate)}</strong> <span class="header-date-badge">${daysInfo}</span>`;
  } else {
    dateText = `Aucune date d'examen définie • <em>Cliquer pour fixer la date</em>`;
  }

  container.innerHTML = `
    <div class="dashboard-module-header" id="btn-banner-open-settings" role="button" tabindex="0" title="Cliquer pour changer de module ou modifier la date d'examen">
      <div class="module-header-left">
        <div class="module-header-title-row">
          <i data-lucide="book-open" class="module-header-icon"></i>
          <h2 class="module-header-name">${escapeHtml(modTitle)}</h2>
          <span class="module-header-year-pill">${escapeHtml(yearTitle)}</span>
        </div>
        <div class="module-header-date-sub">
          <i data-lucide="calendar" style="width:13px;height:13px;color:var(--text-dim);flex-shrink:0;"></i>
          <span class="module-header-date-text">${dateText}</span>
        </div>
      </div>
      <div class="module-header-right">
        <button type="button" class="btn-change-module-pill">
          <i data-lucide="sliders-horizontal" style="width:13px;height:13px;"></i>
          <span>Changer</span>
        </button>
      </div>
    </div>
  `;

  const headerBtn = document.getElementById('btn-banner-open-settings');
  if (headerBtn) {
    headerBtn.onclick = () => {
      openSettingsModal();
    };
    headerBtn.onkeydown = (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openSettingsModal();
      }
    };
  }

  refreshLucide(container);
}

function openSettingsModal() {
  const keyField = document.getElementById('settings-gemini-key');
  if (keyField) {
    const savedKeys = geminiService.getApiKey();
    keyField.value = savedKeys;
    keyField.classList.add('is-masked');
    updateGeminiKeyCounterBadge(savedKeys);
  }

  const toggleMaskBtn = document.getElementById('btn-toggle-gemini-key-mask');
  if (toggleMaskBtn) {
    toggleMaskBtn.innerHTML = '<i data-lucide="eye" style="width:13px;height:13px;"></i> <span>Afficher les clés</span>';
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

  setHighlightTranslateEnabled(isHighlightTranslateEnabled());
  setHighlightTranslateLang(getHighlightTranslateLang());

  updateActiveModuleBadge();
  renderModuleSelectorUI();
  const modals = getDomModals();
  if (modals.settings) {
    modals.settings.style.display = 'flex';
    refreshLucide(modals.settings);
  }
}

function updateDashboardUI() {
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
    } else {
      badgeCountdown.textContent = '⏳ Date examen à fixer';
    }
  }

  renderDashboardExamBanner(countdown, metrics);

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
    if (countdown.hasDate) {
      iterationsDescEl.textContent = `Réponses justes cumulées pour tout nettoyer (programme complet) avant le ${countdown.examDateStr}.`;
    } else {
      iterationsDescEl.textContent = `Réponses justes cumulées pour tout nettoyer (programme complet).`;
    }
  }

  const cadenceWrapEl = document.getElementById('metric-sub-target-cadence');
  if (cadenceWrapEl) {
    cadenceWrapEl.title = countdown.hasDate
      ? `Cadence calculée automatiquement pour éliminer tous les QCM avant le ${countdown.examDateStr}`
      : `Cadence calculée automatiquement pour éliminer tous les QCM avant l'échéance`;
  }

  const chaptersBtnLabel = document.getElementById('btn-chapters-label');
  if (chaptersBtnLabel) {
    if (metrics.selectedChaptersCount === 0 || metrics.selectedChaptersCount === appState.allChapters.length) {
      chaptersBtnLabel.textContent = `Tous les cours (${appState.allChapters.length})`;
    } else {
      chaptersBtnLabel.textContent = `${metrics.selectedChaptersCount} cours sélectionnés (${metrics.queueLength} QCM en file)`;
    }
  }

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


// --- src/views/clinicalCaseView.js ---
// ============================================================================
// Cas Cliniques & Moteur de Résolution Complète (Séquentiel & Déroulant)
// ============================================================================

function getClinicalCaseSubQuestions(question) {
  if (!question || !question.clinical_case || !question.clinical_case.trim()) {
    return [];
  }
  const idStr = String(question.id || '');
  const idParts = idStr.split('.');
  const casePrefix = idParts.length > 1 ? idParts[0] : null;

  return appState.allQuestions.filter(item => {
    if (!item.clinical_case || !item.clinical_case.trim()) return false;
    if (question.chapterId && item.chapterId !== question.chapterId) return false;
    if (casePrefix) {
      const parts = String(item.id || '').split('.');
      if (parts[0] === casePrefix) return true;
    }
    return item.clinical_case.trim() === question.clinical_case.trim();
  }).sort((a, b) => {
    const aParts = String(a.id || '').split('.');
    const bParts = String(b.id || '').split('.');
    const aIdx = parseInt(aParts[1] || a.id, 10) || 0;
    const bIdx = parseInt(bParts[1] || b.id, 10) || 0;
    return aIdx - bIdx;
  });
}

function buildClinicalCaseContext(question) {
  if (!question) return null;

  const isCase = (appState.isClinicalRunActive && appState.clinicalRunState) || (question.clinical_case && question.clinical_case.trim().length > 0);
  if (!isCase) return null;

  const caseStatement = (appState.clinicalRunState ? appState.clinicalRunState.caseStatement : question.clinical_case) || '';
  const subQuestions = (appState.clinicalRunState ? appState.clinicalRunState.subQuestions : getClinicalCaseSubQuestions(question)) || [];

  if (subQuestions.length === 0) {
    return {
      isClinicalCase: true,
      casePrefix: String(question.id || '').split('.')[0] || '',
      caseStatement,
      currentNum: 1,
      totalCount: 1,
      chronologySummary: `Énoncé du cas clinique :\n"${caseStatement}"`
    };
  }

  let curIdx = 0;
  if (appState.isClinicalRunActive && appState.clinicalRunState) {
    curIdx = appState.clinicalRunState.currentIndex;
  } else {
    const found = subQuestions.findIndex(sq => sq.uid === question.uid || sq.id === question.id);
    curIdx = found !== -1 ? found : 0;
  }

  const curNum = curIdx + 1;
  const totalCount = subQuestions.length;
  const casePrefix = appState.clinicalRunState ? appState.clinicalRunState.casePrefix : (String(question.id || '').split('.')[0] || '');

  const questionsUpToCurrent = subQuestions.slice(0, curIdx + 1);

  const lines = [];
  questionsUpToCurrent.forEach((sq, idx) => {
    const qNum = idx + 1;
    const isCurrent = idx === curIdx;
    const tag = isCurrent ? "➡️ [QUESTION ACTUELLE OÙ SE TROUVE L'ÉTUDIANT]" : `[Question ${qNum}/${totalCount}]`;
    const qStatement = sq.question || sq.statement || '';

    let userAnsText = 'Non renseignée';
    if (appState.clinicalRunState && appState.clinicalRunState.userAnswers && appState.clinicalRunState.userAnswers[sq.uid]) {
      const uAns = appState.clinicalRunState.userAnswers[sq.uid];
      userAnsText = uAns.isCroq ? (uAns.croqText || 'Vide') : (uAns.selectedLetters?.join(', ') || 'Vide');
    }

    const evalData = (appState.clinicalRunState && appState.clinicalRunState.cardEvaluations) ? appState.clinicalRunState.cardEvaluations[sq.uid] : null;

    let correctText = '';
    if (sq.is_croq) {
      correctText = sq.croq_answer || 'Réponse attendue';
    } else {
      const corOpts = (sq.options || []).filter(o => o.is_correct);
      correctText = corOpts.map(o => `${o.letter}) ${o.text}`).join(' ; ') || corOpts.map(o => o.letter).join(', ');
    }

    let optsText = '';
    if (!sq.is_croq && sq.options && sq.options.length > 0) {
      optsText = sq.options.map(o => `   ${o.letter}) ${o.text}`).join('\n');
    }

    const savedAi = getSavedAiExplanation(sq.uid, sq);
    let expText = 'Non fournie dans la base';
    if (sq.explanation && sq.explanation.trim()) {
      expText = sq.explanation.trim();
    } else if (savedAi && savedAi.note) {
      expText = `[Explication IA Flash générée] : ${savedAi.note.slice(0, 250)}...`;
    }

    lines.push(`
--- ${tag} : Question ${qNum} sur ${totalCount} ---
Énoncé : ${qStatement}
${optsText ? `Propositions :\n${optsText}` : 'Type : Question ouverte (CROQ)'}
${userAnsText !== 'Non renseignée' ? `Réponse fournie par l'étudiant : ${userAnsText} ${evalData ? (evalData.isCorrect ? '(Validée ✅)' : '(Inexacte ❌)') : ''}` : ''}
Bonne(s) réponse(s) officielle(s) : ${correctText}
Explication : ${expText}
`);
  });

  if (curIdx + 1 < totalCount) {
    lines.push(`\n[Note pédagogique : Le cas comporte ${totalCount} questions au total. L'étudiant est actuellement à l'étape ${curNum}/${totalCount}. Ne spoile pas les questions suivantes ${curNum + 1} à ${totalCount} sauf si l'étudiant pose une question directe sur la stratégie thérapeutique globale.]`);
  }

  return {
    isClinicalCase: true,
    casePrefix,
    caseStatement,
    currentNum: curNum,
    totalCount,
    chronologySummary: lines.join('\n')
  };
}

function updateClinicalUncleanedBadge(qOrSubQuestions) {
  const badge = document.getElementById('clinical-uncleaned-badge');
  const badgeText = document.getElementById('clinical-uncleaned-text');
  if (!badge || !badgeText) return;

  const subQuestions = Array.isArray(qOrSubQuestions)
    ? qOrSubQuestions
    : getClinicalCaseSubQuestions(qOrSubQuestions);
  const totalCount = subQuestions.length;

  if (totalCount > 1 && !appState.isClinicalRunActive) {
    const uncleanedCount = subQuestions.filter(sq => !(queueEngine?.stats?.[sq.uid]?.done)).length;
    badgeText.textContent = `${uncleanedCount}/${totalCount} à nettoyer`;
    badge.classList.toggle('is-all-cleaned', uncleanedCount === 0);
    badge.disabled = uncleanedCount === 0;
    badge.title = uncleanedCount === 0
      ? `Toutes les questions de ce cas clinique sont nettoyées (0/${totalCount} restante)`
      : `Lancer uniquement les ${uncleanedCount} question(s) à nettoyer sur ${totalCount} (les déjà nettoyées apparaîtront avec leur réponse)`;
    badge.style.display = 'inline-flex';
  } else {
    badge.style.display = 'none';
  }
}

function updateClinicalCaseUI(q) {
  const clinicalBox = document.getElementById('arena-clinical-case');
  const clinicalText = document.getElementById('arena-clinical-case-text');
  const subBadge = document.getElementById('arena-subquestion-badge');
  const subBadgeText = document.getElementById('arena-subquestion-badge-text');
  const btnAccordion = document.getElementById('btn-toggle-clinical-questions');
  const btnAccordionText = document.getElementById('btn-toggle-clinical-text');
  const accordionContainer = document.getElementById('arena-clinical-questions-accordion');

  appState.isClinicalAccordionOpen = false;
  if (btnAccordion) btnAccordion.classList.remove('is-open');
  if (accordionContainer) {
    accordionContainer.style.display = 'none';
    accordionContainer.innerHTML = '';
  }

  if (q && q.clinical_case && q.clinical_case.trim()) {
    if (clinicalText) clinicalText.innerHTML = formatMedicalContent(q.clinical_case.trim());
    if (clinicalBox) clinicalBox.style.display = 'block';

    const subQuestions = getClinicalCaseSubQuestions(q);
    const totalCount = subQuestions.length;

    const idParts = String(q.id || '').split('.');
    const caseNum = idParts.length > 1 ? idParts[0] : null;
    let subIdx = idParts.length > 1 ? parseInt(idParts[1], 10) : null;

    if ((subIdx === null || isNaN(subIdx)) && totalCount > 0) {
      const foundIdx = subQuestions.findIndex(sq => sq.uid === q.uid || sq.id === q.id);
      if (foundIdx !== -1) subIdx = foundIdx + 1;
    }

    if (subBadge && subBadgeText) {
      if (subIdx !== null && totalCount > 0) {
        const caseLabel = caseNum ? `Cas Clinique ${caseNum}` : 'Cas Clinique';
        subBadgeText.textContent = `${caseLabel} • Question ${subIdx}/${totalCount}`;
        subBadge.style.display = 'inline-flex';
      } else if (caseNum) {
        subBadgeText.textContent = `Cas Clinique ${caseNum}`;
        subBadge.style.display = 'inline-flex';
      } else {
        subBadge.style.display = 'none';
      }
    }

    if (btnAccordion && btnAccordionText) {
      if (totalCount > 1) {
        btnAccordion.style.display = 'inline-flex';
        btnAccordionText.textContent = `Voir les ${totalCount} questions du cas`;
      } else {
        btnAccordion.style.display = 'none';
      }
    }

    const btnStartCase = document.getElementById('btn-start-clinical-case');
    const btnStartCaseText = document.getElementById('btn-start-clinical-text');
    if (btnStartCase && btnStartCaseText) {
      if (totalCount > 1 && !appState.isClinicalRunActive) {
        btnStartCase.style.display = 'inline-flex';
        btnStartCaseText.textContent = `Résoudre le cas complet (${totalCount} Q)`;
      } else {
        btnStartCase.style.display = 'none';
      }
    }
    updateClinicalUncleanedBadge(subQuestions);
  } else {
    if (clinicalBox) clinicalBox.style.display = 'none';
    if (subBadge) subBadge.style.display = 'none';
    if (btnAccordion) btnAccordion.style.display = 'none';
    const btnStartCase = document.getElementById('btn-start-clinical-case');
    if (btnStartCase) btnStartCase.style.display = 'none';
    const uncleanedBadge = document.getElementById('clinical-uncleaned-badge');
    if (uncleanedBadge) uncleanedBadge.style.display = 'none';
  }
}

window.toggleClinicalQuestionsAccordion = function() {
  const currentQ = getEffectiveArenaQuestion();
  if (!currentQ || !currentQ.clinical_case) return;

  const accordionContainer = document.getElementById('arena-clinical-questions-accordion');
  const btnAccordion = document.getElementById('btn-toggle-clinical-questions');
  const btnAccordionText = document.getElementById('btn-toggle-clinical-text');
  if (!accordionContainer) return;

  appState.isClinicalAccordionOpen = !appState.isClinicalAccordionOpen;

  if (appState.isClinicalAccordionOpen) {
    const subQuestions = getClinicalCaseSubQuestions(currentQ);
    const totalCount = subQuestions.length;

    if (btnAccordion) btnAccordion.classList.add('is-open');
    if (btnAccordionText) btnAccordionText.textContent = `Masquer les questions (${totalCount})`;

    let html = '';
    subQuestions.forEach((sq, idx) => {
      const isCurrent = (sq.uid === currentQ.uid || sq.id === currentQ.id);
      const qNum = idx + 1;
      const opts = sq.options || [];

      let optionsHtml = '';
      if (sq.is_croq) {
        optionsHtml = `
          <div class="clinical-accordion-opt">
            <span class="clinical-accordion-opt-letter">📝</span>
            <span style="font-style:italic;color:var(--cyan);">Question à Réponse Ouverte et Courte (CROQ)</span>
          </div>
        `;
      } else if (opts.length > 0) {
        optionsHtml = `
          <div class="clinical-accordion-options">
            ${opts.map((opt, oIdx) => {
              const letter = opt.letter || String.fromCharCode(65 + oIdx);
              return `
                <div class="clinical-accordion-opt">
                  <span class="clinical-accordion-opt-letter">${escapeHtml(letter)}.</span>
                  <span class="clinical-accordion-opt-text">${parseMarkdownInline(opt.text || '')}</span>
                </div>
              `;
            }).join('')}
          </div>
        `;
      }

      html += `
        <div class="clinical-accordion-item ${isCurrent ? 'is-current' : ''}">
          <div class="clinical-accordion-header">
            <span class="clinical-accordion-qnum">
              <i data-lucide="help-circle" style="width:13px;height:13px;"></i>
              Question ${qNum} / ${totalCount}
            </span>
            ${isCurrent ? '<span class="clinical-accordion-tag-current">Question en cours</span>' : ''}
          </div>
          <div class="clinical-accordion-text">
            ${formatMedicalContent(sq.question || sq.statement)}
          </div>
          ${optionsHtml}
        </div>
      `;
    });

    accordionContainer.innerHTML = html;
    accordionContainer.style.display = 'flex';
    refreshLucide(accordionContainer);
  } else {
    const subQuestions = getClinicalCaseSubQuestions(currentQ);
    if (btnAccordion) btnAccordion.classList.remove('is-open');
    if (btnAccordionText) btnAccordionText.textContent = `Voir les ${subQuestions.length} questions du cas`;
    accordionContainer.style.display = 'none';
    accordionContainer.innerHTML = '';
  }
};

/**
 * Return canonical official answer string for a sub-question.
 */
function getOfficialCorrectText(sq) {
  if (!sq) return '';
  if (sq.is_croq) return sq.croq_answer || '';
  return (sq.options || []).filter(o => o.is_correct).map(o => o.letter).join(', ');
}

/**
 * Check whether a sub-question has a user-entered answer.
 */
function isSubQuestionAnswered(sq, ans) {
  if (!ans || !sq) return false;
  if (sq.is_croq) return Boolean(ans.croqText);
  return Boolean(ans.selectedLetters && ans.selectedLetters.length > 0);
}

function updateClinicalRunBarUI() {
  const bar = document.getElementById('arena-clinical-run-bar');
  const track = document.getElementById('arena-clinical-progress-track');
  const fill = document.getElementById('arena-clinical-progress-fill');
  const titleText = document.getElementById('clinical-run-title-text');
  const counterText = document.getElementById('clinical-run-step-counter');
  const btnSeq = document.getElementById('btn-mode-sequential');
  const btnScroll = document.getElementById('btn-mode-scroll');
  const btnStartCase = document.getElementById('btn-start-clinical-case');
  const btnSnooze = document.getElementById('btn-snooze-question');

  if (!appState.isClinicalRunActive || !appState.clinicalRunState) {
    if (bar) bar.style.display = 'none';
    if (track) track.style.display = 'none';
    if (btnSnooze) btnSnooze.style.display = 'inline-flex';
    return;
  }

  if (bar) bar.style.display = 'flex';
  if (track) track.style.display = 'block';
  if (btnStartCase) btnStartCase.style.display = 'none';
  const uncleanedBadge = document.getElementById('clinical-uncleaned-badge');
  if (uncleanedBadge) uncleanedBadge.style.display = 'none';
  if (btnSnooze) btnSnooze.style.display = 'none';

  const runState = appState.clinicalRunState;
  const total = runState.subQuestions.length;
  const targetCount = runState.onlyUncleaned && Array.isArray(runState.targetUids)
    ? runState.targetUids.length
    : total;

  if (titleText) {
    titleText.textContent = runState.onlyUncleaned
      ? `Cas Clinique ${runState.casePrefix} • ${targetCount} Q à nettoyer / ${total}`
      : `Cas Clinique ${runState.casePrefix} (${total} Q)`;
  }

  if (btnSeq && btnScroll) {
    btnSeq.classList.toggle('active', runState.mode === 'sequential');
    btnScroll.classList.toggle('active', runState.mode === 'scroll');
  }

  if (runState.mode === 'sequential') {
    const cur = runState.currentIndex + 1;
    const curSubQ = runState.subQuestions[runState.currentIndex];
    const isPreCleaned = !!(curSubQ && runState.cardEvaluations?.[curSubQ.uid]?.isPreCleaned);
    if (counterText) {
      counterText.textContent = isPreCleaned
        ? `Question ${cur} / ${total} • Déjà nettoyée`
        : `Question ${cur} / ${total}`;
    }
    const pct = Math.round((cur / total) * 100);
    if (fill) fill.style.width = `${pct}%`;
  } else if (runState.onlyUncleaned) {
    const targetSet = new Set(runState.targetUids || []);
    const answeredTargetCount = runState.subQuestions.filter(
      sq => targetSet.has(sq.uid) && isSubQuestionAnswered(sq, runState.userAnswers[sq.uid])
    ).length;
    if (counterText) counterText.textContent = `${answeredTargetCount} / ${targetCount} à nettoyer répondue(s)`;
    const pct = targetCount > 0 ? Math.round((answeredTargetCount / targetCount) * 100) : 100;
    if (fill) fill.style.width = `${pct}%`;
  } else {
    const answeredCount = Object.keys(runState.userAnswers).length;
    if (counterText) counterText.textContent = `${answeredCount} / ${total} répondue(s)`;
    const pct = Math.round((answeredCount / total) * 100);
    if (fill) fill.style.width = `${pct}%`;
  }

  refreshLucide(bar);
}

/**
 * Shared launcher for full clinical case runs and filtered uncleaned-only runs.
 */
function launchClinicalCaseRun({ onlyUncleaned = false } = {}) {
  const currentQ = getEffectiveArenaQuestion();
  if (!currentQ || !currentQ.clinical_case) return;

  const subQuestions = getClinicalCaseSubQuestions(currentQ);
  if (!subQuestions || subQuestions.length === 0) return;

  let targetUids = subQuestions.map(sq => sq.uid);
  let cleanedUids = [];
  let startIndex = 0;
  const cardEvaluations = {};

  if (onlyUncleaned) {
    targetUids = subQuestions
      .filter(sq => !(queueEngine?.stats?.[sq.uid]?.done))
      .map(sq => sq.uid);

    if (targetUids.length === 0) {
      showAppToast('Toutes les questions de ce cas clinique sont déjà nettoyées !', { type: 'info' });
      return;
    }

    const targetSet = new Set(targetUids);
    cleanedUids = subQuestions.filter(sq => !targetSet.has(sq.uid)).map(sq => sq.uid);
    const firstUncleanedIdx = subQuestions.findIndex(sq => targetSet.has(sq.uid));
    startIndex = firstUncleanedIdx >= 0 ? firstUncleanedIdx : 0;

    subQuestions.forEach(sq => {
      if (!targetSet.has(sq.uid)) {
        const correctText = getOfficialCorrectText(sq);
        cardEvaluations[sq.uid] = {
          isEvaluated: true,
          isCorrect: true,
          isPreCleaned: true,
          score: null,
          feedback: '',
          userText: correctText,
          correctText
        };
      }
    });
  }

  const idParts = String(currentQ.id || '').split('.');
  const casePrefix = idParts.length > 1 ? idParts[0] : (currentQ.id || '1');

  appState.isClinicalAccordionOpen = false;
  const accordionContainer = document.getElementById('arena-clinical-questions-accordion');
  const btnAccordion = document.getElementById('btn-toggle-clinical-questions');
  if (btnAccordion) btnAccordion.classList.remove('is-open');
  if (accordionContainer) accordionContainer.style.display = 'none';

  const preferredMode = getClinicalModePreference();
  const modCtx = resolveAiModuleContext(currentQ);
  appState.isClinicalRunActive = true;
  appState.clinicalRunState = {
    casePrefix,
    caseStatement: currentQ.clinical_case.trim(),
    chapterId: currentQ.chapterId || null,
    chapterTitle: currentQ.chapterTitle || modCtx.defaultChapter,
    subQuestions,
    currentIndex: startIndex,
    mode: preferredMode,
    onlyUncleaned,
    targetUids,
    cleanedUids,
    userAnswers: {},
    cardEvaluations,
    startTime: Date.now()
  };

  const targetUidSet = new Set(targetUids);
  if (appState.selectedOptionIds.size > 0 && appState.currentQuestion && (!onlyUncleaned || targetUidSet.has(appState.currentQuestion.uid))) {
    const letters = [];
    document.querySelectorAll('.option-item.selected').forEach(el => {
      letters.push(el.dataset.letter);
    });
    if (letters.length > 0) {
      appState.clinicalRunState.userAnswers[appState.currentQuestion.uid] = {
        selectedLetters: letters.sort(),
        isCroq: false,
        croqText: ''
      };
    }
  }

  updateClinicalRunBarUI();

  if (appState.clinicalRunState.mode === 'scroll') {
    renderClinicalScrollView();
  } else {
    renderClinicalSequentialView();
  }

  const arenaEl = document.getElementById('view-arena');
  if (arenaEl) arenaEl.scrollIntoView({ behavior: 'auto', block: 'start' });
}

window.startClinicalCaseRun = function() {
  launchClinicalCaseRun({ onlyUncleaned: false });
};

window.startClinicalUncleanedRun = function() {
  launchClinicalCaseRun({ onlyUncleaned: true });
};

window.switchClinicalRunMode = function(newMode) {
  if (!appState.isClinicalRunActive || !appState.clinicalRunState) return;
  if (appState.clinicalRunState.mode === newMode) return;

  if (appState.clinicalRunState.mode === 'sequential') {
    saveSequentialCurrentQuestionState();
  }

  appState.clinicalRunState.mode = newMode;
  setClinicalModePreference(newMode);
  updateClinicalRunBarUI();

  if (newMode === 'scroll') {
    renderClinicalScrollView();
  } else {
    renderClinicalSequentialView();
  }
};

function saveSequentialCurrentQuestionState() {
  const runState = appState.clinicalRunState;
  if (!runState) return;
  const subQ = runState.subQuestions[runState.currentIndex];
  if (!subQ) return;
  if (runState.cardEvaluations?.[subQ.uid]?.isPreCleaned) return;

  if (subQ.is_croq) {
    const val = document.getElementById('arena-croq-input')?.value?.trim() || '';
    if (val) {
      runState.userAnswers[subQ.uid] = {
        selectedLetters: [],
        isCroq: true,
        croqText: val
      };
    }
  } else {
    const letters = [];
    document.querySelectorAll('.option-item.selected').forEach(el => {
      letters.push(el.dataset.letter);
    });
    if (letters.length > 0) {
      runState.userAnswers[subQ.uid] = {
        selectedLetters: letters.sort(),
        isCroq: false,
        croqText: ''
      };
    }
  }
}

function updateSequentialActionButtons(curNum, total) {
  const defaultActions = document.getElementById('arena-default-actions');
  const runState = appState.clinicalRunState;
  if (!defaultActions || !runState) return;

  let stepperBar = document.getElementById('arena-clinical-sequential-stepper');
  if (!stepperBar) {
    stepperBar = document.createElement('div');
    stepperBar.id = 'arena-clinical-sequential-stepper';
    stepperBar.className = 'clinical-sequential-stepper-wrap';
    stepperBar.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px;width:100%;';
    defaultActions.parentNode.insertBefore(stepperBar, defaultActions);
  }
  stepperBar.style.display = 'flex';

  const isFirst = curNum === 1;
  const isLast = curNum === total;

  stepperBar.innerHTML = `
    <button type="button" class="btn-secondary" id="btn-clinical-prev-q" style="padding:8px 16px;font-size:0.78rem;gap:6px;" ${isFirst ? 'disabled' : ''} onclick="window.navClinicalSequentialStep(-1)">
      <i data-lucide="chevron-left" style="width:14px;height:14px;"></i>
      <span>Précédente</span>
    </button>
    <div style="font-size:0.8rem;font-weight:700;color:var(--text-muted);font-family:var(--font-heading);">
      ${curNum} / ${total}
    </div>
    <button type="button" class="btn-secondary" id="btn-clinical-next-q" style="padding:8px 16px;font-size:0.78rem;gap:6px;" ${isLast ? 'disabled' : ''} onclick="window.navClinicalSequentialStep(1)">
      <span>Suivante</span>
      <i data-lucide="chevron-right" style="width:14px;height:14px;"></i>
    </button>
  `;

  const subQ = runState.subQuestions[runState.currentIndex];
  const evalData = runState.cardEvaluations ? runState.cardEvaluations[subQ?.uid] : null;
  const isAlreadyEvaluated = !!evalData;

  const btnSubmitAnswer = document.getElementById('btn-submit-answer');
  const btnSubmitCroq = document.getElementById('btn-submit-croq');
  const btnClinicalSave = document.getElementById('btn-clinical-save-next');
  const btnClinicalSaveText = document.getElementById('btn-clinical-save-text');

  if (btnClinicalSave) {
    if (isAlreadyEvaluated) {
      btnClinicalSave.style.display = 'none';
    } else {
      btnClinicalSave.style.display = 'inline-flex';
      const saveText = isLast ? 'Enregistrer & Bilan' : 'Enregistrer & Suivant';
      if (btnClinicalSaveText) btnClinicalSaveText.textContent = saveText;
      btnClinicalSave.title = isLast ? 'Enregistrer sans corriger et voir le bilan' : 'Enregistrer sans corriger et passer à la suivante';

      if (subQ?.is_croq) {
        const croqVal = document.getElementById('arena-croq-input')?.value?.trim() || '';
        btnClinicalSave.disabled = !croqVal;
      } else {
        btnClinicalSave.disabled = appState.selectedOptionIds.size === 0;
      }
    }
  }

  if (isAlreadyEvaluated) {
    const nextBtnText = isLast ? '🏁 Voir le Bilan Final' : 'Question suivante ➔';
    if (btnSubmitAnswer) {
      const span = btnSubmitAnswer.querySelector('span');
      if (span) span.textContent = nextBtnText;
      btnSubmitAnswer.disabled = false;
    }
    if (btnSubmitCroq) {
      const span = btnSubmitCroq.querySelector('span');
      if (span) span.textContent = nextBtnText;
      btnSubmitCroq.disabled = false;
    }
  } else {
    if (btnSubmitAnswer) {
      const span = btnSubmitAnswer.querySelector('span');
      if (span) span.textContent = 'Vérifier la réponse';
      btnSubmitAnswer.disabled = appState.selectedOptionIds.size === 0;
    }
    if (btnSubmitCroq) {
      const span = btnSubmitCroq.querySelector('span');
      if (span) span.textContent = 'Évaluer par IA (Gemini)';
      const croqVal = document.getElementById('arena-croq-input')?.value?.trim() || '';
      btnSubmitCroq.disabled = !croqVal;
    }
  }

  refreshLucide(stepperBar);
  if (btnClinicalSave) refreshLucide(btnClinicalSave);
}

window.navClinicalSequentialStep = function(delta) {
  if (!appState.isClinicalRunActive || !appState.clinicalRunState) return;
  saveSequentialCurrentQuestionState();
  const nextIdx = appState.clinicalRunState.currentIndex + delta;
  if (nextIdx >= 0 && nextIdx < appState.clinicalRunState.subQuestions.length) {
    appState.clinicalRunState.currentIndex = nextIdx;
    renderClinicalSequentialView();
  }
};

window.saveAndAdvanceSequentialClinicalQuestion = function() {
  if (!appState.isClinicalRunActive || !appState.clinicalRunState || appState.clinicalRunState.mode !== 'sequential') return;
  saveSequentialCurrentQuestionState();

  const isLast = appState.clinicalRunState.currentIndex === appState.clinicalRunState.subQuestions.length - 1;
  if (isLast) {
    window.validateAllClinicalSubQuestions();
  } else {
    appState.clinicalRunState.currentIndex++;
    renderClinicalSequentialView();
  }
};

function renderClinicalExplanationArea(subQ, isCorrect, correctLettersStr = '') {
  const expBox = document.getElementById('arena-explanation-box');
  const expText = document.getElementById('arena-explanation-text');
  if (!expBox || !expText) return;

  const evalData = appState.clinicalRunState?.cardEvaluations ? appState.clinicalRunState.cardEvaluations[subQ.uid] : null;
  const isPreCleaned = !!evalData?.isPreCleaned;
  const correctStr = correctLettersStr || getOfficialCorrectText(subQ);
  let statusHeader;
  if (isPreCleaned) {
    const label = subQ.is_croq
      ? 'Question déjà nettoyée — Réponse attendue'
      : `Question déjà nettoyée — Réponse officielle (${escapeHtml(correctStr)})`;
    statusHeader = `<div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;color:#6ee7b7;font-weight:800;font-family:var(--font-heading);font-size:0.95rem;">
         <i data-lucide="check-circle-2" style="width:18px;height:18px;"></i>
         <span>${label}</span>
       </div>`;
  } else {
    statusHeader = isCorrect
      ? `<div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;color:#22c55e;font-weight:800;font-family:var(--font-heading);font-size:0.95rem;">
           <i data-lucide="check-circle" style="width:18px;height:18px;"></i>
           <span>Bonne réponse !</span>
         </div>`
      : `<div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;color:#ef4444;font-weight:800;font-family:var(--font-heading);font-size:0.95rem;">
           <i data-lucide="x-circle" style="width:18px;height:18px;"></i>
           <span>Réponse incorrecte (Bonne(s) réponse(s) : <strong>${escapeHtml(correctStr)}</strong>)</span>
         </div>`;
  }

  const hasOfficial = subQ.explanation && subQ.explanation.trim().length > 0;
  let expContent = '';
  if (hasOfficial) {
    expContent = `<div style="margin-bottom:10px;">${formatMedicalContent(subQ.explanation.trim())}</div>`;
  } else {
    expContent = `
      <div style="margin-bottom:10px;padding:10px 12px;background:rgba(255,255,255,0.03);border-radius:8px;border-left:3px solid var(--amber);">
        <div style="font-size:0.83rem;color:var(--text-muted);display:flex;align-items:center;gap:6px;">
          <i data-lucide="alert-circle" style="width:15px;height:15px;color:var(--amber);flex-shrink:0;"></i>
          <span><strong>Explication officielle manquante :</strong> Aucune justification n'est fournie dans la base pour cette question.</span>
        </div>
      </div>
    `;
  }

  let croqExtraHtml = '';
  if (subQ.is_croq) {
    const evalData = appState.clinicalRunState?.cardEvaluations ? appState.clinicalRunState.cardEvaluations[subQ.uid] : null;
    if (evalData) {
      if (evalData.feedback) {
        croqExtraHtml += `<div style="margin: 8px 0; padding: 10px; background: rgba(255,255,255,0.04); border-radius: 8px; font-size: 0.88rem; border-left: 3px solid var(--purple);"><strong>Feedback IA :</strong> ${escapeHtml(evalData.feedback)}</div>`;
      }
      if (subQ.croq_answer) {
        croqExtraHtml += `<div style="margin: 8px 0; font-size: 0.88rem; color: var(--text-muted);"><strong>Réponse attendue :</strong> ${escapeHtml(subQ.croq_answer)}</div>`;
      }
    }
  }

  const savedAi = getSavedAiExplanation(subQ.uid, subQ);
  let aiBtnHtml = '';
  if (!savedAi || !savedAi.note) {
    aiBtnHtml = `
      <div style="margin-top:12px;padding-top:10px;border-top:1px solid rgba(255,255,255,0.08);display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
        <div style="font-size:0.8rem;color:var(--text-muted);display:flex;align-items:center;gap:6px;">
          <i data-lucide="sparkles" style="width:14px;height:14px;color:var(--cyan);"></i>
          <span>${hasOfficial ? "Besoin d'un raisonnement plus poussé ?" : 'Explication détaillée manquante :'}</span>
        </div>
        <button type="button" class="btn-ask-arena-ai" id="btn-gen-clinical-subq-ai" onclick="window.requestClinicalSubQuestionAiExplanation()" style="padding:8px 16px;font-size:0.82rem;gap:6px;background:linear-gradient(135deg,rgba(0,212,255,0.18),rgba(147,51,234,0.22));border:1px solid var(--cyan);border-radius:8px;color:#ffffff;cursor:pointer;display:inline-flex;align-items:center;font-weight:700;">
          <i data-lucide="sparkles" style="width:13px;height:13px;color:var(--cyan);"></i>
          <span>${hasOfficial ? "Approfondir avec l'explication IA (Gemini Flash)" : "Générer l'explication IA (Gemini Flash)"}</span>
        </button>
      </div>
    `;
  } else {
    aiBtnHtml = `
      <div style="margin-top:10px;padding-top:8px;border-top:1px solid rgba(255,255,255,0.08);display:flex;align-items:center;justify-content:space-between;font-size:0.8rem;color:var(--cyan);">
        <span style="display:flex;align-items:center;gap:6px;">
          <i data-lucide="check-check" style="width:14px;height:14px;"></i> Explication IA complète disponible ci-dessous
        </span>
        <button type="button" onclick="window.requestClinicalSubQuestionAiExplanation(true)" style="background:none;border:none;color:var(--text-muted);cursor:pointer;font-size:0.75rem;display:flex;align-items:center;gap:4px;">
          <i data-lucide="rotate-cw" style="width:12px;height:12px;"></i> Régénérer
        </button>
      </div>
    `;
  }

  expText.innerHTML = statusHeader + expContent + croqExtraHtml + aiBtnHtml;
  expBox.style.display = 'flex';

  renderArenaAiExplanation(subQ);
  refreshLucide(expBox);
}

window.requestClinicalSubQuestionAiExplanation = async function(forceRegen = false) {
  const runState = appState.clinicalRunState;
  if (!runState) return;
  const subQ = runState.subQuestions[runState.currentIndex];
  if (!subQ) return;
  const targetUid = subQ.uid;

  if (forceRegen) {
    delete appState.aiExplanationsCache[targetUid];
    try {
      localStorage.setItem(getAiCacheKey(), JSON.stringify(appState.aiExplanationsCache));
    } catch {}
    queueEngine.deleteReasoningNotesByQuestionUid(targetUid);
  }

  const aiBox = document.getElementById('arena-ai-explanation-box');
  const aiTextEl = document.getElementById('arena-ai-explanation-text');
  const modelTag = document.getElementById('arena-ai-model-tag');
  const regenBtn = document.getElementById('btn-arena-ai-regenerate');

  if (aiBox && aiTextEl) {
    aiBox.style.display = 'flex';
    if (regenBtn) regenBtn.style.display = 'none';
    aiTextEl.innerHTML = `
      <div class="reasoning-loader-wrap" style="padding:16px;text-align:center;">
        <i data-lucide="sparkles" class="spin" style="width:20px;height:20px;color:var(--cyan);margin-bottom:8px;"></i>
        <div style="font-size:0.88rem;color:var(--cyan);font-weight:600;">Génération de l'explication clinique IA complète (Gemini Flash)...</div>
        <div style="font-size:0.75rem;color:var(--text-dim);margin-top:4px;">Analyse du cas clinique complet, justification proposition par proposition et mémo concours.</div>
      </div>
    `;
    refreshLucide(aiBox);
    aiBox.scrollIntoView({ behavior: 'auto', block: 'nearest' });
  }

  const btnGen = document.getElementById('btn-gen-clinical-subq-ai');
  if (btnGen) {
    btnGen.disabled = true;
    btnGen.innerHTML = `<i data-lucide="loader" class="spin" style="width:14px;height:14px;"></i> <span>Génération IA en cours...</span>`;
    refreshLucide(btnGen);
  }

  try {
    const clinicalContext = buildClinicalCaseContext(subQ);
    const ans = runState.userAnswers[subQ.uid];
    const isCroq = !!subQ.is_croq;
    const selectedLetters = isCroq ? [] : (ans?.selectedLetters || []);
    const studentCroq = isCroq ? (ans?.croqText || '') : '';

    const reasoningObj = await geminiService.generateReasoningNote(
      subQ,
      selectedLetters,
      isCroq,
      studentCroq,
      clinicalContext
    );

    saveAiExplanationForQuestion(targetUid, reasoningObj.note, reasoningObj.modelUsed, subQ);
    if (runState.cardEvaluations && runState.cardEvaluations[targetUid]) {
      runState.cardEvaluations[targetUid].aiReasoning = reasoningObj.note;
    }

    const currentSubQ = runState.subQuestions[runState.currentIndex];
    if (currentSubQ && currentSubQ.uid === targetUid) {
      if (aiTextEl) aiTextEl.innerHTML = formatReasoningNote(reasoningObj.note);
      if (modelTag) modelTag.textContent = reasoningObj.modelUsed;
      if (regenBtn) {
        regenBtn.style.display = 'inline-flex';
        regenBtn.onclick = () => window.requestClinicalSubQuestionAiExplanation(true);
      }
      refreshLucide(aiBox);

      const evalData = runState.cardEvaluations[targetUid];
      renderClinicalExplanationArea(subQ, evalData ? evalData.isCorrect : true);
    }
  } catch (err) {
    console.error('Error generating clinical sub-question AI explanation:', err);
    if (aiTextEl) {
      aiTextEl.innerHTML = `
        <div style="color:var(--rose);padding:12px;font-size:0.85rem;">
          ⚠️ Erreur de génération : ${escapeHtml(err.message || 'Problème de connexion')}
          <div style="margin-top:8px;display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn-ask-arena-ai" onclick="window.requestClinicalSubQuestionAiExplanation(true)">Réessayer</button>
          </div>
        </div>
      `;
      refreshLucide(aiBox);
    }
    if (btnGen) {
      btnGen.disabled = false;
      btnGen.innerHTML = `<i data-lucide="sparkles" style="width:13px;height:13px;"></i> <span>Réessayer la génération IA</span>`;
      refreshLucide(btnGen);
    }
  }
};

window.requestClinicalCardAiExplanation = async function(idx, forceRegen = false) {
  if (!appState.isClinicalRunActive || !appState.clinicalRunState) return;
  const runState = appState.clinicalRunState;
  const subQ = runState.subQuestions[idx];
  if (!subQ) return;
  const targetUid = subQ.uid;

  if (forceRegen) {
    delete appState.aiExplanationsCache[targetUid];
    try {
      localStorage.setItem(getAiCacheKey(), JSON.stringify(appState.aiExplanationsCache));
    } catch {}
    queueEngine.deleteReasoningNotesByQuestionUid(targetUid);
  }

  const btn = document.getElementById(`btn-card-ai-exp-${idx}`);
  if (btn) {
    btn.disabled = true;
    btn.innerHTML = `<i data-lucide="loader" class="spin" style="width:12px;height:12px;"></i> <span>Génération IA en cours...</span>`;
    refreshLucide(btn);
  }

  try {
    const clinicalContext = buildClinicalCaseContext(subQ);
    const ans = runState.userAnswers[subQ.uid];
    const isCroq = !!subQ.is_croq;
    const selectedLetters = isCroq ? [] : (ans?.selectedLetters || []);
    const studentCroq = isCroq ? (ans?.croqText || '') : '';

    const reasoningObj = await geminiService.generateReasoningNote(
      subQ,
      selectedLetters,
      isCroq,
      studentCroq,
      clinicalContext
    );

    saveAiExplanationForQuestion(targetUid, reasoningObj.note, reasoningObj.modelUsed, subQ);
    if (runState.cardEvaluations && runState.cardEvaluations[targetUid]) {
      runState.cardEvaluations[targetUid].aiReasoning = reasoningObj.note;
    }

    renderClinicalScrollView();
  } catch (err) {
    console.error('Error generating card AI explanation:', err);
    showAppToast(`⚠️ Erreur lors de la génération de l'explication IA : ${err.message || 'Problème de connexion'}`, { type: 'error' });
    if (btn) {
      btn.disabled = false;
      btn.innerHTML = `<i data-lucide="sparkles" style="width:12px;height:12px;"></i> <span>Réessayer la génération IA</span>`;
      refreshLucide(btn);
    }
  }
};

function verifySequentialSubQuestion(subQ) {
  const runState = appState.clinicalRunState;
  if (!subQ || !runState) return;
  saveSequentialCurrentQuestionState();

  const ans = runState.userAnswers[subQ.uid] || { selectedLetters: [], isCroq: false, croqText: '' };
  const userLetters = (ans.selectedLetters || []).slice().sort();

  const correctOptions = (subQ.options || []).filter(o => o.is_correct);
  const correctLetters = correctOptions.map(o => o.letter).sort();

  const isCorrect = userLetters.length > 0 &&
    correctLetters.length === userLetters.length &&
    correctLetters.every((l, idx) => l === userLetters[idx]);

  runState.cardEvaluations[subQ.uid] = {
    isEvaluated: true,
    isCorrect,
    score: isCorrect ? 100 : 0,
    feedback: isCorrect ? 'Excellente réponse !' : 'Réponse inexacte.',
    userText: userLetters.join(', ') || 'Aucune',
    correctText: correctLetters.join(', ')
  };

  document.querySelectorAll('.option-item').forEach(el => {
    const letter = el.dataset.letter;
    const isSelected = userLetters.includes(letter);
    const isCor = correctLetters.includes(letter);

    el.classList.remove('selected');
    if (isSelected && !isCor) {
      el.classList.add('wrong-highlight');
    } else if (isCor) {
      el.classList.add('correct-highlight');
    }
  });

  const optionsContainer = document.getElementById('arena-options-container');
  if (optionsContainer) optionsContainer.style.pointerEvents = 'none';

  renderClinicalExplanationArea(subQ, isCorrect, correctLetters.join(', '));

  const total = runState.subQuestions.length;
  const curNum = runState.currentIndex + 1;
  updateSequentialActionButtons(curNum, total);
  refreshLucide();
}

async function verifySequentialCroqSubQuestion(subQ) {
  const runState = appState.clinicalRunState;
  if (!subQ || !runState) return;
  saveSequentialCurrentQuestionState();

  const ans = runState.userAnswers[subQ.uid];
  const userInput = ans ? ans.croqText : '';
  if (!userInput) {
    showAppToast('Veuillez saisir votre réponse avant de vérifier.', { type: 'warning' });
    return;
  }

  const btnSubmitCroq = document.getElementById('btn-submit-croq');
  if (btnSubmitCroq) {
    btnSubmitCroq.disabled = true;
    btnSubmitCroq.innerHTML = `<i data-lucide="loader" class="spin"></i> <span>Évaluation IA en cours...</span>`;
    refreshLucide(btnSubmitCroq);
  }

  let isCorrect = false;
  let score = null;
  let feedback = '';

  try {
    const evalResult = await geminiService.evaluateCroq(
      subQ.question || subQ.statement,
      runState.caseStatement,
      subQ.croq_answer,
      userInput,
      subQ
    );
    score = evalResult.score;
    feedback = evalResult.feedback;
    isCorrect = evalResult.isValid && score >= 75;
  } catch (err) {
    console.error('Error evaluating sequential CROQ:', err);
    isCorrect = false;
    feedback = err.message && err.message.includes('API Gemini')
      ? err.message
      : 'Évaluation hors-ligne : réponse enregistrée.';
  }

  runState.cardEvaluations[subQ.uid] = {
    isEvaluated: true,
    isCorrect,
    score,
    feedback,
    userText: userInput,
    correctText: subQ.croq_answer
  };

  const croqInput = document.getElementById('arena-croq-input');
  if (croqInput) croqInput.disabled = true;

  renderClinicalExplanationArea(subQ, isCorrect);

  const total = runState.subQuestions.length;
  const curNum = runState.currentIndex + 1;
  updateSequentialActionButtons(curNum, total);
  refreshLucide();
}

function renderClinicalSequentialView() {
  const runState = appState.clinicalRunState;
  if (!appState.isClinicalRunActive || !runState) return;

  const scrollContainer = document.getElementById('arena-clinical-scroll-container');
  if (scrollContainer) scrollContainer.style.display = 'none';

  const optionsContainer = document.getElementById('arena-options-container');
  const croqContainer = document.getElementById('arena-croq-container');
  const defaultActions = document.getElementById('arena-default-actions');
  const successBanner = document.getElementById('arena-success-banner');
  const expBox = document.getElementById('arena-explanation-box');
  const aiBox = document.getElementById('arena-ai-explanation-box');
  const questionText = document.getElementById('arena-question-text');
  const mediaWrap = document.getElementById('arena-media-wrap');
  const subBadge = document.getElementById('arena-subquestion-badge');
  const subBadgeText = document.getElementById('arena-subquestion-badge-text');

  if (questionText) questionText.style.display = 'block';
  if (successBanner) successBanner.style.display = 'none';
  if (expBox) expBox.style.display = 'none';
  if (aiBox) aiBox.style.display = 'none';
  if (defaultActions) defaultActions.style.display = 'flex';

  const subQ = runState.subQuestions[runState.currentIndex];
  if (!subQ) return;

  appState.currentQuestion = subQ;

  const total = runState.subQuestions.length;
  const curNum = runState.currentIndex + 1;
  if (subBadge && subBadgeText) {
    subBadgeText.textContent = `Cas Clinique ${runState.casePrefix} • Question ${curNum}/${total}`;
    subBadge.style.display = 'inline-flex';
  }

  if (questionText) questionText.innerHTML = formatMedicalContent(subQ.question || subQ.statement);

  if (mediaWrap) {
    if (subQ.media_urls && subQ.media_urls.length > 0) {
      mediaWrap.innerHTML = renderQuestionMedia(subQ.media_urls);
      mediaWrap.style.display = 'block';
    } else {
      mediaWrap.innerHTML = '';
      mediaWrap.style.display = 'none';
    }
  }

  const savedAns = runState.userAnswers[subQ.uid];
  const evalData = runState.cardEvaluations ? runState.cardEvaluations[subQ.uid] : null;
  const isAlreadyEvaluated = !!evalData;
  const isPreCleaned = !!evalData?.isPreCleaned;

  appState.selectedOptionIds.clear();

  const btnSubmitAnswer = document.getElementById('btn-submit-answer');
  const btnSubmitCroq = document.getElementById('btn-submit-croq');
  const shortcutHint = document.getElementById('keyboard-shortcuts-hint');

  if (subQ.is_croq) {
    if (optionsContainer) optionsContainer.style.display = 'none';
    if (croqContainer) croqContainer.style.display = 'flex';
    const croqInput = document.getElementById('arena-croq-input');
    if (croqInput) {
      croqInput.value = isPreCleaned
        ? (subQ.croq_answer || 'Question déjà nettoyée')
        : (isAlreadyEvaluated ? (evalData.userText || '') : (savedAns ? savedAns.croqText : ''));
      croqInput.disabled = isAlreadyEvaluated;
      croqInput.oninput = () => {
        const hasText = croqInput.value.trim().length > 0;
        const btnSave = document.getElementById('btn-clinical-save-next');
        if (btnSave && !isAlreadyEvaluated) btnSave.disabled = !hasText;
        if (btnSubmitCroq && !isAlreadyEvaluated) btnSubmitCroq.disabled = !hasText;
      };
    }
    if (btnSubmitAnswer) btnSubmitAnswer.style.display = 'none';
    if (btnSubmitCroq) btnSubmitCroq.style.display = 'flex';
    if (shortcutHint) shortcutHint.textContent = isPreCleaned
      ? `Mode Cas Clinique Séquentiel • CROQ déjà nettoyée (${curNum}/${total})`
      : `Mode Cas Clinique Séquentiel • CROQ (${curNum}/${total})`;

    if (isAlreadyEvaluated) {
      renderClinicalExplanationArea(subQ, evalData.isCorrect);
    }
  } else {
    if (croqContainer) croqContainer.style.display = 'none';
    if (optionsContainer) {
      optionsContainer.style.display = 'flex';
      optionsContainer.style.pointerEvents = isAlreadyEvaluated ? 'none' : 'auto';
    }
    if (btnSubmitAnswer) btnSubmitAnswer.style.display = 'flex';
    if (btnSubmitCroq) btnSubmitCroq.style.display = 'none';
    if (shortcutHint) shortcutHint.textContent = isPreCleaned
      ? `Mode Cas Clinique Séquentiel • Question ${curNum}/${total} (déjà nettoyée)`
      : `Mode Cas Clinique Séquentiel • Question ${curNum}/${total}`;

    renderOptionsList(subQ.options || []);

    if (isAlreadyEvaluated) {
      const correctOptions = (subQ.options || []).filter(o => o.is_correct);
      const correctLetters = correctOptions.map(o => o.letter).sort();
      const userLetters = isPreCleaned ? [] : (savedAns?.selectedLetters || []).slice();

      document.querySelectorAll('.option-item').forEach(el => {
        const letter = el.dataset.letter;
        const isSelected = userLetters.includes(letter);
        const isCor = correctLetters.includes(letter);
        el.classList.remove('selected');
        if (isSelected && !isCor) {
          el.classList.add('wrong-highlight');
        } else if (isCor) {
          el.classList.add('correct-highlight');
        }
      });

      renderClinicalExplanationArea(subQ, evalData.isCorrect, correctLetters.join(', '));
    } else if (savedAns && savedAns.selectedLetters && savedAns.selectedLetters.length > 0) {
      document.querySelectorAll('.option-item').forEach(el => {
        if (savedAns.selectedLetters.includes(el.dataset.letter)) {
          appState.selectedOptionIds.add(el.dataset.optId);
          el.classList.add('selected');
        }
      });
    }
  }

  updateSequentialActionButtons(curNum, total);
  updateClinicalRunBarUI();
  refreshLucide();
}

function renderClinicalScrollView() {
  const runState = appState.clinicalRunState;
  if (!appState.isClinicalRunActive || !runState) return;

  const hideIds = [
    'arena-question-text',
    'arena-media-wrap',
    'arena-options-container',
    'arena-croq-container',
    'arena-default-actions',
    'arena-success-banner',
    'arena-explanation-box',
    'arena-ai-explanation-box',
    'arena-subquestion-badge',
    'arena-clinical-sequential-stepper'
  ];
  hideIds.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.style.display = 'none';
  });

  const scrollContainer = document.getElementById('arena-clinical-scroll-container');
  if (!scrollContainer) return;
  scrollContainer.style.display = 'flex';

  const total = runState.subQuestions.length;
  let cardsHtml = '';

  runState.subQuestions.forEach((sq, idx) => {
    const qNum = idx + 1;
    const savedAns = runState.userAnswers[sq.uid] || { selectedLetters: [], isCroq: !!sq.is_croq, croqText: '' };
    const evalData = runState.cardEvaluations[sq.uid] || null;
    const isPreCleaned = !!evalData?.isPreCleaned;

    let statusBadgeClass = 'unanswered';
    let statusBadgeText = 'Non répondue';

    if (isPreCleaned) {
      statusBadgeClass = 'pre-cleaned';
      statusBadgeText = '✅ Déjà nettoyée';
    } else if (evalData) {
      if (evalData.isCorrect) {
        statusBadgeClass = 'correct';
        statusBadgeText = '✅ Validée Juste';
      } else {
        statusBadgeClass = 'wrong';
        statusBadgeText = '❌ Validée Fausse';
      }
    } else if (isSubQuestionAnswered(sq, savedAns)) {
      statusBadgeClass = 'answered';
      statusBadgeText = '✏️ Répondue';
    }

    let cardExtraClass = '';
    if (isPreCleaned) {
      cardExtraClass = 'is-pre-cleaned';
    } else if (evalData) {
      cardExtraClass = evalData.isCorrect ? 'is-validated-correct' : 'is-validated-wrong';
    }

    let mediaHtml = '';
    if (sq.media_urls && sq.media_urls.length > 0) {
      mediaHtml = `<div style="margin-bottom:12px;">${renderQuestionMedia(sq.media_urls)}</div>`;
    }

    let bodyHtml = '';
    if (sq.is_croq) {
      const croqDisplayText = isPreCleaned ? (sq.croq_answer || 'Question déjà nettoyée') : (savedAns.croqText || '');
      bodyHtml = `
        <div class="croq-container" style="display:flex;">
          <textarea class="croq-textarea" id="clinical-scroll-croq-${idx}" placeholder="Saisissez votre réponse pour cette question..." ${isPreCleaned ? 'disabled' : `oninput="window.onClinicalScrollCroqInput(${idx}, this.value)"`}>${escapeHtml(croqDisplayText)}</textarea>
        </div>
      `;
    } else {
      const opts = sq.options || [];
      bodyHtml = `
        <div class="clinical-card-options">
          ${opts.map((opt, oIdx) => {
            const letter = opt.letter || String.fromCharCode(65 + oIdx);
            const isSelected = !isPreCleaned && savedAns.selectedLetters && savedAns.selectedLetters.includes(letter);
            let optClass = 'clinical-card-opt-item';
            if (isSelected) optClass += ' selected';
            if (evalData) {
              if (opt.is_correct) optClass += ' correct-revealed';
              else if (isSelected && !opt.is_correct) optClass += ' wrong-revealed';
            }

            const clickAttr = isPreCleaned ? '' : ` onclick="window.toggleClinicalScrollOption(${idx}, '${escapeHtml(letter)}')"`;
            return `
              <div class="${optClass}"${clickAttr}>
                <span class="clinical-card-opt-letter">${escapeHtml(letter)}</span>
                <span class="clinical-card-opt-text">${parseMarkdownInline(opt.text || '')}</span>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }

    let feedbackHtml = '';
    if (evalData) {
      const fbClass = evalData.isCorrect ? 'correct' : 'wrong';
      const fbIcon = evalData.isCorrect ? 'check-circle' : 'alert-circle';
      const hasOfficial = sq.explanation && sq.explanation.trim().length > 0;
      let expText = hasOfficial ? formatMedicalContent(sq.explanation.trim()) : '';

      let croqDetailsHtml = '';
      if (sq.is_croq) {
        if (evalData.feedback) {
          croqDetailsHtml += `<div style="margin: 6px 0; padding: 8px 10px; background: rgba(255,255,255,0.04); border-radius: 6px; font-size: 0.84rem; border-left: 3px solid var(--purple);"><strong>Feedback IA :</strong> ${escapeHtml(evalData.feedback)}</div>`;
        }
        if (sq.croq_answer) {
          croqDetailsHtml += `<div style="margin: 6px 0; font-size: 0.84rem; color: var(--text-muted);"><strong>Réponse attendue :</strong> ${escapeHtml(sq.croq_answer)}</div>`;
        }
      } else if (!hasOfficial) {
        expText = `<span style="color:var(--amber);">⚠️ <em>Explication officielle non disponible dans la base.</em></span>`;
      }

      const savedAi = getSavedAiExplanation(sq.uid, sq);
      let aiNoteHtml = '';
      if (savedAi && savedAi.note) {
        aiNoteHtml = `
          <div class="clinical-card-ai-note">
            <div class="clinical-card-ai-header">
              <span class="clinical-card-ai-title">
                <i data-lucide="sparkles" style="width:13px;height:13px;color:var(--cyan);"></i> Explication IA complète (${escapeHtml(savedAi.modelUsed || 'Gemini Flash')})
              </span>
              <button type="button" class="btn-card-regen-ai" onclick="window.requestClinicalCardAiExplanation(${idx}, true)" title="Régénérer l'explication IA">
                <i data-lucide="rotate-cw" style="width:12px;height:12px;"></i>
              </button>
            </div>
            <div class="clinical-card-ai-body">
              ${formatReasoningNote(savedAi.note)}
            </div>
          </div>
        `;
      } else {
        aiNoteHtml = `
          <div style="margin-top:8px;padding-top:8px;border-top:1px dashed rgba(255,255,255,0.1);display:flex;justify-content:flex-end;">
            <button type="button" class="btn-card-gen-ai-exp" id="btn-card-ai-exp-${idx}" onclick="window.requestClinicalCardAiExplanation(${idx})">
              <i data-lucide="sparkles" style="width:12px;height:12px;"></i>
              <span>${hasOfficial ? "Approfondir avec l'explication IA (Flash)" : "Générer l'explication IA (Flash)"}</span>
            </button>
          </div>
        `;
      }

      const feedbackTitle = isPreCleaned
        ? (sq.is_croq ? 'Question déjà nettoyée — Réponse attendue' : `Question déjà nettoyée — Réponse officielle (${escapeHtml(evalData.correctText || getOfficialCorrectText(sq))})`)
        : (evalData.isCorrect ? 'Bonne réponse !' : 'Réponse incorrecte !');

      feedbackHtml = `
        <div class="clinical-card-feedback ${fbClass}">
          <div style="display:flex;align-items:center;gap:6px;font-weight:700;margin-bottom:4px;">
            <i data-lucide="${fbIcon}" style="width:14px;height:14px;"></i>
            <span>${feedbackTitle}</span>
          </div>
          ${expText ? `<div style="font-size:0.88rem;line-height:1.45;margin-bottom:4px;">${expText}</div>` : ''}
          ${croqDetailsHtml}
          ${aiNoteHtml}
        </div>
      `;
    }

    const cardActionsHtml = isPreCleaned ? '' : `
        <div class="clinical-card-actions">
          <button type="button" class="btn-clinical-card-validate" onclick="window.validateClinicalCardSubQuestion(${idx})">
            <i data-lucide="check" style="width:13px;height:13px;"></i>
            <span>Vérifier cette question</span>
          </button>
        </div>`;

    cardsHtml += `
      <div class="clinical-card ${cardExtraClass}" id="clinical-card-${idx}">
        <div class="clinical-card-header">
          <div class="clinical-card-qnum">
            <i data-lucide="help-circle" style="width:14px;height:14px;"></i>
            <span>Question ${qNum} / ${total}</span>
          </div>
          <span class="clinical-card-status-badge ${statusBadgeClass}" id="clinical-card-badge-${idx}">
            ${statusBadgeText}
          </span>
        </div>
        <div class="clinical-card-statement">
          ${formatMedicalContent(sq.question || sq.statement)}
        </div>
        ${mediaHtml}
        ${bodyHtml}
        ${cardActionsHtml}
        ${feedbackHtml}
      </div>
    `;
  });

  let masterInfoHtml;
  let masterBtnText;
  if (runState.onlyUncleaned) {
    const targetSet = new Set(runState.targetUids || []);
    const targetCount = targetSet.size;
    const cleanedCount = Math.max(0, total - targetCount);
    const answeredTargetCount = runState.subQuestions.filter(
      sq => targetSet.has(sq.uid) && isSubQuestionAnswered(sq, runState.userAnswers[sq.uid])
    ).length;
    masterInfoHtml = `<strong>${answeredTargetCount}/${targetCount}</strong> question(s) à nettoyer renseignée(s) <span style="opacity:0.75;">(${cleanedCount} déjà nettoyée(s))</span>`;
    masterBtnText = `Valider les ${targetCount} question(s) à nettoyer & Voir le Bilan`;
  } else {
    const answeredCount = Object.keys(runState.userAnswers).length;
    masterInfoHtml = `<strong>${answeredCount}/${total}</strong> question(s) renseignée(s)`;
    masterBtnText = 'Valider tout le cas clinique & Voir le Bilan';
  }

  cardsHtml += `
    <div class="clinical-scroll-master-actions">
      <div class="clinical-scroll-master-info">
        <i data-lucide="target" style="width:16px;height:16px;color:var(--cyan);"></i>
        <span>${masterInfoHtml}</span>
      </div>
      <button type="button" class="btn-master-validate-case" id="btn-master-validate-case" onclick="window.validateAllClinicalSubQuestions()">
        <i data-lucide="check-check" style="width:18px;height:18px;"></i>
        <span>${masterBtnText}</span>
      </button>
    </div>
  `;

  scrollContainer.innerHTML = cardsHtml;
  updateClinicalRunBarUI();
  refreshLucide(scrollContainer);
}

window.toggleClinicalScrollOption = function(qIdx, letter) {
  if (hasActiveTextSelection()) return;
  const runState = appState.clinicalRunState;
  if (!appState.isClinicalRunActive || !runState) return;
  const subQ = runState.subQuestions[qIdx];
  if (!subQ || runState.cardEvaluations?.[subQ.uid]?.isPreCleaned) return;

  if (!runState.userAnswers[subQ.uid]) {
    runState.userAnswers[subQ.uid] = { selectedLetters: [], isCroq: false, croqText: '' };
  }

  const ans = runState.userAnswers[subQ.uid];
  const lIdx = ans.selectedLetters.indexOf(letter);
  if (lIdx === -1) {
    ans.selectedLetters.push(letter);
  } else {
    ans.selectedLetters.splice(lIdx, 1);
  }
  ans.selectedLetters.sort();

  delete runState.cardEvaluations[subQ.uid];
  renderClinicalScrollView();
};

window.onClinicalScrollCroqInput = function(qIdx, text) {
  const runState = appState.clinicalRunState;
  if (!appState.isClinicalRunActive || !runState) return;
  const subQ = runState.subQuestions[qIdx];
  if (!subQ || runState.cardEvaluations?.[subQ.uid]?.isPreCleaned) return;

  if (!runState.userAnswers[subQ.uid]) {
    runState.userAnswers[subQ.uid] = { selectedLetters: [], isCroq: true, croqText: '' };
  }
  runState.userAnswers[subQ.uid].croqText = text.trim();
  delete runState.cardEvaluations[subQ.uid];
  updateClinicalRunBarUI();
};

window.validateClinicalCardSubQuestion = async function(qIdx) {
  const runState = appState.clinicalRunState;
  if (!appState.isClinicalRunActive || !runState) return;
  const subQ = runState.subQuestions[qIdx];
  if (!subQ || runState.cardEvaluations?.[subQ.uid]?.isPreCleaned) return;

  const ans = runState.userAnswers[subQ.uid];
  if (!ans || (!ans.isCroq && ans.selectedLetters.length === 0) || (ans.isCroq && !ans.croqText)) {
    showAppToast('Veuillez sélectionner au moins une proposition ou rédiger votre réponse avant de vérifier cette question.', { type: 'warning' });
    return;
  }

  let isCorrect = false;
  let score = null;
  let feedback = '';

  if (subQ.is_croq) {
    try {
      const evalResult = await geminiService.evaluateCroq(
        subQ.question || subQ.statement,
        runState.caseStatement,
        subQ.croq_answer,
        ans.croqText,
        subQ
      );
      score = evalResult.score;
      feedback = evalResult.feedback;
      isCorrect = evalResult.isValid && score >= 75;
    } catch (err) {
      isCorrect = false;
      feedback = err.message && err.message.includes('API Gemini') ? err.message : '';
    }
  } else {
    const correctOptions = (subQ.options || []).filter(o => o.is_correct);
    const correctLetters = correctOptions.map(o => o.letter).sort();
    const userLetters = (ans.selectedLetters || []).slice().sort();

    isCorrect = (correctLetters.length === userLetters.length) &&
      correctLetters.every((l, i) => l === userLetters[i]);
  }

  runState.cardEvaluations[subQ.uid] = {
    isEvaluated: true,
    isCorrect,
    score,
    feedback,
    userText: ans.isCroq ? ans.croqText : ans.selectedLetters.join(', '),
    correctText: subQ.is_croq ? subQ.croq_answer : (subQ.options || []).filter(o => o.is_correct).map(o => o.letter).join(', ')
  };

  renderClinicalScrollView();
};

window.validateAllClinicalSubQuestions = async function() {
  const runState = appState.clinicalRunState;
  if (!appState.isClinicalRunActive || !runState) return;

  if (runState.mode === 'sequential') {
    saveSequentialCurrentQuestionState();
  }

  const isOnlyUncleaned = !!(runState.onlyUncleaned && Array.isArray(runState.targetUids));
  const targetUidSet = isOnlyUncleaned ? new Set(runState.targetUids) : null;
  const targetEntries = runState.subQuestions
    .map((sq, idx) => ({ sq, displayNum: idx + 1 }))
    .filter(entry => !isOnlyUncleaned || targetUidSet.has(entry.sq.uid));
  const total = targetEntries.length;

  const unansweredCount = targetEntries.filter(({ sq }) => !isSubQuestionAnswered(sq, runState.userAnswers[sq.uid])).length;

  if (unansweredCount > 0) {
    const scopeLabel = isOnlyUncleaned ? 'parmi les questions à nettoyer' : 'dans ce cas clinique';
    const proceed = await showConfirmModal({
      title: 'Valider le cas clinique ?',
      message: `Il reste ${unansweredCount} question(s) sans réponse ${scopeLabel}. Les questions non répondues seront considérées comme fausses.\n\nSouhaitez-vous valider maintenant ?`,
      confirmLabel: isOnlyUncleaned ? 'Valider ces questions' : 'Valider le cas',
      isDanger: true
    });
    if (!proceed) return;
  }

  const masterBtn = document.getElementById('btn-master-validate-case');
  if (masterBtn) {
    masterBtn.disabled = true;
    masterBtn.innerHTML = `<i data-lucide="loader" class="spin"></i> <span>Évaluation du cas clinique en cours...</span>`;
    refreshLucide(masterBtn);
  }

  const results = [];
  const failedUids = [];
  const targetCaseUids = targetEntries.map(entry => entry.sq.uid);
  const preCleanedCount = isOnlyUncleaned ? (runState.cleanedUids?.length || 0) : 0;

  for (let i = 0; i < total; i++) {
    const { sq, displayNum } = targetEntries[i];
    const ans = runState.userAnswers[sq.uid] || { selectedLetters: [], isCroq: !!sq.is_croq, croqText: '' };
    let evalData = runState.cardEvaluations[sq.uid];

    if (!evalData) {
      let isCorrect = false;
      let score = null;
      let feedback = '';

      if (sq.is_croq) {
        if (ans.croqText) {
          try {
            const evalResult = await geminiService.evaluateCroq(
              sq.question || sq.statement,
              runState.caseStatement,
              sq.croq_answer,
              ans.croqText,
              sq
            );
            score = evalResult.score;
            feedback = evalResult.feedback;
            isCorrect = evalResult.isValid && score >= 75;
          } catch {
            isCorrect = false;
          }
        } else {
          isCorrect = false;
        }
      } else {
        const correctOptions = (sq.options || []).filter(o => o.is_correct);
        const correctLetters = correctOptions.map(o => o.letter).sort();
        const userLetters = (ans.selectedLetters || []).slice().sort();

        isCorrect = userLetters.length > 0 &&
          correctLetters.length === userLetters.length &&
          correctLetters.every((l, idx) => l === userLetters[idx]);
      }

      evalData = {
        isEvaluated: true,
        isCorrect,
        score,
        feedback,
        userText: sq.is_croq ? (ans.croqText || 'Aucune réponse') : (ans.selectedLetters.join(', ') || 'Aucune'),
        correctText: getOfficialCorrectText(sq)
      };
      runState.cardEvaluations[sq.uid] = evalData;
    }

    results.push({
      question: sq,
      displayNum,
      isCorrect: evalData.isCorrect,
      score: evalData.score,
      userAnswer: evalData.userText,
      correctAnswer: evalData.correctText
    });

    if (!evalData.isCorrect) {
      failedUids.push(sq.uid);
    }
  }

  const isAllCorrect = failedUids.length === 0;
  const correctCount = results.filter(r => r.isCorrect).length;

  let activeCreditedCount = 0;
  let alreadyMasteredCount = 0;
  const alreadyCleanedUids = [];

  targetCaseUids.forEach(uid => {
    const st = queueEngine.getQuestionStats(uid);
    if (st && st.done) {
      alreadyCleanedUids.push(uid);
    }
  });

  if (isAllCorrect) {
    const successResult = queueEngine.handleClinicalCaseSuccess(targetCaseUids);
    activeCreditedCount = successResult.activeCreditedCount || 0;
    alreadyMasteredCount = successResult.alreadyMasteredCount || 0;

    if (activeCreditedCount > 0) {
      queueEngine.incrementTodayCount(activeCreditedCount);
    }

    targetCaseUids.forEach(uid => {
      studyTracker.recordAnswer(true, runState.chapterId, uid);
    });

    triggerMasteryConfetti();
  } else {
    queueEngine.handleClinicalCaseFailure(targetCaseUids, failedUids);

    failedUids.forEach(uid => {
      studyTracker.recordAnswer(false, runState.chapterId, uid);
    });
  }

  updateArenaDailyBadge();
  if (appState.currentView === 'stats') renderStatsUI();
  appState.firebaseSyncService?.triggerAutoPush();

  showClinicalCaseSummaryModal({
    isAllCorrect,
    totalCount: total,
    correctCount,
    failedUids,
    subQuestions: targetEntries.map(e => e.sq),
    results,
    casePrefix: runState.casePrefix,
    caseStatement: runState.caseStatement,
    chapterTitle: runState.chapterTitle,
    activeCreditedCount,
    alreadyMasteredCount,
    alreadyCleanedUids,
    onlyUncleaned: isOnlyUncleaned,
    preCleanedCount
  });
};

async function showClinicalCaseSummaryModal(summaryData) {
  const modal = document.getElementById('modal-clinical-case-summary');
  if (!modal) return;

  const verdictBanner = document.getElementById('clinical-verdict-banner');
  const verdictIcon = document.getElementById('clinical-verdict-icon');
  const verdictTitle = document.getElementById('clinical-verdict-title');
  const verdictDesc = document.getElementById('clinical-verdict-desc');
  const srsTitle = document.getElementById('clinical-summary-srs-title');
  const srsDesc = document.getElementById('clinical-summary-srs-desc');
  const scoreBadge = document.getElementById('clinical-summary-score-badge');
  const itemsList = document.getElementById('clinical-summary-items-list');
  const aiBox = document.getElementById('clinical-summary-ai-box');
  const aiNote = document.getElementById('clinical-summary-ai-note');
  const aiModelTag = document.getElementById('clinical-summary-model-tag');

  const {
    isAllCorrect,
    totalCount,
    correctCount,
    results,
    casePrefix,
    caseStatement,
    chapterTitle,
    subQuestions,
    activeCreditedCount = 0,
    alreadyMasteredCount = 0,
    alreadyCleanedUids = [],
    onlyUncleaned = false,
    preCleanedCount = 0
  } = summaryData;

  if (isAllCorrect) {
    if (verdictBanner) verdictBanner.className = 'clinical-verdict-banner is-success';
    if (verdictIcon) verdictIcon.textContent = '🎉';
    if (verdictTitle) {
      verdictTitle.textContent = onlyUncleaned
        ? `Questions à nettoyer 100% Validées ! (${totalCount}/${totalCount})`
        : `Cas Clinique 100% Validé ! (${totalCount}/${totalCount})`;
    }
    if (verdictDesc) {
      verdictDesc.textContent = onlyUncleaned
        ? `Félicitations ! Les ${totalCount} question(s) à nettoyer ont été réussies sans faute (${preCleanedCount} déjà nettoyée(s) conservée(s) intactes).`
        : `Félicitations ! Toutes les ${totalCount} sous-questions ont été répondues sans aucune faute.`;
    }

    if (alreadyMasteredCount > 0) {
      if (srsTitle) srsTitle.textContent = `Progression : +${activeCreditedCount} question(s) ajoutée(s) au compteur du jour !`;
      if (srsDesc) srsDesc.textContent = `${activeCreditedCount} question(s) active(s) ont avancé dans leur répétition espacée (${alreadyMasteredCount} sous-question(s) étaient déjà définitivement nettoyées et ne sont pas recomptées).`;
    } else {
      if (srsTitle) srsTitle.textContent = `Progression Complète : +${totalCount} succès enregistrés !`;
      if (srsDesc) {
        srsDesc.textContent = onlyUncleaned
          ? `Les ${totalCount} question(s) à nettoyer ont avancé (+1 palier de répétition espacée) et ont été ajoutées à votre quota journalier.`
          : `Toutes les questions du cas ont avancé (+1 palier de répétition espacée) et ont été ajoutées à votre quota journalier.`;
      }
    }

    if (scoreBadge) {
      scoreBadge.textContent = `${totalCount}/${totalCount} (100%)`;
      scoreBadge.style.background = 'rgba(16,185,129,0.2)';
      scoreBadge.style.color = 'var(--emerald)';
    }

    if (aiBox) aiBox.style.display = 'none';
  } else {
    if (verdictBanner) verdictBanner.className = 'clinical-verdict-banner is-failure';
    if (verdictIcon) verdictIcon.textContent = '⚠️';
    if (verdictTitle) {
      verdictTitle.textContent = onlyUncleaned
        ? `Session à nettoyer Échouée (${correctCount}/${totalCount} justes — 0 créditée)`
        : `Cas Clinique Échoué (${correctCount}/${totalCount} justes — 0 créditée)`;
    }
    if (verdictDesc) {
      verdictDesc.textContent = onlyUncleaned
        ? `Règle stricte sur les ${totalCount} question(s) à nettoyer : une erreur invalide ce sous-groupe (${preCleanedCount} déjà nettoyée(s) restent intactes).`
        : "Règle stricte du Cas Clinique : une seule erreur invalide l'ensemble du cas. Aucune question n'est créditée.";
    }

    if (srsTitle) srsTitle.textContent = 'Pénalité SRS : Réapparition groupée dans 5 à 7 cartes';
    if (srsDesc) {
      srsDesc.textContent = onlyUncleaned
        ? "Les questions ratées ont été pénalisées. Seules les questions à nettoyer réapparaîtront groupées pour ancrer le raisonnement."
        : "Les questions ratées ont été pénalisées. L'intégralité du cas clinique réapparaîtra groupée pour ancrer le raisonnement.";
    }

    if (scoreBadge) {
      scoreBadge.textContent = `${correctCount}/${totalCount} (${totalCount - correctCount} faute(s))`;
      scoreBadge.style.background = 'rgba(239,68,68,0.2)';
      scoreBadge.style.color = 'var(--rose)';
    }

    if (aiBox && aiNote) {
      aiBox.style.display = 'block';
      aiNote.innerHTML = `
        <div class="reasoning-loader-wrap">
          <i data-lucide="sparkles" class="spin"></i>
          <span>Génération de la note de synthèse clinique consolidée par l'IA Flash...</span>
        </div>
      `;
      refreshLucide(aiBox);

      geminiService.generateClinicalCaseSynthesisNote(
        caseStatement,
        subQuestions,
        results,
        chapterTitle
      ).then(synthesisObj => {
        aiNote.innerHTML = formatReasoningNote(synthesisObj.note);
        if (aiModelTag) aiModelTag.textContent = synthesisObj.modelUsed;

        const targetQ = subQuestions[0] || {};
        saveAiExplanationForQuestion(
          targetQ.uid || `case_${casePrefix}`,
          synthesisObj.note,
          synthesisObj.modelUsed,
          targetQ
        );
        refreshLucide(aiBox);
      }).catch(err => {
        console.warn('AI synthesis failed:', err);
        aiNote.innerHTML = `<div style="color:var(--rose);font-size:0.84rem;">⚠️ ${escapeHtml(err.message || 'Synthèse IA indisponible')}</div>`;
      });
    }
  }

  let itemsHtml = '';
  results.forEach((r, idx) => {
    const isCor = r.isCorrect;
    const statusIcon = isCor ? 'check-circle' : 'x-circle';
    const statusColor = isCor ? 'var(--emerald)' : 'var(--rose)';
    const itemClass = isCor ? 'clinical-summary-item is-correct' : 'clinical-summary-item is-wrong';
    const wasAlreadyCleaned = isAllCorrect && alreadyCleanedUids.includes(r.question.uid);

    let tagHtml = '';
    if (isCor) {
      if (wasAlreadyCleaned) {
        tagHtml = `<span style="font-size:0.7rem;padding:2px 6px;border-radius:4px;background:rgba(255,255,255,0.08);color:var(--text-muted);margin-right:6px;">Déjà nettoyée</span>`;
      } else {
        tagHtml = `<span style="font-size:0.7rem;padding:2px 6px;border-radius:4px;background:rgba(16,185,129,0.18);color:var(--emerald);margin-right:6px;">+1 au jour</span>`;
      }
    }

    itemsHtml += `
      <div class="${itemClass}">
        <div class="clinical-summary-item-left">
          <i data-lucide="${statusIcon}" style="width:16px;height:16px;color:${statusColor};flex-shrink:0;"></i>
          <span class="clinical-summary-item-title">
            <strong>Q${r.displayNum || (idx + 1)} :</strong> ${escapeHtml(r.question.question || r.question.statement || '')}
          </span>
        </div>
        <div style="font-size:0.75rem;font-weight:700;color:${statusColor};white-space:nowrap;display:flex;align-items:center;">
          ${tagHtml}
          <span>${isCor ? 'Juste' : 'Faux'}</span>
        </div>
      </div>
    `;
  });

  if (itemsList) itemsList.innerHTML = itemsHtml;
  modal.style.display = 'flex';
  refreshLucide(modal);
}

function teardownClinicalRunView() {
  appState.isClinicalRunActive = false;
  appState.clinicalRunState = null;
  appState.isEvaluating = false;
  updateClinicalRunBarUI();

  const stepperBar = document.getElementById('arena-clinical-sequential-stepper');
  if (stepperBar) stepperBar.style.display = 'none';

  const btnClinicalSaveNext = document.getElementById('btn-clinical-save-next');
  if (btnClinicalSaveNext) btnClinicalSaveNext.style.display = 'none';

  const optionsContainer = document.getElementById('arena-options-container');
  if (optionsContainer) optionsContainer.style.pointerEvents = 'auto';

  const scrollContainer = document.getElementById('arena-clinical-scroll-container');
  if (scrollContainer) {
    scrollContainer.style.display = 'none';
    scrollContainer.innerHTML = '';
  }

  const questionText = document.getElementById('arena-question-text');
  if (questionText) questionText.style.display = 'block';

  loadNextArenaQuestion();
}

window.closeClinicalCaseSummaryModal = function() {
  const modal = document.getElementById('modal-clinical-case-summary');
  if (modal) modal.style.display = 'none';
  teardownClinicalRunView();
};

window.quitClinicalCaseRun = async function() {
  if (!appState.isClinicalRunActive) return;
  const ok = await showConfirmModal({
    title: 'Quitter le cas clinique ?',
    message: 'Voulez-vous quitter la résolution du cas complet ? Vos réponses pour ce cas ne seront pas enregistrées.',
    confirmLabel: 'Quitter le cas',
    isDanger: true
  });
  if (!ok) return;
  teardownClinicalRunView();
};


// --- src/views/arenaView.js ---
// ============================================================================
// Quiz Arena : Affichage QCM/CROQ, Médias, Historique, Snooze & Tuteur IA
// ============================================================================

function findQuestionAcrossDatasets(uid) {
  if (!uid) return null;
  let q = appState.questionsMap.get(uid) || null;
  if (!q && typeof window !== 'undefined') {
    if (uid.startsWith('psy_') && Array.isArray(window.PSY_QUESTIONS)) {
      q = window.PSY_QUESTIONS.find(x => x.uid === uid) || null;
    } else if (Array.isArray(window.PEDIA_QUESTIONS)) {
      q = window.PEDIA_QUESTIONS.find(x => x.uid === uid) || null;
    }
  }
  return q;
}

// ============================================================================
// MEDICAL MEDIA (PHOTOS) - SPOILER / RETRACTED & BLURRED BY DEFAULT
// ============================================================================
function renderQuestionMedia(mediaUrls) {
  if (!mediaUrls || !Array.isArray(mediaUrls) || mediaUrls.length === 0) {
    return '';
  }

  const count = mediaUrls.length;
  const cardsHtml = mediaUrls.map((url, idx) => {
    const escapedUrl = escapeHtml(url);
    const numLabel = count > 1 ? ` #${idx + 1}` : '';
    return `
      <div class="medical-media-card is-collapsed" data-media-url="${escapedUrl}">
        <div class="medical-media-inner" onclick="window.toggleMedicalMedia(this.parentElement, event)" title="Toucher pour afficher clairement">
          <button type="button" class="btn-media-card-close" onclick="window.toggleMedicalMedia(this.closest('.medical-media-card'), event)" title="Fermer / Masquer la photo">
            <i data-lucide="x" style="width:13px;height:13px;"></i>
          </button>
          <img src="${escapedUrl}" class="medical-media-img" alt="Iconographie médicale${numLabel}" loading="lazy">
          <div class="medical-media-spoiler-overlay">
            <span class="medical-media-badge">
              <i data-lucide="eye" style="width:11px;height:11px;"></i>
              <span>Toucher pour afficher</span>
            </span>
            <span class="medical-media-subtext">Photo floutée</span>
          </div>
        </div>
        <div class="medical-media-actions">
          <button type="button" class="btn-media-zoom" onclick="window.openMediaLightbox('${escapedUrl}', event)">
            <i data-lucide="maximize-2" style="width:12px;height:12px;"></i>
            <span>Plein écran HD</span>
          </button>
          <button type="button" class="btn-media-close" onclick="window.toggleMedicalMedia(this.closest('.medical-media-card'), event)" title="Masquer et reflouter la photo">
            <i data-lucide="x" style="width:12px;height:12px;"></i>
            <span>Fermer la photo</span>
          </button>
        </div>
      </div>
    `;
  }).join('');

  return `
    <div class="medical-media-section">
      <div class="medical-media-header">
        <div class="medical-media-title">
          <i data-lucide="image" style="width:14px;height:14px;color:var(--cyan);"></i>
          <span>Iconographie médicale (${count} photo${count > 1 ? 's' : ''})</span>
        </div>
        <div class="medical-media-header-actions">
          <button type="button" class="btn-media-bulk btn-media-expand-all" onclick="window.toggleAllMedicalMedia(true, event)" title="Afficher toutes les photos de la question">
            <i data-lucide="eye" style="width:12px;height:12px;"></i>
            <span>Tout afficher</span>
          </button>
          <button type="button" class="btn-media-bulk btn-media-collapse-all" onclick="window.toggleAllMedicalMedia(false, event)" title="Fermer et reflouter toutes les photos">
            <i data-lucide="eye-off" style="width:12px;height:12px;"></i>
            <span>Tout fermer</span>
          </button>
        </div>
      </div>
      <div class="medical-media-grid">
        ${cardsHtml}
      </div>
    </div>
  `;
}

window.toggleMedicalMedia = function(cardEl, event) {
  if (event) event.stopPropagation();
  if (!cardEl) return;
  const isCollapsed = cardEl.classList.contains('is-collapsed');
  if (isCollapsed) {
    cardEl.classList.remove('is-collapsed');
    cardEl.classList.add('is-expanded');
  } else {
    cardEl.classList.remove('is-expanded');
    cardEl.classList.add('is-collapsed');
  }
  refreshLucide(cardEl);
};

window.toggleAllMedicalMedia = function(forceExpand = null, event = null) {
  if (event) event.stopPropagation();
  const wrap = document.getElementById('arena-media-wrap');
  if (!wrap) return;
  const cards = wrap.querySelectorAll('.medical-media-card');
  if (!cards || cards.length === 0) return;

  const expand = typeof forceExpand === 'boolean'
    ? forceExpand
    : Array.from(cards).some(c => c.classList.contains('is-collapsed'));

  cards.forEach(card => {
    card.classList.toggle('is-expanded', expand);
    card.classList.toggle('is-collapsed', !expand);
  });

  refreshLucide(wrap);
};

window.toggleArenaChapterTitle = function(forceRevealed = null) {
  const badge = document.getElementById('arena-chapter-title');
  const chatBlurredEls = document.querySelectorAll('.chatbox-chapter-blurred');

  let willReveal;
  if (forceRevealed !== null) {
    willReveal = forceRevealed;
  } else if (badge) {
    willReveal = badge.classList.contains('is-blurred');
  } else {
    const firstChatEl = document.querySelector('.chatbox-chapter-blurred');
    willReveal = firstChatEl ? firstChatEl.classList.contains('is-blurred') : true;
  }

  if (badge) {
    if (willReveal) {
      badge.classList.remove('is-blurred');
      badge.classList.add('is-revealed');
      badge.title = 'Cliquer pour masquer le chapitre';
      const hint = badge.querySelector('.chapter-title-hint');
      if (hint && !hint.textContent.includes('QCM Répondu')) {
        hint.innerHTML = `<i data-lucide="eye-off" style="width:11px;height:11px;"></i> Cours visible`;
      }
    } else {
      badge.classList.add('is-blurred');
      badge.classList.remove('is-revealed');
      badge.title = 'Chapitre masqué (Cliquer pour afficher)';
      const hint = badge.querySelector('.chapter-title-hint');
      if (hint && !hint.textContent.includes('QCM Répondu')) {
        hint.innerHTML = `<i data-lucide="eye" style="width:11px;height:11px;"></i> Cours masqué`;
      }
    }
  }

  chatBlurredEls.forEach(el => {
    if (willReveal) {
      el.classList.remove('is-blurred');
      el.classList.add('is-revealed');
      el.title = 'Cours visible (Cliquer pour masquer)';
    } else {
      el.classList.add('is-blurred');
      el.classList.remove('is-revealed');
      el.title = "Cours masqué jusqu'à ce que vous répondiez (Cliquer pour afficher)";
    }
  });

  refreshLucide();
};

window.openMediaLightbox = function(url, event) {
  if (event) event.stopPropagation();
  let modal = document.getElementById('media-lightbox-modal');
  let img = document.getElementById('media-lightbox-img');
  const modCtx = resolveAiModuleContext(getEffectiveArenaQuestion());

  if (!modal) {
    modal = document.createElement('div');
    modal.className = 'media-lightbox-overlay';
    modal.id = 'media-lightbox-modal';
    modal.style.display = 'none';
    modal.innerHTML = `
      <div class="media-lightbox-backdrop" onclick="window.closeMediaLightbox()"></div>
      <div class="media-lightbox-content">
        <button class="media-lightbox-close" onclick="window.closeMediaLightbox()" title="Fermer (Échap)">
          <i data-lucide="x"></i>
        </button>
        <img id="media-lightbox-img" src="" alt="Iconographie ${escapeHtml(modCtx.moduleName)} HD">
      </div>
    `;
    document.body.appendChild(modal);
    img = document.getElementById('media-lightbox-img');
  }

  if (img) {
    img.src = url;
    img.alt = `Iconographie ${modCtx.moduleName} HD`;
  }
  modal.style.display = 'flex';
  refreshLucide(modal);
};

window.closeMediaLightbox = function() {
  const modal = document.getElementById('media-lightbox-modal');
  if (modal) {
    modal.style.display = 'none';
  }
};

function formatQuestionMistakeRecap(question, userSelectedLetters, isCroq = false, userCroqText = '', score = null) {
  if (!question) return '';

  const effectiveIsCroq = isCroq || (question && question.type === 'CROQ');
  const modCtx = resolveAiModuleContext(question);

  const lettersArr = Array.isArray(userSelectedLetters)
    ? userSelectedLetters
    : (userSelectedLetters ? String(userSelectedLetters).split(',').map(s => s.trim().toUpperCase()) : []);

  let clinicalHtml = '';
  if (question.clinical_case && question.clinical_case.trim()) {
    clinicalHtml = `
      <div class="mistake-clinical-box">
        <div class="mistake-clinical-header">
          <i data-lucide="stethoscope"></i>
          <span>Cas Clinique</span>
        </div>
        <div class="mistake-clinical-text">${formatMedicalContent(question.clinical_case.trim())}</div>
      </div>
    `;
  }

  let optionsOrCroqHtml = '';

  if (effectiveIsCroq) {
    const scoreBadge = (score !== null && score !== undefined)
      ? `<span class="answer-badge ${score >= 75 ? 'badge-success' : 'badge-failure'}">Score : ${score}%</span>`
      : '';
    optionsOrCroqHtml = `
      <div class="answer-comparison-grid">
        <div class="answer-box box-user">
          <div class="answer-box-header">
            <span class="answer-box-title text-rose">
              <span class="box-icon">✕</span> Votre proposition :
            </span>
            ${scoreBadge}
          </div>
          <div class="answer-box-content croq-user-text">
            ${userCroqText ? parseMarkdownInline(userCroqText) : '<em>Aucune réponse saisie</em>'}
          </div>
        </div>
        <div class="answer-box box-correct">
          <div class="answer-box-header">
            <span class="answer-box-title text-emerald">
              <span class="box-icon">✓</span> Réponse type officielle :
            </span>
            <span class="answer-badge badge-official">Référence concours</span>
          </div>
          <div class="answer-box-content">
            ${formatCroqAnswer(question.croq_answer || '')}
          </div>
        </div>
      </div>
    `;
  } else {
    const options = question.options || [];
    const correctOptions = options.filter(o => o.is_correct);
    const correctLetters = correctOptions.map(o => o.letter).sort();

    optionsOrCroqHtml = `
      <div class="mistake-options-container">
        <div class="mistake-options-header">
          <div style="display:flex;align-items:center;gap:6px;">
            <i data-lucide="list-checks" style="width:16px;height:16px;color:var(--cyan);"></i>
            <span style="font-weight:700;font-size:0.88rem;color:var(--text-main);">Toutes les propositions (A à E) &amp; Statut détaillé :</span>
          </div>
          <div style="font-size:0.75rem;color:var(--text-muted);">
            Bonne(s) réponse(s) : <strong class="text-emerald">${escapeHtml(correctLetters.join(', '))}</strong>
          </div>
        </div>
        <div class="mistake-options-list">
          ${options.map(opt => {
            const isCorrect = !!opt.is_correct;
            const isUserSelected = lettersArr.includes(opt.letter);

            let rowClass = 'opt-row-neutral';
            let badgeHtml = '';

            if (isUserSelected && !isCorrect) {
              rowClass = 'opt-row-wrong';
              badgeHtml = `<span class="opt-status-badge badge-wrong"><i data-lucide="x"></i> Mon choix (Faux)</span>`;
            } else if (isUserSelected && isCorrect) {
              rowClass = 'opt-row-correct-chosen';
              badgeHtml = `<span class="opt-status-badge badge-correct"><i data-lucide="check"></i> Mon choix (Juste)</span>`;
            } else if (!isUserSelected && isCorrect) {
              rowClass = 'opt-row-correct-missed';
              badgeHtml = `<span class="opt-status-badge badge-correct"><i data-lucide="check"></i> Réponse juste attendue</span>`;
            } else {
              badgeHtml = `<span class="opt-status-badge badge-neutral">Distracteur faux</span>`;
            }

            return `
              <div class="mistake-option-row ${rowClass}">
                <div class="mistake-option-letter">${escapeHtml(opt.letter)}</div>
                <div class="mistake-option-text">${parseMarkdownInline(opt.text)}</div>
                <div class="mistake-option-badge-wrap">${badgeHtml}</div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  let explanationHtml = '';
  if (question.explanation && question.explanation.trim()) {
    explanationHtml = `
      <div class="mistake-official-explanation-box">
        <div class="mistake-explanation-title">
          <i data-lucide="book-open" style="width:15px;height:15px;color:var(--cyan);"></i>
          <span>Explication &amp; Source Officielle (Base de Données)</span>
        </div>
        <div class="mistake-explanation-body">
          ${formatMedicalContent(question.explanation.trim())}
        </div>
      </div>
    `;
  }

  return `
    <div class="mistake-recap-wrapper">
      <div class="mistake-question-card">
        <div class="mistake-question-header">
          <span class="tag-pill tag-qcu" style="font-size:0.7rem;padding:2px 8px;">${escapeHtml(question.chapterTitle || modCtx.defaultChapter)}</span>
          <span class="tag-pill ${effectiveIsCroq ? 'tag-croq' : 'tag-qcu'}" style="font-size:0.7rem;padding:2px 8px;">${effectiveIsCroq ? 'CROQ' : 'QCM'}</span>
        </div>
        ${clinicalHtml}
        <div class="mistake-question-statement">
          ${formatMedicalContent(question.question || question.statement || '')}
        </div>
        ${renderQuestionMedia(question.media_urls || [])}
      </div>
      ${optionsOrCroqHtml}
      ${explanationHtml}
    </div>
  `;
}

// ============================================================================
// PERSISTENT AI EXPLANATIONS FOR ARENA QUESTIONS
// ============================================================================
function getAiCacheKey() {
  return resolveStorageKey('ai_cache');
}

function loadAiExplanationsCache() {
  try {
    const rawCache = localStorage.getItem(getAiCacheKey());
    if (rawCache) {
      const parsed = JSON.parse(rawCache);
      if (parsed && typeof parsed === 'object') return parsed;
    }
  } catch (e) {
    console.warn('Failed to load AI explanations cache:', e);
  }
  return {};
}

function isExplanationMatchingQuestion(noteText, question) {
  if (!noteText || typeof noteText !== 'string' || !question) return false;

  const noteLower = noteText.toLowerCase();

  const themeMatch = noteText.match(/Thème clé\s*:\s*\*?([^\n\*\r\<\>]+)\*?/i);
  if (themeMatch && question.chapterTitle) {
    const noteTheme = themeMatch[1].trim().toLowerCase();
    const qChapter = question.chapterTitle.trim().toLowerCase();
    const cleanWords = (s) => (s || '').replace(/[^a-z0-9à-öø-ÿ]/gi, ' ').split(/\s+/).filter(w => w.length >= 4);
    const themeWords = cleanWords(noteTheme);
    const chapterWords = cleanWords(qChapter);
    const hasCommonWord = themeWords.some(tw => chapterWords.some(cw => tw.includes(cw) || cw.includes(tw)));
    if (!hasCommonWord && themeWords.length > 0 && chapterWords.length > 0) {
      return false;
    }
  }

  const stopWords = new Set(['dans', 'pour', 'avec', 'sans', 'chez', 'cette', 'sont', 'peut', 'tous', 'tout', 'faire', 'plus', 'leur', 'leurs', 'etre', 'avoir', 'donnez', 'quel', 'quelle', 'quelles', 'quels']);
  const getWords = (str) => (str || '').toLowerCase().replace(/[^a-z0-9à-öø-ÿ]/gi, ' ').split(/\s+/).filter(w => w.length >= 4 && !stopWords.has(w));

  if (Array.isArray(question.options) && question.options.length >= 2) {
    const optionKeywords = question.options.flatMap(o => getWords(o.text));
    const uniqueKeywords = Array.from(new Set(optionKeywords));
    const matchingKeywords = uniqueKeywords.filter(k => noteLower.includes(k));
    if (uniqueKeywords.length >= 3 && matchingKeywords.length < 2) {
      return false;
    }
  } else {
    const qKeywords = getWords(question.question || question.statement);
    const ansKeywords = getWords(question.croq_answer || '');
    const combined = Array.from(new Set([...qKeywords, ...ansKeywords]));
    const matching = combined.filter(k => noteLower.includes(k));
    if (combined.length >= 2 && matching.length === 0) {
      return false;
    }
  }

  return true;
}

function scrubCorruptedAiExplanations() {
  try {
    let purgedCacheCount = 0;
    for (const [uid, item] of Object.entries(appState.aiExplanationsCache)) {
      if (!item || !item.note) continue;
      const q = findQuestionAcrossDatasets(uid);
      if (!q) continue;
      if (!isExplanationMatchingQuestion(item.note, q)) {
        delete appState.aiExplanationsCache[uid];
        purgedCacheCount++;
      }
    }
    if (purgedCacheCount > 0) {
      localStorage.setItem(getAiCacheKey(), JSON.stringify(appState.aiExplanationsCache));
      console.log(`[Diagnostic IA] Purged ${purgedCacheCount} mismatched AI explanation(s) from local cache.`);
    }

    const rawNotes = queueEngine.getRawReasoningNotes();
    let purgedNotesCount = 0;
    const cleanedNotes = rawNotes.filter(n => {
      if (!n || !n.questionUid || !n.reasoningNote) return true;
      const q = findQuestionAcrossDatasets(n.questionUid);
      if (!q) return true;
      if (!isExplanationMatchingQuestion(n.reasoningNote, q)) {
        purgedNotesCount++;
        return false;
      }
      return true;
    });

    if (purgedNotesCount > 0) {
      const reasoningKey = resolveStorageKey('reasoning_notes');
      localStorage.setItem(reasoningKey, JSON.stringify(cleanedNotes));
      console.log(`[Diagnostic IA] Purged ${purgedNotesCount} mismatched AI reasoning note(s) from Notebook.`);
      appState.firebaseSyncService?.triggerAutoPush();
    }
  } catch (err) {
    console.warn('[Diagnostic IA] Error while scrubbing explanations:', err);
  }
}

function getSavedAiExplanation(questionUid, question = null) {
  if (!questionUid) return null;

  const targetQ = question || findQuestionAcrossDatasets(questionUid);

  const checkAndClean = (entry, source) => {
    if (!entry || !entry.note) return null;
    if (targetQ && !isExplanationMatchingQuestion(entry.note, targetQ)) {
      console.warn(`[AI Explanation] Mismatched note detected from ${source} for ${questionUid}. Purging corrupted entry.`);
      if (source === 'cache') {
        delete appState.aiExplanationsCache[questionUid];
        try {
          localStorage.setItem(getAiCacheKey(), JSON.stringify(appState.aiExplanationsCache));
        } catch {}
      }
      return null;
    }
    return entry;
  };

  if (appState.aiExplanationsCache[questionUid]) {
    const valid = checkAndClean(appState.aiExplanationsCache[questionUid], 'cache');
    if (valid) return valid;
  }

  const histItem = appState.answeredHistory.find(h => h.question && h.question.uid === questionUid && h.aiReasoning);
  if (histItem) {
    const entry = { note: histItem.aiReasoning, modelUsed: histItem.modelUsed || 'Gemini Flash' };
    const valid = checkAndClean(entry, 'history');
    if (valid) return valid;
    histItem.aiReasoning = null;
    histItem.modelUsed = null;
  }

  const rawNotes = queueEngine.getRawReasoningNotes();
  const rawNote = rawNotes.find(n => n.questionUid === questionUid && n.reasoningNote);
  if (rawNote) {
    const note = hydrateNote(rawNote, appState.questionsMap);
    const entry = { note: note.reasoningNote, modelUsed: note.modelUsed || 'Gemini Flash' };
    const valid = checkAndClean(entry, 'notebook');
    if (valid) return valid;
    if (note.id) {
      queueEngine.deleteReasoningNote(note.id);
    }
  }
  return null;
}

function saveAiExplanationForQuestion(questionUid, noteText, modelUsed = 'Gemini Flash', question = null) {
  if (!questionUid || !noteText) return;

  const targetQ = question || findQuestionAcrossDatasets(questionUid);
  if (targetQ && !isExplanationMatchingQuestion(noteText, targetQ)) {
    console.warn(`[AI Explanation] Refusing to save mismatched note for ${questionUid}`);
    return;
  }

  appState.aiExplanationsCache[questionUid] = {
    note: noteText,
    modelUsed: modelUsed || 'Gemini Flash',
    questionText: targetQ ? (targetQ.question || targetQ.statement) : '',
    chapterTitle: targetQ ? targetQ.chapterTitle : '',
    timestamp: Date.now()
  };
  try {
    localStorage.setItem(getAiCacheKey(), JSON.stringify(appState.aiExplanationsCache));
  } catch (e) {
    console.warn('Failed to persist AI explanations cache:', e);
  }

  appState.answeredHistory.forEach(item => {
    if (item.question && item.question.uid === questionUid) {
      item.aiReasoning = noteText;
      item.modelUsed = modelUsed;
    }
  });

  const existingNotes = queueEngine.getRawReasoningNotes();
  const alreadySaved = existingNotes.some(n => n.questionUid === questionUid);
  if (!alreadySaved && targetQ) {
    const isCroq = !!targetQ.is_croq;
    const correctLetters = isCroq ? [] : (targetQ.options || []).filter(o => o.is_correct).map(o => o.letter);
    const correctText = isCroq ? (targetQ.croq_answer || '') : (targetQ.options || []).filter(o => o.is_correct).map(o => `${o.letter}. ${o.text}`).join(' | ');
    const noteRecord = {
      id: `note_${Date.now()}`,
      questionUid: targetQ.uid,
      questionText: targetQ.question,
      clinicalCase: targetQ.clinical_case || null,
      chapterTitle: targetQ.chapterTitle,
      options: targetQ.options ? JSON.parse(JSON.stringify(targetQ.options)) : [],
      media_urls: targetQ.media_urls || [],
      userAnswer: isCroq ? 'Consultation & Révision' : correctLetters.join(', '),
      userAnswerLetters: correctLetters,
      correctAnswer: correctText,
      officialExplanation: targetQ.explanation || '',
      isCroq,
      score: null,
      reasoningNote: noteText,
      modelUsed,
      timestamp: Date.now()
    };
    queueEngine.saveReasoningNote(noteRecord);
    appState.firebaseSyncService?.triggerAutoPush();
    const notesCount = queueEngine.getRawReasoningNotes().length;
    const badgeEl = document.getElementById('notebook-count-badge');
    if (badgeEl) badgeEl.textContent = notesCount;
  }
}

function renderArenaAiExplanation(question) {
  const box = document.getElementById('arena-ai-explanation-box');
  const textEl = document.getElementById('arena-ai-explanation-text');
  const modelTag = document.getElementById('arena-ai-model-tag');
  const regenBtn = document.getElementById('btn-arena-ai-regenerate');
  if (!box || !textEl || !question) return;

  const saved = getSavedAiExplanation(question.uid, question);
  box.style.display = 'flex';

  if (saved && saved.note) {
    if (modelTag) modelTag.textContent = saved.modelUsed || 'Gemini Flash';
    if (regenBtn) regenBtn.style.display = 'inline-flex';
    textEl.innerHTML = formatReasoningNote(saved.note);
  } else {
    if (modelTag) modelTag.textContent = 'Gemini Flash';
    if (regenBtn) regenBtn.style.display = 'none';
    textEl.innerHTML = `
      <div class="arena-ai-prompt-box">
        <div class="arena-ai-prompt-info">
          <i data-lucide="sparkles" style="color:var(--cyan);width:16px;height:16px;flex-shrink:0;"></i>
          <span>Aucune explication IA générée pour ce QCM. Obtenez l'analyse clinique complète proposition par proposition.</span>
        </div>
        <button type="button" class="btn-ask-arena-ai" onclick="window.requestArenaAiExplanation()" id="btn-arena-ai-generate">
          <i data-lucide="sparkles" style="width:14px;height:14px;"></i>
          <span>Générer l'explication clinique IA (Gemini Flash)</span>
        </button>
      </div>
    `;
  }
  refreshLucide(box);
}

window.regenerateArenaAiExplanation = async function() {
  const effQ = getEffectiveArenaQuestion();
  if (!effQ) return;
  const targetUid = effQ.uid;

  delete appState.aiExplanationsCache[targetUid];
  try {
    localStorage.setItem(getAiCacheKey(), JSON.stringify(appState.aiExplanationsCache));
  } catch {}

  appState.answeredHistory.forEach(item => {
    if (item.question && item.question.uid === targetUid) {
      item.aiReasoning = null;
      item.modelUsed = null;
    }
  });

  queueEngine.deleteReasoningNotesByQuestionUid(targetUid);
  await window.requestArenaAiExplanation(true);
};

window.requestArenaAiExplanation = async function(_forceRegen = false) {
  const effQ = getEffectiveArenaQuestion();
  if (!effQ) return;
  const targetUid = effQ.uid;
  const box = document.getElementById('arena-ai-explanation-box');
  const textEl = document.getElementById('arena-ai-explanation-text');
  const modelTag = document.getElementById('arena-ai-model-tag');
  const regenBtn = document.getElementById('btn-arena-ai-regenerate');
  if (!box || !textEl) return;

  if (!geminiService.hasApiKeys()) {
    showAppToast('💡 Mode hors-ligne : ajoutez une clé API Google Gemini dans Paramètres pour générer via IA.', { type: 'warning' });
  }

  if (regenBtn) regenBtn.style.display = 'none';
  box.style.display = 'flex';
  textEl.innerHTML = `
    <div class="reasoning-loader-wrap" style="padding:16px;text-align:center;">
      <i data-lucide="sparkles" class="spin" style="width:20px;height:20px;color:var(--cyan);margin-bottom:8px;"></i>
      <div style="font-size:0.88rem;color:var(--cyan);font-weight:600;">Génération de l'explication clinique IA complète (Gemini Flash)...</div>
      <div style="font-size:0.75rem;color:var(--text-dim);margin-top:4px;">Justification détaillée proposition par proposition et mémo concours.</div>
    </div>
  `;
  refreshLucide(box);

  try {
    const isCroq = !!effQ.is_croq;
    const correctLetters = isCroq ? [] : (effQ.options || []).filter(o => o.is_correct).map(o => o.letter);
    const reasoningObj = await geminiService.generateReasoningNote(
      effQ,
      correctLetters,
      isCroq,
      ''
    );

    saveAiExplanationForQuestion(targetUid, reasoningObj.note, reasoningObj.modelUsed, effQ);

    const currentEffQ = getEffectiveArenaQuestion();
    if (currentEffQ && currentEffQ.uid === targetUid) {
      textEl.innerHTML = formatReasoningNote(reasoningObj.note);
      if (modelTag) modelTag.textContent = reasoningObj.modelUsed;
      if (regenBtn) regenBtn.style.display = 'inline-flex';
      refreshLucide(box);
    }
  } catch (err) {
    const currentEffQ = getEffectiveArenaQuestion();
    if (currentEffQ && currentEffQ.uid === targetUid) {
      textEl.innerHTML = `
        <div style="color:var(--rose);padding:12px;font-size:0.85rem;">
          ⚠️ Impossible de générer l'explication IA : ${escapeHtml(err.message || 'Erreur réseau')}
          <div style="margin-top:8px;">
            <button type="button" class="btn-ask-arena-ai" onclick="window.requestArenaAiExplanation(true)">Réessayer</button>
          </div>
        </div>
      `;
      refreshLucide(box);
    }
  }
};

// ============================================================================
// ARENA HISTORY NAVIGATION
// ============================================================================
function pushToAnsweredHistory(question, userAnswerLetters, isCorrect, score = null) {
  if (!question) return;
  const savedAi = getSavedAiExplanation(question.uid, question);
  const snapshot = {
    question: { ...question },
    userAnswerLetters: Array.isArray(userAnswerLetters) ? [...userAnswerLetters] : (userAnswerLetters ? [userAnswerLetters] : []),
    isCorrect: !!isCorrect,
    score,
    explanation: question.explanation || '',
    aiReasoning: savedAi ? savedAi.note : null,
    modelUsed: savedAi ? savedAi.modelUsed : null,
    timestamp: Date.now()
  };

  if (appState.answeredHistory.length > 0 && appState.answeredHistory[0].question.uid === question.uid) {
    appState.answeredHistory[0] = snapshot;
  } else {
    appState.answeredHistory.unshift(snapshot);
    if (appState.answeredHistory.length > 5) {
      appState.answeredHistory = appState.answeredHistory.slice(0, 5);
    }
  }
  updateHistoryNavUI();
}

function updateHistoryNavUI() {
  const prevBtn = document.getElementById('btn-history-prev');
  const nextBtn = document.getElementById('btn-history-next');
  const labelEl = document.getElementById('arena-history-label');
  const navBox = document.getElementById('arena-history-nav');
  const badgeEl = document.getElementById('arena-history-badge');
  const bannerEl = document.getElementById('arena-history-consult-banner');
  const resumeActionBtn = document.getElementById('btn-history-resume-action');
  const shortcutHint = document.getElementById('keyboard-shortcuts-hint');
  const btnSubmitAnswer = document.getElementById('btn-submit-answer');
  const btnSubmitCroq = document.getElementById('btn-submit-croq');

  if (!prevBtn || !nextBtn || !labelEl) return;

  if (appState.historyCursor === -1) {
    prevBtn.disabled = (appState.answeredHistory.length === 0);
    nextBtn.disabled = true;
    labelEl.textContent = appState.answeredHistory.length > 0 ? `Actuel (${appState.answeredHistory.length})` : 'Actuel';
    if (badgeEl) badgeEl.classList.remove('is-past');
    if (navBox) navBox.classList.remove('is-browsing');
    if (bannerEl) bannerEl.style.display = 'none';
    if (resumeActionBtn) resumeActionBtn.style.display = 'none';
    if (appState.currentQuestion) {
      if (appState.currentQuestion.is_croq) {
        if (btnSubmitCroq) btnSubmitCroq.style.display = 'flex';
      } else {
        if (btnSubmitAnswer) btnSubmitAnswer.style.display = 'flex';
      }
    }
  } else {
    prevBtn.disabled = (appState.historyCursor >= appState.answeredHistory.length - 1);
    nextBtn.disabled = false;
    labelEl.textContent = `Précédent ${appState.historyCursor + 1}/${appState.answeredHistory.length}`;
    if (badgeEl) badgeEl.classList.add('is-past');
    if (navBox) navBox.classList.add('is-browsing');
    if (bannerEl) bannerEl.style.display = 'flex';
    if (resumeActionBtn) resumeActionBtn.style.display = 'inline-flex';
    if (btnSubmitAnswer) btnSubmitAnswer.style.display = 'none';
    if (btnSubmitCroq) btnSubmitCroq.style.display = 'none';
    if (shortcutHint) shortcutHint.textContent = 'Mode Révision : QCM en lecture seule & Tuteur IA actif';
  }

  const btnSnooze = document.getElementById('btn-snooze-question');
  if (btnSnooze) {
    btnSnooze.style.display = (appState.historyCursor === -1 && !appState.isCurrentQuestionAnswered) ? 'inline-flex' : 'none';
  }
}

function renderHistoryQuestion(historyEntry) {
  if (!historyEntry || !historyEntry.question) return;
  const q = historyEntry.question;
  const modCtx = resolveAiModuleContext(q);

  appState.arenaChatHistory = [];
  updateArenaChatContext();
  const chatboxEl = document.getElementById('arena-ai-chatbox');
  if (chatboxEl && chatboxEl.style.display !== 'none') {
    renderChatWelcome();
  }

  const successBanner = document.getElementById('arena-success-banner');
  if (successBanner) successBanner.style.display = 'none';

  updateHistoryNavUI();

  const chapterBadge = document.getElementById('arena-chapter-title');
  if (chapterBadge) {
    chapterBadge.classList.remove('is-blurred');
    chapterBadge.classList.add('is-revealed');
    chapterBadge.title = 'Chapitre du QCM révisé';
    const dateStr = extractQuestionDateOrSession(q);
    const dateBadgeHtml = dateStr ? `<span class="question-date-pill" title="Date ou session du QCM : ${escapeHtml(dateStr)}"><i data-lucide="calendar" style="width:11px;height:11px;"></i> ${escapeHtml(dateStr)}</span>` : '';
    chapterBadge.innerHTML = `
      <span class="chapter-title-text">${escapeHtml(modCtx.moduleName)} — ${escapeHtml(q.chapterTitle || 'Général')}${dateBadgeHtml ? ' ' + dateBadgeHtml : ''}</span>
      <span class="chapter-title-hint" style="color:var(--amber);"><i data-lucide="history" style="width:11px;height:11px;"></i> QCM Répondu</span>
    `;
  }

  const typePill = document.getElementById('arena-type-pill');
  if (typePill) {
    typePill.textContent = q.type || 'QCM';
    typePill.className = `tag-pill tag-${(q.type || 'QCM').toLowerCase()}`;
  }

  const progressPill = document.getElementById('arena-progress-pill');
  if (progressPill) {
    const stats = queueEngine.getQuestionStats(q.uid);
    progressPill.textContent = historyEntry.isCorrect ? '✅ Répondu Juste' : `⚠️ Répondu Faux (${stats.mistakes} faute${stats.mistakes > 1 ? 's' : ''})`;
    progressPill.className = historyEntry.isCorrect ? 'tag-pill progress-pill' : 'tag-pill progress-penalized';
  }

  updateClinicalCaseUI(q);

  const qTextEl = document.getElementById('arena-question-text');
  if (qTextEl) qTextEl.innerHTML = formatMedicalContent(q.question || q.statement);

  const mediaWrap = document.getElementById('arena-media-wrap');
  if (mediaWrap) {
    if (q.media_urls && q.media_urls.length > 0) {
      mediaWrap.innerHTML = renderQuestionMedia(q.media_urls);
      mediaWrap.style.display = 'block';
    } else {
      mediaWrap.innerHTML = '';
      mediaWrap.style.display = 'none';
    }
  }

  const optionsContainer = document.getElementById('arena-options-container');
  const croqContainer = document.getElementById('arena-croq-container');
  const btnSubmitAnswer = document.getElementById('btn-submit-answer');
  const btnSubmitCroq = document.getElementById('btn-submit-croq');
  const resumeBtn = document.getElementById('btn-history-resume-action');

  if (btnSubmitAnswer) btnSubmitAnswer.style.display = 'none';
  if (btnSubmitCroq) btnSubmitCroq.style.display = 'none';
  if (resumeBtn) resumeBtn.style.display = 'inline-flex';

  if (q.is_croq) {
    if (optionsContainer) optionsContainer.style.display = 'none';
    if (croqContainer) croqContainer.style.display = 'flex';
    const croqInput = document.getElementById('arena-croq-input');
    if (croqInput) {
      croqInput.value = historyEntry.userAnswerLetters?.[0] || '';
      croqInput.disabled = true;
    }
  } else {
    if (croqContainer) croqContainer.style.display = 'none';
    if (optionsContainer) {
      optionsContainer.style.display = 'flex';
      optionsContainer.innerHTML = '';

      (q.options || []).forEach((opt, idx) => {
        const item = document.createElement('div');
        item.className = 'option-item read-only';
        item.dataset.optId = opt.id || idx;
        const letter = opt.letter || String.fromCharCode(65 + idx);
        item.dataset.letter = letter;

        const isCorrectOpt = !!opt.is_correct;
        const userPicked = (historyEntry.userAnswerLetters || []).includes(letter);

        if (isCorrectOpt) {
          item.classList.add('correct-highlight');
        } else if (userPicked) {
          item.classList.add('wrong-highlight');
        }

        const statusBadge = isCorrectOpt
          ? '<span style="color:var(--emerald);font-weight:700;font-size:0.75rem;margin-left:auto;">✓ VRAIE</span>'
          : (userPicked ? '<span style="color:var(--rose);font-weight:700;font-size:0.75rem;margin-left:auto;">✗ Votre choix</span>' : '');

        item.innerHTML = `
          <div class="option-letter">${escapeHtml(letter)}</div>
          <div class="option-text">${parseMarkdownInline(opt.text)}</div>
          ${statusBadge}
        `;
        optionsContainer.appendChild(item);
      });
    }
  }

  const expBox = document.getElementById('arena-explanation-box');
  const expText = document.getElementById('arena-explanation-text');
  if (expBox && expText) {
    if (q.explanation && q.explanation.trim()) {
      expText.innerHTML = formatMedicalContent(q.explanation.trim());
    } else {
      expText.innerHTML = `<em>Réponse officielle de référence pour le cours <strong>${escapeHtml(q.chapterTitle || modCtx.defaultChapter)}</strong>.</em>`;
    }
    expBox.style.display = 'flex';
  }

  renderArenaAiExplanation(q);
  refreshLucide();
}

window.navigateHistoryPrev = function() {
  if (appState.answeredHistory.length === 0) return;
  if (appState.historyCursor < appState.answeredHistory.length - 1) {
    appState.historyCursor++;
    renderHistoryQuestion(appState.answeredHistory[appState.historyCursor]);
  }
};

window.navigateHistoryNext = function() {
  if (appState.historyCursor > 0) {
    appState.historyCursor--;
    renderHistoryQuestion(appState.answeredHistory[appState.historyCursor]);
  } else if (appState.historyCursor === 0) {
    window.resumeActiveDrill();
  }
};

window.resumeActiveDrill = function() {
  appState.historyCursor = -1;
  loadNextArenaQuestion();
};

// ============================================================================
// QUESTION SNOOZE ENGINE
// ============================================================================
function updateArenaSnoozePill() {
  const snoozePill = document.getElementById('arena-snooze-pill');
  const snoozeText = document.getElementById('arena-snooze-pill-text');
  if (!snoozePill) return;

  const count = queueEngine.getSnoozedCountToday();
  if (count > 0) {
    snoozePill.style.display = 'inline-flex';
    if (snoozeText) snoozeText.textContent = `${count} reporté${count > 1 ? 's' : ''}`;
  } else {
    snoozePill.style.display = 'none';
  }
}

window.snoozeCurrentQuestionForToday = function() {
  if (!appState.currentQuestion || appState.isCurrentQuestionAnswered) return;

  const qUid = appState.currentQuestion.uid;
  const res = queueEngine.snoozeQuestionForToday(qUid);
  if (!res) return;

  appState.firebaseSyncService?.triggerAutoPush();

  showAppToast('🌙 Question reportée à demain', () => {
    window.undoSnoozeQuestion(qUid);
  }, 'Annuler', 5000);

  loadNextArenaQuestion();
  updateArenaSnoozePill();
  updateDashboardUI();
  refreshLucide();
};

window.undoSnoozeQuestion = function(uid) {
  if (!uid) return;
  const restored = queueEngine.unsnoozeQuestion(uid);
  if (restored) {
    showAppToast('✅ Question réintégrée dans votre session !', { type: 'success' });
    appState.firebaseSyncService?.triggerAutoPush();
    if (!appState.currentQuestion || appState.isCurrentQuestionAnswered) {
      loadNextArenaQuestion();
    }
    updateArenaSnoozePill();
    updateDashboardUI();
    refreshLucide();
  }
};

window.promptManageSnoozedQuestions = async function() {
  const count = queueEngine.getSnoozedCountToday();
  if (count === 0) {
    showAppToast("Aucune question reportée pour aujourd'hui.");
    return;
  }
  const confirmed = await showConfirmModal({
    title: 'Questions reportées',
    message: `Vous avez ${count} question(s) reportée(s) à demain.\n\nSouhaitez-vous les réintégrer dans la session immédiatement ?`,
    confirmLabel: 'Réintégrer'
  });
  if (confirmed) {
    window.unsnoozeAllSnoozedQuestions();
  }
};

window.unsnoozeAllSnoozedQuestions = function() {
  const count = queueEngine.unsnoozeAllForToday();
  if (count > 0) {
    showAppToast(`✅ ${count} question(s) réintégrée(s) dans la session !`, { type: 'success' });
    appState.firebaseSyncService?.triggerAutoPush();
    updateArenaSnoozePill();
    updateDashboardUI();
    if (!appState.currentQuestion) {
      loadNextArenaQuestion();
    }
    refreshLucide();
  }
};

// ============================================================================
// QUIZ ARENA (QUESTION DISPLAY & SUBMISSION)
// ============================================================================
function loadNextArenaQuestion() {
  closeSelectionTranslatePopover();
  appState.isCurrentQuestionAnswered = false;
  appState.historyCursor = -1;
  updateHistoryNavUI();

  const croqInput = document.getElementById('arena-croq-input');
  if (croqInput) {
    croqInput.disabled = false;
  }

  if (!appState.isClinicalRunActive) {
    updateClinicalRunBarUI();
    const stepperBar = document.getElementById('arena-clinical-sequential-stepper');
    if (stepperBar) stepperBar.style.display = 'none';
    const scrollContainer = document.getElementById('arena-clinical-scroll-container');
    if (scrollContainer) scrollContainer.style.display = 'none';
    const questionText = document.getElementById('arena-question-text');
    if (questionText) questionText.style.display = 'block';
  }

  appState.currentQuestion = queueEngine.getCurrentQuestion();
  appState.selectedOptionIds.clear();
  appState.isEvaluating = false;

  if (appState.currentQuestion) {
    studyTracker.startQuestionTimer();
  }

  appState.arenaChatHistory = [];
  updateArenaChatContext();
  const chatboxEl = document.getElementById('arena-ai-chatbox');
  if (chatboxEl && chatboxEl.style.display !== 'none') {
    renderChatWelcome();
  }

  const successBanner = document.getElementById('arena-success-banner');
  if (successBanner) successBanner.style.display = 'none';
  const arenaExpBox = document.getElementById('arena-explanation-box');
  if (arenaExpBox) arenaExpBox.style.display = 'none';
  const arenaAiBox = document.getElementById('arena-ai-explanation-box');
  if (arenaAiBox) arenaAiBox.style.display = 'none';
  document.querySelectorAll('.option-item').forEach(el => el.classList.remove('correct-highlight', 'wrong-highlight'));
  const defaultActions = document.getElementById('arena-default-actions');
  if (defaultActions) defaultActions.style.display = 'flex';
  const btnSnooze = document.getElementById('btn-snooze-question');
  if (btnSnooze) btnSnooze.style.display = 'inline-flex';
  updateArenaSnoozePill();

  if (!appState.currentQuestion) {
    showVictoryScreen();
    return;
  }

  const curQ = appState.currentQuestion;
  const modCtx = resolveAiModuleContext(curQ);
  const stats = queueEngine.getQuestionStats(curQ.uid);

  const chapterBadge = document.getElementById('arena-chapter-title');
  if (chapterBadge) {
    chapterBadge.classList.add('is-blurred');
    chapterBadge.classList.remove('is-revealed');
    chapterBadge.title = 'Chapitre masqué (Cliquer pour afficher)';
    const dateStr = extractQuestionDateOrSession(curQ);
    const dateBadgeHtml = dateStr ? `<span class="question-date-pill" title="Date ou session du QCM : ${escapeHtml(dateStr)}"><i data-lucide="calendar" style="width:11px;height:11px;"></i> ${escapeHtml(dateStr)}</span>` : '';
    chapterBadge.innerHTML = `
      <span class="chapter-title-text">${escapeHtml(modCtx.moduleName)} — ${escapeHtml(curQ.chapterTitle || 'Général')}${dateBadgeHtml ? ' ' + dateBadgeHtml : ''}</span>
      <span class="chapter-title-hint"><i data-lucide="eye" style="width:11px;height:11px;"></i> Cours masqué</span>
    `;
    chapterBadge.onclick = () => window.toggleArenaChapterTitle();
  }

  const typePill = document.getElementById('arena-type-pill');
  if (typePill) {
    typePill.textContent = curQ.type;
    typePill.className = `tag-pill tag-${(curQ.type || 'QCM').toLowerCase()}`;
  }

  const progressPill = document.getElementById('arena-progress-pill');
  if (progressPill) {
    if (stats.mistakes > 0) {
      progressPill.textContent = `⚠️ ${stats.current}/${stats.target} (${stats.mistakes} faute${stats.mistakes > 1 ? 's' : ''})`;
      progressPill.className = 'tag-pill progress-penalized';
    } else {
      progressPill.textContent = `✅ ${stats.current}/${stats.target} pour éliminer`;
      progressPill.className = 'tag-pill progress-pill';
    }
  }

  updateArenaDailyBadge();
  updateClinicalCaseUI(curQ);

  const qTextEl = document.getElementById('arena-question-text');
  if (qTextEl) qTextEl.innerHTML = formatMedicalContent(curQ.question || curQ.statement);

  const mediaWrap = document.getElementById('arena-media-wrap');
  if (mediaWrap) {
    if (curQ.media_urls && curQ.media_urls.length > 0) {
      mediaWrap.innerHTML = renderQuestionMedia(curQ.media_urls);
      mediaWrap.style.display = 'block';
    } else {
      mediaWrap.innerHTML = '';
      mediaWrap.style.display = 'none';
    }
  }

  const optionsContainer = document.getElementById('arena-options-container');
  const croqContainer = document.getElementById('arena-croq-container');
  const btnSubmitAnswer = document.getElementById('btn-submit-answer');
  const btnSubmitCroq = document.getElementById('btn-submit-croq');
  const shortcutHint = document.getElementById('keyboard-shortcuts-hint');
  const btnClinicalSaveNext = document.getElementById('btn-clinical-save-next');
  if (btnClinicalSaveNext) {
    btnClinicalSaveNext.style.display = 'none';
    btnClinicalSaveNext.disabled = true;
  }
  if (optionsContainer) optionsContainer.style.pointerEvents = 'auto';

  if (curQ.is_croq) {
    if (optionsContainer) optionsContainer.style.display = 'none';
    if (croqContainer) croqContainer.style.display = 'flex';
    if (croqInput) croqInput.value = '';
    if (btnSubmitAnswer) btnSubmitAnswer.style.display = 'none';
    if (btnSubmitCroq) {
      btnSubmitCroq.style.display = 'flex';
      const croqSpan = btnSubmitCroq.querySelector('span');
      if (croqSpan) croqSpan.textContent = 'Évaluer par IA (Gemini)';
      btnSubmitCroq.disabled = false;
    }
    if (shortcutHint) shortcutHint.textContent = 'Mode CROQ : Évaluation IA sémantique';
  } else {
    if (croqContainer) croqContainer.style.display = 'none';
    if (optionsContainer) optionsContainer.style.display = 'flex';
    if (btnSubmitAnswer) {
      btnSubmitAnswer.style.display = 'flex';
      btnSubmitAnswer.disabled = true;
      const ansSpan = btnSubmitAnswer.querySelector('span');
      if (ansSpan) ansSpan.textContent = 'Valider la réponse';
    }
    if (btnSubmitCroq) btnSubmitCroq.style.display = 'none';
    if (shortcutHint) shortcutHint.textContent = 'Raccourcis : [1-5] pour cocher, [Entrée] pour valider';

    renderOptionsList(curQ.options || []);
  }

  refreshLucide();
}

function renderOptionsList(options) {
  const container = document.getElementById('arena-options-container');
  if (!container) return;
  container.innerHTML = '';

  options.forEach((opt, idx) => {
    const item = document.createElement('div');
    item.className = 'option-item';
    item.dataset.optId = opt.id || idx;
    const letter = opt.letter || String.fromCharCode(65 + idx);
    item.dataset.letter = letter;

    item.innerHTML = `
      <div class="option-letter">${escapeHtml(letter)}</div>
      <div class="option-text">${parseMarkdownInline(opt.text)}</div>
    `;

    item.addEventListener('click', () => {
      if (hasActiveTextSelection()) return;
      toggleOptionSelection(item);
    });

    container.appendChild(item);
  });
}

function toggleOptionSelection(itemElement) {
  const optId = itemElement.dataset.optId;

  if (appState.selectedOptionIds.has(optId)) {
    appState.selectedOptionIds.delete(optId);
    itemElement.classList.remove('selected');
  } else {
    appState.selectedOptionIds.add(optId);
    itemElement.classList.add('selected');
  }

  const btnSubmit = document.getElementById('btn-submit-answer');
  if (btnSubmit) {
    btnSubmit.disabled = appState.selectedOptionIds.size === 0;
  }

  const btnClinicalSave = document.getElementById('btn-clinical-save-next');
  if (btnClinicalSave && appState.isClinicalRunActive && appState.clinicalRunState && appState.clinicalRunState.mode === 'sequential') {
    btnClinicalSave.disabled = appState.selectedOptionIds.size === 0;
  }
}

function selectOptionByIndex(index) {
  if (!appState.currentQuestion || appState.currentQuestion.is_croq) return;
  const options = document.querySelectorAll('.option-item');
  if (options[index]) {
    toggleOptionSelection(options[index]);
  }
}

async function handleSubmitQcm() {
  if (!appState.currentQuestion || appState.isEvaluating) return;

  if (appState.isClinicalRunActive && appState.clinicalRunState && appState.clinicalRunState.mode === 'sequential') {
    const subQ = appState.clinicalRunState.subQuestions[appState.clinicalRunState.currentIndex];
    const isAlreadyEvaluated = !!(appState.clinicalRunState.cardEvaluations && appState.clinicalRunState.cardEvaluations[subQ.uid]);
    if (isAlreadyEvaluated) {
      const isLast = appState.clinicalRunState.currentIndex === appState.clinicalRunState.subQuestions.length - 1;
      if (isLast) {
        window.validateAllClinicalSubQuestions();
      } else {
        appState.clinicalRunState.currentIndex++;
        renderClinicalSequentialView();
      }
      return;
    }

    if (appState.selectedOptionIds.size === 0) return;
    verifySequentialSubQuestion(subQ);
    return;
  }

  if (appState.selectedOptionIds.size === 0) return;

  appState.isEvaluating = true;

  const correctOptions = (appState.currentQuestion.options || []).filter(o => o.is_correct);
  const correctLetters = correctOptions.map(o => o.letter).sort();

  const selectedLetters = [];
  document.querySelectorAll('.option-item.selected').forEach(el => {
    selectedLetters.push(el.dataset.letter);
  });
  selectedLetters.sort();

  const isCorrect = (correctLetters.length === selectedLetters.length) &&
    correctLetters.every((letter, idx) => letter === selectedLetters[idx]);

  if (isCorrect) {
    handleAnswerSuccess();
  } else {
    await handleAnswerFailure(selectedLetters, correctLetters.join(', '));
  }
}

async function handleSubmitCroq() {
  if (!appState.currentQuestion || !appState.currentQuestion.is_croq || appState.isEvaluating) return;

  if (appState.isClinicalRunActive && appState.clinicalRunState && appState.clinicalRunState.mode === 'sequential') {
    const subQ = appState.clinicalRunState.subQuestions[appState.clinicalRunState.currentIndex];
    const isAlreadyEvaluated = !!(appState.clinicalRunState.cardEvaluations && appState.clinicalRunState.cardEvaluations[subQ.uid]);
    if (isAlreadyEvaluated) {
      const isLast = appState.clinicalRunState.currentIndex === appState.clinicalRunState.subQuestions.length - 1;
      if (isLast) {
        window.validateAllClinicalSubQuestions();
      } else {
        appState.clinicalRunState.currentIndex++;
        renderClinicalSequentialView();
      }
      return;
    }

    verifySequentialCroqSubQuestion(subQ);
    return;
  }

  const userInput = document.getElementById('arena-croq-input')?.value?.trim() || '';
  if (!userInput) {
    showAppToast("Veuillez saisir votre réponse avant de lancer l'évaluation.", { type: 'warning' });
    return;
  }

  appState.isEvaluating = true;
  const btn = document.getElementById('btn-submit-croq');
  if (btn) {
    btn.disabled = true;
    btn.innerHTML = `<i data-lucide="loader" class="spin"></i> <span>Évaluation par IA en cours...</span>`;
    refreshLucide(btn);
  }

  try {
    const evalResult = await geminiService.evaluateCroq(
      appState.currentQuestion.question,
      appState.currentQuestion.clinical_case,
      appState.currentQuestion.croq_answer,
      userInput,
      appState.currentQuestion
    );

    if (evalResult.isValid && evalResult.score >= 75) {
      handleAnswerSuccess(evalResult.score, evalResult.feedback);
    } else {
      await handleAnswerFailure(
        [userInput],
        appState.currentQuestion.croq_answer,
        true,
        evalResult.score,
        evalResult.feedback
      );
    }
  } catch (err) {
    console.error('CROQ error:', err);
    showAppToast(
      err.message && err.message.includes('API Gemini')
        ? err.message
        : "Une erreur est survenue lors de l'évaluation IA. Fallback activé.",
      { type: 'warning' }
    );
  } finally {
    appState.isEvaluating = false;
    if (btn) {
      btn.disabled = false;
      btn.innerHTML = `<i data-lucide="sparkles"></i> <span>Évaluer par IA (Gemini)</span>`;
      refreshLucide(btn);
    }
  }
}

function handleAnswerSuccess(score = null, _feedback = null, customLetters = null) {
  const curQ = appState.currentQuestion;
  if (!curQ) return;
  const modCtx = resolveAiModuleContext(curQ);

  let letters = customLetters;
  if (!letters) {
    if (curQ.is_croq) {
      const croqVal = document.getElementById('arena-croq-input')?.value?.trim();
      letters = croqVal ? [croqVal] : [];
    } else {
      letters = Array.from(document.querySelectorAll('.option-item.selected')).map(el => el.dataset.letter).sort();
    }
  }

  pushToAnsweredHistory(curQ, letters, true, score);

  const result = queueEngine.handleSuccess(curQ.uid);
  queueEngine.incrementTodayCount();
  studyTracker.recordAnswer(true, curQ.chapterId || null, curQ.uid || null);
  updateArenaDailyBadge();
  if (appState.currentView === 'stats') renderStatsUI();
  appState.firebaseSyncService?.triggerAutoPush();

  if (result.permanentlyRemoved) {
    triggerMasteryConfetti();
    if (curQ.clinical_case && curQ.clinical_case.trim()) {
      updateClinicalUncleanedBadge(curQ);
    }
  }

  const defaultActions = document.getElementById('arena-default-actions');
  if (defaultActions) defaultActions.style.display = 'none';
  const banner = document.getElementById('arena-success-banner');
  const bannerText = document.getElementById('arena-success-text');

  if (bannerText) {
    if (result.permanentlyRemoved) {
      bannerText.innerHTML = `<strong>Éliminée pour de bon ! 🎉</strong> Cette question a été validée avec succès (${result.target}/${result.target}) et n'apparaîtra plus.`;
    } else if (result.isPenultimate) {
      const scoreText = score ? ` (Score : ${score}%)` : '';
      bannerText.innerHTML = `<strong>Dernier palier avant élimination ! 🎯</strong> Validée ${result.newCurrent}/${result.target} fois. Placée parmi les 50% dernières questions restantes (+${result.pushDistance} cartes).`;
    } else {
      const scoreText = score ? ` (Score : ${score}%)` : '';
      bannerText.innerHTML = `<strong>Bonne réponse${scoreText} !</strong> Validée ${result.newCurrent}/${result.target} fois. Repoussée de ${result.pushDistance} cartes.`;
    }
  }

  if (banner) banner.style.display = 'flex';
  const btnSnoozeSuccess = document.getElementById('btn-snooze-question');
  if (btnSnoozeSuccess) btnSnoozeSuccess.style.display = 'none';

  if (curQ.options) {
    document.querySelectorAll('.option-item').forEach(el => {
      const letter = el.dataset.letter;
      const isCor = (curQ.options || []).some(o => o.letter === letter && o.is_correct);
      if (isCor) {
        el.classList.add('correct-highlight');
      }
    });
  }

  const expBox = document.getElementById('arena-explanation-box');
  const expText = document.getElementById('arena-explanation-text');
  if (expBox && expText) {
    if (curQ.explanation && curQ.explanation.trim()) {
      expText.innerHTML = formatMedicalContent(curQ.explanation.trim());
    } else {
      expText.innerHTML = `<em>Réponse officielle validée conformément aux critères du cours <strong>${escapeHtml(curQ.chapterTitle || modCtx.defaultChapter)}</strong>.</em>`;
    }
    expBox.style.display = 'flex';
  }

  renderArenaAiExplanation(curQ);

  appState.isCurrentQuestionAnswered = true;
  window.toggleArenaChapterTitle(true);
  const views = getDomViews();
  refreshLucide(views.arena);
}

async function handleAnswerFailure(userAnswerLetters, correctAnswerText, isCroq = false, score = 0, _feedback = '') {
  const targetQuestion = appState.currentQuestion;
  if (!targetQuestion) return;
  const targetUid = targetQuestion.uid;
  const modals = getDomModals();

  pushToAnsweredHistory(targetQuestion, userAnswerLetters, false, score);

  const result = queueEngine.handleFailure(targetUid);
  studyTracker.recordAnswer(false, targetQuestion.chapterId || null, targetUid);
  updateArenaDailyBadge();
  if (appState.currentView === 'stats') renderStatsUI();
  appState.firebaseSyncService?.triggerAutoPush();
  appState.isCurrentQuestionAnswered = true;

  const btnSnoozeFail = document.getElementById('btn-snooze-question');
  if (btnSnoozeFail) btnSnoozeFail.style.display = 'none';
  window.toggleArenaChapterTitle(true);

  let penaltyTitle = '';
  let penaltyDesc = '';

  if (result.newTarget >= 10) {
    if (result.decremented) {
      penaltyTitle = `Plafond de 10 atteint : progression diminuée (${result.previousCurrent}/10 ➔ ${result.current}/10)`;
      penaltyDesc = `Cette question a été ratée (${result.mistakes} faute${result.mistakes > 1 ? 's' : ''}). Le seuil étant plafonné à 10, votre progression diminue de ${result.previousCurrent}/10 à ${result.current}/10. Elle réapparaîtra dans ${result.pushDistance} cartes.`;
    } else {
      penaltyTitle = 'Pénalité maximale : seuil plafonné à 10 réussites requises';
      penaltyDesc = `Cette question a été ratée (${result.mistakes} faute${result.mistakes > 1 ? 's' : ''}). Progression actuelle : ${result.current}/10. Elle réapparaîtra dans ${result.pushDistance} cartes pour ancrer le bon réflexe.`;
    }
  } else {
    penaltyTitle = `Pénalité appliquée : seuil augmenté à ${result.newTarget} réussites requises`;
    penaltyDesc = `Cette question a été ratée (${result.mistakes} faute${result.mistakes > 1 ? 's' : ''}). Progression actuelle : ${result.current}/${result.newTarget}. Elle réapparaîtra dans ${result.pushDistance} cartes pour ancrer le bon réflexe.`;
  }

  const errTitleEl = document.getElementById('error-modal-penalty-title');
  const errDescEl = document.getElementById('error-modal-penalty-desc');
  if (errTitleEl) errTitleEl.textContent = penaltyTitle;
  if (errDescEl) errDescEl.textContent = penaltyDesc;

  const userText = isCroq ? (userAnswerLetters[0] || '') : (userAnswerLetters.join(', ') || 'Aucune réponse cochée');
  const comparisonContainer = document.getElementById('error-modal-comparison-container')
    || document.querySelector('.answer-recap-box');

  if (comparisonContainer) {
    const recapHtml = formatQuestionMistakeRecap(targetQuestion, userAnswerLetters, isCroq, userText, score);
    comparisonContainer.outerHTML = `<div id="error-modal-comparison-container">${recapHtml}</div>`;
  }

  if (targetQuestion.options) {
    document.querySelectorAll('.option-item').forEach(el => {
      const letter = el.dataset.letter;
      const isSelected = userAnswerLetters.includes(letter);
      const isCor = (targetQuestion.options || []).some(o => o.letter === letter && o.is_correct);

      if (isSelected && !isCor) {
        el.classList.add('wrong-highlight');
      } else if (isCor) {
        el.classList.add('correct-highlight');
      }
    });
  }

  const aiNoteContainer = document.getElementById('error-modal-ai-note');
  if (modals.error) {
    modals.error.dataset.questionUid = targetUid;
    modals.error.style.display = 'flex';
  }
  if (aiNoteContainer) {
    aiNoteContainer.innerHTML = `
      <div class="reasoning-loader-wrap">
        <i data-lucide="sparkles" class="spin"></i>
        <span>Consultation de l'IA Flash et formulation de la démarche clinique complète...</span>
      </div>
    `;
  }
  refreshLucide(modals.error);

  let reasoningObj;
  try {
    reasoningObj = await geminiService.generateReasoningNote(
      targetQuestion,
      userAnswerLetters,
      isCroq,
      userAnswerLetters[0] || ''
    );
  } catch (err) {
    reasoningObj = {
      note: targetQuestion.explanation || 'Réponse officielle enregistrée.',
      modelUsed: 'Moteur Local (Hors-Ligne)'
    };
  }

  saveAiExplanationForQuestion(targetUid, reasoningObj.note, reasoningObj.modelUsed, targetQuestion);

  if (modals.error && modals.error.style.display === 'flex' && modals.error.dataset.questionUid === targetUid) {
    if (aiNoteContainer) aiNoteContainer.innerHTML = formatReasoningNote(reasoningObj.note);
    const errModelTag = document.getElementById('error-modal-model-tag');
    if (errModelTag) errModelTag.textContent = reasoningObj.modelUsed;
    refreshLucide(modals.error);
  }

  const noteRecord = {
    id: `note_${Date.now()}`,
    questionUid: targetUid,
    questionText: targetQuestion.question,
    clinicalCase: targetQuestion.clinical_case || null,
    chapterTitle: targetQuestion.chapterTitle,
    options: targetQuestion.options ? JSON.parse(JSON.stringify(targetQuestion.options)) : [],
    media_urls: targetQuestion.media_urls || [],
    userAnswer: userText,
    userAnswerLetters: Array.isArray(userAnswerLetters) ? userAnswerLetters : [userAnswerLetters],
    correctAnswer: correctAnswerText,
    officialExplanation: targetQuestion.explanation || '',
    isCroq: !!isCroq,
    score: isCroq ? score : null,
    reasoningNote: reasoningObj.note,
    modelUsed: reasoningObj.modelUsed,
    timestamp: Date.now()
  };
  queueEngine.saveReasoningNote(noteRecord);
  appState.firebaseSyncService?.triggerAutoPush();

  const notesCount = queueEngine.getRawReasoningNotes().length;
  const badgeEl = document.getElementById('notebook-count-badge');
  if (badgeEl) badgeEl.textContent = notesCount;

  refreshLucide(modals.error);
}

function closeErrorModalAndContinue() {
  const modals = getDomModals();
  if (modals.error) modals.error.style.display = 'none';
  loadNextArenaQuestion();
}

function showVictoryScreen() {
  const snoozedCount = queueEngine.getSnoozedCountToday();
  const btnSnooze = document.getElementById('btn-snooze-question');
  if (btnSnooze) btnSnooze.style.display = 'none';

  const qTextEl = document.getElementById('arena-question-text');
  if (qTextEl) {
    if (snoozedCount > 0) {
      qTextEl.innerHTML = `
        <div style="text-align:center;padding:30px 10px;">
          <div style="font-size:3rem;margin-bottom:12px;">🌙</div>
          <h2 style="font-family:var(--font-heading);font-size:1.8rem;color:#c084fc;margin-bottom:8px;">
            File active terminée pour aujourd'hui !
          </h2>
          <p style="color:var(--text-muted);font-size:1rem;max-width:520px;margin:0 auto 20px;">
            Toutes les questions actives ont été travaillées. Vous avez <strong>${snoozedCount} question${snoozedCount > 1 ? 's' : ''} reportée${snoozedCount > 1 ? 's' : ''} à demain</strong>.
          </p>
          <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
            <button class="btn-primary-large" id="btn-victory-unsnooze" style="margin:0;">
              <span>Réintégrer les questions reportées</span>
            </button>
            <button class="btn-secondary" id="btn-victory-home" style="margin:0;">
              <span>Retour au Dashboard</span>
            </button>
          </div>
        </div>
      `;
      const btnUnsnooze = document.getElementById('btn-victory-unsnooze');
      if (btnUnsnooze) btnUnsnooze.onclick = () => window.unsnoozeAllSnoozedQuestions();
    } else {
      qTextEl.innerHTML = `
        <div style="text-align:center;padding:30px 10px;">
          <div style="font-size:3rem;margin-bottom:12px;">🏆</div>
          <h2 style="font-family:var(--font-heading);font-size:1.8rem;color:var(--emerald);margin-bottom:8px;">
            Félicitations Majeur de Promo !
          </h2>
          <p style="color:var(--text-muted);font-size:1rem;max-width:500px;margin:0 auto 20px;">
            Toutes les questions sélectionnées ont été nettoyées et validées jusqu'à leur seuil de maîtrise.
          </p>
          <button class="btn-primary-large" id="btn-victory-home" style="margin:0 auto;">
            Retour au Dashboard
          </button>
        </div>
      `;
      triggerMasteryConfetti();
    }
  }

  const optionsContainer = document.getElementById('arena-options-container');
  const croqContainer = document.getElementById('arena-croq-container');
  const defaultActions = document.getElementById('arena-default-actions');
  if (optionsContainer) optionsContainer.innerHTML = '';
  if (croqContainer) croqContainer.style.display = 'none';
  if (defaultActions) defaultActions.style.display = 'none';

  const btnHome = document.getElementById('btn-victory-home');
  if (btnHome) btnHome.onclick = () => navigateToView('dashboard');
}

// ============================================================================
// ARENA AI TUTOR CHAT CONTROLLER
// ============================================================================
function renderExistingChatMessages() {
  const listEl = document.getElementById('chatbox-messages-list');
  if (!listEl) return;
  listEl.innerHTML = '';
  renderChatWelcome();
  appState.arenaChatHistory.forEach(msg => {
    const bubble = document.createElement('div');
    if (msg.role === 'user') {
      bubble.className = 'chat-bubble bubble-user';
      bubble.textContent = msg.text;
    } else {
      bubble.className = 'chat-bubble bubble-ai';
      bubble.innerHTML = formatMedicalContent(msg.text);
    }
    listEl.appendChild(bubble);
  });
  listEl.scrollTop = listEl.scrollHeight;
  refreshLucide(listEl);
}

window.toggleArenaChat = function(forceOpen = null) {
  const chatbox = document.getElementById('arena-ai-chatbox');
  const btn = document.getElementById('btn-arena-ai-chat');
  if (!chatbox) return;

  const isOpen = (forceOpen !== null) ? !forceOpen : (chatbox.style.display !== 'none');
  if (isOpen) {
    chatbox.style.display = 'none';
    if (btn) btn.classList.remove('is-active');
    appState.chatContextQuestionOverride = null;
  } else {
    chatbox.style.display = 'flex';
    if (btn) btn.classList.add('is-active');
    updateArenaChatContext();
    if (appState.arenaChatHistory.length === 0) {
      renderChatWelcome();
    } else {
      renderExistingChatMessages();
    }
    const inputEl = document.getElementById('chatbox-text-input');
    if (inputEl) setTimeout(() => inputEl.focus(), 150);
  }
  refreshLucide(chatbox);
};

window.clearArenaChat = function() {
  const effQ = getActiveChatQuestion();
  appState.arenaChatHistory = [];
  if (effQ && effQ.uid) {
    delete appState.questionChatHistories[effQ.uid];
  }
  renderChatWelcome();
  const inputEl = document.getElementById('chatbox-text-input');
  if (inputEl) inputEl.value = '';
};

window.sendChatPrompt = function(promptText) {
  if (!promptText || !promptText.trim()) return;
  const inputEl = document.getElementById('chatbox-text-input');
  if (inputEl) inputEl.value = promptText;
  executeSendMessage(promptText.trim());
};

window.handleChatSubmit = function(event) {
  if (event) event.preventDefault();
  const inputEl = document.getElementById('chatbox-text-input');
  if (!inputEl) return;
  const text = inputEl.value.trim();
  if (!text) return;
  inputEl.value = '';
  executeSendMessage(text);
};

function updateArenaChatContext() {
  const qTextEl = document.getElementById('chatbox-q-statement');
  const ctxEl = document.getElementById('chatbox-current-context');
  const effQ = getActiveChatQuestion();
  const modCtx = resolveAiModuleContext(effQ);

  const chatTutorTitle = document.getElementById('chatbox-tutor-title');
  if (chatTutorTitle) {
    chatTutorTitle.textContent = `Tuteur IA ${modCtx.moduleName}`;
  }

  if (effQ) {
    appState.arenaChatHistory = appState.questionChatHistories[effQ.uid] ? [...appState.questionChatHistories[effQ.uid]] : [];
    const chatbox = document.getElementById('arena-ai-chatbox');
    if (chatbox && chatbox.style.display !== 'none') {
      if (appState.arenaChatHistory.length > 0) {
        renderExistingChatMessages();
      } else {
        renderChatWelcome();
      }
    }

    const clinicalCtx = buildClinicalCaseContext(effQ);

    if (qTextEl) {
      if (clinicalCtx && clinicalCtx.isClinicalCase) {
        const qStatement = effQ.question || effQ.statement || '';
        qTextEl.textContent = `Cas Clinique (Q${clinicalCtx.currentNum}/${clinicalCtx.totalCount}) : ${qStatement.length > 70 ? qStatement.slice(0, 70) + '...' : qStatement}`;
      } else {
        const qText = effQ.question || effQ.statement || `Question ${modCtx.moduleName}`;
        qTextEl.textContent = qText.length > 80 ? qText.slice(0, 80) + '...' : qText;
      }
    }
    if (ctxEl) {
      if (clinicalCtx && clinicalCtx.isClinicalCase) {
        const prefixStr = clinicalCtx.casePrefix ? `Cas Clinique ${clinicalCtx.casePrefix}` : 'Cas Clinique';
        ctxEl.innerHTML = `<span style="color:var(--cyan);font-weight:700;">${escapeHtml(prefixStr)}</span> • Question ${clinicalCtx.currentNum}/${clinicalCtx.totalCount} <span style="font-size:0.68rem;background:rgba(0,212,255,0.15);padding:1px 6px;border-radius:4px;color:var(--cyan);margin-left:4px;">Contexte Q1-${clinicalCtx.currentNum} actif</span>`;
      } else {
        const isHistory = !appState.chatContextQuestionOverride && appState.historyCursor >= 0;
        const isRevealed = Boolean(appState.chatContextQuestionOverride) || isArenaChapterRevealed();
        const blurClass = isRevealed ? 'is-revealed' : 'is-blurred';
        const blurTitle = isRevealed
          ? 'Cours visible (Cliquer pour masquer)'
          : "Cours masqué jusqu'à ce que vous répondiez (Cliquer pour afficher)";
        const histSuffix = isHistory ? ` (QCM -${appState.historyCursor + 1})` : '';

        ctxEl.innerHTML = `${escapeHtml(modCtx.moduleName)} — <span class="chatbox-chapter-blurred ${blurClass}" onclick="window.toggleArenaChapterTitle()" title="${blurTitle}">${escapeHtml(effQ.chapterTitle || 'Général')}</span>${histSuffix}`;
      }
    }
  }
}

function renderChatWelcome() {
  const listEl = document.getElementById('chatbox-messages-list');
  if (!listEl) return;
  const effQ = getActiveChatQuestion();
  const modCtx = resolveAiModuleContext(effQ);
  const chapTitle = effQ ? (effQ.chapterTitle || modCtx.defaultChapter) : modCtx.defaultChapter;
  const isHistory = !appState.chatContextQuestionOverride && appState.historyCursor >= 0;
  const isRevealed = Boolean(appState.chatContextQuestionOverride) || isArenaChapterRevealed();
  const blurClass = isRevealed ? 'is-revealed' : 'is-blurred';
  const blurTitle = isRevealed
    ? 'Cours visible (Cliquer pour masquer)'
    : "Cours masqué jusqu'à ce que vous répondiez (Cliquer pour afficher)";

  const clinicalCtx = effQ ? buildClinicalCaseContext(effQ) : null;

  if (clinicalCtx && clinicalCtx.isClinicalCase) {
    listEl.innerHTML = `
      <div class="chat-bubble bubble-ai">
        <p>👋 Bonjour ! Je suis votre <strong>${escapeHtml(modCtx.tutorTitle)}</strong>.</p>
        <p>🎯 <strong>Contexte Intégral du Cas Clinique Activé :</strong></p>
        <p>J'ai sous les yeux l'énoncé complet du cas ainsi que l'évolution des <strong>questions 1 à ${clinicalCtx.currentNum} sur ${clinicalCtx.totalCount}</strong> avec leurs énoncés, propositions, réponses et explications.</p>
        <p style="font-size:0.78rem;color:var(--text-muted);margin-top:6px;">
          Posez-moi votre question sur ce dossier ou cliquez sur une suggestion rapide :
        </p>
      </div>
    `;
  } else {
    listEl.innerHTML = `
      <div class="chat-bubble bubble-ai">
        <p>👋 Bonjour ! Je suis votre <strong>${escapeHtml(modCtx.tutorTitle)}</strong>.</p>
        <p>Je connais par cœur l'énoncé, le cas clinique, les propositions et la justification officielle de ce QCM ${isHistory ? '<strong>en cours de consultation</strong>' : ''} en <strong class="chatbox-chapter-blurred ${blurClass}" onclick="window.toggleArenaChapterTitle()" title="${blurTitle}">${escapeHtml(chapTitle)}</strong>.</p>
        <p style="font-size:0.78rem;color:var(--text-muted);margin-top:6px;">
          Posez-moi votre question directement ou cliquez sur une suggestion rapide :
        </p>
      </div>
    `;
  }
}

async function executeSendMessage(userText) {
  const effQ = getActiveChatQuestion();
  if (!effQ) return;
  const targetUid = effQ.uid;
  const listEl = document.getElementById('chatbox-messages-list');
  if (!listEl) return;

  appState.arenaChatHistory.push({ role: 'user', text: userText, timestamp: Date.now() });
  if (targetUid) {
    appState.questionChatHistories[targetUid] = [...appState.arenaChatHistory];
  }

  const userBubble = document.createElement('div');
  userBubble.className = 'chat-bubble bubble-user';
  userBubble.textContent = userText;
  listEl.appendChild(userBubble);
  listEl.scrollTop = listEl.scrollHeight;

  const loadingBubble = document.createElement('div');
  loadingBubble.className = 'chat-bubble bubble-ai is-loading';
  loadingBubble.id = 'chatbox-loading-indicator';
  loadingBubble.innerHTML = `
    <div class="typing-indicator"><span></span><span></span><span></span></div>
    <span>Gemini Flash analyse ce QCM...</span>
  `;
  listEl.appendChild(loadingBubble);
  listEl.scrollTop = listEl.scrollHeight;

  const sendBtn = document.getElementById('btn-chat-send');
  const inputEl = document.getElementById('chatbox-text-input');
  if (sendBtn) sendBtn.disabled = true;
  if (inputEl) inputEl.disabled = true;

  try {
    const historyForAi = appState.arenaChatHistory.slice(0, -1);
    const clinicalContext = buildClinicalCaseContext(effQ);
    const response = await geminiService.askAboutQuestion(effQ, historyForAi, userText, clinicalContext);

    if (targetUid) {
      if (!appState.questionChatHistories[targetUid]) appState.questionChatHistories[targetUid] = [];
      appState.questionChatHistories[targetUid].push({ role: 'ai', text: response.text, modelUsed: response.modelUsed, timestamp: Date.now() });
    }

    const currentEffQ = getActiveChatQuestion();
    if (currentEffQ && currentEffQ.uid === targetUid) {
      const existingLoader = document.getElementById('chatbox-loading-indicator');
      if (existingLoader) existingLoader.remove();

      appState.arenaChatHistory = [...appState.questionChatHistories[targetUid]];
      const aiBubble = document.createElement('div');
      aiBubble.className = 'chat-bubble bubble-ai';
      aiBubble.innerHTML = formatMedicalContent(response.text);
      listEl.appendChild(aiBubble);

      const modelTag = document.getElementById('chatbox-model-tag');
      if (modelTag && response.modelUsed) {
        modelTag.textContent = response.modelUsed;
      }
    }
  } catch (err) {
    console.error('Chat error:', err);
    const currentEffQ = getActiveChatQuestion();
    if (currentEffQ && currentEffQ.uid === targetUid) {
      const existingLoader = document.getElementById('chatbox-loading-indicator');
      if (existingLoader) existingLoader.remove();

      const errBubble = document.createElement('div');
      errBubble.className = 'chat-bubble bubble-ai';
      errBubble.innerHTML = `⚠️ ${escapeHtml(err.message || 'Erreur de réponse IA')}`;
      listEl.appendChild(errBubble);
    }
  } finally {
    if (sendBtn) sendBtn.disabled = false;
    if (inputEl) {
      inputEl.disabled = false;
      inputEl.focus();
    }
    listEl.scrollTop = listEl.scrollHeight;
    refreshLucide(listEl);
  }
}


// --- src/views/notebookView.js ---
// ============================================================================
// Carnet de Raisonnement IA & Sélection des Chapitres
// ============================================================================

const NOTEBOOK_PAGE_SIZE = 30;

let notebookSelectedChapter = '';
let notebookSortBy = 'date'; // 'date' | 'mistakes' | 'chapter' | 'score'
let notebookSortOrder = 'desc'; // 'desc' | 'asc'
let notebookViewMode = 'chapter'; // 'chapter' | 'flat'
let notebookVisibleLimit = NOTEBOOK_PAGE_SIZE;

function resetNotebookViewFilters() {
  notebookSelectedChapter = '';
  notebookVisibleLimit = NOTEBOOK_PAGE_SIZE;
  const chapFilterSelect = document.getElementById('notebook-chapter-filter');
  if (chapFilterSelect) chapFilterSelect.value = '';
  const notebookSearch = document.getElementById('notebook-search-input');
  if (notebookSearch) notebookSearch.value = '';
}

function setNotebookSortBy(sortBy) {
  notebookSortBy = sortBy || 'date';
  notebookVisibleLimit = NOTEBOOK_PAGE_SIZE;
}

function toggleNotebookSortOrder() {
  notebookSortOrder = (notebookSortOrder === 'desc') ? 'asc' : 'desc';
  notebookVisibleLimit = NOTEBOOK_PAGE_SIZE;
  updateSortOrderButtonUI();
}

function setNotebookViewMode(mode) {
  notebookViewMode = (mode === 'flat') ? 'flat' : 'chapter';
  notebookVisibleLimit = NOTEBOOK_PAGE_SIZE;
}

function setNotebookSelectedChapter(chapterTitle) {
  notebookSelectedChapter = chapterTitle || '';
  notebookVisibleLimit = NOTEBOOK_PAGE_SIZE;
}

function compareQuestions(qA, qB, sortBy, sortOrder) {
  let valA;
  let valB;

  if (sortBy === 'date') {
    valA = qA.latestTimestamp || 0;
    valB = qB.latestTimestamp || 0;
  } else if (sortBy === 'mistakes') {
    valA = qA.totalMistakes || 0;
    valB = qB.totalMistakes || 0;
    if (valA === valB) {
      valA = qA.latestTimestamp || 0;
      valB = qB.latestTimestamp || 0;
    }
  } else if (sortBy === 'chapter') {
    const cmp = (qA.chapterTitle || '').localeCompare(qB.chapterTitle || '', 'fr');
    return sortOrder === 'asc' ? cmp : -cmp;
  } else if (sortBy === 'score') {
    valA = (qA.latestScore !== null && qA.latestScore !== undefined) ? qA.latestScore : (qA.isCroq ? 0 : 100);
    valB = (qB.latestScore !== null && qB.latestScore !== undefined) ? qB.latestScore : (qB.isCroq ? 0 : 100);
  } else {
    valA = qA.latestTimestamp || 0;
    valB = qB.latestTimestamp || 0;
  }

  if (sortOrder === 'asc') {
    return valA > valB ? 1 : (valA < valB ? -1 : 0);
  }
  return valA < valB ? 1 : (valA > valB ? -1 : 0);
}

function getSortSummaryLabel() {
  const dirText = notebookSortOrder === 'desc' ? 'Décroissant ⬇' : 'Croissant ⬆';
  let critText = 'Date de faute';
  if (notebookSortBy === 'mistakes') critText = "Nombre d'erreurs";
  else if (notebookSortBy === 'chapter') critText = 'Ordre alphabétique des cours';
  else if (notebookSortBy === 'score') critText = 'Score CROQ';
  return `${critText} (${dirText})`;
}

function updateSortOrderButtonUI() {
  const btn = document.getElementById('btn-toggle-sort-order');
  const label = document.getElementById('sort-order-label');
  const icon = document.getElementById('sort-order-icon');
  if (!btn || !label) return;

  if (notebookSortOrder === 'desc') {
    label.textContent = 'Décroissant ⬇';
    btn.setAttribute('data-order', 'desc');
    btn.title = 'Ordre actuel : Décroissant (Max ➔ Min). Cliquer pour passer en Croissant.';
    if (icon) icon.setAttribute('data-lucide', 'arrow-down-wide-narrow');
  } else {
    label.textContent = 'Croissant ⬆';
    btn.setAttribute('data-order', 'asc');
    btn.title = 'Ordre actuel : Croissant (Min ➔ Max). Cliquer pour passer en Décroissant.';
    if (icon) icon.setAttribute('data-lucide', 'arrow-up-narrow-wide');
  }
  refreshLucide(btn);
}

function renderQuestionCard(q, gIdx, qIdx, rankNumber = null) {
  const qDomId = `qcard_${gIdx}_${qIdx}`;
  const latestAttempt = q.attempts[0];
  const latestDateStr = latestAttempt.timestamp
    ? new Date(latestAttempt.timestamp).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })
    : '';

  let switcherHtml = '';
  if (q.attempts.length > 1) {
    switcherHtml = `
      <div class="attempts-switcher-bar">
        ${q.attempts.map((att, attIdx) => {
          const timeStr = att.timestamp
            ? new Date(att.timestamp).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })
            : `Tentative ${q.attempts.length - attIdx}`;
          const scoreBadge = (att.score !== null && att.score !== undefined) ? `<span class="badge-pill-micro">${att.score}%</span>` : '';
          const label = (attIdx === 0) ? `✨ Dernière analyse (#${q.attempts.length})` : `Tentative #${q.attempts.length - attIdx}`;
          return `
            <button class="attempt-tab-btn ${attIdx === 0 ? 'active' : ''}" onclick="window.switchAttemptTab('${qDomId}', ${attIdx}, this)">
              <span>${label}</span>
              <span class="badge-pill-micro">${timeStr}</span>
              ${scoreBadge}
            </button>
          `;
        }).join('')}
      </div>
    `;
  }

  const panelsHtml = q.attempts.map((att, attIdx) => {
    let fullQ = findQuestionAcrossDatasets(att.questionUid);
    if (!fullQ) {
      fullQ = {
        uid: att.questionUid,
        question: att.questionText,
        clinical_case: att.clinicalCase || null,
        chapterTitle: att.chapterTitle || q.chapterTitle,
        options: att.options || [],
        explanation: att.officialExplanation || '',
        croq_answer: att.correctAnswer || ''
      };
    }
    if (!fullQ.media_urls && att.media_urls) {
      fullQ.media_urls = att.media_urls;
    }
    const letters = att.userAnswerLetters || (att.userAnswer ? att.userAnswer.split(',').map(s => s.trim().toUpperCase()) : []);
    const recapHtml = formatQuestionMistakeRecap(fullQ, letters, q.isCroq, att.userAnswer, att.score);
    const reasHtml = formatReasoningNote(att.reasoningNote);

    return `
      <div class="attempt-panel" id="${qDomId}_att_${attIdx}" style="${attIdx === 0 ? '' : 'display:none;'}">
        ${recapHtml}
        <div class="notebook-reasoning-section">
          <div class="notebook-reasoning-title">
            <i data-lucide="sparkles" style="width:16px;height:16px;color:var(--cyan);"></i>
            <span>Méthode &amp; Analyse Clinique Approfondie (IA Flash)</span>
          </div>
          ${reasHtml}
        </div>
      </div>
    `;
  }).join('');

  const rankBadgeHtml = rankNumber !== null ? `
    <span class="note-stat-badge stat-rank" title="Classement selon le critère de tri">
      #${rankNumber}
    </span>
  ` : '';

  const mistakesBadgeHtml = `
    <span class="note-stat-badge stat-mistakes" title="${q.totalMistakes} erreur(s) enregistrée(s)">
      <i data-lucide="alert-triangle" style="width:12px;height:12px;"></i>
      ${q.totalMistakes} faute${q.totalMistakes > 1 ? 's' : ''}
    </span>
  `;

  const scoreBadgeHtml = (q.isCroq && q.latestScore !== null && q.latestScore !== undefined) ? `
    <span class="note-stat-badge ${q.latestScore >= 75 ? 'stat-score' : 'stat-mistakes'}" title="Score obtenu au CROQ">
      Score : ${q.latestScore}%
    </span>
  ` : '';

  const questionPreview = q.questionText ? escapeHtml(q.questionText) : 'Question médicale';

  return `
    <div class="note-card grouped-question-card" id="${qDomId}" data-question-uid="${escapeHtml(q.questionUid || '')}">
      <div class="note-card-header clickable-question-header" onclick="window.toggleQuestionCard('${qDomId}', event)" title="Cliquer pour replier ou déplier cette question">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <i data-lucide="chevron-down" class="question-chevron"></i>
          ${rankBadgeHtml}
          <span class="note-chapter">${escapeHtml(q.chapterTitle)}</span>
          <span class="tag-pill ${q.isCroq ? 'tag-croq' : 'tag-qcu'}" style="font-size:0.68rem;padding:2px 8px;">
            ${q.isCroq ? 'CROQ' : 'QCM'}
          </span>
          ${mistakesBadgeHtml}
          ${scoreBadgeHtml}
        </div>
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
          ${q.attemptsCount > 1 ? `
            <span class="attempts-history-badge">
              <i data-lucide="history" style="width:13px;height:13px;"></i>
              ${q.attemptsCount} tentatives
            </span>
          ` : ''}
          <span class="note-date"><i data-lucide="calendar" style="width:11px;height:11px;display:inline;vertical-align:middle;margin-right:2px;"></i>${latestDateStr}</span>
        </div>
      </div>
      <div class="question-collapsed-preview" onclick="window.toggleQuestionCard('${qDomId}', event)" title="Cliquer pour déplier l'analyse complète de la question">
        <i data-lucide="file-text" style="width:14px;height:14px;color:var(--cyan);flex-shrink:0;"></i>
        <span class="question-collapsed-text">${questionPreview}</span>
      </div>
      ${switcherHtml}
      <div class="attempt-content-container">
        ${panelsHtml}
      </div>
    </div>
  `;
}

function resolveDefaultChapterForModule() {
  const ctx = resolveAiModuleContext({ chapterTitle: '' });
  return ctx.defaultChapter || `${ctx.moduleName} Générale`;
}

function groupNotesByChapterAndQuestion(notes) {
  const chapterMap = new Map();
  const defaultGeneralChap = resolveDefaultChapterForModule();

  notes.forEach(note => {
    const fullQ = findQuestionAcrossDatasets(note.questionUid);
    const noteCtx = note.questionUid && note.questionUid.startsWith('psy_')
      ? resolveAiModuleContext({ uid: note.questionUid })
      : null;
    const noteChapFallback = noteCtx ? noteCtx.defaultChapter : defaultGeneralChap;
    const chap = (fullQ && fullQ.chapterTitle) || (note.chapterTitle && note.chapterTitle.trim()) || noteChapFallback;
    const qKey = note.questionUid || (fullQ && fullQ.question) || note.questionText || note.id;

    if (!chapterMap.has(chap)) {
      chapterMap.set(chap, new Map());
    }
    const qMap = chapterMap.get(chap);
    if (!qMap.has(qKey)) {
      qMap.set(qKey, []);
    }
    qMap.get(qKey).push(note);
  });

  const result = [];
  for (const [chapTitle, qMap] of chapterMap.entries()) {
    const questions = [];

    for (const [qKey, attempts] of qMap.entries()) {
      attempts.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));

      const primary = attempts[0];
      const isCroq = primary.isCroq || (primary.correctAnswer && primary.correctAnswer.length > 50) || (primary.userAnswer && primary.userAnswer.length > 30);
      const stats = (queueEngine.stats && queueEngine.stats[primary.questionUid]) || null;
      const totalMistakes = Math.max(attempts.length, (stats ? stats.mistakes : 0));
      const latestTimestamp = attempts[0]?.timestamp || 0;
      const latestScore = (attempts[0]?.score !== null && attempts[0]?.score !== undefined) ? attempts[0].score : (isCroq ? 0 : null);

      questions.push({
        questionKey: qKey,
        questionUid: primary.questionUid,
        questionText: primary.questionText,
        chapterTitle: chapTitle,
        isCroq: !!isCroq,
        attemptsCount: attempts.length,
        totalMistakes,
        latestTimestamp,
        latestScore,
        attempts
      });
    }

    questions.sort((a, b) => compareQuestions(a, b, notebookSortBy, notebookSortOrder));

    const chapterLatestTimestamp = Math.max(...questions.map(q => q.latestTimestamp || 0), 0);
    const chapterTotalMistakes = questions.reduce((sum, q) => sum + q.totalMistakes, 0);

    result.push({
      chapterTitle: chapTitle,
      totalQuestions: questions.length,
      totalNotes: questions.reduce((sum, q) => sum + q.attemptsCount, 0),
      chapterLatestTimestamp,
      chapterTotalMistakes,
      questions
    });
  }

  result.sort((cA, cB) => {
    if (notebookSortBy === 'date') {
      return notebookSortOrder === 'asc'
        ? cA.chapterLatestTimestamp - cB.chapterLatestTimestamp
        : cB.chapterLatestTimestamp - cA.chapterLatestTimestamp;
    }
    if (notebookSortBy === 'mistakes') {
      return notebookSortOrder === 'asc'
        ? cA.chapterTotalMistakes - cB.chapterTotalMistakes
        : cB.chapterTotalMistakes - cA.chapterTotalMistakes;
    }
    if (notebookSortBy === 'chapter') {
      const cmp = cA.chapterTitle.localeCompare(cB.chapterTitle, 'fr');
      return notebookSortOrder === 'asc' ? cmp : -cmp;
    }
    if (notebookSortBy === 'score') {
      const avgA = cA.questions.reduce((s, q) => s + (q.latestScore ?? 50), 0) / (cA.questions.length || 1);
      const avgB = cB.questions.reduce((s, q) => s + (q.latestScore ?? 50), 0) / (cB.questions.length || 1);
      return notebookSortOrder === 'asc' ? avgA - avgB : avgB - avgA;
    }
    return cB.chapterLatestTimestamp - cA.chapterLatestTimestamp;
  });

  return result;
}

window.switchAttemptTab = function(qDomId, activeIdx, clickedBtn) {
  const parentBar = clickedBtn.closest('.attempts-switcher-bar');
  if (parentBar) {
    parentBar.querySelectorAll('.attempt-tab-btn').forEach(b => b.classList.remove('active'));
    clickedBtn.classList.add('active');
  }
  const card = document.getElementById(qDomId);
  if (card) {
    card.querySelectorAll('.attempt-panel').forEach((p, idx) => {
      p.style.display = (idx === activeIdx) ? 'block' : 'none';
    });
  }
};

window.toggleChapterGroup = function(groupId) {
  const el = document.getElementById(groupId);
  if (el) {
    el.classList.toggle('collapsed');
  }
};

window.toggleQuestionCard = function(cardId, e) {
  if (e && (e.target.closest('.attempt-tab-btn') || e.target.closest('button') || e.target.closest('a'))) {
    return;
  }
  const card = document.getElementById(cardId);
  if (card) {
    card.classList.toggle('collapsed');
  }
};

window.toggleAllChapters = function() {
  const allGroups = document.querySelectorAll('.notebook-chapter-group');
  const allCards = document.querySelectorAll('.grouped-question-card');

  const hasExpandedGroups = Array.from(allGroups).some(g => !g.classList.contains('collapsed'));
  const hasExpandedCards = Array.from(allCards).some(c => !c.classList.contains('collapsed'));
  const shouldCollapse = hasExpandedGroups || (allGroups.length === 0 && hasExpandedCards);

  allGroups.forEach(g => g.classList.toggle('collapsed', shouldCollapse));
  allCards.forEach(c => c.classList.toggle('collapsed', shouldCollapse));

  const btnText = document.getElementById('btn-toggle-all-chapters-text');
  if (btnText) {
    btnText.textContent = shouldCollapse ? 'Tout déplier' : 'Tout replier';
  }
};

window.loadMoreNotebookNotes = function() {
  notebookVisibleLimit += NOTEBOOK_PAGE_SIZE;
  const searchVal = document.getElementById('notebook-search-input')?.value || '';
  renderNotebookUI(searchVal, { preserveLimit: true });
};

function appendNotebookPaginationButton(container, renderedCount, totalQuestions) {
  if (!container || renderedCount >= totalQuestions) return;
  const remaining = totalQuestions - renderedCount;
  const nextCount = Math.min(NOTEBOOK_PAGE_SIZE, remaining);

  const wrap = document.createElement('div');
  wrap.className = 'notebook-pagination-wrap';
  wrap.innerHTML = `
    <button type="button" class="btn-notebook-load-more" onclick="window.loadMoreNotebookNotes()">
      <i data-lucide="chevron-down" style="width:15px;height:15px;"></i>
      <span>Charger les ${nextCount} fiche${nextCount > 1 ? 's' : ''} suivante${nextCount > 1 ? 's' : ''} (${renderedCount}/${totalQuestions} affichées)</span>
    </button>
  `;
  container.appendChild(wrap);
}

function renderNotebookModuleNav() {
  const navEl = document.getElementById('notebook-module-nav');
  if (!navEl) return;

  const availableModules = getAvailableModules();
  const activeModId = getActiveModuleId();

  if (availableModules.length === 0) {
    navEl.innerHTML = '';
    return;
  }

  const pillsHtml = availableModules.map(mod => {
    const isActive = mod.id === activeModId;
    const modNotesCount = queueEngine.getRawReasoningNotes(mod.id).length;
    const modMistakesCount = queueEngine.getModuleMistakesCount(mod.id);
    const titleTooltip = `${mod.title} : ${modNotesCount} note${modNotesCount > 1 ? 's' : ''}, ${modMistakesCount} faute${modMistakesCount > 1 ? 's' : ''}`;
    return `
      <button type="button"
        class="notebook-module-pill ${isActive ? 'active' : ''}"
        data-notebook-module="${escapeHtml(mod.id)}"
        title="${escapeHtml(titleTooltip)}"
        aria-pressed="${isActive ? 'true' : 'false'}">
        <span class="notebook-module-pill-name">${escapeHtml(mod.shortTitle)}</span>
        <span class="notebook-module-pill-count">${modNotesCount}</span>
      </button>
    `;
  }).join('');

  const cycleBtnHtml = availableModules.length > 1 ? `
    <button type="button"
      class="notebook-module-cycle-btn"
      id="btn-notebook-cycle-module"
      title="Basculer rapidement vers le module suivant"
      aria-label="Basculer vers le module suivant">
      <i data-lucide="arrow-left-right" style="width:13px;height:13px;"></i>
    </button>
  ` : '';

  navEl.innerHTML = `
    <div class="notebook-module-pills-wrap">
      ${pillsHtml}
    </div>
    ${cycleBtnHtml}
  `;

  navEl.querySelectorAll('[data-notebook-module]').forEach(btn => {
    btn.onclick = () => {
      const targetModId = btn.getAttribute('data-notebook-module');
      if (targetModId && targetModId !== getActiveModuleId()) {
        switchToModule(targetModId);
      }
    };
  });

  const cycleBtn = document.getElementById('btn-notebook-cycle-module');
  if (cycleBtn) {
    cycleBtn.onclick = () => {
      const currentIdx = availableModules.findIndex(m => m.id === getActiveModuleId());
      const nextMod = availableModules[(currentIdx + 1) % availableModules.length];
      if (nextMod && nextMod.id !== getActiveModuleId()) {
        switchToModule(nextMod.id);
      }
    };
  }

  refreshLucide(navEl);
}

function renderNotebookUI(filterText = '', options = {}) {
  if (!options || !options.preserveLimit) {
    notebookVisibleLimit = NOTEBOOK_PAGE_SIZE;
  }

  renderNotebookModuleNav();

  const container = document.getElementById('notebook-notes-list');
  if (!container) return;

  const activeModId = getActiveModuleId();
  const activeMod = getActiveModule();
  const activeModTitle = activeMod ? activeMod.title : 'Module';
  const activeModShort = activeMod ? activeMod.title.split('&')[0].split('(')[0].trim() : 'Module';

  const allNotes = queueEngine.getReasoningNotes(activeModId)
    .filter(n => n && (!n.questionUid || doesQuestionBelongToModule(n.questionUid, activeModId)));
  const defaultChapter = resolveDefaultChapterForModule();

  const getNoteChap = (n) => {
    if (n.chapterTitle) return n.chapterTitle;
    return defaultChapter;
  };

  const chapFilterSelect = document.getElementById('notebook-chapter-filter');
  if (chapFilterSelect) {
    const countsByChapter = new Map();
    allNotes.forEach(n => {
      const ch = getNoteChap(n);
      countsByChapter.set(ch, (countsByChapter.get(ch) || 0) + 1);
    });
    const existingChapters = Array.from(countsByChapter.keys()).sort((a, b) => a.localeCompare(b, 'fr'));
    const currentVal = notebookSelectedChapter;
    let optionsHtml = `<option value="">Tous les cours (${allNotes.length} notes)</option>`;
    existingChapters.forEach(c => {
      optionsHtml += `<option value="${escapeHtml(c)}" ${c === currentVal ? 'selected' : ''}>${escapeHtml(c)} (${countsByChapter.get(c)})</option>`;
    });
    chapFilterSelect.innerHTML = optionsHtml;
  }

  const sortSelect = document.getElementById('notebook-sort-by');
  if (sortSelect && sortSelect.value !== notebookSortBy) {
    sortSelect.value = notebookSortBy;
  }
  updateSortOrderButtonUI();

  const filtered = allNotes.filter(n => {
    const noteChap = getNoteChap(n);
    if (notebookSelectedChapter && noteChap !== notebookSelectedChapter) {
      return false;
    }
    if (!filterText) return true;
    const q = filterText.toLowerCase();
    const fullQ = findQuestionAcrossDatasets(n.questionUid);
    const optionsText = fullQ && fullQ.options ? fullQ.options.map(o => o.text).join(' ').toLowerCase() : '';
    const explanationText = (fullQ && fullQ.explanation ? fullQ.explanation.toLowerCase() : '') || (n.officialExplanation ? n.officialExplanation.toLowerCase() : '');
    const qText = (fullQ && fullQ.question ? fullQ.question.toLowerCase() : '') || (n.questionText ? n.questionText.toLowerCase() : '');
    const chapText = (fullQ && fullQ.chapterTitle ? fullQ.chapterTitle.toLowerCase() : '') || (n.chapterTitle ? n.chapterTitle.toLowerCase() : '');

    return qText.includes(q) ||
      chapText.includes(q) ||
      (n.reasoningNote && n.reasoningNote.toLowerCase().includes(q)) ||
      (n.userAnswer && n.userAnswer.toLowerCase().includes(q)) ||
      optionsText.includes(q) ||
      explanationText.includes(q);
  });

  const views = getDomViews();
  const summaryBar = document.getElementById('notebook-summary-bar');
  if (filtered.length === 0) {
    if (summaryBar) summaryBar.style.display = 'none';
    container.innerHTML = `
      <div style="text-align:center;padding:40px;color:var(--text-dim);">
        <i data-lucide="book-marked" style="width:36px;height:36px;margin:0 auto 10px;display:block;"></i>
        ${filterText || notebookSelectedChapter
          ? `Aucune note ne correspond à vos filtres actuels dans le module <strong>${escapeHtml(activeModShort)}</strong>.`
          : `Aucune note ni faute enregistrée pour le module <strong>${escapeHtml(activeModTitle)}</strong> pour le moment. Vos futures erreurs dans ce module seront automatiquement analysées et regroupées ici !`}
      </div>
    `;
    refreshLucide(views.notebook);
    return;
  }

  const groupedChapters = groupNotesByChapterAndQuestion(filtered);
  const totalQuestions = groupedChapters.reduce((sum, g) => sum + g.totalQuestions, 0);
  const totalNotes = groupedChapters.reduce((sum, g) => sum + g.totalNotes, 0);
  const totalMistakesSum = groupedChapters.reduce((sum, g) => sum + g.chapterTotalMistakes, 0);

  if (summaryBar) {
    summaryBar.style.display = 'flex';
    summaryBar.innerHTML = `
      <span class="notebook-stat-summary">
        <span class="notebook-active-mod-badge">${escapeHtml(activeModShort)}</span>
        <strong>${totalQuestions}</strong> question${totalQuestions > 1 ? 's' : ''} (${totalNotes} analyse${totalNotes > 1 ? 's' : ''} • <strong class="text-rose-soft">${totalMistakesSum}</strong> faute${totalMistakesSum > 1 ? 's' : ''}) • Tri : <strong class="text-cyan">${getSortSummaryLabel()}</strong>
      </span>
      <button class="notebook-toggle-all-btn" onclick="window.toggleAllChapters()" title="Tout replier ou tout déplier">
        <i data-lucide="chevrons-up-down" style="width:14px;height:14px;"></i>
        <span id="btn-toggle-all-chapters-text">Tout replier</span>
      </button>
    `;
  }

  container.innerHTML = '';
  let renderedQuestionsCount = 0;

  if (notebookViewMode === 'flat') {
    const allFlatQuestions = [];
    groupedChapters.forEach(g => {
      allFlatQuestions.push(...g.questions);
    });
    allFlatQuestions.sort((a, b) => compareQuestions(a, b, notebookSortBy, notebookSortOrder));

    const visibleFlat = allFlatQuestions.slice(0, notebookVisibleLimit);
    visibleFlat.forEach((q, qIdx) => {
      const cardHtml = renderQuestionCard(q, 'flat', qIdx, qIdx + 1);
      const tempDiv = document.createElement('div');
      tempDiv.innerHTML = cardHtml;
      if (tempDiv.firstElementChild) container.appendChild(tempDiv.firstElementChild);
    });
    renderedQuestionsCount = visibleFlat.length;
  } else {
    let remainingBudget = notebookVisibleLimit;

    for (let gIdx = 0; gIdx < groupedChapters.length; gIdx++) {
      if (remainingBudget <= 0) break;

      const g = groupedChapters[gIdx];
      const visibleChapQuestions = g.questions.slice(0, remainingBudget);
      remainingBudget -= visibleChapQuestions.length;
      renderedQuestionsCount += visibleChapQuestions.length;

      const chapterGroupId = `chap_group_${gIdx}`;
      const chapterGroupEl = document.createElement('div');
      chapterGroupEl.className = 'notebook-chapter-group';
      chapterGroupEl.id = chapterGroupId;

      let questionsHtml = '';
      visibleChapQuestions.forEach((q, qIdx) => {
        questionsHtml += renderQuestionCard(q, gIdx, qIdx, null);
      });

      const mistakesCountBadge = g.chapterTotalMistakes > 0 ? `
        <span class="chapter-count-badge" style="background:rgba(239, 68, 68, 0.2);color:#fca5a5;border-color:rgba(239,68,68,0.4);" title="Total des fautes dans ce cours">
          ⚠️ ${g.chapterTotalMistakes} faute${g.chapterTotalMistakes > 1 ? 's' : ''}
        </span>
      ` : '';

      const partialLabel = visibleChapQuestions.length < g.totalQuestions
        ? `${visibleChapQuestions.length}/${g.totalQuestions}`
        : `${g.totalQuestions}`;

      chapterGroupEl.innerHTML = `
        <div class="notebook-chapter-header" onclick="window.toggleChapterGroup('${chapterGroupId}')">
          <div class="notebook-chapter-title-wrap">
            <i data-lucide="folder-open" class="chapter-folder-icon"></i>
            <span class="notebook-chapter-title">${escapeHtml(g.chapterTitle)}</span>
            <span class="chapter-count-badge">${partialLabel} question${g.totalQuestions > 1 ? 's' : ''}</span>
            <span class="chapter-count-badge" style="background:rgba(0, 212, 255, 0.15);color:var(--cyan);border-color:rgba(0,212,255,0.35);">
              ${g.totalNotes} analyse${g.totalNotes > 1 ? 's' : ''} IA
            </span>
            ${mistakesCountBadge}
          </div>
          <i data-lucide="chevron-down" class="chapter-chevron"></i>
        </div>
        <div class="notebook-chapter-body notebook-chapter-questions">
          ${questionsHtml}
        </div>
      `;

      container.appendChild(chapterGroupEl);
    }
  }

  appendNotebookPaginationButton(container, renderedQuestionsCount, totalQuestions);
  refreshLucide(views.notebook);
}

// ============================================================================
// CHAPTER SELECTION MODAL
// ============================================================================
function openChaptersModal() {
  const container = document.getElementById('chapters-checkboxes-container');
  const modals = getDomModals();
  if (!container || !modals.chapters) return;
  container.innerHTML = '';

  const selectedSet = new Set(queueEngine.selectedChapterIds);

  appState.allChapters.forEach(chap => {
    const item = document.createElement('div');
    const isChecked = selectedSet.has(chap.id);
    item.className = `chapter-select-item ${isChecked ? 'checked' : ''}`;
    item.dataset.chapId = chap.id;

    item.innerHTML = `
      <div class="chapter-checkbox-wrap">
        <input type="checkbox" ${isChecked ? 'checked' : ''} style="accent-color:var(--cyan);width:16px;height:16px;">
        <span style="font-size:0.88rem;font-weight:600;">${escapeHtml(chap.title)}</span>
      </div>
      <span class="chapter-item-count">${chap.count} QCM</span>
    `;

    const checkbox = item.querySelector('input');
    item.onclick = (e) => {
      if (e.target !== checkbox) checkbox.checked = !checkbox.checked;
      item.classList.toggle('checked', checkbox.checked);
    };

    container.appendChild(item);
  });

  modals.chapters.style.display = 'flex';
  refreshLucide(modals.chapters);
}

function applyChapterSelection() {
  const selected = [];
  document.querySelectorAll('.chapter-select-item').forEach(item => {
    const checkbox = item.querySelector('input');
    if (checkbox && checkbox.checked) {
      selected.push(item.dataset.chapId);
    }
  });

  queueEngine.selectedChaptersUpdatedAt = Date.now();
  queueEngine.initSession(selected);
  const modals = getDomModals();
  if (modals.chapters) modals.chapters.style.display = 'none';
  updateDashboardUI();
  appState.firebaseSyncService?.triggerAutoPush();
}


// --- src/views/statsView.js ---
// ============================================================================
// Statistiques & Analytique Étude QCM (KPIs, Heatmap, Vélocité, Cours)
// ============================================================================

let currentStatsRange = 'today'; // 'today' | '7' | '14' | '21' | '28' | '30' | 'all' | 'custom'
let customStatsStart = '';
let customStatsEnd = '';
let selectedDayOffset = 0;
let courseTrackerMode = 'period'; // 'period' | 'global'
let courseTrackerSearchQuery = '';
let lastRenderedChapterTotals = {};
let lastRenderedPeriodLabel = '';

function setupStatsEventListeners() {
  const rangeToggle = document.getElementById('stats-range-toggle');
  const customPicker = document.getElementById('custom-range-picker');
  const customStartInput = document.getElementById('custom-date-start');
  const customEndInput = document.getElementById('custom-date-end');
  const btnApplyCustom = document.getElementById('btn-apply-custom-range');

  const btnPrevDay = document.getElementById('btn-stats-prev-day');
  if (btnPrevDay) {
    btnPrevDay.onclick = (e) => {
      e.stopPropagation();
      selectedDayOffset--;
      currentStatsRange = 'today';
      rangeToggle?.querySelectorAll('.range-btn').forEach(b => b.classList.remove('active'));
      document.getElementById('btn-range-day')?.classList.add('active');
      if (customPicker) customPicker.style.display = 'none';
      renderStatsUI();
      refreshLucide();
    };
  }

  const btnNextDay = document.getElementById('btn-stats-next-day');
  if (btnNextDay) {
    btnNextDay.onclick = (e) => {
      e.stopPropagation();
      if (selectedDayOffset < 0) {
        selectedDayOffset++;
        currentStatsRange = 'today';
        rangeToggle?.querySelectorAll('.range-btn').forEach(b => b.classList.remove('active'));
        document.getElementById('btn-range-day')?.classList.add('active');
        if (customPicker) customPicker.style.display = 'none';
        renderStatsUI();
        refreshLucide();
      }
    };
  }

  if (rangeToggle) {
    rangeToggle.querySelectorAll('.range-btn').forEach(btn => {
      btn.onclick = () => {
        rangeToggle.querySelectorAll('.range-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const r = btn.dataset.range || 'today';

        if (r === 'today') {
          if (currentStatsRange === 'today' && selectedDayOffset !== 0) {
            selectedDayOffset = 0;
          }
          currentStatsRange = 'today';
        } else {
          selectedDayOffset = 0;
          currentStatsRange = r;
        }

        if (r === 'custom') {
          if (customPicker) {
            customPicker.style.display = 'flex';
            const today = studyTracker.getTodayDateStr();
            if (customEndInput && !customEndInput.value) customEndInput.value = today;
            if (customStartInput && !customStartInput.value) {
              customStartInput.value = getDateStrWithOffset(-7);
            }
            customStatsStart = customStartInput?.value || today;
            customStatsEnd = customEndInput?.value || today;
            renderStatsUI();
          }
        } else {
          if (customPicker) customPicker.style.display = 'none';
          renderStatsUI();
        }
        refreshLucide();
      };
    });
  }

  ['box-custom-date-start', 'box-custom-date-end'].forEach(boxId => {
    const box = document.getElementById(boxId);
    if (box) {
      box.addEventListener('click', (e) => {
        const inp = box.querySelector('input[type="date"]');
        if (inp && e.target !== inp) {
          if (typeof inp.showPicker === 'function') {
            try { inp.showPicker(); } catch (_) { inp.focus(); }
          } else {
            inp.focus();
          }
        }
      });
    }
  });

  if (btnApplyCustom) {
    btnApplyCustom.onclick = () => {
      customStatsStart = customStartInput?.value || '';
      customStatsEnd = customEndInput?.value || '';
      if (!customStatsStart || !customStatsEnd) {
        showAppToast('Veuillez sélectionner une date de début et une date de fin.', { type: 'warning' });
        return;
      }
      renderStatsUI();
      refreshLucide();
    };
  }

  const cmodeToggle = document.getElementById('course-tracker-mode-toggle');
  if (cmodeToggle) {
    cmodeToggle.querySelectorAll('.course-pill-btn').forEach(btn => {
      btn.onclick = () => {
        cmodeToggle.querySelectorAll('.course-pill-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        courseTrackerMode = btn.dataset.cmode || 'period';
        renderStatsChapters(lastRenderedChapterTotals, lastRenderedPeriodLabel);
        refreshLucide();
      };
    });
  }

  const courseSearchInput = document.getElementById('course-tracker-search');
  if (courseSearchInput) {
    courseSearchInput.oninput = (e) => {
      courseTrackerSearchQuery = e.target.value;
      renderStatsChapters(lastRenderedChapterTotals, lastRenderedPeriodLabel);
      refreshLucide();
    };
  }
}

function renderStatsUI() {
  const todayStr = studyTracker.getTodayDateStr();
  const todayRecord = studyTracker.getOrCreateDayRecord(todayStr);

  let rangeDays;
  let rangeLabel = "Aujourd'hui";
  if (currentStatsRange === 'today') {
    const targetDateStr = getDateStrWithOffset(selectedDayOffset);
    const targetRecord = studyTracker.getOrCreateDayRecord(targetDateStr);
    rangeDays = [targetRecord];
    rangeLabel = getDayLabelForOffset(selectedDayOffset);
  } else if (currentStatsRange === 'custom') {
    const start = customStatsStart || document.getElementById('custom-date-start')?.value || todayStr;
    const end = customStatsEnd || document.getElementById('custom-date-end')?.value || todayStr;
    rangeDays = studyTracker.getDaysByCustomRange(start, end);
    rangeLabel = `${formatDateFr(start)} ➔ ${formatDateFr(end)}`;
  } else if (currentStatsRange === 'all') {
    rangeDays = studyTracker.getDaysByRange('all');
    rangeLabel = "Tout l'historique";
  } else if (['7', '14', '21', '28', '30'].includes(currentStatsRange)) {
    rangeDays = studyTracker.getDaysByRange(currentStatsRange);
    rangeLabel = `${currentStatsRange} jours`;
  } else {
    const targetDateStr = getDateStrWithOffset(selectedDayOffset);
    const targetRecord = studyTracker.getOrCreateDayRecord(targetDateStr);
    rangeDays = [targetRecord];
    rangeLabel = getDayLabelForOffset(selectedDayOffset);
  }

  const dayTextEl = document.getElementById('range-day-text');
  if (dayTextEl) {
    dayTextEl.textContent = (currentStatsRange === 'today') ? rangeLabel : "Aujourd'hui";
  }
  const nextDayBtn = document.getElementById('btn-stats-next-day');
  if (nextDayBtn) {
    nextDayBtn.disabled = (selectedDayOffset >= 0);
  }

  const rangeToggleEl = document.getElementById('stats-range-toggle');
  if (rangeToggleEl) {
    rangeToggleEl.querySelectorAll('.range-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.range === currentStatsRange);
    });
  }

  const periodAnalytics = (currentStatsRange === 'all')
    ? studyTracker.getGlobalAnalytics()
    : studyTracker.getAnalyticsForDays(rangeDays);

  const streakMetrics = studyTracker.getStreakMetrics();

  const streakDaysEl = document.getElementById('kpi-streak-days');
  const streakSubEl = document.getElementById('kpi-streak-sub');
  if (streakDaysEl) streakDaysEl.textContent = streakMetrics.currentStreak;
  if (streakSubEl) {
    if (currentStatsRange === 'today') {
      const studiedToday = todayRecord.totalQuestions > 0;
      streakSubEl.textContent = studiedToday
        ? `Record : ${streakMetrics.maxStreak} j • ✓ Validé aujourd'hui`
        : `Record : ${streakMetrics.maxStreak} j • ⏳ En attente aujourd'hui`;
    } else {
      const activeText = `${periodAnalytics.totalDaysActive} jour${periodAnalytics.totalDaysActive > 1 ? 's' : ''} actif${periodAnalytics.totalDaysActive > 1 ? 's' : ''}`;
      streakSubEl.textContent = `Record : ${streakMetrics.maxStreak} j • ${activeText}`;
    }
  }

  const qLabelEl = document.getElementById('kpi-questions-label');
  const qTotalEl = document.getElementById('kpi-total-questions');
  const qSubEl = document.getElementById('kpi-questions-sub');
  if (qLabelEl) {
    if (currentStatsRange === 'today') qLabelEl.textContent = "Questions (Aujourd'hui)";
    else if (currentStatsRange === 'all') qLabelEl.textContent = 'Total Questions Faites';
    else qLabelEl.textContent = `Questions (${rangeLabel})`;
  }
  if (qTotalEl) qTotalEl.textContent = formatNumber(periodAnalytics.totalQuestions);
  if (qSubEl) {
    if (currentStatsRange === 'today') {
      qSubEl.textContent = `${periodAnalytics.totalCorrect} justes • ${periodAnalytics.totalWrong} fautes`;
    } else if (currentStatsRange === 'all') {
      qSubEl.textContent = `${todayRecord.totalQuestions} aujourd'hui • ${formatNumber(periodAnalytics.totalCorrect)} justes`;
    } else {
      qSubEl.textContent = `${formatNumber(periodAnalytics.totalCorrect)} justes • ${formatNumber(periodAnalytics.totalWrong)} fautes (${todayRecord.totalQuestions} auj.)`;
    }
  }

  const accLabelEl = document.getElementById('kpi-accuracy-label');
  const accEl = document.getElementById('kpi-accuracy-pct');
  const accSubEl = document.getElementById('kpi-accuracy-sub');
  if (accLabelEl) {
    if (currentStatsRange === 'today') accLabelEl.textContent = "Précision (Aujourd'hui)";
    else if (currentStatsRange === 'all') accLabelEl.textContent = 'Précision Globale';
    else accLabelEl.textContent = `Précision (${rangeLabel})`;
  }
  if (accEl) {
    accEl.textContent = periodAnalytics.totalQuestions > 0 ? `${periodAnalytics.accuracyPct}%` : '--%';
  }
  if (accSubEl) {
    if (periodAnalytics.totalQuestions > 0) {
      accSubEl.textContent = `${formatNumber(periodAnalytics.totalCorrect)} justes • ${formatNumber(periodAnalytics.totalWrong)} fautes`;
    } else {
      accSubEl.textContent = 'Aucun QCM sur la période';
    }
  }

  const fpCardPct = document.getElementById('kpi-first-pass-pct');
  const fpCardSub = document.getElementById('kpi-first-pass-sub');
  const fpData = periodAnalytics.firstPass;

  if (fpCardPct) {
    fpCardPct.textContent = fpData.total > 0 ? `${fpData.pct}%` : '--%';
  }
  if (fpCardSub) {
    if (fpData.total > 0) {
      fpCardSub.textContent = (currentStatsRange === 'all')
        ? `${formatNumber(fpData.correct)}/${formatNumber(fpData.total)} découverts (global)`
        : `${formatNumber(fpData.correct)}/${formatNumber(fpData.total)} inédits sur période`;
    } else {
      fpCardSub.textContent = (currentStatsRange === 'all')
        ? '0 découverte'
        : '0 inédit (que des révisions)';
    }
  }

  const timeLabelEl = document.getElementById('kpi-time-label');
  const timeEl = document.getElementById('kpi-total-time');
  const sessSubEl = document.getElementById('kpi-sessions-sub');
  if (timeLabelEl) {
    if (currentStatsRange === 'today') timeLabelEl.textContent = "Temps (Aujourd'hui)";
    else if (currentStatsRange === 'all') timeLabelEl.textContent = "Temps Total d'Étude";
    else timeLabelEl.textContent = `Temps d'Étude (${rangeLabel})`;
  }
  if (timeEl) timeEl.textContent = formatDuration(periodAnalytics.totalTimeSeconds);
  if (sessSubEl) {
    sessSubEl.textContent = `${periodAnalytics.totalSessions} session${periodAnalytics.totalSessions > 1 ? 's' : ''} active${periodAnalytics.totalSessions > 1 ? 's' : ''}`;
  }

  const speedLabelEl = document.getElementById('kpi-speed-label');
  const speedEl = document.getElementById('kpi-avg-speed');
  const speedSubEl = document.getElementById('kpi-speed-sub');
  if (speedLabelEl) {
    if (currentStatsRange === 'today') speedLabelEl.textContent = "Vitesse (Aujourd'hui)";
    else if (currentStatsRange === 'all') speedLabelEl.textContent = 'Vitesse Moyenne Globale';
    else speedLabelEl.textContent = `Vitesse Moyenne (${rangeLabel})`;
  }
  if (speedEl) {
    speedEl.textContent = (periodAnalytics.totalQuestions > 0 && periodAnalytics.avgTimePerQuestion > 0)
      ? periodAnalytics.avgTimePerQuestion
      : '--';
  }
  if (speedSubEl) {
    if (periodAnalytics.totalQuestions > 0) {
      const cTime = periodAnalytics.avgTimeCorrect > 0 ? `${periodAnalytics.avgTimeCorrect}s` : '--s';
      const wTime = periodAnalytics.avgTimeWrong > 0 ? `${periodAnalytics.avgTimeWrong}s` : '--s';
      speedSubEl.textContent = `Justes : ${cTime} • Fautes : ${wTime}`;
    } else {
      speedSubEl.textContent = 'Justes : --s • Fautes : --s';
    }
  }

  const finishLabelEl = document.getElementById('kpi-finish-label');
  const finishValEl = document.getElementById('kpi-finish-value');
  const finishSubEl = document.getElementById('kpi-finish-sub');

  if (finishValEl) {
    const dashboardMetrics = queueEngine.getDashboardMetrics();
    const totalIterationsRemaining = dashboardMetrics.totalIterationsRequired;
    const countdown = getExamCountdownMetrics(totalIterationsRemaining);
    const todayTrackerObj = queueEngine.getTodayTracker();

    const globalAnalytics = studyTracker.getGlobalAnalytics();
    let speedSec = 45;
    if (periodAnalytics.totalQuestions > 0 && periodAnalytics.avgTimePerQuestion > 0) {
      speedSec = periodAnalytics.avgTimePerQuestion;
    } else if (globalAnalytics.totalQuestions > 0 && globalAnalytics.avgTimePerQuestion > 0) {
      speedSec = globalAnalytics.avgTimePerQuestion;
    }
    speedSec = Math.round(speedSec * 10) / 10;

    if (currentStatsRange === 'today') {
      if (selectedDayOffset === 0) {
        const remainingToday = Math.max(0, countdown.dailyIterationsRequired - todayTrackerObj.count);
        const totalSecNeededToday = Math.round(remainingToday * speedSec);

        if (finishLabelEl) finishLabelEl.textContent = 'Temps pour Finir (Auj.)';

        if (remainingToday === 0) {
          finishValEl.innerHTML = `<span style="color:var(--emerald);font-weight:700;">0 min</span> <small style="font-size:0.8rem;font-weight:600;color:var(--emerald);">✓ Terminé</small>`;
          if (finishSubEl) {
            finishSubEl.innerHTML = `<span style="color:var(--emerald);">✓ Objectif atteint (${todayTrackerObj.count}/${countdown.dailyIterationsRequired} QCM auj.)</span>`;
          }
        } else {
          finishValEl.innerHTML = `<span>${formatDuration(totalSecNeededToday)}</span>`;
          if (finishSubEl) {
            finishSubEl.textContent = `~${remainingToday} QCM restants auj. • ${speedSec}s/QCM`;
          }
        }
      } else {
        if (finishLabelEl) finishLabelEl.textContent = `Bilan du Jour (${rangeLabel})`;
        const dayTimeSec = periodAnalytics.totalTimeSeconds || 0;
        const dayQCount = periodAnalytics.totalQuestions || 0;
        finishValEl.innerHTML = `<span style="font-weight:700;">${formatDuration(dayTimeSec)}</span>`;
        if (finishSubEl) {
          finishSubEl.textContent = dayQCount > 0
            ? `${dayQCount} QCM réalisés ce jour-là (${periodAnalytics.totalCorrect} justes)`
            : 'Aucun QCM enregistré ce jour-là';
        }
      }
    } else {
      const totalSecNeededOverall = Math.round(totalIterationsRemaining * speedSec);
      const dailySecNeededForExam = Math.round(countdown.dailyIterationsRequired * speedSec);

      const formattedTotalTime = formatDuration(totalSecNeededOverall);
      const formattedDailyTime = formatDuration(dailySecNeededForExam);

      if (finishLabelEl) {
        finishLabelEl.textContent = (currentStatsRange === 'all')
          ? 'Temps Requis (Total & Jour)'
          : `Temps Requis (${rangeLabel})`;
      }

      if (totalIterationsRemaining === 0) {
        finishValEl.innerHTML = `<span style="color:var(--emerald);font-weight:700;">Programme Terminé ! 🎉</span>`;
        if (finishSubEl) {
          finishSubEl.textContent = 'Toutes les questions maîtrisées (100%)';
        }
      } else {
        finishValEl.innerHTML = `<span style="font-weight:700;">${formattedDailyTime}</span><small style="font-size:0.8rem;font-weight:600;color:var(--text-muted);">/j</small> • <span style="font-weight:700;">${formattedTotalTime}</span><small style="font-size:0.8rem;font-weight:600;color:var(--text-muted);"> total</small>`;
        if (finishSubEl) {
          finishSubEl.textContent = `Total : ${formattedTotalTime} (${formatNumber(totalIterationsRemaining)} QCM • ${countdown.hasDate ? 'J-' + countdown.daysLeft : 'échéance libre'})`;
        }
      }
    }
  }

  renderStatsHeatmap(studyTracker.getRawHistory());

  let chartDays;
  if (currentStatsRange === 'today') {
    chartDays = [];
    for (let i = 6; i >= 0; i--) {
      const dStr = getDateStrWithOffset(selectedDayOffset - i);
      const rec = (studyTracker.history && studyTracker.history[dStr]) ? studyTracker.history[dStr] : {
        dateStr: dStr,
        totalQuestions: 0,
        correctAnswers: 0,
        wrongAnswers: 0,
        totalTimeSeconds: 0,
        sessionsCount: 0,
        avgTimePerQuestion: 0
      };
      chartDays.push(rec);
    }
  } else {
    chartDays = rangeDays;
  }

  renderStatsActivityChart(chartDays);
  renderStatsVelocityAndProjection(periodAnalytics, rangeLabel);

  lastRenderedChapterTotals = periodAnalytics.chapterTotals || {};
  lastRenderedPeriodLabel = rangeLabel;
  renderStatsChapters(lastRenderedChapterTotals, lastRenderedPeriodLabel);

  renderStatsTimeline(rangeDays);
  renderLessonTrackerUI();
  switchStatsSubpage(getCurrentStatsSubpage(), false);
  refreshLucide();
}

function renderStatsHeatmap(history) {
  const container = document.getElementById('stats-heatmap-container');
  if (!container) return;

  const now = new Date();
  const cellWidth = 14;
  const cellHeight = 14;
  const gap = 4;
  const leftMargin = 34;
  const topMargin = 22;

  const width = leftMargin + (9 * (cellWidth + gap)) + 10;
  const height = topMargin + (7 * (cellHeight + gap)) + 6;

  const todayDayOfWeek = (now.getDay() + 6) % 7;
  const startMonday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - (8 * 7 + todayDayOfWeek));

  let svgContent = `<svg class="heatmap-svg" viewBox="0 0 ${width} ${height}" style="max-width:100%;height:auto;">`;

  const dayNames = ['Lun', '', 'Mer', '', 'Ven', '', 'Dim'];
  dayNames.forEach((name, idx) => {
    if (name) {
      const y = topMargin + idx * (cellHeight + gap) + 11;
      svgContent += `<text x="4" y="${y}" fill="#64748b" font-size="9" font-family="var(--font-body)">${name}</text>`;
    }
  });

  const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();

  for (let col = 0; col < 9; col++) {
    for (let row = 0; row < 7; row++) {
      const cellDate = new Date(startMonday.getFullYear(), startMonday.getMonth(), startMonday.getDate() + (col * 7 + row));
      const cellMidnight = new Date(cellDate.getFullYear(), cellDate.getMonth(), cellDate.getDate()).getTime();

      const x = leftMargin + col * (cellWidth + gap);
      const y = topMargin + row * (cellHeight + gap);

      if (cellMidnight > todayMidnight) {
        continue;
      }

      const year = cellDate.getFullYear();
      const month = String(cellDate.getMonth() + 1).padStart(2, '0');
      const day = String(cellDate.getDate()).padStart(2, '0');
      const dateStr = `${year}-${month}-${day}`;
      const dayData = history[dateStr] || null;

      const total = dayData ? (dayData.totalQuestions || 0) : 0;
      const correct = dayData ? (dayData.correctAnswers || 0) : 0;
      const wrong = dayData ? (dayData.wrongAnswers || 0) : 0;
      const timeSec = dayData ? (dayData.totalTimeSeconds || 0) : 0;

      let color = '#121d33';
      let stroke = 'rgba(255,255,255,0.06)';
      const dateLabel = cellDate.toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short' });
      let tooltipText;

      const hasDailyGoal = dayData && typeof dayData.dailyGoal === 'number' && dayData.dailyGoal > 0;
      if (hasDailyGoal) {
        const pct = Math.round((total / dayData.dailyGoal) * 100);
        if (total === 0) {
          // level-0: 0%
        } else if (pct >= 100) {
          color = '#00d4ff'; stroke = 'none';
        } else if (pct >= 50) {
          color = '#10b981'; stroke = 'none';
        } else if (pct >= 25) {
          color = '#047857'; stroke = 'none';
        } else {
          color = '#064e3b'; stroke = 'none';
        }
        tooltipText = total > 0
          ? `${dateLabel} : ${pct}% de l'objectif • ${total}/${dayData.dailyGoal} QCM (${correct} justes, ${wrong} fautes, ${formatDuration(timeSec)})`
          : `${dateLabel} : Aucun entraînement`;
      } else {
        // Legacy past days without recorded dailyGoal: preserve fixed-count thresholds untouched
        if (total >= 80) { color = '#00d4ff'; stroke = 'none'; }
        else if (total >= 40) { color = '#10b981'; stroke = 'none'; }
        else if (total >= 15) { color = '#047857'; stroke = 'none'; }
        else if (total >= 1) { color = '#064e3b'; stroke = 'none'; }
        tooltipText = total > 0
          ? `${dateLabel} : ${total} QCM (${correct} justes, ${wrong} fautes, ${formatDuration(timeSec)})`
          : `${dateLabel} : Aucun entraînement`;
      }

      svgContent += `
        <rect class="heatmap-day-cell" x="${x}" y="${y}" width="${cellWidth}" height="${cellHeight}" rx="3" ry="3"
              fill="${color}" stroke="${stroke}" stroke-width="1">
          <title>${escapeHtml(tooltipText)}</title>
        </rect>
      `;
    }
  }

  svgContent += '</svg>';
  container.innerHTML = svgContent;
}

function renderStatsActivityChart(rangeDays) {
  const container = document.getElementById('stats-activity-chart');
  if (!container) return;

  const totalRange = rangeDays.length;
  const chartTitleEl = document.getElementById('activity-chart-title');
  if (chartTitleEl) {
    if (currentStatsRange === 'today') {
      chartTitleEl.textContent = (selectedDayOffset === 0)
        ? 'Activité des 7 derniers jours (Volume, Justes vs Fautes & Vélocité)'
        : `Activité sur 7 jours jusqu'à ${getDayLabelForOffset(selectedDayOffset)} (Volume, Justes vs Fautes & Vélocité)`;
    } else if (currentStatsRange === 'custom') {
      const firstStr = rangeDays[0]?.dateStr ? formatDateFr(rangeDays[0].dateStr) : '';
      const lastStr = rangeDays[rangeDays.length - 1]?.dateStr ? formatDateFr(rangeDays[rangeDays.length - 1].dateStr) : '';
      chartTitleEl.textContent = `Activité Personnalisée (${firstStr} ➔ ${lastStr})`;
    } else if (['7', '14', '21', '28', '30'].includes(currentStatsRange)) {
      chartTitleEl.textContent = `Activité des ${currentStatsRange} derniers jours (Volume, Justes vs Fautes & Vélocité)`;
    } else if (totalRange <= 30) {
      chartTitleEl.textContent = `Activité des ${totalRange} derniers jours`;
    } else {
      chartTitleEl.textContent = "Historique complet d'activité";
    }
  }

  if (rangeDays.length === 0) {
    container.innerHTML = `<div class="stats-empty-state"><p>Aucune donnée d'entraînement sur cette période.</p></div>`;
    return;
  }

  const svgWidth = 840;
  const svgHeight = 250;
  const padLeft = 46;
  const padRight = 50;
  const padTop = 30;
  const padBottom = 42;

  const plotW = svgWidth - padLeft - padRight;
  const plotH = svgHeight - padTop - padBottom;

  const maxQ = Math.max(10, ...rangeDays.map(d => d.totalQuestions || 0));
  const maxVel = Math.max(60, ...rangeDays.map(d => d.avgTimePerQuestion || 0));

  let svg = `<svg class="chart-svg" viewBox="0 0 ${svgWidth} ${svgHeight}" preserveAspectRatio="none">`;

  const gridSteps = 4;
  for (let s = 0; s <= gridSteps; s++) {
    const yVal = padTop + (plotH / gridSteps) * s;
    const qValue = Math.round(maxQ - (maxQ / gridSteps) * s);
    const velValue = Math.round(maxVel - (maxVel / gridSteps) * s);

    svg += `<line x1="${padLeft}" y1="${yVal}" x2="${svgWidth - padRight}" y2="${yVal}" stroke="rgba(255,255,255,0.06)" stroke-dasharray="3,3" />`;
    svg += `<text x="${padLeft - 8}" y="${yVal + 4}" fill="#64748b" font-size="9" text-anchor="end" font-family="var(--font-body)">${qValue}</text>`;
    if (s < gridSteps) {
      svg += `<text x="${svgWidth - padRight + 8}" y="${yVal + 4}" fill="#f59e0b" font-size="9" text-anchor="start" font-family="var(--font-body)">${velValue}s</text>`;
    }
  }

  const N = rangeDays.length;
  const colWidth = plotW / N;
  const barWidth = Math.max(6, Math.min(36, colWidth * 0.65));
  const velocityPoints = [];

  rangeDays.forEach((d, i) => {
    const xCenter = padLeft + (i + 0.5) * colWidth;
    const xBar = xCenter - barWidth / 2;

    const total = d.totalQuestions || 0;
    const cor = d.correctAnswers || 0;
    const wr = d.wrongAnswers || 0;
    const speed = d.avgTimePerQuestion || 0;

    const hCor = (cor / maxQ) * plotH;
    const hWr = (wr / maxQ) * plotH;

    const yCor = padTop + plotH - hCor;
    const yWr = yCor - hWr;

    const tooltip = `${formatDateFr(d.dateStr)} : ${total} QCM (${cor} justes, ${wr} fautes) • Vitesse : ${speed || '--'}s/QCM`;

    svg += `<rect class="chart-col-bg" x="${xBar - 2}" y="${padTop}" width="${barWidth + 4}" height="${plotH}" rx="4" fill="rgba(255,255,255,0.02)" />`;

    if (total > 0) {
      if (cor > 0) {
        svg += `
          <rect class="chart-bar-rect" x="${xBar}" y="${yCor}" width="${barWidth}" height="${Math.max(2, hCor)}" rx="2" fill="var(--emerald)">
            <title>${escapeHtml(tooltip)}</title>
          </rect>
        `;
      }
      if (wr > 0) {
        svg += `
          <rect class="chart-bar-rect" x="${xBar}" y="${yWr}" width="${barWidth}" height="${Math.max(2, hWr)}" rx="2" fill="var(--rose)">
            <title>${escapeHtml(tooltip)}</title>
          </rect>
        `;
      }
      if (barWidth >= 16 || N <= 10) {
        const yTopBar = (cor > 0 && wr > 0) ? yWr : (cor > 0 ? yCor : yWr);
        svg += `
          <text x="${xCenter}" y="${yTopBar - 6}" fill="#00d4ff" font-size="${barWidth < 20 ? 9 : 10}" font-weight="700" text-anchor="middle" font-family="'Outfit', sans-serif">${total}</text>
        `;
      }
    } else {
      svg += `
        <rect class="chart-bar-rect" x="${xBar}" y="${padTop + plotH - 5}" width="${barWidth}" height="5" rx="2.5" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.18)" stroke-width="1">
          <title>${escapeHtml(formatDateFr(d.dateStr))} : Aucun entraînement (0 QCM)</title>
        </rect>
      `;
      if (N <= 10) {
        svg += `<text x="${xCenter}" y="${padTop + plotH - 9}" fill="#64748b" font-size="9" text-anchor="middle" font-family="var(--font-body)">0</text>`;
      }
    }

    if (speed > 0) {
      const yVel = padTop + plotH - (speed / maxVel) * plotH;
      velocityPoints.push({ x: xCenter, y: yVel, speed, dateStr: d.dateStr });
    }

    const shouldShowLabel = (N <= 10) || (N <= 31 && i % 3 === 0) || (i === N - 1);
    if (shouldShowLabel) {
      let labelText = '';
      let isSelectedDay = false;
      if (d.dateStr) {
        const todayStr = getDateStrWithOffset(0);
        const hierStr = getDateStrWithOffset(-1);
        const activeOffsetStr = getDateStrWithOffset(selectedDayOffset);
        isSelectedDay = (d.dateStr === activeOffsetStr);

        if (N <= 10) {
          if (d.dateStr === todayStr) {
            labelText = 'Auj.';
          } else if (d.dateStr === hierStr) {
            labelText = 'Hier';
          } else {
            const parts = d.dateStr.split('-').map(Number);
            const dt = new Date(parts[0], parts[1] - 1, parts[2]);
            const dayName = dt.toLocaleDateString('fr-FR', { weekday: 'short' });
            labelText = `${dayName} ${parts[2]}`;
          }
        } else {
          labelText = d.dateStr.slice(5).replace('-', '/');
        }
      }
      const labelColor = isSelectedDay ? '#00d4ff' : '#94a3b8';
      const labelWeight = isSelectedDay ? '700' : '500';
      svg += `<text x="${xCenter}" y="${svgHeight - padBottom + 16}" fill="${labelColor}" font-size="${N > 25 ? 9 : 10}" font-weight="${labelWeight}" text-anchor="middle" font-family="var(--font-body)">${labelText}</text>`;
    }
  });

  if (velocityPoints.length > 1) {
    const pointsStr = velocityPoints.map(p => `${p.x},${p.y}`).join(' ');
    svg += `<polyline points="${pointsStr}" fill="none" stroke="#f59e0b" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />`;
    velocityPoints.forEach(p => {
      svg += `
        <circle cx="${p.x}" cy="${p.y}" r="3.5" fill="#f59e0b" stroke="#070b14" stroke-width="1.5">
          <title>${escapeHtml(formatDateFr(p.dateStr))} • Vitesse : ${p.speed} s/QCM</title>
        </circle>
      `;
    });
  } else if (velocityPoints.length === 1) {
    const p = velocityPoints[0];
    svg += `
      <circle cx="${p.x}" cy="${p.y}" r="4" fill="#f59e0b" stroke="#070b14" stroke-width="1.5">
        <title>${escapeHtml(formatDateFr(p.dateStr))} • Vitesse : ${p.speed} s/QCM</title>
      </circle>
    `;
  }

  svg += '</svg>';
  container.innerHTML = svg;
}

function renderStatsVelocityAndProjection(analytics, periodLabel = '') {
  const velCorEl = document.getElementById('stat-vel-correct');
  const velWrEl = document.getElementById('stat-vel-wrong');
  const cadenceEl = document.getElementById('stat-cadence-observed');
  const projTextEl = document.getElementById('stat-exam-projection-text');

  if (velCorEl) velCorEl.textContent = analytics.avgTimeCorrect ? `${analytics.avgTimeCorrect} s` : '-- s';
  if (velWrEl) velWrEl.textContent = analytics.avgTimeWrong ? `${analytics.avgTimeWrong} s` : '-- s';

  const activeDays = Math.max(1, analytics.totalDaysActive);
  const observedCadence = Math.round(analytics.totalQuestions / activeDays);
  if (cadenceEl) {
    if (analytics.totalQuestions === 0) {
      cadenceEl.textContent = '0 QCM sur la période';
    } else if (currentStatsRange === 'today') {
      cadenceEl.textContent = `${analytics.totalQuestions} QCM aujourd'hui`;
    } else {
      cadenceEl.textContent = `${observedCadence} QCM / jour actif (${analytics.totalDaysActive} j)`;
    }
  }

  if (!projTextEl) return;

  const dashboardMetrics = queueEngine.getDashboardMetrics();
  const iterationsRemaining = dashboardMetrics.totalIterationsRequired;
  const countdown = getExamCountdownMetrics(iterationsRemaining);

  let effectiveCadence = observedCadence;
  let cadenceNote = `observée (${periodLabel || 'sur la période'})`;
  if (effectiveCadence === 0) {
    const globalA = studyTracker.getGlobalAnalytics();
    if (globalA.totalQuestions > 0) {
      effectiveCadence = Math.round(globalA.totalQuestions / Math.max(1, globalA.totalDaysActive));
      cadenceNote = 'globale historique';
    }
  }

  if (effectiveCadence > 0) {
    const daysNeeded = Math.ceil(iterationsRemaining / effectiveCadence);
    const estDate = new Date();
    estDate.setDate(estDate.getDate() + daysNeeded);
    const estDateStr = estDate.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' });

    const targetDeadlineText = countdown.hasDate ? `avant le ${countdown.examDateStr} (J-${countdown.daysLeft})` : "avant l'échéance de l'examen";
    if (daysNeeded <= (countdown.daysLeft || 999)) {
      projTextEl.innerHTML = `<strong>🏆 Cadence excellente !</strong> Au rythme (${cadenceNote}) de <strong>${effectiveCadence} QCM/jour</strong>, vous aurez validé l'intégralité du programme en <strong>${daysNeeded} jours</strong> (vers le ${estDateStr}), soit ${targetDeadlineText} !`;
    } else {
      projTextEl.innerHTML = `<strong>⚠️ Recommandation Concours :</strong> Au rythme (${cadenceNote}) de ${effectiveCadence} QCM/j, il faudrait ${daysNeeded} jours pour tout nettoyer. Pour franchir la ligne d'arrivée ${targetDeadlineText}, maintenez la cadence cible de <strong>${countdown.dailyIterationsRequired} QCM/jour</strong>.`;
    }
  } else {
    const targetExamLabel = countdown.hasDate ? `vers l'examen du ${countdown.fullFormattedDate}` : 'vers votre examen';
    projTextEl.innerHTML = `<em>Répondez à vos premiers QCM pour activer la projection personnalisée ${targetExamLabel}. Cadence cible recommandée : <strong>${countdown.dailyIterationsRequired} QCM/jour</strong>.</em>`;
  }
}

function renderStatsChapters(chapterTotals = {}, periodLabel = '') {
  const container = document.getElementById('stats-chapters-breakdown');
  const badgeEl = document.getElementById('course-tracker-summary-badge');
  const titleEl = document.getElementById('course-tracker-title');
  if (!container) return;

  const activeMod = getActiveModule();
  const modTitle = activeMod ? activeMod.title : 'du module';
  const chTotalCount = appState.allChapters.length;

  const btnCmodeGlobal = document.getElementById('btn-cmode-global');
  if (btnCmodeGlobal) {
    btnCmodeGlobal.textContent = `Tous les cours (${chTotalCount})`;
    btnCmodeGlobal.title = `Progression globale sur l'ensemble des ${chTotalCount} cours`;
  }

  const query = (courseTrackerSearchQuery || '').trim().toLowerCase();

  if (courseTrackerMode === 'global') {
    if (titleEl) titleEl.textContent = 'Suivi Global : Questions par Cours';
    let totalMasteredAll = 0;

    let list = appState.allChapters.map(ch => {
      const chQuestions = appState.allQuestions.filter(q => q.chapterId === ch.id);
      const totalQ = chQuestions.length > 0 ? chQuestions.length : (ch.count || 0);

      let masteredCount = 0;
      let attemptedCount = 0;
      let totalMistakes = 0;

      chQuestions.forEach(q => {
        const st = queueEngine.stats[q.uid];
        if (st) {
          if (st.current >= st.target && st.target > 0) masteredCount++;
          if (st.current > 0 || st.mistakes > 0) attemptedCount++;
          totalMistakes += (st.mistakes || 0);
        }
      });

      totalMasteredAll += masteredCount;

      const masteredPct = totalQ > 0 ? Math.round((masteredCount / totalQ) * 100) : 0;
      const attemptedPct = totalQ > 0 ? Math.round((attemptedCount / totalQ) * 100) : 0;

      return {
        id: ch.id,
        title: ch.title,
        totalQ,
        masteredCount,
        attemptedCount,
        untouchedCount: Math.max(0, totalQ - attemptedCount),
        inProgressCount: Math.max(0, attemptedCount - masteredCount),
        totalMistakes,
        masteredPct,
        attemptedPct
      };
    });

    if (query) {
      list = list.filter(item => item.title.toLowerCase().includes(query));
    }

    list.sort((a, b) => b.masteredCount - a.masteredCount || b.attemptedCount - a.attemptedCount || a.title.localeCompare(b.title));

    if (badgeEl) {
      badgeEl.textContent = `${list.length}/${chTotalCount} cours • ${totalMasteredAll}/${appState.allQuestions.length} maîtrisés`;
    }

    if (list.length === 0) {
      container.innerHTML = `
        <div class="course-empty-period-box">
          <div class="empty-period-text">Aucun cours ne correspond à "${escapeHtml(courseTrackerSearchQuery)}".</div>
        </div>
      `;
      return;
    }

    let html = '';
    list.forEach(item => {
      const pctColor = item.masteredPct >= 75 ? 'var(--emerald)' : (item.masteredPct >= 30 ? 'var(--cyan)' : (item.masteredPct > 0 ? 'var(--amber)' : 'var(--text-muted)'));
      html += `
        <div class="chapter-stat-item course-tracking-card global-card">
          <div class="chapter-stat-header">
            <div class="course-card-title-group">
              <span class="chapter-stat-name" title="${escapeHtml(item.title)}">${escapeHtml(item.title)}</span>
              <span class="course-global-ratio-tag">${item.masteredCount}/${item.totalQ} maîtrisés</span>
            </div>
            <div class="course-card-metrics-group">
              <span class="chapter-stat-pct" style="color:${pctColor}">
                ${item.masteredPct}%
              </span>
            </div>
          </div>
          <div class="chapter-progress-track-multi">
            <div class="track-segment-mastered" style="width:${item.masteredPct}%;" title="${item.masteredCount} maîtrisés"></div>
            <div class="track-segment-attempted" style="width:${Math.max(0, item.attemptedPct - item.masteredPct)}%;" title="${item.inProgressCount} en cours"></div>
          </div>
          <div class="course-tracking-sub">
            <span class="course-sub-detail text-emerald">🏆 ${item.masteredCount} acquis</span>
            <span class="course-sub-detail text-amber">🔄 ${item.inProgressCount} en cours</span>
            <span class="course-sub-detail text-muted">⚪ ${item.untouchedCount} restants</span>
            ${item.totalMistakes > 0 ? `<span class="course-sub-detail text-rose">⚠️ ${item.totalMistakes} faute${item.totalMistakes > 1 ? 's' : ''}</span>` : ''}
          </div>
        </div>
      `;
    });
    container.innerHTML = html;
  } else {
    if (titleEl) titleEl.textContent = `Suivi des Questions (${periodLabel || 'Période'})`;
    const entries = Object.entries(chapterTotals).filter(([_, st]) => (st.correct + st.wrong) > 0);

    let list = entries.map(([chId, st]) => {
      const ch = appState.chaptersMap.get(chId) || { title: chId, count: 0 };
      const chQuestions = appState.allQuestions.filter(q => q.chapterId === chId);
      const totalInChapter = chQuestions.length > 0 ? chQuestions.length : (ch.count || 0);
      const totalDone = (st.correct || 0) + (st.wrong || 0);
      const pct = totalDone > 0 ? Math.round((st.correct / totalDone) * 100) : 0;
      const avgSpeed = (st.timeSeconds > 0 && totalDone > 0) ? Math.round((st.timeSeconds / totalDone) * 10) / 10 : 0;

      return {
        id: chId,
        title: ch.title,
        totalDone,
        correct: st.correct || 0,
        wrong: st.wrong || 0,
        pct,
        avgSpeed,
        totalInChapter
      };
    });

    if (query) {
      list = list.filter(item => item.title.toLowerCase().includes(query));
    }

    list.sort((a, b) => b.totalDone - a.totalDone || b.pct - a.pct);

    const totalQPeriod = list.reduce((sum, item) => sum + item.totalDone, 0);

    if (badgeEl) {
      badgeEl.textContent = `${list.length} cours • ${totalQPeriod} QCM faits`;
    }

    if (list.length === 0) {
      container.innerHTML = `
        <div class="course-empty-period-box">
          <div class="empty-period-icon"><i data-lucide="book-marked"></i></div>
          <div class="empty-period-title">Aucun QCM répondu sur cette période (${escapeHtml(periodLabel)})</div>
          <div class="empty-period-text">Consultez la progression globale de vos ${chTotalCount} cours (${escapeHtml(modTitle)}) :</div>
          <button type="button" class="btn-switch-cmode-global" id="btn-trigger-global-mode">
            <i data-lucide="layers" style="width:14px;height:14px;"></i>
            <span>Voir le suivi global des ${chTotalCount} cours</span>
          </button>
        </div>
      `;
      const trigBtn = document.getElementById('btn-trigger-global-mode');
      if (trigBtn) {
        trigBtn.onclick = () => {
          courseTrackerMode = 'global';
          document.querySelectorAll('.course-pill-btn').forEach(b => b.classList.remove('active'));
          document.getElementById('btn-cmode-global')?.classList.add('active');
          renderStatsChapters(chapterTotals, periodLabel);
          refreshLucide();
        };
      }
      return;
    }

    let html = '';
    list.forEach(item => {
      let colorClass = 'var(--emerald)';
      if (item.pct < 50) colorClass = 'var(--rose)';
      else if (item.pct < 75) colorClass = 'var(--amber)';

      html += `
        <div class="chapter-stat-item course-tracking-card">
          <div class="chapter-stat-header">
            <div class="course-card-title-group">
              <span class="chapter-stat-name" title="${escapeHtml(item.title)}">${escapeHtml(item.title)}</span>
              <span class="course-global-ratio-tag">${item.totalDone} QCM faits</span>
            </div>
            <div class="course-card-metrics-group">
              <span class="chapter-stat-pct" style="color:${colorClass}">${item.pct}%</span>
            </div>
          </div>
          <div class="chapter-progress-track">
            <div class="chapter-progress-fill" style="width: ${item.pct}%; background: ${colorClass};"></div>
          </div>
          <div class="course-tracking-sub">
            <span class="course-sub-detail text-emerald">✓ ${item.correct} justes</span>
            <span class="course-sub-detail text-rose">✗ ${item.wrong} fautes</span>
            ${item.avgSpeed > 0 ? `<span class="course-sub-detail text-cyan">⚡ ${item.avgSpeed}s/QCM</span>` : ''}
            <span class="course-sub-detail text-muted">(${item.totalInChapter} QCM au total dans ce cours)</span>
          </div>
        </div>
      `;
    });

    container.innerHTML = html;
  }
}

function renderStatsTimeline(days = []) {
  const container = document.getElementById('stats-daily-timeline');
  const countBadge = document.getElementById('stats-days-count-badge');
  if (!container) return;

  const activeDays = (days || [])
    .filter(d => (d && (d.totalQuestions || 0) > 0))
    .sort((a, b) => b.dateStr.localeCompare(a.dateStr));

  if (countBadge) {
    if (currentStatsRange === 'today') {
      countBadge.textContent = activeDays.length > 0 ? "Aujourd'hui (1 jour actif)" : "Aujourd'hui (0 session)";
    } else {
      countBadge.textContent = `${activeDays.length} jour${activeDays.length > 1 ? 's' : ''} actif${activeDays.length > 1 ? 's' : ''} sur la période`;
    }
  }

  if (activeDays.length === 0) {
    container.innerHTML = `
      <div class="stats-empty-state">
        <i data-lucide="calendar-x2"></i>
        <div>
          <div style="font-weight:700;color:#ffffff;margin-bottom:4px;">Aucun historique sur cette période</div>
          <div style="font-size:0.8rem;color:var(--text-muted);">Lancez une arène de QCM pour démarrer l'enregistrement de vos journées d'étude !</div>
        </div>
      </div>
    `;
    return;
  }

  const todayStr = studyTracker.getTodayDateStr();

  let html = '';
  activeDays.forEach(d => {
    const isToday = (d.dateStr === todayStr);
    const accuracy = d.totalQuestions > 0 ? Math.round((d.correctAnswers / d.totalQuestions) * 100) : 0;
    const dateFormatted = formatDateFr(d.dateStr);

    html += `
      <div class="timeline-day-card">
        <div class="timeline-day-top">
          <div class="timeline-date-wrap">
            <span class="timeline-date-badge">${escapeHtml(dateFormatted)}</span>
            ${isToday ? '<span class="timeline-day-today">Aujourd\'hui</span>' : ''}
          </div>
          <div class="timeline-badges-row">
            <span class="timeline-pill pill-count"><i data-lucide="check-square" style="width:12px;height:12px;"></i> ${d.totalQuestions} QCM</span>
            <span class="timeline-pill pill-correct">✓ ${d.correctAnswers} justes (${accuracy}%)</span>
            <span class="timeline-pill pill-wrong">✗ ${d.wrongAnswers} fautes</span>
            <span class="timeline-pill pill-time"><i data-lucide="clock" style="width:12px;height:12px;"></i> ${formatDuration(d.totalTimeSeconds)}</span>
            <span class="timeline-pill pill-sessions"><i data-lucide="zap" style="width:12px;height:12px;"></i> ${d.sessionsCount || 1} sess.</span>
            <span class="timeline-pill pill-speed">${d.avgTimePerQuestion || '--'}s/QCM</span>
          </div>
        </div>
      </div>
    `;
  });

  container.innerHTML = html;
}


// --- src/views/lessonView.js ---
// ============================================================================
// Suivi des Cours & Chronomètre d'Étude par Leçon
// ============================================================================

let currentLessonSelected = {
  name: '',
  chapterId: null
};
let lessonTimerInterval = null;
let currentStatsSubpage = 'qcm'; // 'qcm' | 'lessons'
let isLessonOutsideClickBound = false;

let currentLessonStatsRange = 'today'; // 'today' | '7' | '14' | '21' | '28' | '30' | 'all' | 'custom'
let selectedLessonDayOffset = 0;
let customLessonStatsStart = '';
let customLessonStatsEnd = '';
let currentLessonOffsetSeconds = 0;

let lessonDistModuleFilter = getActiveModuleId();
let lessonMatrixModuleFilter = getActiveModuleId();
let lessonSummaryModuleFilter = getActiveModuleId();
let lessonRecentModuleFilter = getActiveModuleId();

function getCurrentStatsSubpage() {
  return currentStatsSubpage;
}

function resetLessonViewFilters(moduleId = null) {
  const modId = moduleId || getActiveModuleId();
  currentLessonSelected = { name: '', chapterId: null };
  const searchInput = document.getElementById('lesson-search-input');
  if (searchInput) searchInput.value = '';
  const activeNameEl = document.getElementById('active-lesson-name');
  if (activeNameEl) activeNameEl.textContent = 'Aucune leçon choisie';
  const clearBtn = document.getElementById('btn-clear-lesson-input');
  if (clearBtn) clearBtn.style.display = 'none';

  lessonDistModuleFilter = modId;
  lessonMatrixModuleFilter = modId;
  lessonSummaryModuleFilter = modId;
  lessonRecentModuleFilter = modId;
}

function getModuleDisplayMeta(modId) {
  if (!modId || modId === 'all') {
    return { title: 'Tous modules', shortTitle: 'Tous', pillClass: 'mod-pedia' };
  }
  const found = findModuleById(modId);
  if (modId === 'psychiatrie' || modId === 'psychiatrie_5') {
    return { title: found?.title || 'Psychiatrie', shortTitle: 'Psy', pillClass: 'mod-psy' };
  }
  if (modId === 'pediatrie') {
    return { title: found?.title || 'Pédiatrie', shortTitle: 'Pédia', pillClass: 'mod-pedia' };
  }
  const title = found?.title || modId;
  return { title, shortTitle: title.slice(0, 6), pillClass: 'mod-pedia' };
}

function switchStatsSubpage(subtab, animate = true) {
  currentStatsSubpage = subtab;
  const btnQcm = document.getElementById('btn-subnav-qcm');
  const btnLessons = document.getElementById('btn-subnav-lessons');
  const pageQcm = document.getElementById('stats-subpage-qcm');
  const pageLessons = document.getElementById('stats-subpage-lessons');
  const rangeWrapQcm = document.getElementById('stats-qcm-range-wrap');
  const rangeWrapLessons = document.getElementById('stats-lesson-range-wrap');

  if (!pageQcm || !pageLessons) return;

  if (subtab === 'qcm') {
    if (btnQcm) btnQcm.classList.add('active');
    if (btnLessons) btnLessons.classList.remove('active');

    pageLessons.style.display = 'none';
    pageQcm.style.display = 'flex';

    if (animate) {
      pageQcm.classList.remove('slide-from-left', 'slide-from-right');
      void pageQcm.offsetWidth;
      pageQcm.classList.add('slide-from-left');
    }

    if (rangeWrapQcm) rangeWrapQcm.style.display = 'flex';
    if (rangeWrapLessons) rangeWrapLessons.style.display = 'none';
  } else {
    if (btnLessons) btnLessons.classList.add('active');
    if (btnQcm) btnQcm.classList.remove('active');

    pageQcm.style.display = 'none';
    pageLessons.style.display = 'flex';

    if (animate) {
      pageLessons.classList.remove('slide-from-left', 'slide-from-right');
      void pageLessons.offsetWidth;
      pageLessons.classList.add('slide-from-right');
    }

    if (rangeWrapQcm) rangeWrapQcm.style.display = 'none';
    if (rangeWrapLessons) rangeWrapLessons.style.display = 'flex';
    renderLessonTrackerUI();
  }
  refreshLucide();
}

function getLessonFilteredSessions(range = currentLessonStatsRange, offset = selectedLessonDayOffset, customStart = customLessonStatsStart, customEnd = customLessonStatsEnd) {
  const sessions = lessonTracker ? lessonTracker.getSessions() : [];
  if (range === 'today') {
    const targetDateStr = getDateStrWithOffset(offset);
    return sessions.filter(s => s.dateStr === targetDateStr);
  }
  if (range === 'all') {
    return [...sessions];
  }
  if (range === 'custom') {
    let start = customStart || getDateStrWithOffset(-7);
    let end = customEnd || getDateStrWithOffset(0);
    if (start > end) [start, end] = [end, start];
    return sessions.filter(s => s.dateStr >= start && s.dateStr <= end);
  }
  const numDays = parseInt(range, 10) || 7;
  const cutoff = getDateStrWithOffset(-(numDays - 1));
  const today = getDateStrWithOffset(0);
  return sessions.filter(s => s.dateStr >= cutoff && s.dateStr <= today);
}

function buildDailySeriesBetween(startDateStr, endDateStr, sessions) {
  const partsStart = startDateStr.split('-').map(Number);
  const partsEnd = endDateStr.split('-').map(Number);
  const dStart = new Date(partsStart[0], partsStart[1] - 1, partsStart[2]);
  const dEnd = new Date(partsEnd[0], partsEnd[1] - 1, partsEnd[2]);
  const dailyData = [];

  const cur = new Date(dStart);
  while (cur <= dEnd) {
    const year = cur.getFullYear();
    const month = String(cur.getMonth() + 1).padStart(2, '0');
    const day = String(cur.getDate()).padStart(2, '0');
    const dateStr = `${year}-${month}-${day}`;

    const daySessions = sessions.filter(s => s.dateStr === dateStr);
    const daySeconds = daySessions.reduce((acc, s) => acc + (s.durationSeconds || 0), 0);
    const dayNameShort = cur.toLocaleDateString('fr-FR', { weekday: 'short' });
    const dayNum = cur.getDate();

    dailyData.push({
      dateStr,
      daySeconds,
      dayLabel: `${dayNameShort} ${dayNum}`,
      dateObj: new Date(cur),
      sessionsCount: daySessions.length
    });
    cur.setDate(cur.getDate() + 1);
  }
  return dailyData;
}

function getLessonRangeDailyData(range = currentLessonStatsRange, offset = selectedLessonDayOffset, customStart = customLessonStatsStart, customEnd = customLessonStatsEnd) {
  const sessions = lessonTracker ? lessonTracker.getSessions() : [];
  const now = new Date();

  if (range === 'today') {
    const targetDateStr = getDateStrWithOffset(offset);
    const parts = targetDateStr.split('-').map(Number);
    const d = new Date(parts[0], parts[1] - 1, parts[2]);
    const daySessions = sessions.filter(s => s.dateStr === targetDateStr);
    const daySeconds = daySessions.reduce((acc, s) => acc + (s.durationSeconds || 0), 0);
    return [{
      dateStr: targetDateStr,
      daySeconds,
      dayLabel: getDayLabelForOffset(offset),
      dateObj: d,
      sessionsCount: daySessions.length
    }];
  }

  if (range === 'custom') {
    const todayStr = getDateStrWithOffset(0);
    let start = customStart || getDateStrWithOffset(-7);
    let end = customEnd || todayStr;
    if (start > end) [start, end] = [end, start];
    return buildDailySeriesBetween(start, end, sessions);
  }

  if (range === 'all') {
    const validDates = sessions.map(s => s.dateStr).filter(Boolean).sort();
    let start = validDates[0] || getDateStrWithOffset(-13);
    const end = getDateStrWithOffset(0);
    if (start > end) start = end;
    return buildDailySeriesBetween(start, end, sessions);
  }

  const dailyData = [];
  const numDays = parseInt(range, 10) || 7;
  for (let i = numDays - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + (offset || 0) - i);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    const dateStr = `${year}-${month}-${day}`;

    const daySessions = sessions.filter(s => s.dateStr === dateStr);
    const daySeconds = daySessions.reduce((acc, s) => acc + (s.durationSeconds || 0), 0);
    const isToday = ((offset || 0) === 0 && i === 0);
    const isHier = ((offset || 0) === -1 && i === 0);
    const dayNameShort = d.toLocaleDateString('fr-FR', { weekday: 'short' });
    const dayNum = d.getDate();

    let dayLabel = `${dayNameShort} ${dayNum}`;
    if (isToday) dayLabel = 'Auj.';
    else if (isHier) dayLabel = 'Hier';

    dailyData.push({
      dateStr,
      daySeconds,
      dayLabel,
      dateObj: d,
      sessionsCount: daySessions.length
    });
  }
  return dailyData;
}

function updateLessonTimerTick() {
  const active = lessonTracker ? lessonTracker.activeTimer : null;
  const headerBadge = document.getElementById('active-lesson-header-badge');
  const headerName = document.getElementById('header-lesson-name');
  const headerTime = document.getElementById('header-lesson-time');

  const digitalClock = document.getElementById('lesson-digital-clock');
  const clockDot = document.getElementById('lesson-clock-dot');
  const statusText = document.getElementById('lesson-status-text');

  if (active && active.isRunning) {
    const elapsedSec = lessonTracker.getElapsedTimeSeconds();
    const formatted = formatDigitalClockTime(elapsedSec);

    if (headerBadge) {
      headerBadge.style.display = 'inline-flex';
      if (headerName) headerName.textContent = active.lessonName;
      if (headerTime) headerTime.textContent = formatted;
    }

    const subnavTimerPill = document.getElementById('subnav-active-lesson-time');
    if (subnavTimerPill) {
      subnavTimerPill.style.display = 'inline-block';
      subnavTimerPill.textContent = formatted;
    }

    if (digitalClock) digitalClock.textContent = formatted;
    if (clockDot) {
      clockDot.className = active.isPaused ? 'clock-status-dot status-paused' : 'clock-status-dot status-running';
    }
    if (statusText) {
      statusText.textContent = active.isPaused ? 'En pause' : 'Chronomètre en cours...';
    }
  } else {
    if (headerBadge) headerBadge.style.display = 'none';
    const subnavTimerPill = document.getElementById('subnav-active-lesson-time');
    if (subnavTimerPill) subnavTimerPill.style.display = 'none';

    if (digitalClock) {
      digitalClock.textContent = currentLessonOffsetSeconds > 0
        ? formatDigitalClockTime(currentLessonOffsetSeconds)
        : '00:00:00';
    }
    if (clockDot) clockDot.className = 'clock-status-dot status-idle';
    if (statusText) {
      statusText.textContent = currentLessonOffsetSeconds > 0
        ? `Prêt (Départ : ${formatDigitalClockTime(currentLessonOffsetSeconds)})`
        : 'Prêt à démarrer';
    }
  }
}

function renderLessonAnalytics(rangeStr = currentLessonStatsRange) {
  currentLessonStatsRange = rangeStr;
  const sessions = lessonTracker ? lessonTracker.getSessions() : [];
  const periodSessions = getLessonFilteredSessions(currentLessonStatsRange, selectedLessonDayOffset, customLessonStatsStart, customLessonStatsEnd);
  const dailyData = getLessonRangeDailyData(currentLessonStatsRange, selectedLessonDayOffset, customLessonStatsStart, customLessonStatsEnd);
  const summaries = lessonTracker ? lessonTracker.getLessonSummaries() : [];

  let chartDailyData;
  let chartRangeToRender;
  if (currentLessonStatsRange === 'today') {
    chartRangeToRender = '7';
    chartDailyData = getLessonRangeDailyData('7', selectedLessonDayOffset, customLessonStatsStart, customLessonStatsEnd);
  } else {
    chartRangeToRender = currentLessonStatsRange;
    chartDailyData = dailyData;
  }

  const chartTitleEl = document.getElementById('lesson-daily-chart-title');
  const periodBadgeEl = document.getElementById('lesson-chart-period-badge');

  let periodTitleText = "Historique Quotidien d'Étude des Cours";
  let periodBadgeText = "Aujourd'hui";

  if (currentLessonStatsRange === 'today') {
    const label = getDayLabelForOffset(selectedLessonDayOffset);
    periodTitleText = (selectedLessonDayOffset === 0)
      ? "Historique Quotidien d'Étude des Cours (7 derniers jours)"
      : `Historique Quotidien d'Étude des Cours (7 jours jusqu'à ${label})`;
    periodBadgeText = '7 jours';
  } else if (currentLessonStatsRange === 'custom') {
    const sStr = customLessonStatsStart ? formatDateFr(customLessonStatsStart) : '';
    const eStr = customLessonStatsEnd ? formatDateFr(customLessonStatsEnd) : '';
    periodTitleText = `Temps d'Étude des Cours — Personnalisé (${sStr} ➔ ${eStr})`;
    periodBadgeText = `${sStr} ➔ ${eStr}`;
  } else if (currentLessonStatsRange === 'all') {
    periodTitleText = "Historique Complet d'Étude des Cours";
    periodBadgeText = "Tout l'historique";
  } else {
    periodTitleText = `Temps d'Étude des Cours — ${currentLessonStatsRange} derniers jours`;
    periodBadgeText = `${currentLessonStatsRange} jours`;
  }

  if (chartTitleEl) chartTitleEl.textContent = periodTitleText;
  if (periodBadgeEl) periodBadgeEl.textContent = periodBadgeText;

  const kpiTotalTime = document.getElementById('kpi-lesson-total-time');
  const kpiTotalSub = document.getElementById('kpi-lesson-total-sub');
  const kpiTodayTime = document.getElementById('kpi-lesson-today-time');
  const kpi7dSub = document.getElementById('kpi-lesson-7d-sub');
  const kpiAvgTime = document.getElementById('kpi-lesson-avg-time');
  const kpiAvgSub = document.getElementById('kpi-lesson-avg-sub');
  const kpiCoverageVal = document.getElementById('kpi-lesson-coverage-val');
  const kpiCoverageSub = document.getElementById('kpi-lesson-coverage-sub');

  const periodSeconds = periodSessions.reduce((acc, s) => acc + (s.durationSeconds || 0), 0);
  const totalSecondsAll = sessions.reduce((acc, s) => acc + (s.durationSeconds || 0), 0);

  const pHrs = Math.floor(periodSeconds / 3600);
  const pMins = Math.floor((periodSeconds % 3600) / 60);

  if (kpiTotalTime) {
    kpiTotalTime.textContent = periodSeconds > 0 ? `${pHrs}h ${String(pMins).padStart(2, '0')}` : '0h 00';
  }
  if (kpiTotalSub) {
    if (currentLessonStatsRange === 'all') {
      kpiTotalSub.textContent = `${sessions.length} session${sessions.length > 1 ? 's' : ''} enregistrée${sessions.length > 1 ? 's' : ''}`;
    } else {
      const allHrs = Math.floor(totalSecondsAll / 3600);
      kpiTotalSub.textContent = `${periodSessions.length} session${periodSessions.length > 1 ? 's' : ''} sur la période • Total : ${allHrs}h`;
    }
  }

  const todayDateStr = lessonTracker.getTodayDateStr();
  const todaySeconds = sessions
    .filter(s => s.dateStr === todayDateStr)
    .reduce((acc, s) => acc + (s.durationSeconds || 0), 0);

  const sevenDaysAgoMs = Date.now() - (7 * 86400000);
  const sevenDaysSeconds = sessions
    .filter(s => (s.endTime || 0) >= sevenDaysAgoMs)
    .reduce((acc, s) => acc + (s.durationSeconds || 0), 0);

  if (kpiTodayTime) {
    const todayHrs = Math.floor(todaySeconds / 3600);
    const todayMins = Math.floor((todaySeconds % 3600) / 60);
    kpiTodayTime.textContent = todaySeconds > 0 ? `${todayHrs}h ${String(todayMins).padStart(2, '0')}` : '0h 00';
  }
  if (kpi7dSub) {
    const s7Hrs = Math.floor(sevenDaysSeconds / 3600);
    const s7Mins = Math.floor((sevenDaysSeconds % 3600) / 60);
    kpi7dSub.textContent = `7 derniers jours : ${s7Hrs}h ${String(s7Mins).padStart(2, '0')}`;
  }

  if (kpiAvgTime) {
    if (periodSessions.length === 0) {
      kpiAvgTime.textContent = '--';
    } else {
      const avgSec = Math.round(periodSeconds / periodSessions.length);
      const avgH = Math.floor(avgSec / 3600);
      const avgM = Math.floor((avgSec % 3600) / 60);
      kpiAvgTime.textContent = avgH > 0 ? `${avgH}h ${String(avgM).padStart(2, '0')}` : `${avgM} min`;
    }
  }
  if (kpiAvgSub) {
    kpiAvgSub.textContent = periodSessions.length > 0 ? `${periodSessions.length} session${periodSessions.length > 1 ? 's' : ''} analysée${periodSessions.length > 1 ? 's' : ''}` : 'Focus régulier';
  }

  const allChs = (appState.allChapters && appState.allChapters.length > 0)
    ? appState.allChapters
    : ((typeof window !== 'undefined' && window.PEDIA_CHAPTERS) || []);
  const studiedChCount = allChs.filter(ch => {
    return summaries.some(s => (s.chapterId && s.chapterId === ch.id) || (s.lessonName && s.lessonName.trim().toLowerCase() === ch.title.trim().toLowerCase()));
  }).length;

  const coveragePct = allChs.length > 0 ? Math.round((studiedChCount / allChs.length) * 100) : 0;
  if (kpiCoverageVal) {
    kpiCoverageVal.textContent = `${studiedChCount} / ${allChs.length}`;
  }
  if (kpiCoverageSub) {
    kpiCoverageSub.textContent = `${coveragePct}% des cours travaillés`;
  }

  const matrixTitleEl = document.getElementById('lesson-matrix-title');
  if (matrixTitleEl) {
    matrixTitleEl.textContent = `Couverture du Programme (${allChs.length} Chapitres)`;
  }

  renderLessonDailyChart(chartRangeToRender, chartDailyData);
  renderLessonDistribution(lessonDistModuleFilter);
  renderLessonChaptersMatrix(lessonMatrixModuleFilter);
}

function renderLessonDailyChart(_rangeStr, dailyData) {
  const container = document.getElementById('lesson-daily-chart-container');
  if (!container) return;

  if (!dailyData || dailyData.length === 0) {
    container.innerHTML = '<div class="stats-empty-state"><p>Aucune donnée disponible pour cette période.</p></div>';
    return;
  }

  const daysCount = dailyData.length;
  const maxSeconds = Math.max(...dailyData.map(d => d.daySeconds || 0), 3600);
  const svgWidth = 800;
  const svgHeight = 220;
  const padLeft = 45;
  const padRight = 20;
  const padTop = 25;
  const padBottom = 40;
  const chartW = svgWidth - padLeft - padRight;
  const chartH = svgHeight - padTop - padBottom;

  const maxHrs = Math.max(1, Math.ceil(maxSeconds / 3600));

  let svgHtml = `<svg class="activity-chart-svg" viewBox="0 0 ${svgWidth} ${svgHeight}" style="max-width:100%;height:auto;display:block;">`;

  const gridSteps = [0, maxHrs / 2, maxHrs];
  gridSteps.forEach(hVal => {
    const yRatio = maxHrs > 0 ? (hVal / maxHrs) : 0;
    const yPos = padTop + chartH - (yRatio * chartH);
    svgHtml += `
      <line x1="${padLeft}" y1="${yPos}" x2="${svgWidth - padRight}" y2="${yPos}" stroke="rgba(255,255,255,0.06)" stroke-dasharray="3,3" />
      <text x="${padLeft - 8}" y="${yPos + 4}" fill="#64748b" font-size="10" text-anchor="end" font-family="var(--font-body)">${hVal % 1 === 0 ? hVal : hVal.toFixed(1)}h</text>
    `;
  });

  const totalPeriodSeconds = dailyData.reduce((acc, d) => acc + (d.daySeconds || 0), 0);

  if (daysCount === 1) {
    const item = dailyData[0];
    const barWidth = 64;
    const xCenter = padLeft + (chartW / 2);
    const x = xCenter - (barWidth / 2);
    const barHeight = (item.daySeconds / (maxHrs * 3600)) * chartH;
    const y = padTop + chartH - barHeight;

    const formattedTime = formatDuration(item.daySeconds);
    const dateLabel = item.dateObj ? item.dateObj.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) : item.dateStr;
    const tooltip = item.daySeconds > 0
      ? `${dateLabel} : ${formattedTime} d'étude (${item.sessionsCount || 0} session${(item.sessionsCount || 0) > 1 ? 's' : ''})`
      : `${dateLabel} : Aucun temps de cours enregistré`;

    const barColor = item.daySeconds > 0 ? 'url(#lessonBarGrad)' : 'rgba(255,255,255,0.04)';
    const barStroke = item.daySeconds > 0 ? '#10b981' : 'rgba(255,255,255,0.08)';

    svgHtml += `
      <rect class="lesson-bar-rect" x="${x}" y="${item.daySeconds > 0 ? y : (padTop + chartH - 4)}" width="${barWidth}" height="${Math.max(barHeight, 4)}" rx="6"
            fill="${barColor}" stroke="${barStroke}" stroke-width="1.5">
        <title>${escapeHtml(tooltip)}</title>
      </rect>
    `;

    if (item.daySeconds > 0) {
      const hrs = Math.floor(item.daySeconds / 3600);
      const mins = Math.floor((item.daySeconds % 3600) / 60);
      const label = hrs > 0 ? `${hrs}h ${String(mins).padStart(2, '0')}` : `${mins} min`;
      svgHtml += `<text x="${xCenter}" y="${y - 8}" fill="#00d4ff" font-size="12" font-weight="700" text-anchor="middle" font-family="'Outfit', sans-serif">${label}</text>`;
    } else {
      svgHtml += `<text x="${xCenter}" y="${padTop + chartH / 2}" fill="#64748b" font-size="12" text-anchor="middle" font-family="var(--font-body)">Aucune session enregistrée ce jour-là</text>`;
    }

    svgHtml += `<text x="${xCenter}" y="${padTop + chartH + 20}" fill="#94a3b8" font-size="12" font-weight="600" text-anchor="middle" font-family="var(--font-body)">${escapeHtml(item.dayLabel)} (${formatDateFr(item.dateStr)})</text>`;
  } else {
    const colStep = chartW / daysCount;
    const barWidth = Math.min(36, Math.max(6, Math.floor(colStep * 0.65)));

    dailyData.forEach((item, idx) => {
      const xCenter = padLeft + idx * colStep + (colStep / 2);
      const x = xCenter - (barWidth / 2);
      const barHeight = (item.daySeconds / (maxHrs * 3600)) * chartH;
      const y = padTop + chartH - barHeight;

      const formattedTime = formatDuration(item.daySeconds);
      const dateLabel = item.dateObj ? item.dateObj.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }) : item.dateStr;
      const tooltip = item.daySeconds > 0
        ? `${dateLabel} : ${formattedTime} d'étude (${item.sessionsCount || 0} session${(item.sessionsCount || 0) > 1 ? 's' : ''})`
        : `${dateLabel} : Aucun temps de cours enregistré`;

      svgHtml += `<rect class="chart-col-bg" x="${x - 2}" y="${padTop}" width="${barWidth + 4}" height="${chartH}" rx="4" fill="rgba(255,255,255,0.02)" />`;

      if (item.daySeconds > 0) {
        svgHtml += `
          <rect class="lesson-bar-rect" x="${x}" y="${y}" width="${barWidth}" height="${Math.max(barHeight, 4)}" rx="3"
                fill="url(#lessonBarGrad)" stroke="#10b981" stroke-width="1">
            <title>${escapeHtml(tooltip)}</title>
          </rect>
        `;

        if (barWidth >= 16 || daysCount <= 14) {
          const hrs = Math.floor(item.daySeconds / 3600);
          const mins = Math.floor((item.daySeconds % 3600) / 60);
          const label = hrs > 0 ? `${hrs}h${mins > 0 ? mins : ''}` : `${mins}m`;
          svgHtml += `<text x="${xCenter}" y="${y - 6}" fill="#00d4ff" font-size="${barWidth < 20 ? 9 : 10}" font-weight="700" text-anchor="middle" font-family="'Outfit', sans-serif">${label}</text>`;
        }
      } else {
        svgHtml += `
          <rect class="lesson-bar-rect" x="${x}" y="${padTop + chartH - 5}" width="${barWidth}" height="5" rx="2.5"
                fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.18)" stroke-width="1">
            <title>${escapeHtml(tooltip)}</title>
          </rect>
        `;
        if (daysCount <= 10) {
          svgHtml += `<text x="${xCenter}" y="${padTop + chartH - 9}" fill="#64748b" font-size="9" text-anchor="middle" font-family="var(--font-body)">—</text>`;
        }
      }

      const shouldShowLabel = (daysCount <= 10) || (daysCount <= 21 && idx % 2 === 0) || (daysCount <= 35 && idx % 3 === 0) || (daysCount > 35 && idx % 5 === 0) || (idx === daysCount - 1);
      if (shouldShowLabel) {
        const isCurrentDay = (item.dayLabel === 'Auj.' || (selectedLessonDayOffset === 0 && idx === daysCount - 1));
        const labelColor = isCurrentDay ? '#00d4ff' : '#94a3b8';
        const labelWeight = isCurrentDay ? '700' : '500';
        svgHtml += `<text x="${xCenter}" y="${padTop + chartH + 18}" fill="${labelColor}" font-size="${daysCount > 25 ? 9 : 11}" font-weight="${labelWeight}" text-anchor="middle" font-family="var(--font-body)">${escapeHtml(item.dayLabel)}</text>`;
      }
    });

    if (totalPeriodSeconds === 0) {
      svgHtml += `<text x="${padLeft + chartW / 2}" y="${padTop + chartH / 2}" fill="#64748b" font-size="12" text-anchor="middle" font-family="var(--font-body)">Aucune session de cours chronométrée sur cette période</text>`;
    }
  }

  svgHtml += `
    <defs>
      <linearGradient id="lessonBarGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#00d4ff" />
        <stop offset="100%" stop-color="#059669" />
      </linearGradient>
    </defs>
  </svg>`;
  container.innerHTML = svgHtml;
}

function renderLessonDistribution(filterMod = lessonDistModuleFilter) {
  const container = document.getElementById('lesson-distribution-container');
  if (!container) return;

  const summaries = lessonTracker ? lessonTracker.getLessonSummaries(filterMod) : [];
  const top10 = summaries.slice(0, 10);

  if (top10.length === 0) {
    const modLabel = filterMod === 'all' ? '' : ` en ${getModuleDisplayMeta(filterMod).title}`;
    container.innerHTML = `
      <div style="text-align:center;padding:24px 16px;color:var(--text-dim);font-size:0.85rem;">
        Aucune donnée de cours enregistrée${escapeHtml(modLabel)} pour le moment.
      </div>
    `;
    return;
  }

  const maxSec = Math.max(...top10.map(s => s.totalDurationSeconds || 0), 1);
  let html = '';

  top10.forEach(s => {
    const pct = Math.round((s.totalDurationSeconds / maxSec) * 100);
    const modMeta = getModuleDisplayMeta(s.moduleId);
    const modTag = (filterMod === 'all')
      ? `<span class="session-module-pill ${modMeta.pillClass}" style="margin-left:6px;font-size:0.62rem;padding:1px 5px;">${escapeHtml(modMeta.shortTitle)}</span>`
      : '';

    html += `
      <div class="lesson-dist-item">
        <div class="lesson-dist-header">
          <span class="lesson-dist-name" title="${escapeHtml(s.lessonName)}">
            <i data-lucide="book-open" style="width:13px;height:13px;color:var(--cyan);display:inline;margin-right:4px;"></i>
            ${escapeHtml(s.lessonName)}
            ${modTag}
          </span>
          <span class="lesson-dist-time">${formatDuration(s.totalDurationSeconds)}</span>
        </div>
        <div class="lesson-dist-bar-wrap">
          <div class="lesson-dist-bar-fill" style="width: ${pct}%;"></div>
        </div>
      </div>
    `;
  });

  container.innerHTML = html;
}

function renderLessonChaptersMatrix(filterMod = lessonMatrixModuleFilter) {
  const container = document.getElementById('lesson-chapters-matrix');
  const titleEl = document.getElementById('lesson-matrix-title');
  if (!container) return;

  const pediaChs = ((typeof window !== 'undefined' && window.PEDIA_CHAPTERS) || appState.allChapters || []).map(c => ({ ...c, moduleId: 'pediatrie', moduleTitle: 'Pédiatrie' }));
  const psyChs = ((typeof window !== 'undefined' && window.PSY_CHAPTERS) || []).map(c => ({ ...c, moduleId: 'psychiatrie', moduleTitle: 'Psychiatrie' }));

  let displayChapters = [];
  if (filterMod === 'pediatrie') {
    displayChapters = pediaChs;
    if (titleEl) titleEl.textContent = `Couverture Pédiatrie (${pediaChs.length} Chapitres)`;
  } else if (filterMod === 'psychiatrie') {
    displayChapters = psyChs;
    if (titleEl) titleEl.textContent = `Couverture Psychiatrie (${psyChs.length} Chapitres)`;
  } else if (filterMod !== 'all') {
    const activeMod = findModuleById(filterMod);
    displayChapters = (appState.allChapters || []).map(c => ({ ...c, moduleId: filterMod, moduleTitle: activeMod?.title || filterMod }));
    if (titleEl) titleEl.textContent = `Couverture ${activeMod?.title || filterMod} (${displayChapters.length} Chapitres)`;
  } else {
    displayChapters = [...pediaChs, ...psyChs];
    if (titleEl) titleEl.textContent = `Couverture du Programme (${displayChapters.length} Chapitres)`;
  }

  if (displayChapters.length === 0) {
    container.innerHTML = `<div style="color:var(--text-dim);font-size:0.8rem;padding:12px;">Chapitres indisponibles</div>`;
    return;
  }

  const summaries = lessonTracker ? lessonTracker.getLessonSummaries(filterMod) : [];

  function renderChapterBadge(ch, idx) {
    const chSum = summaries.find(s => (s.chapterId && s.chapterId === ch.id) || (s.lessonName && s.lessonName.trim().toLowerCase() === ch.title.trim().toLowerCase()));
    const durationSec = chSum ? chSum.totalDurationSeconds : 0;

    let levelClass = 'level-0';
    if (durationSec >= 14400) levelClass = 'level-4';
    else if (durationSec >= 7200) levelClass = 'level-3';
    else if (durationSec >= 3600) levelClass = 'level-2';
    else if (durationSec > 0) levelClass = 'level-1';

    const durationText = durationSec > 0 ? formatDuration(durationSec) : '0 min';
    const modMeta = getModuleDisplayMeta(ch.moduleId);
    const modTag = (filterMod === 'all')
      ? `<span class="session-module-pill ${modMeta.pillClass}" style="font-size:0.58rem;padding:1px 4px;margin-left:auto;">${escapeHtml(modMeta.shortTitle)}</span>`
      : '';

    return `
      <div class="chapter-matrix-badge ${levelClass}" data-chapter-id="${escapeHtml(ch.id)}" data-chapter-title="${escapeHtml(ch.title)}" data-chapter-module="${escapeHtml(ch.moduleId || 'pediatrie')}" title="${escapeHtml(ch.title)} (${durationText})">
        <div style="display:flex;align-items:center;justify-content:space-between;width:100%;">
          <span class="matrix-badge-num">#${idx + 1}</span>
          ${modTag}
        </div>
        <span class="matrix-badge-title">${escapeHtml(ch.title)}</span>
        <span class="matrix-badge-duration">${durationText}</span>
      </div>
    `;
  }

  let html = '';
  if (filterMod === 'all') {
    html = `
      <div class="matrix-module-group">
        <div class="matrix-group-title">
          <span class="session-module-pill mod-pedia">Pédiatrie</span>
          <span>Programme Pédiatrie (${pediaChs.length} cours)</span>
        </div>
        <div class="matrix-group-badges">
          ${pediaChs.map((ch, idx) => renderChapterBadge(ch, idx)).join('')}
        </div>
      </div>
      <div class="matrix-module-group" style="margin-top:14px;">
        <div class="matrix-group-title">
          <span class="session-module-pill mod-psy">Psychiatrie</span>
          <span>Programme Psychiatrie (${psyChs.length} cours)</span>
        </div>
        <div class="matrix-group-badges">
          ${psyChs.map((ch, idx) => renderChapterBadge(ch, idx)).join('')}
        </div>
      </div>
    `;
  } else {
    html = `<div class="matrix-group-badges">${displayChapters.map((ch, idx) => renderChapterBadge(ch, idx)).join('')}</div>`;
  }

  container.innerHTML = html;

  container.querySelectorAll('.chapter-matrix-badge').forEach(badge => {
    badge.onclick = () => {
      const chTitle = badge.dataset.chapterTitle;
      const chId = badge.dataset.chapterId;
      const chMod = badge.dataset.chapterModule;
      currentLessonSelected.name = chTitle;
      currentLessonSelected.chapterId = chId;
      currentLessonSelected.moduleId = chMod;
      const searchInput = document.getElementById('lesson-search-input');
      if (searchInput) searchInput.value = chTitle;
      const activeNameEl = document.getElementById('active-lesson-name');
      if (activeNameEl) activeNameEl.textContent = chTitle;
      const timerCard = document.querySelector('.lesson-timer-card');
      if (timerCard) timerCard.scrollIntoView({ behavior: 'auto', block: 'center' });
    };
  });
}

function initLessonTracker() {
  if (!lessonTracker) return;

  const active = lessonTracker.activeTimer;
  if (active && active.lessonName) {
    currentLessonSelected.name = active.lessonName;
    currentLessonSelected.chapterId = active.chapterId;
  }

  setupLessonTrackerEventListeners();

  if (!lessonTimerInterval) {
    lessonTimerInterval = setInterval(updateLessonTimerTick, 1000);
  }
  updateLessonTimerTick();
}

function renderLessonTrackerUI() {
  if (!lessonTracker) return;

  const active = lessonTracker.activeTimer;
  const btnStart = document.getElementById('btn-timer-start');
  const btnPause = document.getElementById('btn-timer-pause');
  const btnResume = document.getElementById('btn-timer-resume');
  const btnStop = document.getElementById('btn-timer-stop');
  const btnCancel = document.getElementById('btn-timer-cancel');
  const activeBadgeName = document.getElementById('active-lesson-name');
  const searchInput = document.getElementById('lesson-search-input');
  const countBadge = document.getElementById('lesson-stats-count-badge');

  if (active && active.isRunning) {
    if (activeBadgeName) activeBadgeName.textContent = active.lessonName;
    if (searchInput && !searchInput.value) searchInput.value = active.lessonName;
    currentLessonSelected.name = active.lessonName;
    currentLessonSelected.chapterId = active.chapterId;

    if (btnStart) btnStart.style.display = 'none';
    if (active.isPaused) {
      if (btnPause) btnPause.style.display = 'none';
      if (btnResume) btnResume.style.display = 'inline-flex';
    } else {
      if (btnPause) btnPause.style.display = 'inline-flex';
      if (btnResume) btnResume.style.display = 'none';
    }
    if (btnStop) btnStop.style.display = 'inline-flex';
    if (btnCancel) btnCancel.style.display = 'inline-flex';
  } else {
    if (btnStart) btnStart.style.display = 'inline-flex';
    if (btnPause) btnPause.style.display = 'none';
    if (btnResume) btnResume.style.display = 'none';
    if (btnStop) btnStop.style.display = 'none';
    if (btnCancel) btnCancel.style.display = 'none';

    if (activeBadgeName) {
      activeBadgeName.textContent = currentLessonSelected.name || 'Aucune leçon choisie';
    }
  }

  const activeMod = getActiveModule();
  const modTitle = activeMod ? activeMod.title : 'Pédiatrie';
  const chCount = (appState.allChapters && appState.allChapters.length > 0) ? appState.allChapters.length : 0;

  const dropHeader = document.getElementById('lesson-dropdown-header');
  if (dropHeader) dropHeader.textContent = `Chapitres (${chCount}) — ${modTitle} :`;

  const manualDropHeader = document.getElementById('manual-dropdown-header');
  if (manualDropHeader) manualDropHeader.textContent = `Chapitres (${chCount}) — ${modTitle} :`;

  const manualFieldLabel = document.getElementById('manual-lesson-field-label');
  if (manualFieldLabel) manualFieldLabel.textContent = `Cours / Leçon (${modTitle}) :`;

  const summaryContainer = document.getElementById('lesson-summary-table-container');
  const summaries = lessonTracker.getLessonSummaries(lessonSummaryModuleFilter);
  if (countBadge) {
    const sumMeta = getModuleDisplayMeta(lessonSummaryModuleFilter);
    countBadge.textContent = `${summaries.length} leçon${summaries.length > 1 ? 's' : ''} enregistrée${summaries.length > 1 ? 's' : ''} (${sumMeta.title})`;
  }

  if (summaryContainer) {
    if (summaries.length === 0) {
      const modMsg = lessonSummaryModuleFilter === 'all' ? '' : ` pour le module ${getModuleDisplayMeta(lessonSummaryModuleFilter).title}`;
      summaryContainer.innerHTML = `
        <div class="stats-empty-state" style="padding: 24px 16px;">
          <i data-lucide="clock"></i>
          <div>
            <div style="font-weight:700;color:#ffffff;margin-bottom:4px;">Aucune leçon chronométrée${escapeHtml(modMsg)}</div>
            <div style="font-size:0.8rem;color:var(--text-muted);">Choisissez un cours ci-dessus et cliquez sur <strong>Démarrer</strong> pour lancer votre premier chronomètre !</div>
          </div>
        </div>
      `;
    } else {
      const maxDuration = Math.max(...summaries.map(s => s.totalDurationSeconds || 0), 1);
      const isAll = (lessonSummaryModuleFilter === 'all');
      let tableHtml = `
        <table class="lesson-summary-table">
          <thead>
            <tr>
              <th>Leçon / Cours</th>
              ${isAll ? '<th>Module</th>' : ''}
              <th>Temps Cumulé</th>
              <th>Sessions</th>
              <th>Dernière Étude</th>
              <th>Part relative</th>
            </tr>
          </thead>
          <tbody>
      `;

      summaries.forEach(s => {
        const pct = Math.round((s.totalDurationSeconds / maxDuration) * 100);
        const lastDateFormatted = s.lastSessionDateStr ? formatDateFr(s.lastSessionDateStr) : '--';
        const modMeta = getModuleDisplayMeta(s.moduleId);
        const modPill = `<span class="session-module-pill ${modMeta.pillClass}">${escapeHtml(s.moduleTitle || modMeta.title)}</span>`;

        tableHtml += `
          <tr>
            <td>
              <span class="table-lesson-name">
                <i data-lucide="book-open" style="width:14px;height:14px;color:var(--cyan);flex-shrink:0;"></i>
                <span>${escapeHtml(s.lessonName)}</span>
              </span>
            </td>
            ${isAll ? `<td>${modPill}</td>` : ''}
            <td>
              <span class="table-time-pill">${formatDuration(s.totalDurationSeconds)}</span>
            </td>
            <td>
              <span class="table-sessions-badge">${s.sessionsCount} session${s.sessionsCount > 1 ? 's' : ''}</span>
            </td>
            <td style="color:var(--text-muted);font-size:0.78rem;">
              ${escapeHtml(lastDateFormatted)}
            </td>
            <td>
              <div class="table-progress-wrap">
                <div class="table-progress-track">
                  <div class="table-progress-bar" style="width: ${pct}%;"></div>
                </div>
                <span style="font-size:0.75rem;color:var(--text-dim);width:32px;text-align:right;">${pct}%</span>
              </div>
            </td>
          </tr>
        `;
      });

      tableHtml += '</tbody></table>';
      summaryContainer.innerHTML = tableHtml;
    }
  }

  const sessionsContainer = document.getElementById('lesson-sessions-list');
  const recentSessions = lessonTracker.getSessions(lessonRecentModuleFilter).slice(0, 15);

  if (sessionsContainer) {
    if (recentSessions.length === 0) {
      const modMsg = lessonRecentModuleFilter === 'all' ? '' : ` pour le module ${getModuleDisplayMeta(lessonRecentModuleFilter).title}`;
      sessionsContainer.innerHTML = `
        <div style="text-align:center;padding:16px;color:var(--text-dim);font-size:0.8rem;">
          Aucune session enregistrée${escapeHtml(modMsg)}. L'historique des sessions apparaîtra ici après votre premier chronométrage.
        </div>
      `;
    } else {
      let sessionsHtml = '';
      recentSessions.forEach(sess => {
        const dateFormatted = sess.dateStr ? formatDateFr(sess.dateStr) : '';
        const timeObj = sess.endTime ? new Date(sess.endTime) : null;
        const timeStr = timeObj ? timeObj.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }) : '';
        const sessModId = sess.moduleId || identifySessionModule(sess);
        const modMeta = getModuleDisplayMeta(sessModId);

        sessionsHtml += `
          <div class="lesson-session-row">
            <div class="session-left-meta">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                <span class="session-module-pill ${modMeta.pillClass}">${escapeHtml(modMeta.title)}</span>
                <span class="session-lesson-title">${escapeHtml(sess.lessonName)}</span>
              </div>
              <span class="session-date-time">${escapeHtml(dateFormatted)}${timeStr ? ' à ' + timeStr : ''}</span>
            </div>
            <div class="session-right-actions">
              <span class="session-duration-tag">${formatDuration(sess.durationSeconds)}</span>
              <button type="button" class="btn-delete-session" data-session-id="${escapeHtml(sess.id)}" title="Supprimer cette session">
                <i data-lucide="trash-2" style="width:14px;height:14px;"></i>
              </button>
            </div>
          </div>
        `;
      });
      sessionsContainer.innerHTML = sessionsHtml;

      sessionsContainer.querySelectorAll('.btn-delete-session').forEach(btn => {
        btn.onclick = async (e) => {
          e.stopPropagation();
          const sessId = btn.dataset.sessionId;
          const ok = await showConfirmModal({
            title: 'Supprimer la session ?',
            message: 'Voulez-vous supprimer cette session de travail ?',
            confirmLabel: 'Supprimer',
            isDanger: true
          });
          if (ok) {
            lessonTracker.deleteSession(sessId);
            renderLessonTrackerUI();
            appState.firebaseSyncService?.triggerAutoPush(true);
            showAppToast('🗑️ Session supprimée.');
          }
        };
      });
    }
  }

  document.querySelectorAll('#lesson-dist-module-filter .course-pill-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.mod === lessonDistModuleFilter);
  });
  document.querySelectorAll('#lesson-matrix-module-filter .course-pill-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.mod === lessonMatrixModuleFilter);
  });
  document.querySelectorAll('#lesson-summary-module-filter .course-pill-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.mod === lessonSummaryModuleFilter);
  });
  document.querySelectorAll('#lesson-recent-module-filter .course-pill-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.mod === lessonRecentModuleFilter);
  });

  const rangeToggleEl = document.getElementById('stats-lesson-range-toggle');
  if (rangeToggleEl) {
    rangeToggleEl.querySelectorAll('.range-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.range === currentLessonStatsRange);
    });
  }

  const dayTextEl = document.getElementById('lesson-range-day-text');
  if (dayTextEl) {
    dayTextEl.textContent = (currentLessonStatsRange === 'today') ? getDayLabelForOffset(selectedLessonDayOffset) : "Aujourd'hui";
  }
  const nextDayBtn = document.getElementById('btn-stats-lesson-next-day');
  if (nextDayBtn) {
    nextDayBtn.disabled = (selectedLessonDayOffset >= 0);
  }

  renderLessonAnalytics(currentLessonStatsRange);
  updateLessonTimerTick();
  refreshLucide();
}

function bindModuleFilterPills(selector, onSelect) {
  const pills = document.querySelectorAll(selector);
  pills.forEach(btn => {
    btn.onclick = () => {
      pills.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      onSelect(btn.dataset.mod || 'all');
      refreshLucide();
    };
  });
}

function setupLessonTrackerEventListeners() {
  const searchInput = document.getElementById('lesson-search-input');
  const clearBtn = document.getElementById('btn-clear-lesson-input');
  const dropdown = document.getElementById('lesson-dropdown');
  const dropdownItems = document.getElementById('lesson-dropdown-items');

  function renderDropdown(filterText = '') {
    if (!dropdown || !dropdownItems) return;
    const cleanFilter = (filterText || '').trim().toLowerCase();
    const matches = appState.allChapters.filter(ch => {
      if (!cleanFilter) return true;
      return (ch.title || '').toLowerCase().includes(cleanFilter);
    });

    let itemsHtml = '';
    matches.forEach(ch => {
      itemsHtml += `
        <div class="lesson-dropdown-item" data-chapter-id="${escapeHtml(ch.id)}" data-chapter-title="${escapeHtml(ch.title)}">
          <span>${escapeHtml(ch.title)}</span>
          <span class="item-badge">${ch.count || 0} QCM</span>
        </div>
      `;
    });

    if (cleanFilter.length > 0 || !itemsHtml) {
      const trimmed = (filterText || '').trim();
      if (trimmed) {
        itemsHtml = `
          <div class="lesson-dropdown-item custom-choice" data-chapter-id="" data-chapter-title="${escapeHtml(trimmed)}">
            <span>✏️ Utiliser « <strong>${escapeHtml(trimmed)}</strong> »</span>
            <span class="item-badge">Nom libre</span>
          </div>
        ` + itemsHtml;
      }
    }

    dropdownItems.innerHTML = itemsHtml;
    dropdown.style.display = itemsHtml ? 'flex' : 'none';

    dropdownItems.querySelectorAll('.lesson-dropdown-item').forEach(item => {
      item.onclick = (e) => {
        e.stopPropagation();
        const title = item.dataset.chapterTitle;
        const chId = item.dataset.chapterId || null;
        currentLessonSelected.name = title;
        currentLessonSelected.chapterId = chId;
        if (searchInput) searchInput.value = title;
        if (clearBtn) clearBtn.style.display = 'block';
        const activeNameEl = document.getElementById('active-lesson-name');
        if (activeNameEl) activeNameEl.textContent = title;
        dropdown.style.display = 'none';
      };
    });
  }

  if (searchInput) {
    searchInput.oninput = () => {
      const val = searchInput.value;
      if (clearBtn) clearBtn.style.display = val ? 'block' : 'none';
      currentLessonSelected.name = val.trim();
      currentLessonSelected.chapterId = null;
      const activeNameEl = document.getElementById('active-lesson-name');
      if (activeNameEl) activeNameEl.textContent = val.trim() || 'Aucune leçon choisie';
      renderDropdown(val);
    };

    searchInput.onfocus = () => {
      renderDropdown(searchInput.value);
    };
  }

  if (clearBtn) {
    clearBtn.onclick = () => {
      if (searchInput) searchInput.value = '';
      clearBtn.style.display = 'none';
      currentLessonSelected.name = '';
      currentLessonSelected.chapterId = null;
      const activeNameEl = document.getElementById('active-lesson-name');
      if (activeNameEl) activeNameEl.textContent = 'Aucune leçon choisie';
      if (dropdown) dropdown.style.display = 'none';
    };
  }

  if (!isLessonOutsideClickBound) {
    isLessonOutsideClickBound = true;
    document.addEventListener('click', (e) => {
      const dd = document.getElementById('lesson-dropdown');
      const si = document.getElementById('lesson-search-input');
      if (dd && si && !dd.contains(e.target) && e.target !== si) {
        dd.style.display = 'none';
      }
    });
  }

  const offsetPills = document.querySelectorAll('#lesson-offset-pills .offset-pill');
  offsetPills.forEach(pill => {
    pill.onclick = () => {
      offsetPills.forEach(p => p.classList.remove('active'));
      const btnCustom = document.getElementById('btn-custom-offset');
      if (btnCustom) btnCustom.classList.remove('active');
      const customWrap = document.getElementById('custom-offset-input-wrap');
      if (customWrap) customWrap.style.display = 'none';

      pill.classList.add('active');
      currentLessonOffsetSeconds = parseInt(pill.dataset.offset, 10) || 0;
      updateLessonTimerTick();
    };
  });

  const btnCustomOffset = document.getElementById('btn-custom-offset');
  const customOffsetWrap = document.getElementById('custom-offset-input-wrap');
  if (btnCustomOffset && customOffsetWrap) {
    btnCustomOffset.onclick = () => {
      const isVisible = customOffsetWrap.style.display === 'flex';
      customOffsetWrap.style.display = isVisible ? 'none' : 'flex';
      if (!isVisible) {
        offsetPills.forEach(p => p.classList.remove('active'));
        btnCustomOffset.classList.add('active');
      }
    };
  }

  const btnApplyOffset = document.getElementById('btn-offset-apply');
  if (btnApplyOffset) {
    btnApplyOffset.onclick = () => {
      const hrs = parseInt(document.getElementById('custom-offset-hours')?.value, 10) || 0;
      const mins = parseInt(document.getElementById('custom-offset-mins')?.value, 10) || 0;
      currentLessonOffsetSeconds = Math.max(0, (hrs * 3600) + (mins * 60));
      updateLessonTimerTick();
    };
  }

  const lessonRangeToggle = document.getElementById('stats-lesson-range-toggle');
  const lessonCustomPicker = document.getElementById('custom-lesson-range-picker');
  const lessonCustomStartInput = document.getElementById('custom-lesson-date-start');
  const lessonCustomEndInput = document.getElementById('custom-lesson-date-end');
  const btnLessonApplyCustom = document.getElementById('btn-apply-custom-lesson-range');

  const btnLessonPrevDay = document.getElementById('btn-stats-lesson-prev-day');
  if (btnLessonPrevDay) {
    btnLessonPrevDay.onclick = (e) => {
      e.stopPropagation();
      selectedLessonDayOffset--;
      currentLessonStatsRange = 'today';
      lessonRangeToggle?.querySelectorAll('.range-btn').forEach(b => b.classList.remove('active'));
      document.getElementById('btn-lesson-range-day')?.classList.add('active');
      if (lessonCustomPicker) lessonCustomPicker.style.display = 'none';
      renderLessonTrackerUI();
      refreshLucide();
    };
  }

  const btnLessonNextDay = document.getElementById('btn-stats-lesson-next-day');
  if (btnLessonNextDay) {
    btnLessonNextDay.onclick = (e) => {
      e.stopPropagation();
      if (selectedLessonDayOffset < 0) {
        selectedLessonDayOffset++;
        currentLessonStatsRange = 'today';
        lessonRangeToggle?.querySelectorAll('.range-btn').forEach(b => b.classList.remove('active'));
        document.getElementById('btn-lesson-range-day')?.classList.add('active');
        if (lessonCustomPicker) lessonCustomPicker.style.display = 'none';
        renderLessonTrackerUI();
        refreshLucide();
      }
    };
  }

  if (lessonRangeToggle) {
    lessonRangeToggle.querySelectorAll('.range-btn').forEach(btn => {
      btn.onclick = () => {
        lessonRangeToggle.querySelectorAll('.range-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const r = btn.dataset.range || 'today';

        if (r === 'today') {
          if (currentLessonStatsRange === 'today' && selectedLessonDayOffset !== 0) {
            selectedLessonDayOffset = 0;
          }
          currentLessonStatsRange = 'today';
        } else {
          selectedLessonDayOffset = 0;
          currentLessonStatsRange = r;
        }

        if (r === 'custom') {
          if (lessonCustomPicker) {
            lessonCustomPicker.style.display = 'flex';
            const today = lessonTracker.getTodayDateStr();
            if (lessonCustomEndInput && !lessonCustomEndInput.value) lessonCustomEndInput.value = today;
            if (lessonCustomStartInput && !lessonCustomStartInput.value) {
              lessonCustomStartInput.value = getDateStrWithOffset(-7);
            }
            customLessonStatsStart = lessonCustomStartInput?.value || today;
            customLessonStatsEnd = lessonCustomEndInput?.value || today;
            renderLessonTrackerUI();
          }
        } else {
          if (lessonCustomPicker) lessonCustomPicker.style.display = 'none';
          renderLessonTrackerUI();
        }
        refreshLucide();
      };
    });
  }

  ['box-custom-lesson-date-start', 'box-custom-lesson-date-end'].forEach(boxId => {
    const box = document.getElementById(boxId);
    if (box) {
      box.addEventListener('click', (e) => {
        const inp = box.querySelector('input[type="date"]');
        if (inp && e.target !== inp) {
          if (typeof inp.showPicker === 'function') {
            try { inp.showPicker(); } catch (_) { inp.focus(); }
          } else {
            inp.focus();
          }
        }
      });
    }
  });

  if (btnLessonApplyCustom) {
    btnLessonApplyCustom.onclick = () => {
      customLessonStatsStart = lessonCustomStartInput?.value || '';
      customLessonStatsEnd = lessonCustomEndInput?.value || '';
      if (!customLessonStatsStart || !customLessonStatsEnd) {
        showAppToast('Veuillez sélectionner une date de début et une date de fin.', { type: 'warning' });
        return;
      }
      renderLessonTrackerUI();
      refreshLucide();
    };
  }

  const btnOpenManual = document.getElementById('btn-open-manual-session');
  const modalManual = document.getElementById('modal-manual-lesson-session');
  const btnCloseManual = document.getElementById('btn-close-manual-session-modal');
  const btnCancelManual = document.getElementById('btn-cancel-manual-session');
  const btnSaveManual = document.getElementById('btn-save-manual-session');
  const manualDateInput = document.getElementById('manual-session-date');
  const manualLessonInput = document.getElementById('manual-lesson-input');
  const manualClearBtn = document.getElementById('btn-clear-manual-input');
  const manualDropdown = document.getElementById('manual-lesson-dropdown');
  const manualDropdownItems = document.getElementById('manual-dropdown-items');

  function openManualSessionModal() {
    if (!modalManual) return;
    if (manualDateInput) manualDateInput.value = lessonTracker.getTodayDateStr();
    if (manualLessonInput) {
      manualLessonInput.value = currentLessonSelected.name || '';
      if (manualClearBtn) manualClearBtn.style.display = manualLessonInput.value ? 'block' : 'none';
    }
    modalManual.style.display = 'flex';
    refreshLucide(modalManual);
  }

  function closeManualSessionModal() {
    if (!modalManual) return;
    modalManual.style.display = 'none';
    if (manualDropdown) manualDropdown.style.display = 'none';
  }

  if (btnOpenManual) btnOpenManual.onclick = openManualSessionModal;
  if (btnCloseManual) btnCloseManual.onclick = closeManualSessionModal;
  if (btnCancelManual) btnCancelManual.onclick = closeManualSessionModal;

  if (modalManual) {
    modalManual.onclick = (e) => {
      if (e.target === modalManual) closeManualSessionModal();
    };
  }

  const presetPills = document.querySelectorAll('#manual-presets-row .btn-preset-pill');
  presetPills.forEach(pill => {
    pill.onclick = () => {
      presetPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      const hInput = document.getElementById('manual-duration-hours');
      const mInput = document.getElementById('manual-duration-minutes');
      if (hInput) hInput.value = pill.dataset.hours;
      if (mInput) mInput.value = pill.dataset.mins;
    };
  });

  if (manualLessonInput && manualDropdown && manualDropdownItems) {
    function renderManualDropdown(filter = '') {
      const clean = (filter || '').trim().toLowerCase();
      const matches = appState.allChapters.filter(ch => !clean || ch.title.toLowerCase().includes(clean));
      let itemsHtml = '';
      matches.slice(0, 15).forEach(ch => {
        itemsHtml += `
          <div class="lesson-dropdown-item manual-item" data-chapter-title="${escapeHtml(ch.title)}" data-chapter-id="${escapeHtml(ch.id)}">
            <span>${escapeHtml(ch.title)}</span>
          </div>
        `;
      });
      manualDropdownItems.innerHTML = itemsHtml;
      manualDropdown.style.display = matches.length > 0 ? 'flex' : 'none';

      manualDropdownItems.querySelectorAll('.manual-item').forEach(it => {
        it.onclick = (e) => {
          e.stopPropagation();
          manualLessonInput.value = it.dataset.chapterTitle;
          if (manualClearBtn) manualClearBtn.style.display = 'block';
          manualDropdown.style.display = 'none';
        };
      });
    }

    manualLessonInput.oninput = () => {
      const val = manualLessonInput.value;
      if (manualClearBtn) manualClearBtn.style.display = val ? 'block' : 'none';
      renderManualDropdown(val);
    };
    manualLessonInput.onfocus = () => renderManualDropdown(manualLessonInput.value);

    if (manualClearBtn) {
      manualClearBtn.onclick = () => {
        manualLessonInput.value = '';
        manualClearBtn.style.display = 'none';
        manualDropdown.style.display = 'none';
      };
    }
  }

  if (btnSaveManual) {
    btnSaveManual.onclick = () => {
      const lessonName = manualLessonInput?.value?.trim();
      if (!lessonName) {
        showAppToast('Veuillez renseigner le nom ou choisir une leçon.', { type: 'warning' });
        if (manualLessonInput) manualLessonInput.focus();
        return;
      }

      const hrs = parseInt(document.getElementById('manual-duration-hours')?.value, 10) || 0;
      const mins = parseInt(document.getElementById('manual-duration-minutes')?.value, 10) || 0;
      const durationSeconds = (hrs * 3600) + (mins * 60);

      if (durationSeconds < 60) {
        showAppToast("Veuillez entrer une durée d'au moins 1 minute pour enregistrer la session.", { type: 'warning' });
        return;
      }

      const dateStr = manualDateInput?.value || lessonTracker.getTodayDateStr();
      const matchedCh = appState.allChapters.find(c => c.title.toLowerCase() === lessonName.toLowerCase());

      const session = lessonTracker.addManualSession({
        lessonName,
        chapterId: matchedCh ? matchedCh.id : null,
        moduleId: matchedCh ? (matchedCh.moduleId || getActiveModuleId()) : getActiveModuleId(),
        durationSeconds,
        dateStr
      });

      if (session) {
        closeManualSessionModal();
        renderLessonTrackerUI();
        updateLessonTimerTick();
        appState.firebaseSyncService?.triggerAutoPush(true);
        showAppToast(`✅ Session de cours enregistrée : ${formatDuration(durationSeconds)} sur « ${lessonName} » !`, { type: 'success' });
      }
    };
  }

  const btnStart = document.getElementById('btn-timer-start');
  if (btnStart) {
    btnStart.onclick = () => {
      const name = currentLessonSelected.name || searchInput?.value?.trim();
      if (!name) {
        showAppToast("Veuillez sélectionner ou taper le nom d'une leçon avant de démarrer le chronomètre.", { type: 'warning' });
        if (searchInput) searchInput.focus();
        return;
      }
      currentLessonSelected.name = name;
      lessonTracker.startTimer(
        currentLessonSelected.name,
        currentLessonSelected.chapterId,
        currentLessonOffsetSeconds,
        currentLessonSelected.moduleId || getActiveModuleId()
      );

      currentLessonOffsetSeconds = 0;
      const pills = document.querySelectorAll('#lesson-offset-pills .offset-pill');
      pills.forEach((p, idx) => p.classList.toggle('active', idx === 0));
      const customWrap = document.getElementById('custom-offset-input-wrap');
      if (customWrap) customWrap.style.display = 'none';

      renderLessonTrackerUI();
      updateLessonTimerTick();
      appState.firebaseSyncService?.triggerAutoPush(true);
    };
  }

  const btnPause = document.getElementById('btn-timer-pause');
  if (btnPause) {
    btnPause.onclick = () => {
      lessonTracker.pauseTimer();
      renderLessonTrackerUI();
      updateLessonTimerTick();
      appState.firebaseSyncService?.triggerAutoPush(true);
    };
  }

  const btnResume = document.getElementById('btn-timer-resume');
  if (btnResume) {
    btnResume.onclick = () => {
      lessonTracker.resumeTimer();
      renderLessonTrackerUI();
      updateLessonTimerTick();
      appState.firebaseSyncService?.triggerAutoPush(true);
    };
  }

  const btnStop = document.getElementById('btn-timer-stop');
  if (btnStop) {
    btnStop.onclick = () => {
      const session = lessonTracker.stopAndSaveSession();
      if (session) {
        renderLessonTrackerUI();
        updateLessonTimerTick();
        appState.firebaseSyncService?.triggerAutoPush(true);
        showAppToast(`✅ Session enregistrée : ${formatDuration(session.durationSeconds)} !`, { type: 'success' });
      } else {
        showAppToast('Session trop courte (moins de 1 seconde) : non enregistrée.', { type: 'warning' });
        renderLessonTrackerUI();
        updateLessonTimerTick();
      }
    };
  }

  const btnCancel = document.getElementById('btn-timer-cancel');
  if (btnCancel) {
    btnCancel.onclick = async () => {
      const ok = await showConfirmModal({
        title: 'Annuler le chronomètre ?',
        message: 'Voulez-vous vraiment annuler ce chronomètre sans enregistrer le temps ?',
        confirmLabel: 'Annuler le chrono',
        isDanger: true
      });
      if (ok) {
        lessonTracker.cancelTimer();
        renderLessonTrackerUI();
        updateLessonTimerTick();
        appState.firebaseSyncService?.triggerAutoPush(true);
      }
    };
  }

  bindModuleFilterPills('#lesson-dist-module-filter .course-pill-btn', (mod) => {
    lessonDistModuleFilter = mod;
    renderLessonDistribution(lessonDistModuleFilter);
  });

  bindModuleFilterPills('#lesson-matrix-module-filter .course-pill-btn', (mod) => {
    lessonMatrixModuleFilter = mod;
    renderLessonChaptersMatrix(lessonMatrixModuleFilter);
  });

  bindModuleFilterPills('#lesson-summary-module-filter .course-pill-btn', (mod) => {
    lessonSummaryModuleFilter = mod;
    renderLessonTrackerUI();
  });

  bindModuleFilterPills('#lesson-recent-module-filter .course-pill-btn', (mod) => {
    lessonRecentModuleFilter = mod;
    renderLessonTrackerUI();
  });

  const btnSubnavQcm = document.getElementById('btn-subnav-qcm');
  if (btnSubnavQcm) {
    btnSubnavQcm.onclick = () => switchStatsSubpage('qcm');
  }

  const btnSubnavLessons = document.getElementById('btn-subnav-lessons');
  if (btnSubnavLessons) {
    btnSubnavLessons.onclick = () => switchStatsSubpage('lessons');
  }

  const headerBadge = document.getElementById('active-lesson-header-badge');
  if (headerBadge) {
    headerBadge.onclick = () => {
      navigateToView('stats');
      switchStatsSubpage('lessons');
    };
  }
}


// --- src/app.js ---
// ============================================================================
// PédiaDrill - Application Controller & Orchestration
// ============================================================================

// Instantiate cloud sync service & register globally on appState
const firebaseSyncService = new FirebaseSyncService(
  queueEngine,
  (status, detail, user, lastSyncText) => {
    updateGoogleAccountUI(status, detail, user, lastSyncText);
  },
  (_mergedState) => {
    updateDashboardUI();
    if (appState.currentView === 'notebook') renderNotebookUI();
    if (appState.currentView === 'stats') renderStatsUI();
    updateArenaDailyBadge();
    updateModalLocalSummary();
    renderLessonTrackerUI();
    updateLessonTimerTick();
    refreshLucide();
  },
  (newRemoteModuleId) => {
    if (!newRemoteModuleId || newRemoteModuleId === getActiveModuleId()) return;
    if (appState.currentView === 'arena' && !appState.isCurrentQuestionAnswered) {
      showAppToast(`📡 Module ${newRemoteModuleId} activé sur un autre appareil.`);
    } else {
      switchActiveModule(newRemoteModuleId, true);
    }
  }
);
appState.firebaseSyncService = firebaseSyncService;

// ============================================================================
// VIEW NAVIGATION
// ============================================================================
function switchView(viewName) {
  closeSelectionTranslatePopover();
  appState.currentView = viewName;
  const views = getDomViews();
  Object.keys(views).forEach(v => {
    if (views[v]) {
      views[v].style.display = (v === viewName) ? 'flex' : 'none';
    }
  });

  if (viewName === 'dashboard') {
    updateDashboardUI();
  } else if (viewName === 'arena') {
    loadNextArenaQuestion();
  } else if (viewName === 'notebook') {
    const searchVal = document.getElementById('notebook-search-input')?.value || '';
    renderNotebookUI(searchVal);
  } else if (viewName === 'stats') {
    renderStatsUI();
  }

  const floatingAiBtn = document.getElementById('btn-arena-ai-chat');
  const arenaChatbox = document.getElementById('arena-ai-chatbox');
  if (floatingAiBtn) {
    floatingAiBtn.style.display = (viewName === 'arena') ? 'flex' : 'none';
  }
  if (viewName !== 'arena' && arenaChatbox) {
    arenaChatbox.style.display = 'none';
    if (floatingAiBtn) floatingAiBtn.classList.remove('is-active');
  }

  if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
  refreshLucide();
}

// ============================================================================
// NATIVE CAPACITOR HARDWARE BACK BUTTON (ANDROID)
// ============================================================================
let isCapacitorBackBound = false;

function setupNativeCapacitorBackButton() {
  if (isCapacitorBackBound || typeof window === 'undefined') return;
  const capApp = window.Capacitor?.Plugins?.App;
  if (!capApp || typeof capApp.addListener !== 'function') return;

  isCapacitorBackBound = true;
  capApp.addListener('backButton', () => {
    if (isSelectionTranslatePopoverOpen()) {
      closeSelectionTranslatePopover();
      return;
    }

    const confirmModal = document.getElementById('modal-app-confirm');
    if (confirmModal && confirmModal.style.display === 'flex') {
      resolvePendingConfirmModal(false);
      return;
    }

    const lightboxModal = document.getElementById('media-lightbox-modal');
    if (lightboxModal && lightboxModal.style.display === 'flex') {
      window.closeMediaLightbox?.();
      return;
    }

    const chatbox = document.getElementById('arena-ai-chatbox');
    if (chatbox && chatbox.style.display === 'flex') {
      window.toggleArenaChat?.(false);
      return;
    }

    const modals = getDomModals();
    if (modals.clinicalSummary && modals.clinicalSummary.style.display === 'flex') {
      window.closeClinicalCaseSummaryModal?.();
      return;
    }

    if (modals.error && modals.error.style.display === 'flex') {
      closeErrorModalAndContinue();
      return;
    }

    const closeableModals = [modals.chapters, modals.sync, modals.settings, modals.update, modals.manualLesson];
    const openModal = closeableModals.find(m => m && m.style.display === 'flex');
    if (openModal) {
      openModal.style.display = 'none';
      return;
    }

    if (appState.currentView !== 'dashboard') {
      switchView('dashboard');
      return;
    }

    if (typeof capApp.exitApp === 'function') {
      capApp.exitApp();
    }
  });
}

// ============================================================================
// INITIALIZATION
// ============================================================================
function initApp() {
  registerViewNavigator(switchView);
  registerModuleSwitcher(switchActiveModule);
  window.openSettingsFromAi = openSettingsModal;

  queueEngine.setQuestions(appState.allQuestions, appState.allChapters);
  appState.aiExplanationsCache = loadAiExplanationsCache();
  scrubCorruptedAiExplanations();
  studyTracker.setDailyGoalProvider(() => {
    const metrics = queueEngine.getDashboardMetrics();
    return getExamCountdownMetrics(metrics.totalIterationsRequired).dailyIterationsRequired;
  });
  studyTracker.seedFirstPassFromExistingStats(queueEngine.stats, queueEngine.getRawReasoningNotes());
  updateDashboardUI();
  setupEventListeners();
  setupKeyboardShortcuts();
  setupNativeCapacitorBackButton();
  initSelectionTranslator();
  setupFirebaseService();
  initLessonTracker();
  refreshLucide();

  if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').then((reg) => {
      reg.addEventListener('updatefound', () => {
        const installingWorker = reg.installing;
        if (installingWorker) {
          installingWorker.addEventListener('statechange', () => {
            if (installingWorker.state === 'installed' && navigator.serviceWorker.controller) {
              console.log('[PediaDrill] Nouvelle mise à jour SW prête, rechargement...');
              window.location.reload();
            }
          });
        }
      });
    }).catch(err => {
      console.warn('SW registration:', err);
    });

    let swRefreshing = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (!swRefreshing) {
        swRefreshing = true;
        window.location.reload();
      }
    });
  }

  setTimeout(() => {
    if (typeof updateService !== 'undefined' && updateService) {
      updateService.checkForUpdates(false);
    }
  }, 3000);
}

// ============================================================================
// EVENT LISTENERS & KEYBOARD BINDINGS
// ============================================================================
function setupEventListeners() {
  const modals = getDomModals();

  const bindClick = (id, handler) => {
    const el = document.getElementById(id);
    if (el) el.onclick = handler;
    return el;
  };

  bindClick('btn-home-logo', () => switchView('dashboard'));
  bindClick('btn-leave-arena', () => switchView('dashboard'));
  bindClick('btn-leave-notebook', () => switchView('dashboard'));
  bindClick('btn-leave-stats', () => switchView('dashboard'));
  bindClick('btn-open-notebook', () => switchView('notebook'));
  bindClick('btn-open-notebook-icon', () => switchView('notebook'));
  bindClick('btn-open-stats', () => switchView('stats'));
  bindClick('btn-open-stats-icon', () => switchView('stats'));

  setupStatsEventListeners();

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      studyTracker.pauseTimer();
    } else {
      studyTracker.resumeTimer();
    }
  });

  bindClick('btn-start-random', () => {
    if (queueEngine.queue.length === 0 && (!queueEngine.selectedChapterIds || queueEngine.selectedChapterIds.length === 0)) {
      queueEngine.initSession([]);
    }
    switchView('arena');
  });

  bindClick('btn-open-chapters', openChaptersModal);
  bindClick('btn-toggle-all-chapters', () => {
    const items = document.querySelectorAll('.chapter-select-item input');
    const shouldCheck = Array.from(items).some(i => !i.checked);
    items.forEach(i => {
      i.checked = shouldCheck;
      i.closest('.chapter-select-item')?.classList.toggle('checked', shouldCheck);
    });
  });
  bindClick('btn-apply-chapters', applyChapterSelection);
  bindClick('btn-close-chapters-modal', () => {
    if (modals.chapters) modals.chapters.style.display = 'none';
  });

  bindClick('btn-submit-answer', handleSubmitQcm);
  bindClick('btn-submit-croq', handleSubmitCroq);
  bindClick('btn-next-question', () => loadNextArenaQuestion());

  bindClick('btn-history-prev', () => window.navigateHistoryPrev?.());
  bindClick('btn-history-next', () => window.navigateHistoryNext?.());
  bindClick('btn-history-resume-action', () => window.resumeActiveDrill?.());

  bindClick('btn-continue-after-error', closeErrorModalAndContinue);
  bindClick('btn-close-error-modal', closeErrorModalAndContinue);

  const notebookSearchInput = document.getElementById('notebook-search-input');
  if (notebookSearchInput) {
    const debouncedSearch = debounce((val) => renderNotebookUI(val), 200);
    notebookSearchInput.oninput = (e) => debouncedSearch(e.target.value);
  }

  const notebookSortSelect = document.getElementById('notebook-sort-by');
  if (notebookSortSelect) {
    notebookSortSelect.onchange = (e) => {
      setNotebookSortBy(e.target.value);
      renderNotebookUI(notebookSearchInput?.value || '');
    };
  }

  bindClick('btn-toggle-sort-order', () => {
    toggleNotebookSortOrder();
    renderNotebookUI(notebookSearchInput?.value || '');
  });

  const btnViewChapter = document.getElementById('btn-view-mode-chapter');
  const btnViewFlat = document.getElementById('btn-view-mode-flat');
  if (btnViewChapter && btnViewFlat) {
    btnViewChapter.onclick = () => {
      setNotebookViewMode('chapter');
      btnViewChapter.classList.add('active');
      btnViewFlat.classList.remove('active');
      renderNotebookUI(notebookSearchInput?.value || '');
    };
    btnViewFlat.onclick = () => {
      setNotebookViewMode('flat');
      btnViewFlat.classList.add('active');
      btnViewChapter.classList.remove('active');
      renderNotebookUI(notebookSearchInput?.value || '');
    };
  }

  const notebookChapFilter = document.getElementById('notebook-chapter-filter');
  if (notebookChapFilter) {
    notebookChapFilter.onchange = (e) => {
      setNotebookSelectedChapter(e.target.value);
      renderNotebookUI(notebookSearchInput?.value || '');
    };
  }

  const chaptersSearchInput = document.getElementById('chapters-search-input');
  if (chaptersSearchInput) {
    chaptersSearchInput.oninput = (e) => {
      const filter = e.target.value.toLowerCase();
      document.querySelectorAll('.chapter-select-item').forEach(item => {
        const title = item.querySelector('span')?.textContent?.toLowerCase() || '';
        item.style.display = title.includes(filter) ? 'flex' : 'none';
      });
    };
  }

  const openSyncModal = () => {
    updateModalLocalSummary();
    const currentUser = firebaseSyncService.user;
    updateGoogleAccountUI(
      firebaseSyncService.status,
      '',
      currentUser,
      currentUser ? firebaseSyncService.getLastSyncedText() : 'Non connecté'
    );
    if (modals.sync) modals.sync.style.display = 'flex';
  };

  bindClick('btn-header-google-login', openSyncModal);
  bindClick('btn-open-user-profile', openSyncModal);
  bindClick('btn-close-sync-modal', () => {
    if (modals.sync) modals.sync.style.display = 'none';
  });

  const btnModalGoogleLogin = document.getElementById('btn-modal-google-login');
  if (btnModalGoogleLogin) {
    btnModalGoogleLogin.onclick = async () => {
      if (!firebaseSyncService.hasConfig()) {
        const panel = document.getElementById('firebase-config-panel');
        if (panel) panel.style.display = 'flex';
        const chevron = document.getElementById('firebase-chevron');
        if (chevron) chevron.style.transform = 'rotate(180deg)';
        showAppToast('Veuillez renseigner les identifiants de votre projet Firebase dans le panneau ci-dessous pour connecter Google.', { type: 'warning' });
        return;
      }

      btnModalGoogleLogin.disabled = true;
      btnModalGoogleLogin.innerHTML = '<span>Connexion Google en cours...</span>';

      const res = await firebaseSyncService.signInWithGoogle();
      btnModalGoogleLogin.disabled = false;
      btnModalGoogleLogin.innerHTML = `
        <svg class="google-icon" viewBox="0 0 24 24" width="18" height="18">
          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
        </svg>
        <span>Se connecter avec Google</span>
      `;

      if (res.success && res.user) {
        updateDashboardUI();
        if (appState.currentView === 'notebook') renderNotebookUI(notebookSearchInput?.value || '');
        showAppToast(`✅ Bienvenue ${res.user.displayName || res.user.email} ! Progression synchronisée avec Google.`, { type: 'success' });
      } else if (!res.success && res.error) {
        showAppToast(`❌ ${res.error}`, { type: 'error' });
      }
    };
  }

  const btnGoogleLogout = document.getElementById('btn-google-logout');
  if (btnGoogleLogout) {
    btnGoogleLogout.onclick = async () => {
      const ok = await showConfirmModal({
        title: 'Déconnexion Google',
        message: 'Voulez-vous vous déconnecter de votre compte Google sur cet appareil ? (Vos données locales restent conservées)',
        confirmLabel: 'Se déconnecter',
        isDanger: true
      });
      if (ok) {
        await firebaseSyncService.signOut();
        updateDashboardUI();
        showAppToast('Déconnecté du compte Google.');
      }
    };
  }

  const btnFirestorePush = document.getElementById('btn-firestore-push');
  if (btnFirestorePush) {
    btnFirestorePush.onclick = async () => {
      btnFirestorePush.disabled = true;
      btnFirestorePush.innerHTML = '<span>Sauvegarde vers le Cloud...</span>';
      const res = await firebaseSyncService.pushToFirestore();
      btnFirestorePush.disabled = false;
      btnFirestorePush.innerHTML = '<i data-lucide="upload-cloud"></i> <span>📤 Envoyer au Cloud</span>';
      refreshLucide(btnFirestorePush);
      updateModalLocalSummary();
      if (res.success) {
        showAppToast('✅ Progression & notes de raisonnement sauvegardées sur Google Cloud !', { type: 'success' });
      } else {
        showAppToast('❌ ' + (res.error || 'Échec de sauvegarde'), { type: 'error' });
      }
    };
  }

  const btnFirestorePull = document.getElementById('btn-firestore-pull');
  if (btnFirestorePull) {
    btnFirestorePull.onclick = async () => {
      btnFirestorePull.disabled = true;
      btnFirestorePull.innerHTML = '<span>Récupération du Cloud...</span>';
      const res = await firebaseSyncService.pullFromFirestore();
      btnFirestorePull.disabled = false;
      btnFirestorePull.innerHTML = '<i data-lucide="download-cloud"></i> <span>📥 Récupérer du Cloud</span>';
      refreshLucide(btnFirestorePull);
      updateModalLocalSummary();
      if (res.success) {
        updateDashboardUI();
        if (appState.currentView === 'notebook') renderNotebookUI(notebookSearchInput?.value || '');
        showAppToast('✅ Progression et notes récupérées et fusionnées avec succès depuis Google Cloud !', { type: 'success' });
      } else {
        showAppToast('❌ ' + (res.error || 'Échec de récupération'), { type: 'error' });
      }
    };
  }

  bindClick('btn-toggle-firebase-config', () => {
    const panel = document.getElementById('firebase-config-panel');
    if (!panel) return;
    const isHidden = panel.style.display === 'none';
    panel.style.display = isHidden ? 'flex' : 'none';
    const chevron = document.getElementById('firebase-chevron');
    if (chevron) chevron.style.transform = isHidden ? 'rotate(180deg)' : 'none';
  });

  bindClick('btn-save-firebase-config', () => {
    const config = {
      apiKey: document.getElementById('fb-api-key')?.value?.trim() || '',
      projectId: document.getElementById('fb-project-id')?.value?.trim() || '',
      authDomain: document.getElementById('fb-auth-domain')?.value?.trim() || '',
      appId: document.getElementById('fb-app-id')?.value?.trim() || ''
    };

    if (!config.apiKey || !config.projectId) {
      showAppToast("Veuillez renseigner au minimum la clé API et l'ID de projet Firebase.", { type: 'warning' });
      return;
    }

    firebaseSyncService.saveConfig(config);
    showAppToast('✅ Configuration Firebase enregistrée et initialisée ! Vous pouvez maintenant vous connecter avec Google.', { type: 'success' });
  });

  bindClick('btn-export-json', () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(queueEngine.exportState());
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `pediadrile_backup_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  });

  bindClick('btn-import-json', () => {
    document.getElementById('file-import-input')?.click();
  });

  const fileImportInput = document.getElementById('file-import-input');
  if (fileImportInput) {
    fileImportInput.onchange = (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (event) => {
        const ok = queueEngine.importState(event.target.result);
        if (ok) {
          updateDashboardUI();
          showAppToast('✅ Progression importée avec succès !', { type: 'success' });
          if (modals.sync) modals.sync.style.display = 'none';
        } else {
          showAppToast('❌ Fichier JSON invalide.', { type: 'error' });
        }
      };
      reader.readAsText(file);
    };
  }

  const versionBadgeEl = document.getElementById('settings-current-app-version');
  if (versionBadgeEl && typeof CURRENT_APP_VERSION !== 'undefined') {
    versionBadgeEl.textContent = `v${CURRENT_APP_VERSION}`;
  }

  bindClick('btn-open-settings', openSettingsModal);
  bindClick('btn-close-settings-modal', () => {
    if (modals.settings) modals.settings.style.display = 'none';
  });

  const geminiKeyInput = document.getElementById('settings-gemini-key');
  if (geminiKeyInput) {
    geminiKeyInput.oninput = (e) => updateGeminiKeyCounterBadge(e.target.value);
  }

  const toggleMaskBtn = document.getElementById('btn-toggle-gemini-key-mask');
  if (toggleMaskBtn && geminiKeyInput) {
    toggleMaskBtn.onclick = () => {
      const masked = geminiKeyInput.classList.toggle('is-masked');
      toggleMaskBtn.innerHTML = masked
        ? '<i data-lucide="eye" style="width:13px;height:13px;"></i> <span>Afficher les clés</span>'
        : '<i data-lucide="eye-off" style="width:13px;height:13px;"></i> <span>Masquer les clés</span>';
      refreshLucide(toggleMaskBtn);
    };
  }

  const examDateInput = document.getElementById('settings-exam-date');
  if (examDateInput) {
    examDateInput.oninput = (e) => updateSettingsCountdownPreview(e.target.value);
  }

  bindClick('btn-clear-exam-date', () => {
    if (examDateInput) examDateInput.value = '';
    updateSettingsCountdownPreview('');
  });

  const clinicalModeSelect = document.getElementById('settings-clinical-mode-select');
  if (clinicalModeSelect) {
    clinicalModeSelect.onchange = (e) => {
      setClinicalModePreference(e.target.value);
    };
  }

  const translateToggleBtn = document.getElementById('btn-toggle-translate-enabled');
  if (translateToggleBtn) {
    translateToggleBtn.onclick = () => {
      const nextState = !isHighlightTranslateEnabled();
      setHighlightTranslateEnabled(nextState);
      if (!nextState) {
        closeSelectionTranslatePopover();
      }
      try {
        localStorage.setItem('pedia_settings_updated_at', String(Date.now()));
      } catch {}
      firebaseSyncService.pushProfileToFirestore();
      showAppToast(
        nextState
          ? '🌐 Traduction au surlignage activée.'
          : '🔇 Traduction au surlignage désactivée.',
        { type: nextState ? 'success' : 'info', durationMs: 2200 }
      );
    };
  }

  const translateLangSelect = document.getElementById('settings-translate-lang');
  if (translateLangSelect) {
    translateLangSelect.onchange = (e) => {
      setHighlightTranslateLang(e.target.value);
    };
  }

  bindClick('btn-save-settings', () => {
    const rawKeyInput = document.getElementById('settings-gemini-key')?.value?.trim() || '';
    geminiService.setApiKey(rawKeyInput);
    updateGeminiKeyCounterBadge(rawKeyInput);

    if (examDateInput) {
      setExamDate(examDateInput.value);
    }

    if (clinicalModeSelect) {
      setClinicalModePreference(clinicalModeSelect.value);
    } else {
      getClinicalModePreference();
    }

    if (translateLangSelect) {
      setHighlightTranslateLang(translateLangSelect.value);
    }
    setHighlightTranslateEnabled(isHighlightTranslateEnabled());

    try {
      localStorage.setItem('pedia_settings_updated_at', String(Date.now()));
    } catch {}

    firebaseSyncService.pushProfileToFirestore();

    const keyCount = geminiService.getKeyCount();
    const keyInfo = keyCount > 0 ? `${keyCount} clé${keyCount > 1 ? 's' : ''} Gemini` : 'Aucune clé Gemini';
    showAppToast(`✅ Paramètres enregistrés (${keyInfo}) !`, { type: 'success' });
    if (modals.settings) modals.settings.style.display = 'none';

    updateDashboardUI();
    updateArenaDailyBadge();
    if (appState.currentView === 'stats') renderStatsUI();
  });

  bindClick('btn-check-updates-manual', () => {
    updateService?.checkForUpdates(true);
  });

  bindClick('btn-close-update-modal', () => {
    if (updateService) updateService.closeUpdateModal();
    else if (modals.update) modals.update.style.display = 'none';
  });

  bindClick('btn-update-later', () => {
    if (updateService) updateService.closeUpdateModal();
    else if (modals.update) modals.update.style.display = 'none';
  });

  window.onclick = (e) => {
    const mMap = getDomModals();
    [mMap.error, mMap.chapters, mMap.sync, mMap.settings, mMap.update].forEach(m => {
      if (m && e.target === m) m.style.display = 'none';
    });
  };
}

// ============================================================================
// KEYBOARD SHORTCUTS
// ============================================================================
function setupKeyboardShortcuts() {
  window.addEventListener('keydown', (e) => {
    const confirmModal = document.getElementById('modal-app-confirm');
    if (confirmModal && confirmModal.style.display === 'flex') {
      if (e.key === 'Escape') {
        e.preventDefault();
        resolvePendingConfirmModal(false);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        resolvePendingConfirmModal(true);
      }
      return;
    }

    const lightboxModal = document.getElementById('media-lightbox-modal');
    if (lightboxModal && lightboxModal.style.display === 'flex') {
      if (e.key === 'Escape') {
        e.preventDefault();
        window.closeMediaLightbox?.();
        return;
      }
    }

    const modals = getDomModals();
    if (modals.error && modals.error.style.display === 'flex') {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        closeErrorModalAndContinue();
      }
      return;
    }

    if (modals.clinicalSummary && modals.clinicalSummary.style.display === 'flex') {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        window.closeClinicalCaseSummaryModal?.();
      }
      return;
    }

    const activeTag = document.activeElement ? document.activeElement.tagName.toLowerCase() : '';
    if (activeTag === 'input' || activeTag === 'textarea' || activeTag === 'select') {
      return;
    }

    if (appState.currentView === 'arena') {
      if (appState.isClinicalRunActive && appState.clinicalRunState && appState.clinicalRunState.mode === 'sequential') {
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          window.navClinicalSequentialStep?.(-1);
          return;
        }
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          window.navClinicalSequentialStep?.(1);
          return;
        }
      }

      if (e.key === 'ArrowLeft') {
        if (appState.answeredHistory.length > 0 && appState.historyCursor < appState.answeredHistory.length - 1) {
          e.preventDefault();
          window.navigateHistoryPrev?.();
          return;
        }
      } else if (e.key === 'ArrowRight') {
        if (appState.historyCursor >= 0) {
          e.preventDefault();
          window.navigateHistoryNext?.();
          return;
        }
      }

      if (appState.historyCursor >= 0) {
        if (e.key === 'Enter') {
          e.preventDefault();
          window.resumeActiveDrill?.();
        }
        return;
      }

      if (['1', '2', '3', '4', '5'].includes(e.key)) {
        e.preventDefault();
        selectOptionByIndex(parseInt(e.key, 10) - 1);
      } else if (['a', 'b', 'c', 'd', 'e'].includes(e.key.toLowerCase())) {
        e.preventDefault();
        const idx = e.key.toLowerCase().charCodeAt(0) - 97;
        selectOptionByIndex(idx);
      } else if (e.key === 's' || e.key === 'S') {
        if (!appState.isCurrentQuestionAnswered) {
          e.preventDefault();
          window.snoozeCurrentQuestionForToday?.();
        }
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const successBanner = document.getElementById('arena-success-banner');
        const submitBtn = document.getElementById('btn-submit-answer');
        if (successBanner && successBanner.style.display === 'flex') {
          loadNextArenaQuestion();
        } else if (submitBtn && !submitBtn.disabled) {
          handleSubmitQcm();
        }
      }
    }
  });
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }
}

})();
