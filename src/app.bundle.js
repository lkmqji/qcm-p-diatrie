// ==========================================
// PédiaDrill Unified Client Bundle (v1.9.4)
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
    coursesCount: 212,
    qcmCount: 10068,
    modules: [
      { id: "pediatrie", title: "Pédiatrie & Chirurgie Pédiatrique", courses: 35, qcm: 1904, available: true, uidPrefix: "" },
      { id: "locomoteur_5", title: "Appareil Locomoteur (Ortho & Rhumato)", courses: 47, qcm: 2089, available: false, uidPrefix: "locomoteur_5_" },
      { id: "gynecologie_5", title: "Gynécologie - Obstétrique", courses: 43, qcm: 2470, available: true, uidPrefix: "gyneco_" },
      { id: "urologie_nephro_5", title: "Urologie & Néphrologie", courses: 42, qcm: 1789, available: false, uidPrefix: "urologie_nephro_5_" },
      { id: "endocrinologie_5", title: "Endocrinologie - Diabétologie", courses: 23, qcm: 915, available: false, uidPrefix: "endocrinologie_5_" },
      { id: "psychiatrie", title: "Psychiatrie & Pédopsychiatrie", courses: 22, qcm: 901, available: true, uidPrefix: "psy_" }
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

function normalizeModuleId(moduleId) {
  if (!moduleId) return 'pediatrie';
  return (moduleId === 'psychiatrie_5') ? 'psychiatrie' : String(moduleId);
}

function getActiveModuleId() {
  try {
    return normalizeModuleId(localStorage.getItem(ACTIVE_MODULE_STORAGE_KEY) || 'pediatrie');
  } catch (e) {
    return 'pediatrie';
  }
}

function setActiveModuleId(moduleId) {
  const normalizedId = normalizeModuleId(moduleId);
  const mod = findModuleById(normalizedId);
  if (!mod || !mod.available) {
    throw new Error(`Le module ${moduleId} n'est pas encore disponible.`);
  }
  try {
    localStorage.setItem(ACTIVE_MODULE_STORAGE_KEY, mod.id);
  } catch (e) {
    console.error('[moduleCatalog] Erreur de sauvegarde du module actif', e);
  }
  return mod;
}

function findModuleById(moduleId) {
  const targetId = normalizeModuleId(moduleId);
  for (const y of MEDICAL_YEARS) {
    for (const m of y.modules) {
      if (m.id === targetId) {
        return { ...m, yearNumber: y.year, yearTitle: y.title, cycle: y.cycle };
      }
    }
  }
  return null;
}

function getAllModuleIds() {
  const ids = [];
  for (const y of MEDICAL_YEARS) {
    for (const m of y.modules) {
      ids.push(m.id);
    }
  }
  return ids;
}

function getModuleUidPrefix(moduleId) {
  const mod = findModuleById(moduleId);
  if (!mod) return '';
  if (typeof mod.uidPrefix === 'string') return mod.uidPrefix;
  return mod.id === 'pediatrie' ? '' : `${mod.id}_`;
}

let cachedModulePrefixEntries = null;
function getModulePrefixEntries() {
  if (cachedModulePrefixEntries) return cachedModulePrefixEntries;
  const entries = [];
  for (const y of MEDICAL_YEARS) {
    for (const m of y.modules) {
      const prefix = typeof m.uidPrefix === 'string'
        ? m.uidPrefix
        : (m.id === 'pediatrie' ? '' : `${m.id}_`);
      if (prefix) {
        entries.push({ id: m.id, prefix });
      }
      // Also recognize canonical `${m.id}_` prefix if distinct from custom uidPrefix
      if (m.id !== 'pediatrie' && `${m.id}_` !== prefix) {
        entries.push({ id: m.id, prefix: `${m.id}_` });
      }
    }
  }
  // Sort longest prefix first so specific prefixes match before shorter ones
  entries.sort((a, b) => b.prefix.length - a.prefix.length);
  cachedModulePrefixEntries = entries;
  return entries;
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
  const fb = normalizeModuleId(fallbackModuleId || getActiveModuleId());
  if (questionUid && typeof questionUid === 'string') {
    const entries = getModulePrefixEntries();
    for (let i = 0; i < entries.length; i++) {
      if (questionUid.startsWith(entries[i].prefix)) {
        return entries[i].id;
      }
    }
    // Legacy unprefixed UIDs belong to Pédiatrie when filtering Pediatrie/Psychiatrie
    // (Psychiatrie UIDs always carry the psy_ prefix). For future 3rd+ modules, only
    // attribute to pediatrie if explicitly found in PEDIA_QUESTIONS; otherwise preserve fallback.
    if (fb === 'pediatrie' || fb === 'psychiatrie') {
      return 'pediatrie';
    }
    if (typeof window !== 'undefined' && Array.isArray(window.PEDIA_QUESTIONS)) {
      if (window.PEDIA_QUESTIONS.some(q => q && q.uid === questionUid)) {
        return 'pediatrie';
      }
    }
    return fb;
  }
  return fb;
}

function doesQuestionBelongToModule(questionUid, moduleId = null) {
  const targetMod = normalizeModuleId(moduleId || getActiveModuleId());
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

  const parts = String(dateStr).split('-');
  const examYear = parseInt(parts[0], 10);
  const examMonth = parseInt(parts[1], 10);
  const examDay = parseInt(parts[2], 10);

  if (parts.length < 3 || !Number.isFinite(examYear) || !Number.isFinite(examMonth) || !Number.isFinite(examDay)) {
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

  // DST-safe UTC calendar day arithmetic
  const now = new Date();
  const todayUtc = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const examUtc = Date.UTC(examYear, examMonth - 1, examDay);
  const diffDays = Math.round((examUtc - todayUtc) / 86400000);

  const examLocalDate = new Date(examYear, examMonth - 1, examDay);
  const formattedDate = examLocalDate.toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  const shortFormattedDate = `${String(examDay).padStart(2, '0')}/${String(examMonth).padStart(2, '0')}`;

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
    normalizeModuleId,
    getActiveModuleId,
    setActiveModuleId,
    findModuleById,
    getAllModuleIds,
    getModuleUidPrefix,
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


const SCOPED_BACKUP_BASE_KEYS = [
  'drill_state',
  'today_tracker',
  'first_pass_records',
  'lesson_sessions',
  'reasoning_notes',
  'study_history',
  'ai_cache'
];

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
  const modId = normalizeModuleId(moduleId || getActiveModuleId());
  if (modId === 'pediatrie' && LEGACY_PEDIA_KEY_MAP[baseKey]) {
    return LEGACY_PEDIA_KEY_MAP[baseKey];
  }
  return `mod_${modId}_${baseKey}`;
}

function enumerateModuleStorageKeys(moduleId = null) {
  const modId = normalizeModuleId(moduleId || getActiveModuleId());
  const keys = {};
  for (const baseKey of SCOPED_BACKUP_BASE_KEYS) {
    keys[baseKey] = resolveStorageKey(baseKey, modId);
  }
  return keys;
}

function getBackupModuleIds() {
  const moduleIds = new Set(['pediatrie', getActiveModuleId()]);

  if (Array.isArray(MEDICAL_YEARS)) {
    for (const year of MEDICAL_YEARS) {
      for (const mod of (year.modules || [])) {
        if (!mod || !mod.id) continue;
        if (mod.available) {
          moduleIds.add(mod.id);
        } else if (typeof localStorage !== 'undefined') {
          const hasAnyData = SCOPED_BACKUP_BASE_KEYS.some(baseKey => {
            try {
              return localStorage.getItem(resolveStorageKey(baseKey, mod.id)) !== null;
            } catch {
              return false;
            }
          });
          if (hasAnyData) moduleIds.add(mod.id);
        }
      }
    }
  }

  if (typeof localStorage !== 'undefined') {
    try {
      const len = localStorage.length || 0;
      const re = /^mod_([a-z0-9_]+?)_(drill_state|reasoning_notes|study_history|lesson_sessions|first_pass_records|today_tracker|ai_cache)$/i;
      for (let i = 0; i < len; i++) {
        const key = localStorage.key(i);
        if (!key) continue;
        const m = key.match(re);
        if (m && m[1]) {
          moduleIds.add(normalizeModuleId(m[1]));
        }
      }
    } catch {}
  }

  return Array.from(moduleIds);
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
    SCOPED_BACKUP_BASE_KEYS,
    resolveStorageKey,
    enumerateModuleStorageKeys,
    getBackupModuleIds,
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
  const paragraphs = cleanText.split(/\n{2,}/).map(p => p.trim()).filter(Boolean);
  const timeoutMs = Number(options.timeoutMs) > 0 ? Number(options.timeoutMs) : 6500;
  const externalSignal = options.signal || null;

  const translatedParagraphs = [];
  let detectedSourceLang = '';

  for (const paragraph of paragraphs) {
    const chunks = splitTextIntoTranslateChunks(paragraph, 900);
    const translatedParts = [];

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

    translatedParagraphs.push(translatedParts.join(' ').trim());
  }

  return {
    translatedText: translatedParagraphs.join('\n\n').trim(),
    detectedSourceLang,
    targetLang: langMeta.code,
    provider: 'google'
  };
}


// --- src/services/gemini.js ---
// Gemini AI Client Service — 100% Server-Proxied (/api/ai), Zero Client API Keys, Resilient Retry & Local Fallback

function resolveAiModuleContext(question = null) {
  const uid = question && question.uid ? String(question.uid) : '';
  const activeModId = (typeof getActiveModuleId === 'function') ? getActiveModuleId() : 'pediatrie';
  const modId = (uid && typeof resolveModuleIdForQuestionUid === 'function')
    ? resolveModuleIdForQuestionUid(uid, activeModId)
    : (uid.startsWith('psy_') ? 'psychiatrie' : activeModId);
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

  if (modId === 'gynecologie_5') {
    return {
      moduleId: 'gynecologie_5',
      moduleName: 'Gynécologie - Obstétrique',
      specialtyTitle: 'gynécologie et obstétrique',
      tutorTitle: 'Tuteur IA Gynécologie',
      defaultChapter: 'Gynécologie Générale',
      populationContext: "les données cliniques, l'âge gestationnel (SA), les classifications (FIGO, Bishop) et les dépistages"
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
 * Cascade de résilience par défaut (affichée et transmise comme modèle préféré)
 * La configuration autoritative vit côté serveur dans api/ai.js (GEMINI_MODELS).
 */
const MODEL_CASCADE = [
  'gemini-3-flash-preview',
  'gemini-3.5-flash-lite',
  'gemini-flash-lite-latest',
  'gemini-2.5-flash',
  'gemini-2.5-flash-lite'
];

const DEFAULT_AI_ENDPOINT = 'https://qcm-p-diatrie-coral.vercel.app/api/ai';
const AI_RETRY_DELAY_MS = 800;

const LEGACY_AI_STORAGE_KEYS = [
  'pedia_gemini_key',
  'pedia_gemini_quarantined_keys',
  'pedia_gemini_quarantined_models',
  'pedia_sync_gemini_keys',
  'pedia_gemini_proxy_url'
];

/**
 * Purge définitive de toutes les anciennes clés et quarantaines locales héritées de l'ancien système BYOK.
 */
function purgeLegacyAiStorage() {
  const removed = [];
  try {
    if (typeof localStorage === 'undefined') return removed;
    for (const key of LEGACY_AI_STORAGE_KEYS) {
      if (localStorage.getItem(key) !== null) {
        localStorage.removeItem(key);
        removed.push(key);
      }
    }
  } catch (_) {}
  return removed;
}

/**
 * Traduit une erreur brute réseau / serveur / IA en message clair sans jamais mentionner de clé API utilisateur.
 */
function summarizeGeminiError(err) {
  const code = String((err && err.code) || '').trim();
  const msg = String((err && err.message) || err || '').trim();

  if (code === 'AI_OFFLINE' || msg.includes('AI_OFFLINE')) {
    return 'Connexion Internet requise pour utiliser l’assistant IA.';
  }
  if (code === 'AI_AUTH_REQUIRED' || msg.includes('AI_AUTH_REQUIRED')) {
    return 'Connectez-vous avec votre compte Google principal autorisé pour utiliser l’IA.';
  }
  if (code === 'AI_FORBIDDEN_ACCOUNT' || msg.includes('AI_FORBIDDEN_ACCOUNT')) {
    return 'L’assistant IA serveur est réservé exclusivement au compte principal autorisé.';
  }
  if (code === 'AI_RATE_LIMITED' || msg.includes('AI_RATE_LIMITED') || msg.includes('429') || msg.includes('RESOURCE_EXHAUSTED')) {
    return 'Service IA momentanément saturé. Réessayez dans quelques instants.';
  }
  if (code === 'AI_UPSTREAM_AUTH' || msg.includes('AI_UPSTREAM_AUTH')) {
    return 'Service IA temporairement en maintenance côté serveur.';
  }
  if (code === 'AI_NOT_CONFIGURED' || msg.includes('AI_NOT_CONFIGURED')) {
    return 'Service IA temporairement non disponible sur le serveur.';
  }
  if (
    code === 'AI_UNAVAILABLE' ||
    msg.includes('AI_UNAVAILABLE') ||
    msg.includes('503') ||
    msg.includes('502') ||
    msg.includes('UNAVAILABLE') ||
    msg.includes('high demand')
  ) {
    return 'Le service IA est momentanément indisponible. Réessayez dans un instant.';
  }
  if (
    msg.includes('AbortError') ||
    msg.includes('aborted') ||
    msg.includes('timeout') ||
    msg.includes('Délai')
  ) {
    return 'Délai réseau dépassé lors de la connexion au service IA. Vérifiez votre connexion Internet.';
  }
  if (err && err.name === 'TypeError') {
    return 'Connexion Internet requise pour utiliser l’assistant IA.';
  }
  return msg ? (msg.length > 220 ? `${msg.slice(0, 220)}...` : msg) : 'Le service IA est momentanément indisponible.';
}

/**
 * Nettoyeur et convertisseur de formules / balises LaTeX en texte clair médical lisible.
 * Supprime les syntaxes cryptiques (\text{}, \mathbf{}, \times, \frac, etc.) générées parfois par les LLMs.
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

  // 8. Exposants et indices médicaux/chimiques : ^{2} -> ², _{2} -> ₂ (sans altérer les identifiants snake_case)
  const superMap = {'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','+':'⁺','-':'⁻'};
  const subMap = {'0':'₀','1':'₁','2':'₂','3':'₃','4':'₄','5':'₅','6':'₆','7':'₇','8':'₈','9':'₉'};
  const toSuper = (s) => s.split('').map(c => superMap[c] || c).join('');
  const toSub = (s) => s.split('').map(c => subMap[c] || c).join('');
  res = res.replace(/\^\{([0-9+-]+)\}/g, (_, digits) => toSuper(digits));
  res = res.replace(/\^([0-9+-])/g, (m, d) => superMap[d] || m);
  res = res.replace(/_\{([0-9]+)\}/g, (_, digits) => toSub(digits));
  res = res.replace(/\b(SpO|PaO|PaCO|SaO|FiO|EtCO|HCO|CO|SO|NO|NH|CH|O|H|N|B|T|IL|Ig|CD|HbA|V|D)_([0-9]{1,2})\b/g, (_, sym, digits) => `${sym}${toSub(digits)}`);

  // 9. Nettoyage des antislashs orphelins résiduels devant des commandes LaTeX (2+ lettres pour ne pas altérer \n/\t)
  res = res.replace(/\\([a-zA-Z]{2,})/g, '$1');

  // 10. Espacements propres (préserve les retours à la ligne et la ponctuation française)
  res = res.replace(/[ \t]{2,}/g, ' ');
  res = res.replace(/[ \t]+([,.])/g, '$1');

  return res.trim();
}

const MAX_CLIENT_PROMPT_CHARS = 100000;
const MAX_CLIENT_SYSTEM_CHARS = 65000;
const MAX_CHAT_HISTORY_CHARS = 24000;

function trimChatHistory(history = [], maxChars = MAX_CHAT_HISTORY_CHARS) {
  if (!Array.isArray(history) || history.length === 0) return '';
  const formatted = [];
  let totalLen = 0;
  for (let i = history.length - 1; i >= 0; i--) {
    const m = history[i];
    if (!m || !m.text) continue;
    const line = `${m.role === 'user' ? 'Étudiant' : 'Tuteur IA'} : ${String(m.text).trim()}`;
    if (totalLen + line.length > maxChars && formatted.length > 0) break;
    formatted.unshift(line);
    totalLen += line.length + 2;
  }
  return formatted.join('\n\n');
}

function clampClientText(text, maxChars) {
  const s = String(text || '');
  if (s.length <= maxChars) return s;
  return `${s.slice(0, maxChars)}\n[... contexte tronqué ...]`;
}

function createTypedAiError(code, message, retryable = false) {
  const err = new Error(message);
  err.code = code;
  err.retryable = Boolean(retryable);
  return err;
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

class GeminiService {
  constructor() {
    purgeLegacyAiStorage();
    this.allowedModels = MODEL_CASCADE.filter((m) => m.toLowerCase().includes('flash'));
    this.activeModel = this.allowedModels[0] || 'gemini-3-flash-preview';
    this.lastSuccessfulModel = null;
    this.lastLatencyMs = null;
    this.lastErrorDiagnostic = '';
    this.callLogs = [];
    this._inflightRequests = new Map();
    this._responseCache = new Map();
  }

  _buildClientCacheKey(prompt, systemInstruction, maxTokens, options = {}) {
    const mime = options?.responseMimeType || '';
    const skipClean = options?.skipLatexClean ? '1' : '0';
    return `${mime}|${skipClean}|${maxTokens}|${String(systemInstruction || '').length}:${String(systemInstruction || '').slice(0, 80)}|${String(prompt || '')}`;
  }

  clearClientCache() {
    this._responseCache.clear();
  }

  _resolveAiEndpoint() {
    try {
      if (typeof window !== 'undefined' && window.location && typeof window.location.hostname === 'string') {
        const host = window.location.hostname.toLowerCase();
        const protocol = String(window.location.protocol || '').toLowerCase();
        // Same-origin sur déploiements Vercel et sur le serveur local dev (server.cjs)
        if (host.endsWith('.vercel.app')) {
          return `${window.location.origin}/api/ai`;
        }
        if ((host === 'localhost' || host === '127.0.0.1') && (protocol === 'http:' || protocol === 'https:')) {
          // Capacitor Android WebView utilise https://localhost sans serveur local /api/ai
          const isCapacitorNative = Boolean(
            window.Capacitor && typeof window.Capacitor.isNativePlatform === 'function' && window.Capacitor.isNativePlatform()
          );
          if (!isCapacitorNative && window.location.port) {
            return `${window.location.origin}/api/ai`;
          }
        }
      }
    } catch (_) {}
    return DEFAULT_AI_ENDPOINT;
  }

  _isOffline() {
    try {
      return typeof navigator !== 'undefined' && navigator.onLine === false;
    } catch {
      return false;
    }
  }

  async _getAuthHeaders() {
    const headers = { 'X-Pedia-Client': 'pedia-drill-app' };
    try {
      const fb = (typeof window !== 'undefined') ? window.firebase : null;
      const user = fb && typeof fb.auth === 'function' ? fb.auth().currentUser : null;
      if (user && typeof user.getIdToken === 'function') {
        const token = await user.getIdToken();
        if (token) {
          headers.Authorization = `Bearer ${token}`;
        }
      }
    } catch (_) {
      // Fallback safely without token; server will enforce auth and client falls back locally.
    }
    return headers;
  }

  /**
   * Sonde légère GET /api/ai (statut serveur, modèle actif, disponibilité)
   */
  async checkServiceHealth() {
    if (this._isOffline()) {
      return {
        ok: false,
        status: 'offline',
        detail: 'Appareil hors-ligne — connexion Internet requise.'
      };
    }

    const endpoint = this._resolveAiEndpoint();
    const controller = typeof AbortController === 'function' ? new AbortController() : null;
    const timeoutId = controller ? setTimeout(() => controller.abort(), 8000) : null;

    try {
      const authHeaders = await this._getAuthHeaders();
      const response = await fetch(endpoint, {
        method: 'GET',
        headers: authHeaders,
        signal: controller ? controller.signal : undefined
      });
      if (!response.ok) {
        return {
          ok: false,
          status: 'unavailable',
          detail: `Service IA indisponible (HTTP ${response.status}).`
        };
      }
      const data = await response.json().catch(() => ({}));
      const isReady = data && data.status === 'ready';
      const needsAuth = Boolean(data && data.authRequired && data.authorized !== true);
      return {
        ok: Boolean(isReady && !needsAuth),
        status: isReady ? (needsAuth ? 'auth_required' : 'ready') : (data?.status || 'unconfigured'),
        authorized: Boolean(data?.authorized),
        keyCount: Number(data?.keyCount) || 0,
        healthyKeyCount: Number(data?.healthyKeyCount) || 0,
        activeModel: data?.activeModel || this.lastSuccessfulModel || this.activeModel,
        models: Array.isArray(data?.models) ? data.models : [...this.allowedModels],
        detail: !isReady
          ? 'Service IA temporairement non configuré sur le serveur.'
          : (needsAuth
            ? 'Connectez-vous avec votre compte Google principal autorisé pour activer l’IA.'
            : `Service Cloud actif (${data?.activeModel || this.activeModel})`)
      };
    } catch (err) {
      return {
        ok: false,
        status: this._isOffline() ? 'offline' : 'unavailable',
        detail: summarizeGeminiError(err)
      };
    } finally {
      if (timeoutId) clearTimeout(timeoutId);
    }
  }

  /**
   * Test de diagnostic bout-en-bout en 1 clic depuis Paramètres
   */
  async testConnection() {
    const t0 = Date.now();
    try {
      const res = await this.callWithFallback('Réponds uniquement : OK', '', 24, {
        skipLatexClean: true,
        skipCache: true,
        retryDelayMs: 300
      });
      const latencyMs = Date.now() - t0;
      this.lastLatencyMs = latencyMs;
      return {
        ok: true,
        model: res.modelUsed,
        latencyMs,
        detail: `Service IA opérationnel (${res.modelUsed} en ${latencyMs} ms)`
      };
    } catch (err) {
      const latencyMs = Date.now() - t0;
      return {
        ok: false,
        model: null,
        latencyMs,
        code: err?.code || 'AI_UNAVAILABLE',
        detail: summarizeGeminiError(err)
      };
    }
  }

  async _performProxyRequest(prompt, systemInstruction, maxTokens, options = {}) {
    if (this._isOffline()) {
      throw createTypedAiError('AI_OFFLINE', 'AI_OFFLINE: Connexion Internet requise.', false);
    }

    const endpoint = this._resolveAiEndpoint();
    const controller = typeof AbortController === 'function' ? new AbortController() : null;
    const timeoutMs = maxTokens >= 2000 ? 26000 : 18000;
    const timeoutId = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;

    try {
      const authHeaders = await this._getAuthHeaders();
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...authHeaders
        },
        body: JSON.stringify({
          prompt: clampClientText(prompt, MAX_CLIENT_PROMPT_CHARS),
          systemInstruction: systemInstruction ? clampClientText(systemInstruction, MAX_CLIENT_SYSTEM_CHARS) : '',
          maxTokens,
          responseMimeType: options && options.responseMimeType ? options.responseMimeType : undefined,
          preferredModel: this.lastSuccessfulModel || this.activeModel
        }),
        signal: controller ? controller.signal : undefined
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        const rawCode = String(errData?.error || '');
        const msg = String(errData?.message || response.statusText || 'Service IA indisponible');

        let typedCode = 'AI_UNAVAILABLE';
        let retryable = response.status === 502 || response.status === 503 || response.status === 504;

        if (rawCode === 'AI_AUTH_REQUIRED' || response.status === 401) {
          typedCode = 'AI_AUTH_REQUIRED';
          retryable = false;
        } else if (rawCode === 'AI_FORBIDDEN_ACCOUNT' || response.status === 403) {
          typedCode = 'AI_FORBIDDEN_ACCOUNT';
          retryable = false;
        } else if (rawCode === 'AI_NOT_CONFIGURED' || rawCode === 'PROXY_NOT_CONFIGURED') {
          typedCode = 'AI_NOT_CONFIGURED';
          retryable = false;
        } else if (rawCode === 'AI_UPSTREAM_AUTH') {
          typedCode = 'AI_UPSTREAM_AUTH';
          retryable = false;
        } else if (rawCode === 'AI_RATE_LIMITED' || response.status === 429) {
          typedCode = 'AI_RATE_LIMITED';
          retryable = true;
        } else if (response.status >= 400 && response.status < 500) {
          typedCode = 'AI_BAD_REQUEST';
          retryable = false;
        }

        throw createTypedAiError(typedCode, `${typedCode}: ${msg}`, retryable);
      }

      const data = await response.json();
      if (!data || typeof data.text !== 'string' || !data.text.trim()) {
        throw createTypedAiError('AI_UNAVAILABLE', 'AI_UNAVAILABLE: Réponse vide du serveur IA.', true);
      }

      const rawText = data.text.trim();
      const modelUsed = data.modelUsed || this.activeModel || 'gemini-3-flash-preview';
      this.lastSuccessfulModel = modelUsed;
      this.activeModel = modelUsed;
      this.lastErrorDiagnostic = '';
      if (Number.isFinite(Number(data.latencyMs))) {
        this.lastLatencyMs = Number(data.latencyMs);
      }

      this.callLogs.push({ model: modelUsed, success: true, timestamp: Date.now() });
      if (this.callLogs.length > 100) {
        this.callLogs.splice(0, this.callLogs.length - 100);
      }

      return {
        text: (options && options.skipLatexClean) ? rawText : cleanLatexMath(rawText),
        modelUsed
      };
    } catch (err) {
      if (err && err.code) throw err;
      if (err && err.name === 'AbortError') {
        throw createTypedAiError('AI_UNAVAILABLE', 'Délai réseau dépassé (timeout).', true);
      }
      if (err && err.name === 'TypeError') {
        throw createTypedAiError('AI_OFFLINE', 'AI_OFFLINE: Connexion Internet requise.', false);
      }
      throw createTypedAiError('AI_UNAVAILABLE', String(err?.message || 'Service IA indisponible.'), true);
    } finally {
      if (timeoutId) clearTimeout(timeoutId);
    }
  }

  /**
   * Exécution unique via /api/ai avec déduplication Singleflight, cache L1 (10 min)
   * et 1 retry automatique silencieux (800 ms) sur erreur transitoire.
   */
  async callWithFallback(prompt, systemInstruction = '', maxTokens = 2048, options = {}) {
    const useCache = !options?.skipCache;
    const cacheKey = this._buildClientCacheKey(prompt, systemInstruction, maxTokens, options);

    if (useCache) {
      const cached = this._responseCache.get(cacheKey);
      if (cached && Date.now() < cached.expiresAt) {
        return { text: cached.text, modelUsed: cached.modelUsed, cached: true };
      }
      if (cached) this._responseCache.delete(cacheKey);
    }

    if (this._inflightRequests.has(cacheKey)) {
      return this._inflightRequests.get(cacheKey);
    }

    const retryDelayMs = Number.isFinite(options?.retryDelayMs) ? options.retryDelayMs : AI_RETRY_DELAY_MS;
    const maxAttempts = options?.disableRetry ? 1 : 2;

    const runPromise = (async () => {
      let lastErr = null;
      for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        try {
          const result = await this._performProxyRequest(prompt, systemInstruction, maxTokens, options);
          if (useCache && result && result.text) {
            if (this._responseCache.size >= 50) {
              const oldest = this._responseCache.keys().next().value;
              if (oldest !== undefined) this._responseCache.delete(oldest);
            }
            this._responseCache.set(cacheKey, {
              text: result.text,
              modelUsed: result.modelUsed,
              expiresAt: Date.now() + 10 * 60 * 1000
            });
          }
          return result;
        } catch (err) {
          lastErr = err;
          const canRetry = attempt < maxAttempts && Boolean(err?.retryable) && !this._isOffline();
          if (canRetry) {
            await delay(retryDelayMs);
            continue;
          }
          break;
        }
      }

      this.lastErrorDiagnostic = summarizeGeminiError(lastErr);
      this.callLogs.push({ model: this.activeModel, success: false, error: lastErr?.code || 'ERR', timestamp: Date.now() });
      if (this.callLogs.length > 100) {
        this.callLogs.splice(0, this.callLogs.length - 100);
      }
      throw lastErr;
    })();

    this._inflightRequests.set(cacheKey, runPromise);
    try {
      return await runPromise;
    } finally {
      this._inflightRequests.delete(cacheKey);
    }
  }

  /**
   * Evaluate CROQ free text answer against standard official answer
   * Must return score (0-100), isValid (>= 75%), feedback, reasoningNote, modelUsed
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

    const userPrompt = `CONTEXTE CLINIQUE : ${clinicalCase || 'Aucun'}
QUESTION CROQ : ${questionText}
RÉPONSE MODÈLE OFFICIELLE : ${expectedAnswer}
RÉPONSE DONNÉE PAR L'ÉTUDIANT : ${userAnswer}

Évalue la réponse de l'étudiant et retourne UNIQUEMENT l'objet JSON complet.`;

    try {
      const result = await this.callWithFallback(userPrompt, systemPrompt, 1024, {
        responseMimeType: 'application/json',
        skipLatexClean: true
      });
      let cleaned = result.text.replace(/```json/gi, '').replace(/```/g, '').trim();
      if (!cleaned.startsWith('{')) {
        const firstBrace = cleaned.indexOf('{');
        const lastBrace = cleaned.lastIndexOf('}');
        if (firstBrace !== -1 && lastBrace > firstBrace) {
          cleaned = cleaned.slice(firstBrace, lastBrace + 1);
        }
      }
      const parsed = JSON.parse(cleaned);
      const score = Math.max(0, Math.min(100, Math.round(Number(parsed.score) || 0)));
      return {
        score,
        isValid: score >= 75,
        feedback: cleanLatexMath(parsed.feedback || (score >= 75 ? 'Réponse conforme aux critères attendus.' : 'Réponse incomplète ou imprécise.')),
        reasoningNote: cleanLatexMath(parsed.reasoningNote || 'Raisonnement clinique analysé.'),
        modelUsed: result.modelUsed
      };
    } catch (err) {
      console.warn('AI CROQ evaluation failed, fallback to local semantic evaluation:', err);
      return this.localEvaluateCroq(expectedAnswer, userAnswer);
    }
  }

  /**
   * Offline / Local semantic matcher for CROQ when offline or service unavailable
   * Uses whole-word and prefix-stem matching (preventing short substring false positives)
   */
  localEvaluateCroq(expectedAnswer, userAnswer) {
    if (!userAnswer || !userAnswer.trim()) {
      return {
        score: 0,
        isValid: false,
        feedback: 'Aucune réponse saisie.',
        reasoningNote: 'Prenez le temps de formuler les mots-clés essentiels.',
        modelUsed: 'Moteur sémantique local'
      };
    }

    const stopWords = new Set([
      'les', 'des', 'une', 'dans', 'pour', 'avec', 'sans', 'par', 'sur', 'est',
      'sont', 'que', 'qui', 'aux', 'elle', 'ils', 'mais', 'plus', 'tres', 'tout',
      'tous', 'chez', 'peut', 'etre', 'avoir', 'faire', 'comme', 'cette', 'dont',
      'aussi', 'entre', 'vers', 'sous', 'donc', 'alors', 'ainsi'
    ]);

    const tokenize = (s) => (s || '')
      .toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length > 2 && !stopWords.has(w));

    const wordsMatch = (expectedWord, userWord) => {
      if (expectedWord === userWord) return true;
      const stripInflection = (w) => w.replace(/(es|s|x|e)$/, '');
      if (expectedWord.length >= 4 && userWord.length >= 4 && stripInflection(expectedWord) === stripInflection(userWord)) {
        return true;
      }
      const minLen = Math.min(expectedWord.length, userWord.length);
      const maxLen = Math.max(expectedWord.length, userWord.length);
      if (minLen >= 5 && (minLen / maxLen) >= 0.65) {
        const stemLen = Math.max(4, Math.floor(minLen * 0.75));
        return expectedWord.slice(0, stemLen) === userWord.slice(0, stemLen);
      }
      return false;
    };

    const expWords = tokenize(expectedAnswer);
    const userWords = tokenize(userAnswer);

    if (expWords.length === 0) {
      return { score: 100, isValid: true, feedback: 'Réponse validée.', reasoningNote: 'OK', modelUsed: 'Local' };
    }

    const expSet = new Set(expWords);
    let matched = 0;
    for (const w of expSet) {
      if (userWords.some((uw) => wordsMatch(w, uw))) {
        matched++;
      }
    }

    const ratio = matched / expSet.size;
    const score = Math.round(ratio * 100);
    return {
      score,
      isValid: score >= 75,
      feedback: `Évaluation locale hors-ligne : ${matched}/${expSet.size} concepts clés retrouvés.`,
      reasoningNote: 'Vérifiez la concordance avec les termes précis de la réponse officielle.',
      modelUsed: 'Moteur Local Hors-Ligne'
    };
  }

  /**
   * Generate complete, exhaustive clinical reasoning note for mistake or review
   */
  async generateReasoningNote(question, selectedLetters, isCroq = false, studentCroq = '', clinicalCaseContext = null) {
    const correctOptions = (question.options || []).filter((o) => o.is_correct);
    const correctLetters = correctOptions.map((o) => o.letter).join(', ');
    const allOptionsText = (question.options || []).map((o) => `${o.letter}) ${o.text}`).join('\n');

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

RÈGLE DE FORMATAGE (ne pas inclure dans la réponse) :
- INTERDICTION TOTALE d'utiliser la syntaxe ou des balises LaTeX (strictement interdit : \\text{}, \\mathbf{}, \\times, \\frac{}, etc.).
- Écris TOUJOURS les calculs, posologies, poids et unités en texte français clair et direct (exemples : "14 g/dl", "3 kg", "×", "/").

Rédige en français médical soigné, rigoureux, direct et complet. Ne coupe aucune phrase, ne saute aucune étape.`;

    const userPrompt = `MODULE : ${moduleName} - ${question.chapterTitle || defaultChapter}
QUESTION : ${question.question || question.statement}
${clinicalPromptSection ? clinicalPromptSection : (question.clinical_case ? `CAS CLINIQUE COMPLET : ${question.clinical_case}\n` : '')}
PROPOSITIONS PROPOSÉES :
${allOptionsText || 'Question ouverte (CROQ)'}

RÉPONSE(S) OFFICIELLEMENT CORRECTE(S) : ${correctLetters || question.croq_answer}
RÉPONSE SÉLECTIONNÉE PAR L'ÉTUDIANT : ${isCroq ? studentCroq : (selectedLetters.join(', ') || 'Aucune')}
EXPLICATION OFFICIELLE DISPONIBLE DANS LA BASE : ${question.explanation || 'Aucune explication fournie dans la base.'}

Rédige l'explication clinique complète et approfondie sans aucune coupure. ${clinicalPromptSection ? "Prends impérativement en compte l'histoire clinique et l'évolution depuis la question 1 pour éclairer cette étape." : ''} À l'étape 2, justifie impérativement et de façon complète chaque proposition une par une.`;

    try {
      const result = await this.callWithFallback(userPrompt, systemPrompt, 2500);
      return {
        note: cleanLatexMath(result.text),
        modelUsed: result.modelUsed
      };
    } catch (err) {
      console.warn('Reasoning note generation failed, fallback to structured official explanation:', err);
      const diag = this.lastErrorDiagnostic || summarizeGeminiError(err);
      const chosenStr = isCroq ? studentCroq : (selectedLetters.join(', ') || 'Aucune');
      const expStr = question.explanation ? question.explanation.trim() : `Se référer aux critères diagnostiques officiels de ${moduleName.toLowerCase()}.`;
      const corrStr = correctLetters || question.croq_answer || 'Réponse officielle';

      let localNote = `> ⚠️ **Service IA :** ${diag}\n\n`;
      localNote += `### 1. 🎯 PIÈGE CLINIQUE & ANALYSE DE L'ERREUR :\n`;
      localNote += `* **Votre sélection :** ${chosenStr}\n`;
      localNote += `* **Réponse attendue :** ${corrStr}\n`;
      localNote += `* **Analyse & Piège :** ${expStr}\n\n`;

      localNote += `### 2. 📋 JUSTIFICATION PROPOSITION PAR PROPOSITION :\n`;
      if (question.options && question.options.length > 0) {
        question.options.forEach((o) => {
          const status = o.is_correct ? 'VRAIE' : 'FAUSSE';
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

      const corrInline = String(corrStr || '').replace(/\s*\r?\n\s*/g, ' ; ').trim();
      localNote += `### 4. 💡 RÈGLE D'OR & MÉMO CONCOURS :\n`;
      localNote += `> **Règle d'or :** En ${moduleName.toLowerCase()} (*${question.chapterTitle || moduleName}*), toujours retenir la notion clé : **${corrInline}** (conforme aux recommandations et consensus officiels).`;

      return {
        note: cleanLatexMath(localNote),
        modelUsed: 'Synthèse Clinique Locale (Hors-Ligne)',
        isFallback: true,
        diagnostic: diag
      };
    }
  }

  /**
   * Generate a consolidated clinical case synthesis note (Flash models)
   */
  async generateClinicalCaseSynthesisNote(clinicalCaseText, subQuestions = [], results = [], chapterTitle = null) {
    const ctx = resolveAiModuleContext(subQuestions && subQuestions[0] ? subQuestions[0] : null);
    const effectiveChapterTitle = chapterTitle || ctx.moduleName;
    let questionsBreakdown = '';
    subQuestions.forEach((sq, idx) => {
      const res = results[idx] || {};
      const statusIcon = res.isCorrect ? '✅ JUSTE' : '❌ FAUX';
      const userAns = res.userAnswer || 'Aucune';
      const correctAns = res.correctAnswer || sq.croq_answer || 'N/A';
      questionsBreakdown += `Question ${idx + 1} (${statusIcon}) :\n`;
      questionsBreakdown += `- Énoncé : ${sq.question || sq.statement || ''}\n`;
      questionsBreakdown += `- Réponse étudiant : ${userAns}\n`;
      questionsBreakdown += `- Réponse attendue : ${correctAns}\n`;
      if (sq.explanation) questionsBreakdown += `- Explication base : ${sq.explanation}\n`;
      questionsBreakdown += `\n`;
    });

    const failedQuestions = results.filter((r) => !r.isCorrect);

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

RÈGLE DE FORMATAGE (ne pas inclure dans la réponse) :
- INTERDICTION TOTALE d'utiliser la syntaxe LaTeX (\\text, \\mathbf, \\frac, \\times...).
- Écris tout en français médical clair ("12 g/dl", "5 mg/kg", "×", "/").`;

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
      console.warn('Clinical case synthesis note generation failed, fallback to local summary:', err);
      const diag = this.lastErrorDiagnostic || summarizeGeminiError(err);
      let localNote = `> ⚠️ **Service IA :** ${diag}\n\n`;
      localNote += `### 1. 🎯 SYNTHÈSE DU CAS CLINIQUE & ERREURS COMMISES :\n`;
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
        modelUsed: 'Synthèse Clinique Locale (Hors-Ligne)',
        isFallback: true,
        diagnostic: diag
      };
    }
  }

  /**
   * Question-in-context AI chat tutor
   */
  async askAboutQuestion(question, conversationHistory = [], userMessage, clinicalCaseContext = null) {
    if (!question) {
      return {
        text: "Aucune question active n'est actuellement chargée dans l'Arène.",
        modelUsed: 'Tuteur Local'
      };
    }

    const correctOptions = (question.options || []).filter((o) => o.is_correct);
    const correctLetters = correctOptions.map((o) => o.letter).join(', ');
    const allOptionsText = (question.options || []).map((o) => `${o.letter}) ${o.text}`).join('\n');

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

Consignes strictes (style sec et direct) :
1. ZÉRO phrase de politesse, ZÉRO salutation, ZÉRO introduction ("Bonjour", "Excellente question", "Voici...") et ZÉRO conclusion ("Bon courage", "N'hésite pas..."). Commence immédiatement par la réponse médicale brute.
2. Réponds en français médical rigoureux, ultra-concis et factuel : privilégie 3 à 6 puces courtes avec mots-clés en gras. Pas de bavardage ni de paraphrase de l'énoncé.
3. Si un DOSSIER CLINIQUE COMPLET est fourni ci-dessus, appuie-toi sur l'évolution chronologique depuis la question 1 pour éclairer la question ${clinicalCaseContext ? clinicalCaseContext.currentNum : 'en cours'}.
4. Justifie brièvement (physiopathologie, sémiologie ou thérapeutique) et signale le piège concours en 1 ligne si pertinent.
5. RÈGLE STRICTE SUR LES CALCULS, DOSES ET FORMULES :
- INTERDICTION TOTALE d'utiliser la syntaxe ou des balises LaTeX (strictement interdit : \\text{}, \\mathbf{}, \\times, \\frac{}, \\cdot, etc.).
- Écris TOUJOURS les calculs, posologies, poids et unités en texte français clair et direct (exemples : "14 g/dl", "Poids = 3 kg", "×", "/").`;

    let promptWithContext = '';
    if (!conversationHistory || conversationHistory.length === 0) {
      promptWithContext = `Voici ma question sur ce QCM : "${userMessage}"`;
    } else {
      const historyStr = trimChatHistory(conversationHistory, MAX_CHAT_HISTORY_CHARS);
      promptWithContext = historyStr
        ? `Historique de la discussion :\n${historyStr}\n\nNouvelle question de l'étudiant : "${userMessage}"`
        : `Voici ma question sur ce QCM : "${userMessage}"`;
    }

    try {
      const result = await this.callWithFallback(promptWithContext, systemInstruction, 1024);
      return {
        text: cleanLatexMath(result.text),
        modelUsed: result.modelUsed
      };
    } catch (err) {
      console.warn('askAboutQuestion failed:', err);
      const diag = this.lastErrorDiagnostic || summarizeGeminiError(err);
      const corrStr = correctLetters || question.croq_answer || 'Réponse officielle';
      return {
        text: cleanLatexMath(`⚠️ **Connexion IA impossible** : ${diag}\n\n*Rappel hors-ligne de la base pour ce QCM :*\n- **Bonne réponse :** **${corrStr}**\n- **Explication :** ${question.explanation || 'Consultez le cours de référence.'}`),
        modelUsed: 'Secours Local Hors-Ligne',
        isFallback: true,
        diagnostic: diag
      };
    }
  }

  /**
   * Translate arbitrary highlighted medical text via AI server proxy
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
   * Explain a highlighted medical term, abbreviation or phrase concisely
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
// Spaced Repetition Queue Engine with Dynamic Penalty, Mastery Thresholds, Targeted Drills, Flagging, Personal Notes & v3 Multi-Module Backup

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
 * that is already permanently bundled in question banks. Keeps only user attempt data
 * and AI reasoning note text. Reduces note storage footprint by ~80%.
 */
function slimNote(note) {
  if (!note || typeof note !== 'object') return note;
  let cleanScore = null;
  if (note.score !== undefined && note.score !== null && String(note.score).trim() !== '') {
    const parsedScore = Number(note.score);
    if (Number.isFinite(parsedScore)) {
      cleanScore = parsedScore;
    }
  }
  return {
    id: note.id || `note_${note.timestamp || Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    questionUid: note.questionUid || '',
    userAnswer: note.userAnswer || '',
    userAnswerLetters: Array.isArray(note.userAnswerLetters)
      ? note.userAnswerLetters
      : (note.userAnswer ? [note.userAnswer] : []),
    correctAnswer: note.correctAnswer || '',
    score: cleanScore,
    isCroq: !!note.isCroq,
    reasoningNote: note.reasoningNote || '',
    modelUsed: note.modelUsed || '',
    timestamp: note.timestamp || Date.now()
  };
}

let cachedQuestionsMap = null;
let lastQuestionsListRef = null;

// Lazy global O(1) question lookup across all loaded datasets
let globalQuestionsIndexMap = null;
let globalPediaRef = null;
let globalPsyRef = null;
let globalGynecoRef = null;
let globalDatasetsRef = null;

function invalidateGlobalQuestionsIndex() {
  globalQuestionsIndexMap = null;
  globalPediaRef = null;
  globalPsyRef = null;
  globalGynecoRef = null;
  globalDatasetsRef = null;
}

function ensureGlobalQuestionsIndex() {
  if (typeof window === 'undefined') return null;
  const pedia = Array.isArray(window.PEDIA_QUESTIONS) ? window.PEDIA_QUESTIONS : null;
  const psy = Array.isArray(window.PSY_QUESTIONS) ? window.PSY_QUESTIONS : null;
  const gyneco = Array.isArray(window.GYNECO_QUESTIONS) ? window.GYNECO_QUESTIONS : null;
  const extra = (window.MODULE_DATASETS && typeof window.MODULE_DATASETS === 'object') ? window.MODULE_DATASETS : null;

  if (
    globalQuestionsIndexMap &&
    globalPediaRef === pedia &&
    globalPsyRef === psy &&
    globalGynecoRef === gyneco &&
    globalDatasetsRef === extra
  ) {
    return globalQuestionsIndexMap;
  }

  const map = new Map();
  if (pedia) {
    for (let i = 0; i < pedia.length; i++) {
      const q = pedia[i];
      if (q && q.uid) map.set(q.uid, q);
    }
  }
  if (psy) {
    for (let i = 0; i < psy.length; i++) {
      const q = psy[i];
      if (q && q.uid) map.set(q.uid, q);
    }
  }
  if (gyneco) {
    for (let i = 0; i < gyneco.length; i++) {
      const q = gyneco[i];
      if (q && q.uid) map.set(q.uid, q);
    }
  }
  if (extra) {
    for (const ds of Object.values(extra)) {
      if (ds && Array.isArray(ds.questions)) {
        for (let i = 0; i < ds.questions.length; i++) {
          const q = ds.questions[i];
          if (q && q.uid) map.set(q.uid, q);
        }
      }
    }
  }

  globalQuestionsIndexMap = map;
  globalPediaRef = pedia;
  globalPsyRef = psy;
  globalGynecoRef = gyneco;
  globalDatasetsRef = extra;
  return map;
}

function getQuestionsMap(questionsList = []) {
  if (questionsList instanceof Map) return questionsList;
  if (!cachedQuestionsMap || lastQuestionsListRef !== questionsList) {
    lastQuestionsListRef = questionsList;
    cachedQuestionsMap = new Map((Array.isArray(questionsList) ? questionsList : []).map(q => [q.uid, q]));
  }
  return cachedQuestionsMap;
}

/**
 * O(1) lookup of a question across a provided Map/Array and all globally loaded datasets
 */
function findQuestionGlobally(uid, fallbackQuestionsList = null) {
  if (!uid) return null;
  if (fallbackQuestionsList instanceof Map) {
    const found = fallbackQuestionsList.get(uid);
    if (found) return found;
  } else if (Array.isArray(fallbackQuestionsList) && fallbackQuestionsList.length > 0) {
    const found = getQuestionsMap(fallbackQuestionsList).get(uid);
    if (found) return found;
  }
  const globalMap = ensureGlobalQuestionsIndex();
  if (globalMap && globalMap.has(uid)) {
    return globalMap.get(uid);
  }
  return null;
}

/**
 * Re-hydrates a slim note with full question metadata from the question bank in O(1).
 */
function hydrateNote(note, questionsList = []) {
  if (!note || typeof note !== 'object') return note;
  const q = findQuestionGlobally(note.questionUid, questionsList);
  const resolvedMod = resolveModuleIdForQuestionUid(note.questionUid, getActiveModuleId());
  const defaultChapter = resolvedMod === 'psychiatrie'
    ? 'Psychiatrie Générale'
    : (resolvedMod === 'gynecologie_5' ? 'Gynécologie Générale' : 'Pédiatrie Générale');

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
    this._moduleNoteCountCache = new Map();

    this.selectedChapterIds = []; // Empty = all chapters (Grand Mix)
    this.selectedChaptersUpdatedAt = 0;
    this.activeDrillMode = 'all'; // 'all' | 'mistakes' | 'flagged' | 'clinical' | 'croq' | 'unseen' | 'custom'

    // Per-question state map: uid -> { target: number, current: number, mistakes: number, done: boolean }
    this.stats = {};
    this.queue = [];
    this.cursor = 0;
    this.totalMistakesCount = 0;

    // Per-question snoozed map: uid -> 'YYYY-MM-DD'
    this.snoozedQuestions = {};

    // Per-question bookmarks, personal notes & dismissed notebook auto-heal tombstones (persisted & cloud-synced)
    this.flaggedQuestions = {}; // uid -> timestamp
    this.personalNotes = {};    // uid -> string
    this.personalNotesUpdatedAt = {}; // uid -> timestamp
    this.dismissedNoteUids = {}; // uid -> true

    this.loadState();
  }

  _invalidateNoteCountCache(moduleId = null) {
    if (!this._moduleNoteCountCache) this._moduleNoteCountCache = new Map();
    if (moduleId) {
      this._moduleNoteCountCache.delete(normalizeModuleId(moduleId));
    } else {
      this._moduleNoteCountCache.clear();
    }
  }

  setQuestions(allQuestions, chapters) {
    this.allQuestions = allQuestions || [];
    this.chapters = chapters || [];
    this.questionsMap = getQuestionsMap(this.allQuestions);
    this._cachedMetrics = null;
    if (this.queue.length === 0 && this.allQuestions.length > 0) {
      this.initSession(this.selectedChapterIds, { preserveTimestamp: true });
    }
  }

  _resetInMemoryState() {
    this.stats = {};
    this.queue = [];
    this.cursor = 0;
    this.selectedChapterIds = [];
    this.selectedChaptersUpdatedAt = 0;
    this.totalMistakesCount = 0;
    this.snoozedQuestions = {};
    this.flaggedQuestions = {};
    this.personalNotes = {};
    this.personalNotesUpdatedAt = {};
    this.dismissedNoteUids = {};
    this.activeDrillMode = 'all';
    this._cachedMetrics = null;
  }

  loadState(moduleId = null) {
    try {
      const activeMod = normalizeModuleId(moduleId || getActiveModuleId());
      this.activeModuleId = activeMod;
      this._resetInMemoryState();
      this._invalidateNoteCountCache(activeMod);
      this.sanitizeReasoningNotesStorage(activeMod);

      const saved = typeof localStorage !== 'undefined' ? localStorage.getItem(getStorageKey(activeMod)) : null;
      if (saved) {
        const parsed = JSON.parse(saved);
        const rawStats = parsed.stats || {};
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
        this.cursor = Math.min(Math.max(0, parsed.cursor || 0), Math.max(0, this.queue.length - 1));
        this.selectedChapterIds = Array.isArray(parsed.selectedChapterIds) ? parsed.selectedChapterIds : [];
        this.selectedChaptersUpdatedAt = Number(parsed.selectedChaptersUpdatedAt || 0);
        this.totalMistakesCount = this._computeScopedMistakesCount(this.stats, activeMod);
        this.activeDrillMode = typeof parsed.activeDrillMode === 'string' ? parsed.activeDrillMode : 'all';

        const rawSnoozed = (parsed.snoozedQuestions && typeof parsed.snoozedQuestions === 'object') ? parsed.snoozedQuestions : {};
        for (const [uid, dateStr] of Object.entries(rawSnoozed)) {
          if (doesQuestionBelongToModule(uid, activeMod)) {
            this.snoozedQuestions[uid] = dateStr;
          }
        }

        const rawFlagged = (parsed.flaggedQuestions && typeof parsed.flaggedQuestions === 'object') ? parsed.flaggedQuestions : {};
        for (const [uid, ts] of Object.entries(rawFlagged)) {
          if (ts && doesQuestionBelongToModule(uid, activeMod)) {
            this.flaggedQuestions[uid] = Number(ts) || Date.now();
          }
        }

        const rawNotes = (parsed.personalNotes && typeof parsed.personalNotes === 'object') ? parsed.personalNotes : {};
        for (const [uid, txt] of Object.entries(rawNotes)) {
          if (typeof txt === 'string' && txt.trim() && doesQuestionBelongToModule(uid, activeMod)) {
            this.personalNotes[uid] = txt;
          }
        }

        const rawNotesTs = (parsed.personalNotesUpdatedAt && typeof parsed.personalNotesUpdatedAt === 'object') ? parsed.personalNotesUpdatedAt : {};
        for (const [uid, ts] of Object.entries(rawNotesTs)) {
          if (doesQuestionBelongToModule(uid, activeMod) && Number.isFinite(Number(ts))) {
            this.personalNotesUpdatedAt[uid] = Number(ts);
          }
        }

        const rawDismissed = (parsed.dismissedNoteUids && typeof parsed.dismissedNoteUids === 'object') ? parsed.dismissedNoteUids : {};
        for (const [uid, flag] of Object.entries(rawDismissed)) {
          if (flag && doesQuestionBelongToModule(uid, activeMod)) {
            this.dismissedNoteUids[uid] = true;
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
   */
  autoHealNotesFromMistakes() {
    if (typeof localStorage === 'undefined') return;
    try {
      const activeMod = normalizeModuleId(this.activeModuleId || getActiveModuleId());
      const rawNotes = this.getRawReasoningNotes(activeMod);
      const existingUids = new Set(rawNotes.map(n => n && n.questionUid).filter(Boolean));
      const healedNotes = [];

      for (const [uid, stat] of Object.entries(this.stats || {})) {
        if (!stat || !stat.mistakes || stat.mistakes <= 0) continue;
        if (!doesQuestionBelongToModule(uid, activeMod)) continue;
        if (this.dismissedNoteUids && this.dismissedNoteUids[uid]) continue;
        if (existingUids.has(uid)) continue;

        const q = (this.questionsMap && this.questionsMap.get(uid)) || null;
        if (!q) continue;

        const isCroq = !!q.is_croq;
        const correctLetters = isCroq ? [] : (q.options || []).filter(o => o.is_correct).map(o => o.letter);
        const correctText = isCroq
          ? (q.croq_answer || '')
          : (q.options || []).filter(o => o.is_correct).map(o => `${o.letter}. ${o.text}`).join(' | ');

        const defaultChap = activeMod === 'psychiatrie'
          ? 'Psychiatrie Générale'
          : (activeMod === 'gynecologie_5' ? 'Gynécologie Générale' : 'Pédiatrie Générale');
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
        this._invalidateNoteCountCache(activeMod);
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
      const targetMod = normalizeModuleId(moduleId || this.activeModuleId || getActiveModuleId());
      const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(getReasoningKey(targetMod)) : null;
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        const hasBloated = parsed.some(n => n && (n.questionText || n.options || n.clinicalCase || n.officialExplanation));
        if (hasBloated) {
          console.log(`[Storage] Optimizing ${parsed.length} reasoning notes to lean format...`);
          const slimmed = parsed.map(n => slimNote(n));
          localStorage.setItem(getReasoningKey(targetMod), JSON.stringify(slimmed));
          this._invalidateNoteCountCache(targetMod);
        }
      }
    } catch (e) {
      console.warn("Failed to sanitize reasoning notes storage:", e);
    }
  }

  saveState() {
    this._cachedMetrics = null;
    try {
      if (typeof localStorage === 'undefined') return;
      const targetMod = normalizeModuleId(this.activeModuleId || getActiveModuleId());
      const data = {
        stats: this.stats,
        queue: this.queue,
        cursor: this.cursor,
        selectedChapterIds: this.selectedChapterIds,
        selectedChaptersUpdatedAt: this.selectedChaptersUpdatedAt || 0,
        totalMistakesCount: this.totalMistakesCount,
        snoozedQuestions: this.snoozedQuestions || {},
        flaggedQuestions: this.flaggedQuestions || {},
        personalNotes: this.personalNotes || {},
        personalNotesUpdatedAt: this.personalNotesUpdatedAt || {},
        dismissedNoteUids: this.dismissedNoteUids || {},
        activeDrillMode: this.activeDrillMode || 'all',
        lastUpdated: Date.now()
      };
      localStorage.setItem(getStorageKey(targetMod), JSON.stringify(data));
    } catch (err) {
      console.warn("Failed to save state:", err);
    }
  }

  _setNoteDismissalState(questionUid, isDismissed, moduleId = null) {
    if (!questionUid) return;
    const targetMod = normalizeModuleId(moduleId || resolveModuleIdForQuestionUid(questionUid, this.activeModuleId || getActiveModuleId()));
    const activeMod = normalizeModuleId(this.activeModuleId || getActiveModuleId());

    if (targetMod === activeMod) {
      if (!this.dismissedNoteUids || typeof this.dismissedNoteUids !== 'object') {
        this.dismissedNoteUids = {};
      }
      if (isDismissed) {
        if (!this.dismissedNoteUids[questionUid]) {
          this.dismissedNoteUids[questionUid] = true;
          this.saveState();
        }
      } else if (this.dismissedNoteUids[questionUid]) {
        delete this.dismissedNoteUids[questionUid];
        this.saveState();
      }
      return;
    }

    // Also keep dismissedNoteUids synced in localStorage when editing a non-active module's notes
    if (typeof localStorage === 'undefined') return;
    try {
      const storageKey = getStorageKey(targetMod);
      const raw = localStorage.getItem(storageKey);
      const parsed = raw ? JSON.parse(raw) : {};
      if (!parsed || typeof parsed !== 'object') return;
      if (!parsed.dismissedNoteUids || typeof parsed.dismissedNoteUids !== 'object') {
        parsed.dismissedNoteUids = {};
      }
      if (isDismissed) {
        parsed.dismissedNoteUids[questionUid] = true;
      } else {
        delete parsed.dismissedNoteUids[questionUid];
      }
      localStorage.setItem(storageKey, JSON.stringify(parsed));
    } catch {}
  }

  // ============================================================================
  // BOOKMARKING / FLAGGING & PERSONAL NOTES
  // ============================================================================
  toggleFlagQuestion(uid) {
    if (!uid) return false;
    if (!this.flaggedQuestions) this.flaggedQuestions = {};
    let isNowFlagged = false;
    if (this.flaggedQuestions[uid]) {
      delete this.flaggedQuestions[uid];
      isNowFlagged = false;
    } else {
      this.flaggedQuestions[uid] = Date.now();
      isNowFlagged = true;
    }
    this.saveState();
    return isNowFlagged;
  }

  isQuestionFlagged(uid) {
    return Boolean(uid && this.flaggedQuestions && this.flaggedQuestions[uid]);
  }

  getFlaggedCount() {
    if (!this.flaggedQuestions) return 0;
    return Object.keys(this.flaggedQuestions).length;
  }

  getPersonalNote(uid) {
    if (!uid || !this.personalNotes) return '';
    return typeof this.personalNotes[uid] === 'string' ? this.personalNotes[uid] : '';
  }

  setPersonalNote(uid, text) {
    if (!uid) return '';
    if (!this.personalNotes) this.personalNotes = {};
    if (!this.personalNotesUpdatedAt) this.personalNotesUpdatedAt = {};
    const clean = String(text || '').trim();
    const now = Date.now();
    if (clean) {
      this.personalNotes[uid] = clean;
    } else {
      delete this.personalNotes[uid];
    }
    this.personalNotesUpdatedAt[uid] = now;
    this.saveState();
    return clean;
  }

  /**
   * Compute available unmastered/unsnoozed question counts for every targeted drill mode
   */
  getDrillModeCounts(chapterIds = null) {
    const scopeChapters = Array.isArray(chapterIds) ? chapterIds : (this.selectedChapterIds || []);
    let pool = this.allQuestions || [];
    if (scopeChapters.length > 0) {
      const chSet = new Set(scopeChapters);
      pool = pool.filter(q => chSet.has(q.chapterId));
    }

    const todayStr = this.getTodayDateStr();
    const counts = {
      all: 0,
      mistakes: 0,
      flagged: 0,
      clinical: 0,
      croq: 0,
      unseen: 0
    };

    for (let i = 0; i < pool.length; i++) {
      const q = pool[i];
      if (!q || !q.uid) continue;
      const st = this.stats[q.uid] || { target: 3, current: 0, mistakes: 0, done: false };
      if (st.done || this.isQuestionSnoozed(q.uid, todayStr)) continue;

      counts.all++;
      if ((st.mistakes || 0) > 0) counts.mistakes++;
      if (this.isQuestionFlagged(q.uid)) counts.flagged++;
      if (q.clinical_case && String(q.clinical_case).trim().length > 0) counts.clinical++;
      if (q.is_croq) counts.croq++;
      if ((st.current || 0) === 0 && (st.mistakes || 0) === 0) counts.unseen++;
    }

    return counts;
  }

  /**
   * Initialize or reset a session with selected chapters, targeted drill mode, or custom UIDs.
   * @param {string[]|null} chapterIds Array of chapterIds ([] = all), or null to keep current selection
   * @param {object} options { preserveTimestamp?: boolean, mode?: string|null, customUids?: string[]|null, shuffle?: boolean }
   */
  initSession(chapterIds = null, options = {}) {
    const opts = (options && typeof options === 'object') ? options : {};

    if (Array.isArray(chapterIds)) {
      this.selectedChapterIds = [...chapterIds];
      if (!opts.preserveTimestamp) {
        this.selectedChaptersUpdatedAt = Date.now();
      }
    } else if (!Array.isArray(this.selectedChapterIds)) {
      this.selectedChapterIds = [];
    }

    // Ensure all questions across the entire bank have a stats entry if not already present
    for (let i = 0; i < this.allQuestions.length; i++) {
      const q = this.allQuestions[i];
      if (q && q.uid && !this.stats[q.uid]) {
        this.stats[q.uid] = {
          target: 3,
          current: 0,
          mistakes: 0,
          done: false
        };
      }
    }

    const todayStr = this.getTodayDateStr();
    this.cleanExpiredSnoozes(todayStr);

    let candidateUids = [];

    if (Array.isArray(opts.customUids)) {
      this.activeDrillMode = opts.mode || 'custom';
      const seen = new Set();
      for (const uid of opts.customUids) {
        if (!uid || seen.has(uid)) continue;
        if (!this.questionsMap || !this.questionsMap.has(uid)) continue;
        seen.add(uid);
        const st = this.getQuestionStats(uid);
        if (!st.done && !this.isQuestionSnoozed(uid, todayStr)) {
          candidateUids.push(uid);
        }
      }
      this.queue = opts.shuffle === false ? candidateUids : this.shuffleArray(candidateUids);
      this.cursor = 0;
      this.saveState();
      return { queueLength: this.queue.length, mode: this.activeDrillMode };
    }

    const effectiveMode = opts.mode || 'all';
    this.activeDrillMode = effectiveMode;

    let filtered = this.allQuestions;
    if (this.selectedChapterIds && this.selectedChapterIds.length > 0) {
      const set = new Set(this.selectedChapterIds);
      filtered = this.allQuestions.filter(q => set.has(q.chapterId));
    }

    candidateUids = filtered
      .filter(q => {
        if (!q || !q.uid) return false;
        const st = this.stats[q.uid] || { target: 3, current: 0, mistakes: 0, done: false };
        if (st.done || this.isQuestionSnoozed(q.uid, todayStr)) return false;

        if (effectiveMode === 'mistakes') return (st.mistakes || 0) > 0;
        if (effectiveMode === 'flagged') return this.isQuestionFlagged(q.uid);
        if (effectiveMode === 'clinical') return Boolean(q.clinical_case && String(q.clinical_case).trim().length > 0);
        if (effectiveMode === 'croq') return Boolean(q.is_croq);
        if (effectiveMode === 'unseen') return (st.current || 0) === 0 && (st.mistakes || 0) === 0;
        return true;
      })
      .map(q => q.uid);

    this.queue = opts.shuffle === false ? candidateUids : this.shuffleArray(candidateUids);
    this.cursor = 0;
    this.saveState();
    return { queueLength: this.queue.length, mode: this.activeDrillMode };
  }

  shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  /**
   * Remove all occurrences of uid from queue while preserving cursor alignment
   */
  _removeUidFromQueue(uid) {
    let idx;
    let removed = false;
    while ((idx = this.queue.indexOf(uid)) !== -1) {
      this.queue.splice(idx, 1);
      removed = true;
      if (idx < this.cursor && this.cursor > 0) {
        this.cursor--;
      }
    }
    if (this.cursor >= this.queue.length && this.queue.length > 0) {
      this.cursor = 0;
    } else if (this.queue.length === 0) {
      this.cursor = 0;
    }
    return removed;
  }

  getCurrentQuestion() {
    if (this.queue.length === 0) return null;

    const todayStr = this.getTodayDateStr();
    const maxIter = this.queue.length;
    let mutated = false;

    for (let iterations = 0; iterations < maxIter && this.queue.length > 0; iterations++) {
      if (this.cursor >= this.queue.length || this.cursor < 0) {
        this.cursor = 0;
      }
      const uid = this.queue[this.cursor];
      const isSnoozed = this.isQuestionSnoozed(uid, todayStr);
      const isDone = Boolean(this.stats[uid] && this.stats[uid].done);
      const question = (this.questionsMap ? this.questionsMap.get(uid) : this.allQuestions.find(q => q.uid === uid)) || null;

      if (isSnoozed || isDone || !question) {
        this.queue.splice(this.cursor, 1);
        mutated = true;
      } else {
        if (mutated) {
          this.saveState();
        }
        return question;
      }
    }

    if (mutated) {
      this.cursor = 0;
      this.saveState();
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

    this._removeUidFromQueue(uid);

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
   */
  handleSuccess(uid) {
    const st = this.getQuestionStats(uid);
    const now = Date.now();
    const DAY_MS = 24 * 60 * 60 * 1000;
    const INTERVAL_SCHEDULE = [1, 3, 7, 14, 30, 60];
    st.current += 1;
    st.lastReviewedAt = now;
    const intervalIdx = Math.min(INTERVAL_SCHEDULE.length - 1, Math.max(0, st.current - 1));
    st.intervalDays = INTERVAL_SCHEDULE[intervalIdx];
    st.nextReviewAt = now + st.intervalDays * DAY_MS;

    let permanentlyRemoved = false;
    let isPenultimate = false;
    let pushDistance = 0;

    // Safely locate and remove uid (never blindly splicing this.cursor)
    this._removeUidFromQueue(uid);

    if (st.current >= st.target) {
      st.done = true;
      permanentlyRemoved = true;
    } else {
      const remainingNeeded = st.target - st.current;
      let insertIndex;

      if (remainingNeeded === 1) {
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
        pushDistance = Math.floor(Math.random() * 51) + 50; // 50 à 100 questions
        insertIndex = Math.min(this.queue.length, this.cursor + pushDistance);
      }

      this.queue.splice(insertIndex, 0, uid);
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
   */
  handleFailure(uid) {
    const st = this.getQuestionStats(uid);
    const targetWasAtMax = st.target >= 10;
    const previousCurrent = st.current;
    let decremented = false;

    st.mistakes += 1;
    st.done = false;
    st.lastReviewedAt = Date.now();
    st.intervalDays = 0;
    st.nextReviewAt = st.lastReviewedAt;
    this.totalMistakesCount += 1;
    if (this.dismissedNoteUids && this.dismissedNoteUids[uid]) {
      delete this.dismissedNoteUids[uid];
    }

    if (targetWasAtMax) {
      if (st.current > 0) {
        st.current -= 1;
        decremented = true;
      }
    } else {
      st.target = Math.min(10, 3 + st.mistakes);
    }

    // Safely remove uid from wherever it sits in queue and re-insert in 5 to 7 cards
    this._removeUidFromQueue(uid);
    const pushDistance = Math.floor(Math.random() * 3) + 5; // 5 to 7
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
   * Retourne les UIDs dont l'échéance de révision temporelle (nextReviewAt) est arrivée.
   */
  getDueReviewUids(nowMs = Date.now()) {
    const due = [];
    const stats = this.stats || {};
    for (const [uid, st] of Object.entries(stats)) {
      if (!st || !st.nextReviewAt) continue;
      if (st.nextReviewAt <= nowMs && !this.isQuestionSnoozed(uid)) {
        due.push(uid);
      }
    }
    return due;
  }

  getDueForReviewCount(nowMs = Date.now()) {
    return this.getDueReviewUids(nowMs).length;
  }

  /**
   * Process full clinical case validation when 100% of questions are answered correctly
   */
  handleClinicalCaseSuccess(uids = []) {
    if (!Array.isArray(uids) || uids.length === 0) return { success: true, count: 0, activeCreditedCount: 0, alreadyMasteredCount: 0, newlyMasteredCount: 0 };
    const results = [];
    let newlyMasteredCount = 0;
    let alreadyMasteredCount = 0;
    let activeCreditedCount = 0;

    uids.forEach(uid => this._removeUidFromQueue(uid));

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
   */
  handleClinicalCaseFailure(allCaseUids = [], failedUids = []) {
    if (!Array.isArray(allCaseUids) || allCaseUids.length === 0) return { success: false, failedCount: 0 };

    failedUids.forEach(uid => {
      const st = this.getQuestionStats(uid);
      const targetWasAtMax = st.target >= 10;
      st.mistakes += 1;
      st.done = false;
      this.totalMistakesCount += 1;
      if (this.dismissedNoteUids && this.dismissedNoteUids[uid]) {
        delete this.dismissedNoteUids[uid];
      }

      if (targetWasAtMax) {
        if (st.current > 0) st.current -= 1;
      } else {
        st.target = Math.min(10, 3 + st.mistakes);
      }
    });

    allCaseUids.forEach(uid => this._removeUidFromQueue(uid));

    // Only re-insert non-mastered sub-questions contiguously in 5 to 7 cards
    const uidsToReinsert = allCaseUids.filter(uid => {
      const st = this.stats[uid];
      return !(st && st.done);
    });

    const pushDistance = Math.floor(Math.random() * 3) + 5; // 5 to 7
    const insertIndex = Math.min(this.queue.length, this.cursor + pushDistance);

    if (uidsToReinsert.length > 0) {
      this.queue.splice(insertIndex, 0, ...uidsToReinsert);
    }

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
   * Compute live dashboard metrics across the full active module bank
   */
  getDashboardMetrics() {
    if (this._cachedMetrics) {
      return this._cachedMetrics;
    }
    const totalPoolCount = this.allQuestions.length;
    let remainingDistinctQuestions = 0;
    let totalIterationsRequired = 0;
    let masteredCount = 0;
    let totalMistakes = 0;

    for (let i = 0; i < totalPoolCount; i++) {
      const q = this.allQuestions[i];
      const st = this.stats[q.uid] || { target: 3, current: 0, mistakes: 0, done: false };
      if (typeof st.mistakes === 'number' && st.mistakes > 0) {
        totalMistakes += st.mistakes;
      }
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
      totalMistakes,
      selectedChaptersCount: this.selectedChapterIds ? this.selectedChapterIds.length : 0,
      flaggedCount: this.getFlaggedCount(),
      activeDrillMode: this.activeDrillMode || 'all'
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
      localStorage.setItem(getReasoningKey(targetMod), JSON.stringify(updated.slice(0, 500)));
      this._invalidateNoteCountCache(targetMod);
      if (noteData?.questionUid) {
        this._setNoteDismissalState(noteData.questionUid, false, targetMod);
      }
    } catch (err) {
      console.warn("Failed to save reasoning note:", err);
    }
  }

  getRawReasoningNotes(moduleId = null) {
    try {
      const targetMod = normalizeModuleId(moduleId || getActiveModuleId());
      const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(getReasoningKey(targetMod)) : null;
      if (!raw) {
        if (this._moduleNoteCountCache) this._moduleNoteCountCache.set(targetMod, 0);
        return [];
      }
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      const filtered = parsed.filter(n => n && typeof n === 'object' && (!n.questionUid || doesQuestionBelongToModule(n.questionUid, targetMod)));
      if (this._moduleNoteCountCache) this._moduleNoteCountCache.set(targetMod, filtered.length);
      return filtered;
    } catch {
      return [];
    }
  }

  /**
   * Cached O(1) note count per module for fast Notebook nav pill rendering
   */
  getModuleNoteCount(moduleId = null) {
    const targetMod = normalizeModuleId(moduleId || getActiveModuleId());
    if (this._moduleNoteCountCache && this._moduleNoteCountCache.has(targetMod)) {
      return this._moduleNoteCountCache.get(targetMod);
    }
    return this.getRawReasoningNotes(targetMod).length;
  }

  getReasoningNotes(moduleId = null) {
    try {
      const targetMod = normalizeModuleId(moduleId || getActiveModuleId());
      const activeMod = normalizeModuleId(getActiveModuleId());
      if (targetMod === activeMod) {
        this.autoHealNotesFromMistakes();
      }
      const rawNotes = this.getRawReasoningNotes(targetMod);
      const qListOrMap = targetMod === activeMod
        ? (this.questionsMap || getQuestionsMap(this.allQuestions))
        : null;
      return rawNotes.map(n => hydrateNote(n, qListOrMap));
    } catch {
      return [];
    }
  }

  _computeScopedMistakesCount(statsObj = this.stats, moduleId = null) {
    if (!statsObj || typeof statsObj !== 'object') return 0;
    const targetMod = normalizeModuleId(moduleId || this.activeModuleId || getActiveModuleId());
    let sum = 0;
    for (const [uid, st] of Object.entries(statsObj)) {
      if (doesQuestionBelongToModule(uid, targetMod) && st && typeof st.mistakes === 'number' && st.mistakes > 0) {
        sum += st.mistakes;
      }
    }
    return sum;
  }

  getModuleMistakesCount(moduleId = null) {
    try {
      const targetMod = normalizeModuleId(moduleId || getActiveModuleId());
      const activeMod = normalizeModuleId(getActiveModuleId());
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
      return this._computeScopedMistakesCount(statsObj, targetMod);
    } catch {
      return 0;
    }
  }

  deleteReasoningNote(id, moduleId = null) {
    try {
      const targetMod = normalizeModuleId(moduleId || getActiveModuleId());
      const existing = this.getRawReasoningNotes(targetMod);
      const removedNotes = existing.filter(n => n.id === id);
      const notes = existing.filter(n => n.id !== id);
      localStorage.setItem(getReasoningKey(targetMod), JSON.stringify(notes));
      this._invalidateNoteCountCache(targetMod);
      for (const removed of removedNotes) {
        const uid = removed?.questionUid;
        if (uid && !notes.some(n => n.questionUid === uid)) {
          this._setNoteDismissalState(uid, true, targetMod);
        }
      }
    } catch {}
  }

  deleteReasoningNotesByQuestionUid(questionUid) {
    if (!questionUid) return;
    try {
      const targetMod = resolveModuleIdForQuestionUid(questionUid, getActiveModuleId());
      const notes = this.getRawReasoningNotes(targetMod).filter(n => n.questionUid !== questionUid);
      localStorage.setItem(getReasoningKey(targetMod), JSON.stringify(notes));
      this._invalidateNoteCountCache(targetMod);
      this._setNoteDismissalState(questionUid, true, targetMod);
    } catch {}
  }

  /**
   * Reset session progress for active module (clears stats, queue, snoozes, dismissed notes, drill mode)
   */
  resetSessionProgress() {
    this.stats = {};
    this.queue = [];
    this.cursor = 0;
    this.totalMistakesCount = 0;
    this.snoozedQuestions = {};
    this.dismissedNoteUids = {};
    this.activeDrillMode = 'all';
    this.initSession(this.selectedChapterIds, { preserveTimestamp: true });
  }

  /**
   * Daily QCM counter for current day (strictly aligned with local calendar date)
   */
  getTodayTracker(moduleId = null) {
    const targetMod = normalizeModuleId(moduleId || this.activeModuleId || getActiveModuleId());
    const todayStr = this.getTodayDateStr();
    try {
      const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(getTodayTrackerKey(targetMod)) : null;
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.dateStr === todayStr) {
          return parsed;
        }
      }
    } catch {}
    const fresh = { dateStr: todayStr, count: 0 };
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(getTodayTrackerKey(targetMod), JSON.stringify(fresh));
      }
    } catch {}
    return fresh;
  }

  incrementTodayCount(amount = 1) {
    const targetMod = normalizeModuleId(this.activeModuleId || getActiveModuleId());
    const tracker = this.getTodayTracker(targetMod);
    tracker.count = (tracker.count || 0) + (amount > 0 ? amount : 1);
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(getTodayTrackerKey(targetMod), JSON.stringify(tracker));
      }
    } catch {}
    return tracker.count;
  }

  /**
   * Switch active module dataset while preserving target module's saved queue, spacing, cursor & timestamps
   */
  switchModule(newQuestions, newChapters, newModuleId = null) {
    this.saveState();
    this.activeModuleId = normalizeModuleId(newModuleId || getActiveModuleId());
    this.allQuestions = newQuestions || [];
    this.chapters = newChapters || [];
    this.questionsMap = getQuestionsMap(this.allQuestions);
    this._cachedMetrics = null;

    this.loadState(this.activeModuleId);

    // Ensure every question in the new dataset has a stats slot without disturbing saved queue order
    for (let i = 0; i < this.allQuestions.length; i++) {
      const q = this.allQuestions[i];
      if (q && q.uid && !this.stats[q.uid]) {
        this.stats[q.uid] = { target: 3, current: 0, mistakes: 0, done: false };
      }
    }

    // Only build a fresh queue if the saved queue is empty (never clobber an active saved queue!)
    if (this.queue.length === 0 && this.allQuestions.length > 0) {
      this.initSession(this.selectedChapterIds, { preserveTimestamp: true });
    } else {
      this.saveState();
    }
  }

  /**
   * Return raw state object with lean notes representation
   */
  getStateObject() {
    const targetMod = normalizeModuleId(this.activeModuleId || getActiveModuleId());
    return {
      version: 2,
      exportedAt: new Date().toISOString(),
      stats: this.stats,
      queue: this.queue,
      cursor: this.cursor,
      selectedChapterIds: this.selectedChapterIds,
      selectedChaptersUpdatedAt: this.selectedChaptersUpdatedAt || 0,
      totalMistakesCount: this.totalMistakesCount,
      snoozedQuestions: this.snoozedQuestions || {},
      flaggedQuestions: this.flaggedQuestions || {},
      personalNotes: this.personalNotes || {},
      personalNotesUpdatedAt: this.personalNotesUpdatedAt || {},
      dismissedNoteUids: this.dismissedNoteUids || {},
      activeDrillMode: this.activeDrillMode || 'all',
      reasoningNotes: this.getRawReasoningNotes(targetMod).map(n => slimNote(n)),
      todayTracker: this.getTodayTracker(targetMod)
    };
  }

  exportState() {
    return JSON.stringify(this.getStateObject(), null, 2);
  }

  /**
   * Export full v3 multi-module backup (all modules' drill state, reasoning notes, study history,
   * first-pass records, lesson sessions, today tracker, plus global exam dates & UI settings).
   */
  exportFullBackup() {
    this.saveState();
    const modIds = typeof getBackupModuleIds === 'function'
      ? getBackupModuleIds()
      : ['pediatrie', 'psychiatrie', 'gynecologie_5'];

    const readJsonKey = (key, fallback) => {
      try {
        if (typeof localStorage === 'undefined') return fallback;
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch {
        return fallback;
      }
    };

    const modules = {};
    for (const modId of modIds) {
      const drillState = readJsonKey(resolveStorageKey('drill_state', modId), null);
      const reasoningNotes = readJsonKey(resolveStorageKey('reasoning_notes', modId), []);
      const studyHistory = readJsonKey(resolveStorageKey('study_history', modId), {});
      const firstPassRecords = readJsonKey(resolveStorageKey('first_pass_records', modId), {});
      const todayTracker = readJsonKey(resolveStorageKey('today_tracker', modId), null);
      const lessonSessions = readJsonKey(resolveStorageKey('lesson_sessions', modId), []);

      modules[modId] = {
        drillState,
        reasoningNotes: Array.isArray(reasoningNotes) ? reasoningNotes.map(n => slimNote(n)) : [],
        studyHistory: (studyHistory && typeof studyHistory === 'object') ? studyHistory : {},
        firstPassRecords: (firstPassRecords && typeof firstPassRecords === 'object') ? firstPassRecords : {},
        todayTracker,
        lessonSessions: Array.isArray(lessonSessions) ? lessonSessions : []
      };
    }

    let settings = {
      clinicalCaseMode: 'sequential',
      highlightTranslateEnabled: true,
      highlightTranslateLang: 'ar',
      quickGesturesEnabled: true,
      theme: 'dark',
      fontSize: 'md',
      customDailyGoal: null
    };
    if (typeof localStorage !== 'undefined') {
      try {
        const rawCustomGoal = Number(localStorage.getItem('pedia_custom_daily_goal') || 0);
        settings = {
          clinicalCaseMode: localStorage.getItem('pedia_clinical_case_mode') || 'sequential',
          highlightTranslateEnabled: localStorage.getItem('pedia_translate_enabled') !== 'false',
          highlightTranslateLang: localStorage.getItem('pedia_translate_lang') || 'ar',
          quickGesturesEnabled: localStorage.getItem('pedia_quick_gestures_enabled') !== 'false',
          theme: localStorage.getItem('pedia_theme') || 'dark',
          fontSize: localStorage.getItem('pedia_font_size') || 'md',
          customDailyGoal: (Number.isFinite(rawCustomGoal) && rawCustomGoal > 0) ? Math.round(rawCustomGoal) : null
        };
      } catch {}
    }

    return {
      version: 3,
      app: 'PediaDrill',
      exportedAt: new Date().toISOString(),
      activeModuleId: getActiveModuleId(),
      modules,
      global: {
        examDates: typeof getAllExamDates === 'function' ? getAllExamDates() : {},
        examDatesUpdatedAt: typeof getExamDatesUpdatedAt === 'function' ? getExamDatesUpdatedAt() : Date.now(),
        settings
      }
    };
  }

  /**
   * Import either a v3 full multi-module backup or a legacy v1/v2 single-module backup.
   * Returns { success, version, modulesRestored, notesRestored, error? }
   */
  importFullBackup(dataOrJson) {
    try {
      const parsed = typeof dataOrJson === 'string' ? JSON.parse(dataOrJson) : dataOrJson;
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        return { success: false, version: 0, modulesRestored: 0, notesRestored: 0, error: 'Objet JSON invalide.' };
      }

      // 1. Modern v3 multi-module backup
      if (parsed.version === 3 && parsed.modules && typeof parsed.modules === 'object') {
        let modulesRestored = 0;
        let notesRestored = 0;
        const activeMod = normalizeModuleId(getActiveModuleId());

        for (const [rawModId, modBundle] of Object.entries(parsed.modules)) {
          if (!modBundle || typeof modBundle !== 'object') continue;
          if (!/^[a-z0-9_]+$/i.test(rawModId)) continue;
          const modId = normalizeModuleId(rawModId);

          if (typeof localStorage !== 'undefined') {
            if (modBundle.drillState && typeof modBundle.drillState === 'object') {
              const existingRaw = localStorage.getItem(resolveStorageKey('drill_state', modId));
              const existingState = existingRaw ? JSON.parse(existingRaw) : {};
              const mergedStats = { ...(existingState.stats || {}) };
              for (const [uid, st] of Object.entries(modBundle.drillState.stats || {})) {
                if (!st || typeof st !== 'object' || !doesQuestionBelongToModule(uid, modId)) continue;
                const cur = mergedStats[uid];
                if (!cur) {
                  mergedStats[uid] = { ...st, target: Math.min(10, st.target || 3) };
                } else {
                  mergedStats[uid] = {
                    current: Math.max(cur.current || 0, st.current || 0),
                    target: Math.min(10, Math.max(cur.target || 3, st.target || 3)),
                    mistakes: Math.max(cur.mistakes || 0, st.mistakes || 0),
                    done: !!(cur.done || st.done)
                  };
                }
              }

              const nextDrillState = {
                ...existingState,
                ...modBundle.drillState,
                stats: mergedStats,
                queue: Array.isArray(modBundle.drillState.queue)
                  ? modBundle.drillState.queue.filter(uid => doesQuestionBelongToModule(uid, modId))
                  : (existingState.queue || []),
                flaggedQuestions: {
                  ...(existingState.flaggedQuestions || {}),
                  ...(modBundle.drillState.flaggedQuestions || {})
                },
                personalNotes: {
                  ...(existingState.personalNotes || {}),
                  ...(modBundle.drillState.personalNotes || {})
                },
                personalNotesUpdatedAt: {
                  ...(existingState.personalNotesUpdatedAt || {}),
                  ...(modBundle.drillState.personalNotesUpdatedAt || {})
                },
                dismissedNoteUids: {
                  ...(existingState.dismissedNoteUids || {}),
                  ...(modBundle.drillState.dismissedNoteUids || {})
                }
              };
              localStorage.setItem(resolveStorageKey('drill_state', modId), JSON.stringify(nextDrillState));
            }

            if (Array.isArray(modBundle.reasoningNotes)) {
              const existingNotes = this.getRawReasoningNotes(modId);
              const notesMap = new Map();
              for (const n of [...existingNotes, ...modBundle.reasoningNotes]) {
                if (!n || typeof n !== 'object') continue;
                const slim = slimNote(n);
                if (slim.questionUid && !doesQuestionBelongToModule(slim.questionUid, modId)) continue;
                const key = slim.id || `${slim.questionUid}_${slim.timestamp}`;
                notesMap.set(key, slim);
              }
              const mergedNotes = Array.from(notesMap.values())
                .sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0))
                .slice(0, 500);
              localStorage.setItem(resolveStorageKey('reasoning_notes', modId), JSON.stringify(mergedNotes));
              notesRestored += modBundle.reasoningNotes.length;
              this._invalidateNoteCountCache(modId);
            }

            if (modBundle.studyHistory && typeof modBundle.studyHistory === 'object') {
              const histKey = resolveStorageKey('study_history', modId);
              const curHist = (() => { try { return JSON.parse(localStorage.getItem(histKey) || '{}'); } catch { return {}; } })();
              const combinedHist = { ...curHist, ...modBundle.studyHistory };
              localStorage.setItem(histKey, JSON.stringify(combinedHist));
            }

            if (modBundle.firstPassRecords && typeof modBundle.firstPassRecords === 'object') {
              const fpKey = resolveStorageKey('first_pass_records', modId);
              const curFp = (() => { try { return JSON.parse(localStorage.getItem(fpKey) || '{}'); } catch { return {}; } })();
              const combinedFp = { ...curFp, ...modBundle.firstPassRecords };
              localStorage.setItem(fpKey, JSON.stringify(combinedFp));
            }

            if (modBundle.todayTracker && typeof modBundle.todayTracker === 'object') {
              const todayKey = resolveStorageKey('today_tracker', modId);
              const curToday = this.getTodayTracker(modId);
              if (modBundle.todayTracker.dateStr === curToday.dateStr) {
                curToday.count = Math.max(curToday.count || 0, Number(modBundle.todayTracker.count) || 0);
                localStorage.setItem(todayKey, JSON.stringify(curToday));
              }
            }

            if (Array.isArray(modBundle.lessonSessions)) {
              const sessKey = resolveStorageKey('lesson_sessions', modId);
              const curSess = (() => { try { return JSON.parse(localStorage.getItem(sessKey) || '[]'); } catch { return []; } })();
              const sessMap = new Map();
              for (const s of [...(Array.isArray(curSess) ? curSess : []), ...modBundle.lessonSessions]) {
                if (s && s.id) sessMap.set(s.id, s);
              }
              const mergedSess = Array.from(sessMap.values()).sort((a, b) => (b.endTime || 0) - (a.endTime || 0));
              localStorage.setItem(sessKey, JSON.stringify(mergedSess));
            }
          }

          modulesRestored++;
        }

        // Restore global exam dates & UI settings
        if (parsed.global && typeof parsed.global === 'object') {
          if (parsed.global.examDates && typeof parsed.global.examDates === 'object' && typeof setAllExamDates === 'function') {
            setAllExamDates(parsed.global.examDates, parsed.global.examDatesUpdatedAt || Date.now(), false);
          }
          if (parsed.global.settings && typeof parsed.global.settings === 'object' && typeof localStorage !== 'undefined') {
            const s = parsed.global.settings;
            if (s.clinicalCaseMode === 'scroll' || s.clinicalCaseMode === 'sequential') {
              localStorage.setItem('pedia_clinical_case_mode', s.clinicalCaseMode);
            }
            if (typeof s.highlightTranslateEnabled === 'boolean') {
              localStorage.setItem('pedia_translate_enabled', s.highlightTranslateEnabled ? 'true' : 'false');
            }
            if (typeof s.highlightTranslateLang === 'string' && s.highlightTranslateLang) {
              localStorage.setItem('pedia_translate_lang', s.highlightTranslateLang);
            }
            if (typeof s.quickGesturesEnabled === 'boolean') {
              localStorage.setItem('pedia_quick_gestures_enabled', s.quickGesturesEnabled ? 'true' : 'false');
            }
            if (s.theme === 'light' || s.theme === 'dark') {
              localStorage.setItem('pedia_theme', s.theme);
            }
            if (s.fontSize === 'sm' || s.fontSize === 'md' || s.fontSize === 'lg') {
              localStorage.setItem('pedia_font_size', s.fontSize);
            }
            if (typeof s.customDailyGoal === 'number' && s.customDailyGoal > 0) {
              localStorage.setItem('pedia_custom_daily_goal', String(Math.round(s.customDailyGoal)));
            }
          }
        }

        this.loadState(activeMod);
        return { success: true, version: 3, modulesRestored, notesRestored };
      }

      // 2. Legacy v1/v2 single-module backup compatibility
      const hasLegacyShape = Boolean(
        (parsed.stats && typeof parsed.stats === 'object') ||
        Array.isArray(parsed.queue) ||
        Array.isArray(parsed.reasoningNotes)
      );
      if (!hasLegacyShape) {
        return { success: false, version: 0, modulesRestored: 0, notesRestored: 0, error: 'Format de sauvegarde non reconnu.' };
      }

      const ok = this.applyMergedState(parsed);
      return {
        success: ok,
        version: Number(parsed.version) || 2,
        modulesRestored: ok ? 1 : 0,
        notesRestored: Array.isArray(parsed.reasoningNotes) ? parsed.reasoningNotes.length : 0
      };
    } catch (err) {
      console.error('importFullBackup failed:', err);
      return { success: false, version: 0, modulesRestored: 0, notesRestored: 0, error: err.message || 'Fichier JSON invalide.' };
    }
  }

  /**
   * Apply merged state object safely, ensuring notes, stats, flags and personal notes are scoped to the active module
   */
  applyMergedState(merged) {
    if (!merged || typeof merged !== 'object') return false;
    try {
      const activeMod = normalizeModuleId(this.activeModuleId || getActiveModuleId());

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
        this.cursor = Math.min(Math.max(0, merged.cursor), Math.max(0, this.queue.length - 1));
      }
      if (Array.isArray(merged.selectedChapterIds)) {
        const prevChapters = (this.selectedChapterIds || []).slice().sort().join(',');
        const newChapters = (merged.selectedChapterIds || []).slice().sort().join(',');
        this.selectedChapterIds = merged.selectedChapterIds;
        if (typeof merged.selectedChaptersUpdatedAt === 'number') {
          this.selectedChaptersUpdatedAt = merged.selectedChaptersUpdatedAt;
        }
        if (prevChapters !== newChapters) {
          this.initSession(this.selectedChapterIds, { preserveTimestamp: true });
        }
      }
      this.totalMistakesCount = this._computeScopedMistakesCount(this.stats, activeMod);
      if (typeof merged.activeDrillMode === 'string') this.activeDrillMode = merged.activeDrillMode;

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

      if (merged.flaggedQuestions && typeof merged.flaggedQuestions === 'object') {
        const scopedFlags = {};
        for (const [uid, ts] of Object.entries(merged.flaggedQuestions)) {
          if (ts && doesQuestionBelongToModule(uid, activeMod)) {
            scopedFlags[uid] = Number(ts) || Date.now();
          }
        }
        this.flaggedQuestions = scopedFlags;
      }

      if (merged.personalNotes && typeof merged.personalNotes === 'object') {
        const scopedNotes = {};
        for (const [uid, txt] of Object.entries(merged.personalNotes)) {
          if (typeof txt === 'string' && txt.trim() && doesQuestionBelongToModule(uid, activeMod)) {
            scopedNotes[uid] = txt;
          }
        }
        this.personalNotes = scopedNotes;
      }

      if (merged.personalNotesUpdatedAt && typeof merged.personalNotesUpdatedAt === 'object') {
        const scopedTs = {};
        for (const [uid, ts] of Object.entries(merged.personalNotesUpdatedAt)) {
          if (doesQuestionBelongToModule(uid, activeMod) && Number.isFinite(Number(ts))) {
            scopedTs[uid] = Number(ts);
          }
        }
        this.personalNotesUpdatedAt = scopedTs;
      }

      if (merged.dismissedNoteUids && typeof merged.dismissedNoteUids === 'object') {
        const scopedDismissed = {};
        for (const [uid, flag] of Object.entries(merged.dismissedNoteUids)) {
          if (flag && doesQuestionBelongToModule(uid, activeMod)) {
            scopedDismissed[uid] = true;
          }
        }
        this.dismissedNoteUids = scopedDismissed;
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
        this._invalidateNoteCountCache(activeMod);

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
            this._invalidateNoteCountCache(otherMod);
          } catch {}
        }
      }
      if (merged.todayTracker && typeof merged.todayTracker === 'object') {
        const currentTracker = this.getTodayTracker(activeMod);
        if (merged.todayTracker.dateStr === currentTracker.dateStr) {
          currentTracker.count = Math.max(currentTracker.count, merged.todayTracker.count || 0);
          localStorage.setItem(getTodayTrackerKey(activeMod), JSON.stringify(currentTracker));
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
   * Import state from JSON string (supports v1/v2 and v3 backups)
   */
  importState(jsonString) {
    const res = this.importFullBackup(jsonString);
    return Boolean(res && res.success);
  }
}


// --- src/services/notebookExport.js ---
// ============================================================================
// Service d'Extraction JSON Personnalisée du Carnet de Raisonnement IA
// ============================================================================

const NOTEBOOK_EXPORT_SCHEMA = 'pediadrill.notebook.export.v1';
const NOTEBOOK_EXPORT_TYPES = ['qcm', 'croq', 'clinical_case'];
const NOTEBOOK_EXPORT_STATUSES = ['unmastered', 'mastered', 'no-ai', 'flagged'];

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

function collectModuleNotebookSnapshot(moduleId, deps = {}) {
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

function getAvailableExportCatalog(deps = {}) {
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

function buildNotebookExportPayload(selection = {}, deps = {}) {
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

function downloadNotebookJsonFile(payload, customFilename = null) {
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


// --- src/services/studyTracker.js ---
// Study Progress & Analytics Tracking Service for PédiaDrill
// Manages daily study history, intelligent sessions, precise question timers, streaks, first-pass discovery tracking, and analytics.

function getStudyHistoryKey(moduleId = null) {
  return typeof resolveStorageKey === 'function' ? resolveStorageKey('study_history', moduleId) : 'pedia_study_history_v1';
}

function getFirstPassKey(moduleId = null) {
  return typeof resolveStorageKey === 'function' ? resolveStorageKey('first_pass_records', moduleId) : 'pedia_first_pass_records_v2';
}

function readCustomDailyGoalOverride() {
  try {
    if (typeof localStorage === 'undefined') return null;
    const raw = Number(localStorage.getItem('pedia_custom_daily_goal') || 0);
    return (Number.isFinite(raw) && raw > 0) ? Math.round(raw) : null;
  } catch {
    return null;
  }
}

function formatCalendarDateStr(year, monthIndex, day) {
  const d = new Date(year, monthIndex, day);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${dd}`;
}

function parseCalendarDateStr(dateStr) {
  const parts = String(dateStr || '').split('-').map(Number);
  if (parts.length !== 3 || parts.some(n => !Number.isFinite(n))) return null;
  return { year: parts[0], month: parts[1], day: parts[2] };
}

function dateStrToUtcDayNumber(dateStr) {
  const p = parseCalendarDateStr(dateStr);
  if (!p) return null;
  return Math.floor(Date.UTC(p.year, p.month - 1, p.day) / 86400000);
}

function addCalendarDaysToStr(dateStr, deltaDays) {
  const p = parseCalendarDateStr(dateStr);
  if (!p) return dateStr;
  return formatCalendarDateStr(p.year, p.month - 1, p.day + deltaDays);
}

function createEmptyDayRecord(dateStr) {
  return {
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
    chaptersStats: {},
    lastActivityTimestamp: 0
  };
}

function mergeHistoryObjects(targetHistory, remoteHistory) {
  if (!remoteHistory || typeof remoteHistory !== 'object') return false;
  const target = (targetHistory && typeof targetHistory === 'object') ? targetHistory : {};

  for (const [dateStr, rDay] of Object.entries(remoteHistory)) {
    if (!rDay || typeof rDay !== 'object') continue;
    const lDay = target[dateStr];

    if (!lDay) {
      const copy = { ...createEmptyDayRecord(dateStr), ...rDay, dateStr };
      const cor = Math.max(0, Number(copy.correctAnswers) || 0);
      const wr = Math.max(0, Number(copy.wrongAnswers) || 0);
      copy.correctAnswers = cor;
      copy.wrongAnswers = wr;
      copy.totalQuestions = cor + wr;
      target[dateStr] = copy;
    } else {
      const maxCorrect = Math.max(lDay.correctAnswers || 0, rDay.correctAnswers || 0);
      const maxWrong = Math.max(lDay.wrongAnswers || 0, rDay.wrongAnswers || 0);
      const totalQuestions = maxCorrect + maxWrong;

      const lTimeCor = (typeof lDay.totalTimeCorrect === 'number' && lDay.totalTimeCorrect > 0)
        ? lDay.totalTimeCorrect
        : Math.round((lDay.avgTimeCorrect || 0) * (lDay.correctAnswers || 0));
      const rTimeCor = (typeof rDay.totalTimeCorrect === 'number' && rDay.totalTimeCorrect > 0)
        ? rDay.totalTimeCorrect
        : Math.round((rDay.avgTimeCorrect || 0) * (rDay.correctAnswers || 0));
      const maxTimeCorrect = Math.max(lTimeCor, rTimeCor);

      const lTimeWr = (typeof lDay.totalTimeWrong === 'number' && lDay.totalTimeWrong > 0)
        ? lDay.totalTimeWrong
        : Math.round((lDay.avgTimeWrong || 0) * (lDay.wrongAnswers || 0));
      const rTimeWr = (typeof rDay.totalTimeWrong === 'number' && rDay.totalTimeWrong > 0)
        ? rDay.totalTimeWrong
        : Math.round((rDay.avgTimeWrong || 0) * (rDay.wrongAnswers || 0));
      const maxTimeWrong = Math.max(lTimeWr, rTimeWr);

      const maxTime = Math.max(
        lDay.totalTimeSeconds || 0,
        rDay.totalTimeSeconds || 0,
        maxTimeCorrect + maxTimeWrong
      );
      const maxSessions = Math.max(lDay.sessionsCount || 0, rDay.sessionsCount || 0);

      lDay.correctAnswers = maxCorrect;
      lDay.wrongAnswers = maxWrong;
      lDay.totalQuestions = totalQuestions;
      lDay.totalTimeCorrect = maxTimeCorrect;
      lDay.totalTimeWrong = maxTimeWrong;
      lDay.totalTimeSeconds = maxTime;
      lDay.sessionsCount = maxSessions;
      lDay.avgTimePerQuestion = totalQuestions > 0 ? Math.round((maxTime / totalQuestions) * 10) / 10 : 0;
      lDay.avgTimeCorrect = maxCorrect > 0 ? Math.round((maxTimeCorrect / maxCorrect) * 10) / 10 : 0;
      lDay.avgTimeWrong = maxWrong > 0 ? Math.round((maxTimeWrong / maxWrong) * 10) / 10 : 0;
      lDay.lastActivityTimestamp = Math.max(lDay.lastActivityTimestamp || 0, rDay.lastActivityTimestamp || 0);

      lDay.firstPassCorrect = Math.max(lDay.firstPassCorrect || 0, rDay.firstPassCorrect || 0);
      lDay.firstPassWrong = Math.max(lDay.firstPassWrong || 0, rDay.firstPassWrong || 0);
      lDay.firstPassQuestions = Math.max(
        lDay.firstPassQuestions || 0,
        rDay.firstPassQuestions || 0,
        lDay.firstPassCorrect + lDay.firstPassWrong
      );

      if ((typeof lDay.dailyGoal !== 'number' || lDay.dailyGoal <= 0) && typeof rDay.dailyGoal === 'number' && rDay.dailyGoal > 0) {
        lDay.dailyGoal = rDay.dailyGoal;
      }

      if (rDay.chaptersStats && typeof rDay.chaptersStats === 'object') {
        if (!lDay.chaptersStats) lDay.chaptersStats = {};
        for (const [chId, rCh] of Object.entries(rDay.chaptersStats)) {
          if (!rCh || typeof rCh !== 'object') continue;
          const lCh = lDay.chaptersStats[chId] || { correct: 0, wrong: 0, timeSeconds: 0 };
          lCh.correct = Math.max(lCh.correct || 0, rCh.correct || 0);
          lCh.wrong = Math.max(lCh.wrong || 0, rCh.wrong || 0);
          lCh.timeSeconds = Math.max(lCh.timeSeconds || 0, rCh.timeSeconds || 0);
          lDay.chaptersStats[chId] = lCh;
        }
      }
    }
  }
  return true;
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

  /**
   * Resolve effective daily goal, honoring customDailyGoal override when configured
   */
  resolveEffectiveDailyGoal() {
    const customOverride = readCustomDailyGoalOverride();
    if (customOverride && customOverride > 0) {
      return customOverride;
    }
    if (typeof this.dailyGoalProvider === 'function') {
      try {
        const goal = Number(this.dailyGoalProvider());
        if (Number.isFinite(goal) && goal > 0) {
          return Math.round(goal);
        }
      } catch (e) {
        console.warn("Failed to resolve daily goal:", e);
      }
    }
    return null;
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

  loadHistory(moduleId = null) {
    try {
      if (typeof localStorage === 'undefined') return {};
      const raw = localStorage.getItem(getStudyHistoryKey(moduleId));
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return (parsed && typeof parsed === 'object') ? parsed : {};
    } catch (e) {
      console.warn("Failed to load study history:", e);
      return {};
    }
  }

  saveHistory(moduleId = null, historyObj = null) {
    try {
      if (typeof localStorage === 'undefined') return;
      const payload = historyObj || this.history;
      localStorage.setItem(getStudyHistoryKey(moduleId), JSON.stringify(payload));
    } catch (e) {
      console.warn("Failed to save study history:", e);
    }
  }

  loadFirstPassRecords(moduleId = null) {
    try {
      if (typeof localStorage === 'undefined') return {};
      const key = getFirstPassKey(moduleId);
      // Purge legacy biased v1 store if migrating to v2
      if (!moduleId && localStorage.getItem('pedia_first_pass_records_v1') && !localStorage.getItem(key)) {
        localStorage.removeItem('pedia_first_pass_records_v1');
      }
      const raw = localStorage.getItem(key);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return (parsed && typeof parsed === 'object') ? parsed : {};
    } catch (e) {
      console.warn("Failed to load first-pass records:", e);
      return {};
    }
  }

  saveFirstPassRecords(moduleId = null, recordsObj = null) {
    try {
      if (typeof localStorage === 'undefined') return;
      const payload = recordsObj || this.firstPassRecords;
      localStorage.setItem(getFirstPassKey(moduleId), JSON.stringify(payload));
    } catch (e) {
      console.warn("Failed to save first-pass records:", e);
    }
  }

  /**
   * Seed first-pass records from pre-existing queueEngine.stats and reasoning notes
   */
  seedFirstPassFromExistingStats(queueStats, rawReasoningNotes = []) {
    if (!queueStats || typeof queueStats !== 'object') return;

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

      if (!hasAttempts) continue;

      if (hasMistakes) {
        this.firstPassRecords[uid] = false;
        modified = true;
      } else if (st.current > 0 && st.mistakes === 0) {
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
    return formatCalendarDateStr(now.getFullYear(), now.getMonth(), now.getDate());
  }

  /**
   * Read-only day record lookup: NEVER mutates this.history for missing dates
   */
  getDayRecord(dateStr = this.getTodayDateStr()) {
    if (this.history && this.history[dateStr]) {
      return this.history[dateStr];
    }
    return createEmptyDayRecord(dateStr);
  }

  /**
   * Get or initialize daily study record (write path)
   */
  getOrCreateDayRecord(dateStr = this.getTodayDateStr()) {
    if (!this.history[dateStr]) {
      this.history[dateStr] = {
        ...createEmptyDayRecord(dateStr),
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
   * Optional explicitDurationSeconds allows clinical cases to distribute elapsed time evenly
   */
  recordAnswer(isCorrect, chapterId = 'general', questionUid = null, explicitDurationSeconds = null) {
    const now = Date.now();
    let durationSeconds;

    if (typeof explicitDurationSeconds === 'number' && Number.isFinite(explicitDurationSeconds) && explicitDurationSeconds > 0) {
      durationSeconds = Math.min(MAX_QUESTION_TIME_CAP_SEC, Math.max(1, Math.round(explicitDurationSeconds)));
    } else {
      let durationMs = this.accumulatedQuestionTimeMs;
      if (this.currentQuestionStartTime && !this.isTimerPaused) {
        const elapsed = now - this.currentQuestionStartTime;
        // Enforce INACTIVITY_THRESHOLD_MS cap on single unbroken segment
        durationMs += Math.min(elapsed, INACTIVITY_THRESHOLD_MS);
      }
      durationSeconds = Math.round(durationMs / 1000);
      if (durationSeconds < 1) durationSeconds = 1;
      if (durationSeconds > MAX_QUESTION_TIME_CAP_SEC) {
        durationSeconds = MAX_QUESTION_TIME_CAP_SEC;
      }
    }

    const todayStr = this.getTodayDateStr();
    const day = this.getOrCreateDayRecord(todayStr);

    // Freeze initial daily goal on the first QCM answered today (honoring customDailyGoal override)
    if (typeof day.dailyGoal !== 'number' || day.dailyGoal <= 0) {
      const effectiveGoal = this.resolveEffectiveDailyGoal();
      if (effectiveGoal && effectiveGoal > 0) {
        day.dailyGoal = effectiveGoal;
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

    day.avgTimePerQuestion = day.totalQuestions > 0
      ? Math.round((day.totalTimeSeconds / day.totalQuestions) * 10) / 10
      : 0;

    day.avgTimeCorrect = day.correctAnswers > 0
      ? Math.round((day.totalTimeCorrect / day.correctAnswers) * 10) / 10
      : 0;

    day.avgTimeWrong = day.wrongAnswers > 0
      ? Math.round((day.totalTimeWrong / day.wrongAnswers) * 10) / 10
      : 0;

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
    return { total, correct, wrong, pct };
  }

  /**
   * First pass analytics for a specific subset of days
   */
  getFirstPassInDays(days = []) {
    let total = 0;
    let correct = 0;
    let wrong = 0;
    for (const d of days) {
      if (!d) continue;
      total += (d.firstPassQuestions || 0);
      correct += (d.firstPassCorrect || 0);
      wrong += (d.firstPassWrong || 0);
    }
    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
    return { total, correct, wrong, pct };
  }

  /**
   * Calculate consecutive days study streak using DST-safe calendar arithmetic
   */
  getStreakMetrics() {
    const dates = Object.keys(this.history)
      .filter(d => this.history[d] && (this.history[d].totalQuestions || 0) > 0 && dateStrToUtcDayNumber(d) !== null)
      .sort();

    if (dates.length === 0) {
      return { currentStreak: 0, maxStreak: 0, isStudiedToday: false };
    }

    const todayStr = this.getTodayDateStr();
    const isStudiedToday = Boolean(this.history[todayStr] && (this.history[todayStr].totalQuestions || 0) > 0);

    // DST-safe integer UTC day numbers for max streak calculation
    const dayNumbers = dates.map(d => dateStrToUtcDayNumber(d)).sort((a, b) => a - b);

    let maxStreak = 0;
    let tempStreak = 0;
    for (let i = 0; i < dayNumbers.length; i++) {
      if (i === 0) {
        tempStreak = 1;
      } else {
        const diffDays = dayNumbers[i] - dayNumbers[i - 1];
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

    // DST-safe backward calendar date walk for current streak
    const activeDateSet = new Set(dates);
    const yesterdayStr = addCalendarDaysToStr(todayStr, -1);
    let checkDateStr = isStudiedToday ? todayStr : yesterdayStr;
    let currentStreak = 0;

    while (activeDateSet.has(checkDateStr)) {
      currentStreak += 1;
      checkDateStr = addCalendarDaysToStr(checkDateStr, -1);
    }

    return {
      currentStreak,
      maxStreak: Math.max(maxStreak, currentStreak),
      isStudiedToday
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

    const chapterTotals = {};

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

    const accuracyPct = totalQuestions > 0 ? Math.min(100, Math.round((totalCorrect / totalQuestions) * 100)) : 0;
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
    analytics.firstPass = this.getFirstPassAnalytics();
    return analytics;
  }

  /**
   * Get days filtered by range: 'today' | '7' | '30' | 'all' (read-only, never mutates history)
   */
  getDaysByRange(range = '30') {
    if (range === 'today') {
      return [this.getDayRecord(this.getTodayDateStr())];
    }

    const allDays = Object.values(this.history)
      .filter(d => d && d.dateStr)
      .sort((a, b) => a.dateStr.localeCompare(b.dateStr));
    if (range === 'all') {
      return allDays.length > 0 ? allDays : [this.getDayRecord(this.getTodayDateStr())];
    }

    const numDays = parseInt(range, 10) || 30;
    const now = new Date();
    const result = [];

    for (let i = numDays - 1; i >= 0; i--) {
      const dateStr = formatCalendarDateStr(now.getFullYear(), now.getMonth(), now.getDate() - i);
      result.push(this.getDayRecord(dateStr));
    }

    return result;
  }

  /**
   * Get days filtered by custom date range: [startDateStr, endDateStr] using DST-safe calendar dates
   */
  getDaysByCustomRange(startDateStr, endDateStr) {
    if (!startDateStr || !endDateStr) return this.getDaysByRange('7');
    let start = startDateStr;
    let end = endDateStr;
    if (start > end) {
      [start, end] = [end, start];
    }

    const pStart = parseCalendarDateStr(start);
    const startUtcDay = dateStrToUtcDayNumber(start);
    const endUtcDay = dateStrToUtcDayNumber(end);
    if (!pStart || startUtcDay === null || endUtcDay === null) {
      return this.getDaysByRange('7');
    }

    const diffDays = Math.min(365, Math.max(0, endUtcDay - startUtcDay));
    const result = [];

    for (let i = 0; i <= diffDays; i++) {
      const dateStr = formatCalendarDateStr(pStart.year, pStart.month - 1, pStart.day + i);
      result.push(this.getDayRecord(dateStr));
    }

    return result;
  }

  /**
   * Merge external study history object into active module
   */
  mergeHistory(remoteHistory) {
    if (!mergeHistoryObjects(this.history, remoteHistory)) return false;
    this.saveHistory();
    return true;
  }

  /**
   * Merge external study history safely into a specific module without cross-module pollution
   */
  mergeHistoryForModule(moduleId, remoteHistory) {
    if (!remoteHistory || typeof remoteHistory !== 'object') return false;
    const activeMod = typeof getActiveModuleId === 'function' ? getActiveModuleId() : 'pediatrie';
    if (!moduleId || moduleId === activeMod) {
      return this.mergeHistory(remoteHistory);
    }
    const modHistory = this.loadHistory(moduleId);
    mergeHistoryObjects(modHistory, remoteHistory);
    this.saveHistory(moduleId, modHistory);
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

  mergeFirstPassRecordsForModule(moduleId, remoteRecords) {
    if (!remoteRecords || typeof remoteRecords !== 'object') return false;
    const activeMod = typeof getActiveModuleId === 'function' ? getActiveModuleId() : 'pediatrie';
    if (!moduleId || moduleId === activeMod) {
      return this.mergeFirstPassRecords(remoteRecords);
    }
    const modRecords = this.loadFirstPassRecords(moduleId);
    let modified = false;
    for (const [uid, remoteVal] of Object.entries(remoteRecords)) {
      if (typeof modRecords[uid] === 'undefined') {
        modRecords[uid] = !!remoteVal;
        modified = true;
      } else if (remoteVal === true && modRecords[uid] === false) {
        modRecords[uid] = true;
        modified = true;
      }
    }
    if (modified) {
      this.saveFirstPassRecords(moduleId, modRecords);
    }
    return modified;
  }
}

const studyTracker = new StudyTracker();


// --- src/services/lessonTracker.js ---
// Lesson Timer & Study Time Tracking Service for PédiaDrill
// Tracks focused study time per lesson/chapter with persistent global stopwatch, background tracking, deletion tombstones, and multi-module analytics.

const GLOBAL_LESSON_TIMER_KEY = 'pedia_lesson_tracker_state_v1';
const GLOBAL_LESSON_CLEARED_KEY = 'pedia_lesson_timer_cleared_at';
const GLOBAL_DELETED_LESSON_SESSIONS_KEY = 'pedia_deleted_lesson_session_ids_v1';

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
  return match ? normalizeModuleId(match[1]) : 'pediatrie';
}

function identifySessionModule(sess, fallbackMod = 'pediatrie') {
  if (sess && sess.moduleId) {
    return normalizeModuleId(sess.moduleId);
  }
  const chId = sess && sess.chapterId;
  const name = sess && sess.lessonName ? sess.lessonName.trim().toLowerCase() : '';

  // 0. Check dynamic MODULE_DATASETS registry if present (scales to unlimited future modules)
  if (typeof window !== 'undefined' && window.MODULE_DATASETS && typeof window.MODULE_DATASETS === 'object') {
    for (const [modId, dataset] of Object.entries(window.MODULE_DATASETS)) {
      const chapters = dataset && Array.isArray(dataset.chapters) ? dataset.chapters : null;
      if (!chapters) continue;
      if (chId && chapters.some(c => c.id === chId && c.id !== 'autres')) {
        return normalizeModuleId(modId);
      }
      if (name && chapters.some(c => c.title && c.title.trim().toLowerCase() === name && c.id !== 'autres')) {
        return normalizeModuleId(modId);
      }
    }
  }

  // 1. Check psychiatrie chapters
  if (typeof window !== 'undefined' && Array.isArray(window.PSY_CHAPTERS)) {
    if (chId && window.PSY_CHAPTERS.some(c => c.id === chId && c.id !== 'autres')) {
      return 'psychiatrie';
    }
    if (name && window.PSY_CHAPTERS.some(c => c.title && c.title.trim().toLowerCase() === name && c.id !== 'autres')) {
      return 'psychiatrie';
    }
  }

  // 2. Check gynecologie chapters
  if (typeof window !== 'undefined' && Array.isArray(window.GYNECO_CHAPTERS)) {
    if (chId && window.GYNECO_CHAPTERS.some(c => c.id === chId && c.id !== 'autres')) {
      return 'gynecologie_5';
    }
    if (name && window.GYNECO_CHAPTERS.some(c => c.title && c.title.trim().toLowerCase() === name && c.id !== 'autres')) {
      return 'gynecologie_5';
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

  return normalizeModuleId(fallbackMod || 'pediatrie');
}

function getLessonStateKey() {
  // Always stored globally (matching Firestore profile/state.activeLessonTimer) so switching modules never kills a running stopwatch
  return GLOBAL_LESSON_TIMER_KEY;
}

function getLessonSessionsKey(moduleId = null) {
  return typeof resolveStorageKey === 'function' ? resolveStorageKey('lesson_sessions', moduleId) : 'pedia_lesson_sessions_v1';
}

function getLessonClearedKey() {
  return GLOBAL_LESSON_CLEARED_KEY;
}

class LessonTracker {
  constructor() {
    this.activeTimer = this.loadActiveTimer();
    this.sessions = this.loadSessions();
    this.deletedSessionIds = this.loadDeletedSessionIds();
    this.lastTimerClearedAt = (typeof localStorage !== 'undefined') ? Number(localStorage.getItem(getLessonClearedKey()) || 0) : 0;
  }

  reloadForModule() {
    // Keep global activeTimer intact when switching modules; only reload scoped sessions & tombstones
    this.sessions = this.loadSessions();
    this.deletedSessionIds = this.loadDeletedSessionIds();
  }

  loadActiveTimer() {
    try {
      if (typeof localStorage === 'undefined') return null;
      let raw = localStorage.getItem(getLessonStateKey());
      // One-time migration fallback if a legacy per-module active timer existed
      if (!raw && typeof resolveStorageKey === 'function') {
        const legacyScopedKey = resolveStorageKey('lesson_tracker_state');
        if (legacyScopedKey !== getLessonStateKey()) {
          raw = localStorage.getItem(legacyScopedKey);
          if (raw) {
            localStorage.setItem(getLessonStateKey(), raw);
            localStorage.removeItem(legacyScopedKey);
          }
        }
      }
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

  loadSessions(moduleId = null) {
    try {
      if (typeof localStorage === 'undefined') return [];
      const raw = localStorage.getItem(getLessonSessionsKey(moduleId));
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      console.warn('Failed to load lesson sessions:', e);
      return [];
    }
  }

  saveSessions(moduleId = null, sessionsList = null) {
    try {
      if (typeof localStorage === 'undefined') return;
      const targetList = Array.isArray(sessionsList) ? sessionsList : this.sessions;
      localStorage.setItem(getLessonSessionsKey(moduleId), JSON.stringify(targetList));
    } catch (e) {
      console.warn('Failed to save lesson sessions:', e);
    }
  }

  loadDeletedSessionIds() {
    try {
      if (typeof localStorage === 'undefined') return new Set();
      const raw = localStorage.getItem(GLOBAL_DELETED_LESSON_SESSIONS_KEY);
      if (!raw) return new Set();
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? new Set(parsed.filter(Boolean)) : new Set();
    } catch {
      return new Set();
    }
  }

  saveDeletedSessionIds() {
    try {
      if (typeof localStorage === 'undefined') return;
      const list = Array.from(this.deletedSessionIds).slice(-500);
      localStorage.setItem(GLOBAL_DELETED_LESSON_SESSIONS_KEY, JSON.stringify(list));
    } catch {}
  }

  getDeletedSessionIds() {
    return Array.from(this.deletedSessionIds || []);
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
    const activeModId = normalizeModuleId(moduleId || (typeof getActiveModuleId === 'function' ? getActiveModuleId() : 'pediatrie'));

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
   * Strictly honors timestamps so stale remote snapshots NEVER resurrect a locally stopped/cancelled timer.
   */
  mergeActiveTimer(remoteTimer, remoteUpdatedAt = null) {
    const localUpdatedAt = this.getLastTimerUpdatedAt();
    const rUpdatedAt = (remoteTimer && Number(remoteTimer.updatedAt)) || Number(remoteUpdatedAt) || 0;

    if (!remoteTimer) {
      if (rUpdatedAt > localUpdatedAt && this.activeTimer) {
        this.activeTimer = null;
        this.lastTimerClearedAt = rUpdatedAt;
        this.saveActiveTimer();
        return true;
      }
      return false;
    }

    if (rUpdatedAt > localUpdatedAt) {
      this.activeTimer = { ...remoteTimer };
      this.saveActiveTimer();
      return true;
    }

    return false;
  }

  getElapsedTimeMs() {
    if (!this.activeTimer || !this.activeTimer.isRunning) return 0;
    let totalMs = this.activeTimer.accumulatedMs || 0;
    if (!this.activeTimer.isPaused && this.activeTimer.startTimestamp) {
      totalMs += (Date.now() - this.activeTimer.startTimestamp);
    }
    return totalMs;
  }

  getElapsedTimeSeconds() {
    return Math.floor(this.getElapsedTimeMs() / 1000);
  }

  /**
   * Persist a new session into its own module's storage partition
   */
  _persistSessionToModuleStorage(session) {
    const targetMod = normalizeModuleId(session.moduleId || getActiveModuleId());
    const activeMod = normalizeModuleId(typeof getActiveModuleId === 'function' ? getActiveModuleId() : 'pediatrie');

    if (targetMod === activeMod) {
      this.sessions.unshift(session);
      this.saveSessions(targetMod, this.sessions);
    } else {
      const modSessions = this.loadSessions(targetMod);
      modSessions.unshift(session);
      this.saveSessions(targetMod, modSessions);
    }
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
    const targetModId = normalizeModuleId(sessionData.moduleId || (typeof getActiveModuleId === 'function' ? getActiveModuleId() : 'pediatrie'));

    const session = {
      id: `sess_manual_${now}_${Math.random().toString(36).substring(2, 7)}`,
      lessonName: cleanName,
      chapterId: sessionData.chapterId || null,
      moduleId: targetModId,
      startTime: now - (durationSeconds * 1000),
      endTime: now,
      durationSeconds,
      dateStr,
      isManual: true
    };

    this._persistSessionToModuleStorage(session);
    return session;
  }

  /**
   * Stop active timer and record session in its originating module's persistent history
   */
  stopAndSaveSession() {
    if (!this.activeTimer) return null;

    const durationSeconds = this.getElapsedTimeSeconds();
    if (durationSeconds < 1) {
      this.cancelTimer();
      return null;
    }

    const now = Date.now();
    const originModId = normalizeModuleId(this.activeTimer.moduleId || (typeof getActiveModuleId === 'function' ? getActiveModuleId() : 'pediatrie'));
    const session = {
      id: `sess_${now}_${Math.random().toString(36).substring(2, 7)}`,
      lessonName: this.activeTimer.lessonName,
      chapterId: this.activeTimer.chapterId || null,
      moduleId: originModId,
      startTime: this.activeTimer.initialStartTimestamp || (now - durationSeconds * 1000),
      endTime: now,
      durationSeconds,
      dateStr: this.getTodayDateStr()
    };

    this._persistSessionToModuleStorage(session);

    this.activeTimer = null;
    this.lastTimerClearedAt = now;
    this.saveActiveTimer();

    return session;
  }

  cancelTimer() {
    this.activeTimer = null;
    this.lastTimerClearedAt = Date.now();
    this.saveActiveTimer();
  }

  /**
   * Delete an existing session across memory & storage keys, recording a tombstone to prevent sync resurrection
   */
  deleteSession(sessionId) {
    if (!sessionId) return false;
    let modified = false;

    if (!this.deletedSessionIds) this.deletedSessionIds = new Set();
    if (!this.deletedSessionIds.has(sessionId)) {
      this.deletedSessionIds.add(sessionId);
      this.saveDeletedSessionIds();
    }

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
      const deletedSet = this.deletedSessionIds || new Set();
      const activeMod = normalizeModuleId(typeof getActiveModuleId === 'function' ? getActiveModuleId() : 'pediatrie');

      // 1. In-memory sessions
      (this.sessions || []).forEach(s => {
        if (s && s.id && !deletedSet.has(s.id)) {
          const modId = identifySessionModule(s, activeMod);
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
                  if (s && s.id && !deletedSet.has(s.id) && !sessionMap.has(s.id)) {
                    const modId = identifySessionModule(s, fallbackMod);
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

  getSessions(filterModuleId = 'all') {
    const all = this.getAllSessions();
    if (!filterModuleId || filterModuleId === 'all') {
      return all;
    }
    const targetMod = normalizeModuleId(filterModuleId);
    return all.filter(s => normalizeModuleId(s.moduleId || identifySessionModule(s)) === targetMod);
  }

  /**
   * Aggregates study metrics per lesson (keyed by moduleId::lessonName to prevent cross-module name collisions)
   */
  getLessonSummaries(filterModuleId = 'all') {
    const map = new Map();
    const sessions = this.getSessions(filterModuleId);

    sessions.forEach(sess => {
      if (!sess || !sess.lessonName) return;
      const modId = normalizeModuleId(sess.moduleId || identifySessionModule(sess));
      const key = `${modId}::${sess.lessonName.trim().toLowerCase()}`;

      if (!map.has(key)) {
        const modMeta = typeof findModuleById === 'function' ? findModuleById(modId) : null;
        const moduleTitle = modId === 'psychiatrie'
          ? 'Psychiatrie'
          : (modId === 'gynecologie_5' ? 'Gynécologie' : (modId === 'pediatrie' ? 'Pédiatrie' : (modMeta?.title || modId)));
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
   * Merge remote sessions & deletion tombstones from Firestore multi-device synchronization
   */
  mergeSessions(remoteSessions, remoteDeletedIds = []) {
    let changed = false;

    // 1. Apply incoming deletion tombstones first
    if (Array.isArray(remoteDeletedIds) && remoteDeletedIds.length > 0) {
      for (const delId of remoteDeletedIds) {
        if (!delId) continue;
        if (!this.deletedSessionIds.has(delId)) {
          this.deletedSessionIds.add(delId);
          changed = true;
        }
        if (this.deleteSession(delId)) {
          changed = true;
        }
      }
      this.saveDeletedSessionIds();
    }

    if (!Array.isArray(remoteSessions) || remoteSessions.length === 0) return changed;

    const allExisting = this.getAllSessions();
    const existingIds = new Set(allExisting.map(s => s && s.id).filter(Boolean));
    const toAdd = [];

    remoteSessions.forEach(remoteSess => {
      if (!remoteSess || !remoteSess.lessonName || !remoteSess.durationSeconds) return;
      if (remoteSess.id && this.deletedSessionIds.has(remoteSess.id)) {
        return; // Respect tombstone
      }
      if (remoteSess.id && existingIds.has(remoteSess.id)) {
        return;
      }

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
          const modId = normalizeModuleId(s.moduleId || 'pediatrie');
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
    return changed;
  }

  getRawSessions() {
    return this.getAllSessions();
  }
}

const lessonTracker = new LessonTracker();


// --- src/services/firebaseSyncService.js ---
// Firebase Authentication (Google Sign-In) & Firestore Real-time Sync Service for PédiaDrill
// Provides seamless multi-device progress sync across PC, Smartphone, and Tablet.
// Supports multi-modules, global profile sync (exam dates, reading prefs, timers),
// serialized push queue with clientWriteId echo filtering, and chunked anti-quota reasoning notes.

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

function hasLegacyGeminiFieldsInSettings(settings) {
  if (!settings || typeof settings !== 'object') return false;
  return (
    Object.prototype.hasOwnProperty.call(settings, 'geminiApiKey') ||
    Object.prototype.hasOwnProperty.call(settings, 'syncGeminiKeys')
  );
}

function toSlimNote(note) {
  if (typeof slimNote === 'function') return slimNote(note);
  if (!note || typeof note !== 'object') return note;
  let cleanScore = null;
  if (note.score !== undefined && note.score !== null && String(note.score).trim() !== '') {
    const num = Number(note.score);
    if (Number.isFinite(num)) cleanScore = num;
  }
  return {
    id: note.id || `note_${note.timestamp || Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    questionUid: note.questionUid || '',
    userAnswer: note.userAnswer || '',
    userAnswerLetters: Array.isArray(note.userAnswerLetters)
      ? note.userAnswerLetters
      : (note.userAnswer ? [note.userAnswer] : []),
    correctAnswer: note.correctAnswer || '',
    score: cleanScore,
    isCroq: !!note.isCroq,
    reasoningNote: note.reasoningNote || '',
    modelUsed: note.modelUsed || '',
    timestamp: note.timestamp || Date.now()
  };
}

/**
 * Pure, intelligent module state merger: unites local and remote progress non-destructively.
 * - Preserves decrement penalties when target === 10 (uses mistakes count tie-breaker)
 * - Fixes cursor=0 jump when using local queue
 * - Merges flaggedQuestions and personalNotes (per-UID LWW timestamps)
 * - Full union of all unique AI reasoning notes in lean format
 * - Never mutates global studyTracker singleton (caller applies studyHistory/firstPassRecords explicitly per moduleId)
 */
function mergeStates(local, remote) {
  if (!remote || typeof remote !== 'object') return local;
  if (!local || typeof local !== 'object') return remote;

  const useLocalQueue = Array.isArray(local.queue) && local.queue.length > 0;
  const resolvedQueue = useLocalQueue
    ? local.queue
    : (Array.isArray(remote.queue) ? remote.queue : []);
  const resolvedCursor = useLocalQueue
    ? (typeof local.cursor === 'number' && Number.isFinite(local.cursor) ? local.cursor : 0)
    : (typeof remote.cursor === 'number' && Number.isFinite(remote.cursor) ? remote.cursor : 0);

  const merged = {
    version: 2,
    exportedAt: new Date().toISOString(),
    stats: {},
    queue: resolvedQueue,
    cursor: Math.min(Math.max(0, resolvedCursor), Math.max(0, resolvedQueue.length - 1)),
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
    totalMistakesCount: 0,
    snoozedQuestions: {
      ...((remote && remote.snoozedQuestions) || {}),
      ...((local && local.snoozedQuestions) || {})
    },
    flaggedQuestions: {
      ...((remote && remote.flaggedQuestions) || {}),
      ...((local && local.flaggedQuestions) || {})
    },
    personalNotes: {},
    personalNotesUpdatedAt: {},
    dismissedNoteUids: (() => {
      const mergedDismissed = {};
      const rDismissed = (remote && remote.dismissedNoteUids && typeof remote.dismissedNoteUids === 'object') ? remote.dismissedNoteUids : {};
      const lDismissed = (local && local.dismissedNoteUids && typeof local.dismissedNoteUids === 'object') ? local.dismissedNoteUids : {};
      for (const [uid, flag] of Object.entries({ ...rDismissed, ...lDismissed })) {
        if (flag) mergedDismissed[uid] = true;
      }
      return mergedDismissed;
    })(),
    activeDrillMode: local.activeDrillMode || remote.activeDrillMode || 'all',
    reasoningNotes: []
  };

  // Merge personalNotes per-UID using LWW timestamps
  const lNotes = (local.personalNotes && typeof local.personalNotes === 'object') ? local.personalNotes : {};
  const rNotes = (remote.personalNotes && typeof remote.personalNotes === 'object') ? remote.personalNotes : {};
  const lNotesTs = (local.personalNotesUpdatedAt && typeof local.personalNotesUpdatedAt === 'object') ? local.personalNotesUpdatedAt : {};
  const rNotesTs = (remote.personalNotesUpdatedAt && typeof remote.personalNotesUpdatedAt === 'object') ? remote.personalNotesUpdatedAt : {};
  const allNoteUids = new Set([
    ...Object.keys(lNotes),
    ...Object.keys(rNotes),
    ...Object.keys(lNotesTs),
    ...Object.keys(rNotesTs)
  ]);
  for (const uid of allNoteUids) {
    const lt = Number(lNotesTs[uid] || 0);
    const rt = Number(rNotesTs[uid] || 0);
    let chosenText = '';
    let chosenTs = Math.max(lt, rt);
    if (rt > lt) {
      chosenText = typeof rNotes[uid] === 'string' ? rNotes[uid] : '';
    } else if (lt > rt) {
      chosenText = typeof lNotes[uid] === 'string' ? lNotes[uid] : '';
    } else {
      chosenText = (typeof lNotes[uid] === 'string' && lNotes[uid].trim())
        ? lNotes[uid]
        : (typeof rNotes[uid] === 'string' ? rNotes[uid] : '');
    }
    if (chosenText && chosenText.trim()) {
      merged.personalNotes[uid] = chosenText;
    }
    if (chosenTs > 0) {
      merged.personalNotesUpdatedAt[uid] = chosenTs;
    }
  }

  // Merge question stats (preserving target === 10 decrement penalties when mistakes increased)
  const allUids = new Set([
    ...Object.keys(local.stats || {}),
    ...Object.keys(remote.stats || {})
  ]);

  for (const uid of allUids) {
    const l = (local.stats && local.stats[uid]) || null;
    const r = (remote.stats && remote.stats[uid]) || null;

    if (l && r) {
      const target = Math.min(10, Math.max(l.target || 3, r.target || 3));
      const lMistakes = l.mistakes || 0;
      const rMistakes = r.mistakes || 0;
      const mistakes = Math.max(lMistakes, rMistakes);

      let current;
      let done;
      if (target >= 10 && lMistakes !== rMistakes) {
        // Side with more mistakes carries the newer penalty decrement at cap 10
        const newerSide = rMistakes > lMistakes ? r : l;
        current = newerSide.current || 0;
        done = Boolean(newerSide.done && current >= target);
      } else {
        current = Math.max(l.current || 0, r.current || 0);
        done = Boolean(l.done || r.done || current >= target);
      }

      merged.stats[uid] = { current, target, mistakes, done };
    } else if (l) {
      merged.stats[uid] = { ...l, target: Math.min(10, l.target || 3) };
    } else if (r) {
      merged.stats[uid] = { ...r, target: Math.min(10, r.target || 3) };
    }
  }

  // Always derive totalMistakesCount from merged per-question stats to avoid cross-module leaks
  let mergedMistakesSum = 0;
  for (const st of Object.values(merged.stats)) {
    if (st && typeof st.mistakes === 'number' && st.mistakes > 0) {
      mergedMistakesSum += st.mistakes;
    }
  }
  merged.totalMistakesCount = mergedMistakesSum;

  // Merge reasoning notes without loss in lean format (excluding dismissed auto-healed notes)
  const notesMap = new Map();
  const localNotes = Array.isArray(local.reasoningNotes) ? local.reasoningNotes : [];
  const remoteNotes = Array.isArray(remote.reasoningNotes) ? remote.reasoningNotes : [];

  for (const rawNote of [...remoteNotes, ...localNotes]) {
    if (!rawNote) continue;
    const note = toSlimNote(rawNote);
    if (note.questionUid && merged.dismissedNoteUids[note.questionUid]) {
      continue;
    }
    const key = note.id || `${note.questionUid}_${note.timestamp}`;
    notesMap.set(key, note);
  }

  merged.reasoningNotes = Array.from(notesMap.values()).sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));

  // Merge today's QCM count non-destructively (local calendar date)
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

  return merged;
}

/**
 * Sanitize plain data objects for Firestore: converts undefined to null.
 * IMPORTANT: Never pass FieldValue.serverTimestamp() inside this function; attach sentinels AFTER sanitizing!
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
    this.onStateChange = onStateChange;
    this.onDataMerged = onDataMerged;
    this.onRemoteModuleSwitch = onRemoteModuleSwitch;
    this.user = null;
    this.isInitialized = false;

    // Separate Firestore & Auth listeners
    this.authUnsubscribe = null;
    this.profileUnsubscribe = null;
    this.moduleUnsubscribe = null;
    this.activeListeningModuleId = null;

    // Concurrency & echo-loop protection
    this.clientId = `dev_${Math.random().toString(36).slice(2, 10)}_${Date.now().toString(36)}`;
    this._recentWriteIds = new Set();
    this.autoPushTimer = null;
    this.isPushing = false;
    this._pendingPush = false;
    this._remoteSnapshotDepth = 0;
    this.lastLocalModuleSwitchTimestamp = Date.now();
    this._syncLoginPromise = null;

    this.lastSyncedAt = (typeof localStorage !== 'undefined' ? localStorage.getItem('pedia_firebase_last_synced') : null) || null;
    this.status = 'idle';
  }

  get isApplyingRemoteSnapshot() {
    return this._remoteSnapshotDepth > 0;
  }

  set isApplyingRemoteSnapshot(val) {
    if (val) this._remoteSnapshotDepth++;
    else this._remoteSnapshotDepth = Math.max(0, this._remoteSnapshotDepth - 1);
  }

  _nextClientWriteId() {
    const id = `${this.clientId}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    this._recentWriteIds.add(id);
    if (this._recentWriteIds.size > 30) {
      const oldest = this._recentWriteIds.values().next().value;
      this._recentWriteIds.delete(oldest);
    }
    return id;
  }

  _isOwnEchoWrite(doc, data) {
    if (doc && doc.metadata && doc.metadata.hasPendingWrites) return true;
    if (data && data.lastWriteId && this._recentWriteIds.has(data.lastWriteId)) return true;
    return false;
  }

  getSavedConfig() {
    try {
      const saved = typeof localStorage !== 'undefined' ? localStorage.getItem(FIREBASE_CONFIG_STORAGE_KEY) : null;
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
          this.unsubscribeAllListeners();
          if (this.authUnsubscribe) {
            this.authUnsubscribe();
            this.authUnsubscribe = null;
          }
          window.firebase.app().delete().then(() => {
            window.firebase.initializeApp(config);
            this.configureFirestoreSettings();
            this.isInitialized = true;
            this.setupAuthListener();
          }).catch((delErr) => {
            console.error('Firebase re-init error:', delErr);
            this.isInitialized = false;
            this.updateStatus('error', `Erreur réinitialisation Firebase: ${delErr.message}`);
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
      // Settings can only be applied before any firestore operation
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
      if (Number.isNaN(date.getTime())) return 'Synchronisé';
      const hours = date.getHours().toString().padStart(2, '0');
      const mins = date.getMinutes().toString().padStart(2, '0');

      const now = new Date();
      const todayUtc = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
      const syncUtc = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
      const diffDays = Math.round((todayUtc - syncUtc) / 86400000);

      if (diffDays === 0) {
        return `Synchronisé aujourd'hui à ${hours}:${mins}`;
      }
      if (diffDays === 1) {
        return `Synchronisé hier à ${hours}:${mins}`;
      }
      const dayStr = String(date.getDate()).padStart(2, '0');
      const monthStr = String(date.getMonth() + 1).padStart(2, '0');
      return `Synchronisé le ${dayStr}/${monthStr} à ${hours}:${mins}`;
    } catch {
      return 'Synchronisé';
    }
  }

  setupAuthListener() {
    if (!window.firebase || !window.firebase.auth) return;

    if (this.authUnsubscribe) {
      this.authUnsubscribe();
      this.authUnsubscribe = null;
    }

    this.authUnsubscribe = window.firebase.auth().onAuthStateChanged(async (user) => {
      this.user = user;
      if (user) {
        console.log('Firebase User logged in:', user.displayName || user.email);
        this.updateStatus('syncing', `Connecté : ${user.displayName || user.email}`);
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
   * with fallback to popup/redirect on Web/Desktop (respecting user popup cancellation).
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

    // Web / Desktop flow (never force redirect if user intentionally closed the popup)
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
        if (popupErr.code === 'auth/popup-blocked') {
          console.warn('Popup blocked, attempting signInWithRedirect...');
          await window.firebase.auth().signInWithRedirect(provider);
          return { success: true, redirecting: true };
        }
        if (popupErr.code === 'auth/popup-closed-by-user' || popupErr.code === 'auth/cancelled-popup-request') {
          this.updateStatus('idle', 'Connexion annulée.');
          return { success: false, error: "Connexion annulée par l'utilisateur." };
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
      try { await nativeAuth.signOut(); } catch (e) { console.warn('Native signOut error:', e); }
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
   * Fetch reasoning notes from chunked Firestore subcollection `modules/{id}/notes_chunks/chunk_{i}`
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

    if (notes.length === 0 && Array.isArray(remoteData?.reasoningNotes) && remoteData.reasoningNotes.length > 0) {
      notes.push(...remoteData.reasoningNotes);
    }

    return notes.map(n => toSlimNote(n));
  }

  /**
   * Fetch legacy notes stored directly as `users/{uid}/pedia/notes_{i}` documents
   */
  async fetchLegacyPediaNotes(legacyPediaCollectionRef, legacyData) {
    const notes = [];
    const chunksCount = Number(legacyData?.notesChunksCount || 0);
    if (chunksCount > 0 && legacyPediaCollectionRef && typeof legacyPediaCollectionRef.doc === 'function') {
      try {
        const promises = [];
        for (let i = 0; i < chunksCount; i++) {
          promises.push(legacyPediaCollectionRef.doc(`notes_${i}`).get());
        }
        const snaps = await Promise.all(promises);
        for (const snap of snaps) {
          if (snap.exists && Array.isArray(snap.data()?.notes)) {
            notes.push(...snap.data().notes);
          }
        }
      } catch (e) {
        console.warn('Error fetching legacy pedia note chunks:', e);
      }
    }
    if (notes.length === 0 && Array.isArray(legacyData?.reasoningNotes)) {
      notes.push(...legacyData.reasoningNotes);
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

      if (newProfileDoc.exists || newPediaDoc.exists) {
        return false;
      }

      const legacyPediaRef = userDocRef.collection('pedia');
      const legacyProgressSnap = await legacyPediaRef.doc('progress').get();
      if (!legacyProgressSnap.exists) {
        return false;
      }

      console.log('🔄 Migrating legacy PediaDrill data to modern multi-module architecture...');
      this.updateStatus('syncing', 'Migration automatique des données vers le format multi-modules...');

      const legacyData = legacyProgressSnap.data() || {};
      const legacyNotes = await this.fetchLegacyPediaNotes(legacyPediaRef, legacyData);

      const currentExamDates = typeof getAllExamDates === 'function' ? getAllExamDates() : {};
      const currentClinicalMode = localStorage.getItem('pedia_clinical_case_mode') || 'sequential';
      const currentTranslateEnabled = typeof isHighlightTranslateEnabled === 'function' ? isHighlightTranslateEnabled() : true;
      const currentTranslateLang = typeof getHighlightTranslateLang === 'function' ? getHighlightTranslateLang() : 'ar';
      const settingsObj = {
        clinicalCaseMode: currentClinicalMode,
        highlightTranslateEnabled: currentTranslateEnabled,
        highlightTranslateLang: currentTranslateLang,
        quickGesturesEnabled: localStorage.getItem('pedia_quick_gestures_enabled') !== 'false'
      };

      const writeId = this._nextClientWriteId();

      const profileData = sanitizeForFirestore({
        activeModuleId: 'pediatrie',
        activeModuleUpdatedAt: Date.now(),
        examDates: currentExamDates,
        examDatesUpdatedAt: Date.now(),
        settings: settingsObj,
        settingsUpdatedAt: Date.now(),
        activeLessonTimer: legacyData.activeLessonTimer || null,
        activeLessonTimerUpdatedAt: legacyData.activeLessonTimerUpdatedAt || Date.now(),
        lessonSessions: legacyData.lessonSessions || [],
        deletedLessonSessionIds: [],
        userEmail: this.user.email || '',
        userDisplayName: this.user.displayName || '',
        lastWriteId: writeId
      });
      profileData.updatedAt = window.firebase.firestore.FieldValue.serverTimestamp();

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
        flaggedQuestions: {},
        personalNotes: {},
        personalNotesUpdatedAt: {},
        dismissedNoteUids: {},
        todayTracker: legacyData.todayTracker || null,
        studyHistory: legacyData.studyHistory || {},
        firstPassRecords: {},
        notesCount: legacyNotes.length,
        notesChunksCount: Math.ceil(legacyNotes.length / 50),
        reasoningNotes: [],
        lastWriteId: writeId
      });
      moduleData.updatedAt = window.firebase.firestore.FieldValue.serverTimestamp();

      const batch = db.batch();
      batch.set(userDocRef.collection('profile').doc('state'), profileData);

      const newPediaRef = userDocRef.collection('modules').doc('pediatrie');
      batch.set(newPediaRef, moduleData);

      const CHUNK_SIZE = 50;
      for (let i = 0; i < legacyNotes.length; i += CHUNK_SIZE) {
        const chunkIndex = Math.floor(i / CHUNK_SIZE);
        const chunkNotes = legacyNotes.slice(i, i + CHUNK_SIZE).map(n => toSlimNote(n));
        const chunkRef = newPediaRef.collection('notes_chunks').doc(`chunk_${chunkIndex}`);
        const chunkPayload = sanitizeForFirestore({
          chunkIndex,
          totalChunks: Math.ceil(legacyNotes.length / CHUNK_SIZE),
          notes: chunkNotes
        });
        chunkPayload.updatedAt = window.firebase.firestore.FieldValue.serverTimestamp();
        batch.set(chunkRef, chunkPayload);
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
   * Set up real-time listener on the user's global profile state (uses clientWriteId echo filter)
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
        if (!doc.exists) return;
        const remoteProfile = doc.data();
        if (!remoteProfile) return;
        if (this._isOwnEchoWrite(doc, remoteProfile)) return;

        this.handleRemoteProfileUpdate(remoteProfile);
      }, (err) => {
        console.warn('Profile snapshot error:', err);
      });
    } catch (e) {
      console.warn('Could not setup profile listener:', e);
    }
  }

  /**
   * Set up real-time listener on the current active module progress (uses clientWriteId echo filter)
   */
  setupModuleListener(moduleId = getActiveModuleId()) {
    if (!this.user || !window.firebase || !window.firebase.firestore) return;

    const normalizedMod = normalizeModuleId(moduleId);

    if (this.moduleUnsubscribe) {
      this.moduleUnsubscribe();
      this.moduleUnsubscribe = null;
    }

    this.activeListeningModuleId = normalizedMod;

    try {
      const db = window.firebase.firestore();
      const moduleDocRef = db.collection('users').doc(this.user.uid).collection('modules').doc(normalizedMod);

      this.moduleUnsubscribe = moduleDocRef.onSnapshot(async (doc) => {
        if (!doc.exists) return;
        const remoteData = doc.data();
        if (!remoteData) return;
        if (this._isOwnEchoWrite(doc, remoteData)) return;

        await this.handleRemoteModuleUpdate(normalizedMod, moduleDocRef, remoteData);
      }, (err) => {
        console.warn(`Module snapshot error for ${normalizedMod}:`, err);
        const friendly = this.getFriendlyFirestoreError(err);
        this.updateStatus('error', friendly);
      });
    } catch (e) {
      console.warn(`Could not setup module listener for ${normalizedMod}:`, e);
    }
  }

  /**
   * Handle incoming remote profile updates (settings, reading prefs, exam dates, stopwatch, active module)
   */
  handleRemoteProfileUpdate(remoteProfile, options = {}) {
    if (!remoteProfile) return;
    if (!options.allowNested && this.isApplyingRemoteSnapshot) return;
    this._remoteSnapshotDepth++;

    try {
      let uiNeedsRefresh = false;

      // 1. Sync Exam Dates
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

      // 2. Sync Settings (Clinical Mode, Reading Prefs, Custom Goal, Translate)
      if (remoteProfile.settings && typeof remoteProfile.settings === 'object') {
        // Purge one-time any legacy Gemini key fields still stored in Firestore
        if (hasLegacyGeminiFieldsInSettings(remoteProfile.settings)) {
          this._cleanupLegacyGeminiFieldsInProfile();
        }

        const remoteSettingsTs = Number(remoteProfile.settingsUpdatedAt || 0);
        const localSettingsTs = Number(localStorage.getItem('pedia_settings_updated_at') || 0);
        const canApplySettings = remoteSettingsTs === 0 || remoteSettingsTs >= localSettingsTs;

        if (canApplySettings) {
          const {
            clinicalCaseMode,
            highlightTranslateEnabled,
            highlightTranslateLang,
            quickGesturesEnabled,
            theme,
            fontSize,
            customDailyGoal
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
          if (typeof quickGesturesEnabled === 'boolean') {
            const localGestures = localStorage.getItem('pedia_quick_gestures_enabled') !== 'false';
            if (localGestures !== quickGesturesEnabled) {
              localStorage.setItem('pedia_quick_gestures_enabled', quickGesturesEnabled ? 'true' : 'false');
              if (typeof window !== 'undefined' && typeof window.setQuickGesturesEnabled === 'function') {
                window.setQuickGesturesEnabled(quickGesturesEnabled);
              }
              uiNeedsRefresh = true;
            }
          }
          if (theme === 'light' || theme === 'dark') {
            if (localStorage.getItem('pedia_theme') !== theme) {
              localStorage.setItem('pedia_theme', theme);
              if (typeof window !== 'undefined' && typeof window.applyReadingPrefs === 'function') {
                window.applyReadingPrefs();
              }
              uiNeedsRefresh = true;
            }
          }
          if (fontSize === 'sm' || fontSize === 'md' || fontSize === 'lg') {
            if (localStorage.getItem('pedia_font_size') !== fontSize) {
              localStorage.setItem('pedia_font_size', fontSize);
              if (typeof window !== 'undefined' && typeof window.applyReadingPrefs === 'function') {
                window.applyReadingPrefs();
              }
              uiNeedsRefresh = true;
            }
          }
          if (customDailyGoal !== undefined) {
            const numGoal = Number(customDailyGoal);
            if (Number.isFinite(numGoal) && numGoal > 0) {
              localStorage.setItem('pedia_custom_daily_goal', String(Math.round(numGoal)));
            } else if (customDailyGoal === null && remoteSettingsTs > localSettingsTs) {
              localStorage.removeItem('pedia_custom_daily_goal');
            }
            uiNeedsRefresh = true;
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
        if (lessonTracker.mergeActiveTimer(remoteTimer, remoteTimerUpdatedAt)) {
          uiNeedsRefresh = true;
        }
      }

      // 4. Sync Lesson Sessions + Deletion Tombstones
      if (typeof lessonTracker !== 'undefined' && lessonTracker && typeof lessonTracker.mergeSessions === 'function') {
        const remoteSessions = Array.isArray(remoteProfile.lessonSessions) ? remoteProfile.lessonSessions : [];
        const remoteDeleted = Array.isArray(remoteProfile.deletedLessonSessionIds) ? remoteProfile.deletedLessonSessionIds : [];
        if (remoteSessions.length > 0 || remoteDeleted.length > 0) {
          const changed = lessonTracker.mergeSessions(remoteSessions, remoteDeleted);
          if (changed) uiNeedsRefresh = true;
        }
      }

      // 5. Active Module Cross-Device Sync
      if (remoteProfile.activeModuleId && normalizeModuleId(remoteProfile.activeModuleId) !== getActiveModuleId()) {
        const remoteTs = Number(remoteProfile.activeModuleUpdatedAt || 0);
        if (remoteTs > this.lastLocalModuleSwitchTimestamp) {
          const targetMod = normalizeModuleId(remoteProfile.activeModuleId);
          console.log(`📡 Remote module switch requested: ${targetMod}`);
          if (typeof this.onRemoteModuleSwitch === 'function') {
            this.onRemoteModuleSwitch(targetMod);
          }
        }
      }

      if (uiNeedsRefresh && !options.suppressCallback && typeof this.onDataMerged === 'function') {
        this.onDataMerged(null);
      }
    } finally {
      this._remoteSnapshotDepth = Math.max(0, this._remoteSnapshotDepth - 1);
    }
  }

  /**
   * Apply remote studyHistory & firstPassRecords strictly to targetModuleId
   */
  _applyRemoteTrackerDataForModule(targetModuleId, remoteData) {
    if (!remoteData || typeof remoteData !== 'object') return;
    if (remoteData.studyHistory && typeof remoteData.studyHistory === 'object') {
      if (typeof studyTracker !== 'undefined' && studyTracker) {
        if (typeof studyTracker.mergeHistoryForModule === 'function') {
          studyTracker.mergeHistoryForModule(targetModuleId, remoteData.studyHistory);
        } else if (typeof studyTracker.mergeHistory === 'function') {
          studyTracker.mergeHistory(remoteData.studyHistory);
        }
      }
    }
    if (remoteData.firstPassRecords && typeof remoteData.firstPassRecords === 'object') {
      if (typeof studyTracker !== 'undefined' && studyTracker) {
        if (typeof studyTracker.mergeFirstPassRecordsForModule === 'function') {
          studyTracker.mergeFirstPassRecordsForModule(targetModuleId, remoteData.firstPassRecords);
        } else if (typeof studyTracker.mergeFirstPassRecords === 'function') {
          studyTracker.mergeFirstPassRecords(remoteData.firstPassRecords);
        }
      }
    }
  }

  /**
   * Handle incoming remote module updates (SRS stats, queue, cursor, studyHistory, notes)
   */
  async handleRemoteModuleUpdate(moduleId, moduleDocRef, remoteData) {
    if (!remoteData || this.isApplyingRemoteSnapshot) return;
    const normalizedMod = normalizeModuleId(moduleId);
    if (normalizedMod !== getActiveModuleId()) return;

    this._remoteSnapshotDepth++;
    try {
      console.log(`📡 Real-time update received for module ${normalizedMod}`);

      const remoteNotes = await this.fetchRemoteNotes(moduleDocRef, remoteData);
      remoteData.reasoningNotes = remoteNotes;

      // Re-verify active module did not switch while awaiting note chunks
      if (normalizedMod !== getActiveModuleId()) return;

      this._applyRemoteTrackerDataForModule(normalizedMod, remoteData);

      const localState = this.queueEngine.getStateObject();
      const merged = mergeStates(localState, remoteData);
      this.queueEngine.applyMergedState(merged);

      this.lastSyncedAt = Date.now().toString();
      localStorage.setItem('pedia_firebase_last_synced', this.lastSyncedAt);

      if (typeof this.onDataMerged === 'function') {
        this.onDataMerged(merged);
      }

      const notesCount = (merged.reasoningNotes || []).length;
      this.updateStatus('synced', `En direct (${normalizedMod}) : ${notesCount} note${notesCount > 1 ? 's' : ''} synchronisée${notesCount > 1 ? 's' : ''}`);
    } finally {
      this._remoteSnapshotDepth = Math.max(0, this._remoteSnapshotDepth - 1);
    }
  }

  /**
   * Switch the active Firestore listener when student changes module
   */
  switchListeningModule(newModuleId) {
    const normalizedMod = normalizeModuleId(newModuleId);
    this.lastLocalModuleSwitchTimestamp = Date.now();
    // Cancel any pending debounced push from the previous module so it never writes into the new module
    if (this.autoPushTimer) {
      clearTimeout(this.autoPushTimer);
      this.autoPushTimer = null;
    }
    if (!this.user || !this.isInitialized) return;
    if (this.activeListeningModuleId === normalizedMod) return;

    this.setupModuleListener(normalizedMod);
    this.pushProfileToFirestore();
  }

  /**
   * Full synchronisation on login: migrates if needed, pulls profile & active module, sets listeners, pushes back
   */
  async syncOnLogin() {
    if (!this.user || !window.firebase || !window.firebase.firestore) return;
    if (this._syncLoginPromise) return this._syncLoginPromise;

    this._syncLoginPromise = (async () => {
      try {
        const db = window.firebase.firestore();

        await this.checkAndMigrateLegacyData(db);

        // Pull and merge initial remote state FIRST (may switch active module from profile!)
        await this.pullFromFirestore();

        // Setup listeners on the resolved active module
        const resolvedModId = getActiveModuleId();
        this.setupProfileListener();
        this.setupModuleListener(resolvedModId);

        // Push combined state back
        await this.pushToFirestore();

        this.lastSyncedAt = Date.now().toString();
        localStorage.setItem('pedia_firebase_last_synced', this.lastSyncedAt);
        this.updateStatus('synced', 'Profil & progression synchronisés avec votre compte Google !');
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
   * Pull global profile and active module state from Firestore safely without cross-module corruption
   */
  async pullFromFirestore() {
    if (!this.user || !window.firebase || !window.firebase.firestore) {
      return { success: false, error: 'Veuillez vous connecter avec votre compte Google.' };
    }

    this.updateStatus('syncing', 'Récupération depuis Google Cloud...');
    this._remoteSnapshotDepth++;

    try {
      const db = window.firebase.firestore();
      const userDocRef = db.collection('users').doc(this.user.uid);

      // 1. Pull Profile FIRST (may trigger a remote module switch)
      const profileSnap = await userDocRef.collection('profile').doc('state').get();
      if (profileSnap.exists) {
        this.handleRemoteProfileUpdate(profileSnap.data(), { allowNested: true, suppressCallback: true });
      }

      // 2. Re-read effective activeModuleId AFTER profile update!
      const effectiveModId = getActiveModuleId();
      const modDocRef = userDocRef.collection('modules').doc(effectiveModId);
      const modSnap = await modDocRef.get();

      let merged = null;
      if (modSnap.exists) {
        const remoteData = modSnap.data() || {};
        const remoteNotes = await this.fetchRemoteNotes(modDocRef, remoteData);
        remoteData.reasoningNotes = remoteNotes;

        // Ensure module did not switch while awaiting chunks
        if (effectiveModId === getActiveModuleId()) {
          this._applyRemoteTrackerDataForModule(effectiveModId, remoteData);
          const localState = this.queueEngine.getStateObject();
          merged = mergeStates(localState, remoteData);
          this.queueEngine.applyMergedState(merged);
        }
      } else if (effectiveModId === 'pediatrie') {
        const legacyPediaCollection = userDocRef.collection('pedia');
        const legacySnap = await legacyPediaCollection.doc('progress').get();
        if (legacySnap.exists) {
          const legacyData = legacySnap.data() || {};
          const legacyNotes = await this.fetchLegacyPediaNotes(legacyPediaCollection, legacyData);
          legacyData.reasoningNotes = legacyNotes;

          if (effectiveModId === getActiveModuleId()) {
            this._applyRemoteTrackerDataForModule('pediatrie', legacyData);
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
    } finally {
      this._remoteSnapshotDepth = Math.max(0, this._remoteSnapshotDepth - 1);
    }
  }

  /**
   * One-time automatic deletion of legacy client Gemini key fields in Firestore profile doc
   */
  async _cleanupLegacyGeminiFieldsInProfile() {
    if (!this.user || !window.firebase || !window.firebase.firestore) return false;
    try {
      const db = window.firebase.firestore();
      const deleteSentinel = window.firebase.firestore.FieldValue && typeof window.firebase.firestore.FieldValue.delete === 'function'
        ? window.firebase.firestore.FieldValue.delete()
        : null;
      if (!deleteSentinel) return false;
      const profileDocRef = db.collection('users').doc(this.user.uid).collection('profile').doc('state');
      if (typeof profileDocRef.update !== 'function') return false;
      await profileDocRef.update({
        'settings.geminiApiKey': deleteSentinel,
        'settings.syncGeminiKeys': deleteSentinel
      });
      console.log('🧹 Legacy Gemini API key fields purged from Firestore profile.');
      return true;
    } catch (err) {
      console.warn('Could not purge legacy Gemini fields from Firestore:', err);
      return false;
    }
  }

  /**
   * Push profile state (exam dates, reading prefs, active module, timer, sessions & tombstones)
   */
  async pushProfileToFirestore() {
    if (!this.user || !window.firebase || !window.firebase.firestore) return;

    try {
      const db = window.firebase.firestore();
      const profileDocRef = db.collection('users').doc(this.user.uid).collection('profile').doc('state');

      const examDates = typeof getAllExamDates === 'function' ? getAllExamDates() : {};
      const examDatesUpdatedAt = typeof getExamDatesUpdatedAt === 'function' ? getExamDatesUpdatedAt() : 0;
      const clinicalMode = localStorage.getItem('pedia_clinical_case_mode') || 'sequential';
      const highlightTranslateEnabled = typeof isHighlightTranslateEnabled === 'function' ? isHighlightTranslateEnabled() : true;
      const highlightTranslateLang = typeof getHighlightTranslateLang === 'function' ? getHighlightTranslateLang() : 'ar';
      const theme = localStorage.getItem('pedia_theme') || 'dark';
      const fontSize = localStorage.getItem('pedia_font_size') || 'md';
      const rawCustomGoal = Number(localStorage.getItem('pedia_custom_daily_goal') || 0);
      const customDailyGoal = (Number.isFinite(rawCustomGoal) && rawCustomGoal > 0) ? Math.round(rawCustomGoal) : null;
      const settingsUpdatedAt = Number(localStorage.getItem('pedia_settings_updated_at') || 0);

      const settingsPayload = {
        clinicalCaseMode: clinicalMode,
        highlightTranslateEnabled,
        highlightTranslateLang,
        quickGesturesEnabled: localStorage.getItem('pedia_quick_gestures_enabled') !== 'false',
        theme,
        fontSize,
        customDailyGoal
      };

      const writeId = this._nextClientWriteId();

      const profilePayload = sanitizeForFirestore({
        activeModuleId: getActiveModuleId(),
        activeModuleUpdatedAt: this.lastLocalModuleSwitchTimestamp || Date.now(),
        examDates,
        examDatesUpdatedAt: examDatesUpdatedAt || Date.now(),
        settings: settingsPayload,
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
        deletedLessonSessionIds: (typeof lessonTracker !== 'undefined' && lessonTracker && typeof lessonTracker.getDeletedSessionIds === 'function')
          ? lessonTracker.getDeletedSessionIds()
          : [],
        userEmail: this.user.email || '',
        userDisplayName: this.user.displayName || '',
        lastWriteId: writeId
      });

      // Attach FieldValue sentinel AFTER sanitizeForFirestore
      profilePayload.updatedAt = window.firebase.firestore.FieldValue.serverTimestamp();

      await profileDocRef.set(profilePayload, { merge: true });
    } catch (e) {
      console.warn('pushProfileToFirestore error:', e);
    }
  }

  /**
   * Push module state (SRS stats, queue, cursor, flags, personal notes, studyHistory, firstPassRecords, chunked notes)
   */
  async pushModuleToFirestore(moduleId = getActiveModuleId(), explicitState = null) {
    if (!this.user || !window.firebase || !window.firebase.firestore) {
      return { success: false, error: 'Non connecté à Google' };
    }

    const normalizedMod = normalizeModuleId(moduleId);

    try {
      const db = window.firebase.firestore();
      const modDocRef = db.collection('users').doc(this.user.uid).collection('modules').doc(normalizedMod);

      const state = explicitState || this.queueEngine.getStateObject();
      const rawNotes = Array.isArray(state.reasoningNotes) ? state.reasoningNotes : [];
      const slimmedNotes = rawNotes.map(n => toSlimNote(n));

      // Chunk notes by serialized byte budget (~350 Ko max per chunk) to stay safely under Firestore's 1 MiB limit
      const MAX_CHUNK_ITEMS = 50;
      const MAX_CHUNK_BYTES = 350000;
      const noteChunks = [];
      let currentChunk = [];
      let currentChunkBytes = 0;
      for (const note of slimmedNotes) {
        const noteBytes = (() => {
          try { return JSON.stringify(note).length; } catch { return 2000; }
        })();
        if (currentChunk.length > 0 && (currentChunk.length >= MAX_CHUNK_ITEMS || currentChunkBytes + noteBytes > MAX_CHUNK_BYTES)) {
          noteChunks.push(currentChunk);
          currentChunk = [];
          currentChunkBytes = 0;
        }
        currentChunk.push(note);
        currentChunkBytes += noteBytes;
      }
      if (currentChunk.length > 0) {
        noteChunks.push(currentChunk);
      }

      // Compact question stats (omit untouched questions)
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

      const firstPassRecords = (typeof studyTracker !== 'undefined' && studyTracker && typeof studyTracker.getRawFirstPassRecords === 'function')
        ? studyTracker.getRawFirstPassRecords()
        : {};

      const studyHistory = (typeof studyTracker !== 'undefined' && studyTracker && typeof studyTracker.getRawHistory === 'function')
        ? studyTracker.getRawHistory()
        : (state.studyHistory || {});

      const writeId = this._nextClientWriteId();

      const modulePayload = sanitizeForFirestore({
        moduleId: normalizedMod,
        version: 2,
        exportedAt: state.exportedAt || new Date().toISOString(),
        stats: compactStats,
        queue: state.queue || [],
        cursor: state.cursor || 0,
        selectedChapterIds: state.selectedChapterIds || [],
        selectedChaptersUpdatedAt: state.selectedChaptersUpdatedAt || 0,
        totalMistakesCount: state.totalMistakesCount || 0,
        snoozedQuestions: state.snoozedQuestions || {},
        flaggedQuestions: state.flaggedQuestions || {},
        personalNotes: state.personalNotes || {},
        personalNotesUpdatedAt: state.personalNotesUpdatedAt || {},
        dismissedNoteUids: state.dismissedNoteUids || {},
        activeDrillMode: state.activeDrillMode || 'all',
        todayTracker: state.todayTracker || null,
        studyHistory,
        firstPassRecords,
        notesCount: slimmedNotes.length,
        notesChunksCount: noteChunks.length,
        reasoningNotes: [],
        lastWriteId: writeId
      });

      modulePayload.updatedAt = window.firebase.firestore.FieldValue.serverTimestamp();

      const batch = db.batch();
      batch.set(modDocRef, modulePayload, { merge: true });

      for (let i = 0; i < noteChunks.length; i++) {
        const chunkRef = modDocRef.collection('notes_chunks').doc(`chunk_${i}`);
        const chunkData = sanitizeForFirestore({
          chunkIndex: i,
          totalChunks: noteChunks.length,
          notes: noteChunks[i]
        });
        chunkData.updatedAt = window.firebase.firestore.FieldValue.serverTimestamp();
        batch.set(chunkRef, chunkData);
      }

      const chunkTrackingKey = `pedia_firebase_chunks_${normalizedMod}`;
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
      console.error(`Push to Firestore error for module ${normalizedMod}:`, err);
      throw err;
    }
  }

  /**
   * Push current state (Profile + Active Module) to Firestore with serialized queue protection
   */
  async pushToFirestore(explicitState = null) {
    if (!this.user || !window.firebase || !window.firebase.firestore) {
      return { success: false, error: 'Non connecté à Google' };
    }

    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      this._pendingPush = true;
      this.updateStatus('offline', 'Hors-ligne — sync en attente');
      return { success: false, error: 'Hors-ligne', queued: true };
    }

    if (this.isApplyingRemoteSnapshot) {
      return { success: true, skipped: 'Receiving remote snapshot' };
    }

    if (!this._onlineListenerBound && typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
      this._onlineListenerBound = true;
      window.addEventListener('online', () => {
        if (this.user && this._pendingPush) {
          this._pendingPush = false;
          this.pushToFirestore().catch(() => {});
        }
      });
    }

    if (this.isPushing) {
      this._pendingPush = true;
      return { success: true, queued: true };
    }

    this.isPushing = true;
    this.updateStatus('syncing', 'Sauvegarde vers Google Cloud...');

    try {
      const activeModId = getActiveModuleId();
      await this.pushProfileToFirestore();
      const res = await this.pushModuleToFirestore(activeModId, explicitState);

      this.lastSyncedAt = Date.now().toString();
      localStorage.setItem('pedia_firebase_last_synced', this.lastSyncedAt);

      const notesCount = res?.notesCount || 0;
      this.updateStatus('synced', `Enregistré : Profil & ${notesCount} note${notesCount > 1 ? 's' : ''} sauvegardée${notesCount > 1 ? 's' : ''} sur Google Cloud`);
      return { success: true };
    } catch (err) {
      console.error('Push to Firestore error:', err);
      const friendly = this.getFriendlyFirestoreError(err);
      this.updateStatus('error', friendly);
      return { success: false, error: friendly };
    } finally {
      this.isPushing = false;
      if (this._pendingPush) {
        this._pendingPush = false;
        this.pushToFirestore();
      }
    }
  }

  /**
   * Debounced automatic push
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
      this.autoPushTimer = null;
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
// Checks GitHub Releases for new APK versions, notifies the user, and triggers safe direct download.

const CURRENT_APP_VERSION = '1.9.4';
const GITHUB_REPO = 'lkmqji/qcm-p-diatrie';
const GITHUB_API_URL = `https://api.github.com/repos/${GITHUB_REPO}/releases/latest`;
const UPDATE_CHECK_INTERVAL_MS = 4 * 60 * 60 * 1000; // 4 hours auto-check cooldown
const UPDATE_FETCH_TIMEOUT_MS = 10000; // 10s network timeout
const LAST_CHECK_KEY = 'pedia_last_update_check_ts';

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

const SAFE_DATA_IMAGE_RE = /^data:image\/(png|jpe?g|gif|webp|avif);base64,[A-Za-z0-9+/=\s]+$/i;
const CAMEL_MEDICAL_WHITELIST_RE = /^(?:P[ée]diaDrill|DiGeorge|MacConkey|McBurney|McCune|DeQuervain|DeToni|VonWillebrand|UpToDate|PubMed|MedScape|BioM[ée]rieux|GlaxoSmithKline|JavaScript|TypeScript|GitHub|YouTube|WhatsApp|iPhone|iPad|iKb|Ig[AGMED]|sIgA|HbA1c|NaCl|CaCl2|KCl|MgSO4|NaHCO3|SpO2|PaO2|PaCO2|FiO2|pH|mEq|mOsm|kCal|mRNA|tRNA|cAMP|eGFR|hCG|tPA|vWF)$/i;
const CAMEL_MEDICAL_PREFIX_RE = /^(?:mc|mac|von|van|anti|auto|post|n[ée]o|neo|hypo|hyper|mono|poly|micro|macro|milli|kilo|nano|pico|immuno|neuro|cardio|h[ée]pato|n[ée]phro|pneumo|gastro|endo|h[ée]mo|h[ée]mato|onco|ortho|rhumato|gyn[ée]co|dermato|ophtalmo|psycho|pharmaco|physio|patho|staphylo|strepto|myco|ent[ée]ro|entero|c[ée]pha|fluoro|hydro|pseudo|intra|extra|sous|trans|inter|p[ée]ri|peri|para|sub|super|ultra|r[ée]tro|retro|m[ée]ta|meta|iso|allo|x[ée]no|p[ée]dia|bio|pub|med|git|you|whats|java|type|upTo)$/i;

function sanitizeUrl(url, { allowRelative = true, allowDataImage = false, allowedHosts = null } = {}) {
  if (typeof url !== 'string') return '';
  const cleaned = url.replace(/[\u0000-\u001F\u007F]/g, '').trim();
  if (!cleaned) return '';

  const lowerCompact = cleaned.replace(/\s+/g, '').toLowerCase();

  // Reject dangerous schemes explicitly
  if (/^(?:javascript|vbscript|file|blob):/.test(lowerCompact)) {
    return '';
  }

  // Handle data: URIs strictly (opt-in raster base64 images only; never SVG/HTML)
  if (/^data:/i.test(lowerCompact)) {
    if (allowDataImage && SAFE_DATA_IMAGE_RE.test(cleaned)) {
      return cleaned;
    }
    return '';
  }

  // Reject protocol-relative URLs (//evil.com)
  if (cleaned.startsWith('//')) {
    return '';
  }

  // Handle relative paths (./, ../, / single-slash)
  if (cleaned.startsWith('./') || cleaned.startsWith('../') || cleaned.startsWith('/')) {
    if (!allowRelative) return '';
    return cleaned;
  }

  // Absolute HTTP(S) URLs
  if (/^https?:\/\//i.test(cleaned)) {
    try {
      const parsed = new URL(cleaned);
      if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
        return '';
      }
      if (Array.isArray(allowedHosts) && allowedHosts.length > 0) {
        if (parsed.protocol !== 'https:') return '';
        const host = parsed.hostname.toLowerCase();
        const isAllowed = allowedHosts.some(h => {
          const norm = String(h || '').trim().toLowerCase().replace(/^\.+/, '');
          return norm && (host === norm || host.endsWith('.' + norm));
        });
        if (!isAllowed) return '';
      }
      return cleaned;
    } catch {
      return '';
    }
  }

  return '';
}

function decodeSafeTextEntities(str) {
  if (!str || typeof str !== 'string' || !str.includes('&')) return str || '';
  return str
    .replace(/&nbsp;/gi, ' ')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&amp;/gi, '&');
}

function parseMarkdownInline(text) {
  if (!text) return '';
  const decoded = decodeSafeTextEntities(String(text));
  const clean = (typeof cleanLatexMath === 'function' ? cleanLatexMath(decoded) : decoded)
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

  const decodedRaw = decodeSafeTextEntities(raw);
  let text = typeof cleanLatexMath === 'function' ? cleanLatexMath(decodedRaw) : decodedRaw.trim();
  text = text.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u200B-\u200D\uFEFF]/g, '');
  text = text.replace(/([^\n\r])\s*([➢⁃•►▶✔✓])\s*/g, '$1\n$2 ');
  text = text.replace(/[\u00a0\s]{3,}([A-ZÀÂÄÉÈÊËÎÏÔÖÙÛÜÇ0-9<])/g, '\n- $1');
  text = text.replace(/(https?:\/\/\S+)|([A-Za-zÀ-ÖØ-öø-ÿ0-9'-]*[a-zàâäéèêëîïôöùûüç]{3,})([A-ZÀÂÄÉÈÊËÎÏÔÖÙÛÜÇ][a-zàâäéèêëîïôöùûüç]{2,})/g, (match, urlPart, leftWord, rightWord) => {
    if (urlPart) return urlPart;
    const fullToken = `${leftWord}${rightWord}`;
    if (CAMEL_MEDICAL_WHITELIST_RE.test(fullToken) || CAMEL_MEDICAL_PREFIX_RE.test(leftWord)) {
      return match;
    }
    return `${leftWord}.\n\n${rightWord}`;
  });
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
  window.sanitizeUrl = sanitizeUrl;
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

function refreshLucide(container = null) {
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

function triggerMasteryConfetti() {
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

function isAnyModalOpen() {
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

function openModal(modalOrId, { initialFocusSelector = null, onClose = null, onKeyDown = null } = {}) {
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

function closeModal(modalOrId) {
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

function showAppToast(message, typeOrOptions = null, undoLabel = 'Annuler', durationMs = 4500) {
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

function isConfirmModalDanger() {
  return !!activeConfirmIsDanger;
}

function resolvePendingConfirmModal(accepted = false) {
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

function showAppConfirm(options = {}) {
  return showConfirmModal(options);
}


// --- src/state/appState.js ---
// ============================================================================
// État Global Partagé, Préférences de Lecture & Accès aux Jeux de Données
// ============================================================================

const THEME_STORAGE_KEY = 'pedia_theme';
const FONT_SIZE_STORAGE_KEY = 'pedia_font_size';
const CUSTOM_DAILY_GOAL_KEY = 'pedia_custom_daily_goal';
const QUICK_GESTURES_STORAGE_KEY = 'pedia_quick_gestures_enabled';

function loadReadingPrefs() {
  let theme = 'dark';
  let fontSize = 'md';
  try {
    if (typeof localStorage !== 'undefined') {
      const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
      if (savedTheme === 'light' || savedTheme === 'dark') theme = savedTheme;
      const savedSize = localStorage.getItem(FONT_SIZE_STORAGE_KEY);
      if (savedSize === 'sm' || savedSize === 'md' || savedSize === 'lg') fontSize = savedSize;
    }
  } catch {}
  return { theme, fontSize, zenMode: false };
}

function loadCustomDailyGoal() {
  try {
    if (typeof localStorage === 'undefined') return null;
    const raw = Number(localStorage.getItem(CUSTOM_DAILY_GOAL_KEY) || 0);
    return (Number.isFinite(raw) && raw > 0) ? Math.round(raw) : null;
  } catch {
    return null;
  }
}

function loadQuickGesturesEnabled() {
  try {
    if (typeof localStorage === 'undefined') return true;
    const raw = localStorage.getItem(QUICK_GESTURES_STORAGE_KEY);
    return raw !== 'false';
  } catch {
    return true;
  }
}

function getDatasetForModule(moduleId) {
  const modId = normalizeModuleId(moduleId || getActiveModuleId());
  if (typeof window !== 'undefined') {
    if (window.MODULE_DATASETS && window.MODULE_DATASETS[modId]) {
      const ds = window.MODULE_DATASETS[modId];
      return {
        questions: Array.isArray(ds.questions) ? ds.questions : [],
        chapters: Array.isArray(ds.chapters) ? ds.chapters : []
      };
    }
    if (modId === 'psychiatrie' && window.PSY_QUESTIONS && window.PSY_CHAPTERS) {
      return {
        questions: window.PSY_QUESTIONS,
        chapters: window.PSY_CHAPTERS
      };
    }
    if (modId === 'gynecologie_5' && window.GYNECO_QUESTIONS && window.GYNECO_CHAPTERS) {
      return {
        questions: window.GYNECO_QUESTIONS,
        chapters: window.GYNECO_CHAPTERS
      };
    }
    return {
      questions: window.PEDIA_QUESTIONS || [],
      chapters: window.PEDIA_CHAPTERS || []
    };
  }
  return { questions: [], chapters: [] };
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
  eliminatedOptionIds: new Set(),
  isEvaluating: false,
  currentView: 'dashboard',
  answeredHistory: [],
  historyCursor: -1,
  isCurrentQuestionAnswered: false,
  isClinicalAccordionOpen: false,
  isClinicalRunActive: false,
  clinicalRunState: null,
  sessionStats: { answered: 0, correct: 0 },
  readingPrefs: loadReadingPrefs(),
  customDailyGoal: loadCustomDailyGoal(),
  quickGesturesEnabled: loadQuickGesturesEnabled(),
  aiExplanationsCache: {},
  arenaChatHistory: [],
  questionChatHistories: {},
  chatContextQuestionOverride: null,
  queueEngine: null,
  firebaseSyncService: null,
  switchViewHandler: null,
  switchModuleHandler: null
};

const queueEngine = new QueueEngine(appState.allQuestions, appState.allChapters);
appState.queueEngine = queueEngine;

function resetArenaSessionState() {
  appState.currentQuestion = null;
  appState.selectedOptionIds.clear();
  appState.eliminatedOptionIds.clear();
  appState.isEvaluating = false;
  appState.answeredHistory = [];
  appState.historyCursor = -1;
  appState.isCurrentQuestionAnswered = false;
  appState.isClinicalAccordionOpen = false;
  appState.isClinicalRunActive = false;
  appState.clinicalRunState = null;
  appState.arenaChatHistory = [];
  appState.chatContextQuestionOverride = null;
  appState.sessionStats = { answered: 0, correct: 0 };
}

function getReadingPrefs() {
  return { ...appState.readingPrefs };
}

function applyReadingPrefs() {
  const { theme, fontSize, zenMode } = appState.readingPrefs || loadReadingPrefs();
  if (typeof document === 'undefined') return;

  const root = document.documentElement;
  if (root) {
    root.dataset.theme = theme === 'light' ? 'light' : 'dark';
    root.dataset.fontSize = (fontSize === 'sm' || fontSize === 'lg') ? fontSize : 'md';
  }
  if (document.body) {
    document.body.classList.toggle('arena-zen-mode', Boolean(zenMode));
  }
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) {
    themeMeta.setAttribute('content', theme === 'light' ? '#f4f7fb' : '#070b14');
  }
  const themeSelect = document.getElementById('settings-theme-select');
  if (themeSelect) themeSelect.value = theme === 'light' ? 'light' : 'dark';
  const fontSelect = document.getElementById('settings-font-size-select');
  if (fontSelect) fontSelect.value = (fontSize === 'sm' || fontSize === 'lg') ? fontSize : 'md';
}

function setReadingPrefs(partial = {}) {
  if (!partial || typeof partial !== 'object') return getReadingPrefs();
  if (partial.theme === 'light' || partial.theme === 'dark') {
    appState.readingPrefs.theme = partial.theme;
    try { localStorage.setItem(THEME_STORAGE_KEY, partial.theme); } catch {}
  }
  if (partial.fontSize === 'sm' || partial.fontSize === 'md' || partial.fontSize === 'lg') {
    appState.readingPrefs.fontSize = partial.fontSize;
    try { localStorage.setItem(FONT_SIZE_STORAGE_KEY, partial.fontSize); } catch {}
  }
  if (typeof partial.zenMode === 'boolean') {
    appState.readingPrefs.zenMode = partial.zenMode;
  }
  applyReadingPrefs();
  return getReadingPrefs();
}

function getCustomDailyGoal() {
  return appState.customDailyGoal;
}

function setCustomDailyGoal(goal) {
  const num = Number(goal);
  const clean = (Number.isFinite(num) && num > 0) ? Math.min(2000, Math.round(num)) : null;
  appState.customDailyGoal = clean;
  try {
    if (clean) {
      localStorage.setItem(CUSTOM_DAILY_GOAL_KEY, String(clean));
    } else {
      localStorage.removeItem(CUSTOM_DAILY_GOAL_KEY);
    }
  } catch {}
  return clean;
}

function isQuickGesturesEnabled() {
  if (typeof appState.quickGesturesEnabled === 'boolean') {
    return appState.quickGesturesEnabled;
  }
  return loadQuickGesturesEnabled();
}

function setQuickGesturesEnabled(enabled) {
  const clean = enabled !== false && enabled !== 'false';
  appState.quickGesturesEnabled = clean;
  try {
    localStorage.setItem(QUICK_GESTURES_STORAGE_KEY, clean ? 'true' : 'false');
  } catch {}
  if (typeof document !== 'undefined') {
    const btn = document.getElementById('btn-toggle-quick-gestures');
    const badge = document.getElementById('settings-quick-gestures-badge');
    if (btn) {
      btn.classList.toggle('is-active', clean);
      btn.setAttribute('aria-pressed', clean ? 'true' : 'false');
      const labelEl = btn.querySelector?.('[data-quick-gestures-label]');
      if (labelEl) {
        labelEl.textContent = clean
          ? 'Gestes rapides activés (Cliquer pour désactiver)'
          : 'Gestes rapides désactivés (Cliquer pour activer)';
      }
    }
    if (badge) {
      badge.textContent = clean ? 'Activés' : 'Désactivés';
      badge.classList.toggle('is-disabled', !clean);
    }
  }
  return clean;
}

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
    const entry = appState.answeredHistory[appState.historyCursor];
    if (entry.type === 'clinical_case' && Array.isArray(entry.subQuestions) && entry.subQuestions.length > 0) {
      const idx = Math.max(0, Math.min(entry.activeSubIndex || 0, entry.subQuestions.length - 1));
      return entry.subQuestions[idx] || entry.question;
    }
    return entry.question;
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
    confirm: document.getElementById('modal-app-confirm'),
    searchBank: document.getElementById('modal-search-bank'),
    examSim: document.getElementById('modal-exam-sim'),
    shortcuts: document.getElementById('modal-shortcuts')
  };
}

if (typeof window !== 'undefined') {
  window.applyReadingPrefs = applyReadingPrefs;
  window.navigateToView = navigateToView;
  window.setQuickGesturesEnabled = setQuickGesturesEnabled;
}
applyReadingPrefs();


// --- src/utils/selectionTranslator.js ---
// ============================================================================
// Bulle Flottante de Traduction Instantanée au Surlignage (Desktop & Mobile)
// ============================================================================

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
function hasActiveTextSelection() {
  if (typeof window === 'undefined' || typeof window.getSelection !== 'function') return false;
  const sel = window.getSelection();
  return Boolean(sel && !sel.isCollapsed && String(sel.toString() || '').trim().length > 0);
}

function clearBrowserTextSelection() {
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
function isPointStrictlyOverTextGlyph(clientX, clientY, target) {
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

function isSelectionTranslatePopoverOpen() {
  return Boolean(translatorState.isOpen && popoverEl && popoverEl.style.display !== 'none');
}

function closeSelectionTranslatePopover({ clearSelection = false } = {}) {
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
    aiBoxHtml = `
      <div class="translate-ai-explain-box is-error">
        <div class="translate-error-msg">
          ${escapeHtml(translatorState.aiErrorMessage || 'Analyse médicale IA momentanément indisponible.')}
        </div>
        <button type="button" class="btn-translate-open-settings" data-translate-action="explain-ai">Réessayer</button>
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
    translatorState.errorMessage = summarizeGeminiError(err);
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
    translatorState.aiErrorMessage = summarizeGeminiError(err);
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
    if (typeof window !== 'undefined' && typeof window.openSettingsModal === 'function') {
      window.openSettingsModal();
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

function initSelectionTranslator() {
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


// --- src/utils/quickGestures.js ---
// ============================================================================
// Gestes Rapides Souris & Tactile (Double-appui option + Double-clic Navigation)
// ============================================================================

const EXCLUDED_GESTURE_SELECTORS = [
  'button',
  'a',
  'input',
  'textarea',
  'select',
  'label',
  'summary',
  '[contenteditable="true"]',
  '[role="button"]',
  '.btn-option-eliminate',
  '#arena-ai-chatbox',
  '#btn-arena-ai-chat',
  '#arena-personal-note-box',
  '.selection-translate-popover',
  '.medical-media-card',
  '.media-lightbox-overlay',
  '.arena-top-bar',
  '.arena-session-hud',
  '.clinical-run-bar',
  '.arena-actions-bar',
  '.clinical-sequential-stepper-wrap',
  '.modal-header',
  '.exam-sim-nav-panel',
  '.exam-sim-footer',
  '.exam-sim-header',
  '.exam-sim-case-stepper',
  '.exam-sim-media-row'
];

let quickGesturesInitialized = false;
let quickGestureCallbacks = {};
const QUESTION_TRANSITION_COOLDOWN_MS = 650;
let lastQuestionTransitionAt = 0;
let activeLeftTracker = null;
let activeRightTracker = null;

/**
 * Marks the start of a question transition cooldown so accidental double-clicks
 * or Enter presses immediately after a question change cannot auto-validate.
 */
function markQuestionTransition(now = Date.now()) {
  const safeNow = Number.isFinite(Number(now)) ? Number(now) : Date.now();
  lastQuestionTransitionAt = safeNow;
  activeLeftTracker?.reset();
  activeRightTracker?.reset();
  return lastQuestionTransitionAt;
}

/**
 * Clears any active question transition cooldown (useful on view exit or tests).
 */
function resetQuestionTransitionCooldown() {
  lastQuestionTransitionAt = 0;
}

/**
 * Returns true while within the post-transition latency window (< cooldownMs).
 */
function isQuestionTransitionCooldownActive(
  cooldownMs = QUESTION_TRANSITION_COOLDOWN_MS,
  now = Date.now()
) {
  if (!lastQuestionTransitionAt || cooldownMs <= 0) return false;
  const safeNow = Number.isFinite(Number(now)) ? Number(now) : Date.now();
  const elapsed = safeNow - lastQuestionTransitionAt;
  return elapsed >= 0 && elapsed < cooldownMs;
}

/**
 * Evaluates a pointer click on a QCM option against the post-transition cooldown
 * and double-tap detector:
 * - 'ignore': trailing double-click (detail >= 2) landed during cooldown -> skip toggle & submit.
 * - 'double': confirmed double-tap outside cooldown -> ensure selected & submit.
 * - 'single': normal single tap -> toggle selection only.
 */
function evaluateOptionTapAction({
  tracker,
  key,
  x = 0,
  y = 0,
  detail = 1,
  wasDrag = false,
  quickGesturesEnabled = true,
  cooldownMs = QUESTION_TRANSITION_COOLDOWN_MS,
  now = Date.now()
} = {}) {
  if (isQuestionTransitionCooldownActive(cooldownMs, now)) {
    tracker?.reset();
    if (Number(detail) >= 2) {
      return 'ignore';
    }
    return 'single';
  }

  if (quickGesturesEnabled && !wasDrag) {
    const isDoubleTap = Boolean(tracker?.register(key, x, y, now)) || Number(detail) === 2;
    if (isDoubleTap) {
      tracker?.reset();
      return 'double';
    }
  } else if (wasDrag) {
    tracker?.reset();
  }

  return 'single';
}

/**
 * Pure double-tap / double-click detector based on target key, time delta, and pointer distance.
 */
function createDoubleTapTracker({ maxDelayMs = 340, maxDistPx = 28 } = {}) {
  let lastTap = null;

  return {
    register(key, x = 0, y = 0, now = Date.now()) {
      const safeKey = key === undefined || key === null ? '' : String(key);
      const safeX = Number.isFinite(Number(x)) ? Number(x) : 0;
      const safeY = Number.isFinite(Number(y)) ? Number(y) : 0;

      if (
        lastTap &&
        lastTap.key === safeKey &&
        (now - lastTap.time) <= maxDelayMs &&
        Math.hypot(safeX - lastTap.x, safeY - lastTap.y) <= maxDistPx
      ) {
        lastTap = null;
        return true;
      }

      lastTap = { key: safeKey, x: safeX, y: safeY, time: now };
      return false;
    },
    reset() {
      lastTap = null;
    }
  };
}

function normalizeEventElement(target) {
  if (!target) return null;
  if (target.nodeType === 3) return target.parentElement || null;
  return target;
}

function isGestureExcludedTarget(target, extraSelectors = []) {
  const el = normalizeEventElement(target);
  if (!el || typeof el.closest !== 'function') return true;
  if (EXCLUDED_GESTURE_SELECTORS.some(sel => Boolean(el.closest(sel)))) {
    return true;
  }
  if (Array.isArray(extraSelectors) && extraSelectors.length > 0) {
    if (extraSelectors.some(sel => Boolean(el.closest(sel)))) {
      return true;
    }
  }
  return false;
}

function isModalVisible(modalEl) {
  return Boolean(modalEl && modalEl.style && modalEl.style.display === 'flex');
}

function resolveQuickGestureContext(callbacks = quickGestureCallbacks) {
  if (!isQuickGesturesEnabled()) return null;

  const modals = getDomModals();
  if (isModalVisible(modals.confirm)) return null;

  if (typeof document !== 'undefined') {
    const lightbox = document.getElementById('media-lightbox-modal');
    if (isModalVisible(lightbox)) return null;
  }

  // 1. Error modal (#modal-error)
  if (isModalVisible(modals.error)) {
    return {
      id: 'error-modal',
      containerSelector: '#modal-error .modal-content',
      extraExcluded: [],
      next: () => callbacks.closeErrorModalAndContinue?.(),
      prev: () => {
        if (modals.error) closeModal(modals.error);
        callbacks.navigateToDistinctPreviousQuestion?.();
      }
    };
  }

  // 2. Clinical Case Summary modal (#modal-clinical-case-summary)
  if (isModalVisible(modals.clinicalSummary)) {
    return {
      id: 'clinical-summary-modal',
      containerSelector: '#modal-clinical-case-summary .modal-content',
      extraExcluded: [],
      next: () => {
        if (typeof window !== 'undefined') window.closeClinicalCaseSummaryModal?.();
      },
      prev: null
    };
  }

  // 3. Exam Simulator modal (#modal-exam-sim) in active phase
  if (isModalVisible(modals.examSim) && callbacks.isExamSimActive?.()) {
    return {
      id: 'exam-sim',
      containerSelector: '#modal-exam-sim .exam-sim-modal-card',
      extraExcluded: ['.exam-sim-option-item'],
      next: () => callbacks.examSimStep?.(1),
      prev: () => callbacks.examSimStep?.(-1)
    };
  }

  // Block gestures if any other modal or AI chatbox is open
  if (isAnyModalOpen()) return null;
  if (callbacks.isAiChatboxOpen?.()) return null;

  if (appState.currentView !== 'arena') return null;

  // 4. Arena History Review mode
  if (appState.historyCursor >= 0) {
    const histEntry = appState.answeredHistory[appState.historyCursor];
    return {
      id: 'arena-history',
      containerSelector: '#view-arena',
      extraExcluded: [],
      next: () => {
        if (
          histEntry?.type === 'clinical_case' &&
          Array.isArray(histEntry.subQuestions) &&
          (histEntry.activeSubIndex || 0) < histEntry.subQuestions.length - 1
        ) {
          if (typeof window !== 'undefined') window.navClinicalSequentialStep?.(1);
          return;
        }
        if (typeof window !== 'undefined') window.navigateHistoryNext?.();
      },
      prev: () => {
        if (
          histEntry?.type === 'clinical_case' &&
          (histEntry.activeSubIndex || 0) > 0
        ) {
          if (typeof window !== 'undefined') window.navClinicalSequentialStep?.(-1);
          return;
        }
        if (typeof window !== 'undefined') window.navigateHistoryPrev?.();
      }
    };
  }

  // 5. Clinical Case mode (Sequential before/after evaluation, and Scroll mode)
  if (appState.isClinicalRunActive && appState.clinicalRunState) {
    if (appState.clinicalRunState.mode === 'scroll') {
      return {
        id: 'clinical-scroll',
        containerSelector: '#view-arena',
        extraExcluded: ['[data-clinical-opt="true"]'],
        next: () => {
          if (typeof window !== 'undefined') window.navClinicalScrollStep?.(1);
        },
        prev: () => {
          if (typeof window !== 'undefined') window.navClinicalScrollStep?.(-1);
        }
      };
    }

    if (appState.clinicalRunState.mode !== 'sequential') return null;
    const subQ = appState.clinicalRunState.subQuestions?.[appState.clinicalRunState.currentIndex];
    const isEvaluated = Boolean(subQ && appState.clinicalRunState.cardEvaluations?.[subQ.uid]);
    const isLast = appState.clinicalRunState.currentIndex >= (appState.clinicalRunState.subQuestions?.length || 0) - 1;

    return {
      id: isEvaluated ? 'clinical-sequential-correction' : 'clinical-sequential',
      containerSelector: '#view-arena',
      extraExcluded: isEvaluated ? [] : ['.option-item'],
      next: () => {
        if (isEvaluated && isLast) {
          if (typeof window !== 'undefined') window.validateAllClinicalSubQuestions?.();
        } else if (typeof window !== 'undefined') {
          window.navClinicalSequentialStep?.(1);
        }
      },
      prev: () => {
        if (typeof window !== 'undefined') window.navClinicalSequentialStep?.(-1);
      }
    };
  }

  // 6. Standard Arena QCM / CROQ correction screen
  if (appState.isCurrentQuestionAnswered) {
    return {
      id: 'arena-correction',
      containerSelector: '#view-arena',
      extraExcluded: [],
      next: () => callbacks.loadNextArenaQuestion?.(),
      prev: () => callbacks.navigateToDistinctPreviousQuestion?.()
    };
  }

  // 7. Standard Arena unanswered question (allow Previous via double right-click; Next disabled)
  return {
    id: 'arena-question',
    containerSelector: '#view-arena',
    extraExcluded: ['.option-item'],
    next: null,
    prev: () => callbacks.navigateToDistinctPreviousQuestion?.()
  };
}

function isTargetInsideContext(target, ctx) {
  if (!ctx || !ctx.containerSelector) return false;
  const el = normalizeEventElement(target);
  if (!el || typeof el.closest !== 'function') return false;
  return Boolean(el.closest(ctx.containerSelector));
}

function initQuickGestures(callbacks = {}) {
  quickGestureCallbacks = { ...quickGestureCallbacks, ...(callbacks || {}) };
  if (quickGesturesInitialized || typeof document === 'undefined' || typeof document.addEventListener !== 'function') {
    return;
  }
  quickGesturesInitialized = true;

  const rightTracker = createDoubleTapTracker({ maxDelayMs: 480, maxDistPx: 36 });
  const leftTracker = createDoubleTapTracker({ maxDelayMs: 480, maxDistPx: 36 });
  activeRightTracker = rightTracker;
  activeLeftTracker = leftTracker;
  let lastDownPos = null;

  const recordDown = (e) => {
    if (e && (e.button === undefined || e.button === 0)) {
      lastDownPos = { x: e.clientX || 0, y: e.clientY || 0 };
    }
  };
  document.addEventListener('pointerdown', recordDown);
  document.addEventListener('mousedown', recordDown);

  document.addEventListener('contextmenu', (e) => {
    if (hasActiveTextSelection()) {
      rightTracker.reset();
      return;
    }
    const ctx = resolveQuickGestureContext();
    if (!ctx || typeof ctx.prev !== 'function') return;
    if (!isTargetInsideContext(e.target, ctx)) return;
    if (isGestureExcludedTarget(e.target, ctx.extraExcluded)) return;

    e.preventDefault();
    if (rightTracker.register(ctx.id, e.clientX || 0, e.clientY || 0)) {
      closeSelectionTranslatePopover({ clearSelection: true });
      ctx.prev();
    }
  });

  document.addEventListener('click', (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;

    const x = e.clientX || 0;
    const y = e.clientY || 0;
    const wasDrag = Boolean(lastDownPos && Math.hypot(x - lastDownPos.x, y - lastDownPos.y) > 8);
    lastDownPos = null;
    if (wasDrag || hasActiveTextSelection()) {
      leftTracker.reset();
      return;
    }

    const ctx = resolveQuickGestureContext();
    if (!ctx || typeof ctx.next !== 'function') return;
    if (!isTargetInsideContext(e.target, ctx)) return;
    if (isGestureExcludedTarget(e.target, ctx.extraExcluded)) return;

    const isTrackedDouble = leftTracker.register(ctx.id, x, y);
    const isNativeDouble = e.detail === 2;
    if (isTrackedDouble || isNativeDouble) {
      leftTracker.reset();
      closeSelectionTranslatePopover({ clearSelection: true });
      ctx.next();
    }
  });
}


// --- src/views/dashboardView.js ---
// ============================================================================
// Dashboard, Sélecteur de Modules, Paramètres & Synchronisation Google UI
// ============================================================================

const DASH_ONBOARDING_DISMISSED_KEY = 'pedia_onboarding_dismissed';
const DASH_THEME_MODE_KEY = 'pedia_theme_mode';

let dashListenersBound = false;

function resolveSelectedTheme(rawMode) {
  if (rawMode === 'light' || rawMode === 'dark') {
    try { localStorage.setItem(DASH_THEME_MODE_KEY, rawMode); } catch {}
    return rawMode;
  }
  if (rawMode === 'system') {
    try { localStorage.setItem(DASH_THEME_MODE_KEY, 'system'); } catch {}
    const prefersLight = typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-color-scheme: light)').matches;
    return prefersLight ? 'light' : 'dark';
  }
  return getReadingPrefs().theme || 'dark';
}

function syncThemeToggleButton() {
  if (typeof document === 'undefined') return;
  const btn = document.getElementById('btn-toggle-theme');
  if (!btn) return;
  const currentTheme = getReadingPrefs().theme || 'dark';
  const isLight = currentTheme === 'light';
  btn.innerHTML = `<i data-lucide="${isLight ? 'moon' : 'sun'}"></i>`;
  btn.setAttribute('aria-label', isLight ? 'Passer au thème sombre clinique' : 'Passer au thème clair médical');
  btn.title = isLight ? 'Passer en thème sombre' : 'Passer en thème clair';
  refreshLucide(btn);
}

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
  updateDashboardOnboardingCard();

  const headerEl = typeof document !== 'undefined' ? document.querySelector?.('.app-header') : null;
  if (headerEl) refreshLucide(headerEl);
  const syncModalEl = typeof document !== 'undefined' ? document.getElementById('modal-sync') : null;
  if (syncModalEl) refreshLucide(syncModalEl);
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

  const autoDailyIterations = Math.ceil(Math.max(0, totalIterationsRequired) / daysLeft);
  const customGoal = typeof getCustomDailyGoal === 'function' ? getCustomDailyGoal() : null;
  const isCustomGoal = Boolean(customGoal && customGoal > 0);
  const dailyIterationsRequired = isCustomGoal ? customGoal : autoDailyIterations;

  return {
    examDateStr,
    shortFormattedDate: examDateStr,
    fullFormattedDate: cd.formattedDate || examDateStr,
    daysLeft: cd.hasDate ? (cd.isToday ? 0 : cd.daysRemaining) : null,
    effectiveDaysLeft: daysLeft,
    dailyIterationsRequired,
    autoDailyIterations,
    customDailyGoal: isCustomGoal ? customGoal : null,
    isCustomGoal,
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
  const jText = countdown.hasDate
    ? (countdown.isToday ? 'Jour J' : `J-${countdown.daysLeft}`)
    : (countdown.isCustomGoal ? 'Fixe' : 'Obj.');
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

  if (!dateStr || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    previewBadge.className = 'exam-countdown-preview-badge';
    previewText.textContent = 'Date non définie';
    return;
  }

  const now = new Date();
  const todayUtc = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const [yr, mo, dy] = dateStr.split('-').map(n => parseInt(n, 10));
  const examUtc = Date.UTC(yr, mo - 1, dy);
  const diffDays = Math.round((examUtc - todayUtc) / 86400000);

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

function updateAiServiceStatusUI(health = null) {
  const badge = document.getElementById('settings-ai-status-badge');
  const summary = document.getElementById('settings-ai-status-summary');
  if (!badge && !summary) return;

  if (!health) {
    if (badge) {
      badge.textContent = 'Vérification...';
      badge.className = 'ai-status-pill is-checking';
    }
    if (summary) {
      summary.textContent = 'Géré automatiquement côté serveur sécurisé — aucune clé API requise sur cet appareil.';
    }
    return;
  }

  if (health.ok) {
    if (badge) {
      badge.textContent = 'En ligne';
      badge.className = 'ai-status-pill is-online';
    }
    if (summary) {
      const modelTxt = health.activeModel ? ` • Modèle actif : ${health.activeModel}` : '';
      const poolTxt = health.keyCount > 1 ? ` • ${health.healthyKeyCount || health.keyCount}/${health.keyCount} slots actifs` : '';
      summary.textContent = `Service Cloud PédiaDrill opérationnel${modelTxt}${poolTxt}.`;
    }
  } else {
    if (badge) {
      badge.textContent = health.status === 'offline' ? 'Hors-ligne' : 'Indisponible';
      badge.className = 'ai-status-pill is-offline';
    }
    if (summary) {
      summary.textContent = health.detail || 'Service IA momentanément indisponible.';
    }
  }
}

function switchActiveModule(moduleId, fromRemote = false) {
  const mod = setActiveModuleId(moduleId);
  const nextDataset = getDatasetForModule(mod.id);

  // Lazy-load externalized module dataset if not yet in memory (Web / PWA / Capacitor)
  if (
    (!nextDataset || !Array.isArray(nextDataset.questions) || nextDataset.questions.length === 0) &&
    typeof window !== 'undefined' &&
    typeof window.ensureModuleDatasetLoaded === 'function'
  ) {
    if (typeof showAppToast === 'function') {
      showAppToast(`⏳ Chargement de la banque ${mod.title}...`, { duration: 2200 });
    }
    window.ensureModuleDatasetLoaded(mod.id).then((loaded) => {
      if (loaded) {
        switchActiveModule(mod.id, fromRemote);
      } else if (typeof showAppToast === 'function') {
        showAppToast(`Impossible de charger le module ${mod.title} hors-ligne.`, { type: 'error' });
      }
    });
    return;
  }

  // Module switch hygiene: reset active Arena/clinical/chat session state cleanly
  resetArenaSessionState();
  const arenaChatbox = typeof document !== 'undefined' ? document.getElementById('arena-ai-chatbox') : null;
  const arenaAiBtn = typeof document !== 'undefined' ? document.getElementById('btn-arena-ai-chat') : null;
  if (arenaChatbox) arenaChatbox.style.display = 'none';
  if (arenaAiBtn) arenaAiBtn.classList.remove('is-active');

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

  const headerSubtitle = typeof document !== 'undefined' ? document.querySelector?.('.brand-subtitle') : null;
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
      <div class="year-accordion-item ${isOpen ? 'open' : ''} ${hasActive ? 'has-active' : ''}" data-year-id="${escapeHtml(String(y.id))}">
        <button type="button" class="year-accordion-trigger" data-year-toggle="${escapeHtml(String(y.id))}" aria-expanded="${isOpen ? 'true' : 'false'}">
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
          <div class="module-card available ${isActive ? 'active' : ''}" role="button" tabindex="0" aria-pressed="${isActive ? 'true' : 'false'}" data-module-select="${escapeHtml(m.id)}" title="Module actif et disponible">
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
          <div class="module-card skeleton-disabled" role="button" tabindex="0" aria-disabled="true" data-module-locked="${escapeHtml(m.id)}" data-module-title="${escapeHtml(m.title)}" title="Module en cours de numérisation (QCM à venir)">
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
      if (item) {
        const nowOpen = item.classList.toggle('open');
        trigger.setAttribute('aria-expanded', nowOpen ? 'true' : 'false');
        refreshLucide(item);
      }
    };
  });

  container.querySelectorAll('[data-module-select]').forEach(card => {
    const activateModule = (e) => {
      e.preventDefault();
      const modId = card.getAttribute('data-module-select');
      try {
        switchActiveModule(modId);
      } catch (err) {
        showAppToast(err.message, { type: 'error' });
      }
    };
    card.onclick = activateModule;
    card.onkeydown = (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        activateModule(e);
      }
    };
  });

  container.querySelectorAll('[data-module-locked]').forEach(card => {
    const notifyLocked = (e) => {
      e.preventDefault();
      const modTitle = card.getAttribute('data-module-title') || 'Ce module';
      card.classList.remove('module-shake');
      void card.offsetWidth;
      card.classList.add('module-shake');
      const availText = availableModuleNames.length > 0 ? availableModuleNames.join(', ') : 'Pédiatrie';
      showAppToast(`🔒 ${modTitle} : questions en cours de numérisation. Disponibles : ${availText}.`);
    };
    card.onclick = notifyLocked;
    card.onkeydown = (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        notifyLocked(e);
      }
    };
  });

  refreshLucide(container);
}

const COMPACT_MODULE_LABELS = {
  pediatrie: 'Pédiatrie',
  locomoteur_5: 'Locomoteur',
  gynecologie_5: 'Gynéco-Obst.',
  urologie_nephro_5: 'Uro-Néphro',
  endocrinologie_5: 'Endocrino',
  psychiatrie: 'Psychiatrie'
};

function getCompactModuleLabel(mod) {
  if (!mod) return '';
  if (COMPACT_MODULE_LABELS[mod.id]) return COMPACT_MODULE_LABELS[mod.id];
  return String(mod.title || '')
    .split('&')[0]
    .split('(')[0]
    .split(' - ')[0]
    .trim();
}

function renderDashboardExamBanner(countdown, _metrics) {
  const container = document.getElementById('dashboard-exam-banner-container');
  if (!container) return;

  const activeMod = getActiveModule();
  const activeModId = getActiveModuleId();
  const modTitle = activeMod ? activeMod.title : 'Pédiatrie';
  const activeYearNumber = activeMod ? (activeMod.yearNumber || 5) : 5;
  const yearTitle = `${activeYearNumber}ème Année`;

  const activeYearData = getAllYearsWithModules().find(y => y.year === activeYearNumber);
  const yearModules = activeYearData ? activeYearData.modules : [];

  let dateText = '';
  if (countdown.hasDate) {
    const daysInfo = countdown.isToday ? '• Jour J !' : (countdown.isExpired ? '• Passé' : `• J-${countdown.daysLeft}`);
    dateText = `Date d'examen : <strong>${escapeHtml(countdown.fullFormattedDate)}</strong> <span class="header-date-badge">${daysInfo}</span>`;
  } else if (countdown.isCustomGoal) {
    dateText = `Objectif fixe : <strong>${formatNumber(countdown.customDailyGoal)} QCM/j</strong> • <em>Définir la date d'examen</em>`;
  } else {
    dateText = `Aucune date d'examen définie • <em>Cliquer pour fixer la date</em>`;
  }

  const pillsHtml = yearModules.map(m => {
    const isActive = m.id === activeModId;
    const isAvailable = Boolean(m.available);
    const shortLabel = getCompactModuleLabel(m);
    const titleAttr = isAvailable
      ? `Activer le module ${m.title}`
      : `${m.title} — En cours de numérisation`;
    return `
      <button type="button" class="dash-mod-pill ${isActive ? 'active' : ''}${isAvailable ? '' : ' is-unavailable'}" data-dash-module="${escapeHtml(m.id)}" aria-pressed="${isActive ? 'true' : 'false'}" ${isAvailable ? '' : 'disabled aria-disabled="true"'} title="${escapeHtml(titleAttr)}">
        <span>${escapeHtml(shortLabel)}</span>
      </button>
    `;
  }).join('');

  container.innerHTML = `
    <div class="dashboard-module-header is-non-nested">
      <div class="module-header-left">
        <div class="module-header-title-row">
          <i data-lucide="book-open" class="module-header-icon"></i>
          <h2 class="module-header-name">${escapeHtml(modTitle)}</h2>
          <span class="module-header-year-pill">${escapeHtml(yearTitle)}</span>
        </div>
        <button type="button" class="module-header-date-sub" id="btn-banner-open-settings" style="background:none;border:none;padding:2px 0;text-align:left;cursor:pointer;font:inherit;color:inherit;" title="Modifier la date d'examen ou l'objectif quotidien">
          <i data-lucide="calendar" style="width:13px;height:13px;color:var(--text-dim);flex-shrink:0;"></i>
          <span class="module-header-date-text">${dateText}</span>
        </button>
      </div>
      <div class="module-header-right">
        <div class="dashboard-module-pills" id="dashboard-module-pills" role="group" aria-label="Changer de module actif">
          ${pillsHtml}
        </div>
        <button type="button" class="btn-change-module-pill" id="btn-open-module-catalog" title="Ouvrir le cursus complet (1ère à 6ème année) et les paramètres">
          <i data-lucide="sliders-horizontal" style="width:13px;height:13px;"></i>
          <span>Cursus</span>
        </button>
      </div>
    </div>
  `;

  const dateBtn = document.getElementById('btn-banner-open-settings');
  if (dateBtn) {
    dateBtn.onclick = () => {
      openSettingsModal({ focusSelector: '#settings-exam-date' });
    };
  }

  const catalogBtn = document.getElementById('btn-open-module-catalog');
  if (catalogBtn) {
    catalogBtn.onclick = () => {
      openSettingsModal();
    };
  }

  const pillsWrap = document.getElementById('dashboard-module-pills');
  if (pillsWrap && typeof pillsWrap.querySelectorAll === 'function') {
    pillsWrap.querySelectorAll('[data-dash-module]:not([disabled])').forEach(btn => {
      btn.onclick = () => {
        const targetId = btn.getAttribute('data-dash-module');
        if (!targetId || targetId === getActiveModuleId()) return;
        try {
          switchActiveModule(targetId);
        } catch (err) {
          showAppToast(err.message || 'Impossible de changer de module.', { type: 'error' });
        }
      };
    });
  }

  refreshLucide(container);
}

function updateDashboardOnboardingCard() {
  const card = document.getElementById('dashboard-onboarding-card');
  if (!card) return;

  let dismissed = false;
  try {
    dismissed = typeof localStorage !== 'undefined' && localStorage.getItem(DASH_ONBOARDING_DISMISSED_KEY) === '1';
  } catch {}

  const hasExamDate = Boolean(getExamDate());
  const isGoogleSignedIn = Boolean(appState.firebaseSyncService && appState.firebaseSyncService.user);

  const allComplete = hasExamDate && isGoogleSignedIn;
  if (dismissed || allComplete) {
    card.style.display = 'none';
    return;
  }

  card.style.display = 'flex';

  const applyStepState = (id, done, doneLabel, todoLabel) => {
    const btn = document.getElementById(id);
    if (!btn) return;
    btn.classList.toggle('is-done', done);
    btn.setAttribute('aria-pressed', done ? 'true' : 'false');
    const span = btn.querySelector?.('span');
    if (span) {
      span.textContent = done ? `✓ ${doneLabel}` : todoLabel;
    }
  };

  applyStepState('btn-onboard-exam-date', hasExamDate, "Date d'examen configurée", "Fixer la date d'examen");
  applyStepState('btn-onboard-sync', isGoogleSignedIn, 'Google Cloud connecté', 'Synchroniser Google Cloud');
}

function updateDashboardDrillModes(metrics = null) {
  const container = document.getElementById('dashboard-drill-modes');
  const counts = typeof queueEngine.getDrillModeCounts === 'function'
    ? queueEngine.getDrillModeCounts()
    : { all: metrics?.queueLength || 0, mistakes: 0, flagged: 0, clinical: 0, croq: 0, unseen: 0 };
  const activeMode = queueEngine.activeDrillMode || 'all';

  if (container && typeof container.querySelectorAll === 'function') {
    const pills = container.querySelectorAll('.drill-mode-pill[data-mode]');
    pills.forEach(pill => {
      const mode = pill.getAttribute('data-mode');
      const count = counts[mode] || 0;
      const isActive = mode === activeMode;
      pill.classList.toggle('active', isActive);
      pill.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      pill.classList.toggle('is-empty', mode !== 'all' && count === 0);

      const countEl = pill.querySelector?.(`[data-mode-count="${mode}"]`) || pill.querySelector?.('.drill-mode-count');
      if (countEl) {
        countEl.textContent = formatNumber(count);
      }
    });
  }

  return counts;
}

function updateDashboardPrimaryCta(metrics = null, modeCounts = null) {
  const ctaBtn = document.getElementById('btn-start-random') || document.getElementById('btn-launch-arena');
  if (!ctaBtn) return;
  const labelSpan = ctaBtn.querySelector?.('span');
  if (!labelSpan) return;

  const m = metrics || queueEngine.getDashboardMetrics();
  const activeMode = queueEngine.activeDrillMode || 'all';
  const totalChaps = Array.isArray(appState.allChapters) ? appState.allChapters.length : 0;
  const isFilteredChaps = m.selectedChaptersCount > 0 && m.selectedChaptersCount < totalChaps;
  const hasModeCount = activeMode !== 'all' && activeMode !== 'custom' && modeCounts && typeof modeCounts[activeMode] === 'number';
  const qCount = hasModeCount
    ? modeCounts[activeMode]
    : (Array.isArray(queueEngine.queue) ? queueEngine.queue.length : (m.queueLength || 0));
  const formattedCount = formatNumber(qCount);

  if (qCount === 0) {
    if (activeMode !== 'all') {
      const fallbackTotal = modeCounts ? (modeCounts.all || 0) : m.remainingDistinctQuestions;
      labelSpan.textContent = fallbackTotal > 0
        ? `Aucune question dans ce filtre (0 Q)`
        : `Programme maîtrisé ! (0 Q)`;
    } else {
      labelSpan.textContent = `Programme maîtrisé ! (0 Q)`;
    }
    return;
  }

  switch (activeMode) {
    case 'mistakes':
      labelSpan.textContent = `Driller mes fautes (${formattedCount} Q)`;
      break;
    case 'flagged':
      labelSpan.textContent = `Réviser mes favoris (${formattedCount} Q)`;
      break;
    case 'clinical':
      labelSpan.textContent = `Cas Cliniques (${formattedCount} Q)`;
      break;
    case 'croq':
      labelSpan.textContent = `Entraînement CROQ (${formattedCount} Q)`;
      break;
    case 'unseen':
      labelSpan.textContent = `Questions inédites (${formattedCount} Q)`;
      break;
    case 'custom':
      labelSpan.textContent = `Driller ma sélection (${formattedCount} Q)`;
      break;
    default:
      labelSpan.textContent = isFilteredChaps
        ? `Driller ${m.selectedChaptersCount} cours sélectionné${m.selectedChaptersCount > 1 ? 's' : ''} (${formattedCount} Q)`
        : `Lancer le Grand Mix (${formattedCount} Q)`;
      break;
  }
}

function setupDashboardEventListeners() {
  if (dashListenersBound || typeof document === 'undefined') return;
  dashListenersBound = true;

  // 1. Targeted drill mode pills
  const drillModesEl = document.getElementById('dashboard-drill-modes');
  if (drillModesEl) {
    drillModesEl.onclick = (e) => {
      const pill = e.target && typeof e.target.closest === 'function'
        ? e.target.closest('.drill-mode-pill[data-mode]')
        : null;
      if (!pill) return;
      const mode = pill.getAttribute('data-mode');
      if (!mode) return;

      const counts = typeof queueEngine.getDrillModeCounts === 'function'
        ? queueEngine.getDrillModeCounts()
        : null;
      if (mode !== 'all' && counts && (counts[mode] || 0) === 0) {
        const emptyMessages = {
          mistakes: 'Aucune question en erreur active dans les cours sélectionnés.',
          flagged: 'Aucune question épinglée (À revoir) dans les cours sélectionnés.',
          clinical: 'Aucun cas clinique restant dans les cours sélectionnés.',
          croq: 'Aucune question CROQ restante dans les cours sélectionnés.',
          unseen: 'Toutes les questions de votre sélection ont déjà été vues !'
        };
        showAppToast(emptyMessages[mode] || 'Aucune question disponible pour ce mode.', { type: 'info' });
        return;
      }

      queueEngine.initSession(queueEngine.selectedChapterIds, { mode, preserveTimestamp: true });
      updateDashboardUI();
      appState.firebaseSyncService?.triggerAutoPush?.();
    };
  }

  // 2. Onboarding checklist actions
  const btnOnboardExam = document.getElementById('btn-onboard-exam-date');
  if (btnOnboardExam) {
    btnOnboardExam.onclick = () => openSettingsModal({ focusSelector: '#settings-exam-date' });
  }
  const btnOnboardSync = document.getElementById('btn-onboard-sync');
  if (btnOnboardSync) {
    btnOnboardSync.onclick = () => {
      if (typeof window !== 'undefined' && typeof window.openSyncModal === 'function') {
        window.openSyncModal();
      } else {
        const modals = getDomModals();
        if (modals.sync) openModal(modals.sync);
      }
    };
  }
  const btnDismissOnboarding = document.getElementById('btn-dismiss-onboarding');
  if (btnDismissOnboarding) {
    btnDismissOnboarding.onclick = () => {
      try { localStorage.setItem(DASH_ONBOARDING_DISMISSED_KEY, '1'); } catch {}
      const card = document.getElementById('dashboard-onboarding-card');
      if (card) card.style.display = 'none';
    };
  }

  // 3. Clickable Dashboard Sub-Stats deep links
  const btnStatMistakes = document.getElementById('btn-dash-stat-mistakes');
  if (btnStatMistakes) {
    btnStatMistakes.onclick = () => {
      if (typeof setNotebookStatusFilter === 'function') {
        setNotebookStatusFilter('unmastered');
      }
      navigateToView('notebook');
    };
  }
  const btnStatMastered = document.getElementById('btn-dash-stat-mastered');
  if (btnStatMastered) {
    btnStatMastered.onclick = () => navigateToView('stats');
  }
  const btnStatAssimilation = document.getElementById('btn-dash-stat-assimilation');
  if (btnStatAssimilation) {
    btnStatAssimilation.onclick = () => navigateToView('stats');
  }

  // 4. Settings live controls (theme, font-size, daily goal mode, reset progress)
  const themeSelect = document.getElementById('settings-theme-select');
  if (themeSelect) {
    themeSelect.onchange = (e) => {
      const resolved = resolveSelectedTheme(e.target.value);
      setReadingPrefs({ theme: resolved });
      syncThemeToggleButton();
    };
  }

  const fontSizeSelect = document.getElementById('settings-font-size-select');
  if (fontSizeSelect) {
    fontSizeSelect.onchange = (e) => {
      setReadingPrefs({ fontSize: e.target.value });
    };
  }

  const dailyGoalModeSelect = document.getElementById('settings-daily-goal-mode');
  const dailyGoalValueInput = document.getElementById('settings-daily-goal-value');
  if (dailyGoalModeSelect) {
    dailyGoalModeSelect.onchange = (e) => {
      const isCustom = e.target.value === 'custom';
      if (dailyGoalValueInput) {
        dailyGoalValueInput.style.display = isCustom ? 'inline-block' : 'none';
        if (isCustom && (!dailyGoalValueInput.value || Number(dailyGoalValueInput.value) < 10)) {
          dailyGoalValueInput.value = String(getCustomDailyGoal() || 60);
        }
      }
    };
  }

  const btnResetProgress = document.getElementById('btn-settings-reset-progress');
  if (btnResetProgress) {
    btnResetProgress.onclick = async () => {
      const activeMod = getActiveModule();
      const modTitle = activeMod ? activeMod.title : 'ce module';
      const confirmed = await showConfirmModal({
        title: `Réinitialiser ${modTitle} (2ème tour) ?`,
        message: `Toutes les progressions de maîtrise, fautes actives et reports du module ${modTitle} seront remis à zéro pour démarrer un 2ème tour complet. Votre Carnet de Raisonnement IA et votre historique d'étude sont conservés.`,
        confirmLabel: 'Réinitialiser le module',
        cancelLabel: 'Annuler',
        isDanger: true
      });
      if (!confirmed) return;

      queueEngine.resetSessionProgress();
      resetArenaSessionState();
      appState.firebaseSyncService?.triggerAutoPush?.(true);
      updateDashboardUI();
      updateArenaDailyBadge();
      updateModalLocalSummary();
      if (appState.currentView === 'arena') {
        loadNextArenaQuestion();
      } else if (appState.currentView === 'stats') {
        renderStatsUI();
      }
      const modals = getDomModals();
      if (modals.settings) closeModal(modals.settings);
      showAppToast(`🔄 Progression de ${modTitle} réinitialisée — bon 2ème tour !`, { type: 'success' });
    };
  }
}

function openSettingsModal(options = {}) {
  const testResultBox = document.getElementById('settings-ai-test-result');
  if (testResultBox) {
    testResultBox.style.display = 'none';
    testResultBox.innerHTML = '';
  }

  // Vérification légère non bloquante de l'état du service IA serveur (/api/ai)
  updateAiServiceStatusUI(null);
  if (geminiService && typeof geminiService.checkServiceHealth === 'function') {
    geminiService.checkServiceHealth()
      .then((health) => updateAiServiceStatusUI(health))
      .catch(() => updateAiServiceStatusUI({ ok: false, status: 'unavailable', detail: 'Service IA momentanément indisponible.' }));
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

  const prefs = getReadingPrefs();
  const themeSelect = document.getElementById('settings-theme-select');
  if (themeSelect) {
    let savedMode = prefs.theme || 'dark';
    try {
      if (typeof localStorage !== 'undefined' && localStorage.getItem(DASH_THEME_MODE_KEY) === 'system') {
        savedMode = 'system';
      }
    } catch {}
    themeSelect.value = savedMode;
  }

  const fontSizeSelect = document.getElementById('settings-font-size-select');
  if (fontSizeSelect) {
    fontSizeSelect.value = prefs.fontSize || 'md';
  }

  const customGoal = getCustomDailyGoal();
  const dailyGoalModeSelect = document.getElementById('settings-daily-goal-mode');
  const dailyGoalValueInput = document.getElementById('settings-daily-goal-value');
  if (dailyGoalModeSelect) {
    dailyGoalModeSelect.value = customGoal ? 'custom' : 'auto';
  }
  if (dailyGoalValueInput) {
    dailyGoalValueInput.value = String(customGoal || 60);
    dailyGoalValueInput.style.display = customGoal ? 'inline-block' : 'none';
  }

  setHighlightTranslateEnabled(isHighlightTranslateEnabled());
  setHighlightTranslateLang(getHighlightTranslateLang());
  setQuickGesturesEnabled(isQuickGesturesEnabled());

  updateActiveModuleBadge();
  renderModuleSelectorUI();

  const modals = getDomModals();
  if (modals.settings) {
    const focusSelector = options && typeof options.focusSelector === 'string' ? options.focusSelector : null;
    openModal(modals.settings, { initialFocusSelector: focusSelector });
    refreshLucide(modals.settings);
    if (focusSelector && typeof modals.settings.querySelector === 'function') {
      const targetEl = modals.settings.querySelector(focusSelector);
      if (targetEl && typeof targetEl.scrollIntoView === 'function') {
        try {
          targetEl.scrollIntoView({ block: 'center', behavior: 'auto' });
        } catch {}
      }
    }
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
    } else if (countdown.isCustomGoal) {
      badgeCountdown.textContent = `🎯 Objectif fixe : ${formatNumber(countdown.customDailyGoal)}/j`;
    } else {
      badgeCountdown.textContent = '⏳ Estimation par défaut (28 j)';
    }
  }

  renderDashboardExamBanner(countdown, metrics);
  updateDashboardOnboardingCard();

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
    if (countdown.isCustomGoal) {
      iterationsDescEl.textContent = countdown.hasDate
        ? `Objectif quotidien personnalisé (${formatNumber(countdown.customDailyGoal)} QCM/j) • Examen prévu le ${countdown.examDateStr}.`
        : `Objectif quotidien personnalisé (${formatNumber(countdown.customDailyGoal)} QCM/j).`;
    } else if (countdown.hasDate) {
      iterationsDescEl.textContent = `Réponses justes cumulées pour tout nettoyer (programme complet) avant le ${countdown.examDateStr}.`;
    } else {
      iterationsDescEl.textContent = `Estimation par défaut (28 j) — définissez votre date d'examen dans les paramètres pour une cadence exacte.`;
    }
  }

  const cadenceWrapEl = document.getElementById('metric-sub-target-cadence');
  if (cadenceWrapEl) {
    const subLabel = cadenceWrapEl.querySelector?.('.sub-target-label');
    if (subLabel) {
      subLabel.textContent = countdown.isCustomGoal ? 'OBJECTIF FIXE / JOUR' : 'À FAIRE PAR JOUR';
    }
    if (countdown.isCustomGoal) {
      cadenceWrapEl.title = `Objectif quotidien fixe défini dans les paramètres (${countdown.customDailyGoal} QCM/jour)`;
    } else if (countdown.hasDate) {
      cadenceWrapEl.title = `Cadence calculée automatiquement pour éliminer tous les QCM avant le ${countdown.examDateStr}`;
    } else {
      cadenceWrapEl.title = `Estimation par défaut sur 28 jours — définissez votre date d'examen dans les paramètres`;
    }
  }

  const chaptersBtnLabel = document.getElementById('btn-chapters-label');
  if (chaptersBtnLabel) {
    if (metrics.selectedChaptersCount === 0 || metrics.selectedChaptersCount === appState.allChapters.length) {
      chaptersBtnLabel.textContent = `Tous les cours (${appState.allChapters.length})`;
    } else {
      chaptersBtnLabel.textContent = `${metrics.selectedChaptersCount} cours sélectionné${metrics.selectedChaptersCount > 1 ? 's' : ''} (${metrics.queueLength} QCM en file)`;
    }
  }

  const modeCounts = updateDashboardDrillModes(metrics);
  updateDashboardPrimaryCta(metrics, modeCounts);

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

let clinicalDelegatedListenersBound = false;
let clinicalSummaryCounter = 0;

function clinicalEnsureDelegatedListeners() {
  if (clinicalDelegatedListenersBound || typeof document === 'undefined' || typeof document.addEventListener !== 'function') {
    return;
  }
  clinicalDelegatedListenersBound = true;

  const scrollOptionTapTracker = createDoubleTapTracker({ maxDelayMs: 480, maxDistPx: 36 });
  let scrollDownPos = null;
  const recordScrollOptDown = (e) => {
    if (e && (e.button === undefined || e.button === 0) && e.target?.closest?.('[data-clinical-opt="true"]')) {
      scrollDownPos = { x: e.clientX || 0, y: e.clientY || 0 };
    }
  };
  document.addEventListener('pointerdown', recordScrollOptDown);
  document.addEventListener('mousedown', recordScrollOptDown);

  document.addEventListener('click', (e) => {
    const target = e.target;
    if (!target || typeof target.closest !== 'function') return;

    const elimBtn = target.closest('[data-clinical-eliminate="true"]');
    if (elimBtn) {
      e.stopPropagation();
      const qIdx = parseInt(elimBtn.getAttribute('data-q-idx'), 10);
      const letter = elimBtn.getAttribute('data-letter');
      if (Number.isFinite(qIdx) && letter) {
        toggleClinicalScrollOptionElimination(qIdx, letter);
      }
      return;
    }

    const optEl = target.closest('[data-clinical-opt="true"]');
    if (optEl) {
      if (hasActiveTextSelection()) {
        scrollOptionTapTracker.reset();
        return;
      }
      const qIdx = parseInt(optEl.getAttribute('data-q-idx'), 10);
      const letter = optEl.getAttribute('data-letter');
      if (Number.isFinite(qIdx) && letter) {
        const x = e.clientX || 0;
        const y = e.clientY || 0;
        const wasDrag = Boolean(scrollDownPos && Math.hypot(x - scrollDownPos.x, y - scrollDownPos.y) > 8);
        scrollDownPos = null;

        const tapAction = evaluateOptionTapAction({
          tracker: scrollOptionTapTracker,
          key: `${qIdx}:${letter}`,
          x,
          y,
          detail: e.detail,
          wasDrag,
          quickGesturesEnabled: isQuickGesturesEnabled()
        });
        if (tapAction === 'ignore') {
          e.stopPropagation();
          return;
        }
        if (tapAction === 'double') {
          ensureClinicalScrollOptionSelected(qIdx, letter);
          closeSelectionTranslatePopover({ clearSelection: true });
          e.stopPropagation();
          window.validateClinicalCardSubQuestion(qIdx);
          return;
        }

        window.toggleClinicalScrollOption(qIdx, letter);
      }
      // Sync active card visual highlight in scroll mode
      if (Number.isFinite(qIdx) && appState.clinicalRunState?.mode === 'scroll') {
        appState.clinicalRunState.currentIndex = qIdx;
        document.querySelectorAll('.clinical-card.is-active-step').forEach(el => el.classList.remove('is-active-step'));
        document.getElementById(`clinical-card-${qIdx}`)?.classList?.add('is-active-step');
      }
      return;
    }

    const clickedCard = target.closest('.clinical-card');
    if (clickedCard && appState.clinicalRunState?.mode === 'scroll') {
      const m = String(clickedCard.id || '').match(/^clinical-card-(\d+)$/);
      if (m) {
        const cardIdx = parseInt(m[1], 10);
        if (Number.isFinite(cardIdx)) {
          appState.clinicalRunState.currentIndex = cardIdx;
          document.querySelectorAll('.clinical-card.is-active-step').forEach(el => el.classList.remove('is-active-step'));
          clickedCard.classList.add('is-active-step');
        }
      }
    }

    const actionEl = target.closest('[data-clinical-action]');
    if (!actionEl) return;

    const action = actionEl.getAttribute('data-clinical-action');
    if (action === 'seq-step') {
      const delta = parseInt(actionEl.getAttribute('data-delta'), 10) || 0;
      window.navClinicalSequentialStep(delta);
    } else if (action === 'gen-subq-ai') {
      const force = actionEl.getAttribute('data-force') === 'true';
      window.requestClinicalSubQuestionAiExplanation(force);
    } else if (action === 'gen-card-ai') {
      const qIdx = parseInt(actionEl.getAttribute('data-q-idx'), 10);
      const force = actionEl.getAttribute('data-force') === 'true';
      if (Number.isFinite(qIdx)) window.requestClinicalCardAiExplanation(qIdx, force);
    } else if (action === 'validate-card') {
      const qIdx = parseInt(actionEl.getAttribute('data-q-idx'), 10);
      if (Number.isFinite(qIdx)) window.validateClinicalCardSubQuestion(qIdx);
    } else if (action === 'validate-all') {
      window.validateAllClinicalSubQuestions();
    }
  });

  document.addEventListener('contextmenu', (e) => {
    if (hasActiveTextSelection()) return;
    const target = e.target;
    if (!target || typeof target.closest !== 'function') return;
    const optEl = target.closest('[data-clinical-opt="true"]');
    if (!optEl) return;
    e.preventDefault();
    e.stopPropagation();
    const qIdx = parseInt(optEl.getAttribute('data-q-idx'), 10);
    const letter = optEl.getAttribute('data-letter');
    if (Number.isFinite(qIdx) && letter) {
      toggleClinicalScrollOptionElimination(qIdx, letter);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const target = e.target;
    if (!target || typeof target.closest !== 'function') return;
    if (target.closest('[data-clinical-eliminate="true"]')) return;
    const optEl = target.closest('[data-clinical-opt="true"]');
    if (optEl) {
      e.preventDefault();
      const qIdx = parseInt(optEl.getAttribute('data-q-idx'), 10);
      const letter = optEl.getAttribute('data-letter');
      if (Number.isFinite(qIdx) && letter) {
        window.toggleClinicalScrollOption(qIdx, letter);
      }
    }
  });

  document.addEventListener('input', (e) => {
    const target = e.target;
    if (!target || typeof target.getAttribute !== 'function') return;
    const idxAttr = target.getAttribute('data-clinical-croq-idx');
    if (idxAttr !== null && idxAttr !== '') {
      const qIdx = parseInt(idxAttr, 10);
      if (Number.isFinite(qIdx)) {
        window.onClinicalScrollCroqInput(qIdx, target.value || '');
      }
    }
  });
}

function toggleClinicalScrollOptionElimination(qIdx, letter) {
  const runState = appState.clinicalRunState;
  if (!appState.isClinicalRunActive || !runState) return;
  const subQ = runState.subQuestions[qIdx];
  if (!subQ || runState.cardEvaluations?.[subQ.uid]?.isPreCleaned) return;
  runState.currentIndex = qIdx;

  if (!runState.eliminatedOptions) runState.eliminatedOptions = {};
  if (!Array.isArray(runState.eliminatedOptions[subQ.uid])) {
    runState.eliminatedOptions[subQ.uid] = [];
  }

  const list = runState.eliminatedOptions[subQ.uid];
  const idx = list.indexOf(letter);
  if (idx === -1) {
    list.push(letter);
    // Eliminating a selected option deselects it cleanly
    const ans = runState.userAnswers[subQ.uid];
    if (ans && Array.isArray(ans.selectedLetters)) {
      const selIdx = ans.selectedLetters.indexOf(letter);
      if (selIdx !== -1) ans.selectedLetters.splice(selIdx, 1);
    }
  } else {
    list.splice(idx, 1);
  }
  renderClinicalScrollView();
}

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

  const activeCaseStatement = (subQuestions[curIdx]?.clinical_case || caseStatement || '').trim();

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
    caseStatement: activeCaseStatement,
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
  clinicalEnsureDelegatedListeners();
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

function getOfficialCorrectText(sq) {
  if (!sq) return '';
  if (sq.is_croq) return sq.croq_answer || '';
  return (sq.options || []).filter(o => o.is_correct).map(o => o.letter).join(', ');
}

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
    const answeredCount = runState.subQuestions.filter(sq => isSubQuestionAnswered(sq, runState.userAnswers[sq.uid])).length;
    if (counterText) counterText.textContent = `${answeredCount} / ${total} répondue(s)`;
    const pct = Math.round((answeredCount / total) * 100);
    if (fill) fill.style.width = `${pct}%`;
  }

  refreshLucide(bar);
}

function launchClinicalCaseRun({ onlyUncleaned = false } = {}) {
  clinicalEnsureDelegatedListeners();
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
  const fullCaseStatement = (subQuestions[subQuestions.length - 1]?.clinical_case || currentQ.clinical_case || '').trim();
  appState.clinicalRunState = {
    casePrefix,
    caseStatement: fullCaseStatement,
    chapterId: currentQ.chapterId || null,
    chapterTitle: currentQ.chapterTitle || modCtx.defaultChapter,
    subQuestions,
    currentIndex: startIndex,
    mode: preferredMode,
    onlyUncleaned,
    targetUids,
    cleanedUids,
    userAnswers: {},
    eliminatedOptions: {},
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
  markQuestionTransition();

  if (appState.clinicalRunState.mode === 'scroll') {
    renderClinicalScrollView();
    if (startIndex > 0) {
      focusClinicalScrollCard(startIndex);
    } else {
      const arenaEl = document.getElementById('view-arena');
      if (arenaEl) arenaEl.scrollIntoView({ behavior: 'auto', block: 'start' });
    }
  } else {
    renderClinicalSequentialView();
    const arenaEl = document.getElementById('view-arena');
    if (arenaEl) arenaEl.scrollIntoView({ behavior: 'auto', block: 'start' });
  }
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
  markQuestionTransition();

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

/**
 * Ensures the clinical sequential navigation bar (Précédente / Suivante) is mounted
 * at the top of the question area (before the subquestion badge / statement) and updated.
 */
function ensureClinicalSequentialStepper(labelText, curNum, total) {
  const anchor =
    document.getElementById('arena-subquestion-badge') ||
    document.getElementById('arena-question-text') ||
    document.getElementById('arena-default-actions');
  if (!anchor || !anchor.parentNode) return null;

  let stepperBar = document.getElementById('arena-clinical-sequential-stepper');
  if (!stepperBar) {
    stepperBar = document.createElement('div');
    stepperBar.id = 'arena-clinical-sequential-stepper';
    stepperBar.className = 'clinical-sequential-stepper-wrap';
    stepperBar.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:10px;margin:4px 0 12px;width:100%;';
  }
  if (stepperBar.nextSibling !== anchor) {
    anchor.parentNode.insertBefore(stepperBar, anchor);
  }
  stepperBar.style.display = 'flex';

  const isFirst = curNum <= 1;
  const isLast = curNum >= total;

  stepperBar.innerHTML = `
    <button type="button" class="btn-secondary" id="btn-clinical-prev-q" style="padding:8px 16px;font-size:0.78rem;gap:6px;" ${isFirst ? 'disabled' : ''} data-clinical-action="seq-step" data-delta="-1">
      <i data-lucide="chevron-left" style="width:14px;height:14px;"></i>
      <span>Précédente</span>
    </button>
    <div style="font-size:0.8rem;font-weight:700;color:var(--text-muted);font-family:var(--font-heading);">
      ${labelText}
    </div>
    <button type="button" class="btn-secondary" id="btn-clinical-next-q" style="padding:8px 16px;font-size:0.78rem;gap:6px;" ${isLast ? 'disabled' : ''} data-clinical-action="seq-step" data-delta="1">
      <span>Suivante</span>
      <i data-lucide="chevron-right" style="width:14px;height:14px;"></i>
    </button>
  `;

  return stepperBar;
}

function updateSequentialActionButtons(curNum, total) {
  const defaultActions = document.getElementById('arena-default-actions');
  const runState = appState.clinicalRunState;
  if (!defaultActions || !runState) return;

  const isLast = curNum === total;
  const stepperBar = ensureClinicalSequentialStepper(`${curNum} / ${total}`, curNum, total);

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
  if (appState.historyCursor >= 0) {
    const histEntry = appState.answeredHistory[appState.historyCursor];
    if (histEntry && histEntry.type === 'clinical_case' && Array.isArray(histEntry.subQuestions)) {
      const nextIdx = (histEntry.activeSubIndex || 0) + delta;
      if (nextIdx >= 0 && nextIdx < histEntry.subQuestions.length) {
        histEntry.activeSubIndex = nextIdx;
        renderClinicalCaseHistoryView(histEntry);
      }
      return;
    }
  }
  if (!appState.isClinicalRunActive || !appState.clinicalRunState) return;
  saveSequentialCurrentQuestionState();
  const nextIdx = appState.clinicalRunState.currentIndex + delta;
  if (nextIdx >= 0 && nextIdx < appState.clinicalRunState.subQuestions.length) {
    appState.clinicalRunState.currentIndex = nextIdx;
    renderClinicalSequentialView();
  }
};

function focusClinicalScrollCard(idx) {
  const runState = appState.clinicalRunState;
  if (!runState || !Array.isArray(runState.subQuestions)) return;
  const total = runState.subQuestions.length;
  if (total === 0) return;
  const safeIdx = Math.max(0, Math.min(total - 1, idx));
  runState.currentIndex = safeIdx;
  markQuestionTransition();
  if (typeof document.querySelectorAll === 'function') {
    document.querySelectorAll('.clinical-card.is-active-step').forEach(el => {
      el.classList.remove('is-active-step');
    });
  }
  const targetCard = document.getElementById(`clinical-card-${safeIdx}`);
  if (targetCard) {
    targetCard.classList?.add('is-active-step');
    if (typeof targetCard.scrollIntoView === 'function') {
      targetCard.scrollIntoView({ behavior: 'auto', block: 'center' });
    }
    if (!targetCard.getAttribute('tabindex')) {
      targetCard.setAttribute('tabindex', '-1');
    }
    targetCard.focus?.({ preventScroll: true });
  }
}

window.navClinicalScrollStep = function(delta) {
  const runState = appState.clinicalRunState;
  if (!appState.isClinicalRunActive || !runState || runState.mode !== 'scroll') return;
  const current = Number.isInteger(runState.currentIndex) ? runState.currentIndex : 0;
  focusClinicalScrollCard(current + delta);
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
  if (subQ.is_croq && evalData) {
    if (evalData.feedback) {
      croqExtraHtml += `<div style="margin: 8px 0; padding: 10px; background: rgba(255,255,255,0.04); border-radius: 8px; font-size: 0.88rem; border-left: 3px solid var(--purple);"><strong>Feedback IA :</strong> ${escapeHtml(evalData.feedback)}</div>`;
    }
    if (subQ.croq_answer) {
      croqExtraHtml += `<div style="margin: 8px 0; font-size: 0.88rem; color: var(--text-muted);"><strong>Réponse attendue :</strong> ${escapeHtml(subQ.croq_answer)}</div>`;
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
        <button type="button" class="btn-ask-arena-ai" id="btn-gen-clinical-subq-ai" data-clinical-action="gen-subq-ai" data-force="false" style="padding:8px 16px;font-size:0.82rem;gap:6px;background:linear-gradient(135deg,rgba(0,212,255,0.18),rgba(147,51,234,0.22));border:1px solid var(--cyan);border-radius:8px;color:#ffffff;cursor:pointer;display:inline-flex;align-items:center;font-weight:700;">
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
        <button type="button" data-clinical-action="gen-subq-ai" data-force="true" style="background:none;border:none;color:var(--text-muted);cursor:pointer;font-size:0.75rem;display:flex;align-items:center;gap:4px;">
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
            <button type="button" class="btn-ask-arena-ai" data-clinical-action="gen-subq-ai" data-force="true">Réessayer</button>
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
      applyOptionStatusBadge(el, false, '✗ Votre choix');
    } else if (isCor) {
      el.classList.add('correct-highlight');
      applyOptionStatusBadge(el, true, '✓ VRAIE');
    } else {
      const elimBtn = el.querySelector?.('.btn-option-eliminate');
      if (elimBtn) elimBtn.style.display = 'none';
    }
  });

  const optionsContainer = document.getElementById('arena-options-container');
  if (optionsContainer) {
    optionsContainer.style.pointerEvents = 'auto';
    optionsContainer.classList?.add('is-answered-readonly');
  }

  renderClinicalExplanationArea(subQ, isCorrect, correctLetters.join(', '));

  const total = runState.subQuestions.length;
  const curNum = runState.currentIndex + 1;
  updateSequentialActionButtons(curNum, total);
  const views = getDomViews();
  refreshLucide(views.arena);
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
    feedback = 'Évaluation hors-ligne : réponse enregistrée.';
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
  const views = getDomViews();
  refreshLucide(views.arena);
}

function renderClinicalSequentialView() {
  clinicalEnsureDelegatedListeners();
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

  markQuestionTransition();
  appState.currentQuestion = subQ;
  updateArenaFlagButtonUI(subQ);

  const clinicalTextEl = document.getElementById('arena-clinical-case-text');
  if (clinicalTextEl) {
    const stepCase = (subQ.clinical_case || runState.caseStatement || '').trim();
    if (stepCase) clinicalTextEl.innerHTML = formatMedicalContent(stepCase);
  }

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
      optionsContainer.style.pointerEvents = 'auto';
      optionsContainer.classList?.toggle('is-answered-readonly', isAlreadyEvaluated);
    }
    if (btnSubmitAnswer) btnSubmitAnswer.style.display = 'flex';
    if (btnSubmitCroq) btnSubmitCroq.style.display = 'none';
    if (shortcutHint) shortcutHint.textContent = isPreCleaned
      ? `Mode Cas Clinique Séquentiel • Question ${curNum}/${total} (déjà nettoyée)`
      : `Mode Cas Clinique Séquentiel • Question ${curNum}/${total}`;

    renderOptionsList(subQ.options || []);
    if (optionsContainer) {
      optionsContainer.classList?.toggle('is-answered-readonly', isAlreadyEvaluated);
    }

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
          applyOptionStatusBadge(el, false, '✗ Votre choix');
        } else if (isCor) {
          el.classList.add('correct-highlight');
          applyOptionStatusBadge(el, true, '✓ VRAIE');
        } else {
          const elimBtn = el.querySelector?.('.btn-option-eliminate');
          if (elimBtn) elimBtn.style.display = 'none';
        }
      });

      renderClinicalExplanationArea(subQ, evalData.isCorrect, correctLetters.join(', '));
    } else if (savedAns && savedAns.selectedLetters && savedAns.selectedLetters.length > 0) {
      document.querySelectorAll('.option-item').forEach(el => {
        if (savedAns.selectedLetters.includes(el.dataset.letter)) {
          appState.selectedOptionIds.add(el.dataset.optId);
          el.classList.add('selected');
          el.setAttribute?.('aria-checked', 'true');
        }
      });
    }
  }

  updateSequentialActionButtons(curNum, total);
  updateClinicalRunBarUI();
  const views = getDomViews();
  refreshLucide(views.arena);
}

function renderClinicalScrollView() {
  clinicalEnsureDelegatedListeners();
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
    'arena-clinical-sequential-stepper',
    'arena-personal-note-box'
  ];
  hideIds.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.style.display = 'none';
  });

  const scrollContainer = document.getElementById('arena-clinical-scroll-container');
  if (!scrollContainer) return;
  scrollContainer.style.display = 'flex';

  const clinicalTextEl = document.getElementById('arena-clinical-case-text');
  if (clinicalTextEl) {
    const initialCase = (runState.subQuestions[0]?.clinical_case || runState.caseStatement || '').trim();
    if (initialCase) clinicalTextEl.innerHTML = formatMedicalContent(initialCase);
  }

  const total = runState.subQuestions.length;
  let cardsHtml = '';

  runState.subQuestions.forEach((sq, idx) => {
    const qNum = idx + 1;
    let progressiveCaseBannerHtml = '';
    if (idx > 0) {
      const prevCase = String(runState.subQuestions[idx - 1]?.clinical_case || '').trim();
      const curCase = String(sq.clinical_case || '').trim();
      if (curCase && curCase !== prevCase) {
        const deltaText = (prevCase && curCase.startsWith(prevCase))
          ? curCase.slice(prevCase.length).trim()
          : curCase;
        if (deltaText) {
          progressiveCaseBannerHtml = `
            <div class="clinical-case-box" style="margin:6px 0 2px;">
              <div class="clinical-case-title">
                <i data-lucide="stethoscope" style="width:13px;height:13px;"></i>
                <span>Suite de l'observation clinique (à partir de Q${qNum})</span>
              </div>
              <div>${formatMedicalContent(deltaText)}</div>
            </div>
          `;
        }
      }
    }
    const savedAns = runState.userAnswers[sq.uid] || { selectedLetters: [], isCroq: !!sq.is_croq, croqText: '' };
    const evalData = runState.cardEvaluations[sq.uid] || null;
    const isPreCleaned = !!evalData?.isPreCleaned;
    const eliminatedList = runState.eliminatedOptions?.[sq.uid] || [];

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
          <textarea class="croq-textarea" id="clinical-scroll-croq-${idx}" placeholder="Saisissez votre réponse pour cette question..." ${isPreCleaned ? 'disabled' : `data-clinical-croq-idx="${idx}"`}>${escapeHtml(croqDisplayText)}</textarea>
        </div>
      `;
    } else {
      const opts = sq.options || [];
      bodyHtml = `
        <div class="clinical-card-options">
          ${opts.map((opt, oIdx) => {
            const letter = opt.letter || String.fromCharCode(65 + oIdx);
            const isSelected = !isPreCleaned && savedAns.selectedLetters && savedAns.selectedLetters.includes(letter);
            const isEliminated = !isPreCleaned && !evalData && eliminatedList.includes(letter);
            let optClass = 'clinical-card-opt-item';
            if (isSelected) optClass += ' selected';
            if (isEliminated) optClass += ' is-eliminated';

            let statusTag = '';
            if (evalData) {
              if (opt.is_correct) {
                optClass += ' correct-revealed';
                statusTag = '<span class="option-status-badge is-correct">✓ VRAIE</span>';
              } else if (isSelected && !opt.is_correct) {
                optClass += ' wrong-revealed';
                statusTag = '<span class="option-status-badge is-wrong">✗ Faux</span>';
              }
            }

            const elimBtnHtml = (!isPreCleaned && !evalData)
              ? `<button type="button" class="btn-option-eliminate" data-clinical-eliminate="true" data-q-idx="${idx}" data-letter="${escapeHtml(letter)}" aria-label="Éliminer la proposition ${escapeHtml(letter)}" aria-pressed="${isEliminated ? 'true' : 'false'}" title="Éliminer / rétablir (clic droit)">✕</button>`
              : '';

            const interactiveAttrs = isPreCleaned
              ? 'aria-disabled="true"'
              : `data-clinical-opt="true" data-q-idx="${idx}" data-letter="${escapeHtml(letter)}" tabindex="0" role="checkbox" aria-checked="${isSelected ? 'true' : 'false'}"`;

            return `
              <div class="${optClass}" ${interactiveAttrs}>
                <span class="clinical-card-opt-letter">${escapeHtml(letter)}</span>
                <span class="clinical-card-opt-text">${parseMarkdownInline(opt.text || '')}</span>
                ${statusTag}
                ${elimBtnHtml}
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
              <button type="button" class="btn-card-regen-ai" data-clinical-action="gen-card-ai" data-q-idx="${idx}" data-force="true" title="Régénérer l'explication IA" aria-label="Régénérer l'explication IA">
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
            <button type="button" class="btn-card-gen-ai-exp" id="btn-card-ai-exp-${idx}" data-clinical-action="gen-card-ai" data-q-idx="${idx}" data-force="false">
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
          <button type="button" class="btn-clinical-card-validate" data-clinical-action="validate-card" data-q-idx="${idx}">
            <i data-lucide="check" style="width:13px;height:13px;"></i>
            <span>Vérifier cette question</span>
          </button>
        </div>`;

    cardsHtml += `
      ${progressiveCaseBannerHtml}
      <div class="clinical-card ${cardExtraClass}" id="clinical-card-${idx}" data-question-uid="${escapeHtml(sq.uid || '')}">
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
    const answeredCount = runState.subQuestions.filter(sq => isSubQuestionAnswered(sq, runState.userAnswers[sq.uid])).length;
    masterInfoHtml = `<strong>${answeredCount}/${total}</strong> question(s) renseignée(s)`;
    masterBtnText = 'Valider tout le cas clinique & Voir le Bilan';
  }

  cardsHtml += `
    <div class="clinical-scroll-master-actions">
      <div class="clinical-scroll-master-info">
        <i data-lucide="target" style="width:16px;height:16px;color:var(--cyan);"></i>
        <span>${masterInfoHtml}</span>
      </div>
      <button type="button" class="btn-master-validate-case" id="btn-master-validate-case" data-clinical-action="validate-all">
        <i data-lucide="check-check" style="width:18px;height:18px;"></i>
        <span>${masterBtnText}</span>
      </button>
    </div>
  `;

  scrollContainer.innerHTML = cardsHtml;
  updateClinicalRunBarUI();
  refreshLucide(scrollContainer);
}

function updateClinicalScrollOptionSelection(qIdx, letter, { forceSelect = false } = {}) {
  const runState = appState.clinicalRunState;
  if (!appState.isClinicalRunActive || !runState) return;
  const subQ = runState.subQuestions[qIdx];
  if (!subQ || runState.cardEvaluations?.[subQ.uid]?.isPreCleaned) return;
  runState.currentIndex = qIdx;

  if (!runState.userAnswers[subQ.uid]) {
    runState.userAnswers[subQ.uid] = { selectedLetters: [], isCroq: false, croqText: '' };
  }

  // Selecting an eliminated option un-eliminates it
  const elimList = runState.eliminatedOptions?.[subQ.uid];
  if (Array.isArray(elimList)) {
    const eIdx = elimList.indexOf(letter);
    if (eIdx !== -1) elimList.splice(eIdx, 1);
  }

  const ans = runState.userAnswers[subQ.uid];
  const lIdx = ans.selectedLetters.indexOf(letter);
  if (lIdx === -1) {
    ans.selectedLetters.push(letter);
  } else if (!forceSelect) {
    ans.selectedLetters.splice(lIdx, 1);
  }
  ans.selectedLetters.sort();

  delete runState.cardEvaluations[subQ.uid];
  renderClinicalScrollView();
}

function ensureClinicalScrollOptionSelected(qIdx, letter) {
  updateClinicalScrollOptionSelection(qIdx, letter, { forceSelect: true });
}

window.toggleClinicalScrollOption = function(qIdx, letter) {
  if (hasActiveTextSelection()) return;
  updateClinicalScrollOptionSelection(qIdx, letter, { forceSelect: false });
};

window.onClinicalScrollCroqInput = function(qIdx, text) {
  const runState = appState.clinicalRunState;
  if (!appState.isClinicalRunActive || !runState) return;
  const subQ = runState.subQuestions[qIdx];
  if (!subQ || runState.cardEvaluations?.[subQ.uid]?.isPreCleaned) return;
  runState.currentIndex = qIdx;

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
  runState.currentIndex = qIdx;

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
      feedback = '';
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
  if (!appState.isClinicalRunActive || !runState || appState.isValidatingCase) return;

  appState.isValidatingCase = true;

  try {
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

      triggerMasteryConfetti();
    } else {
      queueEngine.handleClinicalCaseFailure(targetCaseUids, failedUids);
    }

    // Distribute elapsed case time across evaluated sub-questions and record ALL outcomes (true & false)
    const elapsedTotalSec = Math.max(1, Math.round((Date.now() - (runState.startTime || Date.now())) / 1000));
    const perQuestionSec = Math.max(1, Math.round(elapsedTotalSec / Math.max(1, total)));
    results.forEach(r => {
      studyTracker.recordAnswer(
        Boolean(r.isCorrect),
        runState.chapterId || r.question?.chapterId || null,
        r.question?.uid || null,
        perQuestionSec
      );
    });

    if (!appState.sessionStats) appState.sessionStats = { answered: 0, correct: 0 };
    appState.sessionStats.answered += total;
    appState.sessionStats.correct += correctCount;
    updateArenaSessionHud();

    updateArenaDailyBadge();
    if (appState.currentView === 'stats') renderStatsUI();
    appState.firebaseSyncService?.triggerAutoPush();

    const caseKey = `${runState.chapterId || ''}_${runState.casePrefix || ''}`;
    pushClinicalCaseToAnsweredHistory({
      caseKey,
      casePrefix: runState.casePrefix,
      caseStatement: runState.caseStatement,
      chapterId: runState.chapterId || null,
      chapterTitle: runState.chapterTitle,
      totalCount: total,
      correctCount,
      isAllCorrect,
      onlyUncleaned: isOnlyUncleaned,
      subQuestions: runState.subQuestions.map(sq => ({ ...sq })),
      userAnswers: JSON.parse(JSON.stringify(runState.userAnswers || {})),
      cardEvaluations: JSON.parse(JSON.stringify(runState.cardEvaluations || {})),
      synthesisNote: null,
      synthesisModelUsed: null
    });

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
  } finally {
    appState.isValidatingCase = false;
  }
};

async function showClinicalCaseSummaryModal(summaryData) {
  const modal = document.getElementById('modal-clinical-case-summary');
  if (!modal) return;

  const summaryToken = String(++clinicalSummaryCounter);
  modal.dataset.summaryToken = summaryToken;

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
        const targetQ = subQuestions[0] || {};
        saveAiExplanationForQuestion(
          targetQ.uid || `case_${casePrefix}`,
          synthesisObj.note,
          synthesisObj.modelUsed,
          targetQ
        );
        const histCase = appState.answeredHistory.find(
          h => h.type === 'clinical_case' && h.casePrefix === casePrefix && h.caseStatement === caseStatement
        );
        if (histCase) {
          histCase.synthesisNote = synthesisObj.note;
          histCase.synthesisModelUsed = synthesisObj.modelUsed;
          if (appState.historyCursor >= 0 && appState.answeredHistory[appState.historyCursor] === histCase) {
            renderClinicalCaseHistoryView(histCase);
          }
        }
        if (modal.style.display !== 'none' && modal.dataset.summaryToken === summaryToken) {
          aiNote.innerHTML = formatReasoningNote(synthesisObj.note);
          if (aiModelTag) aiModelTag.textContent = synthesisObj.modelUsed;
          refreshLucide(aiBox);
        }
      }).catch(err => {
        console.warn('AI synthesis failed:', err);
        if (modal.style.display !== 'none' && modal.dataset.summaryToken === summaryToken) {
          aiNote.innerHTML = `<div style="color:var(--rose);font-size:0.84rem;">⚠️ ${escapeHtml(err.message || 'Synthèse IA indisponible')}</div>`;
        }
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
  openModal(modal, {
    initialFocusSelector: '#btn-continue-after-clinical-summary',
    onClose: () => window.closeClinicalCaseSummaryModal()
  });
  refreshLucide(modal);
}

function teardownClinicalRunView() {
  appState.isClinicalRunActive = false;
  appState.clinicalRunState = null;
  appState.isEvaluating = false;
  appState.isValidatingCase = false;
  updateClinicalRunBarUI();

  const stepperBar = document.getElementById('arena-clinical-sequential-stepper');
  if (stepperBar) stepperBar.style.display = 'none';

  const btnClinicalSaveNext = document.getElementById('btn-clinical-save-next');
  if (btnClinicalSaveNext) btnClinicalSaveNext.style.display = 'none';

  const optionsContainer = document.getElementById('arena-options-container');
  if (optionsContainer) {
    optionsContainer.style.pointerEvents = 'auto';
    optionsContainer.classList?.remove('is-answered-readonly');
  }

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
  if (modal && modal.style.display === 'none' && !appState.isClinicalRunActive) return;
  if (modal) {
    closeModal(modal);
  }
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

function renderClinicalCaseHistoryView(historyEntry) {
  clinicalEnsureDelegatedListeners();
  if (!historyEntry || !Array.isArray(historyEntry.subQuestions) || historyEntry.subQuestions.length === 0) return;

  const total = historyEntry.subQuestions.length;
  const idx = Math.max(0, Math.min(historyEntry.activeSubIndex || 0, total - 1));
  historyEntry.activeSubIndex = idx;

  const subQ = historyEntry.subQuestions[idx];
  const evalData = historyEntry.cardEvaluations?.[subQ.uid] || null;
  const ans = historyEntry.userAnswers?.[subQ.uid] || { selectedLetters: [], isCroq: !!subQ.is_croq, croqText: '' };
  const isPreCleaned = !!evalData?.isPreCleaned;
  const isCorrect = !!evalData?.isCorrect;
  const modCtx = resolveAiModuleContext(subQ);

  appState.arenaChatHistory = [];
  updateArenaChatContext();
  const chatboxEl = document.getElementById('arena-ai-chatbox');
  if (chatboxEl && chatboxEl.style.display !== 'none') {
    renderChatWelcome();
  }

  const successBanner = document.getElementById('arena-success-banner');
  if (successBanner) successBanner.style.display = 'none';
  const secondPassBar = document.getElementById('arena-victory-second-pass-bar');
  if (secondPassBar) secondPassBar.style.display = 'none';
  const scrollContainer = document.getElementById('arena-clinical-scroll-container');
  if (scrollContainer) {
    scrollContainer.style.display = 'none';
    scrollContainer.innerHTML = '';
  }
  const runBar = document.getElementById('arena-clinical-run-bar');
  if (runBar) runBar.style.display = 'none';

  updateHistoryNavUI();
  updateArenaFlagButtonUI(subQ);

  const chapterBadge = document.getElementById('arena-chapter-title');
  if (chapterBadge) {
    chapterBadge.classList.remove('is-blurred');
    chapterBadge.classList.add('is-revealed');
    chapterBadge.title = 'Cas Clinique révisé';
    const dateStr = extractQuestionDateOrSession(subQ);
    const dateBadgeHtml = dateStr ? `<span class="question-date-pill" title="Date ou session du QCM : ${escapeHtml(dateStr)}"><i data-lucide="calendar" style="width:11px;height:11px;"></i> ${escapeHtml(dateStr)}</span>` : '';
    chapterBadge.innerHTML = `
      <span class="chapter-title-text">${escapeHtml(modCtx.moduleName)} — ${escapeHtml(historyEntry.chapterTitle || subQ.chapterTitle || 'Général')}${dateBadgeHtml ? ' ' + dateBadgeHtml : ''}</span>
      <span class="chapter-title-hint" style="color:var(--amber);"><i data-lucide="history" style="width:11px;height:11px;"></i> Cas Clinique (${historyEntry.correctCount}/${historyEntry.totalCount})</span>
    `;
  }

  const typePill = document.getElementById('arena-type-pill');
  if (typePill) {
    const cleanType = String(subQ.type || 'QCM').replace(/[^a-z0-9_-]/gi, '');
    typePill.textContent = subQ.type || 'QCM';
    typePill.className = `tag-pill tag-${cleanType.toLowerCase() || 'qcm'}`;
  }

  const progressPill = document.getElementById('arena-progress-pill');
  if (progressPill) {
    if (isPreCleaned) {
      progressPill.textContent = `✓ Q${idx + 1}/${total} Déjà nettoyée`;
      progressPill.className = 'tag-pill progress-pill';
    } else if (isCorrect) {
      progressPill.textContent = `✅ Q${idx + 1}/${total} Juste • Cas ${historyEntry.correctCount}/${historyEntry.totalCount}`;
      progressPill.className = 'tag-pill progress-pill';
    } else {
      progressPill.textContent = `⚠️ Q${idx + 1}/${total} Faux • Cas ${historyEntry.correctCount}/${historyEntry.totalCount}`;
      progressPill.className = 'tag-pill progress-penalized';
    }
  }

  const clinicalBox = document.getElementById('arena-clinical-case') || document.getElementById('arena-clinical-case-box');
  const clinicalText = document.getElementById('arena-clinical-case-text');
  const clinicalActions = document.getElementById('arena-clinical-actions');
  const clinicalAccordion = document.getElementById('arena-clinical-questions-accordion');
  if (clinicalBox && clinicalText) {
    clinicalText.innerHTML = formatMedicalContent((subQ.clinical_case || historyEntry.caseStatement || '').trim());
    clinicalBox.style.display = 'block';
  }
  if (clinicalActions) clinicalActions.style.display = 'none';
  if (clinicalAccordion) clinicalAccordion.style.display = 'none';

  // Global AI synthesis note for the clinical case (if generated)
  if (clinicalBox) {
    let synthBox = document.getElementById('arena-clinical-history-synthesis');
    if (historyEntry.synthesisNote) {
      if (!synthBox) {
        synthBox = document.createElement('details');
        synthBox.id = 'arena-clinical-history-synthesis';
        synthBox.style.cssText = 'margin-top:12px;padding:10px 14px;border-radius:10px;background:rgba(139,92,246,0.08);border:1px solid rgba(139,92,246,0.28);';
        clinicalBox.appendChild(synthBox);
      }
      synthBox.style.display = 'block';
      synthBox.innerHTML = `
        <summary style="cursor:pointer;font-size:0.82rem;font-weight:700;color:var(--indigo-light);display:flex;align-items:center;gap:6px;list-style:none;">
          <i data-lucide="sparkles" style="width:14px;height:14px;"></i>
          <span>Synthèse IA globale du cas clinique</span>
          ${historyEntry.synthesisModelUsed ? `<span style="margin-left:auto;font-size:0.7rem;opacity:0.75;font-weight:500;">${escapeHtml(historyEntry.synthesisModelUsed)}</span>` : ''}
        </summary>
        <div style="margin-top:10px;font-size:0.85rem;line-height:1.55;">
          ${formatReasoningNote(historyEntry.synthesisNote)}
        </div>
      `;
    } else if (synthBox) {
      synthBox.style.display = 'none';
    }
  }

  const qTextEl = document.getElementById('arena-question-text');
  if (qTextEl) {
    qTextEl.style.display = 'block';
    qTextEl.innerHTML = `<span style="color:var(--indigo-light);font-weight:700;">Question ${idx + 1}/${total} :</span> ` + formatMedicalContent(subQ.question || subQ.statement || '');
  }

  const mediaWrap = document.getElementById('arena-media-wrap');
  if (mediaWrap) {
    if (subQ.media_urls && subQ.media_urls.length > 0) {
      mediaWrap.innerHTML = renderQuestionMedia(subQ.media_urls);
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
  const btnClinicalSaveNext = document.getElementById('btn-clinical-save-next');
  const resumeBtn = document.getElementById('btn-history-resume-action');

  if (btnSubmitAnswer) btnSubmitAnswer.style.display = 'none';
  if (btnSubmitCroq) btnSubmitCroq.style.display = 'none';
  if (btnClinicalSaveNext) btnClinicalSaveNext.style.display = 'none';
  if (resumeBtn) resumeBtn.style.display = 'inline-flex';

  if (subQ.is_croq) {
    if (optionsContainer) optionsContainer.style.display = 'none';
    if (croqContainer) croqContainer.style.display = 'flex';
    const croqInput = document.getElementById('arena-croq-input');
    if (croqInput) {
      croqInput.value = isPreCleaned ? (evalData?.correctText || subQ.croq_answer || '') : (ans.croqText || '');
      croqInput.disabled = true;
    }
  } else {
    if (croqContainer) croqContainer.style.display = 'none';
    if (optionsContainer) {
      optionsContainer.style.display = 'flex';
      optionsContainer.style.pointerEvents = 'auto';
      optionsContainer.innerHTML = '';

      (subQ.options || []).forEach((opt, optIdx) => {
        const item = document.createElement('div');
        item.className = 'option-item read-only';
        item.dataset.optId = opt.id || optIdx;
        const letter = opt.letter || String.fromCharCode(65 + optIdx);
        item.dataset.letter = letter;

        const isCorrectOpt = !!opt.is_correct;
        const userPicked = !isPreCleaned && (ans.selectedLetters || []).includes(letter);

        if (isCorrectOpt) {
          item.classList.add('correct-highlight');
        } else if (userPicked) {
          item.classList.add('wrong-highlight');
        }

        const statusBadge = isCorrectOpt
          ? '<span class="option-status-badge is-correct">✓ VRAIE</span>'
          : (userPicked ? '<span class="option-status-badge is-wrong">✗ Votre choix</span>' : '');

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
    let html = '';
    if (subQ.is_croq && evalData?.feedback) {
      const scoreBadge = evalData.score !== null && evalData.score !== undefined ? ` (${evalData.score}%)` : '';
      html += `<div style="margin-bottom:8px;padding:8px 10px;border-radius:8px;background:rgba(255,255,255,0.04);font-size:0.84rem;"><strong>Évaluation IA${scoreBadge} :</strong> ${escapeHtml(evalData.feedback)}</div>`;
    }
    if (subQ.explanation && subQ.explanation.trim()) {
      html += formatMedicalContent(subQ.explanation.trim());
    } else if (subQ.is_croq && subQ.croq_answer) {
      html += `<div><strong>Réponse attendue :</strong> ${formatMedicalContent(subQ.croq_answer)}</div>`;
    } else {
      html += `<em>Réponse officielle de référence pour le cours <strong>${escapeHtml(subQ.chapterTitle || modCtx.defaultChapter)}</strong>.</em>`;
    }
    expText.innerHTML = html;
    expBox.style.display = 'flex';
  }

  renderArenaAiExplanation(subQ);
  renderPersonalNoteBox(subQ, true);

  ensureClinicalSequentialStepper(`Sous-question ${idx + 1} / ${total}`, idx + 1, total);

  const views = getDomViews();
  refreshLucide(views.arena);
}


// --- src/views/arenaView.js ---
// ============================================================================
// Quiz Arena : Affichage QCM/CROQ, Médias Sécurisés, Historique, Snooze,
// Élimination de Distracteurs, Favoris, Zen, Mémo Personnel & Tuteur IA
// ============================================================================

let arenaDelegatedListenersBound = false;
let arenaPersonalNoteBound = false;
let arenaToolsBound = false;
let arenaDebouncedSavePersonalNote = null;

function arenaSanitizeMediaUrl(url) {
  if (!url || typeof url !== 'string') return '';
  if (typeof sanitizeUrl === 'function') {
    return sanitizeUrl(url, { allowRelative: true, allowDataImage: true });
  }
  const trimmed = url.trim();
  if (/^(https?:\/\/|\.\/|\.\.\/|\/(?!\/))/i.test(trimmed)) return trimmed;
  return '';
}

function arenaEnsureDelegatedListeners() {
  if (arenaDelegatedListenersBound || typeof document === 'undefined' || typeof document.addEventListener !== 'function') {
    return;
  }
  arenaDelegatedListenersBound = true;

  const handleMediaAction = (target, event) => {
    const actionEl = target && typeof target.closest === 'function' ? target.closest('[data-media-action]') : null;
    if (!actionEl) return false;

    const action = actionEl.getAttribute('data-media-action');
    if (action === 'toggle') {
      const card = actionEl.closest('.medical-media-card');
      window.toggleMedicalMedia(card, event);
      return true;
    }
    if (action === 'close') {
      const card = actionEl.closest('.medical-media-card');
      window.toggleMedicalMedia(card, event);
      return true;
    }
    if (action === 'zoom') {
      const url = actionEl.getAttribute('data-media-url') || actionEl.closest('.medical-media-card')?.getAttribute('data-media-url') || '';
      window.openMediaLightbox(url, event);
      return true;
    }
    if (action === 'expand-all') {
      const section = actionEl.closest('.medical-media-section');
      window.toggleAllMedicalMedia(true, event, section);
      return true;
    }
    if (action === 'collapse-all') {
      const section = actionEl.closest('.medical-media-section');
      window.toggleAllMedicalMedia(false, event, section);
      return true;
    }
    return false;
  };

  const handleArenaAction = (target, event) => {
    const actionEl = target && typeof target.closest === 'function' ? target.closest('[data-arena-action]') : null;
    if (!actionEl) return false;

    const action = actionEl.getAttribute('data-arena-action');
    if (action === 'toggle-chapter') {
      event?.stopPropagation?.();
      window.toggleArenaChapterTitle();
      return true;
    }
    if (action === 'open-settings') {
      event?.stopPropagation?.();
      if (typeof window !== 'undefined') {
        if (typeof window.openSettingsModal === 'function') window.openSettingsModal();
      }
      return true;
    }
    if (action === 'gen-arena-ai') {
      event?.stopPropagation?.();
      window.requestArenaAiExplanation(false);
      return true;
    }
    if (action === 'retry-arena-ai') {
      event?.stopPropagation?.();
      window.requestArenaAiExplanation(true);
      return true;
    }
    return false;
  };

  document.addEventListener('click', (e) => {
    if (handleMediaAction(e.target, e)) return;
    handleArenaAction(e.target, e);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const target = e.target;
    if (!target || target.tagName === 'BUTTON' || target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') return;
    if (typeof target.closest === 'function') {
      const mediaTarget = target.closest('[data-media-action="toggle"]');
      if (mediaTarget) {
        e.preventDefault();
        e.stopPropagation();
        handleMediaAction(mediaTarget, e);
        return;
      }
      const chapTarget = target.closest('[data-arena-action="toggle-chapter"]');
      if (chapTarget) {
        e.preventDefault();
        e.stopPropagation();
        handleArenaAction(chapTarget, e);
      }
    }
  });
}

function arenaBindToolsControls() {
  if (arenaToolsBound || typeof document === 'undefined') return;
  const flagBtn = document.getElementById('btn-flag-question');
  const zenBtn = document.getElementById('btn-toggle-zen');
  const zenExitFloat = document.getElementById('btn-exit-zen-floating');
  if (flagBtn) {
    flagBtn.onclick = () => toggleCurrentQuestionFlag();
  }
  if (zenBtn) {
    zenBtn.onclick = () => toggleArenaZenMode();
  }
  if (zenExitFloat) {
    zenExitFloat.onclick = () => {
      if (getReadingPrefs().zenMode) toggleArenaZenMode();
    };
  }
  // Graceful fallback for broken/unavailable Supabase medical media images (no inline onerror)
  document.addEventListener('error', (e) => {
    const img = e.target;
    if (!img || img.tagName !== 'IMG' || img.dataset?.fallbackApplied === '1') return;
    if (!img.classList?.contains('medical-media-img') && !img.classList?.contains('search-bank-media-thumb')) return;
    img.dataset.fallbackApplied = '1';
    const card = img.closest?.('.medical-media-card');
    if (card) {
      card.classList.add('is-media-broken');
      img.style.display = 'none';
      if (!card.querySelector('.medical-media-fallback')) {
        const fb = document.createElement('div');
        fb.className = 'medical-media-fallback';
        fb.textContent = '⚠️ Cliché médical temporairement indisponible sur le serveur média.';
        img.parentElement?.appendChild(fb);
      }
    } else {
      img.style.display = 'none';
    }
  }, true);
  if (flagBtn || zenBtn) {
    arenaToolsBound = true;
  }
}

function findQuestionAcrossDatasets(uid) {
  if (!uid) return null;
  if (typeof findQuestionGlobally === 'function') {
    return findQuestionGlobally(uid, appState.questionsMap);
  }
  let q = appState.questionsMap.get(uid) || null;
  if (!q && typeof window !== 'undefined') {
    if (uid.startsWith('psy_') && Array.isArray(window.PSY_QUESTIONS)) {
      q = window.PSY_QUESTIONS.find(x => x.uid === uid) || null;
    } else if (uid.startsWith('gyneco_') && Array.isArray(window.GYNECO_QUESTIONS)) {
      q = window.GYNECO_QUESTIONS.find(x => x.uid === uid) || null;
    } else if (Array.isArray(window.PEDIA_QUESTIONS)) {
      q = window.PEDIA_QUESTIONS.find(x => x.uid === uid) || null;
    }
  }
  return q;
}

// ============================================================================
// ARENA LIVE SESSION HUD, FLAG / BOOKMARK, ZEN MODE & PERSONAL NOTE
// ============================================================================
function updateArenaSessionHud() {
  const hudEl = document.getElementById('arena-session-hud');
  if (!hudEl) return;

  const metricsWrap = hudEl.querySelector('.session-hud-metrics');
  const answered = appState.sessionStats?.answered || 0;
  const correct = appState.sessionStats?.correct || 0;
  const remaining = queueEngine?.queue?.length || 0;
  const pct = answered > 0 ? Math.round((correct / answered) * 100) : 0;

  if (metricsWrap) {
    if (answered === 0) {
      metricsWrap.innerHTML = `
        <span class="session-hud-item">
          <i data-lucide="activity" style="width:13px;height:13px;color:var(--cyan);"></i>
          <span>Session prête</span>
        </span>
        <span class="session-hud-item">
          <strong>${remaining}</strong> QCM en file
        </span>
      `;
    } else {
      metricsWrap.innerHTML = `
        <span class="session-hud-item">
          <i data-lucide="activity" style="width:13px;height:13px;color:var(--cyan);"></i>
          <span><strong>${correct}/${answered}</strong> • <strong>${pct}%</strong></span>
        </span>
        <span class="session-hud-item">
          <strong>${remaining}</strong> en file
        </span>
      `;
    }
    refreshLucide(metricsWrap);
  }

  arenaSyncZenButtonUI();
}

function arenaSyncZenButtonUI() {
  const zenBtn = document.getElementById('btn-toggle-zen');
  const isZen = Boolean(getReadingPrefs().zenMode);
  if (zenBtn) {
    zenBtn.classList.toggle('is-active', isZen);
    zenBtn.setAttribute('aria-pressed', isZen ? 'true' : 'false');
    zenBtn.title = isZen ? 'Quitter le mode Focus Zen (Z)' : 'Mode Focus Zen (Z)';
    const label = zenBtn.querySelector('span');
    if (label) label.textContent = isZen ? 'Quitter Zen' : 'Zen';
  }
  const zenExitFloat = document.getElementById('btn-exit-zen-floating');
  if (zenExitFloat) {
    zenExitFloat.style.display = isZen ? 'inline-flex' : 'none';
  }
}

function toggleArenaZenMode() {
  const current = getReadingPrefs();
  const nextZen = !current.zenMode;
  setReadingPrefs({ zenMode: nextZen });
  arenaSyncZenButtonUI();
  showAppToast(
    nextZen ? '🧘 Mode Focus Zen activé (Z pour quitter)' : 'Mode Focus Zen désactivé',
    { type: 'info', durationMs: 2000 }
  );
  return nextZen;
}

function updateArenaFlagButtonUI(question = null) {
  const flagBtn = document.getElementById('btn-flag-question');
  if (!flagBtn) return;
  const q = question || getEffectiveArenaQuestion();
  if (!q || !q.uid) {
    flagBtn.classList.remove('is-flagged');
    flagBtn.setAttribute('aria-pressed', 'false');
    flagBtn.disabled = true;
    return;
  }
  flagBtn.disabled = false;
  const flagged = queueEngine.isQuestionFlagged(q.uid);
  flagBtn.classList.toggle('is-flagged', flagged);
  flagBtn.setAttribute('aria-pressed', flagged ? 'true' : 'false');
  flagBtn.title = flagged ? 'Retirer des questions à revoir (F)' : 'Marquer cette question à revoir (F)';
  const label = flagBtn.querySelector('span');
  if (label) label.textContent = flagged ? 'Marquée' : 'À revoir';
}

function toggleCurrentQuestionFlag() {
  const q = getEffectiveArenaQuestion();
  if (!q || !q.uid) return false;
  const flagged = queueEngine.toggleFlagQuestion(q.uid);
  updateArenaFlagButtonUI(q);
  appState.firebaseSyncService?.triggerAutoPush();
  showAppToast(
    flagged ? '🔖 Question ajoutée à « À revoir »' : '🔖 Marque-page retiré',
    { type: flagged ? 'success' : 'info', durationMs: 2000 }
  );
  return flagged;
}

function renderPersonalNoteBox(question, visible = false) {
  const box = document.getElementById('arena-personal-note-box');
  const input = document.getElementById('arena-personal-note-input');
  const statusEl = document.getElementById('arena-personal-note-status');
  if (!box || !input) return;

  if (!visible || !question || !question.uid) {
    box.style.display = 'none';
    input.dataset.questionUid = '';
    return;
  }

  const uid = question.uid;
  input.dataset.questionUid = uid;
  input.value = queueEngine.getPersonalNote(uid);
  if (statusEl) {
    statusEl.textContent = input.value ? 'Enregistré' : 'Enregistrement auto';
  }
  box.style.display = 'flex';
  refreshLucide(box);

  if (!arenaPersonalNoteBound) {
    arenaPersonalNoteBound = true;
    const persistNote = () => {
      const targetUid = input.dataset.questionUid;
      if (!targetUid) return;
      queueEngine.setPersonalNote(targetUid, input.value);
      appState.firebaseSyncService?.triggerAutoPush();
      const stEl = document.getElementById('arena-personal-note-status');
      if (stEl) stEl.textContent = input.value.trim() ? '✓ Enregistré' : 'Supprimé';
    };
    arenaDebouncedSavePersonalNote = debounce(persistNote, 400);
    input.addEventListener('input', () => {
      const stEl = document.getElementById('arena-personal-note-status');
      if (stEl) stEl.textContent = 'Enregistrement...';
      arenaDebouncedSavePersonalNote();
    });
    input.addEventListener('blur', persistNote);
  }
}

// ============================================================================
// MEDICAL MEDIA (PHOTOS) - SANITIZED, SPOILER-BLURRED & DELEGATED (0 INLINE XSS)
// ============================================================================
function renderQuestionMedia(mediaUrls) {
  arenaEnsureDelegatedListeners();
  if (!mediaUrls || !Array.isArray(mediaUrls) || mediaUrls.length === 0) {
    return '';
  }

  const safeUrls = mediaUrls
    .map(u => arenaSanitizeMediaUrl(u))
    .filter(Boolean);
  if (safeUrls.length === 0) return '';

  const count = safeUrls.length;
  const cardsHtml = safeUrls.map((safeUrl, idx) => {
    const escapedUrl = escapeHtml(safeUrl);
    const numLabel = count > 1 ? ` #${idx + 1}` : '';
    return `
      <div class="medical-media-card is-collapsed" data-media-url="${escapedUrl}">
        <div class="medical-media-inner" data-media-action="toggle" tabindex="0" role="button" aria-label="Afficher ou masquer l'iconographie médicale${numLabel}" title="Toucher pour afficher clairement">
          <button type="button" class="btn-media-card-close" data-media-action="close" title="Fermer / Masquer la photo" aria-label="Masquer la photo${numLabel}">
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
          <button type="button" class="btn-media-zoom" data-media-action="zoom" data-media-url="${escapedUrl}" aria-label="Afficher l'image${numLabel} en plein écran HD">
            <i data-lucide="maximize-2" style="width:12px;height:12px;"></i>
            <span>Plein écran HD</span>
          </button>
          <button type="button" class="btn-media-close" data-media-action="close" title="Masquer et reflouter la photo">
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
          <button type="button" class="btn-media-bulk btn-media-expand-all" data-media-action="expand-all" title="Afficher toutes les photos de la question">
            <i data-lucide="eye" style="width:12px;height:12px;"></i>
            <span>Tout afficher</span>
          </button>
          <button type="button" class="btn-media-bulk btn-media-collapse-all" data-media-action="collapse-all" title="Fermer et reflouter toutes les photos">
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

window.toggleAllMedicalMedia = function(forceExpand = null, event = null, rootSection = null) {
  if (event) event.stopPropagation();
  let scopeEl = rootSection;
  if (!scopeEl) {
    if (appState.isClinicalRunActive && appState.clinicalRunState?.mode === 'scroll') {
      scopeEl = document.getElementById('arena-clinical-scroll-container');
    } else {
      scopeEl = document.getElementById('arena-media-wrap');
    }
  }
  if (!scopeEl) return;
  const cards = scopeEl.querySelectorAll('.medical-media-card');
  if (!cards || cards.length === 0) return;

  const expand = typeof forceExpand === 'boolean'
    ? forceExpand
    : Array.from(cards).some(c => c.classList.contains('is-collapsed'));

  cards.forEach(card => {
    card.classList.toggle('is-expanded', expand);
    card.classList.toggle('is-collapsed', !expand);
  });

  refreshLucide(scopeEl);
};

function toggleArenaMediaSpoiler(forceExpand = null) {
  window.toggleAllMedicalMedia(forceExpand, null, null);
}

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
    refreshLucide(badge);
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
};

function toggleArenaChapterSpoiler(forceRevealed = null) {
  window.toggleArenaChapterTitle(forceRevealed);
}

window.openMediaLightbox = function(url, event) {
  if (event) event.stopPropagation();
  const safeUrl = arenaSanitizeMediaUrl(url);
  if (!safeUrl) {
    showAppToast('⚠️ URL de média invalide ou non autorisée.', { type: 'warning' });
    return;
  }

  let modal = document.getElementById('media-lightbox-modal');
  let img = document.getElementById('media-lightbox-img');
  const modCtx = resolveAiModuleContext(getEffectiveArenaQuestion());

  if (!modal) {
    modal = document.createElement('div');
    modal.className = 'media-lightbox-overlay';
    modal.id = 'media-lightbox-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', "Visionneuse d'iconographie médicale plein écran");
    modal.style.display = 'none';
    modal.innerHTML = `
      <div class="media-lightbox-backdrop" id="media-lightbox-backdrop"></div>
      <div class="media-lightbox-content">
        <button type="button" class="media-lightbox-close" id="btn-media-lightbox-close" title="Fermer (Échap)" aria-label="Fermer la visionneuse">
          <i data-lucide="x"></i>
        </button>
        <img id="media-lightbox-img" src="" alt="Iconographie ${escapeHtml(modCtx.moduleName)} HD">
      </div>
    `;
    document.body.appendChild(modal);
    const backdrop = modal.querySelector('#media-lightbox-backdrop');
    const closeBtn = modal.querySelector('#btn-media-lightbox-close');
    if (backdrop) backdrop.onclick = () => window.closeMediaLightbox();
    if (closeBtn) closeBtn.onclick = () => window.closeMediaLightbox();
    img = document.getElementById('media-lightbox-img');
  }

  if (img) {
    img.src = safeUrl;
    img.alt = `Iconographie ${modCtx.moduleName} HD`;
  }
  openModal(modal, { onClose: () => window.closeMediaLightbox() });
  refreshLucide(modal);
};

window.closeMediaLightbox = function() {
  const modal = document.getElementById('media-lightbox-modal');
  if (modal) {
    closeModal(modal);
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
    const numScore = (score !== null && score !== undefined && Number.isFinite(Number(score))) ? Number(score) : null;
    const scoreBadge = numScore !== null
      ? `<span class="answer-badge ${numScore >= 75 ? 'badge-success' : 'badge-failure'}">Score : ${escapeHtml(String(numScore))}%</span>`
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
  return Boolean(noteText && typeof noteText === 'string' && noteText.trim() && question);
}

/**
 * Non-destructive no-op kept for backward compatibility (never deletes valid AI notes on startup).
 */
function scrubCorruptedAiExplanations() {
  // Intentionally non-destructive: valid AI explanations using medical synonyms must never be purged.
}

function getSavedAiExplanation(questionUid, question = null) {
  if (!questionUid) return null;

  if (appState.aiExplanationsCache[questionUid] && appState.aiExplanationsCache[questionUid].note) {
    return appState.aiExplanationsCache[questionUid];
  }

  const histItem = appState.answeredHistory.find(h => h.question && h.question.uid === questionUid && h.aiReasoning);
  if (histItem) {
    return { note: histItem.aiReasoning, modelUsed: histItem.modelUsed || 'Gemini Flash' };
  }

  const rawNotes = queueEngine.getRawReasoningNotes();
  const rawNote = rawNotes.find(n => n.questionUid === questionUid && n.reasoningNote);
  if (rawNote) {
    const note = hydrateNote(rawNote, appState.questionsMap);
    return { note: note.reasoningNote, modelUsed: note.modelUsed || 'Gemini Flash' };
  }
  return null;
}

function saveAiExplanationForQuestion(questionUid, noteText, modelUsed = 'Gemini Flash', question = null, options = {}) {
  if (!questionUid || !noteText) return;

  const targetQ = question || findQuestionAcrossDatasets(questionUid);

  appState.aiExplanationsCache[questionUid] = {
    note: noteText,
    modelUsed: modelUsed || 'Gemini Flash',
    questionText: targetQ ? (targetQ.question || targetQ.statement) : '',
    chapterTitle: targetQ ? targetQ.chapterTitle : '',
    timestamp: Date.now()
  };

  // Enforce strict LRU cap on aiExplanationsCache to protect 5 Mo localStorage quota
  const MAX_AI_CACHE_ENTRIES = 150;
  const cacheEntries = Object.entries(appState.aiExplanationsCache);
  if (cacheEntries.length > MAX_AI_CACHE_ENTRIES) {
    cacheEntries.sort((a, b) => (Number(a[1]?.timestamp) || 0) - (Number(b[1]?.timestamp) || 0));
    const toRemove = cacheEntries.length - MAX_AI_CACHE_ENTRIES;
    for (let i = 0; i < toRemove; i++) {
      delete appState.aiExplanationsCache[cacheEntries[i][0]];
    }
  }

  try {
    localStorage.setItem(getAiCacheKey(), JSON.stringify(appState.aiExplanationsCache));
  } catch (e) {
    // QuotaExceededError recovery: evict oldest half and retry once
    try {
      const sorted = Object.entries(appState.aiExplanationsCache)
        .sort((a, b) => (Number(a[1]?.timestamp) || 0) - (Number(b[1]?.timestamp) || 0));
      const dropCount = Math.max(1, Math.floor(sorted.length / 2));
      for (let i = 0; i < dropCount; i++) {
        delete appState.aiExplanationsCache[sorted[i][0]];
      }
      localStorage.setItem(getAiCacheKey(), JSON.stringify(appState.aiExplanationsCache));
    } catch (retryErr) {
      console.warn('Failed to persist AI explanations cache after eviction:', retryErr);
    }
  }

  appState.answeredHistory.forEach(item => {
    if (item.question && item.question.uid === questionUid) {
      item.aiReasoning = noteText;
      item.modelUsed = modelUsed;
    }
  });

  if (options && options.skipNotebookSave) {
    return;
  }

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
    const notesCount = queueEngine.getModuleNoteCount();
    const badgeEl = document.getElementById('notebook-count-badge');
    if (badgeEl) badgeEl.textContent = notesCount;
  }
}

function renderArenaAiExplanation(question) {
  arenaEnsureDelegatedListeners();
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
        <button type="button" class="btn-ask-arena-ai" data-arena-action="gen-arena-ai" id="btn-arena-ai-generate">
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

    if (reasoningObj.isFallback && reasoningObj.diagnostic) {
      showAppToast(`⚠️ ${reasoningObj.diagnostic}`, {
        type: 'warning',
        durationMs: 5500,
        actionLabel: 'Réessayer',
        onAction: () => {
          window.requestArenaAiExplanation?.(true);
        }
      });
    } else {
      saveAiExplanationForQuestion(targetUid, reasoningObj.note, reasoningObj.modelUsed, effQ);
    }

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
      const msg = summarizeGeminiError(err);
      textEl.innerHTML = `
        <div style="color:var(--rose);padding:12px;font-size:0.85rem;">
          ⚠️ ${escapeHtml(msg)}
          <div style="margin-top:8px;display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn-ask-arena-ai" data-arena-action="retry-arena-ai">Réessayer</button>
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

  if (appState.answeredHistory.length > 0 && appState.answeredHistory[0].type !== 'clinical_case' && appState.answeredHistory[0].question?.uid === question.uid) {
    appState.answeredHistory[0] = snapshot;
  } else {
    appState.answeredHistory.unshift(snapshot);
    if (appState.answeredHistory.length > 5) {
      appState.answeredHistory = appState.answeredHistory.slice(0, 5);
    }
  }
  updateHistoryNavUI();
}

function pushClinicalCaseToAnsweredHistory(caseSnapshot) {
  if (!caseSnapshot || !Array.isArray(caseSnapshot.subQuestions) || caseSnapshot.subQuestions.length === 0) return;
  const snapshot = {
    ...caseSnapshot,
    type: 'clinical_case',
    activeSubIndex: 0,
    question: caseSnapshot.subQuestions[0],
    timestamp: Date.now()
  };

  if (appState.answeredHistory.length > 0 && appState.answeredHistory[0].type === 'clinical_case' && appState.answeredHistory[0].caseKey === snapshot.caseKey) {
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
    const activeEntry = appState.answeredHistory[appState.historyCursor];
    prevBtn.disabled = (appState.historyCursor >= appState.answeredHistory.length - 1);
    nextBtn.disabled = false;
    if (activeEntry?.type === 'clinical_case') {
      const totalSub = activeEntry.subQuestions?.length || 1;
      const curSub = (activeEntry.activeSubIndex || 0) + 1;
      labelEl.textContent = `Précédent ${appState.historyCursor + 1}/${appState.answeredHistory.length} • Cas ${curSub}/${totalSub}`;
    } else {
      labelEl.textContent = `Précédent ${appState.historyCursor + 1}/${appState.answeredHistory.length}`;
    }
    if (badgeEl) badgeEl.classList.add('is-past');
    if (navBox) navBox.classList.add('is-browsing');
    if (bannerEl) bannerEl.style.display = 'flex';
    if (resumeActionBtn) resumeActionBtn.style.display = 'inline-flex';
    if (btnSubmitAnswer) btnSubmitAnswer.style.display = 'none';
    if (btnSubmitCroq) btnSubmitCroq.style.display = 'none';
    if (shortcutHint) {
      shortcutHint.textContent = activeEntry?.type === 'clinical_case'
        ? 'Mode Révision Cas Clinique : ←/→ sous-questions & Tuteur IA actif'
        : 'Mode Révision : QCM en lecture seule & Tuteur IA actif';
    }
  }

  const btnSnooze = document.getElementById('btn-snooze-question');
  if (btnSnooze) {
    btnSnooze.style.display = (appState.historyCursor === -1 && !appState.isCurrentQuestionAnswered) ? 'inline-flex' : 'none';
  }
}

function renderHistoryQuestion(historyEntry) {
  if (!historyEntry) return;
  if (historyEntry.type === 'clinical_case') {
    renderClinicalCaseHistoryView(historyEntry);
    return;
  }
  if (!historyEntry.question) return;
  const stepperBar = document.getElementById('arena-clinical-sequential-stepper');
  if (stepperBar) stepperBar.style.display = 'none';
  const synthBox = document.getElementById('arena-clinical-history-synthesis');
  if (synthBox) synthBox.style.display = 'none';
  const scrollContainer = document.getElementById('arena-clinical-scroll-container');
  if (scrollContainer) scrollContainer.style.display = 'none';
  const qTextReset = document.getElementById('arena-question-text');
  if (qTextReset) qTextReset.style.display = 'block';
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
  const secondPassBar = document.getElementById('arena-victory-second-pass-bar');
  if (secondPassBar) secondPassBar.style.display = 'none';

  updateHistoryNavUI();
  updateArenaFlagButtonUI(q);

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
    const cleanType = String(q.type || 'QCM').replace(/[^a-z0-9_-]/gi, '');
    typePill.textContent = q.type || 'QCM';
    typePill.className = `tag-pill tag-${cleanType.toLowerCase() || 'qcm'}`;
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
      optionsContainer.style.pointerEvents = 'auto';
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
          ? '<span class="option-status-badge is-correct">✓ VRAIE</span>'
          : (userPicked ? '<span class="option-status-badge is-wrong">✗ Votre choix</span>' : '');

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
  renderPersonalNoteBox(q, true);
  const views = getDomViews();
  refreshLucide(views.arena);
}

window.navigateHistoryPrev = function() {
  if (appState.answeredHistory.length === 0) return;
  if (appState.historyCursor < appState.answeredHistory.length - 1) {
    appState.historyCursor++;
    renderHistoryQuestion(appState.answeredHistory[appState.historyCursor]);
  }
};

function navigateToDistinctPreviousQuestion() {
  if (!Array.isArray(appState.answeredHistory) || appState.answeredHistory.length === 0) {
    showAppToast("Aucune question précédente dans l'historique.", { type: 'info', durationMs: 2000 });
    return false;
  }
  if (appState.historyCursor === -1) {
    if (appState.answeredHistory.length >= 2) {
      appState.historyCursor = 1;
      renderHistoryQuestion(appState.answeredHistory[1]);
      return true;
    }
    showAppToast("Aucune question précédente dans l'historique.", { type: 'info', durationMs: 2000 });
    return false;
  }
  if (appState.historyCursor < appState.answeredHistory.length - 1) {
    appState.historyCursor++;
    renderHistoryQuestion(appState.answeredHistory[appState.historyCursor]);
    return true;
  }
  showAppToast("Début de l'historique récent atteint.", { type: 'info', durationMs: 2000 });
  return false;
}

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
  const views = getDomViews();
  refreshLucide(views.arena);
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
    const views = getDomViews();
    refreshLucide(views.arena);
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
    const views = getDomViews();
    refreshLucide(views.arena);
  }
};

// ============================================================================
// OPTION ELIMINATION (STRIKE-THROUGH) & STATUS BADGES
// ============================================================================
function applyOptionStatusBadge(itemElement, isCorrect, labelText) {
  if (!itemElement) return;
  const elimBtn = itemElement.querySelector?.('.btn-option-eliminate');
  if (elimBtn) elimBtn.style.display = 'none';
  const existing = itemElement.querySelector?.('.option-status-badge');
  if (existing && typeof existing.remove === 'function') existing.remove();

  const badge = document.createElement('span');
  badge.className = `option-status-badge ${isCorrect ? 'is-correct' : 'is-wrong'}`;
  badge.textContent = labelText;
  itemElement.appendChild(badge);
}

function toggleOptionElimination(itemElement) {
  if (!itemElement || appState.isCurrentQuestionAnswered) return;
  const optId = itemElement.dataset.optId;
  if (optId === undefined) return;

  if (!appState.eliminatedOptionIds) {
    appState.eliminatedOptionIds = new Set();
  }

  const elimBtn = itemElement.querySelector?.('.btn-option-eliminate');
  if (appState.eliminatedOptionIds.has(optId)) {
    appState.eliminatedOptionIds.delete(optId);
    itemElement.classList.remove('is-eliminated');
    if (elimBtn) elimBtn.setAttribute('aria-pressed', 'false');
  } else {
    appState.eliminatedOptionIds.add(optId);
    itemElement.classList.add('is-eliminated');
    if (elimBtn) elimBtn.setAttribute('aria-pressed', 'true');

    // Eliminating a selected option deselects it cleanly
    if (appState.selectedOptionIds.has(optId)) {
      appState.selectedOptionIds.delete(optId);
      itemElement.classList.remove('selected');
      itemElement.setAttribute?.('aria-checked', 'false');
      const btnSubmit = document.getElementById('btn-submit-answer');
      if (btnSubmit) btnSubmit.disabled = appState.selectedOptionIds.size === 0;
      const btnClinicalSave = document.getElementById('btn-clinical-save-next');
      if (btnClinicalSave && appState.isClinicalRunActive && appState.clinicalRunState?.mode === 'sequential') {
        btnClinicalSave.disabled = appState.selectedOptionIds.size === 0;
      }
    }
  }
}

// ============================================================================
// QUIZ ARENA (QUESTION DISPLAY & SUBMISSION)
// ============================================================================
function loadNextArenaQuestion() {
  arenaEnsureDelegatedListeners();
  arenaBindToolsControls();
  closeSelectionTranslatePopover();
  appState.isCurrentQuestionAnswered = false;
  appState.historyCursor = -1;
  updateHistoryNavUI();

  const croqInput = document.getElementById('arena-croq-input');
  if (croqInput) {
    croqInput.disabled = false;
  }

  const secondPassBar = document.getElementById('arena-victory-second-pass-bar');
  if (secondPassBar) secondPassBar.style.display = 'none';

  if (!appState.isClinicalRunActive) {
    updateClinicalRunBarUI();
    const stepperBar = document.getElementById('arena-clinical-sequential-stepper');
    if (stepperBar) stepperBar.style.display = 'none';
    const synthBox = document.getElementById('arena-clinical-history-synthesis');
    if (synthBox) synthBox.style.display = 'none';
    const scrollContainer = document.getElementById('arena-clinical-scroll-container');
    if (scrollContainer) scrollContainer.style.display = 'none';
    const questionText = document.getElementById('arena-question-text');
    if (questionText) questionText.style.display = 'block';
  }

  appState.currentQuestion = queueEngine.getCurrentQuestion();
  appState.selectedOptionIds.clear();
  appState.eliminatedOptionIds?.clear();
  appState.isEvaluating = false;

  if (appState.currentQuestion) {
    markQuestionTransition();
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
  renderPersonalNoteBox(null, false);
  document.querySelectorAll('.option-item').forEach(el => el.classList.remove('correct-highlight', 'wrong-highlight', 'is-eliminated'));
  const defaultActions = document.getElementById('arena-default-actions');
  if (defaultActions) defaultActions.style.display = 'flex';
  const btnSnooze = document.getElementById('btn-snooze-question');
  if (btnSnooze) btnSnooze.style.display = 'inline-flex';
  updateArenaSnoozePill();
  updateArenaSessionHud();

  if (!appState.currentQuestion) {
    updateArenaFlagButtonUI(null);
    showVictoryScreen();
    return;
  }

  const curQ = appState.currentQuestion;
  const modCtx = resolveAiModuleContext(curQ);
  const stats = queueEngine.getQuestionStats(curQ.uid);

  updateArenaFlagButtonUI(curQ);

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
    const cleanType = String(curQ.type || 'QCM').replace(/[^a-z0-9_-]/gi, '');
    typePill.textContent = curQ.type || 'QCM';
    typePill.className = `tag-pill tag-${cleanType.toLowerCase() || 'qcm'}`;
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
  if (optionsContainer) {
    optionsContainer.style.pointerEvents = 'auto';
    optionsContainer.classList?.remove('is-answered-readonly');
  }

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
    if (shortcutHint) shortcutHint.textContent = 'Mode CROQ : Ctrl+Entrée pour évaluer • [?] aide';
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
    if (shortcutHint) shortcutHint.textContent = 'Raccourcis : [A-E / 1-5] cocher, [Clic droit] barrer, [Entrée] valider, [?] aide';

    renderOptionsList(curQ.options || []);
  }

  const views = getDomViews();
  refreshLucide(views.arena);
}

function isActiveArenaQuestionLocked() {
  if (appState.isCurrentQuestionAnswered) return true;
  if (appState.isClinicalRunActive && appState.clinicalRunState?.mode === 'sequential') {
    const subQ = appState.clinicalRunState.subQuestions?.[appState.clinicalRunState.currentIndex];
    if (subQ && appState.clinicalRunState.cardEvaluations?.[subQ.uid]) return true;
  }
  return false;
}

function renderOptionsList(options) {
  const container = document.getElementById('arena-options-container');
  if (!container) return;
  container.innerHTML = '';
  container.style.pointerEvents = 'auto';
  container.classList?.toggle('is-answered-readonly', isActiveArenaQuestionLocked());
  appState.eliminatedOptionIds?.clear();
  const optionTapTracker = createDoubleTapTracker({ maxDelayMs: 480, maxDistPx: 36 });

  options.forEach((opt, idx) => {
    const item = document.createElement('div');
    item.className = 'option-item';
    const optId = String(opt.id !== undefined ? opt.id : idx);
    item.dataset.optId = optId;
    const letter = opt.letter || String.fromCharCode(65 + idx);
    item.dataset.letter = letter;
    item.setAttribute('tabindex', '0');
    item.setAttribute('role', 'checkbox');
    item.setAttribute('aria-checked', 'false');

    item.innerHTML = `
      <div class="option-letter">${escapeHtml(letter)}</div>
      <div class="option-text">${parseMarkdownInline(opt.text)}</div>
      <button type="button" class="btn-option-eliminate" title="Éliminer / rétablir cette proposition (clic droit)" aria-label="Éliminer la proposition ${escapeHtml(letter)}" aria-pressed="false">✕</button>
    `;

    const elimBtn = item.querySelector?.('.btn-option-eliminate');
    if (elimBtn) {
      elimBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleOptionElimination(item);
      });
    }

    item.addEventListener('contextmenu', (e) => {
      if (hasActiveTextSelection()) return;
      if (isActiveArenaQuestionLocked()) return;
      e.preventDefault();
      toggleOptionElimination(item);
    });

    let downPos = null;
    const recordItemDown = (e) => {
      if (e && (e.button === undefined || e.button === 0)) {
        downPos = { x: e.clientX || 0, y: e.clientY || 0 };
      }
    };
    item.addEventListener('pointerdown', recordItemDown);
    item.addEventListener('mousedown', recordItemDown);

    item.addEventListener('click', (e) => {
      if (e && e.target && typeof e.target.closest === 'function' && e.target.closest('.btn-option-eliminate')) {
        return;
      }

      if (hasActiveTextSelection()) {
        optionTapTracker.reset();
        return;
      }

      if (isActiveArenaQuestionLocked()) return;

      const x = e?.clientX || 0;
      const y = e?.clientY || 0;
      const wasDrag = Boolean(downPos && Math.hypot(x - downPos.x, y - downPos.y) > 8);
      downPos = null;

      const tapAction = evaluateOptionTapAction({
        tracker: optionTapTracker,
        key: optId,
        x,
        y,
        detail: e?.detail,
        wasDrag,
        quickGesturesEnabled: isQuickGesturesEnabled() && !appState.isEvaluating
      });
      if (tapAction === 'ignore') {
        e?.stopPropagation?.();
        return;
      }
      if (tapAction === 'double') {
        ensureOptionSelected(item);
        closeSelectionTranslatePopover({ clearSelection: true });
        e?.stopPropagation?.();
        handleSubmitQcm();
        return;
      }

      toggleOptionSelection(item);
    });

    item.addEventListener('keydown', (e) => {
      if (e.key === ' ') {
        if (e.target && typeof e.target.closest === 'function' && e.target.closest('.btn-option-eliminate')) {
          return;
        }
        e.preventDefault();
        e.stopPropagation();
        toggleOptionSelection(item);
      }
    });

    container.appendChild(item);
  });
}

function syncOptionSubmitButtonsState() {
  const btnSubmit = document.getElementById('btn-submit-answer');
  if (btnSubmit) {
    btnSubmit.disabled = appState.selectedOptionIds.size === 0;
  }

  const btnClinicalSave = document.getElementById('btn-clinical-save-next');
  if (btnClinicalSave && appState.isClinicalRunActive && appState.clinicalRunState && appState.clinicalRunState.mode === 'sequential') {
    btnClinicalSave.disabled = appState.selectedOptionIds.size === 0;
  }
}

function ensureOptionSelected(itemElement) {
  if (!itemElement) return;
  const optId = itemElement.dataset.optId;

  if (appState.eliminatedOptionIds?.has(optId) || itemElement.classList?.contains?.('is-eliminated')) {
    appState.eliminatedOptionIds?.delete(optId);
    itemElement.classList?.remove('is-eliminated');
    const elimBtn = itemElement.querySelector?.('.btn-option-eliminate');
    if (elimBtn) elimBtn.setAttribute('aria-pressed', 'false');
  }

  if (!appState.selectedOptionIds.has(optId)) {
    appState.selectedOptionIds.add(optId);
    itemElement.classList.add('selected');
    itemElement.setAttribute?.('aria-checked', 'true');
  }

  syncOptionSubmitButtonsState();
}

function toggleOptionSelection(itemElement) {
  if (!itemElement) return;
  const optId = itemElement.dataset.optId;

  // Selecting an eliminated option un-eliminates it smoothly
  if (appState.eliminatedOptionIds?.has(optId) || itemElement.classList?.contains?.('is-eliminated')) {
    appState.eliminatedOptionIds?.delete(optId);
    itemElement.classList?.remove('is-eliminated');
    const elimBtn = itemElement.querySelector?.('.btn-option-eliminate');
    if (elimBtn) elimBtn.setAttribute('aria-pressed', 'false');
  }

  if (appState.selectedOptionIds.has(optId)) {
    appState.selectedOptionIds.delete(optId);
    itemElement.classList.remove('selected');
    itemElement.setAttribute?.('aria-checked', 'false');
  } else {
    appState.selectedOptionIds.add(optId);
    itemElement.classList.add('selected');
    itemElement.setAttribute?.('aria-checked', 'true');
  }

  syncOptionSubmitButtonsState();
}

function selectOptionByIndex(index) {
  if (!appState.currentQuestion || appState.currentQuestion.is_croq || appState.isCurrentQuestionAnswered) return;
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
      "Service IA momentanément indisponible. Évaluation locale de secours activée.",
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

  if (!appState.sessionStats) appState.sessionStats = { answered: 0, correct: 0 };
  appState.sessionStats.answered += 1;
  appState.sessionStats.correct += 1;
  updateArenaSessionHud();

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

  const optionsContainer = document.getElementById('arena-options-container');
  if (optionsContainer) {
    optionsContainer.style.pointerEvents = 'auto';
    optionsContainer.classList?.add('is-answered-readonly');
  }

  if (curQ.options) {
    document.querySelectorAll('.option-item').forEach(el => {
      const letter = el.dataset.letter;
      const isCor = (curQ.options || []).some(o => o.letter === letter && o.is_correct);
      if (isCor) {
        el.classList.add('correct-highlight');
        applyOptionStatusBadge(el, true, '✓ VRAIE');
      } else {
        const elimBtn = el.querySelector?.('.btn-option-eliminate');
        if (elimBtn) elimBtn.style.display = 'none';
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
  renderPersonalNoteBox(curQ, true);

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

  if (!appState.sessionStats) appState.sessionStats = { answered: 0, correct: 0 };
  appState.sessionStats.answered += 1;
  updateArenaSessionHud();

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

  const optionsContainer = document.getElementById('arena-options-container');
  if (optionsContainer) {
    optionsContainer.style.pointerEvents = 'auto';
    optionsContainer.classList?.add('is-answered-readonly');
  }

  if (targetQuestion.options) {
    document.querySelectorAll('.option-item').forEach(el => {
      const letter = el.dataset.letter;
      const isSelected = userAnswerLetters.includes(letter);
      const isCor = (targetQuestion.options || []).some(o => o.letter === letter && o.is_correct);

      if (isSelected && !isCor) {
        el.classList.add('wrong-highlight');
        applyOptionStatusBadge(el, false, '✗ Votre choix');
      } else if (isCor) {
        el.classList.add('correct-highlight');
        applyOptionStatusBadge(el, true, '✓ VRAIE');
      } else {
        const elimBtn = el.querySelector?.('.btn-option-eliminate');
        if (elimBtn) elimBtn.style.display = 'none';
      }
    });
  }

  renderPersonalNoteBox(targetQuestion, true);

  const aiNoteContainer = document.getElementById('error-modal-ai-note');
  if (modals.error) {
    modals.error.dataset.questionUid = targetUid;
    const modalContent = modals.error.querySelector?.('.modal-content');
    if (modalContent && typeof modalContent.setAttribute === 'function' && !modalContent.getAttribute?.('tabindex')) {
      modalContent.setAttribute('tabindex', '-1');
    }
    openModal(modals.error, {
      initialFocusSelector: '.modal-content',
      onClose: closeErrorModalAndContinue
    });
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

  // Skip auto-creating a fake "Consultation & Révision" notebook note: the actual mistake note is saved right below
  saveAiExplanationForQuestion(targetUid, reasoningObj.note, reasoningObj.modelUsed, targetQuestion, { skipNotebookSave: true });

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

  const notesCount = queueEngine.getModuleNoteCount();
  const badgeEl = document.getElementById('notebook-count-badge');
  if (badgeEl) badgeEl.textContent = notesCount;

  refreshLucide(modals.error);
}

function closeErrorModalAndContinue() {
  const modals = getDomModals();
  if (modals.error) {
    closeModal(modals.error);
  }
  loadNextArenaQuestion();
}

function showVictoryScreen() {
  const snoozedCount = queueEngine.getSnoozedCountToday();
  const btnSnooze = document.getElementById('btn-snooze-question');
  if (btnSnooze) btnSnooze.style.display = 'none';

  const secondPassBar = document.getElementById('arena-victory-second-pass-bar');
  const secondPassBtn = document.getElementById('btn-victory-second-pass');

  const qTextEl = document.getElementById('arena-question-text');
  if (qTextEl) {
    if (snoozedCount > 0) {
      if (secondPassBar) secondPassBar.style.display = 'none';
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
            <button type="button" class="btn-primary-large" id="btn-victory-unsnooze" style="margin:0;">
              <span>Réintégrer les questions reportées</span>
            </button>
            <button type="button" class="btn-secondary" id="btn-victory-home" style="margin:0;">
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
          <button type="button" class="btn-primary-large" id="btn-victory-home" style="margin:0 auto;">
            Retour au Dashboard
          </button>
        </div>
      `;
      if (secondPassBar) {
        secondPassBar.style.display = 'flex';
        refreshLucide(secondPassBar);
      }
      if (secondPassBtn) {
        secondPassBtn.onclick = async () => {
          const ok = await showConfirmModal({
            title: 'Démarrer un 2ème tour complet ?',
            message: 'La progression SRS des questions de ce module sera réinitialisée pour recommencer un tour complet. Votre Carnet IA, vos favoris et votre historique d\'étude restent intacts.',
            confirmLabel: 'Lancer le 2ème tour',
            isDanger: true
          });
          if (ok) {
            queueEngine.resetSessionProgress();
            appState.firebaseSyncService?.triggerAutoPush();
            updateDashboardUI();
            loadNextArenaQuestion();
            showAppToast('🔄 2ème tour lancé ! Bon courage !', { type: 'success' });
          }
        };
      }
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
function isAiChatboxOpen() {
  const chatbox = document.getElementById('arena-ai-chatbox');
  const disp = chatbox?.style?.display;
  return Boolean(disp && disp !== 'none');
}

function closeAiChatbox() {
  window.toggleArenaChat?.(false);
}

function toggleAiChatbox(forceOpen = null) {
  window.toggleArenaChat?.(forceOpen);
}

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
  arenaEnsureDelegatedListeners();
  const chatbox = document.getElementById('arena-ai-chatbox');
  const btn = document.getElementById('btn-arena-ai-chat');
  if (!chatbox) return;

  const isOpen = (forceOpen !== null) ? !forceOpen : (chatbox.style.display !== 'none' && chatbox.style.display !== '');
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
  arenaEnsureDelegatedListeners();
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
    if (chatbox && chatbox.style.display !== 'none' && chatbox.style.display !== '') {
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

        ctxEl.innerHTML = `${escapeHtml(modCtx.moduleName)} — <span class="chatbox-chapter-blurred ${blurClass}" data-arena-action="toggle-chapter" tabindex="0" role="button" title="${blurTitle}">${escapeHtml(effQ.chapterTitle || 'Général')}</span>${histSuffix}`;
      }
    }
  }
}

function renderChatWelcome() {
  arenaEnsureDelegatedListeners();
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
        <p>Je connais par cœur l'énoncé, le cas clinique, les propositions et la justification officielle de ce QCM ${isHistory ? '<strong>en cours de consultation</strong>' : ''} en <strong class="chatbox-chapter-blurred ${blurClass}" data-arena-action="toggle-chapter" tabindex="0" role="button" title="${blurTitle}">${escapeHtml(chapTitle)}</strong>.</p>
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
  if (appState.arenaChatHistory.length > 16) {
    appState.arenaChatHistory.splice(0, appState.arenaChatHistory.length - 16);
  }
  if (targetUid) {
    appState.questionChatHistories[targetUid] = [...appState.arenaChatHistory];
    const chatKeys = Object.keys(appState.questionChatHistories);
    if (chatKeys.length > 20) {
      const oldestKeys = chatKeys.slice(0, chatKeys.length - 20);
      oldestKeys.forEach(k => { if (k !== targetUid) delete appState.questionChatHistories[k]; });
    }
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
      errBubble.innerHTML = `⚠️ ${escapeHtml(summarizeGeminiError(err))}`;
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
// Carnet de Raisonnement IA & Sélection Intelligente des Chapitres
// ============================================================================

const NOTEBOOK_PAGE_SIZE = 30;

const NOTEBOOK_VALID_STATUSES = new Set(['all', 'unmastered', 'mastered', 'no-ai', 'flagged']);

let notebookSelectedChapter = '';
let notebookSortBy = 'date'; // 'date' | 'mistakes' | 'chapter' | 'score'
let notebookSortOrder = 'desc'; // 'desc' | 'asc'
let notebookViewMode = 'chapter'; // 'chapter' | 'flat'
let notebookStatusFilter = 'all'; // 'all' | 'unmastered' | 'mastered' | 'no-ai' | 'flagged'
let notebookVisibleLimit = NOTEBOOK_PAGE_SIZE;
let notebookUiBound = false;
let notebookChaptersModalBound = false;

function notebookFindQuestion(uid) {
  if (!uid) return null;
  if (typeof queueEngine.findQuestionGlobally === 'function') {
    return queueEngine.findQuestionGlobally(uid, appState.questionsMap);
  }
  return findQuestionGlobally(uid, appState.questionsMap);
}

function notebookNavigateToArena() {
  if (typeof window !== 'undefined' && typeof window.switchView === 'function') {
    window.switchView('arena');
  } else if (typeof navigateToView === 'function') {
    navigateToView('arena');
  }
}

function notebookIsAiGeneratedAttempt(attempt) {
  if (!attempt || !attempt.modelUsed) return false;
  const model = String(attempt.modelUsed).toLowerCase();
  if (!model.trim()) return false;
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

function notebookSyncStatusFilterUI() {
  const filterWrap = document.getElementById('notebook-status-filter');
  if (!filterWrap) return;
  filterWrap.querySelectorAll('[data-status]').forEach(btn => {
    const isActive = btn.getAttribute('data-status') === notebookStatusFilter;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
  });
}

function notebookSyncClearSearchBtn() {
  const searchInput = document.getElementById('notebook-search-input');
  const clearBtn = document.getElementById('btn-clear-notebook-search');
  if (clearBtn && searchInput) {
    clearBtn.style.display = (searchInput.value || '').trim().length > 0 ? 'inline-flex' : 'none';
  }
}

function resetNotebookViewFilters() {
  notebookSelectedChapter = '';
  notebookStatusFilter = 'all';
  notebookVisibleLimit = NOTEBOOK_PAGE_SIZE;
  const chapFilterSelect = document.getElementById('notebook-chapter-filter');
  if (chapFilterSelect) chapFilterSelect.value = '';
  const notebookSearch = document.getElementById('notebook-search-input');
  if (notebookSearch) notebookSearch.value = '';
  notebookSyncClearSearchBtn();
  notebookSyncStatusFilterUI();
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

function setNotebookStatusFilter(status = 'all') {
  notebookStatusFilter = NOTEBOOK_VALID_STATUSES.has(status) ? status : 'all';
  notebookVisibleLimit = NOTEBOOK_PAGE_SIZE;
  notebookSyncStatusFilterUI();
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
  const dirText = notebookSortOrder === 'desc' ? 'Décroissant' : 'Croissant';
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
    label.textContent = 'Décroissant';
    btn.setAttribute('data-order', 'desc');
    btn.title = 'Ordre actuel : Décroissant (Max vers Min). Cliquer pour passer en Croissant.';
    if (icon) icon.setAttribute('data-lucide', 'arrow-down-wide-narrow');
  } else {
    label.textContent = 'Croissant';
    btn.setAttribute('data-order', 'asc');
    btn.title = 'Ordre actuel : Croissant (Min vers Max). Cliquer pour passer en Décroissant.';
    if (icon) icon.setAttribute('data-lucide', 'arrow-up-narrow-wide');
  }
  refreshLucide(btn);
}

function renderQuestionCard(q, gIdx, qIdx, rankNumber = null) {
  const qDomId = `qcard_${gIdx}_${qIdx}`;
  const latestAttempt = q.attempts[0];
  const safeUid = escapeHtml(q.questionUid || '');
  const safeNoteId = escapeHtml(latestAttempt.id || '');
  const latestDateStr = latestAttempt.timestamp
    ? new Date(latestAttempt.timestamp).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })
    : '';
  const hasRealAi = notebookIsAiGeneratedAttempt(latestAttempt);
  const personalNoteText = typeof queueEngine.getPersonalNote === 'function'
    ? queueEngine.getPersonalNote(q.questionUid)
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
          const label = (attIdx === 0) ? `Dernière analyse (#${q.attempts.length})` : `Tentative #${q.attempts.length - attIdx}`;
          return `
            <button type="button" class="attempt-tab-btn ${attIdx === 0 ? 'active' : ''}" data-notebook-action="switch-attempt" data-card-id="${qDomId}" data-att-idx="${attIdx}">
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
    let fullQ = notebookFindQuestion(att.questionUid);
    if (!fullQ) {
      fullQ = {
        uid: att.questionUid,
        question: att.questionText,
        clinical_case: att.clinicalCase || null,
        chapterTitle: att.chapterTitle || q.chapterTitle,
        options: att.options || [],
        explanation: att.officialExplanation || '',
        croq_answer: att.correctAnswer || '',
        is_croq: q.isCroq
      };
    }
    if (!fullQ.media_urls && att.media_urls) {
      fullQ = { ...fullQ, media_urls: att.media_urls };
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
            <span>Méthode &amp; Analyse Clinique Approfondie (${escapeHtml(att.modelUsed || 'IA Flash')})</span>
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

  const masteryBadgeHtml = q.isMastered ? `
    <span class="note-stat-badge stat-score" title="Question maîtrisée dans le SRS">
      <i data-lucide="check-circle" style="width:11px;height:11px;"></i>
      Maîtrisée
    </span>
  ` : '';

  const flaggedBadgeHtml = q.isFlagged ? `
    <span class="note-stat-badge stat-rank" title="Question marquée à revoir">
      <i data-lucide="bookmark" style="width:11px;height:11px;"></i>
      À revoir
    </span>
  ` : '';

  const questionPreview = q.questionText ? escapeHtml(q.questionText) : 'Question médicale';

  return `
    <div class="note-card grouped-question-card" id="${qDomId}" data-question-uid="${safeUid}">
      <div class="note-card-header clickable-question-header" role="button" tabindex="0" aria-expanded="true" data-notebook-action="toggle-card" data-card-id="${qDomId}" title="Cliquer pour replier ou déplier cette question">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <i data-lucide="chevron-down" class="question-chevron"></i>
          ${rankBadgeHtml}
          <span class="note-chapter">${escapeHtml(q.chapterTitle)}</span>
          <span class="tag-pill ${q.isCroq ? 'tag-croq' : 'tag-qcu'}" style="font-size:0.68rem;padding:2px 8px;">
            ${q.isCroq ? 'CROQ' : 'QCM'}
          </span>
          ${mistakesBadgeHtml}
          ${scoreBadgeHtml}
          ${masteryBadgeHtml}
          ${flaggedBadgeHtml}
        </div>
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
          ${q.attemptsCount > 1 ? `
            <span class="attempts-history-badge">
              <i data-lucide="history" style="width:13px;height:13px;"></i>
              ${q.attemptsCount} tentatives
            </span>
          ` : ''}
          <span class="note-date"><i data-lucide="calendar" style="width:11px;height:11px;display:inline;vertical-align:middle;margin-right:2px;"></i>${escapeHtml(latestDateStr)}</span>
        </div>
      </div>
      <div class="question-collapsed-preview" role="button" tabindex="0" aria-expanded="false" data-notebook-action="toggle-card" data-card-id="${qDomId}" title="Cliquer pour déplier l'analyse complète de la question">
        <i data-lucide="file-text" style="width:14px;height:14px;color:var(--cyan);flex-shrink:0;"></i>
        <span class="question-collapsed-text">${questionPreview}</span>
      </div>
      ${switcherHtml}
      <div class="attempt-content-container">
        ${panelsHtml}
        <div class="arena-personal-note-box notebook-personal-note-box">
          <div class="personal-note-header">
            <span style="display:inline-flex;align-items:center;gap:6px;font-weight:700;font-size:0.78rem;color:var(--amber);">
              <i data-lucide="pen-line" style="width:13px;height:13px;"></i>
              <span>Mémo personnel concours</span>
            </span>
            <div style="display:inline-flex;align-items:center;gap:8px;">
              <span class="personal-note-status" data-personal-status-uid="${safeUid}">${personalNoteText ? 'Enregistré' : ''}</span>
              <button type="button" class="btn-note-action" data-notebook-action="save-personal-note" data-uid="${safeUid}">
                <i data-lucide="save" style="width:12px;height:12px;"></i>
                <span>Enregistrer</span>
              </button>
            </div>
          </div>
          <textarea class="personal-note-textarea" rows="2" data-personal-note-uid="${safeUid}" placeholder="Ajoutez votre mémo personnel, moyen mnémotechnique ou référence de cours...">${escapeHtml(personalNoteText)}</textarea>
        </div>
        <div class="notebook-card-actions">
          <button type="button" class="btn-note-action" data-notebook-action="ai-analyze" data-uid="${safeUid}" data-note-id="${safeNoteId}">
            <i data-lucide="sparkles" style="width:13px;height:13px;color:var(--cyan);"></i>
            <span>${hasRealAi ? "Régénérer l'analyse IA" : 'Analyser par IA (Gemini Flash)'}</span>
          </button>
          <button type="button" class="btn-note-action" data-notebook-action="drill-question" data-uid="${safeUid}">
            <i data-lucide="target" style="width:13px;height:13px;color:var(--emerald);"></i>
            <span>Driller cette question</span>
          </button>
          <button type="button" class="btn-note-action is-danger" data-notebook-action="delete-note" data-uid="${safeUid}" data-note-id="${safeNoteId}">
            <i data-lucide="trash-2" style="width:13px;height:13px;"></i>
            <span>Supprimer la fiche</span>
          </button>
        </div>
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
  const chapterIdByTitle = new Map();
  const defaultGeneralChap = resolveDefaultChapterForModule();

  (appState.allChapters || []).forEach(ch => {
    if (ch && ch.title && ch.id) {
      chapterIdByTitle.set(ch.title, ch.id);
    }
  });

  notes.forEach(note => {
    const fullQ = notebookFindQuestion(note.questionUid);
    const noteCtx = note.questionUid && (note.questionUid.startsWith('psy_') || note.questionUid.startsWith('gyneco_'))
      ? resolveAiModuleContext({ uid: note.questionUid })
      : null;
    const noteChapFallback = noteCtx ? noteCtx.defaultChapter : defaultGeneralChap;
    const chap = (fullQ && fullQ.chapterTitle) || (note.chapterTitle && note.chapterTitle.trim()) || noteChapFallback;
    if (fullQ && fullQ.chapterId && !chapterIdByTitle.has(chap)) {
      chapterIdByTitle.set(chap, fullQ.chapterId);
    }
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
      const fullQ = notebookFindQuestion(primary.questionUid);
      const isCroq = Boolean(primary.isCroq || fullQ?.is_croq);
      const stats = (queueEngine.stats && queueEngine.stats[primary.questionUid]) || null;
      const totalMistakes = Math.max(attempts.length, (stats ? stats.mistakes : 0));
      const latestTimestamp = attempts[0]?.timestamp || 0;
      const latestScore = (attempts[0]?.score !== null && attempts[0]?.score !== undefined) ? attempts[0].score : (isCroq ? 0 : null);
      const isMastered = Boolean(stats && stats.done);
      const isFlagged = typeof queueEngine.isQuestionFlagged === 'function'
        ? queueEngine.isQuestionFlagged(primary.questionUid)
        : Boolean(queueEngine.flaggedQuestions && queueEngine.flaggedQuestions[primary.questionUid]);
      const hasRealAi = notebookIsAiGeneratedAttempt(primary);

      // Apply active status filter at question level
      if (notebookStatusFilter === 'unmastered' && isMastered) continue;
      if (notebookStatusFilter === 'mastered' && !isMastered) continue;
      if (notebookStatusFilter === 'no-ai' && hasRealAi) continue;
      if (notebookStatusFilter === 'flagged' && !isFlagged) continue;

      questions.push({
        questionKey: qKey,
        questionUid: primary.questionUid,
        questionText: primary.questionText || fullQ?.question || fullQ?.statement || '',
        chapterTitle: chapTitle,
        chapterId: fullQ?.chapterId || chapterIdByTitle.get(chapTitle) || '',
        isCroq,
        isMastered,
        isFlagged,
        hasRealAi,
        attemptsCount: attempts.length,
        totalMistakes,
        latestTimestamp,
        latestScore,
        attempts
      });
    }

    if (questions.length === 0) continue;

    questions.sort((a, b) => compareQuestions(a, b, notebookSortBy, notebookSortOrder));

    const chapterLatestTimestamp = Math.max(...questions.map(q => q.latestTimestamp || 0), 0);
    const chapterTotalMistakes = questions.reduce((sum, q) => sum + q.totalMistakes, 0);

    result.push({
      chapterTitle: chapTitle,
      chapterId: chapterIdByTitle.get(chapTitle) || questions[0]?.chapterId || '',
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

function notebookUpdateHeaderExpandedAttr(el, isExpanded) {
  if (!el || typeof el.setAttribute !== 'function') return;
  el.setAttribute('aria-expanded', isExpanded ? 'true' : 'false');
}

window.switchAttemptTab = function(qDomId, activeIdx, clickedBtn) {
  const parentBar = clickedBtn && typeof clickedBtn.closest === 'function'
    ? clickedBtn.closest('.attempts-switcher-bar')
    : null;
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

const notebookLazyGroupRenderers = new Map();

function hydrateNotebookChapterGroup(el) {
  if (!el || !el.id) return;
  const renderer = notebookLazyGroupRenderers.get(el.id);
  if (typeof renderer !== 'function') return;
  const body = el.querySelector?.('.notebook-chapter-body');
  if (body) {
    body.innerHTML = renderer();
    refreshLucide(body);
  }
  notebookLazyGroupRenderers.delete(el.id);
}

window.toggleChapterGroup = function(groupId) {
  const el = document.getElementById(groupId);
  if (!el) return;
  const isNowCollapsed = el.classList.toggle('collapsed');
  if (!isNowCollapsed) {
    hydrateNotebookChapterGroup(el);
  }
  const toggleEl = el.querySelector?.('[data-notebook-action="toggle-chapter"]') || el.querySelector?.('.notebook-chapter-header');
  notebookUpdateHeaderExpandedAttr(toggleEl, !isNowCollapsed);
};

window.toggleQuestionCard = function(cardId, e) {
  if (e && e.target && typeof e.target.closest === 'function' && (e.target.closest('.attempt-tab-btn') || e.target.closest('button') || e.target.closest('a') || e.target.closest('textarea'))) {
    return;
  }
  const card = document.getElementById(cardId);
  if (!card) return;
  const isNowCollapsed = card.classList.toggle('collapsed');
  const header = card.querySelector?.('.clickable-question-header');
  const preview = card.querySelector?.('.question-collapsed-preview');
  notebookUpdateHeaderExpandedAttr(header, !isNowCollapsed);
  notebookUpdateHeaderExpandedAttr(preview, !isNowCollapsed);
};

window.toggleAllChapters = function() {
  const allGroups = document.querySelectorAll('.notebook-chapter-group');
  const allCards = document.querySelectorAll('.grouped-question-card');

  const hasExpandedGroups = Array.from(allGroups).some(g => !g.classList.contains('collapsed'));
  const hasExpandedCards = Array.from(allCards).some(c => !c.classList.contains('collapsed'));
  const shouldCollapse = hasExpandedGroups || (allGroups.length === 0 && hasExpandedCards);

  allGroups.forEach(g => {
    g.classList.toggle('collapsed', shouldCollapse);
    if (!shouldCollapse) {
      hydrateNotebookChapterGroup(g);
    }
    const toggleEl = g.querySelector?.('[data-notebook-action="toggle-chapter"]') || g.querySelector?.('.notebook-chapter-header');
    notebookUpdateHeaderExpandedAttr(toggleEl, !shouldCollapse);
  });
  allCards.forEach(c => {
    c.classList.toggle('collapsed', shouldCollapse);
    notebookUpdateHeaderExpandedAttr(c.querySelector?.('.clickable-question-header'), !shouldCollapse);
    notebookUpdateHeaderExpandedAttr(c.querySelector?.('.question-collapsed-preview'), !shouldCollapse);
  });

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

async function notebookRunAiAnalysis(uid, noteId, triggerBtn) {
  if (!uid) return;

  if (!geminiService) {
    showAppToast('Service IA indisponible.', 'error');
    return;
  }

  const fullQ = notebookFindQuestion(uid);
  if (!fullQ) {
    showAppToast('Question introuvable dans la banque active.', 'error');
    return;
  }

  const originalHtml = triggerBtn ? triggerBtn.innerHTML : '';
  if (triggerBtn) {
    triggerBtn.disabled = true;
    triggerBtn.innerHTML = '<i data-lucide="loader" class="spin" style="width:13px;height:13px;"></i> <span>Analyse IA en cours...</span>';
    refreshLucide(triggerBtn);
  }

  try {
    const existingNotes = queueEngine.getRawReasoningNotes();
    const targetNote = existingNotes.find(n => n && ((noteId && n.id === noteId) || n.questionUid === uid)) || null;
    const isCroq = Boolean(fullQ.is_croq || targetNote?.isCroq);
    const userLetters = Array.isArray(targetNote?.userAnswerLetters) ? targetNote.userAnswerLetters : [];
    const studentCroq = isCroq ? (targetNote?.userAnswer || '') : '';

    const reasoningObj = await geminiService.generateReasoningNote(
      fullQ,
      userLetters,
      isCroq,
      studentCroq
    );

    if (reasoningObj.isFallback && reasoningObj.diagnostic) {
      showAppToast(
        `⚠️ ${reasoningObj.diagnostic}`,
        {
          type: 'warning',
          durationMs: 5500,
          actionLabel: 'Réessayer',
          onAction: () => notebookRunAiAnalysis(uid, noteId, triggerBtn)
        }
      );
      return;
    }

    const correctLetters = isCroq
      ? []
      : (fullQ.options || []).filter(o => o.is_correct).map(o => o.letter);
    const correctText = isCroq
      ? (fullQ.croq_answer || '')
      : (fullQ.options || []).filter(o => o.is_correct).map(o => `${o.letter}. ${o.text}`).join(' | ');

    // Replace auto-healed placeholder note cleanly if present
    if (targetNote && targetNote.id && String(targetNote.id).startsWith('note_auto_')) {
      queueEngine.deleteReasoningNote(targetNote.id);
    }

    queueEngine.saveReasoningNote({
      id: (targetNote && !String(targetNote.id || '').startsWith('note_auto_')) ? targetNote.id : `note_${Date.now()}`,
      questionUid: uid,
      questionText: fullQ.question || fullQ.statement || '',
      clinicalCase: fullQ.clinical_case || null,
      chapterTitle: fullQ.chapterTitle || resolveDefaultChapterForModule(),
      options: fullQ.options || [],
      media_urls: fullQ.media_urls || [],
      userAnswer: targetNote?.userAnswer || (isCroq ? 'Révision Carnet' : userLetters.join(', ')),
      userAnswerLetters: userLetters,
      correctAnswer: correctText,
      officialExplanation: fullQ.explanation || '',
      isCroq,
      score: targetNote?.score ?? null,
      reasoningNote: reasoningObj.note,
      modelUsed: reasoningObj.modelUsed,
      timestamp: Date.now()
    });

    if (appState && appState.aiExplanationsCache) {
      appState.aiExplanationsCache[uid] = {
        note: reasoningObj.note,
        modelUsed: reasoningObj.modelUsed,
        questionText: fullQ.question || fullQ.statement || '',
        chapterTitle: fullQ.chapterTitle || '',
        timestamp: Date.now()
      };
      try {
        localStorage.setItem(getAiCacheKey(), JSON.stringify(appState.aiExplanationsCache));
      } catch {}
    }

    appState.firebaseSyncService?.triggerAutoPush?.();
    showAppToast(`Analyse clinique générée (${reasoningObj.modelUsed}) !`, 'success');
    const searchVal = document.getElementById('notebook-search-input')?.value || '';
    renderNotebookUI(searchVal, { preserveLimit: true });
  } catch (err) {
    const msg = String(err?.message || 'Service IA momentanément indisponible.');
    showAppToast(`Échec de l'analyse IA : ${msg}`, {
      type: 'error',
      durationMs: 5000,
      actionLabel: 'Réessayer',
      onAction: () => notebookRunAiAnalysis(uid, noteId, triggerBtn)
    });
    if (triggerBtn) {
      triggerBtn.disabled = false;
      triggerBtn.innerHTML = originalHtml;
      refreshLucide(triggerBtn);
    }
  }
}

async function notebookDeleteCard(uid, noteId) {
  const confirmed = await showConfirmModal({
    title: 'Supprimer cette fiche ?',
    message: 'Cette fiche sera retirée de votre Carnet de Raisonnement IA. Votre progression SRS reste intacte.',
    confirmLabel: 'Supprimer',
    cancelLabel: 'Annuler',
    isDanger: true
  });
  if (!confirmed) return;

  if (uid && typeof queueEngine.deleteReasoningNotesByQuestionUid === 'function') {
    queueEngine.deleteReasoningNotesByQuestionUid(uid);
  } else if (noteId && typeof queueEngine.deleteReasoningNote === 'function') {
    queueEngine.deleteReasoningNote(noteId);
  }

  appState.firebaseSyncService?.triggerAutoPush?.();
  updateDashboardUI();
  const searchVal = document.getElementById('notebook-search-input')?.value || '';
  renderNotebookUI(searchVal, { preserveLimit: true });
  showAppToast('Fiche supprimée du Carnet.', 'info');
}

async function notebookLaunchSingleQuestionDrill(uid) {
  if (!uid) return;
  if (typeof queueEngine.isQuestionSnoozed === 'function' && queueEngine.isQuestionSnoozed(uid)) {
    queueEngine.unsnoozeQuestion?.(uid);
  }
  let res = queueEngine.initSession(null, { customUids: [uid] });
  if (res && res.queueLength === 0) {
    const st = typeof queueEngine.getQuestionStats === 'function' ? queueEngine.getQuestionStats(uid) : null;
    if (st && st.done) {
      const reopen = await showConfirmModal({
        title: 'Question déjà maîtrisée',
        message: 'Cette question est déjà validée comme maîtrisée. Voulez-vous la remettre en révision (1 validation restante) pour la driller maintenant ?',
        confirmLabel: 'Driller maintenant',
        cancelLabel: 'Annuler',
        isDanger: false
      });
      if (!reopen) return;
      st.done = false;
      st.current = Math.max(0, (st.target || 3) - 1);
      res = queueEngine.initSession(null, { customUids: [uid] });
      appState.firebaseSyncService?.triggerAutoPush?.();
    }
  }
  updateDashboardUI();
  if (res && res.queueLength === 0) {
    showAppToast('Impossible de charger cette question dans la file active.', 'warning');
    return;
  }
  notebookNavigateToArena();
  showAppToast('Question chargée dans l’Arène.', 'success');
}

function notebookSavePersonalNoteFromTextarea(textareaEl, notifyToast = false) {
  if (!textareaEl) return;
  const uid = textareaEl.getAttribute('data-personal-note-uid');
  if (!uid || typeof queueEngine.setPersonalNote !== 'function') return;

  const currentSaved = typeof queueEngine.getPersonalNote === 'function'
    ? queueEngine.getPersonalNote(uid)
    : '';
  const nextVal = String(textareaEl.value || '').trim();
  if (nextVal === currentSaved && !notifyToast) return;

  queueEngine.setPersonalNote(uid, nextVal);
  appState.firebaseSyncService?.triggerAutoPush?.();

  const card = textareaEl.closest?.('.grouped-question-card');
  const statusEl = card?.querySelector?.(`[data-personal-status-uid="${uid}"]`)
    || document.querySelector?.(`[data-personal-status-uid="${uid}"]`);
  if (statusEl) {
    statusEl.textContent = nextVal ? 'Enregistré ✓' : 'Effacé';
  }
  if (notifyToast) {
    showAppToast(nextVal ? 'Mémo personnel enregistré !' : 'Mémo personnel effacé.', 'success');
  }
}

function notebookBindDelegatedEvents() {
  if (notebookUiBound || typeof document === 'undefined') return;
  notebookUiBound = true;

  const openExportBtn = document.getElementById('btn-open-notebook-export');
  if (openExportBtn) {
    openExportBtn.addEventListener('click', () => {
      openNotebookExportModal();
    });
  }
  bindNotebookExportModalControls();

  const statusFilterEl = document.getElementById('notebook-status-filter');
  if (statusFilterEl) {
    statusFilterEl.addEventListener('click', (e) => {
      const btn = e.target && typeof e.target.closest === 'function'
        ? e.target.closest('[data-status]')
        : null;
      if (!btn) return;
      setNotebookStatusFilter(btn.getAttribute('data-status') || 'all');
      const searchVal = document.getElementById('notebook-search-input')?.value || '';
      renderNotebookUI(searchVal);
    });
  }

  const searchInput = document.getElementById('notebook-search-input');
  const clearSearchBtn = document.getElementById('btn-clear-notebook-search');
  if (searchInput) {
    searchInput.addEventListener('input', notebookSyncClearSearchBtn);
  }
  if (clearSearchBtn && searchInput) {
    clearSearchBtn.addEventListener('click', () => {
      searchInput.value = '';
      notebookSyncClearSearchBtn();
      renderNotebookUI('');
      searchInput.focus?.();
    });
  }

  const listEl = document.getElementById('notebook-notes-list');
  if (listEl) {
    listEl.addEventListener('click', (e) => {
      const target = e.target;
      const actionEl = target && typeof target.closest === 'function'
        ? target.closest('[data-notebook-action]')
        : null;
      if (!actionEl) return;

      const action = actionEl.getAttribute('data-notebook-action');

      if (action === 'toggle-chapter') {
        if (target.closest('[data-notebook-action="drill-chapter"]')) return;
        const groupId = actionEl.getAttribute('data-group-id');
        if (groupId) window.toggleChapterGroup(groupId);
      } else if (action === 'toggle-card') {
        const cardId = actionEl.getAttribute('data-card-id');
        if (cardId) window.toggleQuestionCard(cardId, e);
      } else if (action === 'switch-attempt') {
        const cardId = actionEl.getAttribute('data-card-id');
        const attIdx = parseInt(actionEl.getAttribute('data-att-idx'), 10) || 0;
        if (cardId) window.switchAttemptTab(cardId, attIdx, actionEl);
      } else if (action === 'load-more') {
        window.loadMoreNotebookNotes();
      } else if (action === 'ai-analyze') {
        const uid = actionEl.getAttribute('data-uid') || '';
        const noteId = actionEl.getAttribute('data-note-id') || '';
        notebookRunAiAnalysis(uid, noteId, actionEl);
      } else if (action === 'drill-question') {
        const uid = actionEl.getAttribute('data-uid') || '';
        if (uid) {
          notebookLaunchSingleQuestionDrill(uid);
        }
      } else if (action === 'drill-chapter') {
        e.stopPropagation();
        const chId = actionEl.getAttribute('data-chapter-id') || '';
        const chTitle = actionEl.getAttribute('data-chapter-title') || 'ce cours';
        const fallbackUids = (actionEl.getAttribute('data-chapter-uids') || '').split(',').filter(Boolean);
        let res = null;
        if (chId) {
          res = queueEngine.initSession([chId]);
        } else if (fallbackUids.length > 0) {
          res = queueEngine.initSession(null, { customUids: fallbackUids });
        } else {
          return;
        }
        updateDashboardUI();
        if (res && res.queueLength === 0) {
          showAppToast(`Toutes les questions de « ${chTitle} » sont déjà maîtrisées ou reportées aujourd'hui.`, 'info');
          return;
        }
        notebookNavigateToArena();
        showAppToast(`Drill lancé : ${chTitle}`, 'success');
      } else if (action === 'delete-note') {
        const uid = actionEl.getAttribute('data-uid') || '';
        const noteId = actionEl.getAttribute('data-note-id') || '';
        notebookDeleteCard(uid, noteId);
      } else if (action === 'save-personal-note') {
        const uid = actionEl.getAttribute('data-uid') || '';
        const card = actionEl.closest?.('.grouped-question-card');
        const textarea = card?.querySelector?.(`[data-personal-note-uid="${uid}"]`);
        notebookSavePersonalNoteFromTextarea(textarea, true);
      }
    });

    listEl.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const target = e.target;
      if (!target || target.tagName === 'TEXTAREA' || target.tagName === 'INPUT') return;
      const actionEl = typeof target.closest === 'function'
        ? target.closest('[data-notebook-action="toggle-chapter"], [data-notebook-action="toggle-card"]')
        : null;
      if (!actionEl || target !== actionEl) return;

      e.preventDefault();
      const action = actionEl.getAttribute('data-notebook-action');
      if (action === 'toggle-chapter') {
        const groupId = actionEl.getAttribute('data-group-id');
        if (groupId) window.toggleChapterGroup(groupId);
      } else if (action === 'toggle-card') {
        const cardId = actionEl.getAttribute('data-card-id');
        if (cardId) window.toggleQuestionCard(cardId, null);
      }
    });

    listEl.addEventListener('focusout', (e) => {
      const target = e.target;
      if (target && target.matches && target.matches('textarea[data-personal-note-uid]')) {
        notebookSavePersonalNoteFromTextarea(target, false);
      }
    });
  }
}

function appendNotebookPaginationButton(parentTarget, renderedCount, totalQuestions) {
  if (!parentTarget || renderedCount >= totalQuestions) return;
  const remaining = totalQuestions - renderedCount;
  const nextCount = Math.min(NOTEBOOK_PAGE_SIZE, remaining);

  const wrap = document.createElement('div');
  wrap.className = 'notebook-pagination-wrap';
  wrap.innerHTML = `
    <button type="button" class="btn-notebook-load-more" data-notebook-action="load-more">
      <i data-lucide="chevron-down" style="width:15px;height:15px;"></i>
      <span>Charger les ${nextCount} fiche${nextCount > 1 ? 's' : ''} suivante${nextCount > 1 ? 's' : ''} (${renderedCount}/${totalQuestions} affichées)</span>
    </button>
  `;
  parentTarget.appendChild(wrap);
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
    const modNotesCount = typeof queueEngine.getModuleNoteCount === 'function'
      ? queueEngine.getModuleNoteCount(mod.id)
      : queueEngine.getRawReasoningNotes(mod.id).length;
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
  notebookBindDelegatedEvents();
  notebookSyncClearSearchBtn();
  notebookSyncStatusFilterUI();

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
    const fullQ = notebookFindQuestion(n.questionUid);
    const optionsText = fullQ && fullQ.options ? fullQ.options.map(o => o.text).join(' ').toLowerCase() : '';
    const explanationText = (fullQ && fullQ.explanation ? fullQ.explanation.toLowerCase() : '') || (n.officialExplanation ? n.officialExplanation.toLowerCase() : '');
    const qText = (fullQ && fullQ.question ? fullQ.question.toLowerCase() : '') || (n.questionText ? n.questionText.toLowerCase() : '');
    const chapText = (fullQ && fullQ.chapterTitle ? fullQ.chapterTitle.toLowerCase() : '') || (n.chapterTitle ? n.chapterTitle.toLowerCase() : '');
    const personalNote = (typeof queueEngine.getPersonalNote === 'function' ? queueEngine.getPersonalNote(n.questionUid) : '').toLowerCase();

    return qText.includes(q) ||
      chapText.includes(q) ||
      personalNote.includes(q) ||
      (n.reasoningNote && n.reasoningNote.toLowerCase().includes(q)) ||
      (n.userAnswer && n.userAnswer.toLowerCase().includes(q)) ||
      optionsText.includes(q) ||
      explanationText.includes(q);
  });

  const views = getDomViews();
  const summaryBar = document.getElementById('notebook-summary-bar');
  const groupedChapters = groupNotesByChapterAndQuestion(filtered);

  if (groupedChapters.length === 0) {
    if (summaryBar) summaryBar.style.display = 'none';
    const hasFilterActive = Boolean(filterText || notebookSelectedChapter || notebookStatusFilter !== 'all');
    container.innerHTML = `
      <div style="text-align:center;padding:40px;color:var(--text-dim);">
        <i data-lucide="book-marked" style="width:36px;height:36px;margin:0 auto 10px;display:block;"></i>
        ${hasFilterActive
          ? `Aucune note ne correspond à vos filtres actuels dans le module <strong>${escapeHtml(activeModShort)}</strong>.`
          : `Aucune note ni faute enregistrée pour le module <strong>${escapeHtml(activeModTitle)}</strong> pour le moment. Vos futures erreurs dans ce module seront automatiquement analysées et regroupées ici !`}
      </div>
    `;
    refreshLucide(views.notebook || container);
    return;
  }

  const totalQuestions = groupedChapters.reduce((sum, g) => sum + g.totalQuestions, 0);
  const totalNotes = groupedChapters.reduce((sum, g) => sum + g.totalNotes, 0);
  const totalMistakesSum = groupedChapters.reduce((sum, g) => sum + g.chapterTotalMistakes, 0);

  if (summaryBar) {
    summaryBar.style.display = 'flex';
    summaryBar.innerHTML = `
      <span class="notebook-stat-summary">
        <span class="notebook-active-mod-badge">${escapeHtml(activeModShort)}</span>
        <strong>${totalQuestions}</strong> question${totalQuestions > 1 ? 's' : ''} (${totalNotes} analyse${totalNotes > 1 ? 's' : ''} • <strong class="text-rose-soft">${totalMistakesSum}</strong> faute${totalMistakesSum > 1 ? 's' : ''}) • Tri : <strong class="text-cyan">${escapeHtml(getSortSummaryLabel())}</strong>
      </span>
      <button type="button" class="notebook-toggle-all-btn" id="btn-notebook-toggle-all" title="Tout replier ou tout déplier">
        <i data-lucide="chevrons-up-down" style="width:14px;height:14px;"></i>
        <span id="btn-toggle-all-chapters-text">Tout replier</span>
      </button>
    `;
    const toggleAllBtn = document.getElementById('btn-notebook-toggle-all');
    if (toggleAllBtn) {
      toggleAllBtn.onclick = () => window.toggleAllChapters();
    }
    refreshLucide(summaryBar);
  }

  container.innerHTML = '';
  const useFragment = typeof document !== 'undefined' &&
    typeof document.createDocumentFragment === 'function' &&
    typeof DocumentFragment !== 'undefined';
  const batchTarget = useFragment ? document.createDocumentFragment() : container;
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
      if (tempDiv.firstElementChild) batchTarget.appendChild(tempDiv.firstElementChild);
    });
    renderedQuestionsCount = visibleFlat.length;
  } else {
    let remainingBudget = notebookVisibleLimit;
    notebookLazyGroupRenderers.clear();
    const shouldAutoCollapseChapters = groupedChapters.length > 3 && !filterText && !notebookSelectedChapter;

    for (let gIdx = 0; gIdx < groupedChapters.length; gIdx++) {
      if (remainingBudget <= 0) break;

      const g = groupedChapters[gIdx];
      const visibleChapQuestions = g.questions.slice(0, remainingBudget);
      remainingBudget -= visibleChapQuestions.length;
      renderedQuestionsCount += visibleChapQuestions.length;

      const chapterGroupId = `chap_group_${gIdx}`;
      const startCollapsed = shouldAutoCollapseChapters && gIdx > 0;
      const chapterGroupEl = document.createElement('div');
      chapterGroupEl.className = startCollapsed ? 'notebook-chapter-group collapsed' : 'notebook-chapter-group';
      chapterGroupEl.id = chapterGroupId;

      const buildGroupQuestionsHtml = () => {
        let out = '';
        visibleChapQuestions.forEach((q, qIdx) => {
          out += renderQuestionCard(q, gIdx, qIdx, null);
        });
        return out;
      };

      let questionsHtml = '';
      if (startCollapsed) {
        notebookLazyGroupRenderers.set(chapterGroupId, buildGroupQuestionsHtml);
      } else {
        questionsHtml = buildGroupQuestionsHtml();
      }

      const mistakesCountBadge = g.chapterTotalMistakes > 0 ? `
        <span class="chapter-count-badge" style="background:rgba(239, 68, 68, 0.2);color:#fca5a5;border-color:rgba(239,68,68,0.4);" title="Total des fautes dans ce cours">
          ${g.chapterTotalMistakes} faute${g.chapterTotalMistakes > 1 ? 's' : ''}
        </span>
      ` : '';

      const partialLabel = visibleChapQuestions.length < g.totalQuestions
        ? `${visibleChapQuestions.length}/${g.totalQuestions}`
        : `${g.totalQuestions}`;

      const chapUidsAttr = escapeHtml(g.questions.map(q => q.questionUid).filter(Boolean).join(','));

      chapterGroupEl.innerHTML = `
        <div class="notebook-chapter-header">
          <div class="notebook-chapter-title-wrap" role="button" tabindex="0" aria-expanded="${startCollapsed ? 'false' : 'true'}" data-notebook-action="toggle-chapter" data-group-id="${chapterGroupId}">
            <i data-lucide="folder-open" class="chapter-folder-icon"></i>
            <span class="notebook-chapter-title">${escapeHtml(g.chapterTitle)}</span>
            <span class="chapter-count-badge">${partialLabel} question${g.totalQuestions > 1 ? 's' : ''}</span>
            <span class="chapter-count-badge" style="background:rgba(0, 212, 255, 0.15);color:var(--cyan);border-color:rgba(0,212,255,0.35);">
              ${g.totalNotes} analyse${g.totalNotes > 1 ? 's' : ''} IA
            </span>
            ${mistakesCountBadge}
          </div>
          <div style="display:inline-flex;align-items:center;gap:8px;flex-shrink:0;">
            <button type="button" class="btn-note-action" data-notebook-action="drill-chapter" data-chapter-id="${escapeHtml(g.chapterId || '')}" data-chapter-title="${escapeHtml(g.chapterTitle)}" data-chapter-uids="${chapUidsAttr}" title="Lancer un drill ciblé sur ce cours">
              <i data-lucide="target" style="width:12px;height:12px;color:var(--emerald);"></i>
              <span>Driller ce cours</span>
            </button>
            <button type="button" class="btn-chapter-chevron-toggle" data-notebook-action="toggle-chapter" data-group-id="${chapterGroupId}" aria-label="Déplier ou replier ${escapeHtml(g.chapterTitle)}">
              <i data-lucide="chevron-down" class="chapter-chevron"></i>
            </button>
          </div>
        </div>
        <div class="notebook-chapter-body notebook-chapter-questions">
          ${questionsHtml}
        </div>
      `;

      batchTarget.appendChild(chapterGroupEl);
    }
  }

  appendNotebookPaginationButton(batchTarget, renderedQuestionsCount, totalQuestions);
  if (useFragment) {
    container.appendChild(batchTarget);
  }
  refreshLucide(views.notebook || container);
}

// ============================================================================
// SMART CHAPTER SELECTION MODAL
// ============================================================================
function computeChapterProgressMap() {
  const map = new Map();
  const questions = Array.isArray(appState.allQuestions) ? appState.allQuestions : [];
  const stats = queueEngine.stats || {};

  for (let i = 0; i < questions.length; i++) {
    const q = questions[i];
    if (!q || !q.chapterId) continue;
    let entry = map.get(q.chapterId);
    if (!entry) {
      entry = { total: 0, mastered: 0, mistakes: 0 };
      map.set(q.chapterId, entry);
    }
    entry.total += 1;
    const st = stats[q.uid];
    if (st) {
      if (st.done) entry.mastered += 1;
      if (st.mistakes > 0) entry.mistakes += st.mistakes;
    }
  }
  return map;
}

function bindChaptersModalControls() {
  if (notebookChaptersModalBound || typeof document === 'undefined') return;
  notebookChaptersModalBound = true;

  const searchInput = document.getElementById('chapters-search-input');
  const clearBtn = document.getElementById('btn-clear-chapters-search');
  const presetUnfinishedBtn = document.getElementById('btn-chapters-preset-unfinished');
  const presetMistakesBtn = document.getElementById('btn-chapters-preset-mistakes');
  const presetStudiedBtn = document.getElementById('btn-chapters-preset-studied');

  const syncChaptersClearBtn = () => {
    if (clearBtn && searchInput) {
      clearBtn.style.display = (searchInput.value || '').trim().length > 0 ? 'inline-flex' : 'none';
    }
  };

  if (searchInput) {
    searchInput.addEventListener('input', syncChaptersClearBtn);
  }

  if (clearBtn && searchInput) {
    clearBtn.addEventListener('click', () => {
      searchInput.value = '';
      syncChaptersClearBtn();
      document.querySelectorAll('.chapter-select-item').forEach(item => {
        item.style.display = 'flex';
      });
      searchInput.focus?.();
    });
  }

  if (presetUnfinishedBtn) {
    presetUnfinishedBtn.addEventListener('click', () => {
      const items = document.querySelectorAll('.chapter-select-item');
      let count = 0;
      items.forEach(item => {
        const shouldSelect = item.dataset.unfinished === '1';
        const cb = item.querySelector?.('input');
        if (cb) cb.checked = shouldSelect;
        item.classList.toggle('checked', shouldSelect);
        if (shouldSelect) count++;
      });
      showAppToast(
        count > 0
          ? `${count} chapitre${count > 1 ? 's' : ''} non terminé${count > 1 ? 's' : ''} sélectionné${count > 1 ? 's' : ''}.`
          : 'Tous les chapitres sont déjà terminés !',
        count > 0 ? 'info' : 'success'
      );
    });
  }

  if (presetMistakesBtn) {
    presetMistakesBtn.addEventListener('click', () => {
      const items = document.querySelectorAll('.chapter-select-item');
      let count = 0;
      items.forEach(item => {
        const shouldSelect = item.dataset.hasMistakes === '1';
        const cb = item.querySelector?.('input');
        if (cb) cb.checked = shouldSelect;
        item.classList.toggle('checked', shouldSelect);
        if (shouldSelect) count++;
      });
      showAppToast(
        count > 0
          ? `${count} chapitre${count > 1 ? 's' : ''} avec fautes sélectionné${count > 1 ? 's' : ''}.`
          : 'Aucun chapitre avec fautes enregistrées dans ce module.',
        count > 0 ? 'info' : 'warning'
      );
    });
  }

  if (presetStudiedBtn) {
    presetStudiedBtn.addEventListener('click', () => {
      const items = document.querySelectorAll('.chapter-select-item');
      let count = 0;
      items.forEach(item => {
        const shouldSelect = item.dataset.hasChrono === '1';
        const cb = item.querySelector?.('input');
        if (cb) cb.checked = shouldSelect;
        item.classList.toggle('checked', shouldSelect);
        if (shouldSelect) count++;
      });
      syncToggleAllChaptersBtnLabel();
      showAppToast(
        count > 0
          ? `${count} cours fait${count > 1 ? 's' : ''} sélectionné${count > 1 ? 's' : ''}.`
          : 'Aucun cours avec chrono enregistré dans ce module.',
        count > 0 ? 'info' : 'warning'
      );
    });
  }
}

function closeChaptersModal() {
  const modals = getDomModals();
  if (modals.chapters) {
    closeModal(modals.chapters);
  }
}

function syncToggleAllChaptersBtnLabel() {
  const toggleBtn = document.getElementById('btn-toggle-all-chapters');
  if (!toggleBtn) return;
  const inputs = Array.from(document.querySelectorAll('.chapter-select-item input'));
  const allChecked = inputs.length > 0 && inputs.every(i => i.checked);
  toggleBtn.textContent = allChecked ? 'Tout décocher' : 'Tout cocher';
}

function openChaptersModal() {
  bindChaptersModalControls();
  const container = document.getElementById('chapters-checkboxes-container');
  const modals = getDomModals();
  if (!container || !modals.chapters) return;
  container.innerHTML = '';

  const searchInput = document.getElementById('chapters-search-input');
  const clearBtn = document.getElementById('btn-clear-chapters-search');
  if (searchInput) searchInput.value = '';
  if (clearBtn) clearBtn.style.display = 'none';

  const selectedSet = new Set(queueEngine.selectedChapterIds);
  const progressMap = computeChapterProgressMap();
  const activeModId = getActiveModuleId();
  const lessonSummaries = (lessonTracker && typeof lessonTracker.getLessonSummaries === 'function')
    ? lessonTracker.getLessonSummaries(activeModId)
    : [];
  const studiedChapterIds = new Set();
  const studiedLessonTitles = new Set();
  lessonSummaries.forEach(s => {
    if (!s || (s.totalDurationSeconds || 0) <= 0) return;
    if (s.chapterId) studiedChapterIds.add(s.chapterId);
    if (s.lessonName) studiedLessonTitles.add(s.lessonName.trim().toLowerCase());
  });

  const useFragment = typeof document !== 'undefined' &&
    typeof document.createDocumentFragment === 'function' &&
    typeof DocumentFragment !== 'undefined';
  const batchTarget = useFragment ? document.createDocumentFragment() : container;

  appState.allChapters.forEach(chap => {
    const item = document.createElement('div');
    const isChecked = selectedSet.has(chap.id);
    const prog = progressMap.get(chap.id) || { total: chap.count || 0, mastered: 0, mistakes: 0 };
    const totalQ = prog.total || chap.count || 0;
    const masteredQ = prog.mastered || 0;
    const mistakesQ = prog.mistakes || 0;
    const pct = totalQ > 0 ? Math.round((masteredQ / totalQ) * 100) : 0;

    item.className = `chapter-select-item ${isChecked ? 'checked' : ''}`;
    item.dataset.chapId = chap.id;
    item.dataset.unfinished = masteredQ < totalQ ? '1' : '0';
    item.dataset.hasMistakes = mistakesQ > 0 ? '1' : '0';
    const normalizedTitle = (chap.title || '').trim().toLowerCase();
    const hasChrono = studiedChapterIds.has(chap.id) || (normalizedTitle && studiedLessonTitles.has(normalizedTitle));
    item.dataset.hasChrono = hasChrono ? '1' : '0';

    const mistakePill = mistakesQ > 0
      ? `<span class="chapter-count-badge" style="background:rgba(239,68,68,0.16);color:var(--rose);border-color:rgba(239,68,68,0.35);font-size:0.68rem;padding:1px 6px;">${mistakesQ} faute${mistakesQ > 1 ? 's' : ''}</span>`
      : '';

    item.innerHTML = `
      <div class="chapter-checkbox-wrap">
        <input type="checkbox" class="chapter-item-checkbox" ${isChecked ? 'checked' : ''}>
        <div class="chapter-item-body">
          <span class="chapter-item-title">${escapeHtml(chap.title)}</span>
          <div class="chapter-item-meta">
            <span>${masteredQ}/${totalQ} maîtrisées (${pct}%)</span>
            <div class="chapter-progress-track">
              <div class="chapter-progress-fill" style="width:${pct}%;background:${pct >= 100 ? 'var(--emerald)' : 'var(--cyan)'};"></div>
            </div>
            ${mistakePill}
          </div>
        </div>
      </div>
      <span class="chapter-item-count">${totalQ} QCM</span>
    `;

    const checkbox = item.querySelector('input');
    item.onclick = (e) => {
      if (e.target !== checkbox) checkbox.checked = !checkbox.checked;
      item.classList.toggle('checked', checkbox.checked);
      syncToggleAllChaptersBtnLabel();
    };

    batchTarget.appendChild(item);
  });

  if (useFragment) {
    container.appendChild(batchTarget);
  }

  openModal(modals.chapters, {
    initialFocusSelector: '#chapters-search-input',
    onClose: closeChaptersModal
  });
  syncToggleAllChaptersBtnLabel();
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
  closeChaptersModal();
  updateDashboardUI();
  appState.firebaseSyncService?.triggerAutoPush?.();
}

// ============================================================================
// NOTEBOOK JSON EXPORT CUSTOMIZER MODAL
// ============================================================================
let notebookExportModalBound = false;
let notebookExportCatalog = [];
let notebookExportState = {
  moduleIds: new Set(),
  chapterKeys: new Set(),
  statuses: new Set(['all']),
  types: new Set(NOTEBOOK_EXPORT_TYPES),
  chapterSearch: ''
};

function syncNotebookExportPillsUI() {
  const statusWrap = document.getElementById('notebook-export-status-pills');
  if (statusWrap) {
    statusWrap.querySelectorAll('[data-export-status]').forEach(btn => {
      const val = btn.getAttribute('data-export-status');
      const active = notebookExportState.statuses.has(val);
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  const typeWrap = document.getElementById('notebook-export-type-pills');
  if (typeWrap) {
    typeWrap.querySelectorAll('[data-export-type]').forEach(btn => {
      const val = btn.getAttribute('data-export-type');
      const active = notebookExportState.types.has(val);
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }
}

function getCurrentExportSelection() {
  return {
    moduleIds: Array.from(notebookExportState.moduleIds),
    chapterKeys: notebookExportState.chapterKeys,
    statuses: Array.from(notebookExportState.statuses),
    types: Array.from(notebookExportState.types)
  };
}

function updateNotebookExportPreview() {
  const summaryEl = document.getElementById('notebook-export-summary');
  const confirmBtn = document.getElementById('btn-confirm-notebook-export');
  const payload = buildNotebookExportPayload(getCurrentExportSelection());
  const { totalQuestions, totalAnalyses, totalChapters } = payload.summary;

  if (summaryEl) {
    if (totalQuestions === 0) {
      summaryEl.innerHTML = `<span class="notebook-export-empty-msg">Aucune question ne correspond à cette sélection.</span>`;
    } else {
      summaryEl.innerHTML = `
        <span>
          Sélection : <strong>${totalQuestions}</strong> question${totalQuestions > 1 ? 's' : ''}
          (${totalAnalyses} analyse${totalAnalyses > 1 ? 's' : ''} • ${totalChapters} cours)
        </span>
      `;
    }
  }
  if (confirmBtn) {
    confirmBtn.disabled = totalQuestions === 0;
  }
}

function renderNotebookExportChaptersList() {
  const listEl = document.getElementById('notebook-export-chapters-list');
  if (!listEl) return;

  const query = (notebookExportState.chapterSearch || '').trim().toLowerCase();
  const activeModules = notebookExportCatalog.filter(m => notebookExportState.moduleIds.has(m.moduleId));

  if (activeModules.length === 0) {
    listEl.innerHTML = `<div class="notebook-export-empty-hint">Cochez au moins un module pour afficher ses cours.</div>`;
    return;
  }

  let html = '';
  let visibleCount = 0;

  activeModules.forEach(mod => {
    const matchingChaps = mod.chapters.filter(ch =>
      !query || ch.chapterTitle.toLowerCase().includes(query)
    );
    if (matchingChaps.length === 0) return;

    if (activeModules.length > 1) {
      html += `<div class="notebook-export-module-divider">${escapeHtml(mod.shortTitle)}</div>`;
    }

    matchingChaps.forEach(ch => {
      visibleCount += 1;
      const checked = notebookExportState.chapterKeys.has(ch.chapterKey);
      html += `
        <label class="notebook-export-chap-item ${checked ? 'checked' : ''}">
          <input type="checkbox" class="notebook-export-chap-cb" data-chapter-key="${escapeHtml(ch.chapterKey)}" ${checked ? 'checked' : ''}>
          <span class="notebook-export-chap-title">${escapeHtml(ch.chapterTitle)}</span>
          <span class="notebook-export-chap-badge">${ch.totalQuestions} Q • ${ch.totalNotes} note${ch.totalNotes > 1 ? 's' : ''}</span>
        </label>
      `;
    });
  });

  if (visibleCount === 0) {
    html = `<div class="notebook-export-empty-hint">Aucun cours avec des notes ne correspond à votre recherche.</div>`;
  }

  listEl.innerHTML = html;
}

function renderNotebookExportModulesList() {
  const listEl = document.getElementById('notebook-export-modules-list');
  if (!listEl) return;

  listEl.innerHTML = notebookExportCatalog.map(mod => {
    const checked = notebookExportState.moduleIds.has(mod.moduleId);
    return `
      <label class="notebook-export-mod-item ${checked ? 'checked' : ''}">
        <input type="checkbox" class="notebook-export-mod-cb" data-module-id="${escapeHtml(mod.moduleId)}" ${checked ? 'checked' : ''}>
        <span class="notebook-export-mod-info">
          <span class="notebook-export-mod-name">${escapeHtml(mod.shortTitle)}</span>
          <span class="notebook-export-mod-meta">${mod.totalQuestions} Q • ${mod.totalNotes} note${mod.totalNotes > 1 ? 's' : ''}</span>
        </span>
      </label>
    `;
  }).join('');
}

function closeNotebookExportModal() {
  const modal = document.getElementById('modal-notebook-export');
  if (modal) closeModal(modal);
}

function openNotebookExportModal() {
  const modal = document.getElementById('modal-notebook-export');
  if (!modal) return;

  bindNotebookExportModalControls();
  notebookExportCatalog = getAvailableExportCatalog();

  const activeModId = getActiveModuleId();
  notebookExportState.moduleIds = new Set([activeModId]);
  notebookExportState.chapterKeys = new Set();
  const activeModEntry = notebookExportCatalog.find(m => m.moduleId === activeModId);
  if (activeModEntry) {
    activeModEntry.chapters.forEach(ch => {
      if (!notebookSelectedChapter || ch.chapterTitle === notebookSelectedChapter) {
        notebookExportState.chapterKeys.add(ch.chapterKey);
      }
    });
  }

  notebookExportState.statuses = new Set([notebookStatusFilter || 'all']);
  notebookExportState.types = new Set(NOTEBOOK_EXPORT_TYPES);
  notebookExportState.chapterSearch = '';

  const searchInput = document.getElementById('notebook-export-chapter-search');
  if (searchInput) searchInput.value = '';

  renderNotebookExportModulesList();
  renderNotebookExportChaptersList();
  syncNotebookExportPillsUI();
  updateNotebookExportPreview();

  openModal(modal, {
    initialFocusSelector: '#btn-close-notebook-export',
    onClose: closeNotebookExportModal
  });
  refreshLucide(modal);
}

function bindNotebookExportModalControls() {
  if (notebookExportModalBound || typeof document === 'undefined') return;
  const modal = document.getElementById('modal-notebook-export');
  if (!modal) return;
  notebookExportModalBound = true;

  document.getElementById('btn-close-notebook-export')?.addEventListener('click', closeNotebookExportModal);
  document.getElementById('btn-cancel-notebook-export')?.addEventListener('click', closeNotebookExportModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeNotebookExportModal();
  });

  const modulesList = document.getElementById('notebook-export-modules-list');
  modulesList?.addEventListener('change', (e) => {
    const cb = e.target;
    if (!cb || !cb.classList.contains('notebook-export-mod-cb')) return;
    const modId = cb.getAttribute('data-module-id');
    const modEntry = notebookExportCatalog.find(m => m.moduleId === modId);
    if (cb.checked) {
      notebookExportState.moduleIds.add(modId);
      modEntry?.chapters.forEach(ch => notebookExportState.chapterKeys.add(ch.chapterKey));
    } else {
      notebookExportState.moduleIds.delete(modId);
      modEntry?.chapters.forEach(ch => notebookExportState.chapterKeys.delete(ch.chapterKey));
    }
    cb.closest('.notebook-export-mod-item')?.classList.toggle('checked', cb.checked);
    renderNotebookExportChaptersList();
    updateNotebookExportPreview();
  });

  const chaptersList = document.getElementById('notebook-export-chapters-list');
  chaptersList?.addEventListener('change', (e) => {
    const cb = e.target;
    if (!cb || !cb.classList.contains('notebook-export-chap-cb')) return;
    const key = cb.getAttribute('data-chapter-key');
    if (cb.checked) {
      notebookExportState.chapterKeys.add(key);
    } else {
      notebookExportState.chapterKeys.delete(key);
    }
    cb.closest('.notebook-export-chap-item')?.classList.toggle('checked', cb.checked);
    updateNotebookExportPreview();
  });

  document.getElementById('btn-export-select-all-modules')?.addEventListener('click', () => {
    notebookExportCatalog.forEach(m => {
      notebookExportState.moduleIds.add(m.moduleId);
      m.chapters.forEach(ch => notebookExportState.chapterKeys.add(ch.chapterKey));
    });
    renderNotebookExportModulesList();
    renderNotebookExportChaptersList();
    updateNotebookExportPreview();
  });

  document.getElementById('btn-export-deselect-all-modules')?.addEventListener('click', () => {
    notebookExportState.moduleIds.clear();
    notebookExportState.chapterKeys.clear();
    renderNotebookExportModulesList();
    renderNotebookExportChaptersList();
    updateNotebookExportPreview();
  });

  document.getElementById('btn-export-select-all-chapters')?.addEventListener('click', () => {
    const query = (notebookExportState.chapterSearch || '').trim().toLowerCase();
    notebookExportCatalog
      .filter(m => notebookExportState.moduleIds.has(m.moduleId))
      .forEach(m => {
        m.chapters.forEach(ch => {
          if (!query || ch.chapterTitle.toLowerCase().includes(query)) {
            notebookExportState.chapterKeys.add(ch.chapterKey);
          }
        });
      });
    renderNotebookExportChaptersList();
    updateNotebookExportPreview();
  });

  document.getElementById('btn-export-deselect-all-chapters')?.addEventListener('click', () => {
    const query = (notebookExportState.chapterSearch || '').trim().toLowerCase();
    notebookExportCatalog
      .filter(m => notebookExportState.moduleIds.has(m.moduleId))
      .forEach(m => {
        m.chapters.forEach(ch => {
          if (!query || ch.chapterTitle.toLowerCase().includes(query)) {
            notebookExportState.chapterKeys.delete(ch.chapterKey);
          }
        });
      });
    renderNotebookExportChaptersList();
    updateNotebookExportPreview();
  });

  document.getElementById('notebook-export-chapter-search')?.addEventListener('input', (e) => {
    notebookExportState.chapterSearch = e.target.value || '';
    renderNotebookExportChaptersList();
  });

  document.getElementById('notebook-export-status-pills')?.addEventListener('click', (e) => {
    const btn = e.target?.closest?.('[data-export-status]');
    if (!btn) return;
    const status = btn.getAttribute('data-export-status');
    if (status === 'all') {
      notebookExportState.statuses = new Set(['all']);
    } else {
      notebookExportState.statuses.delete('all');
      if (notebookExportState.statuses.has(status)) {
        notebookExportState.statuses.delete(status);
      } else {
        notebookExportState.statuses.add(status);
      }
      if (notebookExportState.statuses.size === 0) {
        notebookExportState.statuses.add('all');
      }
    }
    syncNotebookExportPillsUI();
    updateNotebookExportPreview();
  });

  document.getElementById('notebook-export-type-pills')?.addEventListener('click', (e) => {
    const btn = e.target?.closest?.('[data-export-type]');
    if (!btn) return;
    const type = btn.getAttribute('data-export-type');
    if (notebookExportState.types.has(type)) {
      if (notebookExportState.types.size > 1) {
        notebookExportState.types.delete(type);
      }
    } else {
      notebookExportState.types.add(type);
    }
    syncNotebookExportPillsUI();
    updateNotebookExportPreview();
  });

  document.getElementById('btn-confirm-notebook-export')?.addEventListener('click', () => {
    try {
      const payload = buildNotebookExportPayload(getCurrentExportSelection());
      if (!payload || payload.summary.totalQuestions === 0) {
        showAppToast('Aucune question à extraire pour cette sélection.', 'info');
        return;
      }
      const filename = downloadNotebookJsonFile(payload);
      closeNotebookExportModal();
      showAppToast(`📥 Extraction JSON téléchargée (${filename}) — ${payload.summary.totalQuestions} question(s).`, { type: 'success' });
    } catch (err) {
      console.error('Notebook export failed:', err);
      showAppToast('❌ Échec de l\'extraction JSON du carnet.', { type: 'error' });
    }
  });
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
let statsChapterSort = 'weakest'; // 'weakest' | 'mistakes' | 'mastered' | 'alpha'
let lastRenderedChapterTotals = {};
let lastRenderedPeriodLabel = '';
let statsReadoutOverride = null;

function getStatsViewRoot() {
  return typeof document !== 'undefined' ? document.getElementById('view-stats') : null;
}

function getStatsQcmRoot() {
  if (typeof document === 'undefined') return null;
  return document.getElementById('stats-subpage-qcm') || document.getElementById('view-stats');
}

function readStudyDayRecord(dateStr) {
  if (studyTracker && typeof studyTracker.getDayRecord === 'function') {
    return studyTracker.getDayRecord(dateStr);
  }
  if (studyTracker && studyTracker.history && studyTracker.history[dateStr]) {
    return studyTracker.history[dateStr];
  }
  return {
    dateStr,
    totalQuestions: 0,
    correctAnswers: 0,
    wrongAnswers: 0,
    totalTimeSeconds: 0,
    sessionsCount: 0,
    avgTimePerQuestion: 0,
    chapterBreakdown: {}
  };
}

function updateStatsChartReadout(messageText, isHighlighted = false) {
  const readoutEl = typeof document !== 'undefined' ? document.getElementById('stats-chart-readout') : null;
  if (!readoutEl) return;
  readoutEl.textContent = messageText || 'Touchez une barre ou une case du calendrier pour afficher le détail du jour.';
  readoutEl.style.color = isHighlighted ? 'var(--text-main)' : 'var(--text-muted)';
  readoutEl.style.borderColor = isHighlighted ? 'rgba(0, 212, 255, 0.45)' : 'var(--border-subtle)';
}

function formatDayReadoutSummary(dayData, dateStr) {
  const label = formatDateFr(dateStr);
  const total = dayData ? (dayData.totalQuestions || 0) : 0;
  if (total === 0) {
    return `📅 ${label} : Aucun QCM enregistré ce jour-là.`;
  }
  const cor = dayData.correctAnswers || 0;
  const wr = dayData.wrongAnswers || 0;
  const acc = Math.round((cor / total) * 100);
  const speed = dayData.avgTimePerQuestion > 0 ? `${dayData.avgTimePerQuestion}s/QCM` : '--s/QCM';
  const dur = formatDuration(dayData.totalTimeSeconds || 0);
  const goalPart = (typeof dayData.dailyGoal === 'number' && dayData.dailyGoal > 0)
    ? ` • Objectif ${Math.round((total / dayData.dailyGoal) * 100)}% (${total}/${dayData.dailyGoal})`
    : '';
  return `📅 ${label} : ${total} QCM (${cor} justes, ${wr} fautes • ${acc}%) • ⚡ ${speed} • ⏱️ ${dur}${goalPart}`;
}

function syncCourseSearchClearBtn() {
  const input = typeof document !== 'undefined' ? document.getElementById('course-tracker-search') : null;
  const clearBtn = typeof document !== 'undefined' ? document.getElementById('btn-clear-lesson-search') : null;
  if (!clearBtn) return;
  const hasVal = Boolean(input && input.value && input.value.length > 0);
  clearBtn.style.display = hasVal ? 'inline-flex' : 'none';
}

function launchStatsChapterDrill(chapterId, chapterTitle, mode = 'all') {
  if (!chapterId) return;
  const prevChapters = Array.isArray(queueEngine.selectedChapterIds) ? [...queueEngine.selectedChapterIds] : [];
  const prevMode = queueEngine.activeDrillMode || 'all';
  const prevQueue = Array.isArray(queueEngine.queue) ? [...queueEngine.queue] : [];
  const prevCursor = queueEngine.cursor || 0;

  queueEngine.initSession([chapterId], { mode });

  if (!queueEngine.queue || queueEngine.queue.length === 0) {
    // Restore previous queue cleanly so user isn't left stranded on an empty session
    queueEngine.selectedChapterIds = prevChapters;
    queueEngine.activeDrillMode = prevMode;
    queueEngine.queue = prevQueue;
    queueEngine.cursor = prevCursor;
    queueEngine.saveState();

    const emptyMsg = mode === 'mistakes'
      ? `✅ Toutes les fautes du cours « ${chapterTitle} » sont déjà nettoyées ou reportées aujourd'hui !`
      : `🏆 Toutes les questions du cours « ${chapterTitle} » sont déjà maîtrisées ou reportées aujourd'hui !`;
    showAppToast(emptyMsg, { type: 'info' });
    return;
  }

  const count = queueEngine.queue.length;
  const toastText = mode === 'mistakes'
    ? `⚠️ Drill ciblé fautes : « ${chapterTitle} » (${count} QCM)`
    : `🎯 Drill ciblé : « ${chapterTitle} » (${count} QCM)`;
  showAppToast(toastText, { type: 'success', durationMs: 2600 });

  if (typeof window !== 'undefined' && typeof window.switchView === 'function') {
    window.switchView('arena');
  } else {
    navigateToView('arena');
  }
}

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
      statsReadoutOverride = null;
      rangeToggle?.querySelectorAll('.range-btn').forEach(b => b.classList.remove('active'));
      document.getElementById('btn-range-day')?.classList.add('active');
      if (customPicker) customPicker.style.display = 'none';
      renderStatsUI();
    };
  }

  const btnNextDay = document.getElementById('btn-stats-next-day');
  if (btnNextDay) {
    btnNextDay.onclick = (e) => {
      e.stopPropagation();
      if (selectedDayOffset < 0) {
        selectedDayOffset++;
        currentStatsRange = 'today';
        statsReadoutOverride = null;
        rangeToggle?.querySelectorAll('.range-btn').forEach(b => b.classList.remove('active'));
        document.getElementById('btn-range-day')?.classList.add('active');
        if (customPicker) customPicker.style.display = 'none';
        renderStatsUI();
      }
    };
  }

  if (rangeToggle) {
    rangeToggle.querySelectorAll('.range-btn').forEach(btn => {
      btn.onclick = () => {
        rangeToggle.querySelectorAll('.range-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const r = btn.dataset.range || 'today';
        statsReadoutOverride = null;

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
      statsReadoutOverride = null;
      renderStatsUI();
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
        refreshLucide(document.getElementById('stats-course-tracker-box') || getStatsQcmRoot());
      };
    });
  }

  const courseSearchInput = document.getElementById('course-tracker-search');
  if (courseSearchInput) {
    courseSearchInput.oninput = (e) => {
      courseTrackerSearchQuery = e.target.value;
      syncCourseSearchClearBtn();
      renderStatsChapters(lastRenderedChapterTotals, lastRenderedPeriodLabel);
      refreshLucide(document.getElementById('stats-chapters-breakdown') || getStatsQcmRoot());
    };
  }

  const btnClearCourseSearch = document.getElementById('btn-clear-lesson-search');
  if (btnClearCourseSearch) {
    btnClearCourseSearch.onclick = () => {
      courseTrackerSearchQuery = '';
      if (courseSearchInput) {
        courseSearchInput.value = '';
        courseSearchInput.focus();
      }
      syncCourseSearchClearBtn();
      renderStatsChapters(lastRenderedChapterTotals, lastRenderedPeriodLabel);
      refreshLucide(document.getElementById('stats-chapters-breakdown') || getStatsQcmRoot());
    };
  }

  const chapterSortSelect = document.getElementById('stats-chapter-sort');
  if (chapterSortSelect) {
    chapterSortSelect.value = statsChapterSort;
    chapterSortSelect.onchange = (e) => {
      statsChapterSort = e.target.value || 'weakest';
      renderStatsChapters(lastRenderedChapterTotals, lastRenderedPeriodLabel);
      refreshLucide(document.getElementById('stats-chapters-breakdown') || getStatsQcmRoot());
    };
  }
}

function renderStatsUI() {
  const todayStr = studyTracker.getTodayDateStr();
  const todayRecord = readStudyDayRecord(todayStr);

  let rangeDays;
  let rangeLabel = "Aujourd'hui";
  if (currentStatsRange === 'today') {
    const targetDateStr = getDateStrWithOffset(selectedDayOffset);
    const targetRecord = readStudyDayRecord(targetDateStr);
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
    const targetRecord = readStudyDayRecord(targetDateStr);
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

  syncCourseSearchClearBtn();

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
    if (currentStatsRange === 'today') qLabelEl.textContent = `Questions (${rangeLabel})`;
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
    if (currentStatsRange === 'today') accLabelEl.textContent = `Précision (${rangeLabel})`;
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
    if (currentStatsRange === 'today') timeLabelEl.textContent = `Temps (${rangeLabel})`;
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
    if (currentStatsRange === 'today') speedLabelEl.textContent = `Vitesse (${rangeLabel})`;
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
            finishSubEl.innerHTML = `<span style="color:var(--emerald);">✓ Objectif atteint (${escapeHtml(String(todayTrackerObj.count))}/${escapeHtml(String(countdown.dailyIterationsRequired))} QCM auj.)</span>`;
          }
        } else {
          finishValEl.innerHTML = `<span>${escapeHtml(formatDuration(totalSecNeededToday))}</span>`;
          if (finishSubEl) {
            finishSubEl.textContent = `~${remainingToday} QCM restants auj. • ${speedSec}s/QCM`;
          }
        }
      } else {
        if (finishLabelEl) finishLabelEl.textContent = `Bilan du Jour (${rangeLabel})`;
        const dayTimeSec = periodAnalytics.totalTimeSeconds || 0;
        const dayQCount = periodAnalytics.totalQuestions || 0;
        finishValEl.innerHTML = `<span style="font-weight:700;">${escapeHtml(formatDuration(dayTimeSec))}</span>`;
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
        finishValEl.innerHTML = `<span style="font-weight:700;">${escapeHtml(formattedDailyTime)}</span><small style="font-size:0.8rem;font-weight:600;color:var(--text-muted);">/j</small> • <span style="font-weight:700;">${escapeHtml(formattedTotalTime)}</span><small style="font-size:0.8rem;font-weight:600;color:var(--text-muted);"> total</small>`;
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
      chartDays.push(readStudyDayRecord(dStr));
    }
  } else {
    chartDays = rangeDays;
  }

  renderStatsActivityChart(chartDays);
  if (statsReadoutOverride) {
    updateStatsChartReadout(statsReadoutOverride, true);
  } else if (currentStatsRange === 'today') {
    const activeDateStr = getDateStrWithOffset(selectedDayOffset);
    const activeDayRec = readStudyDayRecord(activeDateStr);
    updateStatsChartReadout(formatDayReadoutSummary(activeDayRec, activeDateStr), activeDayRec.totalQuestions > 0);
  } else {
    updateStatsChartReadout('Touchez une barre du graphique ou une case du calendrier pour afficher le détail du jour.', false);
  }

  renderStatsVelocityAndProjection(periodAnalytics, rangeLabel);

  lastRenderedChapterTotals = periodAnalytics.chapterTotals || {};
  lastRenderedPeriodLabel = rangeLabel;
  renderStatsChapters(lastRenderedChapterTotals, lastRenderedPeriodLabel);

  renderStatsTimeline(rangeDays);
  renderLessonTrackerUI();
  switchStatsSubpage(getCurrentStatsSubpage(), false);
  refreshLucide(getStatsViewRoot());
}

function renderStatsHeatmap(history) {
  const container = document.getElementById('stats-heatmap-container');
  if (!container) return;

  const now = new Date();
  const cellWidth = 15;
  const cellHeight = 15;
  const gap = 4;
  const leftMargin = 34;
  const topMargin = 22;

  const width = leftMargin + (9 * (cellWidth + gap)) + 10;
  const height = topMargin + (7 * (cellHeight + gap)) + 6;

  const todayDayOfWeek = (now.getDay() + 6) % 7;
  const startMonday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - (8 * 7 + todayDayOfWeek));
  const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const activeSelectedDateStr = getDateStrWithOffset(selectedDayOffset);

  const monthNamesShort = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];

  let svgContent = `<svg class="heatmap-svg" viewBox="0 0 ${width} ${height}" role="grid" aria-label="Calendrier d'assiduité sur 9 semaines" style="max-width:100%;height:auto;display:block;">`;

  // Month abbreviations along the top margin (avoiding blank unlabelled space)
  let lastMonthLabeled = -1;
  for (let col = 0; col < 9; col++) {
    const colDate = new Date(startMonday.getFullYear(), startMonday.getMonth(), startMonday.getDate() + (col * 7));
    const mIdx = colDate.getMonth();
    if (mIdx !== lastMonthLabeled) {
      const xMonth = leftMargin + col * (cellWidth + gap);
      svgContent += `<text x="${xMonth}" y="13" fill="#94a3b8" font-size="9" font-weight="600" font-family="var(--font-body)">${escapeHtml(monthNamesShort[mIdx])}</text>`;
      lastMonthLabeled = mIdx;
    }
  }

  const dayNames = ['Lun', '', 'Mer', '', 'Ven', '', 'Dim'];
  dayNames.forEach((name, idx) => {
    if (name) {
      const y = topMargin + idx * (cellHeight + gap) + 11;
      svgContent += `<text x="4" y="${y}" fill="#94a3b8" font-size="9" font-family="var(--font-body)">${name}</text>`;
    }
  });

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
      const dayOffset = Math.round((cellMidnight - todayMidnight) / 86400000);
      const dayData = history[dateStr] || null;

      const total = dayData ? (dayData.totalQuestions || 0) : 0;
      const correct = dayData ? (dayData.correctAnswers || 0) : 0;
      const wrong = dayData ? (dayData.wrongAnswers || 0) : 0;
      const timeSec = dayData ? (dayData.totalTimeSeconds || 0) : 0;

      let color = '#121d33';
      let stroke = 'rgba(255,255,255,0.08)';
      let strokeWidth = '1';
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

      const isSelectedCell = (currentStatsRange === 'today' && dateStr === activeSelectedDateStr);
      if (isSelectedCell) {
        stroke = '#ffffff';
        strokeWidth = '1.8';
      }

      svgContent += `
        <rect class="heatmap-day-cell${isSelectedCell ? ' is-selected' : ''}"
              x="${x}" y="${y}" width="${cellWidth}" height="${cellHeight}" rx="3" ry="3"
              fill="${color}" stroke="${stroke}" stroke-width="${strokeWidth}"
              tabindex="0" role="button"
              data-date="${escapeHtml(dateStr)}"
              data-offset="${dayOffset}"
              aria-label="${escapeHtml(tooltipText)}">
          <title>${escapeHtml(tooltipText)}</title>
        </rect>
      `;
    }
  }

  svgContent += '</svg>';
  container.innerHTML = svgContent;

  const activateHeatmapCell = (cell) => {
    const dateStr = cell.getAttribute('data-date');
    const offset = parseInt(cell.getAttribute('data-offset'), 10);
    if (!dateStr || Number.isNaN(offset)) return;
    const dayData = readStudyDayRecord(dateStr);
    const summary = formatDayReadoutSummary(dayData, dateStr);
    statsReadoutOverride = summary;
    updateStatsChartReadout(summary, true);

    selectedDayOffset = Math.min(0, offset);
    currentStatsRange = 'today';
    const customPicker = document.getElementById('custom-range-picker');
    if (customPicker) customPicker.style.display = 'none';
    renderStatsUI();
  };

  container.querySelectorAll('.heatmap-day-cell').forEach(cell => {
    cell.addEventListener('click', () => activateHeatmapCell(cell));
    cell.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activateHeatmapCell(cell);
      }
    });
  });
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

  // Proportional viewBox so text & bars stay crisp on mobile without distortion
  let svg = `<svg class="chart-svg" viewBox="0 0 ${svgWidth} ${svgHeight}" role="img" aria-label="Graphique combiné d'activité journalière" style="width:100%;height:auto;display:block;">`;

  const gridSteps = 4;
  for (let s = 0; s <= gridSteps; s++) {
    const yVal = padTop + (plotH / gridSteps) * s;
    const qValue = Math.round(maxQ - (maxQ / gridSteps) * s);
    const velValue = Math.round(maxVel - (maxVel / gridSteps) * s);

    svg += `<line x1="${padLeft}" y1="${yVal}" x2="${svgWidth - padRight}" y2="${yVal}" stroke="rgba(255,255,255,0.07)" stroke-dasharray="3,3" />`;
    svg += `<text x="${padLeft - 8}" y="${yVal + 4}" fill="#94a3b8" font-size="10" text-anchor="end" font-family="var(--font-body)">${qValue}</text>`;
    if (s < gridSteps) {
      svg += `<text x="${svgWidth - padRight + 8}" y="${yVal + 4}" fill="#f59e0b" font-size="10" text-anchor="start" font-family="var(--font-body)">${velValue}s</text>`;
    }
  }

  const N = rangeDays.length;
  const colWidth = plotW / N;
  const barWidth = Math.max(8, Math.min(36, colWidth * 0.65));
  const velocityPoints = [];
  const dayDataByIndex = [];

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

    const summaryText = formatDayReadoutSummary(d, d.dateStr);
    dayDataByIndex.push({ dateStr: d.dateStr, summaryText });

    svg += `<g class="chart-day-group" data-day-index="${i}" tabindex="0" role="button" aria-label="${escapeHtml(summaryText)}" style="cursor:pointer;">`;
    svg += `<rect class="chart-col-bg" x="${xBar - 3}" y="${padTop}" width="${barWidth + 6}" height="${plotH}" rx="4" fill="rgba(255,255,255,0.025)"><title>${escapeHtml(summaryText)}</title></rect>`;

    if (total > 0) {
      if (cor > 0) {
        svg += `
          <rect class="chart-bar-rect" x="${xBar}" y="${yCor}" width="${barWidth}" height="${Math.max(2, hCor)}" rx="2" fill="var(--emerald)">
            <title>${escapeHtml(summaryText)}</title>
          </rect>
        `;
      }
      if (wr > 0) {
        svg += `
          <rect class="chart-bar-rect" x="${xBar}" y="${yWr}" width="${barWidth}" height="${Math.max(2, hWr)}" rx="2" fill="var(--rose)">
            <title>${escapeHtml(summaryText)}</title>
          </rect>
        `;
      }
      if (barWidth >= 16 || N <= 10) {
        const yTopBar = (cor > 0 && wr > 0) ? yWr : (cor > 0 ? yCor : yWr);
        svg += `
          <text x="${xCenter}" y="${yTopBar - 6}" fill="#00d4ff" font-size="${barWidth < 20 ? 10 : 11}" font-weight="700" text-anchor="middle" font-family="'Outfit', sans-serif">${total}</text>
        `;
      }
    } else {
      svg += `
        <rect class="chart-bar-rect" x="${xBar}" y="${padTop + plotH - 5}" width="${barWidth}" height="5" rx="2.5" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.18)" stroke-width="1">
          <title>${escapeHtml(summaryText)}</title>
        </rect>
      `;
      if (N <= 10) {
        svg += `<text x="${xCenter}" y="${padTop + plotH - 9}" fill="#94a3b8" font-size="10" text-anchor="middle" font-family="var(--font-body)">0</text>`;
      }
    }
    svg += '</g>';

    if (speed > 0) {
      const yVel = padTop + plotH - (speed / maxVel) * plotH;
      velocityPoints.push({ x: xCenter, y: yVel, speed, dateStr: d.dateStr, dayIndex: i, summaryText });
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
      svg += `<text x="${xCenter}" y="${svgHeight - padBottom + 18}" fill="${labelColor}" font-size="${N > 25 ? 10 : 11}" font-weight="${labelWeight}" text-anchor="middle" font-family="var(--font-body)">${escapeHtml(labelText)}</text>`;
    }
  });

  if (velocityPoints.length > 1) {
    const pointsStr = velocityPoints.map(p => `${p.x},${p.y}`).join(' ');
    svg += `<polyline points="${pointsStr}" fill="none" stroke="#f59e0b" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="pointer-events:none;" />`;
    velocityPoints.forEach(p => {
      svg += `
        <circle class="chart-vel-point" data-day-index="${p.dayIndex}" cx="${p.x}" cy="${p.y}" r="5" fill="#f59e0b" stroke="#070b14" stroke-width="1.5" style="cursor:pointer;">
          <title>${escapeHtml(p.summaryText)}</title>
        </circle>
      `;
    });
  } else if (velocityPoints.length === 1) {
    const p = velocityPoints[0];
    svg += `
      <circle class="chart-vel-point" data-day-index="${p.dayIndex}" cx="${p.x}" cy="${p.y}" r="5.5" fill="#f59e0b" stroke="#070b14" stroke-width="1.5" style="cursor:pointer;">
        <title>${escapeHtml(p.summaryText)}</title>
      </circle>
    `;
  }

  svg += '</svg>';
  container.innerHTML = svg;

  const selectChartDay = (idx) => {
    const entry = dayDataByIndex[idx];
    if (!entry) return;
    statsReadoutOverride = entry.summaryText;
    updateStatsChartReadout(entry.summaryText, true);
    container.querySelectorAll('.chart-col-bg').forEach((rect, rIdx) => {
      rect.setAttribute('fill', rIdx === idx ? 'rgba(0, 212, 255, 0.14)' : 'rgba(255,255,255,0.025)');
    });
  };

  container.querySelectorAll('.chart-day-group').forEach(group => {
    const idx = parseInt(group.getAttribute('data-day-index'), 10);
    group.addEventListener('click', () => selectChartDay(idx));
    group.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectChartDay(idx);
      }
    });
  });

  container.querySelectorAll('.chart-vel-point').forEach(pt => {
    const idx = parseInt(pt.getAttribute('data-day-index'), 10);
    pt.addEventListener('click', (e) => {
      e.stopPropagation();
      selectChartDay(idx);
    });
  });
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
      cadenceEl.textContent = `${analytics.totalQuestions} QCM (${periodLabel || "aujourd'hui"})`;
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

  const safeCadenceNote = escapeHtml(cadenceNote);

  if (effectiveCadence > 0) {
    const daysNeeded = Math.ceil(iterationsRemaining / effectiveCadence);
    const estDate = new Date();
    estDate.setDate(estDate.getDate() + daysNeeded);
    const estDateStr = escapeHtml(estDate.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' }));

    const targetDeadlineText = escapeHtml(
      countdown.hasDate ? `avant le ${countdown.examDateStr} (J-${countdown.daysLeft})` : "avant l'échéance de l'examen"
    );
    if (daysNeeded <= (countdown.daysLeft || 999)) {
      projTextEl.innerHTML = `<strong>🏆 Cadence excellente !</strong> Au rythme (${safeCadenceNote}) de <strong>${effectiveCadence} QCM/jour</strong>, vous aurez validé l'intégralité du programme en <strong>${daysNeeded} jours</strong> (vers le ${estDateStr}), soit ${targetDeadlineText} !`;
    } else {
      projTextEl.innerHTML = `<strong>⚠️ Recommandation Concours :</strong> Au rythme (${safeCadenceNote}) de ${effectiveCadence} QCM/j, il faudrait ${daysNeeded} jours pour tout nettoyer. Pour franchir la ligne d'arrivée ${targetDeadlineText}, maintenez la cadence cible de <strong>${countdown.dailyIterationsRequired} QCM/jour</strong>.`;
    }
  } else {
    const targetExamLabel = escapeHtml(
      countdown.hasDate ? `vers l'examen du ${countdown.fullFormattedDate}` : 'vers votre examen'
    );
    projTextEl.innerHTML = `<em>Répondez à vos premiers QCM pour activer la projection personnalisée ${targetExamLabel}. Cadence cible recommandée : <strong>${countdown.dailyIterationsRequired} QCM/jour</strong>.</em>`;
  }
}

function renderChapterActionButtonsHtml(chapterId, chapterTitle, mistakesCount) {
  const safeId = escapeHtml(chapterId);
  const safeTitle = escapeHtml(chapterTitle);
  const drillBtn = `
    <button type="button"
      class="btn-stats-drill-chapter"
      data-chapter-id="${safeId}"
      data-chapter-title="${safeTitle}"
      title="Lancer un drill ciblé sur ce cours"
      style="display:inline-flex;align-items:center;gap:5px;padding:5px 11px;min-height:32px;border-radius:9999px;border:1px solid rgba(0,212,255,0.4);background:rgba(0,212,255,0.12);color:var(--cyan);font-size:0.74rem;font-weight:700;cursor:pointer;">
      <i data-lucide="play" style="width:12px;height:12px;"></i>
      <span>Driller</span>
    </button>
  `;
  const mistakesBtn = mistakesCount > 0 ? `
    <button type="button"
      class="btn-stats-drill-mistakes"
      data-chapter-id="${safeId}"
      data-chapter-title="${safeTitle}"
      title="Driller uniquement les fautes de ce cours"
      style="display:inline-flex;align-items:center;gap:5px;padding:5px 11px;min-height:32px;border-radius:9999px;border:1px solid rgba(239,68,68,0.45);background:rgba(239,68,68,0.12);color:var(--rose);font-size:0.74rem;font-weight:700;cursor:pointer;">
      <i data-lucide="alert-triangle" style="width:12px;height:12px;"></i>
      <span>Fautes (${mistakesCount})</span>
    </button>
  ` : '';
  return `<div class="stats-chapter-actions" style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:8px;">${drillBtn}${mistakesBtn}</div>`;
}

function bindChapterDrillButtons(container) {
  if (!container) return;
  container.querySelectorAll('.btn-stats-drill-chapter').forEach(btn => {
    btn.onclick = (e) => {
      e.stopPropagation();
      launchStatsChapterDrill(btn.dataset.chapterId, btn.dataset.chapterTitle || btn.dataset.chapterId, 'all');
    };
  });
  container.querySelectorAll('.btn-stats-drill-mistakes').forEach(btn => {
    btn.onclick = (e) => {
      e.stopPropagation();
      launchStatsChapterDrill(btn.dataset.chapterId, btn.dataset.chapterTitle || btn.dataset.chapterId, 'mistakes');
    };
  });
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

  const sortSelect = document.getElementById('stats-chapter-sort');
  if (sortSelect && sortSelect.value !== statsChapterSort) {
    sortSelect.value = statsChapterSort;
  }

  // Group questions by chapterId once (O(N) instead of O(C * N))
  const questionsByChapter = new Map();
  for (let i = 0; i < appState.allQuestions.length; i++) {
    const q = appState.allQuestions[i];
    if (!q || !q.chapterId) continue;
    let bucket = questionsByChapter.get(q.chapterId);
    if (!bucket) {
      bucket = [];
      questionsByChapter.set(q.chapterId, bucket);
    }
    bucket.push(q);
  }

  const query = (courseTrackerSearchQuery || '').trim().toLowerCase();

  if (courseTrackerMode === 'global') {
    if (titleEl) titleEl.textContent = 'Suivi Global : Questions par Cours';
    let totalMasteredAll = 0;

    let list = appState.allChapters.map(ch => {
      const chQuestions = questionsByChapter.get(ch.id) || [];
      const totalQ = chQuestions.length > 0 ? chQuestions.length : (ch.count || 0);

      let masteredCount = 0;
      let attemptedCount = 0;
      let totalMistakes = 0;
      let uncleanedMistakes = 0;

      chQuestions.forEach(q => {
        const st = queueEngine.stats[q.uid];
        if (st) {
          if (st.done || (st.current >= st.target && st.target > 0)) masteredCount++;
          if (st.current > 0 || st.mistakes > 0) attemptedCount++;
          totalMistakes += (st.mistakes || 0);
          if ((st.mistakes || 0) > 0 && !st.done) uncleanedMistakes++;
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
        uncleanedMistakes,
        masteredPct,
        attemptedPct
      };
    });

    if (query) {
      list = list.filter(item => item.title.toLowerCase().includes(query));
    }

    if (statsChapterSort === 'mistakes') {
      list.sort((a, b) => b.totalMistakes - a.totalMistakes || a.masteredPct - b.masteredPct || a.title.localeCompare(b.title, 'fr'));
    } else if (statsChapterSort === 'mastered') {
      list.sort((a, b) => b.masteredPct - a.masteredPct || b.masteredCount - a.masteredCount || a.title.localeCompare(b.title, 'fr'));
    } else if (statsChapterSort === 'alpha') {
      list.sort((a, b) => a.title.localeCompare(b.title, 'fr'));
    } else {
      // 'weakest' (default): lowest mastery % / unstarted first, breaking ties by most mistakes then volume
      list.sort((a, b) => a.masteredPct - b.masteredPct || b.totalMistakes - a.totalMistakes || b.totalQ - a.totalQ || a.title.localeCompare(b.title, 'fr'));
    }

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
      const mistakesForAction = item.uncleanedMistakes > 0 ? item.uncleanedMistakes : item.totalMistakes;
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
          ${renderChapterActionButtonsHtml(item.id, item.title, mistakesForAction)}
        </div>
      `;
    });
    container.innerHTML = html;
    bindChapterDrillButtons(container);
  } else {
    if (titleEl) titleEl.textContent = `Suivi des Questions (${periodLabel || 'Période'})`;
    const entries = Object.entries(chapterTotals).filter(([_, st]) => (st.correct + st.wrong) > 0);

    let list = entries.map(([chId, st]) => {
      const ch = appState.chaptersMap.get(chId) || { title: chId, count: 0 };
      const chQuestions = questionsByChapter.get(chId) || [];
      const totalInChapter = chQuestions.length > 0 ? chQuestions.length : (ch.count || 0);
      const totalDone = (st.correct || 0) + (st.wrong || 0);
      const pct = totalDone > 0 ? Math.round((st.correct / totalDone) * 100) : 0;
      const avgSpeed = (st.timeSeconds > 0 && totalDone > 0) ? Math.round((st.timeSeconds / totalDone) * 10) / 10 : 0;

      let chapterMistakes = 0;
      chQuestions.forEach(q => {
        const qSt = queueEngine.stats[q.uid];
        if (qSt && (qSt.mistakes || 0) > 0 && !qSt.done) chapterMistakes++;
      });

      return {
        id: chId,
        title: ch.title,
        totalDone,
        correct: st.correct || 0,
        wrong: st.wrong || 0,
        chapterMistakes: Math.max(chapterMistakes, st.wrong || 0),
        pct,
        avgSpeed,
        totalInChapter
      };
    });

    if (query) {
      list = list.filter(item => item.title.toLowerCase().includes(query));
    }

    if (statsChapterSort === 'mistakes') {
      list.sort((a, b) => b.wrong - a.wrong || a.pct - b.pct || a.title.localeCompare(b.title, 'fr'));
    } else if (statsChapterSort === 'mastered') {
      list.sort((a, b) => b.pct - a.pct || b.totalDone - a.totalDone || a.title.localeCompare(b.title, 'fr'));
    } else if (statsChapterSort === 'alpha') {
      list.sort((a, b) => a.title.localeCompare(b.title, 'fr'));
    } else {
      // 'weakest' (default): lowest accuracy first, then most wrong answers
      list.sort((a, b) => a.pct - b.pct || b.wrong - a.wrong || b.totalDone - a.totalDone || a.title.localeCompare(b.title, 'fr'));
    }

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
          document.querySelectorAll('#course-tracker-mode-toggle .course-pill-btn').forEach(b => b.classList.remove('active'));
          document.getElementById('btn-cmode-global')?.classList.add('active');
          renderStatsChapters(chapterTotals, periodLabel);
          refreshLucide(document.getElementById('stats-course-tracker-box') || getStatsQcmRoot());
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
          ${renderChapterActionButtonsHtml(item.id, item.title, item.chapterMistakes)}
        </div>
      `;
    });

    container.innerHTML = html;
    bindChapterDrillButtons(container);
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
      const label = getDayLabelForOffset(selectedDayOffset);
      countBadge.textContent = activeDays.length > 0 ? `${label} (1 jour actif)` : `${label} (0 session)`;
    } else {
      countBadge.textContent = `${activeDays.length} jour${activeDays.length > 1 ? 's' : ''} actif${activeDays.length > 1 ? 's' : ''} sur la période`;
    }
  }

  if (activeDays.length === 0) {
    container.innerHTML = `
      <div class="stats-empty-state">
        <i data-lucide="calendar-x2"></i>
        <div>
          <div style="font-weight:700;color:var(--text-main);margin-bottom:4px;">Aucun historique sur cette période</div>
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
            <span class="timeline-pill pill-time"><i data-lucide="clock" style="width:12px;height:12px;"></i> ${escapeHtml(formatDuration(d.totalTimeSeconds))}</span>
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
let isLessonVisibilityBound = false;

let currentLessonStatsRange = 'today'; // 'today' | '7' | '14' | '21' | '28' | '30' | 'all' | 'custom'
let selectedLessonDayOffset = 0;
let customLessonStatsStart = '';
let customLessonStatsEnd = '';
let currentLessonOffsetSeconds = 0;

let lessonDistModuleFilter = getActiveModuleId();
let lessonMatrixModuleFilter = getActiveModuleId();
let lessonSummaryModuleFilter = getActiveModuleId();
let lessonRecentModuleFilter = getActiveModuleId();

function getLessonSubpageRoot() {
  if (typeof document === 'undefined') return null;
  return document.getElementById('stats-subpage-lessons') || document.getElementById('view-stats');
}

function syncLessonTimerInterval() {
  const active = lessonTracker ? lessonTracker.activeTimer : null;
  const isPageVisible = (typeof document === 'undefined') ? true : !document.hidden;
  const shouldTick = Boolean(active && active.isRunning && !active.isPaused && isPageVisible);

  if (shouldTick) {
    if (!lessonTimerInterval) {
      lessonTimerInterval = setInterval(updateLessonTimerTick, 1000);
    }
  } else if (lessonTimerInterval) {
    clearInterval(lessonTimerInterval);
    lessonTimerInterval = null;
  }
}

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
  if (modId === 'gynecologie_5') {
    return { title: found?.title || 'Gynécologie', shortTitle: 'Gynéco', pillClass: 'mod-gyneco' };
  }
  if (modId === 'pediatrie') {
    return { title: found?.title || 'Pédiatrie', shortTitle: 'Pédia', pillClass: 'mod-pedia' };
  }
  const title = found?.title || modId;
  return { title, shortTitle: title.slice(0, 6), pillClass: 'mod-pedia' };
}

function readLessonModuleStats(modId) {
  const activeModId = getActiveModuleId();
  if (modId === activeModId) {
    return queueEngine ? (queueEngine.stats || {}) : {};
  }
  if (typeof localStorage === 'undefined') return {};
  try {
    const key = resolveStorageKey('drill_state', modId);
    const raw = localStorage.getItem(key);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return (parsed && parsed.stats && typeof parsed.stats === 'object') ? parsed.stats : {};
  } catch {
    return {};
  }
}

function buildLessonQcmMasteryMap(modId) {
  const masteryMap = new Map();
  const activeModId = getActiveModuleId();
  let questions = [];
  if (modId === activeModId) {
    questions = Array.isArray(appState.allQuestions) ? appState.allQuestions : [];
  } else if (typeof window !== 'undefined') {
    if (modId === 'psychiatrie' || modId === 'psychiatrie_5') {
      questions = window.PSY_QUESTIONS || [];
    } else if (modId === 'gynecologie_5') {
      questions = window.GYNECO_QUESTIONS || [];
    } else {
      questions = window.PEDIA_QUESTIONS || [];
    }
  }
  const statsObj = readLessonModuleStats(modId);

  for (let i = 0; i < questions.length; i++) {
    const q = questions[i];
    if (!q || !q.chapterId) continue;
    let rec = masteryMap.get(q.chapterId);
    if (!rec) {
      rec = { total: 0, mastered: 0, attempted: 0 };
      masteryMap.set(q.chapterId, rec);
    }
    rec.total++;
    const st = statsObj[q.uid];
    if (st) {
      if (st.done || (st.target > 0 && st.current >= st.target)) rec.mastered++;
      if ((st.current || 0) > 0 || (st.mistakes || 0) > 0) rec.attempted++;
    }
  }
  return masteryMap;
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
    refreshLucide(pageQcm);
    if (rangeWrapQcm) refreshLucide(rangeWrapQcm);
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
    if (rangeWrapLessons) refreshLucide(rangeWrapLessons);
  }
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

  syncLessonTimerInterval();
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
      <text x="${padLeft - 8}" y="${yPos + 4}" fill="#94a3b8" font-size="10" text-anchor="end" font-family="var(--font-body)">${hVal % 1 === 0 ? hVal : hVal.toFixed(1)}h</text>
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
      svgHtml += `<text x="${xCenter}" y="${padTop + chartH / 2}" fill="#94a3b8" font-size="12" text-anchor="middle" font-family="var(--font-body)">Aucune session enregistrée ce jour-là</text>`;
    }

    svgHtml += `<text x="${xCenter}" y="${padTop + chartH + 20}" fill="#94a3b8" font-size="12" font-weight="600" text-anchor="middle" font-family="var(--font-body)">${escapeHtml(item.dayLabel)} (${escapeHtml(formatDateFr(item.dateStr))})</text>`;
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
          svgHtml += `<text x="${xCenter}" y="${padTop + chartH - 9}" fill="#94a3b8" font-size="9" text-anchor="middle" font-family="var(--font-body)">—</text>`;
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
      svgHtml += `<text x="${padLeft + chartW / 2}" y="${padTop + chartH / 2}" fill="#94a3b8" font-size="12" text-anchor="middle" font-family="var(--font-body)">Aucune session de cours chronométrée sur cette période</text>`;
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
          <span class="lesson-dist-time">${escapeHtml(formatDuration(s.totalDurationSeconds))}</span>
        </div>
        <div class="lesson-dist-bar-wrap">
          <div class="lesson-dist-bar-fill" style="width: ${pct}%;"></div>
        </div>
      </div>
    `;
  });

  container.innerHTML = html;
  refreshLucide(container);
}

function renderLessonChaptersMatrix(filterMod = lessonMatrixModuleFilter) {
  const container = document.getElementById('lesson-chapters-matrix');
  const titleEl = document.getElementById('lesson-matrix-title');
  if (!container) return;

  const pediaChs = ((typeof window !== 'undefined' && window.PEDIA_CHAPTERS) || appState.allChapters || []).map(c => ({ ...c, moduleId: 'pediatrie', moduleTitle: 'Pédiatrie' }));
  const psyChs = ((typeof window !== 'undefined' && window.PSY_CHAPTERS) || []).map(c => ({ ...c, moduleId: 'psychiatrie', moduleTitle: 'Psychiatrie' }));
  const gynecoChs = ((typeof window !== 'undefined' && window.GYNECO_CHAPTERS) || []).map(c => ({ ...c, moduleId: 'gynecologie_5', moduleTitle: 'Gynécologie' }));

  let displayChapters = [];
  if (filterMod === 'pediatrie') {
    displayChapters = pediaChs;
    if (titleEl) titleEl.textContent = `Couverture Pédiatrie (${pediaChs.length} Chapitres)`;
  } else if (filterMod === 'psychiatrie') {
    displayChapters = psyChs;
    if (titleEl) titleEl.textContent = `Couverture Psychiatrie (${psyChs.length} Chapitres)`;
  } else if (filterMod === 'gynecologie_5') {
    displayChapters = gynecoChs;
    if (titleEl) titleEl.textContent = `Couverture Gynécologie (${gynecoChs.length} Chapitres)`;
  } else if (filterMod !== 'all') {
    const activeMod = findModuleById(filterMod);
    displayChapters = (appState.allChapters || []).map(c => ({ ...c, moduleId: filterMod, moduleTitle: activeMod?.title || filterMod }));
    if (titleEl) titleEl.textContent = `Couverture ${activeMod?.title || filterMod} (${displayChapters.length} Chapitres)`;
  } else {
    displayChapters = [...pediaChs, ...psyChs, ...gynecoChs];
    if (titleEl) titleEl.textContent = `Couverture du Programme (${displayChapters.length} Chapitres)`;
  }

  if (displayChapters.length === 0) {
    container.innerHTML = `<div style="color:var(--text-dim);font-size:0.8rem;padding:12px;">Chapitres indisponibles</div>`;
    return;
  }

  const summaries = lessonTracker ? lessonTracker.getLessonSummaries(filterMod) : [];

  // Precompute QCM mastery per module once (O(N) fast)
  const masteryByModule = new Map();
  const getChapterQcmInfo = (ch) => {
    const mId = ch.moduleId || 'pediatrie';
    if (!masteryByModule.has(mId)) {
      masteryByModule.set(mId, buildLessonQcmMasteryMap(mId));
    }
    const rec = masteryByModule.get(mId).get(ch.id);
    if (!rec || rec.total === 0) {
      return { total: ch.count || 0, mastered: 0, attempted: 0, pct: 0 };
    }
    return {
      total: rec.total,
      mastered: rec.mastered,
      attempted: rec.attempted,
      pct: Math.round((rec.mastered / rec.total) * 100)
    };
  };

  function renderChapterBadge(ch, idx) {
    const chSum = summaries.find(s => (s.chapterId && s.chapterId === ch.id) || (s.lessonName && s.lessonName.trim().toLowerCase() === ch.title.trim().toLowerCase()));
    const durationSec = chSum ? chSum.totalDurationSeconds : 0;

    let levelClass = 'level-0';
    if (durationSec >= 14400) levelClass = 'level-4';
    else if (durationSec >= 7200) levelClass = 'level-3';
    else if (durationSec >= 3600) levelClass = 'level-2';
    else if (durationSec > 0) levelClass = 'level-1';

    const durationText = durationSec > 0 ? formatDuration(durationSec) : '0 min';
    const qcmInfo = getChapterQcmInfo(ch);
    const needsQcmPractice = durationSec > 0 && qcmInfo.attempted === 0;
    const modMeta = getModuleDisplayMeta(ch.moduleId);
    const modTag = (filterMod === 'all')
      ? `<span class="session-module-pill ${modMeta.pillClass}" style="font-size:0.58rem;padding:1px 4px;margin-left:auto;">${escapeHtml(modMeta.shortTitle)}</span>`
      : '';

    const qcmMetaHtml = needsQcmPractice
      ? `<span class="matrix-badge-qcm-hint" style="display:inline-block;margin-top:2px;font-size:0.64rem;font-weight:700;color:var(--amber);background:rgba(245,158,11,0.14);border:1px solid rgba(245,158,11,0.35);border-radius:9999px;padding:1px 6px;">Cours vu • 0% QCM</span>`
      : `<span class="matrix-badge-qcm" style="font-size:0.66rem;font-weight:600;color:${qcmInfo.pct >= 75 ? 'var(--emerald)' : (qcmInfo.pct > 0 ? 'var(--cyan)' : 'var(--text-dim)')};">QCM ${qcmInfo.pct}%</span>`;

    const fullLabel = `${ch.title} — Cours : ${durationText} • QCM : ${qcmInfo.pct}%${needsQcmPractice ? ' (Cours vu, 0% QCM)' : ''}`;

    return `
      <button type="button"
        class="chapter-matrix-badge ${levelClass}"
        data-chapter-id="${escapeHtml(ch.id)}"
        data-chapter-title="${escapeHtml(ch.title)}"
        data-chapter-module="${escapeHtml(ch.moduleId || 'pediatrie')}"
        title="${escapeHtml(fullLabel)}"
        aria-label="${escapeHtml(fullLabel)}"
        style="text-align:left;font:inherit;color:inherit;">
        <div style="display:flex;align-items:center;justify-content:space-between;width:100%;">
          <span class="matrix-badge-num">#${idx + 1}</span>
          ${modTag}
        </div>
        <span class="matrix-badge-title">${escapeHtml(ch.title)}</span>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;width:100%;flex-wrap:wrap;">
          <span class="matrix-badge-duration">${escapeHtml(durationText)}</span>
          ${qcmMetaHtml}
        </div>
      </button>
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
      <div class="matrix-module-group" style="margin-top:14px;">
        <div class="matrix-group-title">
          <span class="session-module-pill mod-gyneco">Gynécologie</span>
          <span>Programme Gynécologie (${gynecoChs.length} cours)</span>
        </div>
        <div class="matrix-group-badges">
          ${gynecoChs.map((ch, idx) => renderChapterBadge(ch, idx)).join('')}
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
      const clearBtn = document.getElementById('btn-clear-lesson-input');
      if (clearBtn) clearBtn.style.display = chTitle ? 'block' : 'none';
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

  // Pause 1-second timer DOM polling while tab/app is hidden; resync immediately on return
  if (!isLessonVisibilityBound && typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
    isLessonVisibilityBound = true;
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        syncLessonTimerInterval();
      } else {
        updateLessonTimerTick();
      }
    });
  }

  // Perform a single initial sync; interval starts ONLY if timer is actively running & unpaused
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
            <div style="font-weight:700;color:var(--text-main);margin-bottom:4px;">Aucune leçon chronométrée${escapeHtml(modMsg)}</div>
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
              <span class="table-time-pill">${escapeHtml(formatDuration(s.totalDurationSeconds))}</span>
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
              <span class="session-date-time">${escapeHtml(dateFormatted)}${timeStr ? ' à ' + escapeHtml(timeStr) : ''}</span>
            </div>
            <div class="session-right-actions">
              <span class="session-duration-tag">${escapeHtml(formatDuration(sess.durationSeconds))}</span>
              <button type="button" class="btn-delete-session" data-session-id="${escapeHtml(sess.id)}" title="Supprimer cette session" aria-label="Supprimer cette session">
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
  refreshLucide(getLessonSubpageRoot());
}

function bindModuleFilterPills(selector, onSelect, lucideContainerId = null) {
  const pills = document.querySelectorAll(selector);
  pills.forEach(btn => {
    btn.onclick = () => {
      pills.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      onSelect(btn.dataset.mod || 'all');
      const target = lucideContainerId ? document.getElementById(lucideContainerId) : getLessonSubpageRoot();
      refreshLucide(target || getLessonSubpageRoot());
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
        <button type="button" class="lesson-dropdown-item" data-chapter-id="${escapeHtml(ch.id)}" data-chapter-title="${escapeHtml(ch.title)}" style="width:100%;background:transparent;border:none;text-align:left;font:inherit;">
          <span>${escapeHtml(ch.title)}</span>
          <span class="item-badge">${ch.count || 0} QCM</span>
        </button>
      `;
    });

    if (cleanFilter.length > 0 || !itemsHtml) {
      const trimmed = (filterText || '').trim();
      if (trimmed) {
        itemsHtml = `
          <button type="button" class="lesson-dropdown-item custom-choice" data-chapter-id="" data-chapter-title="${escapeHtml(trimmed)}" style="width:100%;border:none;text-align:left;font:inherit;">
            <span>✏️ Utiliser « <strong>${escapeHtml(trimmed)}</strong> »</span>
            <span class="item-badge">Nom libre</span>
          </button>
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

  function closeManualSessionModal() {
    if (!modalManual) return;
    if (manualDropdown) manualDropdown.style.display = 'none';
    closeModal(modalManual);
  }

  function openManualSessionModal() {
    if (!modalManual) return;
    if (manualDateInput) manualDateInput.value = lessonTracker.getTodayDateStr();
    if (manualLessonInput) {
      manualLessonInput.value = currentLessonSelected.name || '';
      if (manualClearBtn) manualClearBtn.style.display = manualLessonInput.value ? 'block' : 'none';
    }
    openModal(modalManual, {
      initialFocusSelector: '#manual-hours',
      onClose: closeManualSessionModal
    });
    refreshLucide(modalManual);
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
          <button type="button" class="lesson-dropdown-item manual-item" data-chapter-title="${escapeHtml(ch.title)}" data-chapter-id="${escapeHtml(ch.id)}" style="width:100%;background:transparent;border:none;text-align:left;font:inherit;">
            <span>${escapeHtml(ch.title)}</span>
          </button>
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
      appState.firebaseSyncService?.triggerAutoPush(true);
    };
  }

  const btnPause = document.getElementById('btn-timer-pause');
  if (btnPause) {
    btnPause.onclick = () => {
      lessonTracker.pauseTimer();
      renderLessonTrackerUI();
      appState.firebaseSyncService?.triggerAutoPush(true);
    };
  }

  const btnResume = document.getElementById('btn-timer-resume');
  if (btnResume) {
    btnResume.onclick = () => {
      lessonTracker.resumeTimer();
      renderLessonTrackerUI();
      appState.firebaseSyncService?.triggerAutoPush(true);
    };
  }

  const btnStop = document.getElementById('btn-timer-stop');
  if (btnStop) {
    btnStop.onclick = () => {
      const session = lessonTracker.stopAndSaveSession();
      if (session) {
        renderLessonTrackerUI();
        appState.firebaseSyncService?.triggerAutoPush(true);
        showAppToast(`✅ Session enregistrée : ${formatDuration(session.durationSeconds)} !`, { type: 'success' });
      } else {
        showAppToast('Session trop courte (moins de 1 seconde) : non enregistrée.', { type: 'warning' });
        renderLessonTrackerUI();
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
        appState.firebaseSyncService?.triggerAutoPush(true);
      }
    };
  }

  bindModuleFilterPills('#lesson-dist-module-filter .course-pill-btn', (mod) => {
    lessonDistModuleFilter = mod;
    renderLessonDistribution(lessonDistModuleFilter);
  }, 'lesson-distribution-container');

  bindModuleFilterPills('#lesson-matrix-module-filter .course-pill-btn', (mod) => {
    lessonMatrixModuleFilter = mod;
    renderLessonChaptersMatrix(lessonMatrixModuleFilter);
  }, 'lesson-chapters-matrix');

  bindModuleFilterPills('#lesson-summary-module-filter .course-pill-btn', (mod) => {
    lessonSummaryModuleFilter = mod;
    renderLessonTrackerUI();
  }, 'lesson-summary-table-container');

  bindModuleFilterPills('#lesson-recent-module-filter .course-pill-btn', (mod) => {
    lessonRecentModuleFilter = mod;
    renderLessonTrackerUI();
  }, 'lesson-sessions-list');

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


// --- src/views/searchBankView.js ---
// ============================================================================
// Recherche Globale & Explorateur d'Annales (Banque de QCM — Ctrl+K)
// ============================================================================

const SEARCH_BANK_PAGE_SIZE = 40;

const searchBankIndexCache = new WeakMap();
const searchBankRevealedUids = new Set();

let searchBankInitialized = false;
let searchBankCallbacks = {};
let searchBankVisibleLimit = SEARCH_BANK_PAGE_SIZE;
let searchBankLastMatched = [];
let searchBankLastChapterListRef = null;

function searchBankGetQueueEngine() {
  return (appState && appState.queueEngine) || queueEngine || null;
}

function searchBankNormalize(str) {
  if (!str) return '';
  return String(str)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

function searchBankGetIndexedText(q) {
  if (!q || typeof q !== 'object') return '';
  if (searchBankIndexCache.has(q)) {
    return searchBankIndexCache.get(q);
  }
  const optsText = Array.isArray(q.options)
    ? q.options.map(o => `${o.letter || ''} ${o.text || ''}`).join(' ')
    : '';
  const sessionText = extractQuestionDateOrSession(q);
  const rawCombined = [
    q.chapterTitle || '',
    q.question || q.statement || '',
    q.clinical_case || '',
    optsText,
    q.croq_answer || '',
    q.explanation || '',
    sessionText,
    q.type || '',
    q.id !== undefined ? String(q.id) : ''
  ].join(' ');
  const normalized = searchBankNormalize(rawCombined);
  searchBankIndexCache.set(q, normalized);
  return normalized;
}

function searchBankIsQuestionFlagged(uid) {
  const qe = searchBankGetQueueEngine();
  if (!qe || !uid) return false;
  if (typeof qe.isQuestionFlagged === 'function') {
    return !!qe.isQuestionFlagged(uid);
  }
  return Boolean(qe.flaggedQuestions && qe.flaggedQuestions[uid]);
}

function searchBankPopulateChaptersSelect() {
  const selectEl = document.getElementById('search-bank-chapter');
  if (!selectEl) return;

  const chapters = Array.isArray(appState.allChapters) ? appState.allChapters : [];
  if (searchBankLastChapterListRef === chapters && selectEl.options && selectEl.options.length > 1) {
    return;
  }
  searchBankLastChapterListRef = chapters;

  const currentVal = selectEl.value || '';
  const sorted = [...chapters].sort((a, b) => (a.title || '').localeCompare(b.title || '', 'fr'));
  const totalCount = Array.isArray(appState.allQuestions) ? appState.allQuestions.length : 0;

  let html = `<option value="">Tous les cours (${totalCount} QCM)</option>`;
  sorted.forEach(ch => {
    const selectedAttr = ch.id === currentVal ? ' selected' : '';
    const cnt = ch.count || ch.questionCount || 0;
    html += `<option value="${escapeHtml(ch.id)}"${selectedAttr}>${escapeHtml(ch.title)} (${cnt})</option>`;
  });
  selectEl.innerHTML = html;
}

function searchBankFilterQuestions() {
  const questions = Array.isArray(appState.allQuestions) ? appState.allQuestions : [];
  const qe = searchBankGetQueueEngine();

  const rawQuery = document.getElementById('search-bank-input')?.value || '';
  const chapterFilter = document.getElementById('search-bank-chapter')?.value || '';
  const typeFilter = document.getElementById('search-bank-type')?.value || 'all';
  const statusFilter = document.getElementById('search-bank-status')?.value || 'all';

  const tokens = searchBankNormalize(rawQuery).split(/\s+/).filter(Boolean);

  return questions.filter(q => {
    if (!q) return false;

    if (chapterFilter && q.chapterId !== chapterFilter) {
      return false;
    }

    if (typeFilter === 'croq' && !q.is_croq) return false;
    if (typeFilter === 'clinical' && !(q.clinical_case && q.clinical_case.trim())) return false;
    if (typeFilter === 'qcm' && q.is_croq) return false;

    if (statusFilter !== 'all') {
      const st = (qe && qe.stats && qe.stats[q.uid]) || null;
      const isMastered = Boolean(st && st.done);
      const hasMistakes = Boolean(st && (st.mistakes || 0) > 0);
      const isUnseen = !st || ((st.current || 0) === 0 && (st.mistakes || 0) === 0 && !st.done);
      const isFlagged = searchBankIsQuestionFlagged(q.uid);

      if (statusFilter === 'unseen' && !isUnseen) return false;
      if (statusFilter === 'mistakes' && !hasMistakes) return false;
      if (statusFilter === 'mastered' && !isMastered) return false;
      if (statusFilter === 'flagged' && !isFlagged) return false;
    }

    if (tokens.length > 0) {
      const haystack = searchBankGetIndexedText(q);
      for (let i = 0; i < tokens.length; i++) {
        if (!haystack.includes(tokens[i])) return false;
      }
    }

    return true;
  });
}

function searchBankRenderCard(q) {
  const qe = searchBankGetQueueEngine();
  const st = (qe && qe.stats && qe.stats[q.uid]) || null;
  const isRevealed = searchBankRevealedUids.has(q.uid);
  const isFlagged = searchBankIsQuestionFlagged(q.uid);
  const isCroq = !!q.is_croq;
  const sessionBadge = extractQuestionDateOrSession(q);
  const safeUid = escapeHtml(q.uid || '');

  let statusHtml = '<span class="search-bank-badge badge-unseen">Inédite</span>';
  if (st && st.done) {
    statusHtml = '<span class="search-bank-badge badge-mastered">Maîtrisée</span>';
  } else if (st && st.mistakes > 0) {
    statusHtml = `<span class="search-bank-badge badge-mistakes">${st.mistakes} faute${st.mistakes > 1 ? 's' : ''} (${st.current || 0}/${st.target || 3})</span>`;
  } else if (st && st.current > 0) {
    statusHtml = `<span class="search-bank-badge badge-progress">En cours (${st.current}/${st.target || 3})</span>`;
  }

  let clinicalHtml = '';
  if (q.clinical_case && q.clinical_case.trim()) {
    const rawCase = q.clinical_case.trim();
    const previewCase = !isRevealed && rawCase.length > 260 ? `${rawCase.slice(0, 260)}…` : rawCase;
    clinicalHtml = `
      <div class="search-bank-clinical-preview">
        <i data-lucide="stethoscope" style="width:13px;height:13px;flex-shrink:0;"></i>
        <span>${escapeHtml(previewCase)}</span>
      </div>
    `;
  }

  let optionsOrCroqHtml = '';
  if (isCroq) {
    optionsOrCroqHtml = isRevealed
      ? `<div class="search-bank-answer-reveal">
           <div class="search-bank-answer-label">Réponse type officielle :</div>
           ${formatCroqAnswer(q.croq_answer || '')}
         </div>`
      : `<div class="search-bank-croq-hint">Question ouverte (CROQ) — cliquez sur « Voir la réponse » pour afficher la référence officielle.</div>`;
  } else if (Array.isArray(q.options) && q.options.length > 0) {
    optionsOrCroqHtml = `
      <div class="search-bank-options">
        ${q.options.map((opt, idx) => {
          const letter = opt.letter || String.fromCharCode(65 + idx);
          const isCorrect = isRevealed && !!opt.is_correct;
          return `
            <div class="search-bank-option ${isCorrect ? 'is-correct-answer' : ''}">
              <span class="search-bank-opt-letter">${escapeHtml(letter)}</span>
              <span class="search-bank-opt-text">${parseMarkdownInline(opt.text || '')}</span>
              ${isCorrect ? '<span class="search-bank-opt-check" aria-label="Bonne réponse">✓</span>' : ''}
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  let revealExtraHtml = '';
  if (isRevealed) {
    const mediaUrls = Array.isArray(q.media_urls)
      ? q.media_urls.map(u => sanitizeUrl(u)).filter(Boolean)
      : [];
    const mediaHtml = mediaUrls.length > 0
      ? `<div class="search-bank-media-row">
          ${mediaUrls.map(u => `<img src="${escapeHtml(u)}" class="search-bank-media-thumb" alt="Iconographie médicale" loading="lazy">`).join('')}
        </div>`
      : '';
    const expHtml = (q.explanation && q.explanation.trim())
      ? `<div class="search-bank-explanation">
           <div class="search-bank-explanation-title"><i data-lucide="book-open" style="width:13px;height:13px;"></i> Explication officielle</div>
           ${formatMedicalContent(q.explanation.trim())}
         </div>`
      : '';
    revealExtraHtml = mediaHtml + expHtml;
  }

  return `
    <article class="search-bank-card ${isRevealed ? 'is-answer-revealed' : ''}" data-question-uid="${safeUid}">
      <div class="search-bank-card-header">
        <div class="search-bank-card-tags">
          <span class="search-bank-chapter-tag">${escapeHtml(q.chapterTitle || 'Général')}</span>
          <span class="tag-pill tag-${escapeHtml((q.type || (isCroq ? 'croq' : 'qcm')).toLowerCase())}">${escapeHtml(q.type || (isCroq ? 'CROQ' : 'QCM'))}</span>
          ${sessionBadge ? `<span class="question-date-pill"><i data-lucide="calendar" style="width:10px;height:10px;"></i> ${escapeHtml(sessionBadge)}</span>` : ''}
          ${statusHtml}
        </div>
        <div class="search-bank-card-header-actions">
          <button type="button" class="btn-search-flag ${isFlagged ? 'is-flagged' : ''}" data-search-action="flag" data-uid="${safeUid}" aria-label="${isFlagged ? 'Retirer des favoris' : 'Épingler cette question'}" aria-pressed="${isFlagged ? 'true' : 'false'}" title="${isFlagged ? 'Retirer des favoris' : 'Épingler cette question'}">
            <i data-lucide="bookmark" style="width:14px;height:14px;"></i>
          </button>
        </div>
      </div>
      ${clinicalHtml}
      <div class="search-bank-question-text">${parseMarkdownInline(q.question || q.statement || '')}</div>
      ${optionsOrCroqHtml}
      ${revealExtraHtml}
      <div class="search-bank-card-footer">
        <button type="button" class="btn-search-reveal" data-search-action="reveal" data-uid="${safeUid}" aria-expanded="${isRevealed ? 'true' : 'false'}">
          <i data-lucide="${isRevealed ? 'eye-off' : 'eye'}" style="width:13px;height:13px;"></i>
          <span>${isRevealed ? 'Masquer la réponse' : 'Voir la réponse'}</span>
        </button>
        <button type="button" class="btn-search-drill-one" data-search-action="drill-one" data-uid="${safeUid}">
          <i data-lucide="play" style="width:13px;height:13px;"></i>
          <span>Driller</span>
        </button>
      </div>
    </article>
  `;
}

function searchBankRenderResults({ preserveLimit = false } = {}) {
  const modalEl = document.getElementById('modal-search-bank');
  const resultsEl = document.getElementById('search-bank-results');
  const metaEl = document.getElementById('search-bank-meta');
  const drillBtn = document.getElementById('btn-drill-search-results');
  const clearBtn = document.getElementById('btn-clear-search-bank');
  const inputEl = document.getElementById('search-bank-input');

  if (!resultsEl) return;

  if (clearBtn && inputEl) {
    clearBtn.style.display = inputEl.value.trim().length > 0 ? 'inline-flex' : 'none';
  }

  if (!preserveLimit) {
    searchBankVisibleLimit = SEARCH_BANK_PAGE_SIZE;
  }

  const matched = searchBankFilterQuestions();
  searchBankLastMatched = matched;
  const total = matched.length;
  const bankTotal = Array.isArray(appState.allQuestions) ? appState.allQuestions.length : 0;

  if (metaEl) {
    metaEl.textContent = `${total} résultat${total > 1 ? 's' : ''} sur ${bankTotal} questions`;
  }

  if (drillBtn) {
    drillBtn.disabled = total === 0;
    const span = drillBtn.querySelector?.('span');
    const labelText = total > 0
      ? `Driller ces ${total} résultat${total > 1 ? 's' : ''}`
      : 'Aucun résultat à driller';
    if (span) {
      span.textContent = labelText;
    } else {
      drillBtn.textContent = labelText;
    }
  }

  if (total === 0) {
    resultsEl.innerHTML = `
      <div class="search-bank-empty">
        <i data-lucide="search-x" style="width:32px;height:32px;color:var(--text-dim);"></i>
        <div class="search-bank-empty-title">Aucune question trouvée</div>
        <div class="search-bank-empty-sub">Essayez un autre mot-clé clinique, une année d'annale (ex. 2022) ou élargissez vos filtres.</div>
      </div>
    `;
    refreshLucide(modalEl || resultsEl);
    return;
  }

  const visibleSlice = matched.slice(0, searchBankVisibleLimit);
  let html = visibleSlice.map(q => searchBankRenderCard(q)).join('');

  if (visibleSlice.length < total) {
    const remaining = total - visibleSlice.length;
    const nextBatch = Math.min(SEARCH_BANK_PAGE_SIZE, remaining);
    html += `
      <div class="search-bank-load-more-wrap">
        <button type="button" class="btn-notebook-load-more" data-search-action="load-more">
          <i data-lucide="chevron-down" style="width:15px;height:15px;"></i>
          <span>Afficher les ${nextBatch} résultat${nextBatch > 1 ? 's' : ''} suivant${nextBatch > 1 ? 's' : ''} (${visibleSlice.length}/${total})</span>
        </button>
      </div>
    `;
  }

  const prevActive = document.activeElement;
  const focusAction = prevActive && prevActive.getAttribute ? prevActive.getAttribute('data-search-action') : null;
  const focusUid = prevActive && prevActive.getAttribute ? prevActive.getAttribute('data-uid') : null;

  resultsEl.innerHTML = html;
  refreshLucide(modalEl || resultsEl);

  if (focusAction && focusUid && typeof resultsEl.querySelector === 'function') {
    const restored = resultsEl.querySelector(`[data-search-action="${focusAction}"][data-uid="${focusUid}"]`);
    if (restored && typeof restored.focus === 'function') {
      restored.focus({ preventScroll: true });
    }
  }
}

function searchBankLaunchDrill(uids, toastMessage) {
  if (!Array.isArray(uids) || uids.length === 0) {
    showAppToast('Aucune question à lancer.', 'warning');
    return;
  }
  const qe = searchBankGetQueueEngine();
  if (!qe || typeof qe.initSession !== 'function') {
    showAppToast('Moteur de quiz indisponible.', 'error');
    return;
  }

  let sessionRes = qe.initSession(null, { customUids: uids });
  const queueLen = Number(sessionRes && sessionRes.queueLength !== undefined ? sessionRes.queueLength : (Array.isArray(qe.queue) ? qe.queue.length : 0));

  if (queueLen === 0) {
    // Check if target questions are snoozed or already mastered
    const hasSnoozed = uids.some(uid => typeof qe.isQuestionSnoozed === 'function' && qe.isQuestionSnoozed(uid));
    const hasMastered = uids.some(uid => qe.stats && qe.stats[uid] && qe.stats[uid].done);
    if (hasSnoozed && qe.snoozedQuestions) {
      uids.forEach(uid => { delete qe.snoozedQuestions[uid]; });
      qe.saveState?.();
      sessionRes = qe.initSession(null, { customUids: uids });
    }
    const retryLen = Number(sessionRes && sessionRes.queueLength !== undefined ? sessionRes.queueLength : (Array.isArray(qe.queue) ? qe.queue.length : 0));
    if (retryLen === 0 && hasMastered) {
      uids.forEach(uid => {
        if (qe.stats && qe.stats[uid] && qe.stats[uid].done) {
          qe.stats[uid].done = false;
          qe.stats[uid].current = 0;
        }
      });
      qe.saveState?.();
      sessionRes = qe.initSession(null, { customUids: uids });
      showAppToast(
        uids.length === 1
          ? 'Question maîtrisée réouverte pour entraînement ciblé.'
          : `${uids.length} question(s) réouverte(s) pour entraînement ciblé.`,
        'info'
      );
    } else if (retryLen === 0) {
      showAppToast('Aucune question disponible à lancer pour cette sélection.', 'warning');
      return;
    }
  }

  closeSearchBankModal();

  if (typeof searchBankCallbacks.renderDashboard === 'function') {
    searchBankCallbacks.renderDashboard();
  }
  if (typeof searchBankCallbacks.onDrillStarted === 'function') {
    searchBankCallbacks.onDrillStarted(uids);
  }

  const navFn = typeof searchBankCallbacks.navigateToView === 'function'
    ? searchBankCallbacks.navigateToView
    : (typeof window !== 'undefined' && typeof window.navigateToView === 'function'
      ? window.navigateToView
      : navigateToView);
  if (typeof navFn === 'function') {
    navFn('arena');
  }

  showAppToast(toastMessage || `Drill ciblé lancé (${uids.length} question${uids.length > 1 ? 's' : ''}).`, 'success');
}

function openSearchBankModal(initialQuery = '') {
  if (!searchBankInitialized) {
    initSearchBankView(searchBankCallbacks);
  }
  const modalEl = document.getElementById('modal-search-bank');
  if (!modalEl) return;

  searchBankPopulateChaptersSelect();
  const inputEl = document.getElementById('search-bank-input');
  if (inputEl && typeof initialQuery === 'string' && initialQuery.length > 0) {
    inputEl.value = initialQuery;
  }

  openModal(modalEl, {
    initialFocusSelector: '#search-bank-input',
    onClose: () => closeSearchBankModal()
  });

  searchBankRenderResults({ preserveLimit: false });
}

function closeSearchBankModal() {
  const modalEl = document.getElementById('modal-search-bank');
  if (modalEl) {
    closeModal(modalEl);
  }
}

function initSearchBankView(callbacks = {}) {
  searchBankCallbacks = { ...searchBankCallbacks, ...(callbacks || {}) };
  if (searchBankInitialized || typeof document === 'undefined') return;
  searchBankInitialized = true;

  const modalEl = document.getElementById('modal-search-bank');
  const inputEl = document.getElementById('search-bank-input');
  const clearBtn = document.getElementById('btn-clear-search-bank');
  const chapterEl = document.getElementById('search-bank-chapter');
  const typeEl = document.getElementById('search-bank-type');
  const statusEl = document.getElementById('search-bank-status');
  const drillBtn = document.getElementById('btn-drill-search-results');
  const resultsEl = document.getElementById('search-bank-results');
  const closeBtn = document.getElementById('btn-close-search-bank');

  const debouncedRender = debounce(() => {
    searchBankRenderResults({ preserveLimit: false });
  }, 180);

  if (inputEl) {
    inputEl.addEventListener('input', () => {
      if (clearBtn) {
        clearBtn.style.display = inputEl.value.trim().length > 0 ? 'inline-flex' : 'none';
      }
      debouncedRender();
    });
  }

  if (clearBtn && inputEl) {
    clearBtn.addEventListener('click', () => {
      inputEl.value = '';
      clearBtn.style.display = 'none';
      searchBankRenderResults({ preserveLimit: false });
      inputEl.focus?.();
    });
  }

  [chapterEl, typeEl, statusEl].forEach(sel => {
    if (sel) {
      sel.addEventListener('change', () => {
        searchBankRenderResults({ preserveLimit: false });
      });
    }
  });

  if (drillBtn) {
    drillBtn.addEventListener('click', () => {
      const uids = searchBankLastMatched.map(q => q.uid).filter(Boolean);
      searchBankLaunchDrill(uids, `Session ciblée lancée : ${uids.length} question${uids.length > 1 ? 's' : ''} issue${uids.length > 1 ? 's' : ''} de votre recherche.`);
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', () => closeSearchBankModal());
  }

  if (modalEl) {
    modalEl.addEventListener('click', (e) => {
      if (e.target === modalEl) {
        closeSearchBankModal();
      }
    });
  }

  if (resultsEl) {
    resultsEl.addEventListener('click', (e) => {
      const actionEl = e.target && typeof e.target.closest === 'function'
        ? e.target.closest('[data-search-action]')
        : null;
      if (!actionEl) return;

      const action = actionEl.getAttribute('data-search-action');
      const uid = actionEl.getAttribute('data-uid') || '';

      if (action === 'load-more') {
        searchBankVisibleLimit += SEARCH_BANK_PAGE_SIZE;
        searchBankRenderResults({ preserveLimit: true });
      } else if (action === 'reveal' && uid) {
        if (searchBankRevealedUids.has(uid)) {
          searchBankRevealedUids.delete(uid);
        } else {
          searchBankRevealedUids.add(uid);
        }
        searchBankRenderResults({ preserveLimit: true });
      } else if (action === 'flag' && uid) {
        const qe = searchBankGetQueueEngine();
        if (qe && typeof qe.toggleFlagQuestion === 'function') {
          const flagged = qe.toggleFlagQuestion(uid);
          appState.firebaseSyncService?.triggerAutoPush?.();
          showAppToast(flagged ? 'Question épinglée aux favoris.' : 'Question retirée des favoris.', 'info');
          searchBankRenderResults({ preserveLimit: true });
        } else if (qe) {
          if (!qe.flaggedQuestions) qe.flaggedQuestions = {};
          const next = !qe.flaggedQuestions[uid];
          if (next) qe.flaggedQuestions[uid] = true;
          else delete qe.flaggedQuestions[uid];
          qe.saveState?.();
          appState.firebaseSyncService?.triggerAutoPush?.();
          searchBankRenderResults({ preserveLimit: true });
        }
      } else if (action === 'drill-one' && uid) {
        searchBankLaunchDrill([uid], 'Question chargée dans l’Arène.');
      }
    });
  }
}


// --- src/views/examSimView.js ---
// ============================================================================
// Mode Examen Blanc Chronométré (Concours Blanc — Simulation & Correction /20)
// ============================================================================

let examSimInitialized = false;
let examSimCallbacks = {};
let examSimTimerInterval = null;

const examSimState = {
  phase: 'setup', // 'setup' | 'active' | 'results'
  questions: [],
  caseMeta: {},     // index -> { caseNumber, subIndex, subTotal, startIndex, endIndex }
  currentIndex: 0,
  answers: {},      // index -> { selectedLetters: string[], croqText: string }
  eliminated: {},   // index -> Set<string>
  flagged: new Set(),
  durationMinutes: 20,
  startTimeMs: 0,
  endTimeMs: 0,
  elapsedSeconds: 0,
  results: null,
  showAllReview: false,
  errorsPushed: false
};

const EXAM_SIM_HISTORY_STORAGE_KEY = 'pedia_exam_sim_history_v1';
const EXAM_SIM_HISTORY_MAX_ITEMS = 30;

function getExamSimHistory() {
  try {
    if (typeof localStorage === 'undefined') return [];
    const raw = localStorage.getItem(EXAM_SIM_HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveExamSimHistoryEntry(res) {
  if (!res || typeof localStorage === 'undefined') return;
  try {
    const existing = getExamSimHistory();
    existing.unshift({
      id: `exam_${Date.now()}`,
      timestamp: Date.now(),
      scoreOutOf20: res.scoreOutOf20,
      correctCount: res.correctCount,
      total: res.total,
      accuracyPct: res.accuracyPct,
      elapsedSeconds: res.elapsedSeconds,
      chapterSummary: (res.chapterBreakdown || []).slice(0, 8).map(ch => ({
        title: ch.title,
        correct: ch.correct,
        total: ch.total,
        pct: ch.pct
      }))
    });
    if (existing.length > EXAM_SIM_HISTORY_MAX_ITEMS) {
      existing.length = EXAM_SIM_HISTORY_MAX_ITEMS;
    }
    localStorage.setItem(EXAM_SIM_HISTORY_STORAGE_KEY, JSON.stringify(existing));
  } catch (_) {
    // Non-fatal if storage quota is full
  }
}

function examSimGetQueueEngine() {
  return (appState && appState.queueEngine) || queueEngine || null;
}

function examSimStopTimer() {
  if (examSimTimerInterval) {
    clearInterval(examSimTimerInterval);
    examSimTimerInterval = null;
  }
}

function examSimShuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function examSimGetClinicalCaseSubQuestions(question, allQuestions) {
  if (!question || !question.clinical_case || !String(question.clinical_case).trim()) {
    return [];
  }
  const sourceList = Array.isArray(allQuestions) ? allQuestions : [];
  const idStr = String(question.id || '');
  const idParts = idStr.split('.');
  const casePrefix = idParts.length > 1 ? idParts[0] : null;
  const targetClinical = String(question.clinical_case).trim();

  return sourceList.filter(item => {
    if (!item || !item.clinical_case || !String(item.clinical_case).trim()) return false;
    if (question.chapterId && item.chapterId !== question.chapterId) return false;
    if (casePrefix) {
      const parts = String(item.id || '').split('.');
      if (parts[0] === casePrefix) return true;
    }
    return String(item.clinical_case).trim() === targetClinical;
  }).sort((a, b) => {
    const aParts = String(a.id || '').split('.');
    const bParts = String(b.id || '').split('.');
    const aIdx = parseInt(aParts[1] || a.id, 10) || 0;
    const bIdx = parseInt(bParts[1] || b.id, 10) || 0;
    return aIdx - bIdx;
  });
}

function buildExamSimQuestionSet(pool, allQuestions, requestedCount) {
  const safePool = Array.isArray(pool) ? pool : [];
  const safeAll = Array.isArray(allQuestions) && allQuestions.length > 0 ? allQuestions : safePool;
  const targetCount = Math.max(1, parseInt(requestedCount, 10) || 20);

  const seenUids = new Set();
  const seenCaseKeys = new Set();
  const units = [];

  for (const q of safePool) {
    if (!q || !q.uid || seenUids.has(q.uid)) continue;
    const hasCase = Boolean(q.clinical_case && String(q.clinical_case).trim().length > 0);
    if (!hasCase) {
      seenUids.add(q.uid);
      units.push({ isClinicalCase: false, items: [q] });
      continue;
    }

    const subQs = examSimGetClinicalCaseSubQuestions(q, safeAll);
    const items = subQs.length > 0 ? subQs : [q];
    const caseKey = items.map(s => s.uid || s.id).join('|');
    if (seenCaseKeys.has(caseKey)) continue;
    seenCaseKeys.add(caseKey);
    items.forEach(s => {
      if (s && s.uid) seenUids.add(s.uid);
    });
    units.push({ isClinicalCase: items.length > 1 || hasCase, items });
  }

  const shuffledUnits = examSimShuffle(units);
  const chosenUnits = [];
  const remainingUnits = [];
  let totalSelected = 0;

  for (const unit of shuffledUnits) {
    if (totalSelected === 0 || totalSelected + unit.items.length <= targetCount) {
      chosenUnits.push(unit);
      totalSelected += unit.items.length;
      if (totalSelected >= targetCount) break;
    } else {
      remainingUnits.push(unit);
    }
  }

  if (totalSelected < targetCount && remainingUnits.length > 0) {
    remainingUnits.sort((a, b) => a.items.length - b.items.length);
    const smallest = remainingUnits[0];
    const diffWithout = targetCount - totalSelected;
    const diffWith = (totalSelected + smallest.items.length) - targetCount;
    if (diffWith <= diffWithout) {
      chosenUnits.push(smallest);
    }
  }

  const questions = [];
  const caseMeta = {};
  let caseCounter = 0;

  for (const unit of chosenUnits) {
    if (unit.isClinicalCase && unit.items.length > 1) {
      caseCounter++;
      const startIndex = questions.length;
      const subTotal = unit.items.length;
      unit.items.forEach((item, subIdx) => {
        const globalIdx = questions.length;
        questions.push(item);
        caseMeta[globalIdx] = {
          caseNumber: caseCounter,
          subIndex: subIdx,
          subTotal,
          startIndex,
          endIndex: startIndex + subTotal - 1
        };
      });
    } else {
      unit.items.forEach(item => questions.push(item));
    }
  }

  return { questions, caseMeta };
}

function examSimResetState() {
  examSimStopTimer();
  examSimState.phase = 'setup';
  examSimState.questions = [];
  examSimState.caseMeta = {};
  examSimState.currentIndex = 0;
  examSimState.answers = {};
  examSimState.eliminated = {};
  examSimState.flagged = new Set();
  examSimState.startTimeMs = 0;
  examSimState.endTimeMs = 0;
  examSimState.elapsedSeconds = 0;
  examSimState.results = null;
  examSimState.showAllReview = false;
  examSimState.errorsPushed = false;
}

function examSimShowPhase(phase) {
  examSimState.phase = phase;
  const setupEl = document.getElementById('exam-sim-setup');
  const activeEl = document.getElementById('exam-sim-active');
  const resultsEl = document.getElementById('exam-sim-results');

  if (setupEl) setupEl.style.display = phase === 'setup' ? 'flex' : 'none';
  if (activeEl) activeEl.style.display = phase === 'active' ? 'flex' : 'none';
  if (resultsEl) resultsEl.style.display = phase === 'results' ? 'flex' : 'none';
}

function examSimIsAnswered(idx) {
  const q = examSimState.questions[idx];
  const ans = examSimState.answers[idx];
  if (!q || !ans) return false;
  if (q.is_croq) {
    return Boolean(ans.croqText && ans.croqText.trim().length > 0);
  }
  return Array.isArray(ans.selectedLetters) && ans.selectedLetters.length > 0;
}

function examSimFormatTimerClock(seconds) {
  const clamped = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function examSimUpdateTimerDisplay() {
  const timerEl = document.getElementById('exam-sim-timer');
  if (!timerEl || examSimState.phase !== 'active') return;

  const remainingSec = Math.max(0, Math.ceil((examSimState.endTimeMs - Date.now()) / 1000));
  timerEl.textContent = examSimFormatTimerClock(remainingSec);
  timerEl.classList.toggle('is-warning', remainingSec <= 300 && remainingSec > 120);
  timerEl.classList.toggle('is-danger', remainingSec <= 120);

  if (remainingSec <= 0) {
    examSimStopTimer();
    showAppToast('Temps écoulé ! Correction automatique de votre examen blanc.', 'warning');
    examSimFinalizeAndGrade();
  }
}

function examSimStep(delta) {
  if (examSimState.phase !== 'active') return false;
  const nextIdx = examSimState.currentIndex + delta;
  if (nextIdx >= 0 && nextIdx < examSimState.questions.length) {
    examSimState.currentIndex = nextIdx;
    examSimRenderCurrentQuestion();
    const areaEl = document.getElementById('exam-sim-question-area');
    if (areaEl) areaEl.scrollTop = 0;
    return true;
  }
  return false;
}

function examSimJumpTo(targetIdx) {
  if (examSimState.phase !== 'active') return false;
  if (!Number.isNaN(targetIdx) && targetIdx >= 0 && targetIdx < examSimState.questions.length) {
    examSimState.currentIndex = targetIdx;
    examSimRenderCurrentQuestion();
    const areaEl = document.getElementById('exam-sim-question-area');
    if (areaEl) areaEl.scrollTop = 0;
    return true;
  }
  return false;
}

function examSimRenderNavGrid() {
  const gridEl = document.getElementById('exam-sim-nav-grid');
  const progressEl = document.getElementById('exam-sim-progress');
  const total = examSimState.questions.length;

  let answeredCount = 0;
  for (let i = 0; i < total; i++) {
    if (examSimIsAnswered(i)) answeredCount++;
  }

  if (progressEl) {
    const curMeta = examSimState.caseMeta[examSimState.currentIndex];
    const caseLabel = curMeta ? ` (Cas ${curMeta.caseNumber} • Q${curMeta.subIndex + 1}/${curMeta.subTotal})` : '';
    progressEl.textContent = `Question ${examSimState.currentIndex + 1} / ${total}${caseLabel} • ${answeredCount}/${total} répondue${answeredCount > 1 ? 's' : ''}`;
  }

  if (!gridEl) return;

  let html = '';
  for (let i = 0; i < total; i++) {
    const meta = examSimState.caseMeta[i];
    if (meta && i === meta.startIndex) {
      html += `<div class="exam-sim-nav-case-group" title="Cas Clinique #${meta.caseNumber} (${meta.subTotal} sous-questions)">`;
      html += `<span class="exam-sim-nav-case-tag">Cas ${meta.caseNumber}</span>`;
    }

    const isCurrent = i === examSimState.currentIndex;
    const isAns = examSimIsAnswered(i);
    const isFlag = examSimState.flagged.has(i);
    const cls = [
      'exam-sim-nav-btn',
      meta ? 'is-clinical' : '',
      isCurrent ? 'is-current' : '',
      isAns ? 'is-answered' : '',
      isFlag ? 'is-flagged' : ''
    ].filter(Boolean).join(' ');

    const ariaParts = [`Question ${i + 1}`];
    if (meta) ariaParts.push(`Cas clinique ${meta.caseNumber}, sous-question ${meta.subIndex + 1} sur ${meta.subTotal}`);
    if (isAns) ariaParts.push('répondue');
    if (isFlag) ariaParts.push('marquée à revoir');

    html += `
      <button type="button" class="${cls}" data-exam-jump="${i}" aria-label="${escapeHtml(ariaParts.join(', '))}"${isCurrent ? ' aria-current="step"' : ''}>
        ${i + 1}
      </button>
    `;

    if (meta && i === meta.endIndex) {
      html += `</div>`;
    }
  }
  gridEl.innerHTML = html;
}

function examSimRenderCurrentQuestion() {
  const areaEl = document.getElementById('exam-sim-question-area');
  const prevBtn = document.getElementById('btn-exam-prev');
  const nextBtn = document.getElementById('btn-exam-next');
  const flagBtn = document.getElementById('btn-exam-flag');
  const modalEl = document.getElementById('modal-exam-sim');

  const idx = examSimState.currentIndex;
  const q = examSimState.questions[idx];
  const total = examSimState.questions.length;

  if (!areaEl || !q) return;

  if (prevBtn) prevBtn.disabled = idx <= 0;
  if (nextBtn) nextBtn.disabled = idx >= total - 1;

  const isFlagged = examSimState.flagged.has(idx);
  if (flagBtn) {
    flagBtn.classList.toggle('is-flagged', isFlagged);
    flagBtn.setAttribute('aria-pressed', isFlagged ? 'true' : 'false');
    const span = flagBtn.querySelector?.('span');
    if (span) span.textContent = isFlagged ? 'Marquée à revoir' : 'À revoir';
  }

  const ans = examSimState.answers[idx] || { selectedLetters: [], croqText: '' };
  const elimSet = examSimState.eliminated[idx] || new Set();
  const isCroq = !!q.is_croq;
  const safeUid = escapeHtml(q.uid || '');
  const meta = examSimState.caseMeta[idx] || null;

  let clinicalHtml = '';
  if (q.clinical_case && q.clinical_case.trim()) {
    const caseHeaderText = meta
      ? `Cas Clinique #${meta.caseNumber} — Sous-question ${meta.subIndex + 1} / ${meta.subTotal}`
      : 'Cas Clinique';
    let stepperHtml = '';
    if (meta && meta.subTotal > 1) {
      const steps = [];
      for (let k = meta.startIndex; k <= meta.endIndex; k++) {
        const subNum = k - meta.startIndex + 1;
        const isStepCurrent = k === idx;
        const isStepAns = examSimIsAnswered(k);
        const isStepFlag = examSimState.flagged.has(k);
        const stepCls = [
          'exam-sim-case-step-btn',
          isStepCurrent ? 'is-current' : '',
          isStepAns ? 'is-answered' : '',
          isStepFlag ? 'is-flagged' : ''
        ].filter(Boolean).join(' ');
        steps.push(
          `<button type="button" class="${stepCls}" data-exam-jump="${k}" aria-label="Sous-question ${subNum} sur ${meta.subTotal}"${isStepCurrent ? ' aria-current="step"' : ''}>Q${subNum}</button>`
        );
      }
      stepperHtml = `
        <div class="exam-sim-case-stepper" role="navigation" aria-label="Sous-questions du cas clinique">
          <div class="exam-sim-case-stepper-pills">${steps.join('')}</div>
          <span class="exam-sim-case-nav-hint">Flèches ← / → pour naviguer</span>
        </div>
      `;
    }
    clinicalHtml = `
      <div class="clinical-case-box exam-sim-clinical-box">
        <div class="clinical-case-title">
          <i data-lucide="stethoscope" style="width:13px;height:13px;"></i>
          <span>${escapeHtml(caseHeaderText)}</span>
        </div>
        <div>${formatMedicalContent(q.clinical_case.trim())}</div>
        ${stepperHtml}
      </div>
    `;
  }

  const safeMediaUrls = Array.isArray(q.media_urls)
    ? q.media_urls.map(u => sanitizeUrl(u)).filter(Boolean)
    : [];
  const mediaHtml = safeMediaUrls.length > 0
    ? `<div class="exam-sim-media-row">
         ${safeMediaUrls.map((u, mIdx) => `
           <button type="button" class="exam-sim-media-btn" data-exam-action="lightbox" data-media-url="${escapeHtml(u)}" title="Agrandir l'iconographie #${mIdx + 1}">
             <img src="${escapeHtml(u)}" class="exam-sim-media-img" alt="Iconographie médicale #${mIdx + 1}" loading="lazy">
           </button>
         `).join('')}
       </div>`
    : '';

  let inputHtml = '';
  if (isCroq) {
    inputHtml = `
      <div class="croq-container" style="display:flex;">
        <textarea class="croq-textarea exam-sim-croq-input" id="exam-sim-croq-textarea" placeholder="Rédigez votre réponse clinique (mots-clés, diagnostic, CAT, posologie)...">${escapeHtml(ans.croqText || '')}</textarea>
      </div>
    `;
  } else {
    const opts = Array.isArray(q.options) ? q.options : [];
    inputHtml = `
      <div class="options-list exam-sim-options-list">
        ${opts.map((opt, oIdx) => {
          const letter = opt.letter || String.fromCharCode(65 + oIdx);
          const safeLetter = escapeHtml(letter);
          const isSelected = ans.selectedLetters.includes(letter);
          const isElim = elimSet.has(letter);
          const rowCls = [
            'option-item exam-sim-option-item',
            isSelected ? 'selected' : '',
            isElim ? 'is-eliminated' : ''
          ].filter(Boolean).join(' ');
          return `
            <div class="${rowCls}" data-exam-action="toggle-opt" data-letter="${safeLetter}" role="checkbox" aria-checked="${isSelected ? 'true' : 'false'}" tabindex="0">
              <div class="option-letter">${safeLetter}</div>
              <div class="option-text">${parseMarkdownInline(opt.text || '')}</div>
              <button type="button" class="btn-option-eliminate" data-exam-action="eliminate-opt" data-letter="${safeLetter}" title="${isElim ? 'Restaurer cette proposition' : 'Rayer / éliminer cette proposition (clic droit)'}" aria-label="${isElim ? 'Restaurer proposition ' + safeLetter : 'Éliminer proposition ' + safeLetter}" aria-pressed="${isElim ? 'true' : 'false'}">
                <i data-lucide="${isElim ? 'rotate-ccw' : 'x'}" style="width:13px;height:13px;"></i>
              </button>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  const prevActive = document.activeElement;
  const focusAction = prevActive && prevActive.getAttribute ? prevActive.getAttribute('data-exam-action') : null;
  const focusLetter = prevActive && prevActive.getAttribute ? prevActive.getAttribute('data-letter') : null;

  areaEl.innerHTML = `
    <div class="exam-sim-question-card" data-question-uid="${safeUid}">
      <div class="exam-sim-q-meta">
        <span class="tag-pill tag-${escapeHtml((q.type || (isCroq ? 'croq' : 'qcm')).toLowerCase())}">${escapeHtml(q.type || (isCroq ? 'CROQ' : 'QCM'))}</span>
        <span class="exam-sim-q-index">Question ${idx + 1} sur ${total}</span>
        ${meta ? `<span class="exam-sim-case-badge">Cas Clinique #${meta.caseNumber} • ${meta.subIndex + 1}/${meta.subTotal}</span>` : ''}
        ${!isCroq ? '<span class="exam-sim-hint">Clic droit ou ✕ pour rayer un distracteur</span>' : ''}
      </div>
      ${clinicalHtml}
      <div class="question-text exam-sim-statement">${formatMedicalContent(q.question || q.statement || '')}</div>
      ${mediaHtml}
      ${inputHtml}
    </div>
  `;

  if (isCroq) {
    const textarea = document.getElementById('exam-sim-croq-textarea');
    if (textarea) {
      textarea.addEventListener('input', () => {
        if (!examSimState.answers[idx]) {
          examSimState.answers[idx] = { selectedLetters: [], croqText: '' };
        }
        examSimState.answers[idx].croqText = textarea.value;
        examSimRenderNavGrid();
      });
    }
  }

  examSimRenderNavGrid();
  refreshLucide(modalEl || areaEl);

  if (focusAction && focusLetter && typeof areaEl.querySelector === 'function') {
    const restored = areaEl.querySelector(`[data-exam-action="${focusAction}"][data-letter="${focusLetter}"]`);
    if (restored && typeof restored.focus === 'function') {
      restored.focus({ preventScroll: true });
    }
  }
}

function examSimToggleOption(letter) {
  if (examSimState.phase !== 'active' || !letter) return;
  const idx = examSimState.currentIndex;
  if (!examSimState.answers[idx]) {
    examSimState.answers[idx] = { selectedLetters: [], croqText: '' };
  }
  const list = examSimState.answers[idx].selectedLetters;
  const pos = list.indexOf(letter);
  if (pos === -1) {
    list.push(letter);
    list.sort();
    // Selecting an option un-strikes it automatically
    if (examSimState.eliminated[idx]) {
      examSimState.eliminated[idx].delete(letter);
    }
  } else {
    list.splice(pos, 1);
  }
  examSimRenderCurrentQuestion();
}

function examSimToggleEliminate(letter) {
  if (examSimState.phase !== 'active' || !letter) return;
  const idx = examSimState.currentIndex;
  if (!examSimState.eliminated[idx]) {
    examSimState.eliminated[idx] = new Set();
  }
  const elimSet = examSimState.eliminated[idx];
  if (elimSet.has(letter)) {
    elimSet.delete(letter);
  } else {
    elimSet.add(letter);
    // Striking an option deselects it if selected
    if (examSimState.answers[idx]) {
      const pos = examSimState.answers[idx].selectedLetters.indexOf(letter);
      if (pos !== -1) examSimState.answers[idx].selectedLetters.splice(pos, 1);
    }
  }
  examSimRenderCurrentQuestion();
}

function examSimGradeQuestion(q, ans) {
  const safeAns = ans || { selectedLetters: [], croqText: '' };
  if (q.is_croq) {
    const userText = (safeAns.croqText || '').trim();
    let evalRes;
    if (geminiService && typeof geminiService.localEvaluateCroq === 'function') {
      evalRes = geminiService.localEvaluateCroq(q.croq_answer || '', userText);
    } else {
      const norm = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
      const matched = userText.length > 0 && norm(q.croq_answer).includes(norm(userText));
      evalRes = { score: matched ? 100 : 0, isValid: matched, feedback: '' };
    }
    return {
      isCorrect: Boolean(evalRes.isValid && evalRes.score >= 75),
      score: evalRes.score,
      feedback: evalRes.feedback || '',
      userDisplay: userText || 'Aucune réponse',
      expectedDisplay: q.croq_answer || 'Réponse officielle'
    };
  }

  const correctLetters = (q.options || [])
    .filter(o => o.is_correct)
    .map(o => o.letter)
    .sort();
  const userLetters = Array.isArray(safeAns.selectedLetters)
    ? [...safeAns.selectedLetters].sort()
    : [];
  const isCorrect = userLetters.length > 0 &&
    correctLetters.length === userLetters.length &&
    correctLetters.every((l, i) => l === userLetters[i]);

  return {
    isCorrect,
    score: isCorrect ? 100 : 0,
    feedback: '',
    userDisplay: userLetters.length > 0 ? userLetters.join(', ') : 'Aucune réponse',
    expectedDisplay: correctLetters.join(', '),
    userLetters,
    correctLetters
  };
}

function examSimRenderResultsView() {
  const res = examSimState.results;
  const scoreEl = document.getElementById('exam-sim-score-20');
  const breakdownEl = document.getElementById('exam-sim-breakdown');
  const pushBtn = document.getElementById('btn-exam-push-errors');
  const modalEl = document.getElementById('modal-exam-sim');

  if (!res || !breakdownEl) return;

  const scoreClass = res.scoreOutOf20 >= 14
    ? 'score-excellent'
    : (res.scoreOutOf20 >= 10 ? 'score-pass' : 'score-weak');
  const mentionLabel = res.scoreOutOf20 >= 16
    ? 'Excellent — Niveau Top 100'
    : (res.scoreOutOf20 >= 14
      ? 'Très Bien — Très solide'
      : (res.scoreOutOf20 >= 10 ? 'Passable — À consolider' : 'Insuffisant — Révision prioritaire'));

  if (scoreEl) {
    scoreEl.innerHTML = `
      <div class="exam-sim-score-hero ${scoreClass}">
        <div class="exam-sim-score-big">${res.scoreOutOf20.toFixed(1).replace('.0', '')} <small>/ 20</small></div>
        <div class="exam-sim-score-meta">
          <div class="exam-sim-score-mention">${escapeHtml(mentionLabel)}</div>
          <div class="exam-sim-score-stats">
            <span><strong>${res.correctCount}/${res.total}</strong> justes (${res.accuracyPct}%)</span>
            <span>•</span>
            <span><strong>${res.wrongItems.length}</strong> erreur${res.wrongItems.length > 1 ? 's' : ''}</span>
            <span>•</span>
            <span>⏱️ ${escapeHtml(formatDuration(res.elapsedSeconds))} (${res.avgSecPerQ}s/QCM)</span>
          </div>
        </div>
      </div>
    `;
  }

  if (pushBtn) {
    if (res.wrongItems.length === 0) {
      pushBtn.style.display = 'none';
    } else {
      pushBtn.style.display = 'inline-flex';
      pushBtn.disabled = examSimState.errorsPushed;
      const span = pushBtn.querySelector?.('span');
      const label = examSimState.errorsPushed
        ? `${res.wrongItems.length} erreur${res.wrongItems.length > 1 ? 's' : ''} ajoutée${res.wrongItems.length > 1 ? 's' : ''} au Carnet & SRS`
        : `Ajouter les ${res.wrongItems.length} erreur${res.wrongItems.length > 1 ? 's' : ''} au Carnet & à la file SRS`;
      if (span) span.textContent = label;
      else pushBtn.textContent = label;
    }
  }

  // 1) Per-chapter score breakdown (weakest first)
  const chapterRowsHtml = res.chapterBreakdown.map(ch => {
    const color = ch.pct >= 75 ? 'var(--emerald)' : (ch.pct >= 50 ? 'var(--amber)' : 'var(--rose)');
    return `
      <div class="exam-sim-chapter-row">
        <div class="exam-sim-chapter-row-top">
          <span class="exam-sim-chapter-name">${escapeHtml(ch.title)}</span>
          <span class="exam-sim-chapter-score" style="color:${color};">${ch.correct}/${ch.total} (${ch.pct}%)</span>
        </div>
        <div class="exam-sim-chapter-track">
          <div class="exam-sim-chapter-fill" style="width:${ch.pct}%;background:${color};"></div>
        </div>
      </div>
    `;
  }).join('');

  // 2) Missed / All questions review
  const reviewItems = examSimState.showAllReview ? res.items : res.wrongItems;
  let reviewHtml = '';

  if (res.wrongItems.length === 0 && !examSimState.showAllReview) {
    reviewHtml = `
      <div class="exam-sim-perfect-box">
        <i data-lucide="trophy" style="width:28px;height:28px;color:var(--emerald);"></i>
        <div>
          <div style="font-weight:800;color:var(--emerald);">Sans-faute intégral !</div>
          <div style="font-size:0.84rem;color:var(--text-muted);">Toutes les questions de cet examen blanc ont été réussies.</div>
        </div>
      </div>
    `;
  } else {
    reviewHtml = reviewItems.map(item => {
      const q = item.question;
      const statusCls = item.isCorrect ? 'is-correct' : 'is-wrong';
      const statusLabel = item.isCorrect ? 'Juste' : 'Faux';
      const expectedBlock = q.is_croq
        ? formatCroqAnswer(item.expectedDisplay)
        : `<strong>${escapeHtml(item.expectedDisplay)}</strong>`;
      const expBlock = (q.explanation && q.explanation.trim())
        ? `<div class="exam-sim-review-exp">${formatMedicalContent(q.explanation.trim())}</div>`
        : '';

      const meta = examSimState.caseMeta[item.index];
      const caseSuffix = meta ? ` • Cas #${meta.caseNumber} (${meta.subIndex + 1}/${meta.subTotal})` : '';

      return `
        <div class="exam-sim-review-card ${statusCls}" data-question-uid="${escapeHtml(q.uid || '')}">
          <div class="exam-sim-review-head">
            <span class="exam-sim-review-qnum">Q${item.index + 1}${escapeHtml(caseSuffix)} • ${escapeHtml(q.chapterTitle || 'Général')}</span>
            <span class="exam-sim-review-status ${statusCls}">${statusLabel}</span>
          </div>
          <div class="exam-sim-review-statement">${parseMarkdownInline(q.question || q.statement || '')}</div>
          <div class="exam-sim-review-compare">
            <div><span class="exam-sim-compare-label">Votre réponse :</span> <span class="${item.isCorrect ? 'text-emerald' : 'text-rose'}">${escapeHtml(item.userDisplay)}</span></div>
            <div><span class="exam-sim-compare-label">Attendue :</span> <span class="text-emerald">${expectedBlock}</span></div>
          </div>
          ${expBlock}
        </div>
      `;
    }).join('');
  }

  breakdownEl.innerHTML = `
    <div class="exam-sim-section">
      <div class="exam-sim-section-title">
        <i data-lucide="bar-chart-2" style="width:15px;height:15px;color:var(--cyan);"></i>
        <span>Bilan par cours (du plus faible au plus fort)</span>
      </div>
      <div class="exam-sim-chapter-list">${chapterRowsHtml}</div>
    </div>
    <div class="exam-sim-section">
      <div class="exam-sim-section-header">
        <div class="exam-sim-section-title">
          <i data-lucide="clipboard-check" style="width:15px;height:15px;color:var(--amber);"></i>
          <span>${examSimState.showAllReview ? `Correction complète (${res.total})` : `Correction des erreurs (${res.wrongItems.length})`}</span>
        </div>
        <button type="button" class="btn-secondary exam-sim-toggle-review" data-exam-action="toggle-review-filter">
          <span>${examSimState.showAllReview ? 'Afficher uniquement les erreurs' : `Tout afficher (${res.total})`}</span>
        </button>
      </div>
      <div class="exam-sim-review-list">${reviewHtml}</div>
    </div>
  `;

  refreshLucide(modalEl || breakdownEl);
}

function examSimFinalizeAndGrade() {
  examSimStopTimer();
  const now = Date.now();
  const elapsedSeconds = Math.max(1, Math.round((now - examSimState.startTimeMs) / 1000));
  examSimState.elapsedSeconds = elapsedSeconds;

  const items = [];
  const wrongItems = [];
  const chapterMap = new Map();

  examSimState.questions.forEach((q, idx) => {
    const graded = examSimGradeQuestion(q, examSimState.answers[idx]);
    const item = {
      index: idx,
      question: q,
      ...graded
    };
    items.push(item);
    if (!graded.isCorrect) wrongItems.push(item);

    const chKey = q.chapterId || q.chapterTitle || 'general';
    const chTitle = q.chapterTitle || 'Général';
    if (!chapterMap.has(chKey)) {
      chapterMap.set(chKey, { id: chKey, title: chTitle, total: 0, correct: 0 });
    }
    const chEntry = chapterMap.get(chKey);
    chEntry.total += 1;
    if (graded.isCorrect) chEntry.correct += 1;
  });

  const total = items.length;
  const correctCount = total - wrongItems.length;
  const accuracyPct = total > 0 ? Math.round((correctCount / total) * 100) : 0;
  const scoreOutOf20 = total > 0 ? Math.round((correctCount / total) * 200) / 10 : 0;
  const avgSecPerQ = total > 0 ? Math.round((elapsedSeconds / total) * 10) / 10 : 0;

  const chapterBreakdown = Array.from(chapterMap.values())
    .map(ch => ({
      ...ch,
      pct: ch.total > 0 ? Math.round((ch.correct / ch.total) * 100) : 0
    }))
    .sort((a, b) => a.pct - b.pct || b.total - a.total);

  examSimState.results = {
    total,
    correctCount,
    accuracyPct,
    scoreOutOf20,
    elapsedSeconds,
    avgSecPerQ,
    items,
    wrongItems,
    chapterBreakdown
  };
  examSimState.showAllReview = false;
  examSimState.errorsPushed = false;

  saveExamSimHistoryEntry(examSimState.results);

  examSimShowPhase('results');
  examSimRenderResultsView();

  if (scoreOutOf20 >= 16 || (total > 0 && wrongItems.length === 0)) {
    triggerMasteryConfetti();
  }
}

function examSimPushErrorsToSrsAndNotebook() {
  const res = examSimState.results;
  if (!res || res.wrongItems.length === 0 || examSimState.errorsPushed) return;

  const qe = examSimGetQueueEngine();
  if (!qe) {
    showAppToast('Moteur SRS indisponible.', 'error');
    return;
  }

  let pushedCount = 0;
  const now = Date.now();

  res.wrongItems.forEach((item, idx) => {
    const q = item.question;
    if (!q || !q.uid) return;

    const st = typeof qe.getQuestionStats === 'function'
      ? qe.getQuestionStats(q.uid)
      : (qe.stats[q.uid] || (qe.stats[q.uid] = { target: 3, current: 0, mistakes: 0, done: false }));

    st.mistakes = (st.mistakes || 0) + 1;
    st.done = false;
    if ((st.target || 3) >= 10) {
      st.target = 10;
      if ((st.current || 0) > 0) st.current -= 1;
    } else {
      st.target = Math.min(10, 3 + st.mistakes);
    }
    if (qe.dismissedNoteUids && qe.dismissedNoteUids[q.uid]) {
      delete qe.dismissedNoteUids[q.uid];
    }
    if (qe.snoozedQuestions && qe.snoozedQuestions[q.uid]) {
      delete qe.snoozedQuestions[q.uid];
    }
    qe.totalMistakesCount = (qe.totalMistakesCount || 0) + 1;

    // Ensure failed question is placed near the front of active queue without duplicating
    if (Array.isArray(qe.queue)) {
      const existingIdx = qe.queue.indexOf(q.uid);
      if (existingIdx !== -1) {
        qe.queue.splice(existingIdx, 1);
        if (existingIdx < qe.cursor && qe.cursor > 0) {
          qe.cursor--;
        }
      }
      const insertAt = Math.min(qe.queue.length, (qe.cursor || 0) + idx);
      qe.queue.splice(insertAt, 0, q.uid);
    }

    if (typeof qe.saveReasoningNote === 'function') {
      const expText = (q.explanation && q.explanation.trim())
        ? q.explanation.trim()
        : `Réponse attendue : ${item.expectedDisplay}`;
      qe.saveReasoningNote({
        id: `note_exam_${now}_${idx}_${q.uid}`,
        questionUid: q.uid,
        questionText: q.question || q.statement || '',
        clinicalCase: q.clinical_case || null,
        chapterTitle: q.chapterTitle || 'Général',
        options: q.options || [],
        userAnswer: item.userDisplay,
        userAnswerLetters: item.userLetters || [],
        correctAnswer: item.expectedDisplay,
        officialExplanation: q.explanation || '',
        isCroq: !!q.is_croq,
        score: q.is_croq ? item.score : null,
        reasoningNote: `### 1. 🎯 PIÈGE CLINIQUE & ANALYSE DE L'ERREUR :\n* **Contexte :** Erreur commise lors de l'Examen Blanc Chronométré (${res.scoreOutOf20}/20).\n* **Votre réponse :** ${item.userDisplay}\n* **Réponse officielle :** ${item.expectedDisplay}\n\n### 2. 📋 JUSTIFICATION OFFICIELLE :\n${expText}`,
        modelUsed: 'Examen Blanc (Correction Officielle)',
        timestamp: now - idx
      });
    }
    pushedCount++;
  });

  qe.saveState?.();
  appState.firebaseSyncService?.triggerAutoPush?.();
  examSimState.errorsPushed = true;

  if (typeof examSimCallbacks.renderDashboard === 'function') examSimCallbacks.renderDashboard();
  if (typeof examSimCallbacks.renderNotebook === 'function') examSimCallbacks.renderNotebook();
  if (typeof examSimCallbacks.renderStats === 'function') examSimCallbacks.renderStats();

  examSimRenderResultsView();
  showAppToast(`${pushedCount} erreur${pushedCount > 1 ? 's' : ''} ajoutée${pushedCount > 1 ? 's' : ''} au Carnet et priorisée${pushedCount > 1 ? 's' : ''} dans le SRS !`, 'success');
}

function examSimStartFromSetup() {
  const countEl = document.getElementById('exam-sim-count');
  const durationEl = document.getElementById('exam-sim-duration');
  const scopeEl = document.getElementById('exam-sim-scope');

  const requestedCount = Math.max(1, parseInt(countEl?.value, 10) || 20);
  const durationMin = Math.max(1, parseInt(durationEl?.value, 10) || 20);
  const scope = scopeEl?.value || 'all';

  const qe = examSimGetQueueEngine();
  const allQuestions = Array.isArray(appState.allQuestions) ? appState.allQuestions : [];
  let pool = allQuestions;

  if (scope === 'selected' && qe && Array.isArray(qe.selectedChapterIds) && qe.selectedChapterIds.length > 0) {
    const chapSet = new Set(qe.selectedChapterIds);
    pool = allQuestions.filter(q => q && chapSet.has(q.chapterId));
  } else if (scope === 'mistakes' && qe && qe.stats) {
    pool = allQuestions.filter(q => q && qe.stats[q.uid] && (qe.stats[q.uid].mistakes || 0) > 0);
  }

  if (pool.length === 0) {
    const msg = scope === 'mistakes'
      ? 'Aucune question avec erreur enregistrée dans ce module pour le moment.'
      : 'Aucune question disponible dans ce périmètre.';
    showAppToast(msg, 'warning');
    return;
  }

  const { questions: sampled, caseMeta } = buildExamSimQuestionSet(pool, allQuestions, requestedCount);
  if (sampled.length < requestedCount) {
    showAppToast(`Périmètre ajusté : ${sampled.length} question${sampled.length > 1 ? 's' : ''} disponible${sampled.length > 1 ? 's' : ''}.`, 'info');
  } else if (sampled.length > requestedCount) {
    showAppToast(`Cas clinique intégré en entier : ${sampled.length} questions au total.`, 'info');
  }

  examSimResetState();
  examSimState.questions = sampled;
  examSimState.caseMeta = caseMeta;
  examSimState.durationMinutes = durationMin;
  examSimState.startTimeMs = Date.now();
  examSimState.endTimeMs = examSimState.startTimeMs + (durationMin * 60 * 1000);

  examSimShowPhase('active');
  examSimUpdateTimerDisplay();
  examSimRenderCurrentQuestion();

  examSimTimerInterval = setInterval(examSimUpdateTimerDisplay, 1000);
}

async function examSimRequestFinish() {
  if (examSimState.phase !== 'active') return;
  const total = examSimState.questions.length;
  let unanswered = 0;
  for (let i = 0; i < total; i++) {
    if (!examSimIsAnswered(i)) unanswered++;
  }

  if (unanswered > 0) {
    const ok = await showAppConfirm({
      title: 'Terminer l’examen blanc ?',
      message: `Il reste ${unanswered} question${unanswered > 1 ? 's' : ''} sans réponse sur ${total}. Les questions vides seront comptées fausses.\n\nSouhaitez-vous rendre votre copie maintenant ?`,
      confirmLabel: 'Rendre la copie',
      cancelLabel: 'Continuer',
      isDanger: false
    });
    if (!ok) return;
  }

  examSimFinalizeAndGrade();
}

async function examSimRequestClose() {
  if (examSimState.phase === 'active') {
    const ok = await showAppConfirm({
      title: 'Quitter l’examen blanc ?',
      message: 'Un examen chronométré est en cours. Si vous quittez maintenant, vos réponses de cette simulation seront perdues.',
      confirmLabel: 'Quitter l’examen',
      cancelLabel: 'Reprendre',
      isDanger: true
    });
    if (!ok) return;
  }
  closeExamSimModal();
}

function isExamSimActive() {
  return examSimState.phase === 'active';
}

function openExamSimModal() {
  if (!examSimInitialized) {
    initExamSimView(examSimCallbacks);
  }
  const modalEl = document.getElementById('modal-exam-sim');
  if (!modalEl) return;

  if (examSimState.phase !== 'active') {
    examSimResetState();
    examSimShowPhase('setup');
  }

  openModal(modalEl, {
    initialFocusSelector: examSimState.phase === 'setup' ? '#btn-start-exam-sim' : '#btn-exam-next',
    onClose: () => {
      examSimRequestClose();
    }
  });
  refreshLucide(modalEl);
}

function closeExamSimModal() {
  examSimResetState();
  examSimShowPhase('setup');
  const modalEl = document.getElementById('modal-exam-sim');
  if (modalEl) {
    closeModal(modalEl);
  }
}

function initExamSimView(callbacks = {}) {
  examSimCallbacks = { ...examSimCallbacks, ...(callbacks || {}) };
  if (examSimInitialized || typeof document === 'undefined') return;
  examSimInitialized = true;

  const modalEl = document.getElementById('modal-exam-sim');
  const startBtn = document.getElementById('btn-start-exam-sim');
  const prevBtn = document.getElementById('btn-exam-prev');
  const nextBtn = document.getElementById('btn-exam-next');
  const flagBtn = document.getElementById('btn-exam-flag');
  const finishBtn = document.getElementById('btn-exam-finish');
  const pushErrorsBtn = document.getElementById('btn-exam-push-errors');
  const closeResultsBtn = document.getElementById('btn-exam-close-results');
  const closeBtn = document.getElementById('btn-close-exam-sim');
  const navGridEl = document.getElementById('exam-sim-nav-grid');
  const questionAreaEl = document.getElementById('exam-sim-question-area');
  const breakdownEl = document.getElementById('exam-sim-breakdown');

  if (startBtn) startBtn.addEventListener('click', examSimStartFromSetup);
  if (closeBtn) closeBtn.addEventListener('click', () => examSimRequestClose());
  if (closeResultsBtn) closeResultsBtn.addEventListener('click', () => closeExamSimModal());
  if (finishBtn) finishBtn.addEventListener('click', () => examSimRequestFinish());
  if (pushErrorsBtn) pushErrorsBtn.addEventListener('click', () => examSimPushErrorsToSrsAndNotebook());

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      examSimStep(-1);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      examSimStep(1);
    });
  }

  if (flagBtn) {
    flagBtn.addEventListener('click', () => {
      if (examSimState.phase !== 'active') return;
      const idx = examSimState.currentIndex;
      if (examSimState.flagged.has(idx)) {
        examSimState.flagged.delete(idx);
      } else {
        examSimState.flagged.add(idx);
      }
      examSimRenderCurrentQuestion();
    });
  }

  if (navGridEl) {
    navGridEl.addEventListener('click', (e) => {
      const btn = e.target && typeof e.target.closest === 'function'
        ? e.target.closest('[data-exam-jump]')
        : null;
      if (!btn || examSimState.phase !== 'active') return;
      const targetIdx = parseInt(btn.getAttribute('data-exam-jump'), 10);
      examSimJumpTo(targetIdx);
    });
  }

  if (questionAreaEl) {
    questionAreaEl.addEventListener('click', (e) => {
      if (hasActiveTextSelection()) return;
      const jumpBtn = e.target && typeof e.target.closest === 'function'
        ? e.target.closest('[data-exam-jump]')
        : null;
      if (jumpBtn) {
        const targetIdx = parseInt(jumpBtn.getAttribute('data-exam-jump'), 10);
        examSimJumpTo(targetIdx);
        return;
      }

      const elimBtn = e.target && typeof e.target.closest === 'function'
        ? e.target.closest('[data-exam-action="eliminate-opt"]')
        : null;
      if (elimBtn) {
        e.stopPropagation();
        examSimToggleEliminate(elimBtn.getAttribute('data-letter'));
        return;
      }

      const mediaBtn = e.target && typeof e.target.closest === 'function'
        ? e.target.closest('[data-exam-action="lightbox"]')
        : null;
      if (mediaBtn) {
        const url = mediaBtn.getAttribute('data-media-url');
        if (url && typeof window !== 'undefined' && typeof window.openMediaLightbox === 'function') {
          window.openMediaLightbox(url, e);
        }
        return;
      }

      const optEl = e.target && typeof e.target.closest === 'function'
        ? e.target.closest('[data-exam-action="toggle-opt"]')
        : null;
      if (optEl) {
        examSimToggleOption(optEl.getAttribute('data-letter'));
      }
    });

    questionAreaEl.addEventListener('contextmenu', (e) => {
      if (hasActiveTextSelection()) return;
      const optEl = e.target && typeof e.target.closest === 'function'
        ? e.target.closest('[data-exam-action="toggle-opt"]')
        : null;
      if (optEl) {
        e.preventDefault();
        examSimToggleEliminate(optEl.getAttribute('data-letter'));
      }
    });

    questionAreaEl.addEventListener('keydown', (e) => {
      if (e.key !== ' ' && e.key !== 'Enter') return;
      const optEl = e.target && typeof e.target.closest === 'function'
        ? e.target.closest('[data-exam-action="toggle-opt"]')
        : null;
      if (optEl && e.target === optEl) {
        e.preventDefault();
        examSimToggleOption(optEl.getAttribute('data-letter'));
      }
    });
  }

  if (breakdownEl) {
    breakdownEl.addEventListener('click', (e) => {
      const toggleBtn = e.target && typeof e.target.closest === 'function'
        ? e.target.closest('[data-exam-action="toggle-review-filter"]')
        : null;
      if (toggleBtn) {
        examSimState.showAllReview = !examSimState.showAllReview;
        examSimRenderResultsView();
      }
    });
  }

  if (modalEl) {
    modalEl.addEventListener('click', (e) => {
      if (e.target === modalEl) {
        examSimRequestClose();
      }
    });
  }

  document.addEventListener('keydown', examSimHandleKeydown);
}

function examSimHandleKeydown(e) {
  if (examSimState.phase !== 'active') return;
  if (e.ctrlKey || e.metaKey || e.altKey) return;

  const modalEl = document.getElementById('modal-exam-sim');
  if (!modalEl || modalEl.style.display !== 'flex') return;

  const confirmModal = document.getElementById('modal-app-confirm');
  if (confirmModal && confirmModal.style.display === 'flex') return;

  const lightboxModal = document.getElementById('media-lightbox-modal');
  if (lightboxModal && lightboxModal.style.display === 'flex') return;

  const activeEl = document.activeElement;
  const activeTag = activeEl && activeEl.tagName ? activeEl.tagName.toLowerCase() : '';
  if (activeTag === 'input' || activeTag === 'textarea' || activeTag === 'select' || (activeEl && activeEl.isContentEditable)) {
    return;
  }

  if (e.key === 'ArrowLeft') {
    e.preventDefault();
    examSimStep(-1);
  } else if (e.key === 'ArrowRight') {
    e.preventDefault();
    examSimStep(1);
  }
}


// --- src/app.js ---
// ============================================================================
// PédiaDrill - Application Controller & Orchestration
// ============================================================================

let _appGlobalListenersBound = false;
let _appVisibilityListenerBound = false;
let _appSwRegistered = false;
let _appSwUpdateToastShown = false;

// Instantiate cloud sync service & register globally on appState
const firebaseSyncService = new FirebaseSyncService(
  queueEngine,
  (status, detail, user, lastSyncText) => {
    updateGoogleAccountUI(status, detail, user, lastSyncText);
  },
  (_mergedState) => {
    applyReadingPrefs();
    syncThemeToggleButton();
    updateDashboardUI();
    if (appState.currentView === 'notebook') renderNotebookUI();
    if (appState.currentView === 'stats') renderStatsUI();
    updateArenaDailyBadge();
    updateModalLocalSummary();
    renderLessonTrackerUI();
    updateLessonTimerTick();

    const views = getDomViews();
    if (views[appState.currentView]) {
      refreshLucide(views[appState.currentView]);
    }
    const headerEl = typeof document !== 'undefined' ? document.querySelector?.('.app-header') : null;
    if (headerEl) refreshLucide(headerEl);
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
// MODAL HELPERS (SYNC & SHORTCUTS)
// ============================================================================
function openSyncModal() {
  updateModalLocalSummary();
  const currentUser = firebaseSyncService.user;
  updateGoogleAccountUI(
    firebaseSyncService.status,
    '',
    currentUser,
    currentUser ? firebaseSyncService.getLastSyncedText() : 'Non connecté'
  );
  const modals = getDomModals();
  if (modals.sync) {
    openModal(modals.sync);
    refreshLucide(modals.sync);
  }
}

function openShortcutsModal() {
  const modals = getDomModals();
  if (modals.shortcuts) {
    openModal(modals.shortcuts);
    refreshLucide(modals.shortcuts);
  }
}

function appToggleZenMode() {
  const prefs = getReadingPrefs();
  const nextZen = !prefs.zenMode;
  setReadingPrefs({ zenMode: nextZen });
  if (typeof arenaSyncZenButtonUI === 'function') {
    arenaSyncZenButtonUI();
  }
  showAppToast(
    nextZen ? '🧘 Mode Focus Zen activé (Z pour quitter)' : 'Mode Focus Zen désactivé',
    { type: 'info', durationMs: 2000 }
  );
}

function appCheckAiChatboxOpen() {
  const chatbox = typeof document !== 'undefined' ? document.getElementById('arena-ai-chatbox') : null;
  if (!chatbox || !chatbox.style) return false;
  const disp = chatbox.style.display;
  if (!disp || disp === 'none') return false;
  if (typeof isAiChatboxOpen === 'function') {
    return Boolean(isAiChatboxOpen());
  }
  return disp === 'flex' || disp === 'block';
}

function appCloseAiChatbox() {
  if (typeof closeAiChatbox === 'function') {
    closeAiChatbox();
  } else if (typeof window !== 'undefined' && typeof window.toggleArenaChat === 'function') {
    window.toggleArenaChat(false);
  } else {
    const chatbox = typeof document !== 'undefined' ? document.getElementById('arena-ai-chatbox') : null;
    if (chatbox) chatbox.style.display = 'none';
  }
}

function appToggleAiChatbox() {
  if (typeof toggleAiChatbox === 'function') {
    toggleAiChatbox();
  } else if (typeof window !== 'undefined' && typeof window.toggleArenaChat === 'function') {
    window.toggleArenaChat();
  }
}

// ============================================================================
// VIEW NAVIGATION
// ============================================================================
function switchView(viewName, options = {}) {
  const force = Boolean(options && options.force);

  // Guard leaving an active clinical run so unsubmitted progress isn't silently lost
  if (!force && viewName !== 'arena' && appState.currentView === 'arena' && appState.isClinicalRunActive) {
    showConfirmModal({
      title: 'Quitter le cas clinique en cours ?',
      message: 'Un cas clinique est actuellement ouvert. Vos réponses non validées sur ce cas seront réinitialisées si vous quittez l\'Arène.',
      confirmLabel: 'Quitter le cas',
      cancelLabel: 'Continuer le cas',
      isDanger: true
    }).then((confirmed) => {
      if (confirmed) {
        resetArenaSessionState();
        switchView(viewName, { force: true });
      }
    });
    return;
  }

  closeSelectionTranslatePopover();

  // Always exit Zen focus mode when leaving Arena so navigation header is restored
  if (viewName !== 'arena' && getReadingPrefs().zenMode) {
    setReadingPrefs({ zenMode: false });
    if (typeof arenaSyncZenButtonUI === 'function') {
      arenaSyncZenButtonUI();
    }
  }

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
  if (views[viewName]) {
    refreshLucide(views[viewName]);
  }
}

// ============================================================================
// FULL MULTI-MODULE v3 LOCAL BACKUP & RESTORE
// ============================================================================
function appExportFullBackupFile() {
  try {
    const backupObj = typeof queueEngine.exportFullBackup === 'function'
      ? queueEngine.exportFullBackup()
      : JSON.parse(queueEngine.exportState());
    const jsonString = JSON.stringify(backupObj, null, 2);

    const now = new Date();
    const dateStamp = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    const filename = `pediadrill_backup_${dateStamp}.json`;

    let href = '';
    let objectUrl = null;
    if (typeof Blob !== 'undefined' && typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function') {
      const blob = new Blob([jsonString], { type: 'application/json;charset=utf-8' });
      objectUrl = URL.createObjectURL(blob);
      href = objectUrl;
    } else {
      href = 'data:application/json;charset=utf-8,' + encodeURIComponent(jsonString);
    }

    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', href);
    downloadAnchor.setAttribute('download', filename);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();

    if (objectUrl && typeof URL.revokeObjectURL === 'function') {
      setTimeout(() => {
        try { URL.revokeObjectURL(objectUrl); } catch {}
      }, 1500);
    }

    showAppToast(`💾 Sauvegarde complète exportée (${filename}).`, { type: 'success' });
  } catch (err) {
    console.error('Export backup failed:', err);
    showAppToast('❌ Échec de l\'export de la sauvegarde.', { type: 'error' });
  }
}

function appBuildBackupPreviewMessage(parsed) {
  let dateLabel = '';
  if (parsed.exportedAt) {
    const dt = new Date(parsed.exportedAt);
    if (!Number.isNaN(dt.getTime())) {
      dateLabel = ` du ${dt.toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' })}`;
    }
  }

  if (parsed.version === 3 && parsed.modules && typeof parsed.modules === 'object') {
    const modEntries = Object.entries(parsed.modules);
    let totalTracked = 0;
    let totalNotes = 0;
    let totalSessions = 0;
    const modNames = [];
    for (const [modId, bundle] of modEntries) {
      if (!bundle || typeof bundle !== 'object') continue;
      const statsCount = bundle.drillState && bundle.drillState.stats ? Object.keys(bundle.drillState.stats).length : 0;
      const notesCount = Array.isArray(bundle.reasoningNotes) ? bundle.reasoningNotes.length : 0;
      const sessCount = Array.isArray(bundle.lessonSessions) ? bundle.lessonSessions.length : 0;
      if (statsCount > 0 || notesCount > 0 || sessCount > 0) {
        modNames.push(modId);
        totalTracked += statsCount;
        totalNotes += notesCount;
        totalSessions += sessCount;
      }
    }
    return `Sauvegarde complète v3${dateLabel} détectée (${modNames.length || modEntries.length} module(s), ${totalTracked} QCM suivis, ${totalNotes} fiche(s) IA, ${totalSessions} session(s) de cours). Vos données actuelles seront fusionnées sans perte.`;
  }

  const statsCount = parsed.stats && typeof parsed.stats === 'object' ? Object.keys(parsed.stats).length : 0;
  const notesCount = Array.isArray(parsed.reasoningNotes) ? parsed.reasoningNotes.length : 0;
  return `Sauvegarde classique${dateLabel} détectée (${statsCount} QCM suivis, ${notesCount} fiche(s) IA) pour le module actif. Souhaitez-vous restaurer ces données ?`;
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

    if (appCheckAiChatboxOpen()) {
      appCloseAiChatbox();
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

    if ((modals.examSim && modals.examSim.style.display === 'flex') || (typeof isExamSimActive === 'function' && isExamSimActive())) {
      if (typeof closeExamSimModal === 'function') {
        closeExamSimModal();
      } else if (modals.examSim) {
        closeModal(modals.examSim);
      }
      return;
    }

    if (modals.searchBank && modals.searchBank.style.display === 'flex') {
      if (typeof closeSearchBankModal === 'function') {
        closeSearchBankModal();
      } else {
        closeModal(modals.searchBank);
      }
      return;
    }

    if (modals.update && modals.update.style.display === 'flex') {
      if (updateService && typeof updateService.closeUpdateModal === 'function') {
        updateService.closeUpdateModal();
      } else {
        closeModal(modals.update);
      }
      return;
    }

    const closeableModals = [
      modals.chapters,
      modals.sync,
      modals.settings,
      modals.shortcuts,
      modals.manualLesson
    ];
    const activeModalEl = closeableModals.find(m => m && m.style.display === 'flex');
    if (activeModalEl) {
      closeModal(activeModalEl);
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
  // Apply persisted reading preferences (theme + font size) immediately on boot
  try {
    if (typeof localStorage !== 'undefined' && localStorage.getItem('pedia_theme_mode') === 'system') {
      setReadingPrefs({ theme: resolveSelectedTheme('system') });
    } else {
      applyReadingPrefs();
    }
  } catch {
    applyReadingPrefs();
  }
  syncThemeToggleButton();

  registerViewNavigator(switchView);
  registerModuleSwitcher(switchActiveModule);

  if (typeof window !== 'undefined') {
    window.switchView = switchView;
    window.openSettingsModal = openSettingsModal;
    window.openSettingsFromAi = (opts) => openSettingsModal(opts || {});
    window.openSyncModal = openSyncModal;
    window.openShortcutsModal = openShortcutsModal;
  }

  queueEngine.setQuestions(appState.allQuestions, appState.allChapters);
  appState.aiExplanationsCache = loadAiExplanationsCache();
  scrubCorruptedAiExplanations();

  studyTracker.setDailyGoalProvider(() => {
    const metrics = queueEngine.getDashboardMetrics();
    return getExamCountdownMetrics(metrics.totalIterationsRequired).dailyIterationsRequired;
  });
  studyTracker.seedFirstPassFromExistingStats(queueEngine.stats, queueEngine.getRawReasoningNotes());

  if (typeof initSearchBankView === 'function') {
    initSearchBankView({
      navigateToView: switchView,
      renderDashboard: updateDashboardUI
    });
  }
  if (typeof initExamSimView === 'function') {
    initExamSimView({
      navigateToView: switchView,
      renderDashboard: updateDashboardUI,
      renderNotebook: renderNotebookUI,
      renderStats: renderStatsUI
    });
  }

  updateDashboardUI();
  setupDashboardEventListeners();
  setupEventListeners();
  setupKeyboardShortcuts();
  setupNativeCapacitorBackButton();
  initSelectionTranslator();
  initQuickGestures({
    loadNextArenaQuestion,
    closeErrorModalAndContinue,
    navigateToDistinctPreviousQuestion,
    isAiChatboxOpen,
    isExamSimActive,
    examSimStep
  });
  setupFirebaseService();
  initLessonTracker();

  const headerEl = typeof document !== 'undefined' ? document.querySelector?.('.app-header') : null;
  if (headerEl) refreshLucide(headerEl);
  const views = getDomViews();
  if (views.dashboard) refreshLucide(views.dashboard);

  // Register Service Worker on Web/PWA only (skip inside Capacitor native Android WebView)
  const isCapacitorNative = Boolean(
    typeof window !== 'undefined' &&
    window.Capacitor &&
    typeof window.Capacitor.isNativePlatform === 'function' &&
    window.Capacitor.isNativePlatform()
  );

  if (!_appSwRegistered && !isCapacitorNative && typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
    _appSwRegistered = true;

    const notifySwUpdateReady = () => {
      if (_appSwUpdateToastShown) return;
      _appSwUpdateToastShown = true;
      showAppToast('Mise à jour prête !', {
        type: 'info',
        duration: 0,
        actionLabel: 'Recharger',
        onAction: () => window.location.reload()
      });
    };

    navigator.serviceWorker.register('./sw.js').then((reg) => {
      reg.addEventListener('updatefound', () => {
        const installingWorker = reg.installing;
        if (installingWorker) {
          installingWorker.addEventListener('statechange', () => {
            if (installingWorker.state === 'installed' && navigator.serviceWorker.controller) {
              notifySwUpdateReady();
            }
          });
        }
      });
    }).catch(err => {
      console.warn('SW registration:', err);
    });

    navigator.serviceWorker.addEventListener('controllerchange', () => {
      notifySwUpdateReady();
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

  // Header & Dashboard v2.0 controls
  bindClick('btn-open-search-bank', () => {
    if (typeof openSearchBankModal === 'function') openSearchBankModal();
  });

  bindClick('btn-toggle-theme', () => {
    const current = getReadingPrefs().theme || 'dark';
    const nextTheme = current === 'light' ? 'dark' : 'light';
    resolveSelectedTheme(nextTheme);
    setReadingPrefs({ theme: nextTheme });
    syncThemeToggleButton();
    const themeSel = document.getElementById('settings-theme-select');
    if (themeSel) themeSel.value = nextTheme;
    try {
      localStorage.setItem('pedia_settings_updated_at', String(Date.now()));
    } catch {}
    firebaseSyncService.pushProfileToFirestore();
    showAppToast(
      nextTheme === 'light' ? '☀️ Thème clair médical activé.' : '🌙 Thème sombre clinique activé.',
      { type: 'info', durationMs: 2000 }
    );
  });

  bindClick('btn-open-shortcuts', openShortcutsModal);
  bindClick('btn-close-shortcuts', () => {
    if (modals.shortcuts) closeModal(modals.shortcuts);
  });

  bindClick('btn-launch-exam-sim', () => {
    if (typeof openExamSimModal === 'function') openExamSimModal();
  });

  setupStatsEventListeners();

  if (!_appVisibilityListenerBound && typeof document !== 'undefined') {
    _appVisibilityListenerBound = true;
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        studyTracker.pauseTimer();
      } else {
        studyTracker.resumeTimer();
      }
    });
  }

  bindClick('btn-start-random', () => {
    if (queueEngine.queue.length === 0) {
      const mode = queueEngine.activeDrillMode || 'all';
      if (mode === 'all' && (!queueEngine.selectedChapterIds || queueEngine.selectedChapterIds.length === 0)) {
        queueEngine.initSession([]);
      } else if (mode !== 'all') {
        const counts = typeof queueEngine.getDrillModeCounts === 'function' ? queueEngine.getDrillModeCounts() : null;
        if (!counts || (counts[mode] || 0) === 0) {
          queueEngine.initSession(queueEngine.selectedChapterIds, { mode: 'all', preserveTimestamp: true });
          updateDashboardUI();
          showAppToast('Toutes les questions de ce filtre sont maîtrisées ! Retour sur le mode Tout.', { type: 'info' });
        } else {
          queueEngine.initSession(queueEngine.selectedChapterIds, { mode, preserveTimestamp: true });
        }
      }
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
    const toggleBtn = document.getElementById('btn-toggle-all-chapters');
    if (toggleBtn) toggleBtn.textContent = shouldCheck ? 'Tout décocher' : 'Tout cocher';
  });
  bindClick('btn-apply-chapters', applyChapterSelection);
  bindClick('btn-close-chapters-modal', () => {
    if (modals.chapters) closeModal(modals.chapters);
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
    const debouncedSearch = debounce(() => renderNotebookUI(notebookSearchInput.value || ''), 200);
    notebookSearchInput.oninput = () => {
      const liveVal = notebookSearchInput.value || '';
      const clearBtn = document.getElementById('btn-clear-notebook-search');
      if (clearBtn) clearBtn.style.display = liveVal.trim().length > 0 ? 'inline-flex' : 'none';
      debouncedSearch();
    };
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
      btnViewChapter.setAttribute('aria-pressed', 'true');
      btnViewFlat.classList.remove('active');
      btnViewFlat.setAttribute('aria-pressed', 'false');
      renderNotebookUI(notebookSearchInput?.value || '');
    };
    btnViewFlat.onclick = () => {
      setNotebookViewMode('flat');
      btnViewFlat.classList.add('active');
      btnViewFlat.setAttribute('aria-pressed', 'true');
      btnViewChapter.classList.remove('active');
      btnViewChapter.setAttribute('aria-pressed', 'false');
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
      const clearChapBtn = document.getElementById('btn-clear-chapters-search');
      if (clearChapBtn) clearChapBtn.style.display = filter.trim().length > 0 ? 'inline-flex' : 'none';
      document.querySelectorAll('.chapter-select-item').forEach(item => {
        const title = item.querySelector('span')?.textContent?.toLowerCase() || '';
        item.style.display = title.includes(filter) ? 'flex' : 'none';
      });
    };
  }

  bindClick('btn-header-google-login', openSyncModal);
  bindClick('btn-open-user-profile', openSyncModal);
  bindClick('btn-close-sync-modal', () => {
    if (modals.sync) closeModal(modals.sync);
  });

  const btnModalGoogleLogin = document.getElementById('btn-modal-google-login');
  if (btnModalGoogleLogin) {
    const defaultGoogleBtnHtml = `
      <svg class="google-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
      </svg>
      <span>Se connecter avec Google</span>
    `;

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

      try {
        const res = await firebaseSyncService.signInWithGoogle();
        if (res && res.success && res.user) {
          updateDashboardUI();
          if (appState.currentView === 'notebook') renderNotebookUI(notebookSearchInput?.value || '');
          showAppToast(`✅ Bienvenue ${res.user.displayName || res.user.email} ! Progression synchronisée avec Google.`, { type: 'success' });
        } else if (res && !res.success && res.error) {
          showAppToast(`❌ ${res.error}`, { type: 'error' });
        }
      } catch (err) {
        console.error('Google login error:', err);
        showAppToast(`❌ ${err?.message || 'Erreur lors de la connexion Google.'}`, { type: 'error' });
      } finally {
        btnModalGoogleLogin.disabled = false;
        btnModalGoogleLogin.innerHTML = defaultGoogleBtnHtml;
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
        try {
          await firebaseSyncService.signOut();
          updateDashboardUI();
          showAppToast('Déconnecté du compte Google.');
        } catch (err) {
          showAppToast(`❌ ${err?.message || 'Échec de déconnexion.'}`, { type: 'error' });
        }
      }
    };
  }

  const btnFirestorePush = document.getElementById('btn-firestore-push');
  if (btnFirestorePush) {
    btnFirestorePush.onclick = async () => {
      btnFirestorePush.disabled = true;
      btnFirestorePush.innerHTML = '<span>Sauvegarde vers le Cloud...</span>';
      try {
        const res = await firebaseSyncService.pushToFirestore();
        if (res && res.success) {
          showAppToast('✅ Progression & notes de raisonnement sauvegardées sur Google Cloud !', { type: 'success' });
        } else {
          showAppToast('❌ ' + ((res && res.error) || 'Échec de sauvegarde'), { type: 'error' });
        }
      } catch (err) {
        console.error('Force push error:', err);
        showAppToast(`❌ ${err?.message || 'Échec de sauvegarde Cloud.'}`, { type: 'error' });
      } finally {
        btnFirestorePush.disabled = false;
        btnFirestorePush.innerHTML = '<i data-lucide="upload-cloud"></i> <span>Envoyer au Cloud</span>';
        refreshLucide(btnFirestorePush);
        updateModalLocalSummary();
      }
    };
  }

  const btnFirestorePull = document.getElementById('btn-firestore-pull');
  if (btnFirestorePull) {
    btnFirestorePull.onclick = async () => {
      btnFirestorePull.disabled = true;
      btnFirestorePull.innerHTML = '<span>Récupération du Cloud...</span>';
      try {
        const res = await firebaseSyncService.pullFromFirestore();
        if (res && res.success) {
          applyReadingPrefs();
          syncThemeToggleButton();
          updateDashboardUI();
          if (appState.currentView === 'notebook') renderNotebookUI(notebookSearchInput?.value || '');
          if (appState.currentView === 'stats') renderStatsUI();
          showAppToast('✅ Progression et notes récupérées et fusionnées avec succès depuis Google Cloud !', { type: 'success' });
        } else {
          showAppToast('❌ ' + ((res && res.error) || 'Échec de récupération'), { type: 'error' });
        }
      } catch (err) {
        console.error('Force pull error:', err);
        showAppToast(`❌ ${err?.message || 'Échec de récupération Cloud.'}`, { type: 'error' });
      } finally {
        btnFirestorePull.disabled = false;
        btnFirestorePull.innerHTML = '<i data-lucide="download-cloud"></i> <span>Récupérer du Cloud</span>';
        refreshLucide(btnFirestorePull);
        updateModalLocalSummary();
      }
    };
  }

  bindClick('btn-toggle-firebase-config', () => {
    const panel = document.getElementById('firebase-config-panel');
    const toggleBtn = document.getElementById('btn-toggle-firebase-config');
    if (!panel) return;
    const isHidden = panel.style.display === 'none';
    panel.style.display = isHidden ? 'flex' : 'none';
    if (toggleBtn) toggleBtn.setAttribute('aria-expanded', isHidden ? 'true' : 'false');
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

  // Multi-module v3 Local Backup Export (wired in both Sync & Settings modals)
  bindClick('btn-export-json', appExportFullBackupFile);
  bindClick('btn-export-backup', appExportFullBackupFile);
  bindClick('btn-settings-export-backup', appExportFullBackupFile);

  // Multi-module v3 Local Backup Import trigger (wired in both Sync & Settings modals)
  const triggerFileImport = () => {
    const input = document.getElementById('file-import-input');
    if (input) {
      input.value = '';
      input.click();
    }
  };
  bindClick('btn-import-json', triggerFileImport);
  bindClick('btn-import-backup', triggerFileImport);
  bindClick('btn-settings-import-backup', triggerFileImport);

  const fileImportInput = document.getElementById('file-import-input');
  if (fileImportInput) {
    fileImportInput.onchange = (e) => {
      const file = e.target.files?.[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onerror = () => {
        fileImportInput.value = '';
        showAppToast('❌ Impossible de lire ce fichier de sauvegarde.', { type: 'error' });
      };
      reader.onload = async (event) => {
        const rawText = String(event?.target?.result || '');
        fileImportInput.value = '';

        let parsed;
        try {
          parsed = JSON.parse(rawText);
        } catch {
          showAppToast('❌ Fichier JSON invalide ou corrompu.', { type: 'error' });
          return;
        }

        const isValidV3 = Boolean(parsed && typeof parsed === 'object' && parsed.version === 3 && parsed.modules && typeof parsed.modules === 'object');
        const isValidLegacy = Boolean(parsed && typeof parsed === 'object' && !Array.isArray(parsed) && (
          (parsed.stats && typeof parsed.stats === 'object') ||
          Array.isArray(parsed.queue) ||
          Array.isArray(parsed.reasoningNotes)
        ));

        if (!isValidV3 && !isValidLegacy) {
          showAppToast('❌ Format de sauvegarde PédiaDrill non reconnu.', { type: 'error' });
          return;
        }

        const previewMsg = appBuildBackupPreviewMessage(parsed);
        const confirmed = await showConfirmModal({
          title: 'Restaurer la sauvegarde ?',
          message: previewMsg,
          confirmLabel: 'Restaurer et fusionner',
          cancelLabel: 'Annuler',
          isDanger: false
        });

        if (!confirmed) return;

        const res = typeof queueEngine.importFullBackup === 'function'
          ? queueEngine.importFullBackup(parsed)
          : { success: queueEngine.importState(rawText), version: 2, modulesRestored: 1, notesRestored: 0 };

        if (res && res.success) {
          if (studyTracker && typeof studyTracker.reloadForModule === 'function') {
            studyTracker.reloadForModule();
          }
          if (lessonTracker && typeof lessonTracker.reloadForModule === 'function') {
            lessonTracker.reloadForModule();
          }

          // Rehydrate restored UI preferences immediately
          try {
            if (typeof localStorage !== 'undefined') {
              const savedTheme = localStorage.getItem('pedia_theme');
              const savedFont = localStorage.getItem('pedia_font_size');
              const savedGoal = localStorage.getItem('pedia_custom_daily_goal');
              const savedGestures = localStorage.getItem('pedia_quick_gestures_enabled');
              setReadingPrefs({
                theme: savedTheme === 'light' || savedTheme === 'dark' ? savedTheme : undefined,
                fontSize: savedFont === 'sm' || savedFont === 'md' || savedFont === 'lg' ? savedFont : undefined
              });
              setCustomDailyGoal(savedGoal);
              if (savedGestures !== null) {
                setQuickGesturesEnabled(savedGestures !== 'false');
              }
            }
          } catch {}
          syncThemeToggleButton();

          resetArenaSessionState();
          firebaseSyncService.triggerAutoPush(true);
          updateDashboardUI();
          updateArenaDailyBadge();
          updateModalLocalSummary();
          renderLessonTrackerUI();

          if (appState.currentView === 'notebook') {
            renderNotebookUI(notebookSearchInput?.value || '');
          } else if (appState.currentView === 'stats') {
            renderStatsUI();
          } else if (appState.currentView === 'arena') {
            loadNextArenaQuestion();
          }

          if (modals.sync && modals.sync.style.display === 'flex') closeModal(modals.sync);
          if (modals.settings && modals.settings.style.display === 'flex') closeModal(modals.settings);

          showAppToast(
            `✅ Sauvegarde restaurée (${res.modulesRestored || 1} module(s), ${res.notesRestored || 0} fiche(s) IA) !`,
            { type: 'success' }
          );
        } else {
          showAppToast(`❌ ${(res && res.error) || 'Échec de la restauration JSON.'}`, { type: 'error' });
        }
      };
      reader.readAsText(file);
    };
  }

  const versionBadgeEl = document.getElementById('settings-current-app-version');
  if (versionBadgeEl && typeof CURRENT_APP_VERSION !== 'undefined') {
    versionBadgeEl.textContent = `v${CURRENT_APP_VERSION}`;
  }

  bindClick('btn-open-settings', () => openSettingsModal());
  bindClick('btn-close-settings-modal', () => {
    if (modals.settings) closeModal(modals.settings);
  });

  const testAiBtn = document.getElementById('btn-test-ai-connection');
  const testResultBox = document.getElementById('settings-ai-test-result');
  if (testAiBtn) {
    testAiBtn.onclick = async () => {
      testAiBtn.disabled = true;
      testAiBtn.innerHTML = '<i data-lucide="loader" class="spin" style="width:13px;height:13px;"></i> <span>Test en cours...</span>';
      refreshLucide(testAiBtn);

      if (testResultBox) {
        testResultBox.style.display = 'block';
        testResultBox.style.borderColor = 'rgba(0,212,255,0.35)';
        testResultBox.style.color = 'var(--text-main)';
        testResultBox.textContent = 'Vérification en direct du service IA Cloud PédiaDrill...';
      }

      try {
        const report = await geminiService.testConnection();
        updateAiServiceStatusUI({
          ok: report.ok,
          status: report.ok ? 'ready' : (report.code === 'AI_OFFLINE' ? 'offline' : 'unavailable'),
          activeModel: report.model,
          detail: report.detail
        });
        if (testResultBox) {
          if (report.ok) {
            testResultBox.style.borderColor = 'rgba(16,185,129,0.45)';
            testResultBox.innerHTML = `<div style="color:var(--emerald);font-weight:700;">✅ ${escapeHtml(report.detail)}</div>`;
          } else {
            testResultBox.style.borderColor = 'rgba(244,63,94,0.45)';
            testResultBox.innerHTML = `<div style="color:var(--rose);font-weight:700;">❌ ${escapeHtml(report.detail)}</div>`;
          }
        }
      } catch (err) {
        if (testResultBox) {
          testResultBox.style.borderColor = 'rgba(244,63,94,0.45)';
          testResultBox.innerHTML = `<div style="color:var(--rose);font-weight:700;">❌ Échec du test : ${escapeHtml(String(err?.message || err))}</div>`;
        }
      } finally {
        testAiBtn.disabled = false;
        testAiBtn.innerHTML = '<i data-lucide="activity" style="width:13px;height:13px;"></i> <span>Tester le service IA</span>';
        refreshLucide(testAiBtn);
      }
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

  const quickGesturesToggleBtn = document.getElementById('btn-toggle-quick-gestures');
  if (quickGesturesToggleBtn) {
    quickGesturesToggleBtn.onclick = () => {
      const nextState = !isQuickGesturesEnabled();
      setQuickGesturesEnabled(nextState);
      try {
        localStorage.setItem('pedia_settings_updated_at', String(Date.now()));
      } catch {}
      firebaseSyncService.pushProfileToFirestore();
      showAppToast(
        nextState
          ? '⚡ Gestes rapides souris/tactile activés.'
          : '🔇 Gestes rapides souris/tactile désactivés.',
        { type: nextState ? 'success' : 'info', durationMs: 2200 }
      );
    };
  }

  bindClick('btn-save-settings', () => {
    if (examDateInput) {
      setExamDate(examDateInput.value);
    }

    if (clinicalModeSelect) {
      setClinicalModePreference(clinicalModeSelect.value);
    } else {
      getClinicalModePreference();
    }

    const themeSelect = document.getElementById('settings-theme-select');
    const fontSizeSelect = document.getElementById('settings-font-size-select');
    if (themeSelect || fontSizeSelect) {
      const nextTheme = themeSelect ? resolveSelectedTheme(themeSelect.value) : undefined;
      const nextFontSize = fontSizeSelect ? fontSizeSelect.value : undefined;
      setReadingPrefs({ theme: nextTheme, fontSize: nextFontSize });
      syncThemeToggleButton();
    }

    const dailyGoalModeSelect = document.getElementById('settings-daily-goal-mode');
    const dailyGoalValueInput = document.getElementById('settings-daily-goal-value');
    if (dailyGoalModeSelect) {
      if (dailyGoalModeSelect.value === 'custom') {
        const parsedGoal = Number(dailyGoalValueInput?.value || 60);
        setCustomDailyGoal(Number.isFinite(parsedGoal) && parsedGoal >= 10 ? parsedGoal : 60);
      } else {
        setCustomDailyGoal(null);
      }
    }

    if (translateLangSelect) {
      setHighlightTranslateLang(translateLangSelect.value);
    }
    setHighlightTranslateEnabled(isHighlightTranslateEnabled());

    try {
      localStorage.setItem('pedia_settings_updated_at', String(Date.now()));
    } catch {}

    firebaseSyncService.pushProfileToFirestore();

    showAppToast('✅ Paramètres enregistrés !', { type: 'success' });
    if (modals.settings) closeModal(modals.settings);

    updateDashboardUI();
    updateArenaDailyBadge();
    if (appState.currentView === 'stats') renderStatsUI();
  });

  bindClick('btn-check-updates-manual', () => {
    updateService?.checkForUpdates(true);
  });

  bindClick('btn-close-update-modal', () => {
    if (updateService) updateService.closeUpdateModal();
    else if (modals.update) closeModal(modals.update);
  });

  bindClick('btn-update-later', () => {
    if (updateService) updateService.closeUpdateModal();
    else if (modals.update) closeModal(modals.update);
  });

  // Safe, state-aware modal backdrop click handler (never blindly hides #modal-error or active exam)
  window.addEventListener('click', (e) => {
    const mMap = getDomModals();
    const target = e.target;
    if (!target) return;

    if (mMap.error && target === mMap.error) {
      closeErrorModalAndContinue();
      return;
    }
    if (mMap.clinicalSummary && target === mMap.clinicalSummary) {
      window.closeClinicalCaseSummaryModal?.();
      return;
    }
    if (mMap.examSim && target === mMap.examSim) {
      if (typeof closeExamSimModal === 'function') closeExamSimModal();
      else closeModal(mMap.examSim);
      return;
    }
    if (mMap.searchBank && target === mMap.searchBank) {
      if (typeof closeSearchBankModal === 'function') closeSearchBankModal();
      else closeModal(mMap.searchBank);
      return;
    }
    if (mMap.confirm && target === mMap.confirm) {
      resolvePendingConfirmModal(false);
      return;
    }
    if (mMap.update && target === mMap.update) {
      if (updateService && typeof updateService.closeUpdateModal === 'function') {
        updateService.closeUpdateModal();
      } else {
        closeModal(mMap.update);
      }
      return;
    }

    const simpleBackdropModals = [
      mMap.chapters,
      mMap.sync,
      mMap.settings,
      mMap.shortcuts,
      mMap.manualLesson
    ];
    for (const m of simpleBackdropModals) {
      if (m && target === m) {
        closeModal(m);
        return;
      }
    }
  });
}

// ============================================================================
// KEYBOARD SHORTCUTS
// ============================================================================
function setupKeyboardShortcuts() {
  if (_appGlobalListenersBound || typeof window === 'undefined') return;
  _appGlobalListenersBound = true;

  window.addEventListener('keydown', (e) => {
    const keyLower = typeof e.key === 'string' ? e.key.toLowerCase() : '';

    // 1. Ctrl+K / Cmd+K -> Global Question Bank Search
    if ((e.ctrlKey || e.metaKey) && !e.altKey && keyLower === 'k') {
      const confirmEl = document.getElementById('modal-app-confirm');
      if (confirmEl && confirmEl.style.display === 'flex') return;
      if (typeof isExamSimActive === 'function' && isExamSimActive()) return;
      e.preventDefault();
      if (typeof openSearchBankModal === 'function') openSearchBankModal();
      return;
    }

    // 2. Ctrl+Enter / Cmd+Enter inside CROQ textarea -> Evaluate CROQ
    if ((e.ctrlKey || e.metaKey) && !e.altKey && e.key === 'Enter') {
      const activeEl = document.activeElement;
      if (activeEl && activeEl.id === 'arena-croq-input') {
        e.preventDefault();
        if (isQuestionTransitionCooldownActive()) {
          return;
        }
        handleSubmitCroq();
        return;
      }
    }

    // 3. Never fire single-key shortcuts when Ctrl/Meta/Alt modifiers are pressed (protects Ctrl+C, Ctrl+A, etc.)
    if (e.ctrlKey || e.metaKey || e.altKey) {
      return;
    }

    // 4. Confirm modal: handled by uiDialogs.js openModal (danger-safe); block background shortcuts
    const confirmModal = document.getElementById('modal-app-confirm');
    if (confirmModal && confirmModal.style.display === 'flex') {
      return;
    }

    // 5. Lightbox modal
    const lightboxModal = document.getElementById('media-lightbox-modal');
    if (lightboxModal && lightboxModal.style.display === 'flex') {
      if (e.key === 'Escape') {
        e.preventDefault();
        window.closeMediaLightbox?.();
      }
      return;
    }

    // 6. Error modal: Enter or Escape closes cleanly; Space scrolls normally (NEVER dismisses!)
    const modals = getDomModals();
    if (modals.error && modals.error.style.display === 'flex') {
      if (e.key === 'Enter' || e.key === 'Escape') {
        e.preventDefault();
        closeErrorModalAndContinue();
      }
      return;
    }

    // 7. Clinical Case Summary modal: Enter or Escape closes; Space scrolls normally
    if (modals.clinicalSummary && modals.clinicalSummary.style.display === 'flex') {
      if (e.key === 'Enter' || e.key === 'Escape') {
        e.preventDefault();
        window.closeClinicalCaseSummaryModal?.();
      }
      return;
    }

    // 8. Any other modal open -> let openModal's own Escape/Tab handlers handle it, block Arena shortcuts
    if (isAnyModalOpen()) {
      return;
    }

    // 9. AI Chatbox open: Escape closes chatbox; block Arena single-key shortcuts while open
    if (appCheckAiChatboxOpen()) {
      if (e.key === 'Escape') {
        e.preventDefault();
        appCloseAiChatbox();
      }
      return;
    }

    // 10. Ignore single-key shortcuts while typing in inputs, textareas, selects, or editable zones
    const activeEl = document.activeElement;
    const activeTag = activeEl && activeEl.tagName ? activeEl.tagName.toLowerCase() : '';
    if (activeTag === 'input' || activeTag === 'textarea' || activeTag === 'select' || (activeEl && activeEl.isContentEditable)) {
      return;
    }

    // 11. Global '?' shortcut -> Keyboard Shortcuts Cheatsheet
    if (e.key === '?') {
      e.preventDefault();
      openShortcutsModal();
      return;
    }

    // 12. Arena-specific keyboard shortcuts
    if (appState.currentView === 'arena') {
      const isScrollClinical = Boolean(
        appState.isClinicalRunActive &&
        appState.clinicalRunState &&
        appState.clinicalRunState.mode === 'scroll'
      );

      // Always-available Arena tool shortcuts
      if (keyLower === 'z') {
        e.preventDefault();
        appToggleZenMode();
        return;
      }
      if (keyLower === 't') {
        e.preventDefault();
        appToggleAiChatbox();
        return;
      }
      if (keyLower === 'h') {
        e.preventDefault();
        if (typeof toggleArenaChapterSpoiler === 'function') toggleArenaChapterSpoiler();
        return;
      }
      if (keyLower === 'f') {
        e.preventDefault();
        if (typeof toggleCurrentQuestionFlag === 'function') toggleCurrentQuestionFlag();
        return;
      }
      if (e.key === 'E') {
        e.preventDefault();
        if (typeof toggleArenaMediaSpoiler === 'function') toggleArenaMediaSpoiler();
        return;
      }

      // Clinical case sub-question navigation (sequential & scroll modes)
      if (appState.isClinicalRunActive && appState.clinicalRunState) {
        if (appState.clinicalRunState.mode === 'sequential') {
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
        } else if (appState.clinicalRunState.mode === 'scroll') {
          if (e.key === 'ArrowLeft') {
            e.preventDefault();
            window.navClinicalScrollStep?.(-1);
            return;
          }
          if (e.key === 'ArrowRight') {
            e.preventDefault();
            window.navClinicalScrollStep?.(1);
            return;
          }
        }
      }

      // Disable single-question history / QCM / snooze shortcuts during scroll clinical mode
      if (isScrollClinical) {
        return;
      }

      if (e.key === 'ArrowLeft') {
        if (appState.historyCursor >= 0) {
          const histEntry = appState.answeredHistory[appState.historyCursor];
          if (histEntry?.type === 'clinical_case' && (histEntry.activeSubIndex || 0) > 0) {
            e.preventDefault();
            window.navClinicalSequentialStep?.(-1);
            return;
          }
        }
        if (appState.answeredHistory.length > 0 && appState.historyCursor < appState.answeredHistory.length - 1) {
          e.preventDefault();
          window.navigateHistoryPrev?.();
          return;
        }
      } else if (e.key === 'ArrowRight') {
        if (appState.historyCursor >= 0) {
          const histEntry = appState.answeredHistory[appState.historyCursor];
          if (histEntry?.type === 'clinical_case' && Array.isArray(histEntry.subQuestions) && (histEntry.activeSubIndex || 0) < histEntry.subQuestions.length - 1) {
            e.preventDefault();
            window.navClinicalSequentialStep?.(1);
            return;
          }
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

      const digitCodeMatch = typeof e.code === 'string' ? e.code.match(/^(?:Digit|Numpad)([1-5])$/) : null;
      if (['1', '2', '3', '4', '5'].includes(e.key) || digitCodeMatch) {
        e.preventDefault();
        const numIdx = ['1', '2', '3', '4', '5'].includes(e.key)
          ? parseInt(e.key, 10) - 1
          : parseInt(digitCodeMatch[1], 10) - 1;
        selectOptionByIndex(numIdx);
      } else if (['a', 'b', 'c', 'd'].includes(keyLower)) {
        e.preventDefault();
        const idx = keyLower.charCodeAt(0) - 97;
        selectOptionByIndex(idx);
      } else if (e.key === 'e') {
        const hasOptionE = Boolean(
          !appState.isCurrentQuestionAnswered &&
          appState.currentQuestion &&
          !appState.currentQuestion.is_croq &&
          Array.isArray(appState.currentQuestion.options) &&
          appState.currentQuestion.options.length >= 5
        );
        e.preventDefault();
        if (hasOptionE) {
          selectOptionByIndex(4);
        } else if (typeof toggleArenaMediaSpoiler === 'function') {
          toggleArenaMediaSpoiler();
        }
      } else if (keyLower === 's') {
        if (!appState.isCurrentQuestionAnswered) {
          e.preventDefault();
          window.snoozeCurrentQuestionForToday?.();
        }
      } else if (e.key === 'Enter') {
        const focusedBtn = activeEl && typeof activeEl.closest === 'function' ? activeEl.closest('button, a') : null;
        const isPrimaryDrillBtn = focusedBtn && [
          'btn-submit-answer',
          'btn-next-question',
          'btn-submit-croq'
        ].includes(focusedBtn.id);
        if (focusedBtn && !isPrimaryDrillBtn) {
          return;
        }
        e.preventDefault();
        const successBanner = document.getElementById('arena-success-banner');
        const submitBtn = document.getElementById('btn-submit-answer');
        const croqBtn = document.getElementById('btn-submit-croq');
        if (successBanner && successBanner.style.display !== 'none' && successBanner.style.display !== '') {
          loadNextArenaQuestion();
        } else {
          const isAdvancingClinical = Boolean(
            appState.isClinicalRunActive &&
            appState.clinicalRunState?.mode === 'sequential' &&
            appState.clinicalRunState.cardEvaluations?.[appState.currentQuestion?.uid]
          );
          if (submitBtn && submitBtn.style.display !== 'none' && !submitBtn.disabled) {
            if (!isAdvancingClinical && isQuestionTransitionCooldownActive()) {
              return;
            }
            handleSubmitQcm();
          } else if (croqBtn && croqBtn.style.display !== 'none' && !croqBtn.disabled) {
            if (!isAdvancingClinical && isQuestionTransitionCooldownActive()) {
              return;
            }
            handleSubmitCroq();
          }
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
