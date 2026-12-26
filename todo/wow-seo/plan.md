# Homepage visual upgrade, project pages, SEO/AEO/GEO cleanup

## Problem
- After the hero the homepage is long black text blocks and seven identical boxes.
- Projects only open in a modal, so none of them has an address that search or AI engines can cite.
- robots.txt blocks `/_next/`, so crawlers cannot load the CSS and JS.
- JSON-LD has an FAQPage for a section the client removed, and an email that is not the office email.
- `llms.txt` lists projects that are not in the portfolio, and services the client rejected.
- Metadata says "10 tahap" and "progres harian"; the workflow has 7 stages with weekly reports.

## Outcome
- Hero: left-aligned type that leaves the building visible, value points as one strip.
- Workflow: an isometric house that is built stage by stage while scrolling (inline SVG, no asset).
- Projects: stacked panels with real links to `/projects/<slug>`.
- `llms.txt`, sitemap and JSON-LD generated from the CMS data.
- Public pages no longer ship the Puck editor or framer-motion; images are resized and served as WebP.

## Constraints (docs/revisi-website-wwconstruction.md)
No FAQ section, no technical spec table, no Villa filter, no warranty durations, project detail is a short story.

## Risks
- Image optimization now runs on the server (sharp). First request per size is slower, then cached.
- Project slugs come from the title: renaming a project changes its address.

## Proof
`npm run test:locale`, `npm run lint`, `next build`, Lighthouse mobile and desktop, screenshots at 1440 and 390.
