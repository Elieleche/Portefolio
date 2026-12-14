# AGENTS.md — Portfolio minimal d'Elie Chardin

Point d'entrée pour tout agent intervenant sur ce dépôt. Objectif : naviguer et modifier le portfolio en un minimum de tokens, sans relire `src/App.tsx` en entier.

## 1. Identité & Stack réelle

- **Site déployé :** `https://elieleche.github.io/Portefolio/` (GitHub Pages via branche `gh-pages`, `base: '/Portefolio/'` dans `vite.config.ts`).
- **Branche de travail :** `portefolio` / `main`.
- **Stack active :** React 19, TypeScript, Vite 8, Tailwind CSS v4 (`@tailwindcss/vite`), `lucide-react`, `@emailjs/browser`.
- **Dépendances héritées du template (inutilisées — ne pas investiguer) :** `express`, `@google/genai`, `motion`, `dotenv`, `tsx`, `autoprefixer` sont listées dans `package.json` (héritage AI Studio) mais ne sont importées nulle part. L'application est 100 % statique côté client (aucun serveur Express ni backend).

## 2. Arborescence utile

| Chemin | Rôle |
| --- | --- |
| `src/App.tsx` | **Unique composant UI et source des données** (`PROJECTS`, `EXPERIENCES`, `EDUCATION`, `SKILL_CATEGORIES`, modale, EmailJS) — 1 479 lignes. |
| `src/index.css` | Config Tailwind v4 (`@custom-variant dark`), polices `--font-sans` / `--font-mono`, `prefers-reduced-motion`. |
| `src/main.tsx` | Point d'entrée React (`createRoot`). |
| `index.html` | Métadonnées SEO, OpenGraph, JSON-LD `Person`, Google Fonts (`Plus Jakarta Sans`, `JetBrains Mono`), classes `<body>`. |
| `vite.config.ts` | `base: '/Portefolio/'`, plugin Tailwind, copie `src/assets` dans `dist/`, garde `DISABLE_HMR`. |
| `public/CV-Elie-Chardin.pdf` | CV téléchargeable (ne pas renommer sans mettre à jour `src/App.tsx`). |
| `public/google04d8033d7f561960.html` | Vérification Google Search Console — **ne jamais supprimer**. |
| `.env.example` / `metadata.json` | Modèle des variables Vite EmailJS / métadonnées AI Studio. |

## 3. Carte de `src/App.tsx` (économie de tokens)

Toujours lire uniquement la plage ciblée avec `StartLine`/`EndLine` :

| Section / Symbole | Lignes |
| --- | --- |
| Imports (`React`, `@emailjs/browser`, `lucide-react`) | `1–31` |
| Types (`ProjectCategory`, `ProjectItem`, `ExperienceItem`, `EducationItem`, `SkillCategory`) | `33–72` |
| `PROJECTS` (9 projets ordonnés pour la grille Bento) | `74–226` |
| `EXPERIENCES` (tech, hackathon, opérationnel) | `228–273` |
| `EDUCATION` (Epitech, Abibac) | `275–288` |
| `SKILL_CATEGORIES` (4 blocs × grille 2 colonnes) | `290–356` |
| `FILTER_TABS` & `NAV_LINKS` | `358–371` |
| `App()` — state, effets (`darkMode`, `Escape`/scroll modale), copie, EmailJS | `373–511` |
| `<header>` sticky + drawer mobile | `519–605` |
| Hero + carte `Repères clés` | `607–730` |
| `#parcours` (Expériences, Formation) & `#engagements` (SGDF, AWS) | `732–901` |
| `#projets` (onglets filtres + grille Bento) | `903–1035` |
| `#competences` (grille 2×2 des catégories) | `1037–1093` |
| `#contact` (coordonnées copiables + formulaire EmailJS) | `1095–1341` |
| `<footer>` | `1344–1368` |
| Modale détails projet (`activeProject`) | `1370–1476` |

## 4. Direction Artistique (DA) & Règles UI

- **Palette Light :** fond `#FAFAFA`, cartes `#FFFFFF`, texte principal `#111827`, texte secondaire `#4B5563`, bordures `#E5E7EB`, accent `#2563EB` (hover `#1D4ED8`), succès `#15803D`.
- **Palette Dark** (`.dark` togglé sur `<html>`) : fond `#0B0D11`, cartes `#13161C`, texte principal `#F3F4F6` / `#F9FAFB`, texte secondaire `#9CA3AF`, bordures `#222630`, accent `#60A5FA` / `#2563EB`, succès `#4ADE80`.
- **Typographie :** `Plus Jakarta Sans` pour l'UI, `JetBrains Mono` (`font-mono tabular-nums`) pour périodes, métriques et listes de stack séparées par `' · '`.
- **Langue & Ton :** français factuel, concis et technique. Aucun résultat, classement ou chiffre non vérifié.
- **Style éditorial sobre :** bordures 1px (`rounded-2xl` cartes, `rounded-lg` boutons/champs), pas de gradients, pas de néon, pas de badges/pills colorés superflus.
- **Grille Bento `#projets` (`md:grid-cols-2 lg:grid-cols-3`) :** `isWide` (`col-span-2`) s'applique uniquement quand `selectedCategory === 'Tous' && project.featured`. Veiller à ce que l'ordre de `PROJECTS` ne laisse aucun trou au milieu sur `md` ni de carte orpheline isolée sur `lg`.
- **Accessibilité (WCAG) :**
  - `aria-hidden="true"` sur les icônes décoratives à côté d'un libellé.
  - `aria-label` commençant par le texte visible (WCAG 2.5.3) pour désambiguïser les liens externes répétés (ex. `` `Code source — ${project.title}` ``).
  - Focus clavier : `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]`.
  - Cibles interactives confortables (`min-h-[40px]` / `min-h-[44px]` sur boutons/nav, `min-h-[32px]` sur liens secondaires inline).

## 5. Conventions d'édition rapide

- **Ajouter un projet :** ajouter une entrée dans `PROJECTS` (`repoUrl?: string` optionnel pour afficher `Code source` sur la carte et `Voir sur GitHub` dans la modale). Si une nouvelle catégorie est nécessaire, mettre à jour `ProjectCategory`, `FILTER_TABS` et l'ordre Bento.
- **Ajouter une expérience :** ajouter une entrée dans `EXPERIENCES` (`type: 'tech' | 'hackathon' | 'operational'`, `repoUrl?`, `repoLabel?`).
- **Ajouter une compétence :** compléter `SKILL_CATEGORIES[i].items` en conservant de préférence un nombre pair d'items par bloc pour l'équilibre visuel en `sm:grid-cols-2`.
- **Mettre à jour le CV :** remplacer `public/CV-Elie-Chardin.pdf` ; conserver les liens `${import.meta.env.BASE_URL}CV-Elie-Chardin.pdf` pour compatibilité avec `base: '/Portefolio/'`.

## 6. Commandes, Déploiement & Pièges connus

- **Installation (requis dans un nouveau worktree si `node_modules/` est absent) :** `npm ci`
- **Dev local :** `npm run dev` (Vite sur port `3000`, `0.0.0.0`)
- **Vérification TypeScript :** `npm run lint` (`tsc --noEmit`)
- **Build production :** `npm run build` (`vite build` → `dist/`)
- **Déploiement :** `npm run deploy` (`gh-pages -d dist`, déclenche `predeploy`) — **ne jamais exécuter ni push sans demande explicite de l'utilisateur**.
- **EmailJS :** requiert `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY` dans `.env` (gitignoré — ne jamais commiter de secrets).
- **Piège Windows / PowerShell 5.1 :** le script `npm run clean` exécute `rm -rf dist server.js` (non natif en `powershell.exe`). Préférer `Remove-Item` si besoin de nettoyer.
