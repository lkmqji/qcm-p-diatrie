# Historique des modifications — 2026-12-04

## 14:19 — Extension des gestes rapides aux cas cliniques (déroulant & séquentiel avant évaluation) et à la navigation arrière avant réponse
- **Problèmes corrigés** :
  1. Lors du lancement d'un cas clinique (notamment via `#clinical-uncleaned-badge` « à nettoyer »), les gestes rapides ne fonctionnaient ni en mode Déroulant (`scroll`) ni en mode Séquentiel tant que la sous-question courante n'était pas encore évaluée.
  2. Sur l'écran de question en Arène avant validation, il était impossible de revenir à la question précédente par geste rapide.
- **Modifications effectuées** :
  - `src/utils/quickGestures.js` (`resolveQuickGestureContext`) :
    - Ajout des contextes `clinical-scroll` (navigation `navClinicalScrollStep(±1)`, exclusion de `[data-clinical-opt="true"]`), `clinical-sequential` avant évaluation (`navClinicalSequentialStep(±1)`, exclusion de `.option-item`), et `arena-question` avant réponse (`prev: navigateToDistinctPreviousQuestion`, `next: null`, exclusion de `.option-item`).
    - Exclusion explicite de `.option-item` en mode `arena-correction` et `clinical-sequential-correction`.
  - `src/views/clinicalCaseView.js` :
    - Ajout du double-appui / double-clic rapide (`createDoubleTapTracker` + `e.detail === 2`) sur `[data-clinical-opt="true"]` en mode Déroulant (`scroll`) pour sélectionner l'option (`ensureClinicalScrollOptionSelected`) et valider la carte (`validateClinicalCardSubQuestion(qIdx)`), avec `e.stopPropagation()` sur le double-tap et sur `contextmenu` des options.
    - Factorisation de la logique de sélection/désélection dans `updateClinicalScrollOptionSelection`.
  - `tests/quickGestures.test.js` : mise à jour des assertions pour couvrir `arena-question`, `clinical-sequential` avant évaluation et `clinical-scroll`.
  - `node build-bundle.cjs` : reconstruction de `src/app.bundle.js`, `index.html` et `dist/`.
- **Tests & Vérifications** :
  - `node --test tests/*.test.js` : **95/95 tests réussis** (8 suites).
  - `node -c` sur `src/utils/quickGestures.js`, `src/views/clinicalCaseView.js` et `src/app.bundle.js` : aucune erreur de syntaxe.

## 14:20 — Release v1.7.6 (versionCode 43)
- **Version** : `v1.7.6` (`versionCode 43`).
- **Contenu** : Extension des gestes rapides aux cas cliniques (mode Déroulant `scroll` avec double-clic option pour valider + navigation `navClinicalScrollStep`, mode Séquentiel avant évaluation) et navigation arrière par geste rapide en Arène avant réponse (`arena-question`).
- **Déploiement** : `node build-bundle.cjs`, `cap sync android`, `build-apk.bat`, commit & tag `v1.7.6` poussés vers GitHub (Vercel + GitHub Actions Release).
