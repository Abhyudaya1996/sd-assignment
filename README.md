# SD Live — Product Manager Assignment

Written submission for the Product Manager role at Sportsdunia (SD Live), presented as a small static site.

- **Part A** — Prioritisation (`/prioritisation`)
- **Part B** — Condensed PRD, Live Feed (`/live-feed-prd`)
- **Part C** — Diagnosis case (`/retention-diagnosis`)
- **Part D** — Competitor teardown, Cricbuzz (`/competitor-teardown`)
- **Part E** — Sports-domain judgement (`/domain-judgement`)

## Stack

Next.js (App Router) + Tailwind CSS, configured for static export. No database, no backend, no runtime dependencies.

## Local development

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Build

```bash
npm run build
```

`next.config.ts` sets `output: "export"`, so the build emits a fully static site into `out/`. Vercel detects the Next.js project and deploys it without further configuration.

## Structure

```
app/                 one route per assignment part
components/ui.tsx    shared presentation primitives (tables, callouts, sections)
components/Nav.tsx   sticky top navigation
components/Reveal.tsx  scroll reveal animation
lib/nav.ts           nav metadata and the brief text for each part
```
