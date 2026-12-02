# Historique des modifications — 2026-12-02

## 2026-12-02 17:37 CET — Release v1.7.2 (versionCode 39)
- **Versionning** : Incrémentation vers `v1.7.2` / `versionCode 39` (`package.json`, `src/services/updateService.js`, `android/app/build.gradle`, `template.html`, `sw.js`, `MASTER_PRODUCT_TECHNICAL_CONTEXT.md`).
- **Contenu principal** :
  - Focus et défilement automatique vers la première sous-question à nettoyer (`focusClinicalScrollCard(startIndex)`) lors du lancement via `#clinical-uncleaned-badge` en mode Scroll.
  - Surbrillance visuelle `.clinical-card.is-active-step` lors de la navigation par flèches clavier (`◀` / `▶`) entre sous-questions en mode Scroll.
  - Test automatisé de navigation clavier (`ArrowLeft` / `ArrowRight`) après `startClinicalUncleanedRun()` dans `tests/bundleAndViews.test.js`.
- **Déploiement** : Compilation du bundle (`node build-bundle.cjs`), synchronisation Capacitor Android (`npx cap sync android`), build APK local (`build-apk.bat`) et push `main` + tag `v1.7.2` sur GitHub (Vercel + GitHub Actions Release).
