# Historique des modifications — 2026-12-01

## 2026-12-01 09:35 CET — Refonte 360° de PédiaDrill : Sécurité, Fiabilité SRS/Sync, Nouvelles Fonctionnalités Concours, UI/A11y, PWA Offline & Suite de Tests

### 1. Cœur Métier, Sécurité & Synchronisation Cloud (`src/services/`, `src/state/appState.js`, `src/utils/`, `api/ping.js`)
- **Sécurité XSS & URLs (`src/utils/formatters.js`, `src/views/arenaView.js`, `src/views/clinicalCaseView.js`, `src/services/updateService.js`)** :
  - Ajout de `sanitizeUrl()` bloquant strictement les schémas dangereux (`javascript:`, `vbscript:`, `file:`, `blob:`, `data:text/html`, `data:image/svg+xml`, `//evil.com`), autorisant les images base64 raster uniquement sur opt-in et vérifiant les hôtes HTTPS autorisés (notamment GitHub pour les APK).
  - Suppression totale des gestionnaires `onclick`/`oninput` générés en ligne dans toutes les vues au profit d'attributs `data-*` et d'écouteurs délégués sécurisés.
  - Préservation des termes médicaux en camelCase (`IgA`, `HbA1c`, `NaCl`, `pH`, `mEq`, `DiGeorge`, `MacConkey`, `McBurney`, `PédiaDrill`, `UpToDate`) et des URLs dans `formatMedicalContent()`, avec nettoyage des caractères de contrôle ASCII.
- **Service Gemini IA (`src/services/gemini.js`)** :
  - Transmission de la clé API exclusivement via l'en-tête HTTP `x-goog-api-key` (suppression de `?key=` dans l'URL).
  - Épuration de `MODEL_CASCADE` vers les 4 modèles Flash valides (`gemini-3-flash-preview`, `gemini-2.5-flash`, `gemini-flash-lite-latest`, `gemini-2.5-flash-lite`), bascule immédiate sur `404`, réinitialisation des quarantaines dans `setApiKey()`, protection des JSON `evaluateCroq` (`responseMimeType: 'application/json'` et `skipLatexClean: true`), durcissement de `localEvaluateCroq()` (rejet des faux positifs sur sous-chaînes génériques de 3 lettres) et plafonnement de `callLogs` à 100 entrées.
- **Moteur SRS & Sauvegarde (`src/services/queueEngine.js`, `src/services/storageScope.js`, `src/services/moduleCatalog.js`)** :
  - Correction de `getCurrentQuestion()` pour empêcher tout faux écran de victoire lorsque plus de 50 % des cartes en tête sont maîtrisées, mises en sommeil ou orphelines.
  - Correction de `handleSuccess()` et `handleFailure()` pour retirer la question par `uid` même si la file a bougé, remise à `st.done = false` en cas d'échec, décrémentation correcte du curseur lors du snooze, préservation complète de la file et des horodatages dans `switchModule()`, et garde-fou `slimNote()` pour les scores vides ou `NaN`.
  - Résolution dynamique des modules par `uidPrefix` pour les 46 modules du cursus, calcul de compte à rebours `getExamCountdown()` insensible aux changements d'heure (DST) et énumération complète des clés locales par module dans `storageScope.js`.
- **Synchronisation Firestore (`src/services/firebaseSyncService.js`)** :
  - Correction de la corruption inter-modules lors d'un basculement distant pendant `pullFromFirestore()` en relisant le module actif après la synchronisation profil et en utilisant `mergeHistoryForModule` / `mergeFirstPassRecordsForModule`.
  - Attachement systématique des sentinelles `FieldValue.serverTimestamp()` **après** `sanitizeForFirestore()`, réparation du lecteur de notes héritées (`fetchLegacyPediaNotes`), sérialisation des écritures (`_pendingPush`) avec filtrage anti-écho `lastWriteId`, préservation de `cursor = 0` et des décrémentations au plafond `target === 10` dans `mergeStates()`, synchronisation des favoris/notes personnelles/préférences d'affichage, et synchronisation des clés API Gemini rendue **opt-in** par défaut (`pedia_sync_gemini_keys`).
- **Suivi Analytique & Chronomètre (`src/services/studyTracker.js`, `src/services/lessonTracker.js`, `src/services/translateService.js`, `src/services/updateService.js`)** :
  - Arithmétique calendaire insensible aux changements d'heure (DST) pour les streaks et plages personnalisées, invariant `totalQuestions = correctAnswers + wrongAnswers` dans `mergeHistory()`, méthode `getDayRecord()` strictement en lecture seule, prise en charge de l'objectif quotidien personnalisé et du paramètre `explicitDurationSeconds` (répartition du temps des cas cliniques).
  - Chronomètre global de cours conservé lors des changements de module, stockage des sessions dans la partition du module d'origine, protection anti-résurrection des chronomètres distants obsolètes, tombstones de suppression (`deletedSessionIds`) et isolation des synthèses par clé `${moduleId}::${lessonName}`.
  - Préservation des sauts de paragraphe (`\n\n`) dans `translateWithGoogle()`, suppression de l'en-tête interdit `User-Agent` et ajout d'un timeout 10 s dans `updateService.js`, et en-tête `Cache-Control: no-store` dans `api/ping.js`.

### 2. Nouvelles Fonctionnalités Produit & Pédagogie Médicale
- **Modes d'Entraînement Ciblés (`#dashboard-drill-modes`)** : Lancement direct en 1 clic sur *Tout*, *Mes fautes*, *À revoir (Favoris)*, *Cas cliniques*, *CROQ* ou *Jamais vues* avec compteurs en direct (`getDrillModeCounts()`) et bouton principal dynamique.
- **Recherche Globale dans la Banque (`src/views/searchBankView.js`, raccourci `Ctrl+K`)** : Recherche instantanée insensible aux accents sur toute la banque active, filtres combinés (cours, type, statut), révélation anti-spoiler de la correction et des médias, mise en favori et lancement d'une série ciblée (`customUids`) sur une question ou l'ensemble des résultats filtrés.
- **Mode Concours Blanc Chronométré (`src/views/examSimView.js`)** : Épreuve blanche paramétrable (nombre de questions, durée, périmètre), minuteur temps réel avec alertes visuelles et soumission automatique à `00:00`, grille de navigation interactive, élimination de distracteurs, correction locale des CROQ, note sur `/20`, bilan par cours du plus faible au plus fort et envoi des erreurs en 1 clic vers le Carnet et la répétition espacée.
- **Ergonomie Examen dans l'Arène & les Cas Cliniques (`src/views/arenaView.js`, `src/views/clinicalCaseView.js`)** :
  - Barrage des distracteurs (bouton `✕` ou clic droit), badges textuels explicites (`✓ VRAIE` / `✗ Votre choix`), compteur HUD de session en direct, mise en favori (`F`), mode Focus / Zen (`Z`, sortie automatique hors Arène), bloc de **Perle clinique personnelle** auto-enregistrée par question et bouton **2e tour / Réinitialisation** sur l'écran de victoire.
  - Verrou anti-double-soumission sur la validation des cas cliniques et enregistrement précis de toutes les sous-questions évaluées dans `StudyTracker`.
- **Carnet de Raisonnement Actif & Sélecteur de Chapitres (`src/views/notebookView.js`)** : Filtres rapides par statut (*Toutes*, *À retravailler*, *Maîtrisées*, *Sans analyse IA*, *Favoris*), bouton d'effacement de recherche, actions directes par fiche (*Driller*, *Analyser/Régénérer IA*, *Supprimer* avec confirmation dangereuse, note personnelle éditable), drill direct par cours, et sélecteur de chapitres enrichi du taux de maîtrise, barre de progression et raccourcis *Non finis* / *Avec fautes*.
- **Statistiques Actionnables & Suivi Cours (`src/views/statsView.js`, `src/views/lessonView.js`)** : Tri des cours (plus faibles d'abord, fautes, maîtrisés, A–Z), boutons 1-clic *Driller* et *Fautes* sur chaque cours, graphiques SVG proportionnels et heatmap cliquables avec zone de lecture tactile `#stats-chart-readout`, chronomètre économe en batterie (0 intervalle inactif/en pause/onglet masqué) et matrice de couverture enrichie du % de maîtrise QCM (alerte *« Cours vu • 0% QCM »*).
- **Sauvegarde/Restauration Locale Complète v3, Onboarding & Raccourcis (`src/views/dashboardView.js`, `src/app.js`)** : Export/import JSON multi-modules complet (stats, notes, favoris, perles, historique, sessions de cours, dates d'examen et réglages) avec rétrocompatibilité v2, checklist de démarrage guidée, sélecteur de module en 1 clic sur le Dashboard, objectif quotidien fixe personnalisable, modale d'aide raccourcis (`?`) et navigation complète du bouton Retour Android.

### 3. UI/UX, Accessibilité (WCAG), Thème Clair/Sombre & Mobile (`template.html`, `src/style.css`, `src/utils/uiDialogs.js`, `src/utils/selectionTranslator.js`)
- **Thème Clair / Sombre / Système & Taille de Police (`sm` / `md` / `lg`)** : Ajout du thème clair médical complet (`[data-theme="light"]`), réglage rapide dans l'en-tête et les Paramètres, et respect de `prefers-reduced-motion` (animations et confettis).
- **Pile de Modales & Notifications Accessibles (`uiDialogs.js`)** : Gestionnaire unifié `openModal()` / `closeModal()` avec piège de focus clavier (`Tab`/`Shift+Tab`), fermeture `Échap` sur la modale au sommet uniquement, verrouillage du scroll (`body.modal-open` masquant le bouton flottant IA), focus par défaut sur « Annuler » pour les confirmations destructives, et empilement jusqu'à 3 toasts accessibles (`role="alert"` / `role="status"`).
- **Bulle de Traduction Fiabilisée (`selectionTranslator.js`)** : Bouton explicite de fermeture, placement sous la sélection sur écrans tactiles pour éviter la barre native Android, repositionnement au scroll/redimensionnement, et gardes anti-réponses obsolètes pour les appels asynchrones.

### 4. Performance, PWA Hors-Ligne, Sécurité Déploiement & Intégrité des Données (`build-bundle.cjs`, `build.cjs`, `sw.js`, `manifest.json`, `vercel.json`, `server.cjs`, Android/CI, `src/data/*`)
- **Build & Assets PWA** : Exclusion d'`agentation.bundle.js` des builds de production (activable uniquement via `--dev`), correction de la balise `</html>` dupliquée dans `index.html`, compaction sûre de `canvas-confetti` (`-25%`), génération de 4 icônes PWA PNG (`icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png`), enrichissement de `manifest.json` (shortcuts, maskable, scope) et Service Worker `sw.js` synchronisé automatiquement (`pedia-drill-v1.6.9`) avec cache externe borné (200 entrées FIFO) et contournement strict de `/api/*`.
- **Durcissement Web, Android & CI** : En-têtes de sécurité HTTP dans `vercel.json` (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, CORS restreint à `/api/*`), protection anti-traversée de chemin dans `server.cjs`, `allowMixedContent: false` dans `capacitor.config.json`, `android:allowBackup="false"`, thème natif sombre dans `styles.xml`, et ajout de `npm ci`, `npm test` et du cache Gradle dans `.github/workflows/build-and-release.yml`.
- **Assainissement Intégral des Banques Médicales** : Complétion du CROQ vide Kwashiorkor/Marasme, suppression de l'option contradictoire en Psychiatrie, nettoyage de 165 explications `"null"`, 3 caractères de contrôle et balises HTML brutes, dédoublonnage des questions en double (`1 904` QCM / `35` cours en Pédiatrie et `861` QCM / `20` cours en Psychiatrie), normalisation `QROC -> CROQ` et parité à 100 % entre `.json` et `.js`.

### 5. Correctifs Issus de la Vérification E2E Navigateur (Chromium Desktop & Mobile)
- **Non-résurrection des fiches supprimées du Carnet (`dismissedNoteUids`)** : Ajout d'un registre persistant et synchronisé des UIDs supprimés dans `queueEngine.js` et `firebaseSyncService.js` afin qu'`autoHealNotesFromMistakes()` et la sync Cloud ne recréent plus une fiche supprimée (réinitialisé uniquement en cas de nouvelle erreur, sauvegarde explicite ou reset de progression).
- **Défilement par barre `Espace` dans `#modal-error`** : Placement du focus initial sur `.modal-content` (`tabindex="-1"`) au lieu du bouton « Continuer », permettant de faire défiler les longues explications IA avec `Espace` tout en fermant proprement avec `Entrée` ou `Échap`.
- **Effacement de recherche Carnet (`src/app.js`)** : Lecture en direct de `notebookSearchInput.value` dans le rappel `debounce` pour éviter qu'un clic rapide sur `#btn-clear-notebook-search` ne soit écrasé 200 ms plus tard.
- **Ergonomie tactile mobile & Icônes (`src/style.css`, `template.html`)** : Agrandissement des cibles tactiles sur mobile (`≥ 40–44 px`), `flex-wrap` de l'en-tête sur petits écrans (`0 px` de débordement à `390 px`), et remplacement de l'icône Lucide manquante `github` par `download-cloud` (`0` avertissement console).

### 6. Tests Automatisés (`tests/`)
- Extension majeure de la suite de tests (`formatters.test.js`, `gemini.test.js`, `queueEngine.test.js`, `syncAndCatalog.test.js`, `translateService.test.js`, `bundleAndViews.test.js`) et création de deux nouvelles suites dédiées :
  - `tests/studyAndLessonTracker.test.js` (streaks/plages DST, invariants `mergeHistory`, `getDayRecord` lecture seule, objectif personnalisé, chronomètre global multi-modules, tombstones et isolation `${moduleId}::${lessonName}`).
  - `tests/dataIntegrity.test.js` (parité `.json` ↔ `.js`, 0 UID dupliqué, 0 chapitre orphelin, 0 écart de comptage, 0 CROQ vide, 0 option contradictoire, 0 caractère de contrôle, 0 balise HTML brute, 0 `"null"` littéral).
- Ajout des tests de non-régression pour `dismissedNoteUids` dans `tests/queueEngine.test.js` et `tests/syncAndCatalog.test.js` (total : **86 tests automatisés**, nettoyage `afterEach` systématique).


## 2026-12-01 10:12 CET — Tuteur Chat IA (`askAboutQuestion`) : Réponses sèches et directes
- **Service Gemini (`src/services/gemini.js`)** :
  - Durcissement du prompt système de `askAboutQuestion()` (Tuteur Chat dans l'Arène) : suppression de la consigne « bienveillant », interdiction stricte des salutations, formules de politesse, phrases d'introduction et de conclusion, et consigne de réponse ultra-concise en 3 à 6 puces courtes avec mots-clés en gras.
  - Plafonnement de `maxTokens` à `1024` (au lieu de `2048`) pour aligner le chat sur le timeout rapide (7 s) et limiter la verbosité, tout en conservant intactes les fiches détaillées de correction QCM (`generateReasoningNote`) et Cas Cliniques (`generateClinicalCaseSynthesisNote`).
- **Build** : Recompilation du bundle de production via `node build-bundle.cjs` (`src/app.bundle.js`, `index.html`, `dist/`).

## 2026-12-01 10:31 CET — Release v1.7.0 (versionCode 37)
- **Versionning** : Incrémentation vers `v1.7.0` / `versionCode 37` (`package.json`, `src/services/updateService.js`, `android/app/build.gradle`, `template.html`, `sw.js`, `MASTER_PRODUCT_TECHNICAL_CONTEXT.md`).
- **Contenu principal** : Tuteur Chat IA (`askAboutQuestion` dans `src/services/gemini.js`) passé en mode sec et direct (zéro politesse/intro/conclusion, 3 à 6 puces courtes, `maxTokens = 1024`), tout en conservant intactes les fiches détaillées de correction QCM et Cas Cliniques.
- **Déploiement** : Compilation du bundle de production (`node build-bundle.cjs`), synchronisation Capacitor Android (`npx cap sync android`), build APK local (`build-apk.bat`) et push `main` + tag `v1.7.0` sur GitHub (Vercel + GitHub Actions Release).

## 2026-12-01 19:58 CET — Restauration d'Agentation partout (`build-bundle.cjs`, `build.cjs`, `sw.js`, `tests/bundleAndViews.test.js`)
- **Cause de la disparition** : Lors de la refonte du 2026-12-01 (`v1.6.9` / `v1.7.0`), `agentation.bundle.js` avait été rendu conditionnel au drapeau `--dev` (`npm run build:dev`) et purgé des builds de production (`index.html`, `dist/`, `sw.js`), le faisant disparaître du site déployé sur Vercel.
- **Restauration** :
  - `build-bundle.cjs` : injection systématique de `<script src="agentation.bundle.js"></script>` dans `index.html` sans condition `--dev`.
  - `build.cjs` : copie systématique de `agentation.bundle.js` vers `dist/agentation.bundle.js` (suppression de la purge en production).
  - `sw.js` : réintégration de `./agentation.bundle.js` dans `ASSETS_TO_CACHE`.
  - `tests/bundleAndViews.test.js` : mise à jour des assertions pour valider la présence d'`agentation.bundle.js` partout (`86/86` tests passés).
- **Build** : Recompilation via `node build-bundle.cjs` (`index.html`, `dist/index.html`, `dist/agentation.bundle.js`, `dist/sw.js`).


## 2026-12-01 20:39 CET — Fiabilisation de la touche Entrée dans le Drill (`src/app.js`, `src/views/arenaView.js`)
- **Correctif `.option-item` (`src/views/arenaView.js`)** : La touche `Entrée` sur une proposition focalisée ne désélectionne plus l'option (seule la barre `Espace` bascule la sélection avec `stopPropagation()`). Ainsi, cliquer sur une proposition puis appuyer sur `Entrée` déclenche directement la validation de la réponse au lieu de décocher la case.
- **Spoilers Arène (`src/views/arenaView.js`)** : Ajout de `e.stopPropagation()` lors de l'activation clavier (`Entrée`/`Espace`) des spoilers média et chapitre pour éviter toute soumission accidentelle du QCM.
- **Gestion unifiée de `Entrée` dans le Drill (`src/app.js`)** :
  - Priorité claire : passage à la question suivante (`loadNextArenaQuestion()`) si la bannière de succès `#arena-success-banner` est affichée, sinon validation QCM (`handleSubmitQcm()`) si `#btn-submit-answer` est actif, sinon évaluation CROQ (`handleSubmitCroq()`) si `#btn-submit-croq` est actif hors zone de texte.
  - Préservation du comportement natif de `Entrée` sur les boutons secondaires (élimination de distracteur, favori, mode Zen, snooze, etc.).
- **Build & Tests** : Recompilation via `node build-bundle.cjs` et validation complète de la suite de tests (`86/86` tests passés).

## 2026-12-01 20:46 CET — Navigation par flèches clavier entre sous-questions de cas clinique (`src/app.js`, `src/views/clinicalCaseView.js`)
- **Mode Séquentiel (`sequential`)** : Conservation de la navigation par `ArrowLeft` / `ArrowRight` via `window.navClinicalSequentialStep(-1 / +1)` (sauvegarde automatique de la sous-question en cours avant passage à la précédente/suivante).
- **Mode Scroll (`scroll`)** : Ajout de `window.navClinicalScrollStep(delta)` dans `src/views/clinicalCaseView.js` et branchement sur `ArrowLeft` / `ArrowRight` dans `src/app.js` pour défiler et focaliser la sous-question précédente/suivante (`#clinical-card-${idx}` avec `behavior: 'auto'`). Synchronisation automatique de `runState.currentIndex` lors d'un clic sur une option ou d'une saisie CROQ sur une carte.
- **Build & Tests** : Recompilation via `node build-bundle.cjs` et validation complète de la suite (`86/86` tests passés).

## 2026-12-01 21:52 CET — Release v1.7.1 (versionCode 38)
- **Versionning** : Incrémentation vers `v1.7.1` / `versionCode 38` (`package.json`, `src/services/updateService.js`, `android/app/build.gradle`, `template.html`, `sw.js`, `MASTER_PRODUCT_TECHNICAL_CONTEXT.md`).
- **Contenu principal** :
  - Restauration systématique d'`agentation.bundle.js` dans tous les builds (`index.html`, `dist/`, `sw.js`).
  - Fiabilisation de la touche `Entrée` dans le Drill (validation et question suivante sans désélectionner l'option focalisée).
  - Navigation par flèches clavier (`◀` / `▶`) entre les sous-questions de cas clinique en modes `sequential` et `scroll`.
- **Déploiement** : Compilation du bundle (`node build-bundle.cjs`), synchronisation Capacitor Android (`npx cap sync android`), build APK local (`build-apk.bat`) et push `main` + tag `v1.7.1` sur GitHub (Vercel + GitHub Actions Release).

## 2026-12-01 22:17 CET — Amélioration du focus & surbrillance clavier sur « X/Y à nettoyer » (`src/views/clinicalCaseView.js`, `src/style.css`, `tests/bundleAndViews.test.js`)
- **Mode Scroll (`scroll`)** : Lors du lancement via `#clinical-uncleaned-badge` (`startClinicalUncleanedRun()`), défilement automatique vers la première sous-question à nettoyer (`focusClinicalScrollCard(startIndex)`), et ajout de la classe visuelle `.clinical-card.is-active-step` lors de la navigation au clavier (`◀` / `▶`).
- **Tests Automatisés** : Ajout d'un test réel de `keydown` (`ArrowLeft` / `ArrowRight`) sur `window` juste après `startClinicalUncleanedRun()` dans `tests/bundleAndViews.test.js` (`86/86` tests passés).
