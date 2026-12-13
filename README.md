# Union Piscines Carcassonne — refonte du site vitrine

Refonte du site vitrine de Union Piscines Carcassonne : un site **frontend uniquement** (pas de backend ni de base de données), en **React / TypeScript / Vite**.

Ce document est la référence du projet : stack technique, organisation du code et bonnes pratiques.

---

## Sommaire

1. [Stack technique](#1-stack-technique)
2. [Architecture générale](#2-architecture-générale)
3. [Bonnes pratiques](#3-bonnes-pratiques)
4. [Git & workflow](#4-git--workflow)
5. [Gestion des erreurs](#5-gestion-des-erreurs)
6. [Qualité sans tests automatisés](#6-qualité-sans-tests-automatisés)
7. [Commentaires](#7-commentaires)
8. [Mise en ligne](#8-mise-en-ligne)
9. [Sécurité](#9-sécurité)
10. [Démarrer en local](#démarrer-en-local)

---

## 1. Stack technique

| Brique        | Choix                     | Rôle                                       |
| ------------- | ------------------------- | ------------------------------------------ |
| Langages      | **HTML**, **CSS**, **TS** | —                                          |
| Runtime       | **Node.js 22**            | Exécute l'outillage                        |
| Build tool    | **Vite**                  | Serveur de dev / bundling rapide           |
| Paquets       | **pnpm**                  | Gestionnaire de paquets                    |
| Framework     | **React 18**              | UI                                         |
| Types         | **TypeScript** (strict)   | Rigueur + détection d'erreurs dans le code |
| Lint / format | **ESLint** + **Prettier** | Qualité de code                            |
| Style         | **CSS Modules**           | Styles isolés par composant                |
| Routing       | **React Router**          | Navigation entre les pages                 |
| Notifications | **Notistack**             | Retours utilisateur (formulaire)           |
| Icônes        | **Lucide**                | Icônes                                     |

---

## 2. Architecture générale

Principe : éviter les fichiers de plus de 500 lignes, et garder une organisation logique et lisible.

```
union-piscines/
├── public/
│   ├── fonts/                           # Polices Jost et Inter (woff2) hébergées sur le site
│   └── images/                          # Logos et photos (AVIF)
├── src/
│   ├── components/                      # Composants UI transverses
│   │   └── header/
│   │       ├── Header.tsx               # HTML + logique du composant
│   │       └── Header.module.css        # Styles isolés au composant
│   ├── sections/                        # Blocs de contenu d'une page (hero, services, galerie, contact…)
│   │   └── contact/
│   │       ├── Contact.tsx
│   │       ├── Contact.module.css
│   │       └── types.ts (optionnel)     # Types propres à la section
│   ├── pages/                           # Assemblage des sections -> une route
│   │   └── accueil/
│   │       ├── Accueil.tsx
│   │       └── Accueil.module.css
│   ├── constants/                       # Données partagées : coordonnées, routes, images
│   ├── hooks/                           # Hooks React transverses (ex. titre et description de page)
│   ├── main.tsx                         # Point d'entrée : montage de React dans le DOM
│   └── global.css                       # Styles globaux et variables (tokens) du design
├── index.html
├── package.json
└── vite.config.ts
```

---

## 3. Bonnes pratiques

- **TypeScript strict** : tout est typé, aucun `any`.
- **Un composant = une responsabilité** (un en-tête, une section, une carte…).
- **Formulaires** validés côté client.
- **Prettier** pour une mise en forme uniforme.
- **Responsive, mobile d'abord**, testé à 390, 820 et 1440 px.
- **Accessibilité** : labels sur les champs, vrais boutons et liens, textes alternatifs sur les images.
- **Référencement (SEO)** : un titre et une description par page, une seule balise `<h1>` par page, une hiérarchie de titres logique.
- **Performance** : images en AVIF, variante 720 px des photos d’ouverture, chargement différé hors écran, polices hébergées et préchargées.

### Nommage

- `camelCase` : variables et fonctions
- `PascalCase` : composants, types et interfaces
- `MAJUSCULES` : constantes

---

## 4. Git & workflow

- **Convention de commit** : [Conventional Commits](https://www.conventionalcommits.org/) (`feat:`, `fix:`, `refactor:`, `chore:`, `docs:`, `style:`…).
- **Une seule branche : `main`**. Un seul développeur, pas de branche de fonctionnalité ni de pull request.
- Commits logiques : une évolution cohérente par commit.
- Le lint, le typage et le build doivent passer avant chaque commit.

---

## 5. Gestion des erreurs

- Les messages de succès et d'erreur visibles par le visiteur passent par **Notistack**, avec la variante adaptée (`success`, `warning`, `error`).
- Le formulaire de contact est validé côté client. Faute de serveur, il ouvre ensuite la messagerie du visiteur avec la demande déjà rédigée (lien `mailto:`).

---

## 6. Qualité sans tests automatisés

Pas de tests automatisés. La qualité repose sur :

1. **Le typage strict** : la majorité des erreurs bêtes sont détectées à la compilation.
2. **Le lint et le formatage** (ESLint, Prettier).
3. **La vérification manuelle en local** avant chaque mise en ligne : `pnpm build` puis `pnpm preview`, sur les trois tailles d'écran.

---

## 7. Commentaires

- Commenter le **pourquoi**, pas le **quoi**.
- Les `TODO` signalent du code volontairement reporté ; ils sont levés avant la mise en ligne.
- Un commentaire devenu faux est pire que pas de commentaire : le mettre à jour ou le supprimer.

---

## 8. Mise en ligne

- **Pas de préproduction** : on vérifie en local (`pnpm build` puis `pnpm preview`), puis on met en production.
- Le build produit des fichiers statiques dans `dist/`.
- **Version de test sur GitHub Pages** (branche `gh-pages`, qui ne contient que le build) :

  ```bash
  BASE_PATH=/union-piscines/ pnpm build
  cp dist/index.html dist/404.html   # les routes du site s'ouvrent aussi en accès direct
  ```

  puis publier le contenu de `dist/` sur la branche `gh-pages`. Le site est servi sur
  `https://quentin-marc.github.io/union-piscines/`.

---

## 9. Sécurité

- Aucun secret dans le dépôt Git. Une éventuelle clé (service d'envoi de formulaire, carte…) va dans un fichier `.env`, ignoré par Git ; seul `.env.example`, sans valeur réelle, est versionné.
- Attention : toute variable `VITE_*` est **incluse dans le code envoyé au navigateur** et donc publique. N'y mettre que des clés prévues pour être publiques.
- Dépendances auditées régulièrement (`pnpm audit`) et mises à jour.

---

## Démarrer en local

**Prérequis** : Node.js 22 et pnpm.

```bash
pnpm install
pnpm dev        # http://localhost:5173
```
