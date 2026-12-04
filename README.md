# Atelier Numérique 6e — CRCN / Pix (Domaines 1 à 5)

Application éducative interactive et gratuite destinée aux élèves de 6e (11–12 ans) pour réviser et valider les **5 domaines du référentiel CRCN / Pix** à partir d'une page d'accueil permettant de choisir le domaine (1 à 5) :

- **Domaine 1 — Information et données** (`1.1` recherche et veille, `1.2` gérer des données, `1.3` traiter des données) — 3 chapitres illustrés + 45 exercices corrigés.
- **Domaine 2 — Communication et collaboration** (`2.1` interagir, `2.2` partager et publier, `2.3` collaborer, `2.4` s'insérer dans le monde numérique) — 4 chapitres illustrés + 60 exercices corrigés.
- **Domaine 3 — Création de contenus** (`3.1` documents textuels, `3.2` documents multimédia, `3.3` finalité et licences Creative Commons) — 3 chapitres illustrés + 45 exercices corrigés.
- **Domaine 4 — Protection et sécurité** (`4.1` sécuriser l'environnement numérique, `4.2` protéger les données personnelles et la vie privée, `4.3` protéger la santé, le bien-être et l'environnement) — 3 chapitres illustrés + 45 exercices corrigés.
- **Domaine 5 — Environnement numérique** (`5.1` résoudre des problèmes techniques, `5.2` évoluer dans un environnement numérique) — 2 chapitres illustrés + 30 exercices corrigés.

---

## Structure du projet

- `index.html` : point d'entrée HTML et polices.
- `src/data/curriculum.ts` : définition des 5 domaines CRCN et contenu pédagogique complet des 15 chapitres (`1.1` à `5.2`, avec 6 sections navigables, tableaux comparatifs, illustrations/schémas et encadrés « À retenir » / « Pièges fréquents »).
- `src/data/exercises.ts` : 225 exercices interactifs variés (15 par partie, tirés dans un ordre aléatoire des parties, des questions et des réponses) avec correction immédiate.
- `src/utils/learningEngine.ts` : logique pure de tirage aléatoire, scores de validation par partie (12/15) et par domaine (/45, /60 ou /30), sauvegarde locale (`localStorage`) et thème clair/sombre.
- `src/components/` : page de choix des domaines (`LandingView`), vues de cours (`CourseView`), ateliers interactifs (`InteractiveSandboxes`), quiz (`TrainingView`) et guide GitHub.
- `.github/workflows/pages.yml` : déploiement automatique sur GitHub Pages à chaque `git push`.

---

## Déployer gratuitement sur GitHub Pages

1. Créez un nouveau dépôt public sur [GitHub](https://github.com) (ex. `atelier-crcn-6e`).
2. Envoyez les fichiers depuis votre ordinateur :
   ```bash
   git init
   git add .
   git commit -m "Mise en ligne de l'application CRCN Domaines 1 à 5 (6e)"
   git branch -M main
   git remote add origin https://github.com/VOTRE-PSEUDO/atelier-crcn-6e.git
   git push -u origin main
   ```
3. Dans votre dépôt GitHub, ouvrez **Settings** → **Pages**.
4. Dans **Build and deployment > Source**, sélectionnez **GitHub Actions**.
5. Après quelques secondes, le workflow `.github/workflows/pages.yml` publie le site statique à l'adresse :
   `https://VOTRE-PSEUDO.github.io/atelier-crcn-6e/`

> **Développement local** : exécutez `npm install` puis `npm run dev` pour tester en local, ou `npm run build` pour générer le dossier statique `dist/`.
