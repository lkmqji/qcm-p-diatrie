# Historique des modifications — 2026-12-05

## 19:45 — Ajout des séries ECOS 1 et ECOS 2 dans le module Psychiatrie et support des cas cliniques progressifs multi-parties
- **Ajouts de contenu médical (`Psychiatrie`)** :
  - `qcm-psy/ecos_1.json` (**ECOS 1**, session Mai 2025, CHU Mohamed Lamine Debaghine) : ajout de **20 questions** structurées en 2 cas cliniques progressifs de 10 questions chacun (`1.1` à `1.10` en 3 parties : dyskinésie aiguë, syndrome malin des neuroleptiques, schizophrénie paranoïde ; `2.1` à `2.10` en 2 parties : dépression mélancolique / Cotard, trouble bipolaire de type I), avec consignes `(RJ)`/`(RF)` explicites et corrections détaillées.
  - `qcm-psy/ecos_2.json` (**ECOS 2**, session Décembre 2023) : ajout de **20 questions** comprenant 10 QCM indépendants (`1` à `10`, incluant la mention `(RF)` omise à l'impression sur la question 4) et 1 dossier clinique complet de 10 questions (`1.1` à `1.10` : schizophrénie paranoïde, rationalisme morbide, pharmacologie et effets indésirables des neuroleptiques).
- **Améliorations techniques associées** :
  - `build-psy-data.cjs` : préservation optionnelle du champ `session` lors de la compilation vers `src/data/psy_chapters.{json,js}` et `src/data/psy_questions.{json,js}` (**22 cours / séries**, **901 questions** en Psychiatrie, soit **2 805 questions** au total).
  - `src/services/moduleCatalog.js` : mise à jour des compteurs de 5ème année (`coursesCount: 213`, `qcmCount: 9575`) et du module `psychiatrie` (`courses: 22`, `qcm: 901`).
  - `src/views/clinicalCaseView.js` : prise en charge native des cas cliniques progressifs à énoncés évolutifs par sous-question sans spoiler des parties suivantes en mode **Séquentiel** (`renderClinicalSequentialView`), avec encart d'évolution intercalé en mode **Déroulant** (`renderClinicalScrollView`), affichage fidèle dans l'**Historique** (`renderClinicalCaseHistoryView`) et contexte progressif transmis au **Tuteur IA** (`buildClinicalCaseContext`).
  - `tests/dataIntegrity.test.js` : ajout d'un test dédié certifiant la présence, le décompte, les réponses justes, les consignes `(RJ)`/`(RF)` et les explications des séries `ECOS 1` et `ECOS 2`.
  - Compilation complète exécutée via `node build-psy-data.cjs` et `node build-bundle.cjs` (`src/app.bundle.js`, `index.html`, `dist/`).
- **Tests & Vérifications** :
  - `npm.cmd test` (`node --test tests/*.test.js`) : **98/98 tests réussis** (8 suites, 0 échec).
  - Vérification syntaxique (`node -c`) validée sur `src/app.js`, `src/app.bundle.js`, `src/views/clinicalCaseView.js` et `src/services/moduleCatalog.js`.

## 21:00 — Release v1.7.9 (versionCode 46)
- **Version** : `v1.7.9` (`versionCode 46`).
- **Contenu** : Ajout des deux séries d'examen `ECOS 1` (Mai 2025, 20 QCM en 2 cas cliniques progressifs) et `ECOS 2` (Décembre 2023, 10 QCM + 1 cas clinique de 10 QCM) dans le module **Psychiatrie** (22 séries, 901 questions ; 2 805 questions au total), support natif des cas cliniques progressifs multi-parties sans spoiler en Séquentiel/Déroulant/Historique/IA, et test d'intégrité dédié.
- **Déploiement** : `node build-bundle.cjs`, `cap sync android`, `build-apk.bat`, commit & tag `v1.7.9` poussés vers GitHub (Vercel + GitHub Actions Release).
