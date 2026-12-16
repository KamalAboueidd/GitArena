export const TOPICS_PART_1 = [
  {
    number: 1,
    slug: 'introduction-to-git-and-github',
    title: 'Introduction to Git & GitHub',
    category: 'getting-started',
    difficulty: 'Beginner',
    summary:
      'Learn what version control is, how Git tracks your code locally, and how GitHub hosts and connects teams.',
    estimatedMinutes: 4,
    diagram: {
      type: 'local-vs-remote',
      title: 'Local Machine (Git) vs. Cloud (GitHub)',
      caption: 'Git runs locally on your computer; GitHub hosts your remote repository in the cloud.',
    },
    sections: [
      {
        id: 'what-is-version-control',
        title: 'What is Version Control & Why Use Git?',
        body: 'Version control is a system that records changes to your files over time so you can recall specific versions later. Instead of saving folders named final_v1, final_v2, and final_REAL, Git keeps a complete, searchable history of every change, who made it, and why.',
        steps: [
          'Track every change across files and folders without duplicating your project.',
          'Revert mistakes safely when something breaks in production or during experiments.',
          'Work in parallel with teammates on different features without overwriting each other.',
        ],
      },
      {
        id: 'git-vs-github',
        title: 'Git vs. GitHub',
        body: 'Git and GitHub work together, but they are not the same thing. Git is the command-line tool installed on your computer. GitHub is an online platform that stores Git repositories and adds collaboration tools.',
        table: {
          headers: ['Feature', 'Git', 'GitHub'],
          rows: [
            ['What it is', 'Distributed version control tool', 'Cloud hosting & collaboration platform'],
            ['Where it runs', 'Locally on your computer', 'In the cloud (github.com)'],
            ['Works offline?', 'Yes, 100% offline', 'No, requires internet to sync'],
            ['Key features', 'Commits, branches, diffs, history', 'Pull requests, issues, code review, CI'],
          ],
        },
      },
      {
        id: 'repositories-and-workflow',
        title: 'Repositories & Basic Git Workflow',
        body: 'A Repository (Repo) is a project folder tracked by Git. You usually have a Local Repository on your laptop and a Remote Repository on GitHub. Your daily workflow moves changes through three stages: Working Directory -> Staging Area -> Repository (Commit).',
        steps: [
          'Modify files in your Working Directory.',
          'Stage the changes you want to save using git add.',
          'Commit the staged snapshot permanently to history using git commit.',
          'Push commits to your Remote Repository on GitHub using git push.',
        ],
      },
    ],
    commands: [
      {
        command: 'git --version',
        description: 'Verify that Git is installed on your system.',
        example: 'git --version',
        exampleOutput: 'git version 2.47.0',
      },
    ],
    callouts: [
      {
        type: 'mistake',
        title: 'Confusing Git with GitHub',
        description:
          'You do not need a GitHub account to use Git locally. Git works completely offline on your machine; GitHub is only needed when you want cloud backup or team collaboration.',
      },
      {
        type: 'tip',
        title: 'Think in Snapshots',
        description:
          'Each Git commit is like a save point in a video game. Commit small, logical changes often so it is always easy to step back.',
      },
    ],
    relatedSlugs: ['git-installation-and-setup', 'creating-and-initializing-repositories', 'basic-git-commands'],
  },
  {
    number: 2,
    slug: 'git-installation-and-setup',
    title: 'Git Installation & Setup',
    category: 'getting-started',
    difficulty: 'Beginner',
    summary:
      'Install Git on Windows, macOS, or Linux and configure your username, email, and default branch name.',
    estimatedMinutes: 5,
    sections: [
      {
        id: 'installing-git',
        title: 'Installing Git on Your OS',
        body: 'Before running Git commands, install Git for your operating system and verify the installation in your terminal.',
        table: {
          headers: ['OS', 'Recommended Method', 'Command / Download'],
          rows: [
            ['Windows', 'Git for Windows / winget', 'winget install --id Git.Git -e --source winget'],
            ['macOS', 'Homebrew or Xcode CLI Tools', 'brew install git'],
            ['Linux (Ubuntu/Debian)', 'APT package manager', 'sudo apt update && sudo apt install git'],
          ],
        },
      },
      {
        id: 'configuring-identity',
        title: 'Configuring Username, Email & Default Branch',
        body: 'Git stamps every commit with your name and email address. Setting these globally once means every repository on your computer will use them automatically. You should also set the default branch name to main to match GitHub.',
        steps: [
          'Check your installed Git version with git --version.',
          'Set your global display name with git config --global user.name.',
          'Set your global email (use the same email as your GitHub account) with git config --global user.email.',
          'Set the default initial branch to main with git config --global init.defaultBranch main.',
          'Inspect all saved settings with git config --list.',
        ],
      },
    ],
    commands: [
      {
        command: 'git --version',
        description: 'Check the installed Git version.',
        example: 'git --version',
      },
      {
        command: 'git config --global user.name "Your Name"',
        description: 'Set your author name for all local repositories.',
        example: 'git config --global user.name "Sara Ahmed"',
      },
      {
        command: 'git config --global user.email "your@email.com"',
        description: 'Set your author email for all local repositories.',
        example: 'git config --global user.email "sara@example.com"',
      },
      {
        command: 'git config --global init.defaultBranch main',
        description: 'Use "main" as the default branch name for new repositories.',
        example: 'git config --global init.defaultBranch main',
      },
      {
        command: 'git config --list',
        description: 'Print all active Git configuration values.',
        example: 'git config --list',
      },
    ],
    callouts: [
      {
        type: 'mistake',
        title: 'Using a mismatched email',
        description:
          'If your local Git email does not match your GitHub account email, your commits will not link to your GitHub profile or show up in your contribution graph.',
      },
      {
        type: 'tip',
        title: 'Per-project overrides',
        description:
          'Need a different email for work vs. personal projects? Run git config user.email "work@company.com" without --global inside that specific project folder.',
      },
    ],
    relatedSlugs: ['introduction-to-git-and-github', 'creating-and-initializing-repositories'],
  },
  {
    number: 3,
    slug: 'creating-and-initializing-repositories',
    title: 'Creating & Initializing Repositories',
    category: 'getting-started',
    difficulty: 'Beginner',
    summary:
      'Turn any folder into a Git repository with git init, understand the hidden .git folder, and connect to GitHub.',
    estimatedMinutes: 5,
    sections: [
      {
        id: 'git-init',
        title: 'What is git init & Creating a Repository',
        body: 'Running git init inside a folder initializes a brand-new Git repository. It works whether you are starting an empty project or adding version control to an existing codebase.',
        steps: [
          'Open your terminal and navigate into your project folder (cd my-project).',
          'Run git init to create the hidden .git directory.',
          'Run git status to confirm Git is now tracking the folder.',
        ],
      },
      {
        id: 'dot-git-folder',
        title: 'Understanding the .git Folder',
        body: 'The .git folder is the brain of your repository. It stores all commit history, branches, tags, and configuration. Never delete or manually edit files inside .git unless you know exactly what you are doing—deleting .git erases your entire local Git history.',
      },
      {
        id: 'connecting-to-github',
        title: 'Connecting a Local Project to GitHub',
        body: 'To back up a local repository on GitHub, create an empty repository on github.com (without a README or .gitignore if you already have commits locally), copy its URL, and link it as the "origin" remote.',
        codeBlock: {
          label: 'Link local repo to GitHub',
          code: 'git init\ngit add .\ngit commit -m "Initial commit"\ngit remote add origin https://github.com/username/my-project.git\ngit remote -v\ngit push -u origin main',
        },
      },
    ],
    commands: [
      {
        command: 'git init',
        description: 'Initialize a new Git repository in the current directory.',
        example: 'git init',
        exampleOutput: 'Initialized empty Git repository in D:/projects/my-app/.git/',
      },
      {
        command: 'git status',
        description: 'Inspect the current branch, staged files, and untracked files.',
        example: 'git status',
      },
      {
        command: 'git remote add origin <repository-url>',
        description: 'Connect your local repository to a remote GitHub URL named "origin".',
        example: 'git remote add origin https://github.com/kamal/gitcamp.git',
      },
      {
        command: 'git remote -v',
        description: 'Verify the remote URLs linked to your repository.',
        example: 'git remote -v',
      },
    ],
    callouts: [
      {
        type: 'mistake',
        title: 'Running git init inside your Home or Desktop folder',
        description:
          'Always cd into your specific project folder before running git init. Initializing Git on your Desktop or user home folder will try to track thousands of unrelated system files.',
      },
      {
        type: 'tip',
        title: 'Start empty on GitHub',
        description:
          'When pushing an existing local project, create an empty GitHub repo without checking "Add a README" to avoid unrelated-history conflicts on your first push.',
      },
    ],
    relatedSlugs: ['basic-git-commands', 'working-with-github-repositories', 'working-with-remote-repositories'],
  },
  {
    number: 4,
    slug: 'basic-git-commands',
    title: 'Basic Git Commands',
    category: 'git-commands',
    difficulty: 'Beginner',
    summary:
      'Master the core daily loop: checking status, staging files, committing snapshots, viewing history, and inspecting diffs.',
    estimatedMinutes: 6,
    diagram: {
      type: 'git-workflow',
      title: 'The Three Git Areas',
      caption: 'Changes move from Working Directory -> Staging Area (git add) -> Repository (git commit).',
    },
    sections: [
      {
        id: 'staging-and-committing',
        title: 'Status, Add & Commit',
        body: 'Git separates editing files from saving history. First you check what changed (git status), then you choose which changes belong in the next snapshot (git add), and finally you record that snapshot with a clear message (git commit).',
        steps: [
          'Check modified and untracked files with git status.',
          'Stage a specific file with git add filename or everything with git add .',
          'Save the staged snapshot with git commit -m "Clear message".',
        ],
      },
      {
        id: 'inspecting-history-and-diffs',
        title: 'Log, Diff & Show',
        body: 'Before committing—or when reviewing past work—you can inspect exact line-by-line changes with git diff, browse commit history with git log, or view a single commit with git show.',
      },
      {
        id: 'quick-undo-basics',
        title: 'Restore & Reset (Basic Usage)',
        body: 'Changed a file by mistake? Use git restore filename to discard unstaged edits. Staged a file you did not mean to include? Use git reset HEAD filename (or git restore --staged filename) to unstage it without losing your edits.',
      },
    ],
    commands: [
      {
        command: 'git status',
        description: 'Show working tree status: modified, staged, and untracked files.',
        example: 'git status',
      },
      {
        command: 'git add .',
        description: 'Stage all modified and new files in the current directory.',
        example: 'git add .',
      },
      {
        command: 'git add filename',
        description: 'Stage a single specific file for the next commit.',
        example: 'git add index.html',
      },
      {
        command: 'git commit -m "Initial commit"',
        description: 'Record staged changes in history with an inline message.',
        example: 'git commit -m "Add responsive navbar"',
      },
      {
        command: 'git commit -am "Quick fix"',
        description: 'Stage all tracked modified files and commit them in one step (ignores untracked new files).',
        example: 'git commit -am "Fix typo in login form"',
      },
      {
        command: 'git log',
        description: 'Display full commit history with author, date, and message.',
        example: 'git log',
      },
      {
        command: 'git log --oneline',
        description: 'Display a compact, one-line-per-commit history.',
        example: 'git log --oneline',
      },
      {
        command: 'git diff',
        description: 'Show unstaged line-by-line changes in your working directory.',
        example: 'git diff',
      },
      {
        command: 'git diff --staged',
        description: 'Show line-by-line changes currently in the Staging Area before committing.',
        example: 'git diff --staged',
      },
      {
        command: 'git show',
        description: 'Show metadata and diff for the most recent commit (or a commit ID).',
        example: 'git show',
      },
      {
        command: 'git restore filename',
        description: 'Discard unstaged changes in a file and restore the last committed version.',
        example: 'git restore src/App.tsx',
      },
      {
        command: 'git reset HEAD filename',
        description: 'Unstage a file while keeping your edits in the working directory.',
        example: 'git reset HEAD src/App.tsx',
      },
      {
        command: 'git rm filename',
        description: 'Remove a tracked file from both your working directory and Git staging.',
        example: 'git rm old-styles.css',
      },
      {
        command: 'git mv old-name new-name',
        description: 'Rename or move a tracked file while preserving its Git history.',
        example: 'git mv src/Header.tsx src/components/Header.tsx',
      },
    ],
    callouts: [
      {
        type: 'mistake',
        title: 'Vague commit messages like "fix" or "update"',
        description:
          'Write short, descriptive messages in the imperative mood (e.g., "Fix mobile menu overflow") so your future self and teammates understand why the change was made.',
      },
      {
        type: 'tip',
        title: 'Check git status often',
        description:
          'Running git status before and after every add or commit prevents accidentally committing temporary or unwanted files.',
      },
    ],
    relatedSlugs: ['git-branches', 'undoing-changes-and-fixing-mistakes', 'common-git-workflows'],
  },
  {
    number: 8,
    slug: 'working-with-github-repositories',
    title: 'Working with GitHub Repositories',
    category: 'github-features',
    difficulty: 'Beginner',
    summary:
      'Create repositories on GitHub, clone projects via HTTPS or SSH, and sync your work with push, pull, and fetch.',
    estimatedMinutes: 5,
    diagram: {
      type: 'clone-push-pull',
      title: 'Clone, Push, Pull & Fetch',
      caption: 'Clone downloads a repo once; push uploads commits; fetch checks updates; pull downloads and merges them.',
    },
    sections: [
      {
        id: 'creating-and-cloning',
        title: 'Creating & Cloning a GitHub Repository',
        body: 'A GitHub repository stores your project in the cloud. To download an existing repository to your computer, copy its URL from the green "<> Code" button on GitHub and run git clone.',
        table: {
          headers: ['Protocol', 'URL Format', 'Best For'],
          rows: [
            ['HTTPS', 'https://github.com/user/repo.git', 'Quick start; works everywhere (uses PAT or Git Credential Manager)'],
            ['SSH', 'git@github.com:user/repo.git', 'Daily development without re-entering passwords after key setup'],
          ],
        },
      },
      {
        id: 'syncing-changes',
        title: 'Pushing, Pulling & Fetching',
        body: 'Once cloned, your local repo already knows about "origin" (the GitHub URL). Use git push to upload your local commits, git fetch to check for remote updates without changing your files, and git pull to download and merge remote updates into your current branch.',
        steps: [
          'Clone the repo: git clone <repository-url>',
          'Move into the cloned folder: cd repo-name',
          'Pull latest changes before starting work: git pull origin main',
          'After committing locally, upload with: git push origin main',
        ],
      },
    ],
    commands: [
      {
        command: 'git clone <repository-url>',
        description: 'Download a remote repository and its full history to a new local folder.',
        example: 'git clone https://github.com/octocat/Spoon-Knife.git',
      },
      {
        command: 'git push origin main',
        description: 'Upload local commits from your main branch to GitHub.',
        example: 'git push origin main',
      },
      {
        command: 'git pull origin main',
        description: 'Fetch and merge the latest changes from GitHub into your local main branch.',
        example: 'git pull origin main',
      },
      {
        command: 'git fetch',
        description: 'Download remote updates without modifying your working files.',
        example: 'git fetch',
      },
    ],
    callouts: [
      {
        type: 'mistake',
        title: 'Forgetting to cd into the cloned folder',
        description:
          'git clone creates a new subfolder named after the repo. Always run cd <repo-name> before running other Git commands.',
      },
      {
        type: 'tip',
        title: 'Pull before you push',
        description:
          'If teammates pushed new commits to GitHub, run git pull origin main first so your local history is up to date before pushing.',
      },
    ],
    relatedSlugs: ['working-with-remote-repositories', 'github-authentication', 'github-pull-requests'],
  },
  {
    number: 5,
    slug: 'git-branches',
    title: 'Git Branches',
    category: 'git-commands',
    difficulty: 'Beginner',
    summary:
      'Isolate new features and bug fixes on separate branches without disturbing your stable main branch.',
    estimatedMinutes: 5,
    diagram: {
      type: 'branching-merging',
      title: 'Branching & Merging',
      caption: 'Develop features safely on a separate branch, then merge back into main when ready.',
    },
    sections: [
      {
        id: 'why-branches',
        title: 'What is a Branch & Why Use Them?',
        body: 'A branch is an independent line of development. Your repository starts with a default branch (usually main) that should stay clean and deployable. Whenever you build a feature or fix a bug, create a new branch so half-finished code never breaks main.',
      },
      {
        id: 'branch-lifecycle',
        title: 'Creating, Switching, Renaming & Deleting Branches',
        body: 'Modern Git provides git switch for moving between branches cleanly. You can create a branch, switch to it in one command, rename it if needed, merge it back into main, and delete it once merged.',
        steps: [
          'List all local branches with git branch.',
          'Create and switch to a new branch in one step: git switch -c feature-login.',
          'Make commits on feature-login as usual.',
          'Switch back to main: git switch main.',
          'Merge the feature branch: git merge feature-login.',
          'Delete the finished branch: git branch -d feature-login.',
        ],
      },
    ],
    commands: [
      {
        command: 'git branch',
        description: 'List all local branches and highlight the active one.',
        example: 'git branch',
      },
      {
        command: 'git branch feature-login',
        description: 'Create a new branch without switching to it.',
        example: 'git branch feature-login',
      },
      {
        command: 'git switch feature-login',
        description: 'Switch to an existing branch (modern recommended command).',
        example: 'git switch feature-login',
      },
      {
        command: 'git checkout feature-login',
        description: 'Classic command to switch branches (or git checkout -b to create & switch).',
        example: 'git checkout -b feature-navbar',
      },
      {
        command: 'git switch -c feature-login',
        description: 'Create a new branch and switch to it immediately.',
        example: 'git switch -c feature-login',
      },
      {
        command: 'git branch -m new-name',
        description: 'Rename the current branch.',
        example: 'git branch -m feature-auth',
      },
      {
        command: 'git branch -d feature-login',
        description: 'Safely delete a branch that has already been merged.',
        example: 'git branch -d feature-login',
      },
      {
        command: 'git merge feature-login',
        description: 'Merge commits from feature-login into your current branch.',
        example: 'git merge feature-login',
      },
      {
        command: 'git cherry-pick <commit-id>',
        description: 'Apply one specific commit from another branch onto your current branch.',
        example: 'git cherry-pick a1b2c3d',
      },
    ],
    callouts: [
      {
        type: 'mistake',
        title: 'Deleting the branch you are currently on',
        description:
          'Git will block you from deleting the active branch. Always run git switch main before running git branch -d feature-login.',
      },
      {
        type: 'tip',
        title: 'Use descriptive branch names',
        description:
          'Prefixes like feature/login, fix/header-overlap, or docs/readme make it obvious what each branch does at a glance.',
      },
    ],
    relatedSlugs: ['git-merge-and-conflict-basics', 'github-pull-requests', 'common-git-workflows'],
  },
];

