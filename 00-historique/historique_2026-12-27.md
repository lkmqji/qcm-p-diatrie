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
