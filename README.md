# Portefolio

Mon portfolio de développeur : https://yssnogood.github.io/Portefolio/

Site 100 % statique construit avec [Astro](https://astro.build) et [Tailwind CSS](https://tailwindcss.com). Le seul JavaScript côté client est un petit script vanilla pour les filtres de projets et l'apparition des blocs au scroll.

## Lancer en local

Prérequis : Node.js 22.23 ou plus récent.

```sh
npm install
npm run dev       # serveur de dev sur http://localhost:4321/Portefolio/
npm run build     # génère le site dans dist/
npm run preview   # sert dist/ en local pour vérifier le build
npm run check     # vérification des types
```

Le site est servi sous `/Portefolio` (voir `base` dans `astro.config.mjs`). Pour un lien interne ou un fichier de `public/`, passe par `withBase()` de `src/data/site.ts`.

## Ajouter un projet

Chaque projet est un fichier Markdown dans `src/content/projects/`. Pour en ajouter un :

1. Dépose la capture dans `src/assets/projects/` (elle sera optimisée automatiquement).
2. Crée `src/content/projects/mon-projet.md` :

```md
---
name: Mon projet
category: Web            # Web | Jeux | Bots
description: Une phrase qui explique ce que fait le projet.
tags: [Go, SQLite]
image: ../../assets/projects/MonProjet.png
repo: https://github.com/Yssnogood/mon-projet
order: 6                 # ordre d'affichage (croissant)
# Facultatif :
# demo: https://…        # ajoute un lien « Démo live »
# featured: true         # passe le projet dans « Projets à la une »
# label: Web · projet de groupe   # étiquette des cartes à la une
# role: back-end Go      # affiché « Mon rôle : … » sur les cartes à la une
# imageAlt: Capture de … # par défaut « Capture de <name> »
---
```

Le schéma est défini dans `src/content.config.ts` : `npm run build` signale tout champ manquant ou mal formé.

Les chiffres du panneau GraphQL (XP, niveau, ratio d'audit, audits, courbe) sont des props de `<FeaturedGraphQL>` dans `src/pages/index.astro`.

Les autres contenus sont dans `src/data/` :

- `site.ts` : nom, email, liens GitHub et LinkedIn, titre et description SEO. Tant que `linkedin` est vide, l'icône du hero et le bouton du contact sont masqués ;
- `skills.ts` : compétences ;
- `parcours.ts` : expérience et formation.

## Organisation

```
src/
  components/   Header, Hero, CodeWindow, FeaturedGraphQL, FeaturedCard,
                ProjectGrid, Skills, Timeline, Contact, Footer
  content/      projects/*.md (collection de contenu)
  data/         site.ts, skills.ts, parcours.ts
  layouts/      BaseLayout.astro (head, SEO, script d'apparition)
  pages/        index.astro
  styles/       global.css (Tailwind, polices, couleurs)
public/         favicon, image Open Graph
design/         maquette de référence
```

## Déploiement

Chaque push sur `main` lance le workflow `.github/workflows/deploy.yml` : `withastro/action` installe les dépendances et construit le site, puis `actions/deploy-pages` le publie sur GitHub Pages. Il se lance aussi à la main depuis l'onglet Actions (« Run workflow »).

Réglage du dépôt (une seule fois) : **Settings › Pages › Build and deployment › Source : GitHub Actions**.
