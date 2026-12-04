<div align="center">

<img alt="FYT Web" src=".github/banner.svg" width="100%">

FYT (Find Your Trainer) Public Web Portal by CUBIXSO: learners in Hyderabad discover academies, test free live demo classes, browse capstone and freelance sprints, compare Fall 2027 abroad consultancies, and match with verified backup trainers before paying institute tuition.

<br>

![language](https://img.shields.io/badge/language-TypeScript-1E4FB8?style=flat-square&labelColor=0F1B3D) ![stack](https://img.shields.io/badge/ui-Astryx%20%2B%20StyleX-0E9F8E?style=flat-square&labelColor=0F1B3D) ![updated](https://img.shields.io/badge/updated-2026--12--04-0B1328?style=flat-square&labelColor=0F1B3D)

</div>

---

## What this is

Public web discovery experience for **FYT (Find Your Trainer)** by CUBIXSO. Built with React 19, TypeScript, Vite 6, `@astryxdesign/core`, `@astryxdesign/theme-neutral`, `@stylexjs/stylex`, and `@lucasmarkes/hairline` on FYT's Azure-and-paper palette (`#F5F7FB` paper, `#0F1B3D` ink, `#1E4FB8` azure accent, `#0E9F8E` live-demo teal, `Open Sauce One` + `JetBrains Mono`).

This standalone web package covers:

- `src/sections/` — Hero stage with live weekly demo switcher, Courses / Projects & Freelance / Abroad Consultancies / Trainers explorer, Slot-first trainer backup scheduler, Dark & Light editorial banners, and Verified Trainer credibility pillars
- `src/components/` — Top navigation header, Demo Booking modal (`FYT-HYD-XXXX` pass generator), Workshop announcement dock & registration dialog, Shortlist drawer (`Rs 0 due today`), and Hairline engineering diagrams
- `src/theme/` & `src/styles/` — Custom FYT Astryx `defineTheme` overrides and Hallmark-verified global CSS tokens
- `public/` — Converge brand marks, favicons, `Open Sauce One` font family, and editorial photography/banner assets

---

## Architecture

```mermaid
flowchart TB
    R["fyt-web"]
    N0["src/sections/"]
    N1["src/components/"]
    N2["src/data/"]
    N3["src/theme/ & src/styles/"]
    N4["public/brand/ & public/assets/"]
    R --> N0
    R --> N1
    R --> N2
    R --> N3
    R --> N4
```

---

## Surfaces

**Sections & Interactive Drawers**

| Area | Component | Purpose |
|---|---|---|
| Navigation | `SiteHeader` | Responsive single-row bar, category jump links, Shortlist (`Rs 0 today`) drawer trigger, and booking modal trigger |
| Hero | `HeroSection` | Interactive week slot switcher (`Tue 17 Nov` – `Sat 21 Nov`), campus preview (`hero-lab`), and Hairline `Exploded` stack |
| Discovery | `DiscoveryExplorer` | Tabs for `Courses`, `Projects & Freelance`, `Abroad Consultancies (Fall 2027)`, and `Trainers`, with level, specialisation, locality, and certification filters |
| Slot Scheduler | `SlotSchedulerSection` | Slot-first day/time selector showing instant backup trainers when a primary instructor is booked |
| Banners | `EditorialBanners` | Dark AWS & Kubernetes Madhapur Live Lab banner and Light Fall 2027 Abroad Intake banner |
| Credibility | `TrainersCredibilitySection` | Trainer cards with studio portraits and interactive Hairline `Loupe`, `Sieve`, and `Branches` pillars |
| Overlays | `BookingDialog`, `WorkshopDialog`, `ShortlistDrawer` | Client-side validation, Meet/Classroom mode switcher, `FYT-HYD-XXXX` pass confirmation, and workshop announcement dock |

---

## Getting started

```bash
git clone https://github.com/gowtham-creator/fyt-web.git
cd fyt-web
npm install
npm run dev
```

### Scripts

| Command | Runs |
|---|---|
| `npm run dev` | Starts Vite local dev server |
| `npm run build` | Builds production bundle into `dist/` |
| `npm run preview` | Previews production bundle locally |
| `npm run typecheck` | Runs `tsc --noEmit` across `src/` and `astryx-themes.ts` |

---

## Repository structure

| Path | Contents |
|---|---|
| `src/` | React components, StyleX sections, catalog fixtures, and theme config |
| `public/` | Brand lockups, favicons, Open Sauce One fonts, and editorial assets |
| `.github/` | Repository social/README banner |
| `astryx-themes.ts` | Generated Astryx neutral base theme configuration |
| `vite.config.ts` | Vite 6 + StyleX bundler config |

---

<div align="center">
<sub>
  <a href="https://github.com/gowtham-creator/fyt-web">gowtham-creator/fyt-web</a> ·
  <a href="https://github.com/cubixso-organisation/fyt-web">cubixso-organisation/fyt-web</a>
</sub>
</div>
