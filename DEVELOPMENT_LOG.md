# Development log

Durable handoff notes for AI agents working on CodexSchoolWeb. Newest entries come first. Each entry should record what changed, how it was verified, what was deployed, and the next concrete task.

## 2026-12-27 — Mistral Vibe

### Completed

- Analyzed the Astro 7 static site and added the agent handoff guide in `AGENTS.md`.
- Added the public Mistral Vibe profile to the Codex CLI / OpenCode comparison.
- Created the missing primary routes:
  - `/install/` — eight safe Codex CLI installation checkpoints for Linux Mint;
  - `/school/` — six curriculum modules with homework and outcomes;
  - `/glossary/` — categorized glossary with term anchors;
  - `/faq/` — accessible FAQ accordions using native `<details>` elements.
- Added the shared `PageHero` component, installation content data, `public/sitemap.xml`, and `public/og-cover.png`.
- Configured GitHub Pages deployment through `.github/workflows/deploy.yml`.

### Verification

- `npm run build` completed successfully and generated six HTML pages.
- Internal links, anchors, sitemap, and Open Graph asset checks passed.
- Public HTTP checks returned 200 for the home page, all four new routes, the comparison page, sitemap, and OG image.

### Deployment

- Initial Pages deployment: commit `2a2670f`, workflow `52186229183` — success.
- Missing-pages deployment: commit `4a390e4`, workflow `52186800111` — success.
- Public site: https://folombas.github.io/CodexSchoolWeb/

### Next tasks

- Replace the Astro starter content in `README.md` with project-specific documentation.
- Add repeatable automated checks for internal links, accessibility, and comparison-content freshness.
- Keep `DEVELOPMENT_LOG.md` updated at the end of every development session.
