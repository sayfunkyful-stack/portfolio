> **Règle absolue :** Ne jamais ajouter de projet, de page, de section ou de contenu qui n'a pas été demandé explicitement par Robin. Robin décide seul quand un projet est intégré.

# Portfolio Robin Schweizer : brief projet

Site portfolio de Robin Schweizer, designer UI/UX basé à Lausanne.
Base de code : fork du template **Maria** (Andrei Alba, licence MIT).
Objectif : appliquer le design system Tailwind de Robin et son contenu, sans repartir de zéro.

## Règles de travail

- Lire ce fichier, `package.json`, `astro.config.*`, `src/styles/global.css` et le `AGENTS.md` du template avant toute modification.
- Garder le fichier `LICENSE` d'origine (MIT, Andrei Alba). Ajouter Robin comme auteur dans le README, sans retirer le crédit.
- Ne jamais coder une valeur en dur (couleur, taille, espacement, rayon) : passer par les tokens ci-dessous.
- Chaque composant doit être vérifié aux 6 breakpoints : base 375, sm 640, md 768, lg 1024, xl 1280, 2xl 1536.
- Modes clair et sombre conservés. **Mode sombre par défaut** (identité du portfolio print).
- Pas de nouvelle dépendance sans justification dans le résumé final.
- Faire des changements petits et cohérents, avec un commit par étape.

## Stack

- Astro 7 avec MDX et content collections (études de cas en `.mdx`)
- Tailwind CSS 4 via `@tailwindcss/vite` ; thème défini dans `src/styles/global.css` (`@theme`)
- TypeScript
- Hébergement : Cloudflare Pages (statique), domaine `robinschweizer.com`

## Source de design : Figma

Fichier : `Site-Portfolio`, clé `zDUbcJWmqMkMHxsGHFePj1`, accessible via le MCP Figma.

| Page Figma              | Contenu                                                                                               |
| ----------------------- | ----------------------------------------------------------------------------------------------------- |
| Site web — Composants   | Button (Primary / Accent / Ghost × MD / SM), Chip, Eyebrow, Project Card, Service Card, icônes Lucide |
| Site web — Accueil      | 6 frames, une par breakpoint                                                                          |
| Site web — Projets      | Index des projets                                                                                     |
| Site web — Étude de cas | Gabarit rempli avec le projet ADE                                                                     |
| Site web — À propos     | Hero, parcours, méthode, stack, principes                                                             |
| Site web — CV           | En bref, expérience, compétences, formations, outils                                                  |

Nommage des frames : `<Page> — <breakpoint> (<largeur>)`, par exemple `Accueil — lg (1024)`.
Les frames de référence sont en mode Dark. Utiliser `get_design_context` sur la frame du breakpoint concerné.

## Design tokens

Source : collections de variables du fichier Figma. À transposer dans `global.css`.

### Couleurs (sémantiques, Light / Dark)

| Token                                         | Light                                 | Dark           | Remplace (Maria)                 |
| --------------------------------------------- | ------------------------------------- | -------------- | -------------------------------- |
| `background-page`                             | #F5F5F4                               | #100B00        | `canvas`                         |
| `background-surface`                          | #FAFAF9                               | #1C1917        | `surface`, `night`               |
| `background-elevated`                         | #E7E5E4                               | #292524        | `sunken`                         |
| `text-default`                                | #100B00                               | #F5F5F4        | `ink`                            |
| `text-muted`                                  | #57534E                               | #A8A29E        | `body`, `muted`, `night-muted`   |
| `text-subtle`                                 | #A8A29E                               | #57534E        |                                  |
| `text-inverse`                                | #F5F5F4                               | #100B00        | `on-inverse`                     |
| `text-on-primary`                             | #100B00                               | #100B00        | `on-accent`                      |
| `border-default`                              | #E7E5E4                               | #292524        | `line`                           |
| `border-strong`                               | #A8A29E                               | #57534E        | `line-strong`                    |
| `border-focus`                                | #100B00                               | #FFFA72        | outline `:focus-visible`         |
| `primary-base`                                | #FFFA72                               | #FFFA72        | `accent`                         |
| `primary-dark`                                | #FFF83D                               | #FFFCB2        | `accent-strong` (hover)          |
| `primary-light`                               | #FFFCB2                               | #8F8B19        |                                  |
| `primary-subtle`                              | #FFFEEB                               | #28270B        |                                  |
| `functional-success / warning / error / info` | #22C55E / #F59E0B / #EF4444 / #3B82F6 | identiques     |                                  |
| `overlay`                                     | #100B00 à 40 %                        | #000000 à 60 % | voile `::backdrop` des dialogues |

Le bouton Primary utilise `text-default` en fond et `text-inverse` en texte (contraste maximal dans les deux modes).

### Typographie

- Sans : **Poppins** (300, 400, 500, 600, 700) remplace Hanken Grotesk
- Serif : **Fraunces Italic** remplace Instrument Serif (classe `.serif` : mots mis en avant)
- Mono : police mono du système pour l'instant (`--font-mono`). JetBrains Mono pourra être auto-hébergée plus tard si les études de cas affichent du code.
- Polices auto-hébergées en `woff2` dans `public/fonts/` (licence OFL)

Tailles responsives (px) : redéfinir les variables dans des media queries, puis les référencer dans `@theme` (`--text-8xl: var(--fs-8xl)`).

| Token     | base | sm  | md  | lg  | xl  | 2xl |
| --------- | ---- | --- | --- | --- | --- | --- |
| text-xs   | 12   | 12  | 12  | 12  | 12  | 12  |
| text-sm   | 14   | 14  | 14  | 14  | 14  | 14  |
| text-base | 16   | 16  | 16  | 16  | 16  | 16  |
| text-lg   | 18   | 18  | 18  | 18  | 18  | 18  |
| text-xl   | 18   | 20  | 20  | 20  | 20  | 20  |
| text-2xl  | 20   | 24  | 24  | 24  | 24  | 24  |
| text-3xl  | 24   | 30  | 30  | 30  | 30  | 30  |
| text-4xl  | 30   | 30  | 36  | 36  | 36  | 36  |
| text-5xl  | 36   | 36  | 48  | 48  | 48  | 60  |
| text-6xl  | 36   | 48  | 48  | 60  | 60  | 72  |
| text-7xl  | 48   | 48  | 60  | 72  | 72  | 96  |
| text-8xl  | 48   | 60  | 72  | 96  | 96  | 128 |
| text-9xl  | 60   | 72  | 96  | 128 | 128 | 128 |

Interlignages : leading-xs 16, sm 20, base 24, lg 28, xl 28, 2xl 28→32, 3xl 32→36, 4xl 36→40, 5xl–9xl égaux à la taille (même progression que les tailles ci-dessus).
Approche : `tight` −0.8px, `wide` 0.4px, `widest` 1.6px.

Correspondance des styles Maria :

| Maria                                       | Robin                                                          |
| ------------------------------------------- | -------------------------------------------------------------- |
| `text-display` (titre hero)                 | `text-7xl`, 400                                                |
| `text-headline` (titre de page, CTA)        | `text-6xl`, 400                                                |
| `text-section` (titre de section, chiffres) | `text-5xl`, 400                                                |
| `text-title` (titre de carte)               | `text-2xl` 500 (cartes projet), `text-xl` 500 (cartes service) |
| `text-lead`                                 | `text-lg`, `text-muted`                                        |
| corps 17px                                  | `text-base`                                                    |
| `.eyebrow`                                  | `text-xs` 500, majuscules, pastille `primary-base`             |

### Espacements

Échelle Tailwind standard (base 4px) pour les espacements internes, déjà utilisée partout par Maria.
Tokens sémantiques responsifs pour les sections (px) :

| Token       | base | sm  | md  | lg  | xl  | 2xl | Usage              |
| ----------- | ---- | --- | --- | --- | --- | --- | ------------------ |
| spacing-lg  | 16   | 20  | 24  | 24  | 24  | 24  |                    |
| spacing-xl  | 24   | 24  | 32  | 32  | 32  | 32  |                    |
| spacing-2xl | 32   | 32  | 40  | 48  | 48  | 48  | Visuels            |
| spacing-3xl | 40   | 48  | 48  | 64  | 64  | 64  | Intro de page      |
| spacing-4xl | 48   | 56  | 64  | 80  | 80  | 96  | Haut du hero       |
| spacing-5xl | 64   | 80  | 96  | 96  | 112 | 128 | Entre sections     |
| spacing-6xl | 80   | 96  | 112 | 128 | 144 | 160 | Avant les services |

Dans le code, ces tokens prennent le préfixe `sp-` : la variable Figma `spacing/5xl` devient `--sp-5xl` (valeur responsive) et la classe Tailwind `py-sp-5xl`, `gap-sp-lg`, etc. Sans préfixe, `--spacing-xl` écraserait `max-w-xl` et les autres largeurs nommées de Tailwind 4.

Écarts hors échelle de Maria, à ramener sur Tailwind :

| Élément            | Maria             | Robin                  |
| ------------------ | ----------------- | ---------------------- |
| Bouton MD          | py 11.2 / px 21.6 | `py-3 px-6`            |
| Bouton SM          | py 8.8 / px 16.8  | `py-2 px-4`            |
| Chip               | py 3.2 / px 11.2  | `py-1 px-3`, `text-xs` |
| Rayon des captures | 14px              | `rounded-xl`           |

### Grille et rayons

- Marges latérales (`--gutter` de Maria → `grid-margin`) : 16 / 24 / 24 / 40 / 40 / 64
- Gouttières : 16 / 16 / 24 / 24 / 24 / 32
- Largeur max du contenu : 1280px (`--measure` inchangé)
- Rayons : cartes `rounded-3xl` (24), panneaux `rounded-2xl` (16), panneau CTA `rounded-4xl` (32), boutons et chips `rounded-full`

## Pages et contenu

Le contenu final est dans les frames Figma. Fichiers à remplacer : `src/config/*.ts` et `src/content/work/*.mdx`.

| Route           | Source Figma | Notes                                                                               |
| --------------- | ------------ | ----------------------------------------------------------------------------------- |
| `/`             | Accueil      | Section témoignages retirée (pas de vrais témoignages)                              |
| `/work/`        | Projets      | 6 projets : Alpicast, ADE, Dessindigo, Universal Fitness, Digimar, Troissix         |
| `/work/[slug]/` | Étude de cas | Structure fixe : en 30 secondes, défi, rôle, démarche, résultats, ce que je retiens |
| `/about/`       | À propos     |                                                                                     |
| `/resume/`      | CV           | Bouton « Télécharger le PDF » à relier au CV                                        |

Pages légales du template (cookies, privacy, terms) : à adapter ou supprimer.
Langue : français. Une version anglaise est prévue plus tard (i18n à planifier).

## Ordre de travail

1. Tokens : réécrire `global.css` (couleurs, polices, tailles responsives, espacements sémantiques).
2. Composants UI : boutons, chips, eyebrow, header, footer. Vérifier les 6 breakpoints et les 2 modes.
3. Accueil, puis Projets, Étude de cas, À propos, CV, à partir des frames Figma.
4. Contenus des études de cas en MDX, avec les visuels dans `src/assets/`.
5. Contrôle : `npm run check`, `npm run build`, test responsive, contraste AA, Lighthouse.
6. Mise en ligne et domaine.

## À compléter par Robin

- Visuels des projets et portrait (emplacements vides dans Figma)
- Relecture des textes rédigés : À propos, principes, « Ce que je retiens »
- PDF du CV
