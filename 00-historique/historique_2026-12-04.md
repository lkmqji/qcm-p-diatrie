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

## 18:59 — Optimisation chirurgicale du double-clic « Suivant » vs sélection stricte sur les glyphes de texte (`selectionTranslator` & `quickGestures`)
- **Diagnostic `/browser` en conditions réelles** :
  1. En mode correction (`arena-correction` et `clinical-sequential-correction`), `.option-item` était resté dans `extraExcluded`, bloquant le double-clic « Suivant » sur les cartes d'options corrigées (`.option-item.correct-highlight`).
  2. Les éléments `.option-text` / `.clinical-card-opt-text` (`flex: 1`) et les blocs de texte occupaient 100 % de la largeur disponible : un clic ou double-clic dans le vide à côté du texte (droite d'une option ou d'une ligne courte, en-tête `.clinical-case-header`, `.arena-explanation-header`, espace entre `.options-list` et `#arena-success-banner`, padding de `.question-container`) accrochait le mot voisin au `mousedown`, activait `hasActiveTextSelection()` et ouvrait faussement `.selection-translate-popover` (parfois même sur la question suivante après remplacement du DOM).
- **Optimisations appliquées** :
  - `src/utils/selectionTranslator.js` :
    - Ajout de `isPointStrictlyOverTextGlyph(clientX, clientY, target)` (hit-test exact sur les `DOMRect` des glyphes non blancs via `Range.getClientRects()` avec rognage des espaces de début/fin) et `clearBrowserTextSelection()`.
    - Écouteur `mousedown` en capture : si le clic dans une zone médicale démarre hors des glyphes de texte (`!onGlyph`), `e.preventDefault()` + nettoyage immédiat de la sélection afin qu'aucune sélection parasite ni bulle de traduction ne puisse naître en cliquant à proximité du texte, tout en préservant à 100 % la sélection directe sur les mots (double-clic ou surlignage glissé).
    - `closeSelectionTranslatePopover({ clearSelection: true })` annule désormais les timers `pointerUpTimer` (20 ms) et `selectionDebounceTimer` (340 ms), vide la sélection navigateur et applique une garde anti-fantôme de 160 ms lors des transitions de questions.
  - `src/utils/quickGestures.js` :
    - Retrait de `.option-item` de `extraExcluded` une fois la question corrigée (`arena-correction` et `clinical-sequential-correction`), conservé uniquement avant validation (`arena-question` et `clinical-sequential`).
    - Appel systématique à `closeSelectionTranslatePopover({ clearSelection: true })` lors des gestes `next` / `prev` (idem dans `arenaView.js` et `clinicalCaseView.js` au double-appui de validation).
  - `src/style.css` :
    - `.option-text` et `.clinical-card-opt-text` passés en `flex: 0 1 auto` avec `margin-left: auto` sur `.btn-option-eliminate` ; `user-select: none` sur `.clinical-case-header`, `.arena-explanation-header`, `.arena-success-banner`, `.option-letter`, `.clinical-card-opt-letter` et `.option-status-badge`.
- **Vérification `/browser` & Tests unitaires** :
  - Vérification E2E live (`/browser` sur `http://127.0.0.1:4173/`) : **5/5 scénarios validés** (avant réponse sur `.option-item`, en correction sur `.option-item.correct-highlight` et toutes les zones vides/interlignes/en-têtes, cas clinique séquentiel, et sélection directe sur un mot médical ouvrant bien la traduction).
  - `node --test tests/*.test.js` : **96/96 tests réussis** (8 suites).

## 19:10 — Release v1.7.7 (versionCode 44)
- **Version** : `v1.7.7` (`versionCode 44`).
- **Contenu** : Sélection stricte sur glyphes de texte (`isPointStrictlyOverTextGlyph`), suppression des popups/sélections fantômes aux transitions (`closeSelectionTranslatePopover({ clearSelection: true })`), et réactivation du double-clic « Suivant » sur `.option-item` en mode correction (`arena-correction` et `clinical-sequential-correction`).
- **Déploiement** : `node build-bundle.cjs`, `cap sync android`, `build-apk.bat`, commit & tag `v1.7.7` poussés vers GitHub (Vercel + GitHub Actions Release).
