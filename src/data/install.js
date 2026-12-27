/**
 * Codex CLI installation checkpoints for Linux Mint.
 * Commands are intentionally small and each step has a safe verification goal.
 */

export const installSteps = [
  {
    id: 'check-node',
    kicker: 'Prerequisites',
    title: 'Check Node.js and npm',
    description:
      'Open Terminal and check that Node.js and npm are available. Use a current LTS release; Codex CLI is installed through npm.',
    command: 'node --version && npm --version',
    note: 'If either command is missing, install Node.js first. An old distribution package may not support the current Codex CLI.',
  },
  {
    id: 'install-codex',
    kicker: 'Install',
    title: 'Install Codex CLI globally',
    description:
      'Install the official <code>@openai/codex</code> package. A global install makes the <code>codex</code> command available in your terminal.',
    command: 'npm install --global @openai/codex',
    tip: 'If npm asks for elevated permissions, prefer configuring a user-level npm prefix instead of running random commands with sudo.',
  },
  {
    id: 'verify-codex',
    kicker: 'Verify',
    title: 'Confirm the installation',
    description:
      'Check that the new executable is available before starting a session.',
    command: 'codex --version',
  },
  {
    id: 'practice-repo',
    kicker: 'Isolate',
    title: 'Create a disposable practice repository',
    description:
      'Keep the first agent session away from your real projects. This folder is only for learning and can be deleted later.',
    command: 'mkdir -p ~/codex-practice && cd ~/codex-practice && git init',
    note: 'Never point an agent at production files, live credentials, or an important repository during the first session.',
  },
  {
    id: 'start-session',
    kicker: 'Start',
    title: 'Launch the interactive session',
    description:
      'Run Codex from the practice directory. If sign-in is required, follow the browser or device-code flow shown by the CLI.',
    command: 'codex',
  },
  {
    id: 'choose-model',
    kicker: 'Model',
    title: 'Choose a model deliberately',
    description:
      'At the Codex prompt, open <code>/model</code> and choose a model available to your account or API key.',
    command: '/model',
    commandLabel: 'Inside Codex',
    note: 'Model availability depends on your plan and provider. Do not assume that every third-party model is supported natively.',
  },
  {
    id: 'approvals',
    kicker: 'Safety',
    title: 'Keep approvals conservative',
    description:
      'Open <code>/approvals</code> and start with a restrictive policy. For the first exercise, prefer read-only exploration over automatic edits.',
    command: '/approvals',
    commandLabel: 'Inside Codex',
    tip: 'Full-auto is a later lesson, not the default for a new learner.',
  },
  {
    id: 'first-task',
    kicker: 'Practice',
    title: 'Ask for a read-only explanation',
    description:
      'At the Codex prompt, ask: <strong>“Explain the project structure without editing any files.”</strong> Review what the agent reads and what it proposes before allowing any action.',
    note: 'A successful first session is one where you understand the agent’s actions and can stop it safely.',
  },
];
