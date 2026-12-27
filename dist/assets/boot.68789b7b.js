(function() {
var APP_SRC = "./assets/app.56ac2283.js";
var DATASETS = {"pediatrie":"./assets/data/pediatrie.6088ff96.js","psychiatrie":"./assets/data/psychiatrie.6b11bf8f.js","gynecologie_5":"./assets/data/gynecologie_5.fb551113.js"};
var loaded = {};
var inflight = {};
function normalizeMod(raw) {
var v = String(raw || '').trim().toLowerCase();
if (v === 'psychiatrie' || v === 'psy') return 'psychiatrie';
if (v === 'gynecologie_5' || v === 'gyneco' || v === 'gynecologie') return 'gynecologie_5';
return 'pediatrie';
}
function isModInMemory(modId) {
if (modId === 'psychiatrie') return Array.isArray(window.PSY_QUESTIONS) && window.PSY_QUESTIONS.length > 0;
if (modId === 'gynecologie_5') return Array.isArray(window.GYNECO_QUESTIONS) && window.GYNECO_QUESTIONS.length > 0;
return Array.isArray(window.PEDIA_QUESTIONS) && window.PEDIA_QUESTIONS.length > 0;
}
function loadScript(src) {
return new Promise(function(resolve, reject) {
var s = document.createElement('script');
s.src = src;
s.async = false;
s.onload = function() { resolve(true); };
s.onerror = function() { reject(new Error('Failed to load ' + src)); };
document.body.appendChild(s);
});
}
function ensureModuleDatasetLoaded(moduleId) {
var modId = normalizeMod(moduleId);
if (loaded[modId] || isModInMemory(modId)) {
loaded[modId] = true;
return Promise.resolve(true);
}
var src = DATASETS[modId];
if (!src) return Promise.resolve(false);
if (inflight[modId]) return inflight[modId];
inflight[modId] = loadScript(src)
.then(function() {
loaded[modId] = true;
delete inflight[modId];
return true;
})
.catch(function(err) {
delete inflight[modId];
console.warn('[Boot] Dataset load error for ' + modId + ':', err);
return false;
});
return inflight[modId];
}
window.ensureModuleDatasetLoaded = ensureModuleDatasetLoaded;
function prefetchInactiveDatasets(activeMod) {
try {
var conn = navigator && navigator.connection;
if (conn && conn.saveData) return;
var others = Object.keys(DATASETS).filter(function(m) { return m !== activeMod; });
var schedule = typeof window.requestIdleCallback === 'function'
? function(fn) { window.requestIdleCallback(fn, { timeout: 5000 }); }
: function(fn) { setTimeout(fn, 3500); };
schedule(function() {
others.forEach(function(m) { ensureModuleDatasetLoaded(m); });
});
} catch (_) {}
}
function boot() {
var activeMod = 'pediatrie';
try {
activeMod = normalizeMod(localStorage.getItem('pedia_active_module') || 'pediatrie');
} catch (_) {}
ensureModuleDatasetLoaded(activeMod)
.then(function() { return loadScript(APP_SRC); })
.then(function() { prefetchInactiveDatasets(activeMod); })
.catch(function(err) {
console.error('[Boot] Fatal bootstrap error:', err);
});
}
if (document.readyState === 'loading') {
document.addEventListener('DOMContentLoaded', boot, { once: true });
} else {
boot();
}
})();
