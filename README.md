# Naing Min Htet — Portfolio

Personal portfolio website for Naing Min Htet, a Full-Stack Web Developer from Yangon, Myanmar.

**Live:** https://naingminhtetportfolio.vercel.app

---

## Tech Stack

- **React 19** — single-page app with smooth scroll navigation
- **Framer Motion** — entrance animations, floating effects, and hover transitions
- **react-scroll** — anchor-based smooth scrolling between sections
- **react-icons** — Feather icon set throughout the UI

## Sections

| Section | Description |
|---|---|
| Hero | Introduction with animated background orbs and social links |
| About | Personal summary and background |
| Skills | Animated skill bars across Frontend, Backend, and Tools categories |
| Projects | Project cards — Let's Vote, Hotel Management System, Blog Platform, and more |
| Experience | Timeline of internships, courses, and certifications |
| Contact | Contact form and direct contact info |

## Getting Started

```bash
npm install
npm start        # Dev server at http://localhost:3000
npm run build    # Production build
npm test         # Run tests
```

## Project Structure

```
src/
├── App.js              # Root component — composes all sections
├── index.css           # Global CSS variables (colors, fonts, layout tokens)
└── components/
    ├── Navbar.js/.css
    ├── Hero.js/.css
    ├── About.js/.css
    ├── Skills.js/.css
    ├── Projects.js/.css
    ├── Experience.js/.css
    ├── Contact.js/.css
    └── Footer.js/.css
```

## Deployment

Deployed on Vercel with automatic redeploy on every push to `main`.
