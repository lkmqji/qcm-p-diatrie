# Historique des modifications — 2026-12-11

## 09:01 — Raccourcis de modules du Dashboard en grille 2 colonnes compacte
- **Périmètre** : `src/views/dashboardView.js`, `src/style.css`, et régénération du bundle (`node build-bundle.cjs`).
- **Modifications effectuées** :
  - `src/views/dashboardView.js` (`renderDashboardExamBanner`, `COMPACT_MODULE_LABELS`, `getCompactModuleLabel`) : affichage de **tous les modules de l'année sélectionnée** (ex. les 6 modules de 5ème année) au lieu des seuls modules disponibles ; utilisation de libellés courts compacts (*Pédiatrie*, *Locomoteur*, *Gynéco-Obst.*, *Uro-Néphro*, *Endocrino*, *Psychiatrie*) avec titre complet dans l'infobulle `title` ; désactivation des modules non encore disponibles (`disabled`, `aria-disabled="true"`, classe `.is-unavailable`).
  - `src/style.css` (`.dashboard-module-pills`, `.dash-mod-pill`, `.module-header-right`, média queries mobile) : passage à une grille **2 colonnes** (`grid-template-columns: repeat(2, minmax(0, 1fr))`) sur desktop et mobile, réduction de la taille des pilules (`padding: 4px 10px`, `font-size: 0.7rem`, `min-height: 28px` sur tactile/mobile), et ajout du style grisé non cliquable pour `.dash-mod-pill.is-unavailable, .dash-mod-pill:disabled` (thèmes sombre et clair).
- **Vérifications** :
  - `node build-bundle.cjs` : succès (mise à jour de `src/app.bundle.js`, `index.html`, `dist/`).
  - `node -c src/views/dashboardView.js` et `node -c src/app.bundle.js` : OK.
  - `node --test tests/*.test.js` : **98/98 tests passés** (8 suites, 0 échec).

## 12:10 — Release v1.8.1 (versionCode 48)
- **Version** : `1.8.0` → `1.8.1` (`versionCode` `47` → `48`) dans `package.json`, `src/services/updateService.js`, `android/app/build.gradle`, `template.html` et `00-historique/MASTER_PRODUCT_TECHNICAL_CONTEXT.md`.
- **Contenu de la release** : Raccourcis de modules du Dashboard en grille 2 colonnes compacte affichant tous les modules de l'année sélectionnée (noms courts compacts, modules non disponibles grisés et désactivés).
- **Déploiements** : Push sur `origin main` (déploiement Vercel) et tag `v1.8.1` (GitHub Actions Release Android APK).
