/**
 * Frequently asked questions. Answers may contain trusted static HTML
 * (inline code, emphasis) and are rendered inside the accordion.
 */

export const faqItems = [
  {
    id: 'deepseek-in-codex',
    question: 'Can Codex CLI use DeepSeek V4.1 Flash?',
    answer: `<p>Not out of the box. Codex CLI is built around OpenAI's models and account, and DeepSeek V4.1 Flash is not one of its built-in choices as of writing.</p>
      <p>You can only try it through an <strong>OpenAI-compatible endpoint</strong> — for example, a gateway that exposes DeepSeek in an API shape Codex accepts. That route depends on the endpoint supporting the features Codex needs, especially tool calling, and it is not guaranteed. If native DeepSeek support matters to you, OpenCode's custom-provider setup is the more direct path.</p>`,
  },
  {
    id: 'codex-vs-opencode',
    question: 'Why is Codex better than OpenCode?',
    answer: `<p>It is not universally better — the right harness depends on your constraints.</p>
      <p><strong>Codex CLI</strong> is the stronger fit when you already live in OpenAI's ecosystem, want a focused setup built around <code>config.toml</code> and <code>AGENTS.md</code>, and value having a dedicated approval policy plus sandbox modes close at hand.</p>
      <p><strong>OpenCode</strong> is the stronger fit when you want provider flexibility, local models, and deep customization through permission rules, plugins, and custom agents. CodexSchool starts with Codex because it is a compact place to learn the safety model; Module 6 has you test both rather than take that claim on faith.</p>`,
  },
  {
    id: 'full-auto-safety',
    question: 'Is full-auto safe?',
    answer: `<p>Not by default. Full-auto means the agent can keep acting with few or no approval prompts, so a mistaken command, an unexpected file edit, or a prompt-injected instruction can land before you review it.</p>
      <p>Treat it as a deliberate trade-off: work on a disposable branch or in a sandboxed workspace, keep secrets out of reach, commit often, inspect diffs, and never point it at production or live credentials. While learning, stay with conservative approvals and read every action.</p>`,
  },
  {
    id: 'codex-free',
    question: 'Is Codex CLI free?',
    answer: `<p>The Codex CLI source is open source under Apache-2.0, but using it still needs a model. Signing in with ChatGPT uses your plan's included access; an API key is billed by usage.</p>
      <p>Plan names, limits, and prices change, so check OpenAI's current pricing before relying on a number. OpenCode is also free to install, with model usage paid to whichever provider you connect.</p>`,
  },
  {
    id: 'prerequisites',
    question: 'Do I need to be a senior developer to start?',
    answer: `<p>No, but you should be comfortable with a terminal, Git basics, and reading code well enough to review changes. CodexSchool starts at installation and builds up to approvals, <code>AGENTS.md</code>, MCP, and end-to-end scenarios.</p>
      <p>The goal is not to stop reading code. It is to become the engineer who sets context, chooses permissions, and verifies results.</p>`,
  },
  {
    id: 'both-harnesses',
    question: 'Can I use Codex CLI and OpenCode side by side?',
    answer: `<p>Yes. Both work in a project directory and both read <code>AGENTS.md</code>, so the same repository can serve as a fair test bed. Keep each tool's configuration separate — <code>~/.codex/config.toml</code> for Codex CLI and <code>opencode.json(c)</code> for OpenCode.</p>
      <p>Use a disposable branch and give both harnesses the same task brief. That is exactly the lab in Module 6.</p>`,
  },
  {
    id: 'where-to-start',
    question: 'Which CodexSchool module should I start with?',
    answer: `<p>Start with Module 1 on the School page even if you have used an AI coding agent before: it sets up the vocabulary and a clean test repository used by later labs.</p>
      <p>If you already have Codex CLI installed, skim Module 1, then spend your time on Module 2 (approvals and sandbox) and Module 3 (<code>AGENTS.md</code>). Safety and context give you more leverage than collecting clever prompts.</p>`,
  },
];
