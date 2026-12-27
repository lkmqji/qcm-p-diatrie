# PédiaDrill — Master Product & Technical Context
*Dernière mise à jour : 2026-12-27 22:40:00 CET*
*Source unique de vérité technique et fonctionnelle du projet PédiaDrill (v1.9.4 / versionCode 61 — Post-Audit Optimisation, checkpoint git `version1`).*

---

## 1. Vision du Produit & Résumé Exécutif
**PédiaDrill** est une Progressive Web App (PWA) médicale autonome et une application Android native (Capacitor 8) d'entraînement intensif au concours de résidanat et aux examens de 5ème année de médecine (multi-modules : **Pédiatrie & Chirurgie Pédiatrique** — 35 cours / **1 904 QCM/CROQ**, **Psychiatrie & Pédopsychiatrie** — 22 cours & séries incluant `ECOS 1` et `ECOS 2` / **901 QCM/CROQ**, et **Gynécologie - Obstétrique** — 43 cours / **2 470 QCM/CROQ**, soit **5 275 questions** assainies et prêtes hors-ligne). Elle combine :
1. **Un moteur de répétition espacée adaptatif (Spaced Repetition System)** calibré pour l'ancrage mnésique concours avec plafonnement dynamique à 10 paliers, pénalités d'erreurs dégressives, retrait sécurisé par `uid`, mise en sommeil journalière sans pénalité, favoris (`flaggedQuestions`), perles cliniques personnelles (`personalNotes`) et tombstones de notes supprimées (`dismissedNoteUids`).
2. **Des modes d'entraînement ciblés & un mode Concours Blanc chronométré** :
   - 6 modes de drill ciblés sur le Dashboard (*Tout*, *Mes fautes*, *Favoris*, *Cas cliniques*, *CROQ*, *Jamais vues*) avec compteurs en direct et CTA dynamique.
   - **Recherche Globale dans la Banque (`Ctrl+K`)** insensible aux accents avec filtres combinés, aperçu anti-spoiler et lancement de série personnalisée (`customUids`).
   - **Simulateur de Concours Blanc (`/20`)** avec minuteur temps réel, grille de navigation, barrage des distracteurs, correction locale des CROQ, bilan par chapitre du plus faible au plus fort et transfert des erreurs en 1 clic vers le Carnet et le SRS.
3. **Une évaluation sémantique par Intelligence Artificielle (100 % Serveur `/api/ai`, zéro clé côté client, exclusivement réservée au compte principal `majeurdepromowb@gmail.com`)** pour noter les questions ouvertes (CROQ) en JSON strict (`responseMimeType: 'application/json'`) et formuler une démarche clinique complète en 4 volets, via un endpoint Edge Vercel sécurisé (`/api/ai`) avec vérification cryptographique RS256 du Firebase ID Token, origines CORS exactes, rate-limiting IP, pool multi-clés serveur, rotation Round-Robin, circuit-breaker mémoire, cascade Flash dynamique (`GEMINI_MODELS`), 1 retry client silencieux et fallback sémantique local hors-ligne.
4. **Une arène de quiz orientée examen** : sélection multiple universelle (A–E), barrage des distracteurs (clic droit ou bouton `✕`), badges explicites (`✓ VRAIE` / `✗ Votre choix`), protection anti-spoiler du nom de cours et des clichés médicaux, HUD de session en direct, mode Focus / Zen (`Z`), perle clinique personnelle auto-enregistrée, navigation rétrospective sur les 5 derniers QCM, résolution complète des cas cliniques (modes Séquentiel, Déroulant et *« À nettoyer seulement »*), Tuteur IA en direct contextualisé et bulle de traduction instantanée au surlignage (Arabe/Anglais/Français/Allemand + mention directe au Chat IA).
5. **Un carnet de raisonnement clinique actif** strictement isolé par module avec filtres de statut (*Toutes*, *À retravailler*, *Maîtrisées*, *Sans analyse IA*, *Favoris*), tri multi-critères, pagination progressive (30 fiches), actions directes (*Driller*, *Analyser/Régénérer IA*, *Supprimer* sans résurrection, note personnelle inline) et sélecteur de chapitres enrichi du taux de maîtrise.
6. **Une suite analytique actionnable en deux sous-pages** :
   - **Statistiques QCM** : 7 KPI dynamiques (dont objectif quotidien personnalisé et temps restant), navigation jour par jour, heatmap GitHub 63 jours cliquable avec paliers en % d'objectif, graphique combiné SVG proportionnel interactif avec panneau de lecture tactile `#stats-chart-readout`, tri des cours (plus faibles d'abord) et boutons 1-clic *Driller* / *Fautes* sur chaque cours.
   - **Chronomètre & Suivi de Cours** : chronomètre global persistant à travers les changements de module (0 intervalle actif en veille/pause/onglet masqué), offset initial, saisie manuelle a posteriori, tombstones de suppression synchronisés, histogramme quotidien et matrice de couverture enrichie du % de maîtrise QCM (alerte *« Cours vu • 0% QCM »*).
7. **Un design system accessible (Thème Sombre & Thème Clair médical)**, 3 tailles de police (`sm`/`md`/`lg`), modales accessibles à piège de focus (`openModal`/`closeModal`), toasts empilables (`aria-live`), modale de raccourcis clavier (`?`), checklist de démarrage guidée, et **sauvegarde/restauration locale complète v3** multi-modules.
8. **Une synchronisation Cloud temps réel (Firebase Auth & Cloud Firestore)** avec architecture distribuée (`profile/state`, `modules/{id}`, `notes_chunks`), purge automatique des anciens champs de clés API (`FieldValue.delete()`), sentinelles `FieldValue.serverTimestamp()` intactes, filtre anti-écho `lastWriteId` et convergence CRDT.
9. **Une PWA hors-ligne certifiée & une distribution native Android (APK)** : 4 icônes PNG dont maskable, Service Worker auto-versionné avec cache externe borné, en-têtes de sécurité HTTP Vercel, Android `allowBackup="false"`, thème natif sombre, pipeline CI/CD GitHub Actions avec gate `npm test` et mises à jour in-app vérifiées via `sanitizeUrl`.

---

## 2. Architecture Globale & Arborescence du Projet

```
qcm-p-diatrie/
├── .github/
│   └── workflows/
│       └── build-and-release.yml           # CI/CD GitHub Actions (npm ci, npm test, cache Gradle, build Android & Release)
├── 00-historique/
│   ├── historique_YYYY-MM-DD.md            # Journal quotidien des modifications horodatées
│   └── MASTER_PRODUCT_TECHNICAL_CONTEXT.md # Contexte technique global (source unique de vérité)
├── android/                                # Projet natif Android Capacitor 8
│   ├── app/
│   │   ├── build.gradle                    # Configuration Android (versionCode 61, versionName 1.9.4)
│   │   ├── debug.keystore                  # Keystore de signature unifié (local & CI/CD)
│   │   ├── google-services.json            # Configuration Firebase Android (qcm-pediatr, com.pediadrill.app)
│   │   └── src/main/
│   │       ├── AndroidManifest.xml         # Permissions réseau, android:allowBackup="false" & activités
│   │       ├── assets/public/              # Assets web synchronisés par Capacitor
│   │       └── res/values/
│   │           ├── strings.xml             # Déclaration de default_web_client_id pour Google Auth
│   │           └── styles.xml              # Thème sombre #070b14 (windowBackground/statusBar/navBar + DayNight)
│   ├── build.gradle                        # Configuration Gradle racine (AGP 8.13.0, Google Services 4.4.4)
│   ├── gradle/wrapper/                     # Gradle Wrapper 9.2.0 (Java 21/25)
│   └── settings.gradle                     # Déclaration des modules natifs Capacitor
├── api/
│   ├── ai.js                               # Proxy Serverless Edge Vercel unique (multi-clés GEMINI_API_KEYS + _1..5, GEMINI_MODELS, circuit-breaker mémoire, CORS Web/Capacitor)
│   └── ping.js                             # Endpoint Vercel de connectivité (Cache-Control: no-store, OPTIONS 204)
├── dist/                                   # Artefacts de production web & assets natifs Capacitor
│   ├── index.html                          # Application autonome (1 seul </html>, agentation inclus)
│   ├── manifest.json                       # Manifeste PWA (PNG any+maskable, shortcuts, scope, lang fr)
│   ├── sw.js                               # Service Worker auto-versionné (pedia-drill-v1.9.4) + cache externe FIFO 200
│   ├── icon-192.png / icon-512.png         # Icônes PWA PNG haute définition
│   ├── icon-maskable-512.png               # Icône adaptative Android maskable (safe zone 72%)
│   ├── apple-touch-icon.png                # Icône iOS 180×180 full-bleed
│   ├── icon-192.svg / icon-512.svg         # Fallbacks vectoriels SVG
│   └── vendor/
│       ├── lucide.min.js                   # Lucide Icons UMD local (offline-first)
│       └── confetti.browser.min.js         # Canvas Confetti local compacté (-25%, vérifié vm.Script)
├── public/                                 # Assets statiques publics
├── qcm-gényco/                             # Fichiers sources JSON des 43 cours de gynécologie-obstétrique (2 470 QCM)
├── qcm-psy/                                # Fichiers sources JSON assainis des 22 cours & séries ECOS de psychiatrie (901 QCM)
├── src/
│   ├── data/
│   │   ├── chapters.js / chapters.json     # 35 chapitres de pédiatrie (parité 100% .json <-> .js)
│   │   ├── questions.js / questions.json   # 1 904 questions de pédiatrie assainies & dédoublonnées
│   │   ├── psy_chapters.js / .json         # 22 chapitres/séries de psychiatrie dont ECOS 1 & ECOS 2 (parité 100% .json <-> .js)
│   │   ├── psy_questions.js / .json        # 901 questions de psychiatrie assainies & dédoublonnées
│   │   ├── gyneco_chapters.js / .json      # 43 chapitres de gynécologie-obstétrique (parité 100% .json <-> .js)
│   │   └── gyneco_questions.js / .json     # 2 470 questions de gynécologie-obstétrique assainies & dédoublonnées
│   ├── services/
│   │   ├── moduleCatalog.js                # Cursus (6 années, 46 modules), uidPrefix dynamique, getExamCountdown DST-safe
│   │   ├── storageScope.js                 # Partitionnement par module + énumération complète pour sauvegardes v3
│   │   ├── translateService.js             # Traduction Google directe (préservation \n\n) & préférences langue/activation
│   │   ├── gemini.js                       # Client IA 100 % serveur (/api/ai), zéro clé client, purge legacy, 1 retry silencieux 800 ms, JSON CROQ, localEvaluateCroq
│   │   ├── queueEngine.js                  # SRS, modes ciblés, favoris, perles perso, dismissedNoteUids, export/import v3 & index O(1)
│   │   ├── notebookExport.js               # Agrégation multi-modules/cours/statuts/types & export JSON personnalisé du Carnet
│   │   ├── studyTracker.js                 # Suivi QCM DST-safe, getDayRecord lecture seule, objectif perso, explicitDurationSeconds
│   │   ├── lessonTracker.js                # Chronomètre global persistant, tombstones deletedSessionIds, isolation moduleId::lessonName
│   │   ├── firebaseSyncService.js          # Auth Google, sync temps réel/chunkée, sentinelles serverTimestamp, echo filter & purge legacy Gemini
│   │   └── updateService.js                # Vérification GitHub Releases (timeout 10s, sans User-Agent, validation sanitizeUrl)
│   ├── state/
│   │   └── appState.js                     # État global partagé, sessionStats, readingPrefs (thème/police/zen), customDailyGoal, modales
│   ├── utils/
│   │   ├── formatters.js                   # escapeHtml, sanitizeUrl, formatMedicalContent (whitelist médicale/URL), dates & debounce
│   │   ├── selectionTranslator.js          # Bulle traduction stricte sur glyphes (isPointStrictlyOverTextGlyph, anti-sélection fantôme)
│   │   ├── quickGestures.js                # Gestes rapides souris/tactile (double-appui option+valider, double clic D/G Suivant/Précédent, latence anti-validation 650 ms)
│   │   └── uiDialogs.js                    # Pile de modales accessibles (openModal/closeModal), confirm danger, toasts empilés & confettis
│   ├── views/
│   │   ├── dashboardView.js                # Dashboard, switcher 1-clic, 6 modes ciblés, onboarding, paramètres & thème/police/objectif
│   │   ├── clinicalCaseView.js             # Cas cliniques (Séquentiel, Déroulant, À nettoyer), barrage distracteurs, 0 inline onclick
│   │   ├── arenaView.js                    # Arène QCM/CROQ, barrage, badges ✓/✗, HUD live, Zen, favori, perle perso, Tuteur IA, 0 inline onclick
│   │   ├── notebookView.js                 # Carnet actif (filtres statut, drill/IA/suppr/note inline), sélecteur chapitres mastery & pagination 30
│   │   ├── statsView.js                    # Statistiques QCM actionnables (SVG proportionnels cliquables, heatmap, tri & drill 1-clic)
│   │   ├── lessonView.js                   # Chronomètre économe en batterie, saisie manuelle modale accessible & matrice % QCM
│   │   ├── searchBankView.js               # Modale Recherche Globale (Ctrl+K), filtres, aperçu anti-spoiler & drill ciblé customUids
│   │   └── examSimView.js                  # Modale Concours Blanc chronométré (/20), grille nav, barrage, bilan chapitres & push erreurs
│   ├── app.js                              # Orchestrateur, raccourcis clavier complets, sauvegarde/restauration v3 & backButton Android
│   ├── app.bundle.js                       # Bundle client IIFE unifié assemblé par build-bundle.cjs (22 modules ES)
│   └── style.css                           # Design System complet (Thème Sombre + Thème Clair, 3 échelles police, Zen, mobile 40-44px)
├── tests/                                  # Suite de 98 tests automatisés (`npm test` -> `node --test tests/*.test.js`)
│   ├── helpers/mockDom.js                  # Simulation DOM & localStorage sans dépendance externe
│   ├── formatters.test.js                  # Échappement XSS, sanitizeUrl, formatMedicalContent médical/URL, debounce (9 tests)
│   ├── gemini.test.js                      # Sécurité 0 clé, proxy /api/gemini, x-goog-api-key, 404/429/400, testConnection, JSON CROQ (18 tests)
│   ├── queueEngine.test.js                 # SRS, anti-victoire prématurée, uid splice, switchModule, modes ciblés, v3 backup & dismissedNoteUids (17 tests)
│   ├── syncAndCatalog.test.js              # Catalogue 6 ans, uidPrefix, DST countdown, storageScope, serverTimestamp, mergeStates, dismissedNoteUids & UpdateService (11 tests)
│   ├── translateService.test.js            # Préférences, chunks longs, préservation \n\n, sync Firestore & garde sélection (8 tests)
│   ├── studyAndLessonTracker.test.js       # StudyTracker DST/invariants/lecture seule/goal & LessonTracker timer global/tombstones/isolation (10 tests)
│   ├── quickGestures.test.js               # Gestes rapides souris/tactile, contextes Arène/Cas cliniques/Concours Blanc & cooldown 650 ms (11 tests)
│   ├── dataIntegrity.test.js               # Intégrité 100% des 3 banques (Pédiatrie, Psychiatrie, Gynécologie) + ECOS 1 & ECOS 2 (parité .json/.js, 0 doublon, 0 orphelin, 0 HTML/ctrl/null) (8 tests)
│   └── bundleAndViews.test.js              # Intégrité bundle prod, 0 alert/confirm/onclick/unscoped Lucide, PWA, thème clair, modales & flux UI (9 tests)
├── vendor/                                 # Miroir racine des vendors locaux pour Vercel
├── icon-192.png / icon-512.png             # Icônes PWA PNG racine
├── icon-maskable-512.png                   # Icône PWA maskable racine
├── apple-touch-icon.png                    # Icône Apple Touch racine
├── template.html                           # Template HTML maître (CSS synchronisé, 434 IDs uniques, modales Search/Exam/Shortcuts/Confirm)
├── index.html                              # Fichier racine production autonome servi par Vercel
├── PediaDrill.apk                          # Exécutable Android généré localement
├── agentation.bundle.js                    # Outil d'annotation UI (actif partout : dev, prod, dist/ et sw.js)
├── build.cjs                               # Copie vendors compactés, icônes PNG/SVG, agentation.bundle.js et dist/
├── build-bundle.cjs                        # Assemblage 22 modules ES -> IIFE, CSS sync, SW version sync, index.html & dist/
├── build-psy-data.cjs                      # Générateur/normalisateur des données Psychiatrie (QROC -> CROQ)
├── build-gyneco-data.cjs                   # Générateur/normalisateur des données Gynécologie-Obstétrique (QROC -> CROQ, nettoyage HTML/doublons)
├── server.cjs                              # Serveur HTTP local durci (décodage URI sûr & confinement strict publicDir)
├── lancer-app.bat / start-local.bat        # Lancement local rapide
├── build-apk.bat                           # Automatisation compilation Android (:app:assembleDebug)
├── capacitor.config.json                   # Config Capacitor (`allowMixedContent: false`, FirebaseAuthentication)
├── manifest.json                           # Web App Manifest complet
├── sw.js                                   # Service Worker hors-ligne
├── vercel.json                             # Routage SPA, headers sécurité HTTP & cache SWR assets
└── package.json                            # Version 1.9.4, dépendances Capacitor/UI & scripts (`build`, `build:dev`, `test`)
```

---

## 3. Spécifications Fonctionnelles & Règles Métier

### 3.1. Moteur de Répétition Espacée, Modes Ciblés, Favoris & Sauvegarde v3 (`src/services/queueEngine.js`)
  - **Algorithme SRS adaptatif hybride (positionnel + temporel)** : champs `lastReviewedAt`, `intervalDays` (`1 / 3 / 7 / 14 / 30 / 60 j`) et `nextReviewAt`, avec helpers `getDueReviewUids()` et `getDueForReviewCount()`.
  - Maîtrise par défaut après **3 réussites consécutives** (`target = 3`).
  - Sur erreur (`handleFailure`) : `st.mistakes++`, **`st.done = false`** (permet de réouvrir une question maîtrisée qui échoue), si `target < 10` alors `target = Math.min(10, 3 + mistakes)`, sinon (`target >= 10`) décrémentation `current = Math.max(0, current - 1)` ; réinsertion courte à **5–7 cartes**.
  - Sur réussite (`handleSuccess`) : `current++`, élimination définitive (`done = true`) lorsque `current >= target` ; avant-dernier palier réinséré dans la seconde moitié de la file ; autres paliers réinsérés à **50–100 cartes**.
  - **Retrait robuste par UID (`_removeUidFromQueue`)** : `handleSuccess()`, `handleFailure()` et `snoozeQuestionForToday()` localisent et suppriment toutes les occurrences de `uid` en ajustant `this.cursor` si un élément avant le curseur est retiré — aucun décalage ni duplication en cas de sync distante concurrente.
  - **Protection anti-victoire prématurée (`getCurrentQuestion`)** : capture `maxIter = this.queue.length` avant la boucle et purge les UIDs maîtrisés, en sommeil ou orphelins (absents du dataset) tout en persistant l'état nettoyé, garantissant qu'aucune question valide en fin de file n'est ignorée.
- **Mise en sommeil journalière (`snoozeQuestionForToday`)** : écarte une question pour la date calendaire locale (`YYYY-MM-DD`) sans pénalité, avec toast d'annulation immédiate, pastille `#arena-snooze-pill` et réintégration automatique le lendemain (`cleanExpiredSnoozes`).
- **Favoris / À revoir (`flaggedQuestions`) & Perles Cliniques Personnelles (`personalNotes` / `personalNotesUpdatedAt`)** :
  - `toggleFlagQuestion(uid)`, `isQuestionFlagged(uid)`, `getFlaggedCount()`.
  - `getPersonalNote(uid)` / `setPersonalNote(uid, text)` avec horodatage LWW par UID pour la convergence multi-appareils.
- **Tombstones de Notes Supprimées (`dismissedNoteUids`)** :
  - Lorsqu'une fiche est supprimée via `deleteReasoningNotesByQuestionUid(uid)` ou lorsque la dernière note d'un `uid` est supprimée via `deleteReasoningNote(id)`, `dismissedNoteUids[uid] = true` est persisté dans `drill_state`.
  - `autoHealNotesFromMistakes()` ignore tout `uid` présent dans `dismissedNoteUids`, empêchant toute résurrection immédiate ou au rechargement.
  - Le tombstone est automatiquement levé dès qu'une nouvelle note est explicitement enregistrée (`saveReasoningNote`), qu'une nouvelle faute survient (`handleFailure` / `handleClinicalCaseFailure`) ou lors d'un `resetSessionProgress()`.
- **Modes d'Entraînement Ciblés (`getDrillModeCounts` & `initSession`)** :
  - `activeDrillMode` : `'all' | 'mistakes' | 'flagged' | 'clinical' | 'croq' | 'unseen' | 'custom'`.
  - Support de `initSession(chapterIdsOrNull, { mode, customUids, shuffle, preserveTimestamp })` permettant au Dashboard, aux Statistiques, au Carnet et à la Recherche Globale de lancer des drills chirurgicaux.
- **Préservation du contexte lors des changements de module (`switchModule`)** : sauvegarde le module sortant dans sa partition, charge le module entrant sans écraser une file existante (`queue`, `cursor`, `selectedChapterIds`, `selectedChaptersUpdatedAt`) et n'initialise une nouvelle file que si la file enregistrée est vide.
- **Export / Import Complet v3 (`exportFullBackup` / `importFullBackup`)** :
  - Format `version: 3` (`app: 'PediaDrill'`) englobant tous les modules détectés par `storageScope.getBackupModuleIds()` (`drillState` incluant `flaggedQuestions`, `personalNotes`, `dismissedNoteUids`, `reasoningNotes` allégées, `studyHistory`, `firstPassRecords`, `todayTracker`, `lessonSessions`) + bloc `global` (`examDates`, `examDatesUpdatedAt`, `settings`: mode clinique, traduction, thème, taille de police, objectif quotidien personnalisé).
  - Restauration non destructive (fusion `Math.max` des stats, union dédupliquée des notes et sessions) et rétrocompatibilité intégrale avec les sauvegardes v1/v2 mono-module.
- **Allègement & Indexation O(1)** : `slimNote()` rejette les scores vides/`NaN` (`null`) tout en préservant `0` ; `findQuestionGlobally(uid)` et `getModuleNoteCount(modId)` assurent des lectures $O(1)$ multi-datasets sans parcours linéaire.

### 3.2. Service IA 100 % Serveur Vercel & Raisonnement Clinique (`src/services/gemini.js`, `api/ai.js`)
- **Architecture Zéro Clé Client (`100 % Serveur /api/ai`)** :
  - Suppression définitive de `api/gemini.js`, de tout formulaire/stockage de clés API côté client (`pedia_gemini_key`, `settings-gemini-key`, `x-goog-api-key`, `NO_API_KEY_CONFIGURED`), et de toute synchronisation de clés dans Firestore.
  - Purge automatique au démarrage (`purgeLegacyAiStorage()`) des 5 anciennes clés `localStorage` et suppression définitive dans Firestore via `FieldValue.delete()` (`_cleanupLegacyGeminiFieldsInProfile()`) dès qu'un profil hérité contient encore `settings.geminiApiKey` ou `settings.syncGeminiKeys`.
  - Endpoint Edge Vercel unique **`/api/ai`** (`api/ai.js`) : **verrouillé exclusivement au compte `majeurdepromowb@gmail.com`** (configurable via `AI_ALLOWED_EMAILS`) par vérification cryptographique RS256 du Firebase ID Token (`Authorization: Bearer <idToken>`, `aud === 'qcm-pediatr'`, `email_verified === true`) ; origines CORS exactes (aucun wildcard `*.vercel.app`) ; rate-limiting IP (`30 req/min`) ; support multi-clés (`GEMINI_API_KEYS`, `GEMINI_API_KEY`, `GOOGLE_GENERATIVE_AI_API_KEY`, `GEMINI_API_KEY_1..5`), cascade Flash dynamique pilotable par `GEMINI_MODELS`, rotation Round-Robin, **circuit-breaker mémoire par instance**, retry automatique sans `thinkingConfig` sur `HTTP 400`, plafonds larges pour dossiers cliniques longs (`MAX_PROMPT_CHARS = 120000`, `MAX_SYSTEM_CHARS = 80000`), deadline globale `24 s` et sonde santé `GET /api/ai` (détails masqués sans auth).
  - Relais local transparent dans `server.cjs` (`/api/ai`) : proxie vers Vercel par défaut en dev local (zéro `.env` requis), transfère le header `Authorization`, borne les requêtes à `2 Mo` et exécute `api/ai.js` localement si un `.env` contenant des clés Gemini est présent.
- **Résilience Client & Erreurs Typées (`summarizeGeminiError`)** :
  - Appel unique vers `/api/ai` avec **1 retry automatique silencieux après `800 ms`** sur erreurs transitoires (`502/503/504`/timeout).
  - Détection hors-ligne immédiate (`AI_OFFLINE`), codes d'erreurs typés (`AI_AUTH_REQUIRED`, `AI_FORBIDDEN_ACCOUNT`, `AI_RATE_LIMITED`, `AI_UPSTREAM_AUTH`, `AI_NOT_CONFIGURED`, `AI_UNAVAILABLE`) et bascule propre vers le secours local (CROQ sémantique / explication officielle) avec bouton *« Réessayer »*, sans aucune mention de clé API.
- **Cascade 100 % Flash par Défaut (`MODEL_CASCADE` / `DEFAULT_FLASH_MODELS`)** :
  1. `gemini-3-flash-preview`
  2. `gemini-3.5-flash-lite`
  3. `gemini-flash-lite-latest`
  4. `gemini-2.5-flash`
  5. `gemini-2.5-flash-lite`
- **CROQ JSON Strict & Fallback Hors-Ligne Durci** :
  - `evaluateCroq()` passe `{ responseMimeType: 'application/json', skipLatexClean: true }` afin que `cleanLatexMath()` ne corrompe jamais le JSON brut avant `JSON.parse`, puis nettoie le LaTeX uniquement sur les champs texte `feedback` et `reasoningNote`.
  - `localEvaluateCroq()` filtre les mots-outils français, impose une correspondance mot entier / flexion pluriel-féminin / radical long ($\ge 5$ caractères), éliminant les faux positifs sur sous-chaînes courtes (ex: `par`, `car`, `les`).
- **Contexte Dynamique (`resolveAiModuleContext`)** : adapte automatiquement spécialité, titre du tuteur et repères cliniques (Pédiatrie, Psychiatrie ou tout futur module).
- **Tuteur Chat Sec & Direct (`askAboutQuestion`)** : consigne stricte zéro politesse/intro/conclusion, format 3 à 6 puces courtes avec mots-clés en gras et plafond `1024` tokens (timeout `7 s`), sans modifier les fiches détaillées de correction QCM/Cas cliniques (`generateReasoningNote` / `generateClinicalCaseSynthesisNote`, `2500` tokens).

### 3.3. Arène de Quiz & Cas Cliniques (`src/views/arenaView.js`, `src/views/clinicalCaseView.js`)
- **Sécurité & Accessibilité Clavier** :
  - 0 `onclick`/`oninput` généré en ligne : écouteurs délégués `data-arena-action`, `data-media-action`, `data-clinical-*`.
  - Tous les clichés médicaux passent par `sanitizeUrl(url, { allowRelative: true, allowDataImage: true })` (dans `renderQuestionMedia` et `openMediaLightbox`).
  - Cartes d'options sémantiques (`tabindex="0"`, `role="checkbox"`, `aria-checked`, sélection `Espace`, validation/suivant via `Entrée`), **barrage de distracteurs** (`.btn-option-eliminate` + clic droit `contextmenu` avec désélection automatique et suivi `appState.eliminatedOptionIds`), et badges explicites **non dépendants de la couleur seule** (`.option-status-badge` : `✓ VRAIE` / `✗ Votre choix`).
- **Productivité Concours en Arène** :
  - **HUD Session Live (`updateArenaSessionHud`)** : compteur en direct `justes / total` et `%` de la session courante.
  - **Favori (`#btn-arena-flag`, touche `F`)**, **Mode Zen (`#btn-arena-zen`, touche `Z`)** masquant l'en-tête et le chrome secondaire (sortie automatique en quittant l'Arène), **Perle Clinique Personnelle** (`.arena-personal-note-box`, sauvegarde auto avec debounce `400 ms` + `blur` + push cloud), et **2e Tour / Réinitialisation** sur l'écran de victoire (`#btn-victory-second-pass`).
  - **Anti-spoiler** : nom de cours (`#arena-chapter-title`, touche `H`) et clichés médicaux (`.medical-media-card`, touche `T`) floutés par défaut et défloutés automatiquement après validation ou dans l'historique.
  - **Anti-duplication de notes** : `handleAnswerFailure()` passe `{ skipNotebookSave: true }` à `saveAiExplanationForQuestion()` (1 seule note créée par erreur) ; `scrubCorruptedAiExplanations()` est non destructif.
  - **Modale d'erreur `#modal-error`** : ouverte via `openModal(..., { initialFocusSelector: '.modal-content', onClose: closeErrorModalAndContinue })` avec `tabindex="-1"` sur `.modal-content` pour que `Espace` fasse défiler l'explication tandis que `Entrée`/`Échap`/clic ferment proprement.
- **Cas Cliniques (`clinicalCaseView.js`)** :
  - Modes **Séquentiel**, **Déroulant** (tout-en-un) et **« À nettoyer seulement »** (`#clinical-uncleaned-badge` : pré-remplissage en lecture seule des questions déjà maîtrisées `isPreCleaned: true`). En mode Séquentiel (actif ou historique), le stepper (`#arena-clinical-sequential-stepper` via `ensureClinicalSequentialStepper()`) est positionné en haut juste avant `#arena-subquestion-badge` / `#arena-question-text`.
  - **Support natif des cas cliniques progressifs multi-parties** (ex: `ECOS 1`) : mise à jour dynamique sans spoiler de `#arena-clinical-case-text` à chaque étape en mode Séquentiel et dans l'Historique, insertion automatique d'un encart d'évolution clinique intercalé avant la sous-question correspondante en mode Déroulant, et transmission de l'énoncé progressif exact au Tuteur IA (`buildClinicalCaseContext`).
  - Verrou anti-double-soumission `appState.isValidatingCase` en `try/finally`.
  - Répartition proportionnelle du temps écoulé et enregistrement de **toutes** les sous-questions évaluées (justes et fausses) dans `studyTracker.recordAnswer(..., perQuestionSec)` + `appState.sessionStats`.
  - Règle SRS « Tout ou Rien » sur les sous-questions ciblées (`targetUids`), modale bilan `#modal-clinical-case-summary` avec garde anti-réponse IA obsolète (`dataset.summaryToken`), et confirmation avant abandon d'un cas clinique en cours lors d'un changement de vue.
- **Historique des 5 derniers QCM / Cas Cliniques & Tuteur IA (`#arena-ai-chatbox`)** :
  - Buffer immuable de 5 entrées sans altération du SRS : chaque QCM/CROQ unitaire ou **cas clinique complet** (`type: 'clinical_case'` via `pushClinicalCaseToAnsweredHistory()`) occupe 1 seul emplacement.
  - En révision d'un cas clinique (`renderClinicalCaseHistoryView()`), affichage en **Mode Séquentiel** lecture seule avec stepper interne (`#arena-clinical-sequential-stepper`, flèches `←`/`→`), toutes sous-questions incluses (y compris `isPreCleaned: true`), note de synthèse IA globale (`#arena-clinical-history-synthesis`) mise à jour dès réception, notes personnelles et Tuteur IA contextuel actif sur la sous-question courante (`getEffectiveArenaQuestion()`).
  - Conversation IA persistée par UID, contexte complet de cas clinique (`buildClinicalCaseContext`), et CTA direct vers les Paramètres si aucune clé Gemini n'est configurée.

### 3.4. Recherche Globale dans la Banque (`src/views/searchBankView.js`)
- Accessible depuis l'en-tête (`#btn-open-search-bank`) ou le raccourci **`Ctrl+K` / `Cmd+K`**.
- Index de recherche mis en cache via `WeakMap`, normalisation sans accents, recherche multi-mots avec debounce `180 ms` sur énoncés, cas cliniques, options, réponses CROQ, explications et titres de chapitres.
- Filtres combinés : Chapitre (`#search-bank-chapter`), Type (`all|qcm|clinical|croq`), Statut (`all|unseen|mistakes|mastered|flagged`).
- Pagination par blocs de 40 résultats, révélation anti-spoiler à la demande de la correction/explication/clichés sanitisés, mise en favori directe, et lancement de drill sur une question précise ou sur tous les résultats filtrés (`#btn-drill-search-results` -> `queueEngine.initSession(null, { customUids })`).

### 3.5. Simulateur de Concours Blanc Chronométré (`src/views/examSimView.js`)
- Modale `#modal-exam-sim` lancée depuis le Dashboard (`#btn-launch-exam-sim`) avec configuration du nombre de questions (`#exam-sim-count`), de la durée (`#exam-sim-duration`) et du périmètre (`#exam-sim-scope`).
- **Intégration complète des Cas Cliniques** : `buildExamSimQuestionSet()` regroupe chaque cas clinique avec l'ensemble de ses sous-questions triées dans l'ordre (`examSimState.caseMeta`), sans jamais couper ou isoler une sous-question ; la grille `#exam-sim-nav-grid` les regroupe dans `.exam-sim-nav-case-group` et la carte affiche un stepper rapide `.exam-sim-case-stepper` (`Q1`, `Q2`...).
- **Navigation clavier** : `examSimHandleKeydown()` gère `ArrowLeft` / `ArrowRight` (`examSimStep(-1/1)`) pour naviguer entre questions et sous-questions de cas cliniques (hors champs de saisie et modales superposées).
- Compte à rebours basé sur l'horloge système (`#exam-sim-timer`) avec seuils visuels (`≤ 5 min` ambre, `≤ 2 min` rouge) et soumission automatique à `00:00` (nettoyage garanti de l'intervalle à la fermeture).
- Grille interactive de navigation numérotée (`#exam-sim-nav-grid`), sélection multiple QCM, barrage des distracteurs (bouton `✕` / clic droit), saisie CROQ évaluée hors-ligne via `geminiService.localEvaluateCroq()`, drapeau de révision, et garde de confirmation avant abandon.
- Écran de résultats : note sur **`/20`**, détail par chapitre trié du plus faible au plus fort, filtre *Erreurs uniquement / Toutes*, et bouton 1-clic `#btn-exam-push-errors` enregistrant les erreurs dans le Carnet et la file SRS.

### 3.6. Carnet de Raisonnement Clinique Actif & Sélecteur de Chapitres (`src/views/notebookView.js`)
- Isolation stricte par module + barre de bascule rapide `#notebook-module-nav` (compteurs $O(1)$ via `getModuleNoteCount`).
- Correction de la détection CROQ (`Boolean(primary.isCroq || fullQ?.is_croq)` au lieu de la longueur du texte).
- Filtres combinés : recherche instantanée (lecture live de la valeur dans le debounce + bouton d'effacement `#btn-clear-notebook-search`), chapitre (`#notebook-chapter-filter`), **statut (`#notebook-status-filter` : `all|unmastered|mastered|no-ai|flagged`)**, tri multi-critères (`date|mistakes|chapter|score`) et mode d'affichage (*Par cours* / *Liste continue*), avec pagination progressive par 30 fiches et batching `DocumentFragment`.
- Actions 100 % déléguées par fiche et par cours : *Driller cette question* (lève un éventuel snooze et propose de réouvrir si déjà maîtrisée), *Driller ce cours*, *Analyser / Régénérer IA* (avec redirection toast vers Paramètres si aucune clé n'est configurée), *Supprimer la fiche* (confirmation dangereuse + enregistrement dans `dismissedNoteUids`), et édition inline de la **Perle clinique personnelle**.
- **Sélecteur de Chapitres (`#modal-chapters`)** : ouvert via `openModal`/`closeModal`, calcul $O(N)$ du ratio de maîtrise, mini-barre de progression (`.chapter-progress-track`/`.chapter-progress-fill`) et pastille de fautes par cours, effacement rapide `#btn-clear-chapters-search`, et présélections rapides *Non terminés* (`#btn-chapters-preset-unfinished`), *Avec fautes* (`#btn-chapters-preset-mistakes`) et *Cours faits* (`#btn-chapters-preset-studied`, sélectionnant uniquement les chapitres ayant au moins une session enregistrée `totalDurationSeconds > 0` dans `lessonTracker.getLessonSummaries(getActiveModuleId())` via `chapterId` ou `lessonName` normalisé, avec resynchronisation de `Tout cocher` / `Tout décocher` et toast de confirmation). Sur desktop et **mobile portrait** : `#modal-chapters .modal-content` en `overflow: hidden` avec sections fixes (`flex-shrink: 0`) et `#chapters-checkboxes-container` (`.chapters-list`) en `flex: 1 1 auto; min-height: 0; overflow-y: auto; overscroll-behavior: contain;` (`max-height: none` en portrait) ; chaque `.chapter-select-item` a `flex-shrink: 0` et un layout `align-items: flex-start` avec césure propre (`.chapter-item-title`) sur portrait, sans double scroll ni compression verticale.
- **Extraction JSON Personnalisée (`#btn-open-notebook-export`, `#modal-notebook-export`, `src/services/notebookExport.js`)** : bouton dans `.notebook-top-bar` ouvrant une modale accessible permettant de sélectionner plusieurs modules, plusieurs cours (clés `moduleId::chapterTitle` avec recherche rapide), statuts (`all|unmastered|mastered|no-ai|flagged`) et types (`qcm|croq|clinical_case`), avec compteur en temps réel et téléchargement direct d'un fichier JSON structuré (`pediadrill.notebook.export.v1`).

### 3.7. Statistiques QCM Actionnables (`src/views/statsView.js` & `src/services/studyTracker.js`)
- **Lecture sans mutation** : `studyTracker.getDayRecord(dateStr)` ne crée jamais de jours fantômes dans `history` lors de la navigation ou du rendu des graphiques.
- **Arithmétique calendaire DST-safe** pour les streaks (`getStreakMetrics`), plages personnalisées (`getDaysByCustomRange`) et compte à rebours d'examen (`getExamCountdown`).
- **Invariant de fusion** : `mergeHistory()` garantit `totalQuestions = correctAnswers + wrongAnswers`, préserve `totalTimeCorrect`/`totalTimeWrong`/`avgTime*` et `dailyGoal`, et `mergeHistoryForModule()` isole chaque module.
- **Objectif quotidien personnalisé** : `resolveEffectiveDailyGoal()` applique `pedia_custom_daily_goal` s'il est défini, sinon le rythme calculé jusqu'à la date d'examen (ou l'estimation transparente par défaut sur 28 jours).
- **Infographies SVG proportionnelles & interactives** :
  - Graphique combiné (barres justes/fautes + courbe de vitesse) en `viewBox` proportionnel (`840×250`, sans distorsion) avec clic/tap/clavier (`Entrée`/`Espace`) mettant à jour le panneau de lecture `#stats-chart-readout`.
  - Heatmap GitHub 63 jours enrichie des mois en français, paliers en % d'objectif quotidien (rétrocompatible pour les jours antérieurs), et cellules cliquables mettant à jour `#stats-chart-readout` et sautant sur la journée sélectionnée.
- **Suivi des cours actionnable** : tri `#stats-chapter-sort` (`weakest`, `mistakes`, `mastered`, `alpha`), bouton d'effacement `#btn-clear-lesson-search`, et boutons 1-clic **Driller** / **Fautes** sur chaque carte de cours lançant immédiatement l'Arène.

### 3.8. Chronomètre & Suivi des Cours (`src/views/lessonView.js` & `src/services/lessonTracker.js`)
- **Chronomètre global & économe en batterie** :
  - État actif stocké globalement (`pedia_lesson_tracker_state_v1`) pour survivre aux changements de module ; à l'arrêt, la session est enregistrée dans la partition de son module d'origine.
  - `syncLessonTimerInterval()` ne lance `setInterval` que lorsque `activeTimer.isRunning && !activeTimer.isPaused && !document.hidden` (`0` intervalle en veille, pause ou onglet masqué ; resynchronisation immédiate au retour `visibilitychange`).
- **Intégrité multi-modules & tombstones** :
  - `mergeActiveTimer()` respecte strictement `updatedAt` afin qu'un snapshot distant obsolète ne ressuscite jamais un chrono arrêté.
  - `deleteSession()` enregistre un tombstone dans `pedia_deleted_lesson_session_ids_v1` respecté par `mergeSessions()` et synchronisé via Firestore.
  - `getLessonSummaries()` clé par `${moduleId}::${lessonName}` pour éviter toute collision entre modules partageant un intitulé identique (ex: *Autres*).
- **Matrice de couverture enrichie** : boutons sémantiques `<button type="button">` affichant le % de maîtrise QCM par cours et un badge ambre **« Cours vu • 0% QCM »** dès que des heures de cours sont enregistrées sans QCM pratiqué. Modale manuelle `#modal-manual-lesson-session` gérée par `openModal`/`closeModal`.

### 3.9. Traduction Instantanée au Surlignage (`src/services/translateService.js` & `src/utils/selectionTranslator.js`)
- Actif sur `#view-arena`, `#view-notebook`, `#modal-error`, `#modal-clinical-case-summary`, `#arena-ai-chatbox`, `#modal-search-bank` et `#modal-exam-sim`, avec garde `hasActiveTextSelection()` évitant les clics involontaires sur les options QCM.
- `translateWithGoogle()` découpe les textes longs tout en préservant exactement les sauts de paragraphes (`\n\n`).
- Ergonomie mobile & fiabilité : bouton explicite de fermeture `.translate-close-btn`, placement **sous** la sélection sur `(pointer: coarse)` pour éviter la barre native Android Copier/Partager, suivi au scroll/resize, séquences anti-réponses obsolètes, bouton **« Mentionner »** vers le Chat IA résolvant `[data-question-uid]` multi-vues, et enrichissement Gemini IA (*Sens médical*).

### 3.10. Dashboard, Onboarding, Paramètres & Raccourcis Clavier (`src/views/dashboardView.js`, `src/app.js`)
- **Header modulaire non imbriqué** : grille compacte à 2 colonnes (`.dashboard-module-pills` en `repeat(2, minmax(0, 1fr))` sur desktop et mobile) affichant **tous les modules de l'année sélectionnée** avec noms courts compacts (`.dash-mod-pill` réduit via `COMPACT_MODULE_LABELS` / `getCompactModuleLabel()`), les modules non encore disponibles étant grisés et désactivés (`disabled`, `.is-unavailable`, `aria-disabled="true"`), accompagnée du bouton date d'examen et du bouton catalogue complet 6 années / 46 modules.
- **Checklist d'Onboarding (`#dashboard-onboarding-card`)** : guide en 3 étapes (Date d'examen, Clé Gemini, Sync Google) avec liens profonds, masquage automatique à complétion ou fermeture définitive (`pedia_onboarding_dismissed`).
- **Sous-statistiques cliquables** : liens profonds vers le Carnet filtré (`unmastered`) ou les Statistiques.
- **Paramètres complets (`#modal-settings`)** : sélecteur cursus 6 ans, date d'examen avec aperçu DST-safe, objectif quotidien (auto vs fixe), apparence (Thème Sombre/Clair/Système + taille de police `sm`/`md`/`lg`), mode cas cliniques, traduction au surlignage, clés Gemini + bascule **opt-in** sync cloud des clés, sauvegarde/restauration locale v3, réinitialisation sécurisée de la progression, et vérification des mises à jour.
- **Raccourcis Clavier & Gestes Rapides (`src/app.js`, `src/utils/quickGestures.js`, `#modal-shortcuts`)** :
  - `Ctrl/Cmd+K` : Recherche Globale ; `?` : Aide raccourcis ; `Échap` : fermeture contextuelle (modale au sommet / chatbox / bulle).
  - En Arène : `A`–`E` (cocher/décocher), `Entrée` (valider / continuer), `Ctrl/Cmd+Enter` (soumettre CROQ), `F` (favori), `S` (passer pour aujourd'hui), `Z` (mode Zen), `H` (révéler/masquer cours), `T` (afficher/masquer clichés), `Shift+E` (explication IA), `◀`/`▶` (historique 5 QCM ou navigation entre sous-questions de cas clinique en modes `sequential` et `scroll` avec surbrillance `.clinical-card.is-active-step`, y compris après lancement via `#clinical-uncleaned-badge`).
  - **Gestes Rapides Souris / Tactile** (activés par défaut, réglables dans `#modal-settings` via `#btn-toggle-quick-gestures`, persistés en `pedia_quick_gestures_enabled`, backup v3 & Firestore) : hit-testing géométrique strict sur les glyphes de texte rendus (`isPointStrictlyOverTextGlyph()` via `Range.getClientRects()` dans `selectionTranslator.js` + `.option-text`/`.clinical-card-opt-text` en `flex: 0 1 auto`) empêchant toute sélection parasite ou ouverture de `.selection-translate-popover` lors d'un clic/double-clic dans le vide à proximité du texte, tout en préservant à 100 % le double-clic/surlignage appuyé directement sur un mot ; nettoyage anti-fantôme des timers/sélections au changement de question (`closeSelectionTranslatePopover({ clearSelection: true })`) ; **latence silencieuse de protection de 650 ms** (`QUESTION_TRANSITION_COOLDOWN_MS`, `markQuestionTransition()`, `evaluateOptionTapAction()`) déclenchée à chaque changement de question (`loadNextArenaQuestion`, `launchClinicalCaseRun`, `switchClinicalRunMode`, `focusClinicalScrollCard`, `renderClinicalSequentialView`) pour bloquer l'auto-validation par double-clic sur option, ignorer les clics résiduels `e.detail >= 2` à l'arrivée et bloquer la validation par `Entrée`/`Ctrl+Entrée` pendant 650 ms, tout en gardant le clic simple (`e.detail <= 1`) et les boutons « Valider / Vérifier » 100 % fonctionnels immédiatement ; hors glyphes de texte et après les 650 ms, double-appui rapide (`≤ 480 ms`) sur une proposition QCM non répondue en Arène / Cas clinique séquentiel (`ensureOptionSelected` + `handleSubmitQcm`) et en Cas clinique déroulant (`ensureClinicalScrollOptionSelected` + `validateClinicalCardSubQuestion`), et en Arène (question active pour `prev` hors `.option-item`, correction pour `next`/`prev` y compris sur `.option-item`) / `#modal-error` / historique / Cas clinique séquentiel (avant évaluation hors `.option-item`, après évaluation y compris sur `.option-item`) / Cas clinique déroulant (`navClinicalScrollStep`) / `#modal-clinical-case-summary` / Concours Blanc actif (hors `.exam-sim-option-item`) : **double clic gauche** = Suivant et **double clic droit** = Précédent (`navigateToDistinctPreviousQuestion()` sautant la question courante).
  - Raccourcis isolés lorsque une modale, un champ de saisie, le chatbox IA ou une touche modificatrice (`Ctrl`/`Meta`/`Alt`) est actif.

---

## 4. Spécifications UI, Accessibilité, Thèmes & Responsive

- **Thèmes Sombre & Clair (`src/style.css`)** :
  - Thème sombre cyber-médical par défaut (`#070b14` fond, `#121d33` cartes, `#00d4ff` cyan, `#10b981` émeraude, `#ef4444` rose, `#f59e0b` ambre, `#8b5cf6` violet).
  - Thème clair clinique (`[data-theme="light"]`, fond ardoise clair `#f4f7fb`, cartes blanches `#ffffff`, contraste WCAG AA sur textes, badges, modales et graphiques).
  - 3 échelles typographiques (`[data-font-size="sm" | "md" | "lg"]`) pilotées par `appState.applyReadingPrefs()`.
- **Accessibilité & Mouvement (`uiDialogs.js`, `src/style.css`, `template.html`)** :
  - Viewport respectueux de l'accessibilité (`viewport-fit=cover`, sans `user-scalable=no` ni `maximum-scale=1`).
  - Pile de modales `openModal`/`closeModal` avec `role="dialog" aria-modal="true"`, piège de focus, restauration du focus à la fermeture, et `body.modal-open` masquant le bouton flottant IA (`z-index` modales `1000`–`10500` > FAB `400`).
  - Confirmations destructives (`isDanger: true`) focalisées par défaut sur « Annuler » avec blocage de `Entrée`.
  - Prise en charge de `@media (prefers-reduced-motion: reduce)` dans CSS et dans `triggerMasteryConfetti()` (avec `useWorker: false` + `worker-src 'self' blob:` CSP).
  - Toasts empilables (`#pedia-toast-stack`, max 3 visibles, positionnés en haut à droite sur Desktop et haut-centre sur Mobile, `pointer-events: none` sur le conteneur et les toasts informatifs pour ne jamais masquer les boutons de modales) avec `role="alert"` / `role="status"`.
  - Pilule flottante `#btn-exit-zen-floating` permettant de quitter le mode Zen à la souris/tactile, et fallback `.medical-media-fallback` en capture `error` (sans `onerror` inline) pour les clichés indisponibles.
- **Ergonomie Mobile Portrait (`390×844` vérifié à `0 px` de débordement horizontal)** :
  - Cibles tactiles relevées à `40–44 px` minimum sur `@media (pointer: coarse), (max-width: 768px)` (`.btn-google-header`, `.user-profile-badge`, `.btn-option-eliminate`, `.dash-mod-pill`, `.btn-snooze-question`, `.btn-start-clinical-case`, `.clinical-uncleaned-badge`, `.btn-toggle-clinical-accordion`), `flex-wrap: wrap` sur l'en-tête, `touch-action: manipulation`, et modales bottom-sheet (`max-height: 90dvh`).

---

## 5. Synchronisation Multi-Appareils & Architecture Firestore (`src/services/firebaseSyncService.js`)

- **Authentification Hybride** : native Google Play Services (`@capacitor-firebase/authentication` 8.5.2) sur Android ; `signInWithPopup` avec fallback `signInWithRedirect` uniquement sur `auth/popup-blocked` sur Web (aucune redirection forcée si l'utilisateur ferme le popup).
- **Documents Firestore (`users/{uid}/...`)** :
  1. **`profile/state`** : `activeModuleId`, `examDates`, `settings` (`clinicalCaseMode`, `highlightTranslateEnabled`, `highlightTranslateLang`, `theme`, `fontSize`, `customDailyGoal`, `syncGeminiKeys`, et `geminiApiKey` uniquement si opt-in), `activeLessonTimer`, `lessonSessions`, `deletedLessonSessionIds`, `lastWriteId`, `updatedAt`.
  2. **`modules/{moduleId}`** : `stats` compactées, `queue`, `cursor`, `selectedChapterIds`, `totalMistakesCount`, `snoozedQuestions`, `flaggedQuestions`, `personalNotes`, `personalNotesUpdatedAt`, `dismissedNoteUids`, `activeDrillMode`, `todayTracker`, `studyHistory`, `firstPassRecords`, `notesCount`, `notesChunksCount`, `lastWriteId`, `updatedAt`.
  3. **`modules/{moduleId}/notes_chunks/chunk_{i}`** : paquets bornés à `50` notes **et `350 Ko` sérialisés max** (sous la limite Firestore de 1 Mo) avec `updatedAt`. Reconnexion automatique via `_pendingPush` + `window.addEventListener('online')`.
- **Garanties d'Intégrité Sync** :
  - `FieldValue.serverTimestamp()` toujours attaché **après** `sanitizeForFirestore()`.
  - File d'écriture sérialisée (`isPushing` + `_pendingPush`) et filtre anti-écho par `lastWriteId` + `hasPendingWrites`.
  - Protection contre la corruption inter-modules dans `pullFromFirestore()` (relecture de `getActiveModuleId()` après mise à jour profil + `try/finally` sur `_remoteSnapshotDepth`).
  - `mergeStates()` pur (ne mute pas les singletons globaux) : préserve `cursor = 0`, préserve les décrémentations de pénalité au plafond `target === 10` (départage par nombre de fautes), fusionne `flaggedQuestions`, `personalNotes` (LWW par UID) et `dismissedNoteUids` (suppression des notes écartées).
  - Migration automatique de l'ancien schéma `pedia/progress` (`fetchLegacyPediaNotes`) et nettoyage propre de `authUnsubscribe`.

---

## 6. Architecture Mobile Native Android, PWA, Déploiement & Mises à Jour

- **Capacitor 8 & Android (`capacitor.config.json`, `android/`)** :
  - Package : `com.pediadrill.app` | Version : `1.9.4` (`versionCode 61`) | `webDir: "dist"` | `allowMixedContent: false`.
  - Sécurité & rendu natif : `android:allowBackup="false"` dans `AndroidManifest.xml` ; `styles.xml` configuré en thème sombre `#070b14` (`Theme.AppCompat.DayNight.NoActionBar`, `windowBackground`, `statusBarColor`, `navigationBarColor`, `postSplashScreenTheme`).
  - Empreintes Debug Keystore unifié (`android/app/debug.keystore`) :
    - SHA-1 : `87:31:A9:DF:46:90:4F:A3:3C:C0:79:DC:45:C5:BD:69:95:0B:A2:76`
    - SHA-256 : `98:3A:55:73:39:BC:3B:5F:0C:BC:6C:3F:33:60:DF:E6:06:59:96:0C:74:BC:A0:BC:CB:50:D0:41:80:EF:C9:6E`
  - Bouton Retour matériel Android (`@capacitor/app` 8.1.2) parcourant dans l'ordre : bulle de traduction → confirmation → lightbox → chatbox IA → bilan cas clinique → modale d'erreur → Concours Blanc → Recherche Globale → mise à jour → autres modales → retour Dashboard → `exitApp()`.
  - Enregistrement Service Worker automatiquement ignoré en contexte natif Capacitor.
- **PWA Offline-First (`manifest.json`, `sw.js`, `vercel.json`)** :
  - 4 icônes PNG anti-aliased (`192`, `512`, `maskable-512`, `apple-touch-icon 180`), `id: "/"`, `scope: "./"`, `lang: "fr"`, 3 raccourcis PWA (Arène, Carnet, Stats).
  - `sw.js` (`CACHE_NAME = 'pedia-drill-v1.9.4'`, auto-synchronisé par `build-bundle.cjs`) : pré-cache résilient (`Promise.allSettled`) des assets cœur hashés, **Cache-First** sur `/assets/*` (immuables), `event.waitUntil` sur tous les `cache.put()`, `/api/*` en Network-Only strict, et cache externe borné (`pedia-drill-external-v1`, plafond FIFO 200) pour Google Fonts, Firebase SDK et médias Supabase. Notification non intrusive de mise à jour SW via toast actionnable (sans `window.location.reload()` brutal).
  - `vercel.json` : **CSP durcie sans `'unsafe-inline'` ni `'unsafe-eval'` dans `script-src`** + `frame-ancestors 'none'`, `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, cache `public, max-age=31536000, immutable` sur `/assets/*`, cache SWR 24h/7j sur `/vendor/*` et icônes, et `no-cache, no-store` sur `/sw.js`.
  - `firestore.rules` : isolation utilisateur stricte avec validation explicite des chemins autorisés (`users/{userId}/profile/state`, `modules/{moduleId}`, `notes_chunks/{chunkId}`), regex d'identifiants et plafonds de clés.
  - `robots.txt` & `sitemap.xml` servis à la racine et dans `dist/`.
  - `android/app/build.gradle` : `minifyEnabled true` et `shrinkResources true` activés en `release`.
- **Mises à jour In-App & CI/CD (`updateService.js`, `.github/workflows/ci.yml`, `.github/workflows/build-and-release.yml`)** :
  - Vérification GitHub Releases sans en-tête `User-Agent`, timeout `10 s`, cooldown `4 h` écrit uniquement sur `200`/`404`, validation stricte des URLs de téléchargement APK via `sanitizeUrl` (`github.com`, `objects.githubusercontent.com`, `release-assets.githubusercontent.com`).
  - Workflow CI continu (`.github/workflows/ci.yml`) sur `push` (`main`) et `pull_request` : Gitleaks secret scanning, `npm audit --audit-level=high`, build production, `node -c` et `npm test`.
  - Workflow Release (`.github/workflows/build-and-release.yml`) : `npm ci`, gate SCA `npm audit --audit-level=high`, `node build-bundle.cjs`, `node -c`, `npm test`, cache Gradle, compilation APK Release signée si `ANDROID_KEYSTORE_BASE64` est configuré (sinon fallback debug avec avertissement) et publication automatique de la Release GitHub.

---

## 7. Pipeline de Compilation, Performance & Qualité

- **Assemblage & Découpage Immuable (`build-bundle.cjs` & `build.cjs`)** :
  - Assemble les **23 modules ES** en une IIFE `src/app.bundle.js`, puis émet des fichiers externes minifiés/compactés avec hash de contenu dans `assets/` (et `dist/assets/`) : `style.<hash>.css` (`~194 Ko`), `app.<hash>.js` (`~787 Ko`, vérifié `vm.Script`), `chapters.<hash>.js` (`~13 Ko`), `boot.<hash>.js` (`~2,7 Ko`, zéro `<script>` inline) et banques lazy par module (`pediatrie`, `psychiatrie`, `gynecologie_5`) chargées à la demande (`window.ensureModuleDatasetLoaded`) avec préchargement idle hors `saveData`.
  - **`index.html` / `dist/index.html` allégé à `~135 Ko` (-99 % par rapport au monolithe 13,65 Mo)** avec strictement **1 seul `</html>`**, `robots.txt`, `sitemap.xml`, 4 icônes PNG et vendors locaux (`lucide.min.js`, `confetti.browser.min.js`).
  - **`agentation.bundle.js` réservé au mode développement** (`npm run build:dev` / `--dev`), exclu de `index.html`, `dist/` et `sw.js` en production (-591 Ko).
  - **Cache IA & Observabilité** : déduplication *Singleflight* + cache L1 client 10 min dans `src/services/gemini.js` ; anti-spoofing IP (`x-vercel-forwarded-for`), rate-limit `GET`/`POST`, cache L1 serveur 5 min et logs structurés JSON `emitAiMetric()` dans `api/ai.js`.
- **Optimisations Sous le Capot** :
  - Index Hash Map $O(1)$ (`questionsMap`, `findQuestionGlobally`, `getModuleNoteCount`, `WeakMap` Search Bank), mémoïsation `_cachedMetrics`, batching `DocumentFragment` dans le Carnet, **0 appel `refreshLucide()` non scopé** dans tout `src/`, 0 intervalle de timer inactif, 0 `alert()`/`confirm()`, 0 `behavior: 'smooth'`, et copie superficielle dans `answeredHistory`.
- **Intégrité des Données & Suite de Tests (`npm test`)** :
  - **100 tests automatisés** (`node --test tests/*.test.js`) répartis sur **11 fichiers** couvrant formatage/XSS/`sanitizeUrl`, sécurité et verrouillage `/api/ai` (`majeurdepromowb@gmail.com` + RS256 + origines strictes + rate-limit), moteur SRS/modes ciblés/sauvegarde v3/`dismissedNoteUids`, synchronisation Firestore/catalogue/DST/`UpdateService`, traduction `\n\n` & hit-testing strict sur glyphes, `StudyTracker`/`LessonTracker`, gestes rapides souris/tactile, Concours Blanc, Export Carnet, intégrité intégrale des **5 275 questions** médicales (`dataIntegrity.test.js`), et conformité du bundle de production (`bundleAndViews.test.js`).
  - Validation complémentaire E2E en navigateur Chromium réel (Desktop `1440×900` & Mobile `390×844`, thèmes Sombre & Clair) : `0` erreur console, `0` erreur JS non gérée, `0 px` de débordement horizontal, `0` icône Lucide manquante.
