# ABS//OPS — Portfolio v5 "The Official File"

Personal portfolio for **Md. Abu Bakar Siddique** — Assistant Software Engineer at the Ministry of Home Affairs, Dhaka. DevSecOps, cloud and Flutter.

**The Official File** — the portfolio composed as a government personnel dossier, polished through the [unslop](https://github.com/heydamir/unslop) methodology and ui-ux-pro-max: file-cover hero (grayscale portrait, red RECEIVED stamp, file number, metadata table), numbered full-width section bands with ghost watermarks, letterhead-green accent, self-typing terminal, scroll-stacked case files, inverting bento grid, ⌘K command palette, live instrument rail (rolling ruler, scroll %, section codes) and footer mega-marquee. Green is the letterhead ink; stamp red exists only inside stamps.

Direction: *precise, administrative, exact* — the world of government paperwork and print.

## Palette

| Token | Value | Use |
|---|---|---|
| Paper | `#fbfaf7` | page base |
| White | `#ffffff` | cards (case files, terminal, marquee band) |
| Ink | `#111111` | text, rules, solid buttons |
| Red | `#e63312` | the single accent: codes, beacon, active states, highlights |
| Gray | `#6d6d6d` | secondary text |

Hairlines: 1px `rgba(17,17,17,.16)` / strong `rgba(17,17,17,.45)`. No radii, no gradients, no shadows except the Swiss hard offset (`8px 8px 0`) on case-file hover. Motion: black↔white inversions, red underline sweeps, per-char type flip.

## Stack

- Vite + React 19 + TypeScript (strict)
- **Three.js + React Three Fiber** — lazy-loaded 3D data globe (particle sphere, live data arcs, Dhaka beacon at 23.81°N 90.41°E, pointer parallax; pauses offscreen)
- **Lenis** — inertial smooth scrolling with anchor support
- Framer Motion (blur-in reveals, scroll-stacked case files w/ pointer tilt + cursor spotlight, sliding nav pill, magnetic buttons, counters, accordion)
- Hand-written CSS design system (`src/styles/global.css`) — no UI framework
- lucide-react icons

Design intelligence assisted by the locally installed **ui-ux-pro-max** skill (styles/motion/threejs rule database); visual direction deliberately avoids generic AI tells (acid-green hacker themes, card-grid SaaS kits).

## Run

```bash
npm install
npm run dev       # local dev server
npm run build     # typecheck + production build to dist/
npm run preview   # serve the production build
```

## Deploy

Push to `main` — `.github/workflows/deploy.yml` builds and publishes to GitHub Pages. The Vite base is relative (`./`), so the build works at `abubakarpial.github.io/artifacts/` or any subdirectory host.

## Editing content

Everything on the page — name, roles, stats, projects, experience, skills, certifications, education, contact links — lives in one file: `src/data/content.ts`. Edit there; no component changes needed.

## Structure

```
src/
  data/content.ts          ← all portfolio content (single source of truth)
  styles/global.css        ← design tokens + full component styling
  components/
    Boot.tsx               ← boot-sequence preloader (skippable, reduced-motion aware)
    Cursor.tsx             ← amber dot + trailing ring (fine pointers only)
    Nav.tsx                ← console header: module links, live Dhaka clock, scroll progress
    RadarCanvas.tsx        ← hero radar sweep (pointer-reactive contacts)
    Terminal.tsx           ← auto-typed shell session, re-runnable
    Hero.tsx  Ticker.tsx  Profile.tsx  Operations.tsx
    ServiceLog.tsx  Modules.tsx  Credentials.tsx  Contact.tsx
    Section.tsx  Reveal.tsx
```

## Accessibility

`prefers-reduced-motion` disables the boot typing, radar sweep, marquee speed and scroll reveals. Keyboard focus rings are visible; the custom cursor never hides the system cursor on touch devices.
