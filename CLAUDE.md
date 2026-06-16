# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm start          # Dev server at http://localhost:3000
npm run build      # Production build to /build
npm test           # Run tests in watch mode
npm test -- --watchAll=false  # Run tests once (CI mode)
```

## Architecture

This is a single-page portfolio site built with Create React App (React 19). The app renders as one long scrollable page with sections linked via `react-scroll`.

**Component pattern:** Each section is a self-contained component pair — `ComponentName.js` + `ComponentName.css` — located in `src/components/`. The root `App.js` simply composes them in order: `Navbar → Hero → About → Skills → Projects → Experience → Contact → Footer`.

**Sections:** Hero, About, Skills, Projects, Experience, Contact, Footer, plus a sticky Navbar.

**Key libraries:**
- `framer-motion` — all animations (entrance fades, floating orbs, hover effects)
- `react-scroll` — smooth scroll `<Link to="section-id">` navigation; Navbar uses `spy` + `activeClass` for active state; offset is `-70` to account for the fixed navbar height
- `react-icons` — icons via `fi` (Feather) set

**Styling approach:** Global CSS variables are defined in `src/index.css` under `:root` — use these tokens (`--primary`, `--bg-dark`, `--text-primary`, etc.) for all color/styling to maintain the dark theme. Global utility classes (`.container`, `.section-title`, `.section-subtitle`) are defined there too. Component-scoped styles live in the matching `.css` file.

**Animation pattern:** Reusable animation variants are defined as plain objects or factory functions at the top of each component file (e.g., `fadeUp(delay)` in Hero.js) and spread onto `<motion.*>` elements.
