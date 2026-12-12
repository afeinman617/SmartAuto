# CLAUDE.md — smart-auto

Project-specific instructions for this website project. Global rules live in Claude HOME's `CLAUDE.md`; do not duplicate them here.

## Type

Website / web application.

## Layout

Starts minimal on purpose. Add framework structure only after a framework is chosen, then follow that framework's conventions.

| Path | Contents |
|------|----------|
| `site/` | Next.js 16 app (App Router, `src/`, TypeScript, Tailwind 4, GSAP). Run: `cd site && npx next dev -p 3100`. Read `site/AGENTS.md` first (Next 16 breaking changes; bundled docs in `site/node_modules/next/dist/docs/`). |
| `reference/` | Logos, screenshots, inspiration, design references, supplied assets, mockups — all project-specific. |
| `temp/` | Scratch and experiments. |

## Rules

- Framework selected (2026-12-12): Next.js + TypeScript + Tailwind + GSAP, per the brief. Don't add packages that aren't needed.
- Follow `reference/brief.md` and `reference/design-system.md`. Build in approval steps (nav + hero first, then the rest of the homepage, then pages).
- Missing photos/video = `MediaPlaceholder` with a brief of the final asset. No invented stats, clients, testimonials or capabilities. No technology-based management messaging (timekeeping/GPS/reporting tech, tablets, scanners).
- Keep project-specific assets (logos, customer files, mockups) inside this project — not in Claude HOME or `Shared/`.
- Never store passwords, API keys, or credentials in `README.md` or `PROJECT.md`. Use `.env` files (git-ignored) and document only variable names.

## PROJECT.md should track

purpose, audience, design direction, pages, framework, dependencies, architecture decisions, external services, current status, current problems, next tasks.

## README.md should track

setup instructions, dev command, build command, important environment notes.
