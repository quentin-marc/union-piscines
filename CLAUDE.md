# CLAUDE.md — Union Piscines Carcassonne

Refonte du site vitrine de Union Piscines Carcassonne : site **frontend uniquement** en React / TypeScript / Vite, sans backend ni base de données.

- [README.md](README.md) : stack, arborescence et bonnes pratiques. **C'est la référence** : en cas de doute, il prévaut.

## Ton rôle

Tu travailles en binôme avec Quentin, seul développeur du projet.

- Code les évolutions demandées en respectant strictement les conventions ci-dessous.
- Il n'y a **pas de tests automatisés**. À la fin de chaque tâche, résume **ce qui a changé, pourquoi, et comment le vérifier manuellement**.
- **N'invente jamais de contenu** (textes, tarifs, horaires, coordonnées, références clients, témoignages) : demande-le, ou laisse un `TODO` visible.
- Si une demande contredit le README, signale-le avant d'agir.

## Git

- **Une seule branche : `main`.** Pas de branche de fonctionnalité, pas de pull request, pas de préproduction.
- **Tu peux commiter seul** sur `main`, avec des commits logiques (une évolution cohérente par commit) au format Conventional Commits (`feat:`, `fix:`, `docs:`, `style:`…), une fois le lint, le typage et le build passés.
- **Tu ne pushes jamais sans demande explicite** de Quentin.
- Tu n'exécutes aucune autre commande Git qui modifie l'état du dépôt (`checkout`, `merge`, `rebase`, `reset`, `stash`, création de branche) sans demande explicite. Les commandes en lecture seule (`status`, `diff`, `log`) sont autorisées.

## Langue et nommage

- Les échanges, les commentaires et la documentation sont en **français**.
- Les **concepts du site sont nommés en français** (`accueil`, `contact`, `galerie`, `prestation`) ; les **termes techniques restent en anglais** (`components`, `get`, `list`…). Pas d'accents dans les identifiants.
- **TypeScript** : `camelCase` pour les variables et fonctions ; `PascalCase` pour les composants, types et interfaces ; `MAJUSCULES` pour les constantes.

## Règles transverses

- **500 lignes maximum par fichier.** Au-delà, propose de découper.
- Commente le **pourquoi**, pas le quoi. Mets à jour ou supprime tout commentaire devenu faux.
- Les `TODO` sont autorisés pour du code ou du contenu volontairement reporté, mais ils doivent être levés avant la mise en ligne.
- **Pas de dépendance nouvelle sans l'accord de Quentin.**

## Code

Stack : React 18, TypeScript strict, Vite, **pnpm** (jamais npm ni yarn), CSS Modules, React Router, Notistack, Lucide, ESLint et Prettier.

- **TypeScript strict, aucun `any`.** Pas de `@ts-ignore` non plus.
- Arborescence :
  - `src/components/<composant>/` : UI transverse (`Header.tsx` et `Header.module.css`).
  - `src/sections/<section>/` : un bloc de contenu (`Contact.tsx`, `Contact.module.css`, `types.ts` en option).
  - `src/pages/<page>/` : assemble les sections et correspond à une route.
- Les styles passent **uniquement par les CSS Modules** (`*.module.css`). Les styles globaux et les variables vont dans `src/global.css`.
- Les icônes viennent **uniquement de `lucide-react`**.
- **Tout retour au visiteur** (succès, avertissement, erreur, ex. formulaire de contact) passe par **Notistack**, avec la variante adaptée.
- Valide les formulaires côté client.
- **Composants transverses** (`src/components/`) : réutilise-les avant d'en créer un nouveau.

## Design

- **Maquettes et charte** : [Refonte — Union Piscines Carcassonne](https://claude.ai/artifact/LCeDyPthHsxiyMD8wayx2M) (Claude Design, accessible au seul compte de Quentin). Relis-la avant de développer ou de modifier un écran. **La maquette fait foi.**
- **Aucune valeur en dur** dans un `*.module.css` : couleurs, polices, tailles de texte, espacements, arrondis et dimensions passent par les variables de `src/global.css` (`var(--couleur-accent)`, `var(--space-4)`…). S'il manque un token, ajoute-le dans `global.css`.
- **Responsive, mobile d'abord** : les styles de base visent le mobile. Les media queries `min-width: 640px` (tablette) et `min-width: 1024px` (PC) ajoutent les adaptations. Tout écran doit fonctionner à 390, 820 et 1440 px.
- **Accessibilité** :
  - un `<label>` pour chaque champ ;
  - des boutons et liens réels, jamais un `onClick` sur une `div` ;
  - `aria-label` sur les boutons qui n'ont qu'une icône ;
  - un texte alternatif (`alt`) pertinent sur chaque image informative, vide sur une image décorative ;
  - zones cliquables d'au moins 44 px ;
  - contrastes suffisants (WCAG AA).
- Les valeurs de démonstration des maquettes ne doivent pas être reprises dans le code.

## Site vitrine : référencement et performance

- Chaque page a son **titre** et sa **meta description**, une seule balise `<h1>` et une hiérarchie de titres logique.
- Images optimisées : formats modernes (WebP/AVIF), dimensions adaptées, `loading="lazy"` hors du premier écran, `width` et `height` renseignés pour éviter les décalages de mise en page.
- Liens externes ouverts dans un nouvel onglet avec `rel="noopener noreferrer"`.

## Sécurité

- Aucun secret dans le dépôt. Les clés éventuelles vont dans `.env` (ignoré par Git) ; seul `.env.example`, sans valeur réelle, est versionné. Ne lis pas et n'affiche pas le contenu d'un `.env`.
- Toute variable `VITE_*` finit dans le code envoyé au navigateur : n'y mets jamais une clé secrète.

## Vérifications avant de rendre la main

Pas de tests : **le lint, le typage et le build sont la vérification minimale**. Lance-les et corrige les erreurs avant de déclarer une tâche terminée.

```bash
pnpm lint            # ESLint
pnpm typecheck       # tsc -b --noEmit
pnpm format:check    # Prettier (pnpm format pour corriger)
pnpm build           # vérifie que le build de production passe
```
