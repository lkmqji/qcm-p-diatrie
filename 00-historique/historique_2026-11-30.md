# Historique des modifications — 2026-11-30

## 2026-11-30 18:52 — Lancement ciblé des questions à nettoyer depuis le badge `#clinical-uncleaned-badge`

- **Bouton interactif `#clinical-uncleaned-badge` (`template.html`, `src/style.css`)** :
  - Transformation de la pastille `X/Y à nettoyer` en `<button type="button">` cliquable appelant `window.startClinicalUncleanedRun()`.
  - Conservation du design pilule compacte avec ajout d'un curseur `pointer` et d'un léger effet au survol (désactivé lorsque `0/Y à nettoyer`).
  - Ajout des styles `.clinical-card.is-pre-cleaned` et `.clinical-card-status-badge.pre-cleaned` pour l'affichage en lecture seule des questions déjà nettoyées.
- **Moteur de résolution filtrée des cas cliniques (`src/views/clinicalCaseView.js`)** :
  - Factorisation du lancement via `launchClinicalCaseRun({ onlyUncleaned })` pour `window.startClinicalCaseRun()` et `window.startClinicalUncleanedRun()`.
  - Démarrage direct sur l'index de la 1ère question pas encore nettoyée (`!st.done`), tout en conservant toutes les sous-questions du cas à leur position chronologique (`Q1..QN`).
  - Pré-remplissage en lecture seule (`isPreCleaned: true`) des questions déjà nettoyées dans `cardEvaluations` : options/CROQ verrouillées, bonne réponse officielle mise en évidence (vert pour QCM, réponse attendue pour CROQ), badge `✅ Déjà nettoyée` et explication officielle (ainsi que l'explication IA en cache si présente).
  - Application stricte de la règle SRS (validation `+1` en cas de 100%, ou pénalité et réinsertion groupée en 5–7 cartes en cas d'échec) uniquement sur les sous-questions à nettoyer (`targetUids`), en gardant intactes les questions déjà nettoyées.
  - Adaptation de la barre d'en-tête, du pied de page Déroulant et du Bilan Final pour refléter le décompte exact des questions à nettoyer évaluées.
- **Tests & Assemblage (`tests/queueEngine.test.js`, `tests/bundleAndViews.test.js`, `build-bundle.cjs`)** :
  - Ajout de tests vérifiant la préservation des questions `done` lors d'un échec partiel et le parcours complet (Séquentiel, Déroulant, échec puis succès) déclenché par `startClinicalUncleanedRun()`.
  - Reconstruction du bundle (`src/app.bundle.js`, `index.html`, `dist/`) et exécution réussie de l'ensemble des 38 tests (`node --test tests/*.test.js`).

## 2026-11-30 18:55 — Bouton « Mentionner » dans la bulle de traduction vers le Chat IA

- **Bulle de traduction (`src/utils/selectionTranslator.js`, `src/style.css`)** :
  - Remplacement du bouton `Copier` dans `.translate-popover-footer` par le bouton **« Mentionner »** (`data-translate-action="mention-chat"`, style `.btn-translate-footer.is-chat` cyan).
  - Mémorisation de `translatorState.sourceElement` au moment du surlignage pour identifier la vue et la question d'origine.
  - Implémentation de `mentionSelectionInAiChat()` : ferme la bulle, ouvre `#arena-ai-chatbox` via `window.toggleArenaChat(true)`, pré-remplit `#chatbox-text-input` avec `« <texte sélectionné> » — ` (sans écraser un brouillon existant) et place le curseur à la fin avec focus.
- **Support multi-vues du Chat IA (`src/state/appState.js`, `src/views/arenaView.js`, `src/views/notebookView.js`)** :
  - Ajout de `appState.chatContextQuestionOverride` et du sélecteur `getActiveChatQuestion()` dans `src/state/appState.js`.
  - Exposition de `data-question-uid` sur les cartes `.grouped-question-card` dans `src/views/notebookView.js` pour résoudre automatiquement la question complète depuis le Carnet d'erreurs (avec fallback texte si aucune question n'est rattachée).
  - Adaptation de `toggleArenaChat`, `clearArenaChat`, `updateArenaChatContext`, `renderChatWelcome` et `executeSendMessage` dans `src/views/arenaView.js` pour utiliser `getActiveChatQuestion()` et réinitialiser l'override à la fermeture du chatbox.
- **Compilation & Vérification (`build-bundle.cjs`)** :
  - Reconstruction complète du bundle (`src/app.bundle.js`, `template.html`, `index.html`, `dist/`), vérification syntaxique (`node -c`) et passage des 38 tests automatisés (`node --test tests/*.test.js`).
  - Correctif suite au test navigateur (`src/utils/selectionTranslator.js`) : ignorance de `mouseup`/`touchend` dans `onPointerRelease` lorsque l'interaction a lieu à l'intérieur de `.selection-translate-popover`, annulation de `selectionDebounceTimer` et nettoyage de la sélection (`removeAllRanges()`) dans `mentionSelectionInAiChat()` pour éviter la réouverture de la bulle après clic sur « Mentionner ». Vérifié en direct sur `http://localhost:3000/`.

## 2026-11-30 23:39 — Heatmap QCM basée sur le % d'accomplissement de l'objectif quotidien

- **Snapshot de l'objectif quotidien (`src/services/studyTracker.js`, `src/app.js`)** :
  - Ajout de `studyTracker.setDailyGoalProvider(fn)` enregistré dans `initApp()` (`src/app.js`) pour lire `getExamCountdownMetrics(queueEngine.getDashboardMetrics().totalIterationsRequired).dailyIterationsRequired`.
  - Lors du 1er QCM répondu d'une journée (`recordAnswer()`), `day.dailyGoal` est figé pour la journée si non encore défini.
  - Préservation de `dailyGoal` lors de la synchronisation Firebase dans `mergeHistory()`.
- **Coloration par pourcentage & préservation des jours passés (`src/views/statsView.js`, `template.html`)** :
  - Dans `renderStatsHeatmap()`, si `dayData.dailyGoal > 0`, calcul de `pct = Math.round((total / dayData.dailyGoal) * 100)` avec les 5 paliers : `0%` (`#121d33`), `1-24%` (`#064e3b`), `25-49%` (`#047857`), `50-99%` (`#10b981`), `≥ 100%` (`#00d4ff`), et infobulle `${pct}% de l'objectif • ${total}/${dayData.dailyGoal} QCM (...)`.
  - Les jours passés sans `dailyGoal` enregistré restent strictement inchangés avec l'ancienne échelle fixe (`1-14`, `15-39`, `40-79`, `80+`).
  - Mise à jour des infobulles de `.heatmap-legend` dans `#stats-subpage-qcm` (`template.html`).
- **Build & Validation** :
  - Reconstruction complète via `node build-bundle.cjs` et validation syntaxique (`node -c`) des scripts modifiés.


## 2026-11-30 23:49 — Release v1.6.9 (versionCode 36)

- **Incrémentation de version** : `1.6.8` ➔ `1.6.9` (`versionCode` `35` ➔ `36`) dans `package.json`, `src/services/updateService.js`, `android/app/build.gradle`, `template.html` et `00-historique/MASTER_PRODUCT_TECHNICAL_CONTEXT.md`.
- **Contenu de la release** :
  - Lancement ciblé des questions à nettoyer depuis le badge cliquable `#clinical-uncleaned-badge`.
  - Bouton « Mentionner » dans la bulle de traduction vers le Chat IA avec résolution multi-vues du contexte de question.
  - Heatmap QCM basée sur le pourcentage d'accomplissement de l'objectif quotidien (`day.dailyGoal`) avec préservation des jours passés.
- **Déploiement** : Compilation du bundle, synchronisation Capacitor Android, push sur `main` (Vercel) et création/push du tag `v1.6.9` (GitHub Actions Release APK).
