# Rebarra – Construction & Renovation Website

A Next.js (App Router) and TypeScript web application for **Rebarra**, a licensed, bonded, and insured general contractor serving Seattle & King County.

## Tech Stack

- **Framework:** Next.js `16.5.1` (App Router, Turbopack)
- **UI Library:** React `19.3.1`
- **Language:** TypeScript `^5`
- **Animations:** GSAP `^3.15.1`
- **Typography:** `Unbounded`, `Inter Tight`, and `Archivo Black` via `next/font/google`
- **Icons & Styling:** Preserved theme/vendor CSS cascade with FontAwesome 4 & 5

## Routes

| Route | Description |
| --- | --- |
| `/` | Homepage (hero, stats, about split, crane bays, services, projects, video band, process, team, job board, reviews, blog wall, quote panel) |
| `/services` | Services overview and detailed capabilities (`ServicesIndex`) |
| `/portfolio` | Completed construction & renovation projects archive (`PortfolioArchive`) |
| `/contact` | Contact board, office desks grid, interactive inquiry panel, and service area map |
| `/sitemap.xml` | Generated XML sitemap (`src/app/sitemap.ts`) |
| `/robots.txt` | Generated robots configuration (`src/app/robots.ts`) |

## Project Structure

```text
nextjs/
├── public/
│   ├── fa4-fonts/              # FontAwesome 4.7 webfonts
│   ├── webfonts/               # FontAwesome 5 webfonts
│   └── images/                 # Local logos, hero, services, projects, team, and contact assets
├── src/
│   ├── app/                    # App Router pages, layout, globals.css, sitemap, robots
│   ├── components/
│   │   ├── layout/             # TopBar, Header, Navigation, Footer
│   │   ├── sections/           # Page sections (BlueprintHero, ServicesIndex, PortfolioArchive, etc.)
│   │   ├── ui/                 # Reusable UI primitives
│   │   └── RebarraMotion.tsx   # GSAP scroll/motion effects
│   ├── data/                   # Navigation and company metadata
│   ├── styles/                 # Theme, Elementor, vendor, and widget stylesheets
│   └── types/                  # Shared TypeScript interfaces
├── next.config.ts
├── eslint.config.mjs
├── tsconfig.json
└── package.json
```

## Getting Started

Install dependencies and start the development server:

```bash
cd nextjs
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm run dev` — Start the Next.js development server
- `npm run build` — Build the production application
- `npm run start` — Start the production server
- `npm run lint` — Run ESLint
- `npx tsc --noEmit` — Run TypeScript type checking
