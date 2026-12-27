# Historique des modifications — 2026-12-27

## 13:44 — Release v1.9.0 (versionCode 57) : Sécurité `/api/ai`, CSP/HSTS, Firestore Rules, Résilience Offline & Qualité Pédagogique
- **Incrémentation de version** : passage de `1.8.9` (`versionCode 56`) à `1.9.0` (`versionCode 57`) dans :
  - `package.json`
  - `src/services/updateService.js`
  - `android/app/build.gradle`
  - `template.html`
  - `00-historique/MASTER_PRODUCT_TECHNICAL_CONTEXT.md`
  - `sw.js` (`pedia-drill-v1.9.0`, synchronisé automatiquement par `build-bundle.cjs`).
- **Résumé des changements publiés dans `v1.9.0`** :
  - **Vague 1 (Sécurité & Quick Wins)** : verrouillage exclusif de `/api/ai` au compte `majeurdepromowb@gmail.com` via vérification cryptographique Firebase ID Token RS256, CORS strict, rate-limiting IP, en-têtes CSP/HSTS (`vercel.json`), règles d'isolation utilisateur `firestore.rules`, support de la signature Release Android via secrets GitHub Actions, corrections `searchBankView.js`, `statsView.js`, `lessonView.js`, `examSimView.js`, nettoyage `build-psy-data.cjs` et `defer` sur `lucide.min.js`.
  - **Vagues 2 à 4 (Stockage, Sync, Pédagogie & Accessibilité)** : cache LRU `aiExplanationsCache` et historique chat borné dans `arenaView.js`, file d'attente hors-ligne et `notes_chunks` borné (`350 Ko`) dans `firebaseSyncService.js`, `lessonTracker.js` dynamique, fallback `503 Offline` dans `sw.js`, champs temporels SRS (`lastReviewedAt`, `intervalDays`, `nextReviewAt`) dans `queueEngine.js`, historique persistant des concours blancs dans `examSimView.js`, restauration du focus clavier, remplacement de `window.onclick`, correctifs `selectionTranslator.js` et échappement `escapeHtml` dans `dashboardView.js`.
- **Déploiement** : bundles compilés (`index.html`, `src/app.bundle.js`, `dist/`, `sw.js`), `cap sync android` effectué, APK local `PediaDrill.apk` compilé avec succès, push `main` (Vercel) et tag `v1.9.0` (GitHub Actions Release Android) lancés.

## 2026-12-27 14:35 — Correctifs complets issus du rapport de recette E2E (P1 / P2 / P3 & Upgrades)

### Correctifs P1 (Critiques & Console CSP)
- **Toasts non-bloquants (`src/style.css`)** : Déplacement de `.pedia-toast-stack` en haut à droite sur Desktop (`pointer-events: none` sur les toasts informatifs, `pointer-events: auto` uniquement sur les boutons internes) afin de ne plus jamais recouvrir « Valider la sélection » dans `#modal-chapters`, « Enregistrer » dans `#modal-settings` ou les pilules du Dashboard.
- **CSP Confetti (`src/utils/uiDialogs.js`, `vercel.json`)** : Passage de `useWorker: false` dans `triggerMasteryConfetti()` et ajout de `worker-src 'self' blob:;` dans la politique CSP de `vercel.json` pour éliminer l'erreur `Creating a worker from 'blob:...'`.
- **Agentation conditionnel en production (`build-bundle.cjs`)** : Chargement conditionnel d'`agentation.bundle.js` uniquement sur `localhost`/`127.0.0.1` ou `?agentation=1` pour supprimer les erreurs console CSP vers `http://localhost:4747` en production Vercel tout en gardant le fichier disponible localement et en cache PWA.
- **Fallback clichés médicaux (`src/views/arenaView.js`, `src/style.css`)** : Écouteur délégué en capture sur les erreurs `<img>` (`.medical-media-img`, `.search-bank-media-thumb`, 0 `onerror` inline) affichant un encart propre `.medical-media-fallback` lorsque des images Supabase renvoient `HTTP 400`.

### Correctifs P2 (Fonctionnel, Rendu, Perf & Mobile)
- **Décodage des entités HTML & Markdown CROQ (`src/utils/formatters.js`, `src/services/gemini.js`)** : Décodage sécurisé (`decodeSafeTextEntities`) avant `escapeHtml()` dans `parseMarkdownInline()` et `formatMedicalContent()` pour afficher `<` au lieu de `&lt;` sans affaiblir la protection XSS ; mise en ligne unique de `corrStr` dans la Règle d'Or locale pour éviter les `**...**` non fermés.
- **Carnet de Raisonnement (`src/views/notebookView.js`)** : Rendu paresseux (groupes repliés par défaut au-delà de 3 chapitres hors filtre, hydratés au clic ou via *Tout déplier*) supprimant la latence DOM entre Pédiatrie et Psychiatrie ; correction a11y (bouton *Driller ce cours* frère et non imbriqué dans le toggle de chapitre).
- **CTA Dashboard & accords (`src/views/dashboardView.js`)** : Alignement immédiat du compteur `#btn-start-random` sur `modeCounts[activeMode]` au retour sur un module avec mode mémorisé, et correction des accords singulier/pluriel (`1 cours sélectionné`).
- **Cas Cliniques Déroulant (`src/views/clinicalCaseView.js`, `src/style.css`)** : Application dynamique de `.is-active-step` au clic sur chaque `.clinical-card` / option, et ajout de `padding-bottom: 84px` sur `#arena-clinical-scroll-container` pour éviter tout chevauchement avec le FAB Tuteur IA.
- **Mobile Portrait `390×844` (`src/style.css`)** : Passage de `.modal-chapters-actions-bar` en `flex-wrap: wrap` avec recherche pleine largeur (`100%`) dans `#modal-chapters`.

### Correctifs P3 & Upgrades (Raccourcis, Zen, Stats, A11y & Concours Blanc)
- **Raccourcis clavier (`src/app.js`, `src/views/arenaView.js`)** : Support universel `1–5` (y compris claviers AZERTY via `e.code` `Digit1–5`/`Numpad1–5`) et mise à jour de l'aide en `[A-E / 1-5] cocher`.
- **Mode Zen (`src/views/arenaView.js`, `src/app.js`, `template.html`, `src/style.css`)** : Synchronisation unifiée via `arenaSyncZenButtonUI()` et ajout d'une pilule flottante `#btn-exit-zen-floating` (« Quitter Zen (Z) ») visible en mode Zen.
- **Accessibilité & Libellés (`src/views/notebookView.js`, `src/app.js`, `template.html`)** : Synchronisation d'`aria-pressed` sur *Par cours* / *Liste continue*, ajout d'`aria-expanded` sur `#btn-toggle-firebase-config`, et bascule dynamique `Tout cocher` ↔ `Tout décocher` dans `#modal-chapters`.
- **Statistiques & Saisie Manuelle (`src/style.css`, `src/views/lessonView.js`)** : Autorisation du retour à la ligne sur `.kpi-label` (fin des titres tronqués), plafonnement `.heatmap-svg` (`max-width: 420px; max-height: 220px`), et focus initial sur `#manual-hours` dans `#modal-manual-lesson-session` pour ne plus masquer les champs par le dropdown.
- **Concours Blanc (`template.html`)** : Ajout des formats courts **5 questions (Express)** et **10 questions (Mini-Sprint)** dans `#exam-sim-count`.

## 2026-12-27 14:56 — Release v1.9.1 (`versionCode 58`) — Déploiement Vercel & Release Android
- **Version** : `v1.9.1` (`versionCode 58`).
- **Contenu de la release** : Correctifs complets issus de la recette E2E (toasts non-bloquants haut-droite, CSP `worker-src` + `useWorker: false` confetti, `agentation.bundle.js` conditionnel local/opt-in, fallback clichés médicaux, décodage entités HTML `&lt;` et Markdown Règle d'Or CROQ, rendu paresseux & a11y du Carnet, CTA Dashboard & accords singulier/pluriel, Cas Cliniques Déroulant `.is-active-step` & marge FAB, recherche `#modal-chapters` pleine largeur sur mobile `390 px`, raccourcis `1–5` AZERTY, pilule flottante Mode Zen, KPI/Heatmap Statistiques, Concours Blanc Express `5/10 Q`).
- **Déploiements** : Push sur `origin main` (déploiement automatique Vercel) et tag `v1.9.1` (déclenchement GitHub Actions Release Android `PediaDrill.apk`).

## 2026-12-27 21:55 — Restauration d'Agentation partout (`build-bundle.cjs`)
- **Restauration** : suppression du chargement conditionnel (`localhost`/`127.0.0.1` ou `?agentation=1`) introduit en `v1.9.1` dans `build-bundle.cjs`.
- **Comportement actuel** : `<script src="agentation.bundle.js"></script>` est à nouveau injecté de manière inconditionnelle dans `index.html` et `dist/index.html` (local, production Vercel et APK Android).
- **Synchronisation** : reconstruction du bundle via `node build-bundle.cjs` et mise à jour de `MASTER_PRODUCT_TECHNICAL_CONTEXT.md`.

## 2026-12-27 21:58 — Release v1.9.2 (`versionCode 59`) — Déploiement Vercel & Release Android
- **Version** : `v1.9.2` (`versionCode 59`).
- **Contenu de la release** : Restauration du chargement inconditionnel d'`agentation.bundle.js` dans `build-bundle.cjs`, `index.html` et `dist/index.html` (actif partout : local, production Vercel et APK Android).
- **Déploiements** : Push sur `origin main` (déploiement automatique Vercel) et tag `v1.9.2` (déclenchement GitHub Actions Release Android `PediaDrill.apk`).

## 2026-12-27 22:12 — Modale chapitres : ajout du preset « Cours faits » (cours avec chrono enregistré)
- **Interface (`template.html`)** : Ajout du bouton `#btn-chapters-preset-studied` (`check-circle` + **Cours faits**) dans `#modal-chapters .chapters-presets-row`, à côté de *Non terminés* et *Avec fautes*.
- **Logique (`src/views/notebookView.js`)** : Import de `lessonTracker`, calcul par chapitre de `data-has-chrono` à partir des sessions enregistrées (`lessonTracker.getLessonSummaries(getActiveModuleId())`, `totalDurationSeconds > 0`, matching par `chapterId` ou `lessonName` normalisé, sans inclure le chrono actif non sauvegardé). Le clic remplace la sélection actuelle, resynchronise `Tout cocher` / `Tout décocher` (`syncToggleAllChaptersBtnLabel()`) et affiche un toast de confirmation.
- **Compilation & vérification** : `node build-bundle.cjs` réussi (`src/app.bundle.js`, `index.html`, `dist/index.html`) et vérifications `node -c` validées (`src/app.js`, `src/app.bundle.js`, `src/views/notebookView.js`).

## 2026-12-27 22:14 — Release v1.9.3 (`versionCode 60`) — Déploiement Vercel & Release Android
- **Version** : `v1.9.3` (`versionCode 60`).
- **Contenu de la release** : Ajout du bouton preset **Cours faits** (`#btn-chapters-preset-studied`, icône `check-circle`) dans `#modal-chapters .chapters-presets-row` permettant de sélectionner en un clic tous les cours ayant un chrono (session enregistrée dans `lessonTracker` pour le module actif), avec resynchronisation de `Tout cocher` / `Tout décocher` et toast de confirmation.
- **Déploiements** : Push sur `origin main` (déploiement automatique Vercel) et tag `v1.9.3` (déclenchement GitHub Actions Release Android `PediaDrill.apk`).


## 2026-12-27 22:35 — Checkpoint `version1` & Remédiation Complète de l'Audit (Performance Web, Sécurité, Cache IA, Firestore & CI/CD)
- **Checkpoint Git** : Création du tag annoté `version1` sur le commit `6bce96b` (`v1.9.3`) avant l'application des optimisations.
- **Découpage & minification du monolithe HTML (`AUD-01`, `AUD-04`, `build-bundle.cjs`, `build.cjs`, `src/views/dashboardView.js`)** :
  - Réduction de `index.html` et `dist/index.html` de **13 652,4 Ko (13,65 Mo) → 134,7 Ko (-99,0 %)** grâce à l'externalisation en fichiers hashés immuables dans `assets/` (et `dist/assets/`) : `style.<hash>.css` minifié (`193,5 Ko`), `app.<hash>.js` compacté et vérifié par `vm.Script` (`787,3 Ko`), `chapters.<hash>.js` (`13,1 Ko`), `boot.<hash>.js` (`2,7 Ko`, zéro `<script>` inline) et banques lazy par module (`pediatrie`, `psychiatrie`, `gynecologie_5`) chargées à la demande (`window.ensureModuleDatasetLoaded`) avec préchargement en arrière-plan hors `saveData`.
  - Exclusion de l'outil dev `agentation.bundle.js` (`590,9 Ko`) des builds de production (`index.html`, `dist/`, `sw.js`), conservé uniquement avec `npm run build:dev` (`--dev`).
- **Sécurité Web, API, Firestore, Dépendances & Android (`AUD-02`, `AUD-03`, `AUD-05`, `AUD-06`, `AUD-11`)** :
  - `npm audit fix` : élimination des vulnérabilités Critique (`cross-spawn`) et Haute (`tar`) — **0 CVE High/Critical**.
  - `vercel.json` : durcissement CSP avec suppression totale de `'unsafe-inline'` et `'unsafe-eval'` dans `script-src`, ajout de `frame-ancestors 'none'`, et cache `public, max-age=31536000, immutable` sur `/assets/(.*)`.
  - `api/ai.js` : anti-spoofing IP priorisant `x-vercel-forwarded-for`, rate-limit étendu à `GET /api/ai`, télémétrie structurée JSON `emitAiMetric()` (zéro PII), et cache L1 serveur 5 min sur requêtes déterministes.
  - `firestore.rules` : restriction explicite aux chemins `profile/state`, `modules/{moduleId}` et `notes_chunks/{chunkId}` avec validation de motifs et limites de champs.
  - `android/app/build.gradle` : activation de `minifyEnabled true` et `shrinkResources true` en build `release`.
- **Cache IA Client, Service Worker, SEO & CI/CD (`AUD-07`, `AUD-08`, `AUD-12`)** :
  - `src/services/gemini.js` : déduplication *Singleflight* (`_inflightRequests`) et cache L1 client 10 min (`_responseCache`).
  - `sw.js` : stratégie **Cache-First** sur `/assets/*` (immuables) et synchronisation automatique des assets hashés.
  - Ajout de `robots.txt`, `sitemap.xml` (copiés dans `dist/`), création de `.github/workflows/ci.yml` (`gitleaks`, `npm audit --audit-level=high`, build, `node -c`, `npm test` sur `main`/PR) et ajout du gate SCA dans `.github/workflows/build-and-release.yml`.
- **Validation** : `node build-bundle.cjs`, `node -c` et `node --test tests/*.test.js` (**100/100 tests passés** en `8,64 s`).

## 2026-12-27 22:40 — Release v1.9.4 (`versionCode 61`) — Déploiement Vercel & Release Android
- **Version** : `v1.9.4` (`versionCode 61`), incrémentée depuis `v1.9.3` (`versionCode 60`) après le checkpoint git `version1`.
- **Contenu de la release** : Optimisations complètes issues de l'audit (allègement `index.html` de `13,65 Mo → 134,7 Ko` avec assets hashés immuables et banques QCM lazy-loadées, retrait d'`agentation.bundle.js` en production, CSP durcie sans `'unsafe-inline'`/`'unsafe-eval'` sur `script-src`, `npm audit fix` 0 CVE High/Critical, `api/ai.js` anti-spoofing IP + logs JSON structurés + cache L1 serveur 5 min, `gemini.js` Singleflight + cache L1 client 10 min, `firestore.rules` durcies, Android `minifyEnabled`/`shrinkResources`, `robots.txt`/`sitemap.xml`, et workflow CI `.github/workflows/ci.yml`).
- **Déploiements** : Bundle de production recompilé, `cap sync android` effectué, APK local `PediaDrill.apk` recompilé, push sur `origin main` (déploiement automatique Vercel) et tag `v1.9.4` (déclenchement GitHub Actions Release Android `PediaDrill.apk`).
