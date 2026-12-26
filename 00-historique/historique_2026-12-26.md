# Historique des modifications — 2026-12-26

## 08:02 — Release v1.8.2 (versionCode 49) : Isolation du compteur de fautes par module
- **Correctif bug compteur « Fautes » (`#stat-mistakes-count`)** :
  - Dans `src/services/queueEngine.js`, ajout de `_computeScopedMistakesCount(statsObj, moduleId)` et calcul direct de `totalMistakes` dans `getDashboardMetrics()` à partir des `stats` du module actif (au lieu du compteur scalaire `this.totalMistakesCount`).
  - Recalcul automatique de `this.totalMistakesCount` dans `loadState()` et `applyMergedState()` sur les questions appartenant réellement au module actif (`doesQuestionBelongToModule`), éliminant les fuites de fautes d'un autre module (ex: 669 fautes affichées sur Gynécologie non commencée).
  - Réutilisation de `_computeScopedMistakesCount()` dans `getModuleMistakesCount()`.
- **Correctif synchronisation Firebase (`src/services/firebaseSyncService.js`)** :
  - Dans `mergeStates()`, `totalMistakesCount` est désormais dérivé de la somme des `st.mistakes` de `merged.stats` au lieu d'un `Math.max(local, remote)` qui bloquait définitivement toute valeur contaminée à la hausse.
  - Dans `switchListeningModule()`, annulation explicite de `this.autoPushTimer` avant de basculer de module pour empêcher un push différé de l'ancien module d'écrire dans le nouveau.
- **Incrémentation de version** : passage de `1.8.1` (`versionCode 48`) à `1.8.2` (`versionCode 49`) dans `package.json`, `src/services/updateService.js`, `android/app/build.gradle`, `template.html` et `00-historique/MASTER_PRODUCT_TECHNICAL_CONTEXT.md`.
- **Déploiement** : bundles web (`index.html`, `src/app.bundle.js`, `dist/`) recompilés et `cap sync android` exécuté. Push vers `main` et tag `v1.8.2` pour déclencher Vercel et GitHub Actions (Release APK Android).
