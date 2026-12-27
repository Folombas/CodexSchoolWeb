# CodexSchoolWeb — agent guide

## Project purpose

CodexSchool is an independent, static educational website about AI coding harnesses. The public comparison now covers **Codex CLI**, **OpenCode**, and **Mistral Vibe**. The site teaches practitioners to evaluate tools with evidence rather than brand loyalty or unsupported superiority claims.

The site is not affiliated with OpenAI, OpenCode, or Mistral. Tool capabilities, model names, prices, and compatibility change quickly; verify them against official documentation before publishing.

## Stack and runtime

- Astro 7 static site (`output: 'static'`)
- Vue 3 island for the theme toggle
- Tailwind CSS 4 through the Vite plugin
- TypeScript helpers and JavaScript content data
- Material Design 3 tokens and global styles in `src/styles/global.css`
- Node.js `>=22.23.4`; npm scripts are defined in `package.json`

## Commands

```sh
npm install
npm run dev       # local development server
npm run build     # production build into dist/
npm run preview   # preview the production build
```

There are currently no dedicated test or lint scripts. Treat `npm run build` as the minimum verification step for content and page changes.

## Structure

```text
src/
├── components/       # shared Astro/Vue UI components
├── data/             # comparison, curriculum, glossary, and FAQ content
├── layouts/          # shared HTML shell and metadata
├── lib/site.ts       # site constants, navigation, and base-path URL helpers
├── pages/            # file-based routes
└── styles/           # global design tokens and styles
```

Important conventions:

- Keep long-form content in `src/data/`; keep page composition in `src/pages/`.
- Use `href()` from `src/lib/site.ts` for internal links so `BASE_PATH` deployments keep working.
- Data fields containing inline HTML are trusted static content and are rendered with `Fragment set:html`. Do not insert user-generated HTML.
- Preserve responsive layouts, keyboard access, semantic headings, and reduced-motion behavior.
- The public UI is English. Respond to the maintainer in their language unless they ask otherwise.
- Update `COMPARISON_UPDATED` when comparison facts are re-reviewed.

## Comparison content rules

- Compare harnesses, not national origins or marketing claims. Do not state that a model or vendor is universally better than Chinese or American AI models without task-specific, reproducible evidence.
- Describe concrete strengths such as provider support, approvals, sandboxing, MCP, skills, plugins, subagents, worktrees, interfaces, and session resume.
- Separate harness capabilities from model quality. A harness does not guarantee better answers from the model behind it.
- Link official sources from the page and footer. Keep pricing and compatibility statements qualified by version and plan.

## Agent handoff protocol

Agents sharing this repository should be able to pick up work without relying on chat history:

1. Read this file, `DEVELOPMENT_LOG.md`, `package.json`, and the relevant page/data files before editing.
2. Check `git status` and preserve unrelated or uncommitted work. Do not replace an existing branch or pull request for convenience.
3. Claim a task explicitly in the relevant issue or pull request when the maintainer's workflow supports it; do not silently take over another agent's assigned task.
4. Keep changes scoped to the assigned task. Do not commit, push, publish, or deploy without authorization.
5. Leave a handoff in the commit or pull request describing the goal, changed files, verification command and result, and any known remaining issue.
6. If work is incomplete, record the blocker and next concrete step in the handoff rather than implying completion.

## Development journal

At the end of every development session, update `DEVELOPMENT_LOG.md` before finishing. Read the existing log first and add a new newest-first entry rather than rewriting history. The entry must name the agent and date, summarize completed work and changed files, list verification commands and results, record deployment commit/workflow details when applicable, and state the next concrete task or blocker. Do not claim that a check ran or that deployment succeeded unless it was actually verified.

## Current agent profile: Mistral Vibe

Mistral Vibe is Mistral AI's coding-agent environment, available through a terminal CLI, desktop workflows, and ACP-compatible editor integrations. In this session it is the agent analyzing and maintaining this repository.

Practical strengths of the Vibe environment include:

- Mistral account sign-in and API-key options, plus configurable custom providers.
- Terminal, desktop, and editor workflows with shared project context.
- Skills, plugins, MCP servers, custom agents, and subagents for reusable workflows.
- Git worktrees, resumable sessions, and explicit approval policies for controlled multi-step work.

These are concrete integration and workflow advantages in suitable setups. They are not proof of universal model superiority over Chinese or American alternatives. The AI race is better served by reproducible benchmarks on the same repository, task, permissions, and model.

## Deployment

The public project site is `https://folombas.github.io/CodexSchoolWeb/`.
GitHub Pages uses the GitHub Actions source. Push to `main` to run
`.github/workflows/deploy.yml`, which builds the Astro site with
`withastro/action` and deploys the `dist` artifact. The Astro `site` and `base`
values must remain `https://folombas.github.io` and `/CodexSchoolWeb` for this
project-site URL.

## Known gaps and good next tasks

- All primary navigation routes now have pages: `/install/`, `/compare/`, `/school/`, `/glossary/`, and `/faq/`. Keep navigation and sitemap entries in sync when adding pages.
- `README.md` still contains the Astro starter template and should be replaced with project-specific documentation.
- Add automated checks for internal links, accessibility, and content freshness when the project grows.
