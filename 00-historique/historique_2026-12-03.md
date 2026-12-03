# Historique des modifications — 2026-12-03

## 12:56 — Sauvegarde unifiée des Cas Cliniques dans l'historique de l'Arène (`#arena-history-nav`)
- **Sauvegarde en 1 seule entrée** : Lors de la validation globale d'un cas clinique (`validateAllClinicalSubQuestions()` dans `src/views/clinicalCaseView.js`), l'ensemble du cas clinique (toutes ses sous-questions, réponses utilisateur, évaluations et statut `isPreCleaned` éventuel) est désormais enregistré comme **1 seule entrée** (`type: 'clinical_case'`) dans `appState.answeredHistory` via `pushClinicalCaseToAnsweredHistory()` (`src/views/arenaView.js`).
- **Navigation séquentielle en mode Historique** : Ajout de `renderClinicalCaseHistoryView()` dans `src/views/clinicalCaseView.js` et adaptation de `navClinicalSequentialStep()`, `renderHistoryQuestion()`, `updateHistoryNavUI()`, `getEffectiveArenaQuestion()` (`src/state/appState.js`) et des raccourcis clavier `ArrowLeft`/`ArrowRight` (`src/app.js`). L'utilisateur peut naviguer entre toutes les sous-questions du cas clinique (`Précédent X/Y • Cas k/N`) en lecture seule avec corrections détaillées, explications officielles & IA, note de synthèse IA globale (`#arena-clinical-history-synthesis`), notes personnelles et Tuteur IA actif.
- **Build & Vérification** : Bundle reconstruit avec `node build-bundle.cjs` et syntaxe vérifiée (`node -c`) sans erreur.


## 12:58 — Intégration complète des Cas Cliniques & Navigation par flèches dans le Mode Concours Blanc (`src/views/examSimView.js`)
- **Cas cliniques complets (`buildExamSimQuestionSet`)** : Lors du tirage d'un examen blanc, les questions rattachées à un cas clinique ne sont plus tirées de manière isolée. `buildExamSimQuestionSet()` regroupe chaque cas clinique avec **toutes ses sous-questions dans l'ordre exact** (`1, 2, 3...`), même si le périmètre initial (ex. *Mes questions ratées*) ne contenait qu'une seule sous-question, et conserve les métadonnées `examSimState.caseMeta` (`caseNumber`, `subIndex`, `subTotal`, `startIndex`, `endIndex`).
- **Affichage & grille dédiée (`src/views/examSimView.js`, `src/style.css`)** : Les sous-questions d'un même cas clinique sont regroupées visuellement dans `#exam-sim-nav-grid` (`.exam-sim-nav-case-group` avec tag `Cas N`), et la carte question affiche le badge `Cas Clinique #N • k/M` ainsi qu'un sélecteur rapide de sous-questions (`.exam-sim-case-stepper`, `Q1`, `Q2`...) cliquable directement.
- **Navigation clavier (`ArrowLeft` / `ArrowRight`)** : Ajout de `examSimHandleKeydown()` sur `document` dans `initExamSimView()` pour naviguer entre toutes les questions et sous-questions de cas cliniques avec les flèches gauche/droite (tout en préservant les champs `textarea`/`input`/`select` et les modales superposées).
- **Tests & Build** : Ajout de `tests/examSimView.test.js` (2/2 tests passés) et reconstruction du bundle avec `node build-bundle.cjs`.


## 14:32 — Release v1.7.3 (versionCode 40)
- **Incrémentation de version** : `1.7.2` → `1.7.3` (`versionCode` `39` → `40`) dans `package.json`, `src/services/updateService.js`, `android/app/build.gradle`, `template.html` et `00-historique/MASTER_PRODUCT_TECHNICAL_CONTEXT.md`.
- **Contenu de la release** :
  - Sauvegarde unifiée des Cas Cliniques en 1 seule entrée dans l'historique de l'Arène (`#arena-history-nav`) avec navigation séquentielle en lecture seule et note de synthèse IA globale.
  - Intégration complète des Cas Cliniques dans le Mode Concours Blanc (`buildExamSimQuestionSet`, grille dédiée par cas, stepper rapide `Q1..Qn`, et navigation clavier `ArrowLeft`/`ArrowRight`), accompagnée des tests unitaires `tests/examSimView.test.js`.
- **Déploiement** : Compilation du bundle de production (`node build-bundle.cjs`), synchronisation Capacitor (`npx cap sync android`), build APK local et publication sur GitHub (`main` + tag `v1.7.3`) pour déclencher Vercel et GitHub Actions Release.


## 20:24 — Repositionnement en haut des flèches de navigation des sous-questions cliniques (`#arena-clinical-sequential-stepper`)
- **Placement en haut de la zone question (`src/views/clinicalCaseView.js`)** : Extraction du helper partagé `ensureClinicalSequentialStepper(labelText, curNum, total)` utilisé par `updateSequentialActionButtons()` et `renderClinicalCaseHistoryView()`. La barre de navigation (`Précédente` / compteur / `Suivante`) est désormais insérée en haut juste avant `#arena-subquestion-badge` (ou `#arena-question-text` en repli) au lieu d'être placée tout en bas avant `#arena-default-actions`.
- **Build & Vérification** : Bundle reconstruit avec `node build-bundle.cjs` et syntaxe JS vérifiée (`node -c src/app.bundle.js`, `node -c src/views/clinicalCaseView.js`).



## 20:59 — Gestes Rapides Souris / Tactile (Double-appui option + Double-clic Navigation)
- **Nouveau module `src/utils/quickGestures.js`** :
  - `createDoubleTapTracker()` : détecteur unifié souris + tactile (`maxDelayMs`, `maxDistPx`) indépendant du `dblclick` natif.
  - `initQuickGestures()` & `resolveQuickGestureContext()` : navigation rapide **Double clic droit = Suivant** (avec suppression ciblée du menu contextuel du navigateur) et **Double clic gauche = Précédent** dans tous les écrans de correction et navigation : Arène après validation, `#modal-error`, Historique des 5 derniers QCM, Cas Clinique Séquentiel évalué, `#modal-clinical-case-summary` (Suivant) et `#modal-exam-sim` actif (en dehors des options `.exam-sim-option-item`).
  - Exclusions strictes (`isGestureExcludedTarget`) protégeant boutons, liens, champs texte, Tuteur IA (`#arena-ai-chatbox`), mémo personnel, iconographie et la bulle de traduction (`isSelectionTranslatePopoverOpen()`).
- **Double-appui sur une option (`src/views/arenaView.js`)** :
  - `renderOptionsList()` intègre `ensureOptionSelected()` : un double-appui rapide sur une proposition la garde cochée (même si elle était déjà sélectionnée, sans la désélectionner) et lance immédiatement `handleSubmitQcm()` (Arène standard & Cas Clinique Séquentiel).
  - Ajout de `navigateToDistinctPreviousQuestion()` pour sauter la question fraîchement validée (`answeredHistory[0]`) et afficher directement la question précédente distincte (`answeredHistory[1]`).
- **Paramètre On/Off, Sauvegarde v3 & Sync Cloud** :
  - Ajout de `isQuickGesturesEnabled()` / `setQuickGesturesEnabled()` (`src/state/appState.js`), du toggle `#btn-toggle-quick-gestures` dans `#modal-settings` et de l'aide dans `#modal-shortcuts` (`template.html`, `src/views/dashboardView.js`, `src/app.js`), de l'inclusion dans la sauvegarde v3 (`src/services/queueEngine.js`) et de la sync Firestore (`src/services/firebaseSyncService.js`).
- **Build & Tests (`tests/quickGestures.test.js`)** :
  - Ajout de `src/utils/quickGestures.js` dans `build-bundle.cjs`, reconstruction du bundle (`node build-bundle.cjs`), vérification syntaxique (`node -c`) et passage à **92/92 tests réussis** (`npm test`).



## 21:03 — Release v1.7.4 (versionCode 41)
- **Incrémentation de version** : `1.7.3` → `1.7.4` (`versionCode` `40` → `41`) dans `package.json`, `src/services/updateService.js`, `android/app/build.gradle`, `template.html` et `00-historique/MASTER_PRODUCT_TECHNICAL_CONTEXT.md`.
- **Contenu de la release** :
  - Repositionnement en haut de `#arena-clinical-sequential-stepper` (`Précédente` / `Suivante`) dans les cas cliniques séquentiels et en révision d'historique.
  - **Gestes Rapides Souris / Tactile** (`src/utils/quickGestures.js`) : double-appui rapide sur une option pour la sélectionner et valider immédiatement (`handleSubmitQcm()`), et en correction / `#modal-error` / historique / cas clinique séquentiel / Concours Blanc actif : **double clic droit** = Suivant et **double clic gauche** = Précédent distinct, avec réglage On/Off dans Paramètres, backup v3 et sync Firestore.
- **Déploiement** : Compilation du bundle (`node build-bundle.cjs`), synchronisation Capacitor (`npx cap sync android`), build APK local (`build-apk.bat`), validation (`node -c` + `npm test` 92/92) et publication sur GitHub (`main` + tag `v1.7.4`) pour Vercel & GitHub Actions Release.



## 21:13 — Inversion Double Clic Gauche (Suivant) / Double Clic Droit (Précédent)
- **Mise à jour `src/utils/quickGestures.js`** : inversion des actions de navigation en mode correction, `#modal-error`, historique, cas clinique séquentiel évalué, `#modal-clinical-case-summary` et Concours Blanc actif : **double clic gauche** déclenche `ctx.next()` (Suivant) et **double clic droit** déclenche `ctx.prev()` (Précédent).
- **UI & Documentation** : mise à jour des libellés dans `#modal-settings` et `#modal-shortcuts` (`template.html`) ainsi que dans `00-historique/MASTER_PRODUCT_TECHNICAL_CONTEXT.md`.
- **Tests & Build** : ajout d'un test dédié dans `tests/quickGestures.test.js`, reconstruction du bundle (`node build-bundle.cjs`) et exécution complète de `npm test`.



## 21:18 — Correction gestes rapides sur les zones de texte (sélection de mot au double-clic)
- **Correctif `src/views/arenaView.js`** : dans `renderOptionsList()`, la détection de double-appui sur une option (`optionTapTracker` à `480 ms` + `e.detail === 2`, hors glissé `> 8 px`) est désormais évaluée **avant** la garde `hasActiveTextSelection()`, ce qui permet au double-clic sur le texte d'une proposition (`.option-text`) de fonctionner exactement comme sur l'espace vide, tout en préservant le surlignage glissé pour le traducteur. Ajout de `e.stopPropagation()` pour empêcher le 2e clic de passer instantanément la correction juste après la soumission.
- **Correctif `src/utils/quickGestures.js`** : ajout du suivi `pointerdown`/`mousedown` pour distinguer un clic-glissé (`> 8 px`, réservé au traducteur au surlignage) d'un double-clic sur un mot (`≤ 8 px`), alignement des seuils à `480 ms` / `36 px`, prise en charge de `e.detail === 2`, et suppression du blocage lié à l'ancien état ouvert du popover de traduction (seul le clic *dans* `.selection-translate-popover` reste exclu).
- **Tests & Build** : ajout des assertions anti-glissé et `detail === 2` dans `tests/quickGestures.test.js`, reconstruction du bundle (`node build-bundle.cjs`) et validation complète (`npm test`).



## 21:21 — Priorité stricte à la sélection de texte sur les gestes rapides
- **`src/views/arenaView.js` & `src/utils/quickGestures.js`** : restauration de la garde `if (hasActiveTextSelection())` **avant** toute détection de double-appui ou double-clic (`click` et `contextmenu`) et suppression de l'effacement automatique de sélection (`clearSelectionSilently`). Lorsqu'un utilisateur double-clique sur un mot dans un texte, le mot reste sélectionné (traducteur au surlignage + menu contextuel natif Copier disponibles) et les gestes rapides ne se déclenchent que hors sélection de texte (espaces vides / zones non sélectionnables).
- **Tests & Build** : ajout d'une assertion dédiée dans `tests/quickGestures.test.js`, reconstruction du bundle (`node build-bundle.cjs`), vérification syntaxique (`node -c`) et exécution complète de `npm test`.



## 21:25 — Sélection de texte prioritaire généralisée partout (Arène corrigée, Cas cliniques & Concours Blanc)
- **Suppression des `pointer-events: none` bloquants sur les options corrigées** :
  - `src/views/arenaView.js` (`handleAnswerSuccess`, `handleAnswerFailure`) & `src/views/clinicalCaseView.js` (`verifySequentialSubQuestion`, `renderClinicalSequentialView`, `teardownClinicalRunView`) : remplacement de `optionsContainer.style.pointerEvents = 'none'` par la classe `.is-answered-readonly` et le garde-fou `isActiveArenaQuestionLocked()` dans `renderOptionsList()`, permettant de double-cliquer / surligner le texte des propositions même après validation tout en gardant les clics sur l'espace vide disponibles pour les gestes rapides.
  - `src/style.css` : suppression de `pointer-events: none` sur `.clinical-card.is-pre-cleaned .clinical-card-opt-item`, ajout de `.options-list.is-answered-readonly` / `.option-item.read-only` et `user-select: text` sur `.clinical-card-opt-text`.
- **Garde `hasActiveTextSelection()` sur tous les `contextmenu`** :
  - Ajout de `if (hasActiveTextSelection()) return;` avant `e.preventDefault()` dans `src/views/arenaView.js` (`.option-item`), `src/views/clinicalCaseView.js` (`[data-clinical-opt="true"]`) et `src/views/examSimView.js` (`[data-exam-action="toggle-opt"]`) afin que le clic droit sur un texte sélectionné conserve le menu natif Copier partout.
- **Build & Validation** : reconstruction du bundle (`node build-bundle.cjs`), vérification syntaxique (`node -c`) et exécution complète de `npm test`.


## 21:32 — Extraction JSON Personnalisée du Carnet de Raisonnement IA (`#btn-open-notebook-export` & `#modal-notebook-export`)
- **Nouveau service `src/services/notebookExport.js`** :
  - `collectModuleNotebookSnapshot(moduleId)` & `getAvailableExportCatalog()` : agrégation multi-modules des fiches du Carnet (`queueEngine.getReasoningNotes(moduleId)`), avec hydratation exacte des métadonnées (`stats`, `flaggedQuestions`, `personalNotes`) depuis `localStorage` pour les modules non actifs.
  - `buildNotebookExportPayload(selection)` : filtrage combiné multi-modules, multi-cours (clé `moduleId::chapterTitle` anti-collision), statuts (`all`, `unmastered`, `mastered`, `no-ai`, `flagged`) et types (`qcm`, `croq`, `clinical_case`), générant un fichier JSON structuré (`schema: pediadrill.notebook.export.v1`, `summary`, `modules -> chapters -> questions -> attempts`).
  - `downloadNotebookJsonFile(payload)` : téléchargement direct via `Blob` + URL temporaire révoquée proprement.
- **UI & Modale accessible (`template.html`, `src/views/notebookView.js`, `src/style.css`)** :
  - Ajout du bouton `#btn-open-notebook-export` dans `.notebook-top-bar` à côté de `#notebook-module-nav`.
  - Ajout de la modale `#modal-notebook-export` (gérée via `openModal`/`closeModal`) avec cases à cocher multi-modules & multi-cours, recherche de cours, boutons *Tout cocher / Tout décocher*, pilules de statut/type et compteur dynamique en temps réel avant téléchargement.
- **Bundle & Tests (`tests/notebookExport.test.js`)** :
  - Ajout de `src/services/notebookExport.js` dans `build-bundle.cjs`, reconstruction du bundle (`node build-bundle.cjs`) et passage de **95/95 tests** (`npm test`).



## 21:54 — Release v1.7.5 (versionCode 42)
- **Incrémentation de version** : `1.7.4` → `1.7.5` (`versionCode` `41` → `42`) dans `package.json`, `src/services/updateService.js`, `android/app/build.gradle`, `template.html` et `00-historique/MASTER_PRODUCT_TECHNICAL_CONTEXT.md`.
- **Contenu de la release** :
  - **Gestes rapides & sélection de texte** (`src/utils/quickGestures.js`, `src/views/arenaView.js`, `src/views/clinicalCaseView.js`, `src/views/examSimView.js`, `src/style.css`) : inversion double clic gauche (Suivant) / double clic droit (Précédent), priorité stricte à la sélection de texte (`hasActiveTextSelection()`), et suppression des `pointer-events: none` bloquants sur les options corrigées.
  - **Extraction JSON personnalisée du Carnet de Raisonnement IA** (`src/services/notebookExport.js`, `src/views/notebookView.js`, `#modal-notebook-export`) : export multi-modules, multi-cours, filtré par statuts et types avec compteur temps réel et tests unitaires (`tests/notebookExport.test.js`).
- **Déploiement** : Compilation du bundle (`node build-bundle.cjs`), synchronisation Capacitor (`npx cap sync android`), build APK local (`build-apk.bat`), validation (`node -c` + `npm test`) et publication sur GitHub (`main` + tag `v1.7.5`) pour Vercel & GitHub Actions Release.
