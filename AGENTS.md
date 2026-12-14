# AGENTS.md — Portfolio minimal d'Elie Chardin

Point d'entrée pour tout agent intervenant sur ce dépôt. Objectif : naviguer et modifier le portfolio en un minimum de tokens, sans relire `src/App.tsx` en entier.

## 1. Identité & Stack réelle

- **Déploiement :** Vercel (`vercel.json`) et GitHub Pages (`npm run deploy` → `gh-pages`).
- **Branche de travail :** `portefolio` / `main`.
- **Stack active :** React 19, TypeScript, Vite, Tailwind CSS v4 (`@tailwindcss/vite`), `lucide-react`, `@emailjs/browser`.
- **Application 100 % statique côté client** (aucun serveur backend).

## 2. Arborescence utile

| Chemin | Rôle |
| --- | --- |
| `src/App.tsx` | **Unique composant UI et source des données** (`PROFILE`, `EXPERIENCES`, `EDUCATION`, `ENGAGEMENTS`, `PROJECTS`, `SKILL_GROUPS`, `TimelineEntry`, EmailJS) — ~895 lignes. |
| `src/index.css` | Config Tailwind v4, polices `--font-sans` (`Inter`, `Plus Jakarta Sans`) / `--font-mono` (`JetBrains Mono`), scroll smooth. |
| `src/main.tsx` | Point d'entrée React (`createRoot`). |
| `src/assets/profile.jpg` | Photo de profil affichée dans la section `#about`. |
| `index.html` | Métadonnées SEO, OpenGraph, JSON-LD `Person`, Google Fonts, classes `<body>`. |
| `vite.config.ts` / `vercel.json` | Configuration Vite et routage Vercel. |
| `public/CV-Elie-Chardin.pdf` | CV téléchargeable (ne pas renommer sans mettre à jour `PROFILE.cvFile` dans `src/App.tsx`). |
| `public/google04d8033d7f561960.html` | Vérification Google Search Console — **ne jamais supprimer**. |
| `.env.example` / `metadata.json` | Modèle des variables Vite EmailJS / métadonnées. |

## 3. Carte de `src/App.tsx` (économie de tokens)

Toujours lire uniquement la plage ciblée avec `StartLine`/`EndLine` :

| Section / Symbole | Lignes approx. |
| --- | --- |
| Imports (`React`, `@emailjs/browser`, `lucide-react`, `profilePhoto`) | `1–13` |
| Types (`SectionId`, `TimelineItem`, `ProjectItem`, `SkillGroup`) | `14–40` |
| `PROFILE` | `41–51` |
| `EXPERIENCES` (stages, hackathons, opérationnel) | `53–90` |
| `EDUCATION` & `ENGAGEMENTS` | `92–120` |
| `PROJECTS` (9 projets en grille 2 colonnes) | `122–205` |
| `SKILL_GROUPS` (4 colonnes) & `NAV_ITEMS` | `207–267` |
| `TimelineEntry` | `269–296` |
| `App()` — state, `IntersectionObserver`, navigation, EmailJS | `298–430` |
| Layout sidebar + header mobile + `#about` | `432–595` |
| `#experiences` (Expériences & Hackathons, Formation, Engagements) | `597–645` |
| `#projects` (grille 2 colonnes) | `647–704` |
| `#skills` (grille 4 colonnes) | `706–740` |
| `#contact` & `<footer>` | `742–895` |

## 4. Direction Artistique (DA) & Règles UI

- **Palette monochrome minimaliste :** fond `#FFFFFF`, texte principal `#0A0A0A`, texte secondaire `#4B5563`, méta `#6B7280`, bordures `#E5E7EB`, accents/filets `#0A0A0A`.
- **Typographie :** `Inter` / `Plus Jakarta Sans` (titres majuscules gras/black, tracking serré), `JetBrains Mono` (`font-mono`) pour périodes, contextes et listes de stack séparées par `' · '`.
- **Langue & Ton :** français factuel, concis et technique. Aucun résultat, classement ou chiffre non vérifié.
- **Style éditorial sobre :** bordure gauche `border-l-2 border-[#0A0A0A]` sur les entrées timeline et cartes projets, pas de gradients, pas de badges superflus.
- **Accessibilité (WCAG) :**
  - `aria-hidden="true"` sur les icônes décoratives à côté d'un libellé.
  - `aria-label` commençant par le texte visible (WCAG 2.5.3) pour désambiguïser les liens externes répétés.

## 5. Conventions d'édition rapide

- **Ajouter un projet :** ajouter une entrée dans `PROJECTS` (`id`, `title`, `context`, `description`, `stack`, `githubUrl`, `demoUrl?`).
- **Ajouter une expérience :** ajouter une entrée dans `EXPERIENCES` (`period`, `title`, `location?`, `description`, `repoUrl?`, `repoLabel?`).
- **Ajouter une compétence :** compléter `SKILL_GROUPS[i].items`.
- **Mettre à jour le CV :** remplacer `public/CV-Elie-Chardin.pdf` ; conserver `${import.meta.env.BASE_URL}${PROFILE.cvFile}`.

## 6. Commandes, Déploiement & Pièges connus

- **Installation :** `npm ci`
- **Dev local :** `npm run dev`
- **Vérification TypeScript :** `npm run lint` (`tsc --noEmit`)
- **Build production :** `npm run build` (`vite build` → `dist/`)
- **Déploiement :** `npm run deploy` (`gh-pages -d dist`, déclenche `predeploy`) — **ne jamais exécuter ni push sans demande explicite de l'utilisateur**.
- **EmailJS :** requiert `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY` dans `.env` (gitignoré — ne jamais commiter de secrets).
- **Piège Windows / PowerShell 5.1 :** le script `npm run clean` exécute `rm -rf dist server.js` (non natif en `powershell.exe`). Préférer `Remove-Item` si besoin de nettoyer.
