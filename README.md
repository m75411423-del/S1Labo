# SNLabo — Première S1 Sénégal

Première version du site SNLabo : page d'accueil premium, aperçu des matières et interface d'inscription / connexion préparée pour Supabase.

## Fichiers
- `index.html` : structure du site
- `css/style.css` : design responsive
- `js/app.js` : interactions et authentification Supabase

## 1. Publier le projet sur GitHub
1. Ouvre ton dépôt GitHub `S1Labo`.
2. Ajoute les fichiers et dossiers de cette archive à la racine du dépôt.
3. Vérifie que `index.html` est à la racine.

## 2. Activer les comptes avec Supabase
1. Crée un projet sur https://supabase.com/.
2. Dans **Project Settings → API**, récupère l'URL du projet et la clé `anon` / publishable.
3. Dans `js/app.js`, remplace `SUPABASE_URL` et `SUPABASE_ANON_KEY`.
4. Dans Supabase → Authentication → URL Configuration, ajoute l'adresse de ton site dans les URL autorisées.
5. Pour tester en local, utilise un serveur local (par exemple l'extension Live Server de VS Code).

La clé anon/publishable peut être utilisée côté navigateur avec des règles RLS correctement configurées. Ne place jamais la clé `service_role` dans le code du site.

## 3. Publier avec GitHub Pages
Dans le dépôt : **Settings → Pages → Deploy from a branch → main → /(root) → Save**.
GitHub affichera l'adresse publique du site après le déploiement.

## État actuel
- Page d'accueil et design responsive : prêts.
- Fenêtre d'inscription / connexion : interface prête.
- Authentification réelle : nécessite la configuration Supabase.
- Cours, exercices, corrections, rôles administrateur et base de données pédagogique : prochaines étapes.
- La zone privée doit être protégée par des politiques RLS côté Supabase ; masquer une section en JavaScript ne constitue pas une protection des données.
