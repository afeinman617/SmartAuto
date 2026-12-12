# CLAUDE.md — smart-auto

Project-specific instructions for this website project. Global rules live in Claude HOME's `CLAUDE.md`; do not duplicate them here.

## Type

Website / web application.

## Layout

Starts minimal on purpose. Add framework structure only after a framework is chosen, then follow that framework's conventions.

| Path | Contents |
|------|----------|
| `reference/` | Logos, screenshots, inspiration, design references, supplied assets, mockups — all project-specific. |
| `temp/` | Scratch and experiments. |

## Rules

- Do not install a framework or packages until one is selected. Then use that framework's standard tooling; don't add packages that aren't needed.
- Keep project-specific assets (logos, customer files, mockups) inside this project — not in Claude HOME or `Shared/`.
- Never store passwords, API keys, or credentials in `README.md` or `PROJECT.md`. Use `.env` files (git-ignored) and document only variable names.

## PROJECT.md should track

purpose, audience, design direction, pages, framework, dependencies, architecture decisions, external services, current status, current problems, next tasks.

## README.md should track

setup instructions, dev command, build command, important environment notes.
