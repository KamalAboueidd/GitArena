export const TOPICS_PART_4 = [
  {
    number: 19,
    slug: 'git-rebase-and-interactive-rebase',
    title: 'Git Rebase & Interactive Rebase',
    category: 'advanced-basics',
    difficulty: 'Intermediate',
    summary:
      'Replay branch commits onto a fresh base with git rebase and clean messy commit history using interactive rebase (squash, reword, drop).',
    estimatedMinutes: 8,
    sections: [
      {
        id: 'what-is-rebase',
        title: 'Rebase vs. Merge: Linear History',
        body: 'git merge creates a new merge commit tying two histories together. git rebase moves (replays) your feature branch commits so they sit cleanly on top of the latest main commit.',
        codeBlock: {
          label: 'Rebase feature onto latest main',
          code: 'git switch feature/auth\ngit fetch origin\ngit rebase origin/main',
        },
      },
      {
        id: 'interactive-rebase',
        title: 'Cleaning History with Interactive Rebase (-i)',
        body: 'Before opening a Pull Request, use git rebase -i HEAD~3 to squash "WIP" or "fix typo" commits into one clean commit, reword messages, or drop unused commits.',
        codeBlock: {
          label: 'Squash last 3 commits interactively',
          code: 'git rebase -i HEAD~3\n# In editor: keep first "pick", change others to "squash" or "reword"\n# Save & close -> edit combined commit message',
        },
      },
      {
        id: 'rebase-conflicts-and-abort',
        title: 'Handling Conflicts & Golden Rule',
        body: 'Never rebase commits already pushed to a shared branch like main. If a rebase conflict occurs, fix the file, stage it, and run git rebase --continue (or git rebase --abort to cancel safely).',
        codeBlock: {
          label: 'Continue or abort a rebase',
          code: 'git add app.js\ngit rebase --continue\n# Or cancel completely and go back:\ngit rebase --abort',
        },
      },
    ],
    commands: [
      {
        command: 'git rebase main',
        description: 'Replay current branch commits on top of the latest main branch.',
        example: 'git rebase main',
      },
      {
        command: 'git rebase -i HEAD~3',
        description: 'Open interactive rebase to pick, squash, reword, or drop the last 3 commits.',
        example: 'git rebase -i HEAD~3',
      },
      {
        command: 'git rebase --continue',
        description: 'Resume rebase after resolving and staging a conflict.',
        example: 'git rebase --continue',
      },
      {
        command: 'git rebase --abort',
        description: 'Cancel an in-progress rebase and restore the branch to its original state.',
        example: 'git rebase --abort',
      },
    ],
    callouts: [
      {
        type: 'mistake',
        title: 'Rebasing a shared branch that teammates already pulled',
        description:
          'Rebase rewrites commit hashes. Only rebase your own local or personal feature branch—never rebase main or shared branches.',
      },
      {
        type: 'tip',
        title: 'Use --force-with-lease after rebasing a pushed feature branch',
        description:
          'If you already pushed your feature branch before rebasing, use git push --force-with-lease instead of --force so you never overwrite a teammate’s commit.',
      },
    ],
    relatedSlugs: ['git-branches', 'git-merge-and-conflict-basics', 'github-pull-requests'],
  },
  {
    number: 20,
    slug: 'git-cherry-pick-and-reflog',
    title: 'Git Cherry-Pick & Reflog',
    category: 'advanced-basics',
    difficulty: 'Intermediate',
    summary:
      'Copy a single specific commit onto another branch with git cherry-pick and rescue deleted commits or branches using git reflog.',
    estimatedMinutes: 7,
    sections: [
      {
        id: 'cherry-pick-basics',
        title: 'Picking One Exact Commit with git cherry-pick',
        body: 'Sometimes you only need one bug-fix commit from another branch without merging the entire branch. git cherry-pick copies that exact commit onto your current branch.',
        codeBlock: {
          label: 'Apply one hotfix commit to main',
          code: 'git log --oneline feature/payments\n# Copy commit hash a3f91c2\ngit switch main\ngit cherry-pick a3f91c2',
        },
      },
      {
        id: 'reflog-blackbox',
        title: 'Git Reflog: Your Time-Machine Black Box',
        body: 'Even if you ran git reset --hard or deleted a branch by mistake, Git remembers every HEAD movement in the local reflog for ~90 days.',
        codeBlock: {
          label: 'Recover a lost commit or branch via reflog',
          code: 'git reflog\n# Find the state before the mistake, e.g. HEAD@{2} or hash 9d4e21a\ngit switch -c rescued-work 9d4e21a',
        },
      },
    ],
    commands: [
      {
        command: 'git cherry-pick <commit-hash>',
        description: 'Apply the changes from a specific commit onto your current branch as a new commit.',
        example: 'git cherry-pick a3f91c2',
      },
      {
        command: 'git cherry-pick --abort',
        description: 'Cancel an in-progress cherry-pick if a conflict happens.',
        example: 'git cherry-pick --abort',
      },
      {
        command: 'git reflog',
        description: 'View the local log of all HEAD and branch pointer movements.',
        example: 'git reflog',
      },
    ],
    callouts: [
      {
        type: 'mistake',
        title: 'Panicking after git reset --hard or deleting an unmerged branch',
        description:
          'Commits are not deleted immediately. Run git reflog right away to locate the previous commit hash and restore it.',
      },
      {
        type: 'tip',
        title: 'Create a rescue branch instead of resetting main',
        description:
          'Use git switch -c rescue <hash> from reflog so you can inspect recovered commits safely before merging.',
      },
    ],
    relatedSlugs: ['undoing-changes-and-fixing-mistakes', 'git-branches', 'common-git-errors-and-solutions'],
  },
  {
    number: 21,
    slug: 'github-actions-and-cicd',
    title: 'GitHub Actions & CI/CD Basics',
    category: 'github-features',
    difficulty: 'Intermediate',
    summary:
      'Automate tests, linting, and deployments on every push or Pull Request using YAML workflows inside .github/workflows/.',
    estimatedMinutes: 8,
    sections: [
      {
        id: 'what-is-cicd',
        title: 'What is CI/CD & GitHub Actions?',
        body: 'Continuous Integration (CI) automatically runs your tests and builds whenever code is pushed or a PR is opened. GitHub Actions runs these workflows from YAML files in .github/workflows/.',
        codeBlock: {
          label: '.github/workflows/ci.yml',
          code: 'name: CI Check\non:\n  push:\n    branches: [ main ]\n  pull_request:\n    branches: [ main ]\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with:\n          node-version: 20\n      - run: npm ci\n      - run: npm test',
        },
      },
      {
        id: 'triggers-jobs-steps',
        title: 'Triggers, Jobs, Steps & Secrets',
        body: 'Every workflow has triggers (on: push / pull_request), jobs running on virtual machines (runs-on: ubuntu-latest), and sequential steps using actions/checkout or shell commands (run:). Store API keys safely in GitHub Repository Secrets.',
        codeBlock: {
          label: 'Using GitHub Secrets safely in a workflow',
          code: '      - name: Deploy\n        env:\n          API_TOKEN: ${{ secrets.DEPLOY_TOKEN }}\n        run: npm run deploy',
        },
      },
    ],
    commands: [
      {
        command: 'mkdir -p .github/workflows',
        description: 'Create the standard directory where GitHub Actions looks for workflow YAML files.',
        example: 'mkdir -p .github/workflows',
      },
      {
        command: 'git add .github/workflows/ci.yml',
        description: 'Stage your GitHub Actions CI workflow file to commit and enable automation.',
        example: 'git add .github/workflows/ci.yml',
      },
    ],
    callouts: [
      {
        type: 'mistake',
        title: 'Hardcoding API keys or passwords inside workflow YAML files',
        description:
          'Never paste tokens directly in .github/workflows/*.yml. Always save them under Settings -> Secrets and reference ${{ secrets.MY_KEY }}.',
      },
      {
        type: 'tip',
        title: 'Always include actions/checkout@v4 as your first step',
        description:
          'Fresh GitHub Actions runners start empty—actions/checkout@v4 clones your repo code so npm test or build scripts can run.',
      },
    ],
    relatedSlugs: ['github-pull-requests', 'common-git-workflows', 'readme-and-gitignore'],
  },
  {
    number: 22,
    slug: 'git-debugging-bisect-and-blame',
    title: 'Git Debugging: Bisect & Blame',
    category: 'advanced-basics',
    difficulty: 'Intermediate',
    summary:
      'Pinpoint when and who changed a line with git blame, search code history with git log -S, and binary-search bugs in seconds with git bisect.',
    estimatedMinutes: 7,
    sections: [
      {
        id: 'git-blame',
        title: 'Inspect Line-by-Line Authorship with git blame',
        body: 'git blame shows the exact commit hash, author, and timestamp for every line in a file so you understand the context behind why code was written.',
        codeBlock: {
          label: 'Inspect lines 10–35 of auth.js',
          code: 'git blame -L 10,35 src/auth.js',
        },
      },
      {
        id: 'git-bisect',
        title: 'Find the Exact Bug Commit with git bisect',
        body: 'When a bug appeared somewhere in the last 100 commits, git bisect uses binary search to check the middle commit, cutting search steps from 100 down to ~7!',
        codeBlock: {
          label: 'Binary search for a bug with git bisect',
          code: 'git bisect start\ngit bisect bad HEAD\ngit bisect good v1.0.0\n# Test the checked-out commit, then mark:\ngit bisect good   # or: git bisect bad\n# When Git finds the culprit commit, return to normal:\ngit bisect reset',
        },
      },
      {
        id: 'git-log-pickaxe',
        title: 'Search History for Deleted or Added Code (git log -S)',
        body: 'Use the pickaxe flag git log -S "functionName" to find the exact commits that added or removed a specific string or function.',
        codeBlock: {
          label: 'Find when calculateTax was added or removed',
          code: 'git log -S "calculateTax" --oneline',
        },
      },
    ],
    commands: [
      {
        command: 'git blame <file>',
        description: 'Show which commit and author last modified each line of a file.',
        example: 'git blame src/auth.js',
      },
      {
        command: 'git bisect start',
        description: 'Begin a binary search session to locate the commit that introduced a bug.',
        example: 'git bisect start',
      },
      {
        command: 'git bisect reset',
        description: 'End the bisect session and return HEAD to the original branch.',
        example: 'git bisect reset',
      },
      {
        command: 'git log -S "<text>"',
        description: 'Search commit history for commits that added or deleted a specific text string.',
        example: 'git log -S "calculateTax" --oneline',
      },
    ],
    callouts: [
      {
        type: 'mistake',
        title: 'Forgetting to run git bisect reset after finding the bug',
        description:
          'git bisect leaves your repo in a detached HEAD state while testing. Always run git bisect reset when finished.',
      },
      {
        type: 'tip',
        title: 'Automate bisect with git bisect run',
        description:
          'If you have a test script, run git bisect run npm test and Git will automatically find the exact breaking commit with zero manual clicks.',
      },
    ],
    relatedSlugs: ['basic-git-commands', 'undoing-changes-and-fixing-mistakes', 'common-git-errors-and-solutions'],
  },
  {
    number: 23,
    slug: 'git-hooks-and-conventional-commits',
    title: 'Git Hooks & Conventional Commits',
    category: 'practical-workflows',
    difficulty: 'Intermediate',
    summary:
      'Enforce clean code and consistent commit messages automatically using Git hooks (pre-commit, commit-msg) and Conventional Commits.',
    estimatedMinutes: 7,
    sections: [
      {
        id: 'conventional-commits',
        title: 'Conventional Commits Standard',
        body: 'Conventional Commits format messages as <type>(scope): <description> (such as feat:, fix:, docs:, refactor:), making changelogs and semantic versioning automatic.',
        codeBlock: {
          label: 'Clean Conventional Commit examples',
          code: 'git commit -m "feat(auth): add email OTP login"\ngit commit -m "fix(navbar): unstick header on mobile scroll"\ngit commit -m "docs(readme): add local setup steps"',
        },
      },
      {
        id: 'git-hooks',
        title: 'Automating Checks with Git Hooks (.git/hooks & Husky)',
        body: 'Git hooks are scripts inside .git/hooks/ that run automatically on Git events. pre-commit checks lint/tests before saving a commit; commit-msg validates the commit message format.',
        codeBlock: {
          label: 'Sample .git/hooks/pre-commit script',
          code: '#!/bin/sh\nnpm test\nif [ $? -ne 0 ]; then\n  echo "Tests failed! Commit aborted."\n  exit 1\nfi',
        },
      },
    ],
    commands: [
      {
        command: 'git commit -m "feat: add feature"',
        description: 'Record a new feature commit following Conventional Commits format.',
        example: 'git commit -m "feat(cert): add QR verification"',
      },
      {
        command: 'git commit --no-verify -m "..."',
        description: 'Temporarily bypass pre-commit / commit-msg hooks in an emergency.',
        example: 'git commit --no-verify -m "wip: emergency hotfix"',
      },
    ],
    callouts: [
      {
        type: 'mistake',
        title: 'Expecting .git/hooks/ files to be pushed to GitHub automatically',
        description:
          'Everything inside .git/ is local only. For team-wide hooks, use a tracked folder like .husky/ so teammates get the same checks after npm install.',
      },
      {
        type: 'tip',
        title: 'Keep pre-commit hooks fast',
        description:
          'Run fast linters and staged checks in pre-commit, and leave slow full E2E suites for GitHub Actions CI.',
      },
    ],
    relatedSlugs: ['basic-git-commands', 'github-actions-and-cicd', 'git-tags-and-releases'],
  },
  {
    number: 24,
    slug: 'git-worktrees-and-submodules',
    title: 'Git Worktrees & Submodules',
    category: 'practical-workflows',
    difficulty: 'Advanced',
    summary:
      'Work on multiple branches simultaneously in separate folders using git worktree, and embed external repositories cleanly with git submodule.',
    estimatedMinutes: 8,
    sections: [
      {
        id: 'git-worktree',
        title: 'Multiple Branches at Once with git worktree',
        body: 'Instead of stashing half-finished work when an urgent bug hits main, git worktree add creates a second working folder linked to the same .git repository.',
        codeBlock: {
          label: 'Open a hotfix folder while keeping your feature intact',
          code: 'git worktree add ../hotfix-folder main\ncd ../hotfix-folder\n# Fix bug, commit, push — your original folder is untouched!\ngit worktree list\ngit worktree remove ../hotfix-folder',
        },
      },
      {
        id: 'git-submodule',
        title: 'Embedding Another Repo with git submodule',
        body: 'A submodule lets you include another Git repository inside a subfolder of your project, pinned to a specific commit.',
        codeBlock: {
          label: 'Add & clone a repository with submodules',
          code: 'git submodule add https://github.com/org/shared-ui.git packages/ui\n# When someone else clones your repo:\ngit clone --recurse-submodules https://github.com/org/app.git\ngit submodule update --init --recursive',
        },
      },
    ],
    commands: [
      {
        command: 'git worktree add <path> <branch>',
        description: 'Check out another branch into a separate folder linked to the same repo.',
        example: 'git worktree add ../hotfix main',
      },
      {
        command: 'git worktree list',
        description: 'List all active working trees attached to the repository.',
        example: 'git worktree list',
      },
      {
        command: 'git worktree remove <path>',
        description: 'Cleanly remove a linked worktree folder when finished.',
        example: 'git worktree remove ../hotfix',
      },
      {
        command: 'git submodule update --init --recursive',
        description: 'Initialize and fetch all nested submodules after cloning a repository.',
        example: 'git submodule update --init --recursive',
      },
    ],
    callouts: [
      {
        type: 'mistake',
        title: 'Cloning a repo that uses submodules without --recurse-submodules',
        description:
          'Without --recurse-submodules (or git submodule update --init --recursive), submodule folders will appear empty on your disk.',
      },
      {
        type: 'tip',
        title: 'Worktrees beat stashing for parallel reviews',
        description:
          'Use git worktree add when reviewing a teammate’s PR or running a long test suite in one folder while coding in another.',
      },
    ],
    relatedSlugs: ['git-stash', 'git-branches', 'working-with-remote-repositories'],
  },
];
