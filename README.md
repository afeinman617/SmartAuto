# Smart Auto

Corporate website for Smart Auto, an automotive workforce solutions company (rental car, airport and fleet operations).

## Technology

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · GSAP 3 (+ ScrollTrigger, `@gsap/react`). The app lives in `site/`.

## Setup

```
cd site
npm install
```

## Develop locally

```
cd site
npx next dev -p 3100
```

Then open http://localhost:3100/ (redirects to /en or /es). Site text lives in `site/src/i18n/en.ts` and `es.ts`.

## Build

```
cd site
npm run build && npm start
```

## Environment notes

- Next 16 has breaking changes from older versions: see `site/AGENTS.md` and the bundled docs in `site/node_modules/next/dist/docs/`.
- Configuration goes in `site/.env.local` (never committed). This file lists only variable names, never values. None are needed yet; the contact form integration will add some.
