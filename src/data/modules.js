/**
 * CodexSchool curriculum — six modules, each with a short brief, lesson map,
 * homework, and the artifact a learner walks away with.
 */

export const modules = [
  {
    number: 1,
    slug: 'installation',
    kicker: 'Get a harness running',
    title: 'Installation & first contact',
    description:
      'Install Codex CLI on Linux Mint, sign in, pick a model, and complete a first scoped task without letting the agent loose on your repository.',
    topics: [
      'Node.js and npm readiness check',
      'Global install with <code>@openai/codex</code>',
      'Sign in and choose a model with <code>/model</code>',
      'First session: read-only exploration before edits',
    ],
    homework:
      'Install Codex CLI, open a throwaway Git repository, and ask the agent to explain the project without editing files. Save the transcript and note one thing you had to clarify in your prompt.',
    outcome: 'A working Codex CLI install and one safe, read-only session.',
  },
  {
    number: 2,
    slug: 'approvals-sandbox',
    kicker: 'Decide what the agent may do',
    title: 'Approvals & sandbox',
    description:
      'Learn how approval policy and sandbox mode split the job of keeping an agent useful without handing it the keys to everything.',
    topics: [
      'What approval policy controls',
      'Sandbox modes: <code>read-only</code>, <code>workspace-write</code>, <code>danger-full-access</code>',
      'Adjusting approvals in-session with <code>/approvals</code>',
      'Why full-auto is a deliberate risk trade-off',
    ],
    homework:
      'Run the same harmless task twice — once with conservative approvals, once with a looser setting in a disposable repository. Record every extra prompt or action, then write a five-line rule for when you would allow each setting.',
    outcome: 'A personal default for approvals and sandbox settings.',
  },
  {
    number: 3,
    slug: 'agents-md',
    kicker: 'Write context the agent can reuse',
    title: 'AGENTS.md as an engineering brief',
    description:
      'Turn project conventions, commands, and boundaries into a durable AGENTS.md instead of repeating yourself in every prompt.',
    topics: [
      'What belongs in AGENTS.md — and what does not',
      'Build, test, and lint commands the agent can trust',
      'Boundaries, forbidden paths, and a definition of done',
      'Keeping instructions short, current, and testable',
    ],
    homework:
      'Write an AGENTS.md for one of your repositories: stack, three commands, two conventions, and two hard boundaries. Test it with a small change and revise any instruction the agent misread.',
    outcome: 'A reusable AGENTS.md template for your projects.',
  },
  {
    number: 4,
    slug: 'mcp',
    kicker: 'Extend the harness safely',
    title: 'MCP: connect real tools',
    description:
      'Understand the Model Context Protocol and connect a documentation or developer tool so the agent works from live context instead of guesses.',
    topics: [
      'What MCP solves — and what it does not',
      'Local versus remote MCP servers',
      'Choosing a narrow, trustworthy server',
      'Permissions, credentials, and tool sprawl',
    ],
    homework:
      'Connect one low-risk MCP server (documentation or issue tracking) in a test project. Ask a question that requires the server, then disable it and compare the answer.',
    outcome: 'One working MCP connection and a checklist for evaluating new servers.',
  },
  {
    number: 5,
    slug: 'agent-scenarios',
    kicker: 'From prompts to playbooks',
    title: 'Agent scenarios that hold up',
    description:
      'Practice complete workflows — reproduce a bug, add tests, refactor, review a diff, and write docs — with checkpoints you can verify.',
    topics: [
      'Bug fix: reproduce → diagnose → patch → regression test',
      'Tests and refactors with a written plan',
      'Code-review prompts that ask for evidence',
      'When to stop, roll back, or split the task',
    ],
    homework:
      'Pick one real issue in a small project and run the full bug-fix loop. Keep a log of each prompt, what the agent changed, and the command that proved the result. Submit the diff and the log.',
    outcome: 'A repeatable playbook for at least one end-to-end coding task.',
  },
  {
    number: 6,
    slug: 'comparison',
    kicker: 'Choose from evidence, not hype',
    title: 'Codex CLI vs OpenCode in practice',
    description:
      'Run the same task in both harnesses and compare setup, model access, approvals, MCP, and day-two maintenance.',
    topics: [
      'Same brief, same repository, two harnesses',
      'Scoring setup, control, feedback, and lock-in',
      'DeepSeek V4.1 Flash and the OpenAI-compatible route',
      'Writing your own decision memo',
    ],
    homework:
      'Use the comparison table as a rubric: give both harnesses the same small task, score every criterion from 1–5 with evidence, and write a one-page decision memo for your team.',
    outcome: 'A one-page harness decision memo grounded in your own test.',
  },
];
