/**
 * CodexSchool glossary. Definitions are learning aids written for this site,
 * not vendor documentation. Tool-specific details are as of December 2026.
 */

export const glossaryCategories = [
  'All',
  'Foundations',
  'Harnesses',
  'Safety & control',
  'Context & config',
  'Models & providers',
];

export const glossaryTerms = [
  {
    id: 'meat-proxy',
    term: 'Meat proxy',
    category: 'Foundations',
    definition:
      'A joking name for a developer who manually copies prompts, code, and error messages between a chat model and the terminal. The "meat proxy" does all the shuttling and verification; the model never touches the repository directly.',
  },
  {
    id: 'harness',
    term: 'Harness',
    category: 'Foundations',
    definition:
      'The software layer that turns a raw language model into a coding agent. A harness assembles context, exposes tools, runs commands, applies edits, and enforces approvals or permissions.',
  },
  {
    id: 'coding-agent',
    term: 'Coding agent',
    category: 'Foundations',
    definition:
      'An AI system that can inspect a codebase, plan steps, edit files, run commands, and check results with limited human prompting. The model supplies reasoning; the harness supplies hands and guardrails.',
  },
  {
    id: 'tool-call',
    term: 'Tool call',
    category: 'Foundations',
    definition:
      'A structured request from a model asking the harness to do something outside the chat: read a file, search, run a command, or call an MCP tool. The harness — and sometimes you — decides whether it executes.',
  },
  {
    id: 'codex-cli',
    term: 'Codex CLI',
    category: 'Harnesses',
    definition:
      'OpenAI\'s coding agent that runs locally in your terminal. CodexSchool uses it as the primary harness for learning installation, <code>/model</code>, <code>/approvals</code>, <code>config.toml</code>, and <code>AGENTS.md</code>.',
  },
  {
    id: 'opencode',
    term: 'OpenCode',
    category: 'Harnesses',
    definition:
      'An open source coding agent available as a terminal interface, desktop app, and web app. It connects to many model providers and is configured with <code>opencode.json(c)</code>, permission rules, agents, and MCP servers.',
  },
  {
    id: 'slash-command',
    term: 'Slash command',
    category: 'Harnesses',
    definition:
      'A command typed inside an interactive agent session, such as <code>/model</code> or <code>/approvals</code> in Codex CLI. Slash commands are handled by the harness, not by your shell.',
  },
  {
    id: 'sandbox',
    term: 'Sandbox',
    category: 'Safety & control',
    definition:
      'A restricted execution environment that limits what a command or agent may read, write, or reach over the network. Codex CLI exposes sandbox modes such as <code>read-only</code> and <code>workspace-write</code>.',
  },
  {
    id: 'approval-policy',
    term: 'Approval policy',
    category: 'Safety & control',
    definition:
      'The rule that decides when a harness must stop and ask a human before running a command, editing a file, or requesting more access. Codex CLI lets you adjust it in-session with <code>/approvals</code>.',
  },
  {
    id: 'full-auto',
    term: 'Full-auto',
    category: 'Safety & control',
    definition:
      'Running an agent with few or no approval prompts. It is faster, but it concentrates risk: a mistaken command or prompt-injected instruction can land before you review it. Treat it as a deliberate risk setting, not a badge of honour.',
  },
  {
    id: 'permission-rules',
    term: 'Permission rules',
    category: 'Safety & control',
    definition:
      'OpenCode\'s <code>allow</code>, <code>ask</code>, and <code>deny</code> rules for tools and commands, matched against resources. They let you decide per action whether the agent may proceed, must check with you, or is blocked.',
  },
  {
    id: 'agents-md',
    term: 'AGENTS.md',
    category: 'Context & config',
    definition:
      'A Markdown instruction file that gives coding agents durable project context: commands, architecture, conventions, and boundaries. Both Codex CLI and OpenCode read it, though their loading rules differ.',
  },
  {
    id: 'config-toml',
    term: 'config.toml',
    category: 'Context & config',
    definition:
      'Codex CLI\'s configuration file, usually at <code>~/.codex/config.toml</code>. It stores defaults such as approval policy, sandbox mode, and model-provider settings without cluttering every prompt.',
  },
  {
    id: 'opencode-json',
    term: 'opencode.json(c)',
    category: 'Context & config',
    definition:
      'OpenCode\'s configuration file. It can live in a project or a user-level config directory and holds model, provider, permission, agent, command, and MCP settings.',
  },
  {
    id: 'mcp',
    term: 'MCP',
    category: 'Context & config',
    definition:
      'Model Context Protocol: an open standard that lets an AI application connect to servers exposing tools, resources, prompts, and instructions. Both Codex CLI and OpenCode can use MCP servers; add only those you trust.',
  },
  {
    id: 'context-window',
    term: 'Context window',
    category: 'Context & config',
    definition:
      'The maximum amount of text and tool output a model can consider at one time. Bigger is not automatically better: irrelevant files and noisy command output waste context and attention.',
  },
  {
    id: 'model',
    term: 'Model',
    category: 'Models & providers',
    definition:
      'The trained system that predicts text and tool calls. A model can reason about code, but it cannot edit your repository or run a command without a harness and its tools.',
  },
  {
    id: 'provider',
    term: 'Provider',
    category: 'Models & providers',
    definition:
      'The company or service that serves a model through an API and handles accounts, billing, and rate limits. OpenAI is Codex CLI\'s default provider; OpenCode supports many providers and custom endpoints.',
  },
  {
    id: 'local-model',
    term: 'Local model',
    category: 'Models & providers',
    definition:
      'A model that runs on your own hardware, often through a runtime such as Ollama, LM Studio, or vLLM. OpenCode discovers these runtimes directly; Codex CLI would need a custom OpenAI-compatible setup.',
  },
  {
    id: 'openai-compatible-endpoint',
    term: 'OpenAI-compatible endpoint',
    category: 'Models & providers',
    definition:
      'An HTTP API that mimics OpenAI\'s request and response format so OpenAI-oriented tools can talk to it. Non-OpenAI models can be reached through such a gateway, but compatibility is not guaranteed for every feature.',
  },
  {
    id: 'deepseek-v4-1-flash',
    term: 'DeepSeek V4.1 Flash',
    category: 'Models & providers',
    definition:
      'A DeepSeek model often considered as a lower-cost alternative to OpenAI models. As of writing, Codex CLI does not offer it out of the box; using it requires an OpenAI-compatible endpoint setup. OpenCode can add it as a custom provider more directly.',
  },
];
