import { describe, it, beforeEach, afterEach, mock } from 'node:test';
import assert from 'node:assert/strict';
import { installMockBrowserEnv } from './helpers/mockDom.js';

installMockBrowserEnv();

const {
  MEDICAL_YEARS,
  normalizeModuleId,
  getAllModuleIds,
  getModuleUidPrefix,
  resolveModuleIdForQuestionUid,
  doesQuestionBelongToModule,
  setExamDate,
  getExamDate,
  getAllExamDates,
  setAllExamDates,
  getExamDatesUpdatedAt,
  getExamCountdown
} = await import('../src/services/moduleCatalog.js');
const {
  SCOPED_BACKUP_BASE_KEYS,
  resolveStorageKey,
  enumerateModuleStorageKeys,
  getBackupModuleIds
} = await import('../src/services/storageScope.js');
const {
  mergeStates,
  sanitizeForFirestore,
  FirebaseSyncService
} = await import('../src/services/firebaseSyncService.js');
const { LessonTracker } = await import('../src/services/lessonTracker.js');
const { UpdateService, LAST_CHECK_KEY } = await import('../src/services/updateService.js');

function createMinimalMockDocument() {
  const elementsById = new Map();
  const makeEl = (tag, id = '') => {
    const classes = new Set();
    const el = {
      tagName: tag.toUpperCase(),
      id,
      textContent: '',
      innerHTML: '',
      href: '',
      target: '',
      rel: '',
      style: {},
      attributes: {},
      children: [],
      clicked: false,
      classList: {
        add: (...cls) => cls.forEach(c => classes.add(c)),
        remove: (...cls) => cls.forEach(c => classes.delete(c)),
        contains: (c) => classes.has(c),
        toggle: (c, force) => (force === undefined ? (classes.has(c) ? classes.delete(c) : classes.add(c)) : (force ? classes.add(c) : classes.delete(c)))
      },
      setAttribute(k, v) { this.attributes[k] = String(v); },
      getAttribute(k) { return this.attributes[k] ?? null; },
      appendChild(child) { this.children.push(child); return child; },
      removeChild(child) {
        const i = this.children.indexOf(child);
        if (i !== -1) this.children.splice(i, 1);
        return child;
      },
      remove() {},
      addEventListener() {},
      removeEventListener() {},
      querySelector() { return null; },
      querySelectorAll() { return []; },
      focus() {},
      click() { this.clicked = true; }
    };
    if (id) elementsById.set(id, el);
    return el;
  };

  const body = makeEl('body');
  const statusEl = makeEl('span', 'settings-update-status');
  const iconEl = makeEl('span', 'icon-check-updates');

  return {
    body,
    statusEl,
    iconEl,
    createdAnchors: [],
    getElementById(id) {
      return elementsById.get(id) || null;
    },
    createElement(tag) {
      const el = makeEl(tag);
      if (tag.toLowerCase() === 'a') this.createdAnchors.push(el);
      return el;
    },
    addEventListener() {},
    removeEventListener() {}
  };
}

describe('ModuleCatalog, StorageScope, FirebaseSync & UpdateService', () => {
  let originalFetch;
  let originalDocument;
  let originalFirebase;
  let originalCapacitor;

  beforeEach(() => {
    originalFetch = globalThis.fetch;
    originalDocument = globalThis.document;
    originalFirebase = globalThis.window.firebase;
    originalCapacitor = globalThis.window.Capacitor;
    globalThis.localStorage.clear();
  });

  afterEach(() => {
    mock.timers.reset();
    globalThis.fetch = originalFetch;
    if (originalDocument === undefined) delete globalThis.document;
    else globalThis.document = originalDocument;
    if (originalFirebase === undefined) delete globalThis.window.firebase;
    else globalThis.window.firebase = originalFirebase;
    if (originalCapacitor === undefined) delete globalThis.window.Capacitor;
    else globalThis.window.Capacitor = originalCapacitor;
    globalThis.localStorage.clear();
  });

  it('has accurate declared coursesCount and qcmCount matching module sums for all 6 years', () => {
    for (const year of MEDICAL_YEARS) {
      const sumCourses = year.modules.reduce((acc, m) => acc + m.courses, 0);
      const sumQcm = year.modules.reduce((acc, m) => acc + m.qcm, 0);
      assert.equal(year.modulesCount, year.modules.length, `Year ${year.year} modulesCount mismatch`);
      assert.equal(year.coursesCount, sumCourses, `Year ${year.year} coursesCount mismatch`);
      assert.equal(year.qcmCount, sumQcm, `Year ${year.year} qcmCount mismatch`);
    }
  });

  it('resolves module IDs dynamically from uidPrefix across all 6 years without hardcoding', () => {
    assert.equal(normalizeModuleId('psychiatrie_5'), 'psychiatrie');
    assert.equal(normalizeModuleId(null), 'pediatrie');
    assert.equal(getAllModuleIds().length, 46);

    assert.equal(getModuleUidPrefix('pediatrie'), '');
    assert.equal(getModuleUidPrefix('psychiatrie'), 'psy_');
    assert.equal(getModuleUidPrefix('locomoteur_5'), 'locomoteur_5_');
    assert.equal(getModuleUidPrefix('cardiologie_4'), 'cardiologie_4_');

    assert.equal(resolveModuleIdForQuestionUid('psy_schizophrenies_1'), 'psychiatrie');
    assert.equal(resolveModuleIdForQuestionUid('psychiatrie_42'), 'psychiatrie');
    assert.equal(resolveModuleIdForQuestionUid('locomoteur_5_arthrose_3'), 'locomoteur_5');
    assert.equal(resolveModuleIdForQuestionUid('gynecologie_5_10'), 'gynecologie_5');
    assert.equal(resolveModuleIdForQuestionUid('meningo-encephalites_1', 'psychiatrie'), 'pediatrie');

    assert.equal(doesQuestionBelongToModule('psy_troubles_1', 'psychiatrie'), true);
    assert.equal(doesQuestionBelongToModule('psy_troubles_1', 'pediatrie'), false);
    assert.equal(doesQuestionBelongToModule('meningo_1', 'pediatrie'), true);
    assert.equal(doesQuestionBelongToModule('locomoteur_5_1', 'locomoteur_5'), true);
  });

  it('computes DST-safe getExamCountdown across spring-forward and fall-back boundaries', () => {
    // Spring-forward DST weekend (2026-03-29 in Europe/Paris): 23h day must still count as exactly 2 calendar days
    mock.timers.enable({ apis: ['Date'], now: new Date(2026, 2, 28, 23, 30, 0) });
    setExamDate('2026-03-30', 'pediatrie');
    const spring = getExamCountdown('pediatrie');
    assert.equal(spring.hasDate, true);
    assert.equal(spring.daysRemaining, 2);
    assert.equal(spring.statusLabel, 'J-2');
    assert.equal(spring.isToday, false);
    assert.equal(spring.isExpired, false);

    // Autumn fall-back DST weekend (2026-10-25 in Europe/Paris): 25h day must still count as exactly 2 calendar days
    mock.timers.setTime(new Date(2026, 9, 24, 1, 0, 0).getTime());
    setExamDate('2026-10-26', 'pediatrie');
    const autumn = getExamCountdown('pediatrie');
    assert.equal(autumn.daysRemaining, 2);
    assert.equal(autumn.statusLabel, 'J-2');

    // Exam day (Jour J)
    setExamDate('2026-10-24', 'pediatrie');
    const todayCd = getExamCountdown('pediatrie');
    assert.equal(todayCd.isToday, true);
    assert.equal(todayCd.daysRemaining, 0);

    // Past exam date
    setExamDate('2026-10-20', 'pediatrie');
    const pastCd = getExamCountdown('pediatrie');
    assert.equal(pastCd.isExpired, true);
    assert.equal(pastCd.daysRemaining, 4);

    // Invalid date string
    setExamDate('invalid-date', 'pediatrie');
    assert.equal(getExamCountdown('pediatrie').hasDate, false);
  });

  it('propagates exam date deletions when remoteExamDatesUpdatedAt is newer', () => {
    setExamDate('2026-12-10', 'pediatrie');
    assert.equal(getExamDate('pediatrie'), '2026-12-10');
    const localTs = getExamDatesUpdatedAt();

    const changed = setAllExamDates({}, localTs + 5000, true);
    assert.equal(changed, true);
    assert.equal(getExamDate('pediatrie'), '');
    assert.deepEqual(getAllExamDates(), {});
  });

  it('enumerates scoped storage keys and discovers all active and stored modules for backup', () => {
    assert.ok(SCOPED_BACKUP_BASE_KEYS.includes('drill_state'));
    assert.ok(SCOPED_BACKUP_BASE_KEYS.includes('study_history'));
    assert.ok(SCOPED_BACKUP_BASE_KEYS.includes('lesson_sessions'));

    const pediaKeys = enumerateModuleStorageKeys('pediatrie');
    assert.equal(pediaKeys.drill_state, 'pedia_drill_state_v1');
    assert.equal(pediaKeys.reasoning_notes, 'pedia_drill_reasoning_notes_v1');

    const locoKeys = enumerateModuleStorageKeys('locomoteur_5');
    assert.equal(locoKeys.drill_state, 'mod_locomoteur_5_drill_state');
    assert.equal(locoKeys.study_history, 'mod_locomoteur_5_study_history');

    // Seed an unavailable catalog module + a custom stored module
    localStorage.setItem(resolveStorageKey('drill_state', 'locomoteur_5'), JSON.stringify({ stats: {} }));
    localStorage.setItem('mod_cardio_custom_reasoning_notes', JSON.stringify([]));

    const backupIds = getBackupModuleIds();
    assert.ok(backupIds.includes('pediatrie'));
    assert.ok(backupIds.includes('psychiatrie'));
    assert.ok(backupIds.includes('locomoteur_5'));
    assert.ok(backupIds.includes('cardio_custom'));
  });

  it('sanitizeForFirestore converts undefined to null and pushProfile/pushModule attach FieldValue.serverTimestamp AFTER sanitizing', async () => {
    assert.equal(sanitizeForFirestore(undefined), null);
    assert.deepEqual(
      sanitizeForFirestore({ a: 1, b: undefined, nested: { x: undefined, y: 'ok' } }),
      { a: 1, b: null, nested: { x: null, y: 'ok' } }
    );

    // Sentinel class instance that JSON.stringify would destroy into a plain object {}
    class MockServerTimestampSentinel {
      constructor() { this._methodName = 'FieldValue.serverTimestamp'; }
    }
    const sentinel = new MockServerTimestampSentinel();

    const writtenPayloads = [];
    const makeDocRef = (pathName) => ({
      pathName,
      async set(payload) {
        writtenPayloads.push({ pathName, payload });
      },
      collection(subName) {
        return { doc: (id) => makeDocRef(`${pathName}/${subName}/${id}`) };
      }
    });

    const batchWrites = [];
    const mockDb = {
      collection(name) {
        return { doc: (id) => makeDocRef(`${name}/${id}`) };
      },
      batch() {
        return {
          set(ref, payload) { batchWrites.push({ pathName: ref.pathName, payload }); },
          delete() {},
          async commit() {}
        };
      }
    };

    globalThis.window.firebase = {
      firestore: Object.assign(() => mockDb, {
        FieldValue: { serverTimestamp: () => sentinel }
      })
    };

    const fakeQueueEngine = {
      getStateObject: () => ({
        stats: { meningo_1: { target: 4, current: 1, mistakes: 1, done: false } },
        queue: ['meningo_1'],
        cursor: 0,
        selectedChapterIds: [],
        reasoningNotes: [{ id: 'n1', questionUid: 'meningo_1', reasoningNote: 'Test' }],
        todayTracker: { dateStr: '2026-11-25', count: 3 }
      })
    };

    const deleteSentinel = { _delete: true };
    const updatedPayloads = [];
    const makeDocRefWithUpdate = (pathName) => ({
      pathName,
      collection: (sub) => ({
        doc: (id) => makeDocRefWithUpdate(`${pathName}/${sub}/${id}`)
      }),
      async set(payload) {
        writtenPayloads.push({ pathName, payload });
      },
      async update(payload) {
        updatedPayloads.push({ pathName, payload });
      }
    });
    globalThis.window.firebase = {
      firestore: Object.assign(() => ({
        collection: (name) => ({ doc: (id) => makeDocRefWithUpdate(`${name}/${id}`) }),
        batch: () => ({
          set(ref, payload) { batchWrites.push({ pathName: ref.pathName, payload }); },
          delete() {},
          async commit() {}
        })
      }), {
        FieldValue: {
          serverTimestamp: () => sentinel,
          delete: () => deleteSentinel
        }
      })
    };

    const sync = new FirebaseSyncService(fakeQueueEngine);
    sync.user = { uid: 'uid_test_1', email: 'student@med.dz', displayName: 'Wail' };

    // Legacy Gemini keys must NEVER be pushed to Firestore profile anymore
    localStorage.setItem('pedia_gemini_key', 'secret-local-only-key');
    localStorage.setItem('pedia_sync_gemini_keys', 'true');
    await sync.pushProfileToFirestore();

    assert.equal(writtenPayloads.length, 1);
    assert.equal(writtenPayloads[0].payload.updatedAt, sentinel, 'Profile updatedAt must remain exact FieldValue sentinel instance');
    assert.equal(writtenPayloads[0].payload.updatedAt instanceof MockServerTimestampSentinel, true);
    assert.equal('geminiApiKey' in writtenPayloads[0].payload.settings, false, 'Must never sync Gemini API key to Firestore');
    assert.equal('syncGeminiKeys' in writtenPayloads[0].payload.settings, false, 'Must never sync syncGeminiKeys flag to Firestore');

    // Receiving a legacy Firestore profile with geminiApiKey must NOT resurrect it locally and must delete it remotely
    localStorage.removeItem('pedia_gemini_key');
    sync.handleRemoteProfileUpdate({
      settingsUpdatedAt: Date.now() + 1000,
      settings: {
        clinicalCaseMode: 'sequential',
        geminiApiKey: 'old-dead-remote-key',
        syncGeminiKeys: true
      }
    });
    await new Promise((r) => setTimeout(r, 0));
    assert.equal(localStorage.getItem('pedia_gemini_key'), null, 'Legacy remote geminiApiKey must never resurrect locally');
    assert.equal(updatedPayloads.length, 1, 'Expected one-time Firestore delete cleanup');
    assert.equal(updatedPayloads[0].payload['settings.geminiApiKey'], deleteSentinel);
    assert.equal(updatedPayloads[0].payload['settings.syncGeminiKeys'], deleteSentinel);

    // pushModuleToFirestore must attach exact FieldValue sentinel to module doc AND note chunks
    await sync.pushModuleToFirestore('pediatrie');
    assert.ok(batchWrites.length >= 2, 'Expected module doc write + notes chunk write');
    for (const w of batchWrites) {
      assert.equal(w.payload.updatedAt, sentinel, `Write to ${w.pathName} must preserve FieldValue.serverTimestamp sentinel`);
    }
  });

  it('mergeStates preserves cursor=0, target===10 decrement penalties, flaggedQuestions, and LWW personalNotes', () => {
    const local = {
      queue: ['q1', 'q2', 'q3'],
      cursor: 0,
      stats: {
        q1: { target: 10, current: 7, mistakes: 8, done: false },
        q2: { target: 10, current: 5, mistakes: 10, done: false }
      },
      flaggedQuestions: { q1: 1000 },
      personalNotes: { q1: 'Ancienne note locale', q2: 'Note locale récente' },
      personalNotesUpdatedAt: { q1: 1000, q2: 5000 },
      reasoningNotes: []
    };
    const remote = {
      queue: ['q3', 'q2', 'q1'],
      cursor: 2,
      stats: {
        // Remote has MORE mistakes at cap 10 -> carries newer penalty decrement (current=6)
        q1: { target: 10, current: 6, mistakes: 9, done: false },
        // Local has MORE mistakes at cap 10 -> local penalty decrement (current=5) must win
        q2: { target: 10, current: 8, mistakes: 9, done: false }
      },
      flaggedQuestions: { q2: 2000 },
      personalNotes: { q1: 'Nouvelle note distante', q2: 'Vieille note distante' },
      personalNotesUpdatedAt: { q1: 3000, q2: 2000 },
      reasoningNotes: []
    };

    const merged = mergeStates(local, remote);
    assert.equal(merged.cursor, 0, 'Must preserve local cursor=0 instead of falling back to remote.cursor=2');
    assert.deepEqual(merged.queue, ['q1', 'q2', 'q3']);

    assert.deepEqual(merged.stats.q1, { target: 10, current: 6, mistakes: 9, done: false });
    assert.deepEqual(merged.stats.q2, { target: 10, current: 5, mistakes: 10, done: false });

    assert.equal(merged.flaggedQuestions.q1, 1000);
    assert.equal(merged.flaggedQuestions.q2, 2000);

    assert.equal(merged.personalNotes.q1, 'Nouvelle note distante');
    assert.equal(merged.personalNotesUpdatedAt.q1, 3000);
    assert.equal(merged.personalNotes.q2, 'Note locale récente');
    assert.equal(merged.personalNotesUpdatedAt.q2, 5000);
  });

  it('mergeStates merges dismissedNoteUids across devices, suppresses dismissed notes, and pushModuleToFirestore persists dismissedNoteUids', async () => {
    const local = {
      stats: { q1: { target: 4, current: 1, mistakes: 1, done: false } },
      queue: ['q1', 'q2'],
      cursor: 0,
      dismissedNoteUids: { q1: true },
      reasoningNotes: [
        { id: 'n_keep_local', questionUid: 'q2', reasoningNote: 'Garder Q2', timestamp: 2000 }
      ]
    };
    const remote = {
      stats: { q1: { target: 4, current: 1, mistakes: 1, done: false }, q3: { target: 4, current: 0, mistakes: 1, done: false } },
      queue: ['q1', 'q3'],
      cursor: 0,
      dismissedNoteUids: { q3: true },
      reasoningNotes: [
        { id: 'n_stale_q1', questionUid: 'q1', reasoningNote: 'Note supprimée sur local', timestamp: 3000 },
        { id: 'n_stale_q3', questionUid: 'q3', reasoningNote: 'Note supprimée sur remote', timestamp: 2500 },
        { id: 'n_keep_remote', questionUid: 'q4', reasoningNote: 'Garder Q4', timestamp: 1500 }
      ]
    };

    const merged = mergeStates(local, remote);
    assert.deepEqual(merged.dismissedNoteUids, { q1: true, q3: true });
    assert.deepEqual(
      merged.reasoningNotes.map(n => n.questionUid).sort(),
      ['q2', 'q4'],
      'Notes whose questionUid is in merged dismissedNoteUids must not resurrect'
    );

    // Verify pushModuleToFirestore persists dismissedNoteUids in module payload
    const batchWrites = [];
    const makeDocRef = (pathName) => ({
      pathName,
      collection: (sub) => ({ doc: (id) => makeDocRef(`${pathName}/${sub}/${id}`) })
    });
    const mockDb = {
      collection: (name) => ({ doc: (id) => makeDocRef(`${name}/${id}`) }),
      batch: () => ({
        set(ref, payload) { batchWrites.push({ pathName: ref.pathName, payload }); },
        delete() {},
        async commit() {}
      })
    };
    globalThis.window.firebase = {
      firestore: Object.assign(() => mockDb, {
        FieldValue: { serverTimestamp: () => ({ _ts: true }) }
      })
    };

    const sync = new FirebaseSyncService({
      getStateObject: () => ({
        stats: {},
        queue: [],
        cursor: 0,
        dismissedNoteUids: { meningo_1: true },
        reasoningNotes: []
      })
    });
    sync.user = { uid: 'uid_dismiss_1', email: 'test@med.dz' };

    await sync.pushModuleToFirestore('pediatrie');
    const modWrite = batchWrites.find(w => w.pathName.endsWith('/modules/pediatrie'));
    assert.ok(modWrite, 'Module write expected');
    assert.deepEqual(modWrite.payload.dismissedNoteUids, { meningo_1: true });
  });

  it('aligns todayTracker merge in firebaseSyncService with local calendar date', () => {
    const midnightPlus30 = new Date(2026, 10, 25, 0, 30, 0);
    mock.timers.enable({ apis: ['Date'], now: midnightPlus30 });

    const local = {
      stats: {},
      todayTracker: { dateStr: '2026-11-25', count: 12 },
      reasoningNotes: []
    };
    const remote = {
      stats: {},
      todayTracker: { dateStr: '2026-11-25', count: 18 },
      reasoningNotes: []
    };
    const merged = mergeStates(local, remote);
    assert.equal(merged.todayTracker.dateStr, '2026-11-25');
    assert.equal(merged.todayTracker.count, 18);
  });

  it('handles lesson sessions across any module dynamically (including future 3rd module)', () => {
    const tracker = new LessonTracker();
    const s1 = tracker.addManualSession({
      lessonName: 'Arthrose',
      chapterId: 'arthrose',
      moduleId: 'locomoteur_5',
      durationSeconds: 1800,
      dateStr: '2026-11-24'
    });
    globalThis.localStorage.setItem('mod_locomoteur_5_lesson_sessions', JSON.stringify([s1]));

    const fresh = new LessonTracker();
    const all = fresh.getSessions('all');
    assert.ok(all.some(s => s.id === s1.id && s.moduleId === 'locomoteur_5'));

    const deleted = fresh.deleteSession(s1.id);
    assert.equal(deleted, true);
    assert.equal(fresh.getSessions('locomoteur_5').length, 0);
  });

  it('UpdateService omits forbidden User-Agent header, validates GitHub hosts via sanitizeUrl, and handles timeout/HTTP errors safely', async () => {
    const mockDoc = createMinimalMockDocument();
    globalThis.document = mockDoc;

    const svc = new UpdateService();
    assert.equal(svc.compareVersions('v1.7.0', '1.6.9'), 1);
    assert.equal(svc.compareVersions('1.6.9', 'v1.6.9'), 0);
    assert.equal(svc.compareVersions('1.6.8', '1.6.9'), -1);

    // 1. Validate download URL host enforcement via sanitizeUrl
    assert.equal(
      svc.getApkDownloadUrl({
        assets: [{ name: 'PediaDrill.apk', browser_download_url: 'https://github.com/lkmqji/qcm-p-diatrie/releases/download/v1.7.0/PediaDrill.apk' }]
      }),
      'https://github.com/lkmqji/qcm-p-diatrie/releases/download/v1.7.0/PediaDrill.apk'
    );
    assert.equal(
      svc.getApkDownloadUrl({
        assets: [{ name: 'PediaDrill.apk', browser_download_url: 'https://objects.githubusercontent.com/assets/PediaDrill.apk' }]
      }),
      'https://objects.githubusercontent.com/assets/PediaDrill.apk'
    );
    // Reject malicious/non-GitHub asset URLs and fall back safely
    assert.equal(
      svc.getApkDownloadUrl({
        assets: [{ name: 'PediaDrill.apk', browser_download_url: 'https://evil.com/PediaDrill.apk' }],
        html_url: 'javascript:alert(1)'
      }),
      'https://github.com/lkmqji/qcm-p-diatrie/releases/latest'
    );
    assert.equal(svc.downloadAndInstall('https://evil.com/PediaDrill.apk'), false);
    assert.equal(svc.downloadAndInstall('javascript:alert(1)'), false);
    assert.equal(svc.downloadAndInstall('http://github.com/lkmqji/qcm-p-diatrie/releases/latest'), false);

    // Valid GitHub download triggers anchor click cleanly
    assert.equal(svc.downloadAndInstall('https://github.com/lkmqji/qcm-p-diatrie/releases/download/v1.7.0/PediaDrill.apk'), true);
    assert.equal(mockDoc.createdAnchors.length, 1);
    assert.equal(mockDoc.createdAnchors[0].clicked, true);

    // 2. Verify headers have NO User-Agent and 200 persists cooldown
    let capturedHeaders = null;
    globalThis.fetch = async (url, init) => {
      capturedHeaders = init.headers || {};
      return {
        ok: true,
        status: 200,
        async json() {
          return { tag_name: `v${svc.currentVersion}`, assets: [] };
        }
      };
    };

    await svc.checkForUpdates(true);
    assert.equal('User-Agent' in capturedHeaders, false, 'Must not send forbidden User-Agent header in browser fetch');
    assert.equal('user-agent' in capturedHeaders, false);
    assert.equal(capturedHeaders['Accept'], 'application/vnd.github.v3+json');
    assert.ok(Number(localStorage.getItem(LAST_CHECK_KEY)) > 0, 'Successful check should persist cooldown timestamp');
    assert.equal(svc.isChecking, false);

    // 3. Timeout (AbortError) must NOT persist cooldown and must report timeout message
    localStorage.removeItem(LAST_CHECK_KEY);
    globalThis.fetch = async () => {
      const err = new Error('The operation was aborted');
      err.name = 'AbortError';
      throw err;
    };
    await svc.checkForUpdates(true);
    assert.equal(localStorage.getItem(LAST_CHECK_KEY), null, 'Timeout must not set update cooldown');
    assert.match(mockDoc.statusEl.textContent, /Délai dépassé/i);
    assert.equal(svc.isChecking, false);

    // 4. HTTP 500 error must NOT persist cooldown
    globalThis.fetch = async () => ({ ok: false, status: 500 });
    await svc.checkForUpdates(true);
    assert.equal(localStorage.getItem(LAST_CHECK_KEY), null, 'HTTP 500 must not set update cooldown');
    assert.match(mockDoc.statusEl.textContent, /Impossible de joindre GitHub/i);
    assert.equal(svc.isChecking, false);
  });
});
