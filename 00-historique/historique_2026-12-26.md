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

## 13:02 — Architecture Proxy IA Sécurisé Vercel (`/api/gemini`), Correctif Circuit-Breaker & Bouton de Diagnostic IA
- **Proxy Serverless Edge Sécurisé (`api/gemini.js`, `vercel.json`)** :
  - Création de l'Edge Function `api/gemini.js` permettant d'héberger les clés API Gemini en toute sécurité dans les variables d'environnement Vercel (`GEMINI_API_KEYS` ou `GEMINI_API_KEY`) sans jamais les exposer dans le code client ni dans GitHub.
  - Rotation Round-Robin serveur sur le pool de clés, cascade sur les 4 modèles Flash autorisés (`gemini-3-flash-preview`, `gemini-2.5-flash`, `gemini-flash-lite-latest`, `gemini-2.5-flash-lite`), retry automatique sans `thinkingConfig` en cas d'erreur `HTTP 400`, et support CORS pour le site Web Vercel ainsi que l'APK Android Capacitor (`https://localhost`).
  - Mise à jour de `vercel.json` pour exclure `/api/*` du rewrite SPA (`/((?!api/).*)`) et autoriser les méthodes `GET, POST, OPTIONS` et en-têtes `Content-Type, Authorization, X-Pedia-Client`.
- **Refonte de la Résilience & des Diagnostics IA (`src/services/gemini.js`, vues `arenaView.js`, `notebookView.js`, `selectionTranslator.js`)** :
  - Mode hybride transparent : utilisation des clés locales si présentes, avec bascule automatique vers le proxy Cloud Vercel (`/api/gemini`) lorsqu'aucune clé locale n'est configurée ou si les clés locales échouent.
  - Correction du Circuit-Breaker : plafonnement des quarantaines restaurées à 5 min (fini le verrouillage silencieux de 24h), quarantaine `429` ramenée de 15 min à 60s, essai des clés suivantes lorsqu'une erreur `404` est liée à une restriction de projet (`not available to new users`), retry automatique sans `thinkingConfig` sur `HTTP 400`, et timeouts relevés à `12s / 24s` pour la 4G mobile.
  - Ajout de `summarizeGeminiError()` et exposition claire de la vraie cause d'erreur (`HTTP 401` compte/projet suspendu, `403`, `429`, `503`) dans les notes de secours, le chat Tuteur IA et les toasts, au lieu d'un message « Mode Hors-Ligne » trompeur.
- **Outil de Test IA en 1 Clic dans Paramètres (`template.html`, `src/app.js`, `src/views/dashboardView.js`)** :
  - Ajout du bouton `#btn-test-gemini-connection` (« Tester la connexion IA ») et du panneau `#settings-gemini-test-result` dans `#modal-settings`.
  - Purge en 1 clic les quarantaines `localStorage`, teste en direct chaque clé saisie ainsi que le serveur Cloud Vercel, et affiche le modèle, la latence en millisecondes ou la cause exacte du refus Google.
- **Tests & Compilation (`tests/gemini.test.js`, `build-bundle.cjs`)** :
  - Ajout de 3 nouveaux tests unitaires couvrant le proxy `/api/gemini`, la rotation multi-clés sur `404` projet + retry `400` sans `thinkingConfig`, et le diagnostic `testConnection()` sur compte suspendu `401`.
  - Compilation complète (`node build-bundle.cjs`) et passage à 100 % des **101 tests automatisés** (`node --test tests/*.test.js`).

## 13:17 — Configuration Chiffrée sur Vercel (`GEMINI_API_KEYS`) & Optimisation de la Cascade Flash
- **Configuration Sécurisée Vercel (Zéro Clé dans le Code)** :
  - Validation en direct de la nouvelle clé API sur Google Generative Language API (`gemini-3-flash-preview` en ~1 046 ms, `gemini-3.5-flash-lite` en ~709 ms, `gemini-flash-lite-latest` en ~745 ms).
  - Enregistrement chiffré (`type: encrypted`) de `GEMINI_API_KEYS` directement dans le projet Vercel `qcm-p-diatrie` (`production`, `preview`, `development`) sans aucune écriture dans le code source ni dans l'historique Git.
- **Optimisation de `MODEL_CASCADE` (`src/services/gemini.js`, `api/gemini.js`, `template.html`, `tests/gemini.test.js`)** :
  - Ajout de `gemini-3.5-flash-lite` en secours #1 juste après `gemini-3-flash-preview` (et avant `gemini-flash-lite-latest` / `gemini-2.5-flash`) car Google recommande officiellement `gemini-3.5-flash-lite` pour les nouveaux projets où `gemini-2.5-flash` renvoie `HTTP 404 (no longer available to new users)`.
- **Vérification & Sécurité** :
  - Vérification par scan du code et de `dist/` : **0 trace** de la clé API dans les fichiers du dépôt.
  - Recompilation (`node build-bundle.cjs`) et succès intégral des **101 tests unitaires**.

## 13:55 — Release v1.8.4 (versionCode 51) : Déploiement du Proxy IA Sécurisé Vercel & Correctif Complet Gemini
- **Versionning** : Incrémentation vers `v1.8.4` (`versionCode 51`) dans `package.json`, `src/services/updateService.js`, `android/app/build.gradle`, `template.html` et `00-historique/MASTER_PRODUCT_TECHNICAL_CONTEXT.md`.
- **Contenu de la release** :
  - Proxy Serverless Edge sécurisé `api/gemini.js` sur Vercel connecté à la variable chiffrée `GEMINI_API_KEYS` (zéro clé exposée dans le code ou sur GitHub, fonctionnel sur Web et APK Android Capacitor).
  - Mode hybride transparent dans `src/services/gemini.js` + cascade optimisée (`gemini-3-flash-preview` → `gemini-3.5-flash-lite` → `gemini-flash-lite-latest` → `gemini-2.5-flash`).
  - Correctif du Circuit-Breaker (quarantaines courtes 60s/5min, rotation multi-clés sur `404` projet récent, retry automatique sans `thinkingConfig` sur `400`, timeouts `12s/24s`) et diagnostics d'erreurs explicites (`summarizeGeminiError`).
  - Bouton 1-clic `#btn-test-gemini-connection` (*« Tester la connexion IA »*) dans `#modal-settings`.
- **Déploiement** :
  - Bundles web (`index.html`, `src/app.bundle.js`, `dist/`, `sw.js` `pedia-drill-v1.8.4`) compilés, synchronisation Capacitor Android (`npx cap sync android`), build APK local (`build-apk.bat`) et validation intégrale (`101/101` tests).
  - Push sur `main` (déploiement automatique Vercel) et tag `v1.8.4` (workflow GitHub Actions Release Android `PediaDrill.apk`).

## 14:00 — Release v1.8.5 (versionCode 52) : Isolation Réseau des Tests CI GitHub Actions & Publication Release APK
- **Diagnostic détecté par l'audit post-déploiement** :
  - Dès la mise en ligne réussie du proxy Vercel `/api/gemini` en `v1.8.4`, le test unitaire hors-ligne de `tests/translateService.test.js` (qui n'avait pas mocké `globalThis.fetch` et s'attendait à un échec `NO_API_KEY_CONFIGURED`) a contacté le vrai serveur Vercel en production pendant le workflow CI GitHub Actions, a reçu une vraie traduction Gemini `200 OK`, et a fait échouer l'assertion `assert.rejects`, interrompant la publication de l'APK `v1.8.4` sur GitHub Releases.
- **Correctif apporté (`tests/translateService.test.js`, `tests/gemini.test.js`)** :
  - Isolation stricte des tests unitaires hors-ligne vis-à-vis du réseau réel en mockant `globalThis.fetch` (`503 PROXY_NOT_CONFIGURED`).
- **Versionning & Déploiement (`v1.8.5` / `versionCode 52`)** :
  - Synchronisation globale `v1.8.5`, compilation du bundle, Capacitor Android, APK local, validation des **101/101 tests** et publication `main` + tag `v1.8.5` pour générer la GitHub Release Android complète.

## 14:20 — Release v1.8.6 (versionCode 53) : Bouton « Utiliser le Cloud Vercel », Correctif Superposition Tuteur IA & Nettoyage Prompt
- **Constat en navigateur réel (`https://qcm-p-diatrie-coral.vercel.app`)** :
  - Le proxy IA Vercel `/api/gemini` répond déjà en **464 ms (`200 OK`, `gemini-3-flash-preview`)** en production.
  - Les lenteurs/erreurs ressenties provenaient de : (1) 3 anciennes clés `AQ.Ab8...` suspendues (`HTTP 401 ACCOUNT_STATE_INVALID`) restées dans `localStorage`, (2) le bouton flottant **Tuteur IA** et le bouton **Envoyer** du chat mobile étaient recouverts en bas à droite par l'icône flottante Agentation, et (3) le titre interne `5. 🚫 RÈGLE STRICTE...` était parfois recopié par Gemini à la fin des fiches d'explication.
- **Corrections apportées** :
  - `template.html` & `src/app.js` : ajout du bouton 1-clic `#btn-clear-gemini-keys` (*« Utiliser le Cloud Vercel »*) pour effacer instantanément les anciennes clés locales mortes et basculer sur le coffre chiffré Vercel.
  - `src/services/gemini.js` : quarantaine portée à `1 h` sur `401 ACCOUNT_STATE_INVALID` (bascule immédiate sur Vercel) et reformulation non numérotée de la consigne de formatage LaTeX dans `generateReasoningNote()` et `generateClinicalCaseSynthesisNote()`.
  - `src/style.css` : décalage à gauche de `.arena-ai-floating-btn` (`right: calc(84px + ...)` desktop, `74px` mobile) et `padding-right` sur `.chatbox-input-form` mobile pour supprimer tout chevauchement avec l'icône Agentation.
- **Versionning & Déploiement** : passage en `v1.8.6` (`versionCode 53`), rebuild complet, validation des tests, sync Android et push `main` + tag `v1.8.6`.
