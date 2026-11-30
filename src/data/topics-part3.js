export const TOPICS_PART_3 = [
  {
    number: 14,
    slug: 'git-stash',
    title: 'Git Stash',
    category: 'advanced-basics',
    difficulty: 'Intermediate',
    summary:
      'Temporarily shelve unfinished work on a clean slate so you can switch branches, then reapply it whenever you are ready.',
    estimatedMinutes: 4,
    diagram: {
      type: 'stash-flow',
      title: 'How Git Stash Works',
      caption: 'Save dirty working changes to a temporary shelf, switch branches cleanly, then pop them back.',
    },
    sections: [
      {
        id: 'why-stash',
        title: 'What is Git Stash & Why Use It?',
        body: 'Imagine you are halfway through a feature and suddenly need to switch to main to fix an urgent bug—but your work is not ready to commit. git stash saves your modified tracked files onto a temporary stack and resets your working directory to a clean state.',
      },
      {
        id: 'stash-operations',
        title: 'Saving, Viewing, Applying & Removing Stashes',
        body: 'You can keep multiple stashes in a stack, inspect them, apply one while keeping it in the stash list, or pop it to apply and remove it at the same time.',
        steps: [
          'Save your current uncommitted changes: git stash',
          'Check saved stashes anytime: git stash list',
          'Switch branches, fix what you need, and switch back.',
          'Reapply and delete the top stash with git stash pop (or use git stash apply to keep a copy).',
          'Delete an unused stash with git stash drop.',
        ],
      },
    ],
    commands: [
      {
        command: 'git stash',
        description: 'Temporarily save modified tracked files and clean the working directory.',
        example: 'git stash',
      },
      {
        command: 'git stash push -m "WIP navbar"',
        description: 'Save a named stash (or stash specific files) so you remember what is inside.',
        example: 'git stash push -m "WIP navbar" src/Navbar.jsx',
      },
      {
        command: 'git stash list',
        description: 'List all saved stashes with their index numbers.',
        example: 'git stash list',
      },
      {
        command: 'git stash apply',
        description: 'Reapply the latest stash without removing it from the stash list.',
        example: 'git stash apply',
      },
      {
        command: 'git stash pop',
        description: 'Reapply the latest stash and remove it from the stash list.',
        example: 'git stash pop',
      },
      {
        command: 'git stash drop',
        description: 'Delete the latest stash from the stash list without applying it.',
        example: 'git stash drop',
      },
      {
        command: 'git stash clear',
        description: 'Permanently remove all saved stashes from the stash list.',
        example: 'git stash clear',
        destructive: true,
      },
    ],
    callouts: [
      {
        type: 'mistake',
        title: 'Forgetting that untracked files are not stashed by default',
        description:
          'Brand-new files you have never staged with git add are ignored by plain git stash. Use git stash -u to include untracked files too.',
      },
      {
        type: 'tip',
        title: 'Label your stashes',
        description:
          'Use git stash push -m "WIP navbar styles" so you know what each stash contains later.',
      },
    ],
    relatedSlugs: ['git-branches', 'undoing-changes-and-fixing-mistakes'],
  },
  {
    number: 15,
    slug: 'git-tags-and-releases',
    title: 'Git Tags & Releases',
    category: 'advanced-basics',
    difficulty: 'Intermediate',
    summary:
      'Mark important milestones like v1.0.0 with Lightweight or Annotated Git tags, follow Semantic Versioning, and publish GitHub Releases.',
    estimatedMinutes: 5,
    sections: [
      {
        id: 'what-are-tags',
        title: 'Lightweight vs. Annotated Tags & Semantic Versioning',
        body: 'A Git tag is a permanent label attached to a specific commit—most commonly used for version numbers following Semantic Versioning (MAJOR.MINOR.PATCH, e.g., v1.2.0). Lightweight tags (git tag v1.0.0) are simple pointers, while Annotated tags (git tag -a v1.0.0 -m "Release v1.0.0") store author, date, and release message and are recommended for public releases.',
      },
      {
        id: 'tags-and-releases',
        title: 'Pushing Tags & Creating GitHub Releases',
        body: 'Tags created locally stay on your machine until you explicitly push them to GitHub. Once pushed, you can turn any tag into a GitHub Release with release notes, changelogs, and downloadable ZIP/binary assets.',
        steps: [
          'Create a version tag on your current commit: git tag v1.0.0',
          'List all tags in the repository: git tag',
          'Push a single tag to GitHub: git push origin v1.0.0 (or git push origin --tags for all)',
          'On GitHub, open Releases -> Draft a new release -> pick your tag and publish notes.',
        ],
      },
    ],
    commands: [
      {
        command: 'git tag',
        description: 'List all tags in the repository.',
        example: 'git tag',
      },
      {
        command: 'git tag v1.0.0',
        description: 'Create a lightweight tag pointing to the current commit.',
        example: 'git tag v1.0.0',
      },
      {
        command: 'git tag -a v1.0.0 -m "Release v1.0.0"',
        description: 'Create an annotated tag with author, date, and release message.',
        example: 'git tag -a v1.0.0 -m "First production release"',
      },
      {
        command: 'git tag -d v1.0.0',
        description: 'Delete a local tag.',
        example: 'git tag -d v1.0.0',
      },
      {
        command: 'git push origin v1.0.0',
        description: 'Push a specific tag to GitHub.',
        example: 'git push origin v1.0.0',
      },
      {
        command: 'git push origin --tags',
        description: 'Push all local tags to GitHub at once.',
        example: 'git push origin --tags',
      },
    ],
    callouts: [
      {
        type: 'mistake',
        title: 'Expecting git push to upload tags automatically',
        description:
          'git push only pushes branch commits. You must run git push origin <tag-name> or git push origin --tags to send tags to GitHub.',
      },
      {
        type: 'tip',
        title: 'Follow Semantic Versioning',
        description:
          'Use MAJOR.MINOR.PATCH (e.g., v1.2.0): bump MAJOR for breaking changes, MINOR for new features, and PATCH for bug fixes.',
      },
    ],
    relatedSlugs: ['working-with-github-repositories', 'working-with-remote-repositories'],
  },
  {
    number: 16,
    slug: 'github-authentication',
    title: 'GitHub Authentication',
    category: 'advanced-basics',
    difficulty: 'Intermediate',
    summary:
      'Authenticate securely with GitHub using HTTPS Personal Access Tokens (PAT) or SSH keys.',
    estimatedMinutes: 6,
    sections: [
      {
        id: 'https-vs-ssh',
        title: 'HTTPS (PAT) vs. SSH Keys',
        body: 'GitHub no longer accepts your account password for Git operations in the terminal. Instead, you authenticate using either HTTPS with a Personal Access Token (PAT) or SSH with a cryptographic key pair.',
        table: {
          headers: ['Method', 'How It Works', 'Pros'],
          rows: [
            ['HTTPS + PAT', 'Uses a generated token from GitHub Settings (stored by Git Credential Manager)', 'Easy setup, works through strict corporate firewalls'],
            ['SSH Keys', 'Public key uploaded to GitHub; private key stays on your computer', 'Zero password prompts once configured; fast and secure'],
          ],
        },
      },
      {
        id: 'ssh-setup',
        title: 'Generating & Testing an SSH Key',
        body: 'Follow these four steps once per computer to connect to GitHub over SSH.',
        steps: [
          'Generate an Ed25519 SSH key: ssh-keygen -t ed25519 -C "your@email.com"',
          'Press Enter to accept the default file location (~/.ssh/id_ed25519).',
          'Copy your public key (~/.ssh/id_ed25519.pub) and paste it into GitHub -> Settings -> SSH and GPG keys -> New SSH key.',
          'Test your connection: ssh -T git@github.com',
        ],
      },
    ],
    commands: [
      {
        command: 'ssh-keygen -t ed25519 -C "your@email.com"',
        description: 'Generate a modern Ed25519 SSH key pair.',
        example: 'ssh-keygen -t ed25519 -C "sara@example.com"',
      },
      {
        command: 'ssh -T git@github.com',
        description: 'Verify that GitHub recognizes your SSH key.',
        example: 'ssh -T git@github.com',
        exampleOutput: 'Hi username! You have successfully authenticated, but GitHub does not provide shell access.',
      },
    ],
    callouts: [
      {
        type: 'mistake',
        title: 'Sharing or committing your private SSH key or PAT',
        description:
          'Only upload the .pub (public) file to GitHub. Never share id_ed25519 (private) or paste Personal Access Tokens into code.',
      },
      {
        type: 'tip',
        title: 'Cloning with the matching URL',
        description:
          'If you set up SSH, make sure your remote URL starts with git@github.com:..., not https://github.com/..., otherwise Git will still ask for HTTPS credentials.',
      },
    ],
    relatedSlugs: ['working-with-remote-repositories', 'common-git-errors-and-solutions'],
  },
  {
    number: 17,
    slug: 'common-git-errors-and-solutions',
    title: 'Common Git Errors & Solutions',
    category: 'advanced-basics',
    difficulty: 'Beginner',
    summary:
      'Quickly diagnose and fix the 10 most common Git & GitHub errors beginners run into.',
    estimatedMinutes: 6,
    sections: [
      {
        id: 'error-reference-table',
        title: 'Top 10 Git Errors & How to Fix Them',
        body: 'Every developer hits these messages at some point. Find the exact message below and run the matching fix.',
        table: {
          headers: ['Error / Message', 'Why It Happens', 'Quick Fix'],
          rows: [
            ['Repository not found', 'Wrong URL, typo, or private repo without access', 'Check git remote -v and verify your GitHub access'],
            ['Permission denied (publickey)', 'SSH key missing or not added to GitHub/ssh-agent', 'Run ssh -T git@github.com and re-add your .pub key'],
            ['Authentication failed', 'Used GitHub password instead of a Personal Access Token', 'Generate a PAT in GitHub Settings or switch to SSH'],
            ['nothing to commit, working tree clean', 'No new edits or files are already committed', 'Run git status; edit a file before adding/committing'],
            ['failed to push some refs / non-fast-forward', 'GitHub has newer commits you do not have locally', 'Run git pull origin main first, then git push'],
            ['Merge conflict in <file>', 'Two branches edited the same lines', 'Edit file, remove <<<<<<< markers, git add ., git commit'],
            ['You are in "detached HEAD" state', 'Checked out a specific commit hash instead of a branch', 'Run git switch main (or git switch -c new-branch to save work)'],
            ['refusing to merge unrelated histories', 'Local repo and GitHub repo started with separate initial commits', 'Run git pull origin main --allow-unrelated-histories'],
            ['error: remote origin already exists', 'Tried git remote add origin when origin is already set', 'Use git remote set-url origin <url> instead'],
          ],
        },
      },
    ],
    commands: [
      {
        command: 'git pull origin main --allow-unrelated-histories',
        description: 'Merge two separate initial histories when connecting a local repo to a non-empty GitHub repo.',
        example: 'git pull origin main --allow-unrelated-histories',
      },
      {
        command: 'git switch main',
        description: 'Exit a detached HEAD state by returning to your main branch.',
        example: 'git switch main',
      },
    ],
    callouts: [
      {
        type: 'mistake',
        title: 'Using git push --force to fix a rejected push',
        description:
          'Force pushing overwrites remote history and can erase teammates’ commits. Always pull and merge first instead of force-pushing.',
      },
      {
        type: 'tip',
        title: 'Read the hint in Git’s own error output',
        description:
          'Git almost always prints a "hint:" paragraph right below an error explaining the exact command to run next.',
      },
    ],
    relatedSlugs: ['git-merge-and-conflict-basics', 'github-authentication', 'undoing-changes-and-fixing-mistakes'],
  },
  {
    number: 18,
    slug: 'common-git-workflows',
    title: 'Common Git Workflows',
    category: 'practical-workflows',
    difficulty: 'Beginner',
    summary:
      'Step-by-step recipes for starting projects, uploading existing code, branching, collaborating, and syncing with GitHub.',
    estimatedMinutes: 6,
    sections: [
      {
        id: 'workflow-new-and-existing',
        title: '1. Starting a New Project or Uploading an Existing One',
        body: 'Use this sequence when turning a local folder into a GitHub-backed repository.',
        codeBlock: {
          label: 'Initialize & push existing project',
          code: 'cd my-project\ngit init\ngit add .\ngit commit -m "Initial commit"\ngit branch -M main\ngit remote add origin https://github.com/user/my-project.git\ngit push -u origin main',
        },
      },
      {
        id: 'workflow-daily-changes',
        title: '2. Cloning, Making Changes & Pushing Updates',
        body: 'Your standard solo or daily loop on an existing repository.',
        codeBlock: {
          label: 'Clone -> Edit -> Commit -> Push',
          code: 'git clone https://github.com/user/project.git\ncd project\n# ... edit files ...\ngit status\ngit add .\ngit commit -m "Update landing page copy"\ngit push origin main',
        },
      },
      {
        id: 'workflow-collaboration',
        title: '3. Working with Branches & Collaborating on Teams',
        body: 'The professional team workflow: always sync main first, build on a feature branch, push, open a Pull Request, and clean up.',
        codeBlock: {
          label: 'Feature Branch + PR Workflow',
          code: 'git switch main\ngit pull origin main\ngit switch -c feature/search-bar\n# ... build feature & commit ...\ngit add .\ngit commit -m "Add instant search bar"\ngit push -u origin feature/search-bar\n# Open Pull Request on GitHub -> Review -> Merge\ngit switch main\ngit pull origin main\ngit branch -d feature/search-bar',
        },
      },
    ],
    commands: [
      {
        command: 'git switch -c feature/my-feature',
        description: 'Start a clean feature branch from up-to-date main.',
        example: 'git switch -c feature/search-bar',
      },
      {
        command: 'git push -u origin feature/my-feature',
        description: 'Push a new feature branch to GitHub for a Pull Request.',
        example: 'git push -u origin feature/search-bar',
      },
    ],
    callouts: [
      {
        type: 'mistake',
        title: 'Creating a new branch from an outdated main',
        description:
          'Always run git switch main && git pull origin main before creating a new feature branch so you start from the latest code.',
      },
      {
        type: 'tip',
        title: 'Keep your local repo synced',
        description:
          'Make a habit of running git pull origin main at the start of every coding session.',
      },
    ],
    relatedSlugs: ['basic-git-commands', 'git-branches', 'github-pull-requests'],
  },
];

