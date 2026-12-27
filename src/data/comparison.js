/**
 * Codex CLI vs OpenCode — comparison content.
 *
 * Claims reflect official documentation reviewed as of December 2026. Both
 * projects ship quickly, so pages render an "as of writing" caveat and this
 * file is the single place to update when facts change.
 */

export const COMPARISON_UPDATED = 'December 2026';

export const comparisonRows = [
  {
    id: 'type',
    criterion: 'Type',
    codex:
      'Terminal coding agent from OpenAI. CodexSchool focuses on the CLI; OpenAI also ships IDE and desktop variants.',
    opencode:
      'Open source coding agent available as a terminal interface, desktop app, and web app.',
  },
  {
    id: 'license',
    criterion: 'License',
    codex: 'Apache-2.0 for the openai/codex repository, as of writing.',
    opencode: 'MIT for the OpenCode repository, as of writing.',
  },
  {
    id: 'models',
    criterion: 'Models',
    codex:
      'OpenAI-first: choose from models available to your ChatGPT plan or API key. Non-OpenAI models need a compatible provider setup.',
    opencode:
      'Provider catalog via models.dev: connect many hosted providers, or add custom and local models.',
  },
  {
    id: 'providers',
    criterion: 'Providers',
    codex:
      'OpenAI account or API key is the default path; custom model providers can be configured. DeepSeek V4.1 Flash is not built in.',
    opencode:
      'Built-in connections for many providers, plus custom OpenAI-compatible providers and local runtimes.',
  },
  {
    id: 'config',
    criterion: 'Configuration',
    codex:
      '<code>config.toml</code> for defaults; slash commands such as <code>/model</code> and <code>/approvals</code> for in-session changes; <code>AGENTS.md</code> for project guidance.',
    opencode:
      '<code>opencode.json(c)</code> for global and project settings; custom agents, commands, skills, plugins, and <code>AGENTS.md</code>.',
  },
  {
    id: 'sandbox',
    criterion: 'Sandbox',
    codex:
      'Built-in sandbox modes — <code>read-only</code>, <code>workspace-write</code>, and <code>danger-full-access</code> — bound what commands may touch. Pair them with approvals.',
    opencode:
      'Tool and command permission rules are the main agent-level control described in its docs. Verify current OS-level sandboxing for your platform and version.',
  },
  {
    id: 'approvals',
    criterion: 'Approvals',
    codex:
      'A dedicated approval policy, adjustable in-session with <code>/approvals</code>. You choose how often the agent must ask before acting.',
    opencode:
      'Permission rules decide whether a tool or command is allowed, needs approval (<code>ask</code>), or is denied.',
  },
  {
    id: 'mcp',
    criterion: 'MCP',
    codex:
      'Supports MCP servers. Configure the servers you trust and keep their tool access deliberate.',
    opencode:
      'Local and remote MCP servers, with OAuth for remote servers, plus permissions that can hide or deny individual MCP tools.',
  },
  {
    id: 'agents-md',
    criterion: 'AGENTS.md',
    codex:
      'Project guidance in <code>AGENTS.md</code>: commands, conventions, architecture notes, and boundaries.',
    opencode:
      'Loads global and project <code>AGENTS.md</code> files, supports extra instruction files, and falls back to <code>CLAUDE.md</code> when no <code>AGENTS.md</code> exists.',
  },
  {
    id: 'ide',
    criterion: 'Interfaces',
    codex:
      'CLI-first in this course. OpenAI also offers an IDE extension and desktop and cloud experiences around Codex.',
    opencode:
      'Terminal interface, desktop app, and web interface, backed by a local server.',
  },
  {
    id: 'pricing',
    criterion: 'Pricing',
    codex:
      'CLI source is open source; usage runs through your ChatGPT plan or API billing. Check current OpenAI pricing before budgeting.',
    opencode:
      'Free to install and open source; model usage is billed by the provider you connect. Optional paid OpenCode plans exist.',
  },
  {
    id: 'local-models',
    criterion: 'Local models',
    codex:
      'Not the default path. A local model can only be tried through an OpenAI-compatible provider configuration, with no compatibility guarantee.',
    opencode:
      'Built-in discovery for Ollama, LM Studio, and vLLM, plus custom OpenAI-compatible endpoints.',
  },
  {
    id: 'customization',
    criterion: 'Customization',
    codex:
      '<code>config.toml</code>, <code>AGENTS.md</code>, MCP servers, custom model providers, and slash commands cover most workflows.',
    opencode:
      'Config files, custom agents, commands, skills, plugins, MCP servers, and provider or model overrides.',
  },
  {
    id: 'maturity',
    criterion: 'Maturity',
    codex:
      'OpenAI-maintained and fast-moving, with frequent releases. Available features can differ by CLI version and plan.',
    opencode:
      'Fast-moving open source project with a broad provider surface and dedicated documentation. Check release notes before standardizing.',
  },
];

export const strengths = {
  codex: [
    'Focused OpenAI path: sign in, choose a model, and start without assembling a provider stack.',
    'Explicit safety controls: built-in sandbox modes plus a dedicated approval policy and <code>/approvals</code>.',
    'Small, readable configuration surface built around <code>config.toml</code> and <code>AGENTS.md</code>.',
    'Backed by OpenAI, with a single documentation home and companion IDE and desktop experiences.',
  ],
  opencode: [
    'Provider freedom: built-in connections for many hosted providers, plus custom OpenAI-compatible and local runtimes.',
    'Granular permission rules — <code>allow</code>, <code>ask</code>, and <code>deny</code> — for tools and commands.',
    'Extensible through custom agents, commands, skills, plugins, and local or remote MCP servers.',
    'Several ways to work: terminal interface, desktop app, and web app.',
  ],
};

export const weaknesses = {
  codex: [
    'OpenAI-first: switching to a non-OpenAI model such as DeepSeek V4.1 Flash is not supported out of the box.',
    'Local and third-party models depend on compatible provider setups and are not the default workflow.',
    'Plan and provider changes can affect which models are available to you.',
    'The CLI moves quickly; flags, model names, and config details can shift between releases.',
  ],
  opencode: [
    'More decisions to make: provider credentials, models, permissions, and plugins all need deliberate setup.',
    'No single default model or vendor path; quality and cost depend on the provider you connect.',
    'Permission rules are only as strong as the care you take in writing them.',
    'Its documented agent safety centers on permissions — verify current sandboxing features for your OS and version.',
  ],
};

export const decisionGuide = [
  {
    id: 'codex',
    label: 'Choose Codex CLI if…',
    tone: 'codex',
    points: [
      'You already use a ChatGPT plan or OpenAI API key.',
      'You want built-in sandbox modes and approvals without adding a provider layer.',
      'You are learning agent safety on one focused, well-documented harness.',
    ],
  },
  {
    id: 'opencode',
    label: 'Choose OpenCode if…',
    tone: 'opencode',
    points: [
      'You want to switch between model providers or run local models.',
      'You like tuning permissions, agents, commands, and plugins.',
      'You want terminal, desktop, and web interfaces from one tool.',
    ],
  },
  {
    id: 'both',
    label: 'Use both if…',
    tone: 'both',
    points: [
      'You want to feel the difference between approval-first and permission-rule workflows.',
      'You want a second harness when a provider changes or has an outage.',
      'You want to compare how each handles the same AGENTS.md and MCP setup.',
    ],
  },
];
