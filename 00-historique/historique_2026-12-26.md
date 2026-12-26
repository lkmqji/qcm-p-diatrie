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

## 12:14 — Correctif d'affichage mobile portrait de la liste des chapitres (`#modal-chapters`)
- **Cause du problème sur portrait mobile** :
  - `.chapter-select-item` n'avait pas `flex-shrink: 0`, ce qui permettait à Flexbox de compresser verticalement chaque carte jusqu'à `min-height: 44px` lorsque le titre et la barre de progression passaient sur plusieurs lignes.
  - `.chapters-list` (`#chapters-checkboxes-container`) utilisait une hauteur maximale fixe (`48dvh`) dans un `.modal-content` lui-même scrollable (`overflow-y: auto`), provoquant un double scroll et une perte de hauteur utile.
  - Le bouton `#btn-apply-chapters` utilisait `position: sticky` avec une ombre sombre pensée pour le thème dark.
- **Corrections apportées** :
  - `src/views/notebookView.js` : remplacement des styles inline internes d'un item de chapitre par des classes CSS dédiées (`.chapter-item-checkbox`, `.chapter-item-body`, `.chapter-item-title`, `.chapter-item-meta`, `.chapter-progress-track`, `.chapter-progress-fill`).
  - `src/style.css` :
    - `#modal-chapters .modal-content` passe en `overflow: hidden` avec `flex-shrink: 0` sur l'en-tête, la barre de recherche, les présélections et le bouton de validation.
    - `.chapters-list` passe en `flex: 1 1 auto; min-height: 0; overflow-y: auto; -webkit-overflow-scrolling: touch; overscroll-behavior: contain;` (avec `max-height: none` en portrait mobile) pour exploiter tout l'espace vertical disponible et s'adapter proprement au clavier virtuel.
    - `.chapter-select-item` reçoit `flex-shrink: 0; width: 100%; box-sizing: border-box;` et un alignement `flex-start` sur mobile portrait avec retour à la ligne propre (`overflow-wrap: anywhere; word-break: break-word;`).
    - `#modal-chapters #btn-apply-chapters` passe en `position: static; box-shadow: none; flex-shrink: 0;` en portrait mobile.
    - Adaptation thème clair pour `.chapter-progress-track`.
- **Recompilation & vérification** : `node build-bundle.cjs` et vérifications syntaxiques `node -c` exécutés avec succès.

## 12:19 — Release v1.8.3 (versionCode 50) : Correctif affichage mobile portrait des chapitres
- **Incrémentation de version** : passage de `1.8.2` (`versionCode 49`) à `1.8.3` (`versionCode 50`) dans `package.json`, `src/services/updateService.js`, `android/app/build.gradle`, `template.html` et `00-historique/MASTER_PRODUCT_TECHNICAL_CONTEXT.md`.
- **Contenu de la release** : correctif complet de l'affichage de `#modal-chapters > #chapters-checkboxes-container` (`.chapters-list`) sur écrans portrait mobiles (items non compressibles, scroll unique fluide, alignement `flex-start`, bouton `Valider la sélection` non superposé).
- **Déploiement** : bundles web (`index.html`, `src/app.bundle.js`, `dist/`, `sw.js` `pedia-drill-v1.8.3`) recompilés et `cap sync android` exécuté. Push vers `main` et tag `v1.8.3` pour déclencher Vercel et GitHub Actions (Release APK Android).
