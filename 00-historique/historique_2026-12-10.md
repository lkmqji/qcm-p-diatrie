# Historique des modifications — 2026-12-10

## [18:12 CET] Intégration complète du module Gynécologie - Obstétrique (`gynecologie_5`)
- **Normalisation des données (`build-gyneco-data.cjs`)** :
  - Conversion des 43 fichiers JSON de `qcm-gényco/` vers `src/data/gyneco_chapters.{json,js}` et `src/data/gyneco_questions.{json,js}` (**43 chapitres**, **2 470 questions** dont **16 CROQ**, **861 cas cliniques** et **493 médias**).
  - Nettoyage strict des balises HTML brutes, entités `&nbsp;`, caractères de contrôle ASCII, valeurs `"null"`, normalisation `QROC -> CROQ` et déduplication des 3 options contradictoires sources.
  - Attribution du préfixe UID `gyneco_` avec `id: "gynecologie_5"`.
- **Catalogue, Services & État** :
  - Activation de `gynecologie_5` (`available: true`, `courses: 43`, `qcm: 2470`, `uidPrefix: "gyneco_"`) et mise à jour des totaux de 5ème année (`212` cours, `10 068` QCM) dans `src/services/moduleCatalog.js`.
  - Support complet dans `src/state/appState.js`, `src/services/queueEngine.js`, `src/services/notebookExport.js`, `src/services/lessonTracker.js`, `src/utils/selectionTranslator.js` et contexte IA Gynécologie-Obstétrique dédié dans `src/services/gemini.js`.
- **Interface, Styles & Bundle** :
  - Mise à jour de `src/views/arenaView.js`, `src/views/lessonView.js`, `src/views/notebookView.js`, `src/style.css` (`.session-module-pill.mod-gyneco`) et `template.html` (filtres de couverture & suivi de cours).
  - Embarquement direct de `gyneco_chapters.js` et `gyneco_questions.js` dans `index.html` et `dist/index.html` via `build-bundle.cjs`.
- **Validation** :
  - Extension de `tests/dataIntegrity.test.js` aux 3 banques (Pédiatrie, Psychiatrie, Gynécologie) ; suite complète `npm test` validée à **98/98 tests passés**.

## [18:15 CET] Release v1.8.0 (versionCode 47) — Déploiement Vercel & GitHub Release
- **Versionning** : Incrémentation vers `v1.8.0` (`versionCode 47`) dans `package.json`, `src/services/updateService.js`, `android/app/build.gradle`, `template.html` et `MASTER_PRODUCT_TECHNICAL_CONTEXT.md`.
- **Contenu de la release** : Intégration complète du module Gynécologie - Obstétrique (`gynecologie_5`, 43 cours, 2 470 QCM/CROQ) avec parité totale Pédiatrie/Psychiatrie.
- **Déploiements** : Synchronisation Capacitor Android, compilation APK locale, push `main` (Vercel) et push tag `v1.8.0` (GitHub Actions Release APK).
