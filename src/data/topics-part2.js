export const TOPICS_PART_2 = [
  {
    number: 6,
    slug: 'git-merge-and-conflict-basics',
    title: 'Git Merge & Conflict Basics',
    category: 'git-commands',
    difficulty: 'Intermediate',
    summary:
      'Combine branches with git merge, understand why merge conflicts happen, and resolve conflict markers step by step.',
    estimatedMinutes: 6,
    diagram: {
      type: 'commit-history',
      title: 'Merge & Conflict Resolution',
      caption: 'When two branches edit the same lines, Git pauses and asks you to choose the final code.',
    },
    sections: [
      {
        id: 'what-is-merge-conflict',
        title: 'Fast-Forward vs. Three-Way Merge & Merge Conflicts',
        body: 'Git merge combines another branch into your current branch. If main has no new commits since you branched off, Git performs a Fast-Forward Merge (just moving the pointer forward). If both branches have new commits, Git performs a Three-Way Merge creating a new merge commit. A merge conflict happens only when both branches modified the exact same lines in the same file.',
        table: {
          headers: ['Merge Type', 'When It Happens', 'Result'],
          rows: [
            ['Fast-Forward Merge', 'main had no new commits while you worked on feature', 'Clean linear history, no extra merge commit'],
            ['Three-Way Merge', 'Both main and feature have new commits', 'Git creates a new merge commit combining both'],
          ],
        },
      },
      {
        id: 'conflict-markers',
        title: 'Understanding Conflict Markers',
        body: 'When a conflict occurs, Git pauses the merge and inserts clear markers into the conflicted file so you can choose what to keep.',
        codeBlock: {
          label: 'Conflict markers inside a file',
          code: '<<<<<<< HEAD\nconst buttonText = "Save Changes";\n=======\nconst buttonText = "Submit Form";\n>>>>>>> feature-ui',
        },
      },
      {
        id: 'resolving-conflicts',
        title: 'How to Identify & Resolve Conflicts',
        body: 'Resolving a conflict is just editing a text file, removing the markers, and finishing the commit.',
        steps: [
          'Run git status to see which files are marked as "both modified".',
          'Open each conflicted file in your editor (VS Code highlights Current vs. Incoming changes).',
          'Keep the code you want and delete all <<<<<<<, =======, and >>>>>>> lines.',
          'Stage the resolved file with git add .',
          'Complete the merge with git commit -m "Resolve merge conflict".',
        ],
      },
    ],
    commands: [
      {
        command: 'git merge branch-name',
        description: 'Merge the specified branch into your current active branch.',
        example: 'git merge feature-ui',
      },
      {
        command: 'git status',
        description: 'List all files that have unresolved merge conflicts.',
        example: 'git status',
      },
      {
        command: 'git add .',
        description: 'Mark resolved files as ready to commit.',
        example: 'git add .',
      },
      {
        command: 'git commit -m "Resolve merge conflict"',
        description: 'Finalize the merge after resolving all conflicts.',
        example: 'git commit -m "Resolve merge conflict"',
      },
      {
        command: 'git rebase main',
        description: 'Replay your local feature branch commits cleanly on top of the latest main.',
        example: 'git rebase main',
      },
    ],
    callouts: [
      {
        type: 'mistake',
        title: 'Leaving conflict markers in your code',
        description:
          'Forgetting to delete <<<<<<< HEAD or >>>>>>> branch-name will cause syntax errors. Always search for <<<<<<< before committing.',
      },
      {
        type: 'tip',
        title: 'Need to bail out?',
        description:
          'If a merge gets messy and you want to cancel it completely, run git merge --abort to return to the exact state before the merge started.',
      },
    ],
    relatedSlugs: ['git-branches', 'github-pull-requests', 'common-git-errors-and-solutions'],
  },
  {
    number: 7,
    slug: 'working-with-remote-repositories',
    title: 'Working with Remote Repositories',
    category: 'git-commands',
    difficulty: 'Beginner',
    summary:
      'Manage remote connections like origin, inspect or update remote URLs, and sync changes with fetch, pull, and push.',
    estimatedMinutes: 5,
    sections: [
      {
        id: 'what-is-remote-origin',
        title: 'What is a Remote & What is Origin?',
        body: 'A remote is a bookmark to a repository hosted elsewhere (like GitHub). By convention, Git names your primary remote "origin". You can view, add, change, or remove remotes at any time without affecting your local commits.',
      },
      {
        id: 'managing-remotes',
        title: 'Viewing, Changing & Removing Remotes',
        body: 'Use git remote commands when connecting a new repo, switching from HTTPS to SSH, or removing an old remote URL.',
        steps: [
          'Inspect current remotes with git remote -v.',
          'Add a new remote: git remote add origin <url>.',
          'Update an existing remote URL (e.g. HTTPS to SSH): git remote set-url origin <url>.',
          'Remove a remote link if needed: git remote remove origin.',
        ],
      },
      {
        id: 'fetch-pull-push',
        title: 'Fetching, Pulling & Pushing Updates (git fetch vs git pull)',
        body: 'git fetch origin main safely downloads new commits from GitHub without touching your current files so you can inspect them with git log or git diff first. git pull origin main runs git fetch followed immediately by git merge to update your files right away. git push origin main uploads your local commits to GitHub.',
        table: {
          headers: ['وجه المقارنة', 'git fetch origin main', 'git pull origin main'],
          rows: [
            ['ماذا يفعل؟', 'ينزّل التحديثات من GitHub إلى مستودعك المحلي في الخلفية فقط', 'ينفّذ أمرين معاً: git fetch ثم git merge مباشرة'],
            ['تأثيره على ملفاتك', 'آمن تماماً؛ لا يغيّر أي سطر في ملفات مشروعك الحالية', 'يعدّل ملفاتك فوراً لدمج التغييرات الجديدة فيها'],
            ['احتمالية Merge Conflict', 'لا يحدث إطلاقاً؛ لأنك لم تبدأ الدمج بعد', 'وارد الحدوث فوراً إذا كان هناك تعارض بين كودك والكود الجديد'],
            ['متى تستخدمه؟', 'لما تحب تشوف تعديلات فريقك الأول بـ git log أو git diff قبل ما تدمجها', 'لما تكون متأكد إنك عايز تحدث نسختك بأحدث كود على السيرفر فوراً'],
          ],
        },
      },
    ],
    commands: [
      {
        command: 'git remote -v',
        description: 'List all configured remote names and their fetch/push URLs.',
        example: 'git remote -v',
      },
      {
        command: 'git remote add origin <url>',
        description: 'Add a new remote named origin.',
        example: 'git remote add origin https://github.com/user/repo.git',
      },
      {
        command: 'git remote set-url origin <url>',
        description: 'Change the URL of an existing remote (great for switching HTTPS to SSH).',
        example: 'git remote set-url origin git@github.com:user/repo.git',
      },
      {
        command: 'git remote remove origin',
        description: 'Disconnect the remote named origin from your local repo.',
        example: 'git remote remove origin',
      },
      {
        command: 'git fetch origin',
        description: 'Download remote branches and commits without merging.',
        example: 'git fetch origin',
      },
      {
        command: 'git pull origin main',
        description: 'Download and merge updates from origin/main.',
        example: 'git pull origin main',
      },
      {
        command: 'git push origin main',
        description: 'Push local main commits to origin.',
        example: 'git push origin main',
      },
    ],
    callouts: [
      {
        type: 'mistake',
        title: 'Running git remote add origin twice',
        description:
          'If you see "error: remote origin already exists", use git remote set-url origin <new-url> instead of add.',
      },
      {
        type: 'tip',
        title: 'Set upstream once with -u',
        description:
          'Run git push -u origin main the first time you push a branch. Afterwards, you can simply type git push and git pull.',
      },
    ],
    relatedSlugs: ['working-with-github-repositories', 'github-authentication', 'common-git-errors-and-solutions'],
  },
  {
    number: 9,
    slug: 'github-collaboration-and-forking',
    title: 'GitHub Collaboration & Forking',
    category: 'github-features',
    difficulty: 'Intermediate',
    summary:
      'Collaborate on teams, invite repository collaborators, fork open-source projects, and sync with upstream repositories.',
    estimatedMinutes: 6,
    diagram: {
      type: 'fork-upstream',
      title: 'Forking & Upstream Sync',
      caption: 'Fork creates your own GitHub copy; upstream points back to the original repo for updates.',
    },
    sections: [
      {
        id: 'fork-vs-clone',
        title: 'What is Forking? (Fork vs. Clone)',
        body: 'A Fork is your own personal copy of someone else’s repository on your GitHub account. Use Forking when you want to contribute to an Open Source project or experiment without write access to the original repo. Cloning downloads a repository from GitHub to your local computer.',
        table: {
          headers: ['Action', 'Where It Happens', 'When To Use'],
          rows: [
            ['Fork', 'GitHub Cloud -> Your GitHub Account', 'Contributing to Open Source or repos you do not own'],
            ['Clone', 'GitHub -> Your Local Machine', 'Downloading your repo (or your fork) to write code'],
          ],
        },
      },
      {
        id: 'upstream-and-collaborators',
        title: 'Upstream Repositories & Inviting Collaborators',
        body: 'When working on your own team repo, you can invite teammates under Settings -> Collaborators so they can push branches directly. When working on a Fork, add the original repo as an "upstream" remote so you can pull the latest updates before opening a Pull Request.',
        steps: [
          'Fork the original repository on GitHub, then git clone your fork locally.',
          'Add the original repository as upstream: git remote add upstream <original-url>.',
          'Fetch and merge upstream updates: git fetch upstream && git merge upstream/main.',
          'Push to your fork (origin) and open a Pull Request to the original repo.',
        ],
      },
    ],
    commands: [
      {
        command: 'git remote add upstream <original-url>',
        description: 'Link the original repository as "upstream" to sync your fork.',
        example: 'git remote add upstream https://github.com/withastro/astro.git',
      },
      {
        command: 'git fetch upstream',
        description: 'Download the latest commits from the original repository.',
        example: 'git fetch upstream',
      },
      {
        command: 'git merge upstream/main',
        description: 'Merge upstream main updates into your local main branch.',
        example: 'git merge upstream/main',
      },
    ],
    callouts: [
      {
        type: 'mistake',
        title: 'Working directly on main in a forked repo',
        description:
          'Always create a feature branch in your fork before making changes so you can keep main clean and synced with upstream.',
      },
      {
        type: 'tip',
        title: 'Sync Fork button on GitHub',
        description:
          'GitHub also provides a one-click "Sync fork" button right on your forked repository page to pull upstream commits.',
      },
    ],
    relatedSlugs: ['working-with-github-repositories', 'github-pull-requests', 'working-with-remote-repositories'],
  },
  {
    number: 10,
    slug: 'github-pull-requests',
    title: 'GitHub Pull Requests',
    category: 'github-features',
    difficulty: 'Beginner',
    summary:
      'Propose changes, review code line-by-line, approve updates, and merge safely into main using Pull Requests.',
    estimatedMinutes: 5,
    diagram: {
      type: 'pull-request-flow',
      title: 'Pull Request Workflow',
      caption: 'Branch -> Push -> Open PR -> Review & Approve -> Merge into main.',
    },
    sections: [
      {
        id: 'what-is-pr',
        title: 'What is a Pull Request (PR) & Why Use It?',
        body: 'A Pull Request is a GitHub collaboration feature where you propose merging your feature branch into another branch (usually main). Instead of merging blindly, teammates can inspect your diff, leave line-by-line comments, run automated checks, and approve the changes.',
      },
      {
        id: 'pr-lifecycle',
        title: 'Creating, Reviewing, Approving & Merging a PR',
        body: 'Every Pull Request follows a clean, repeatable lifecycle on GitHub.',
        steps: [
          'Push your feature branch to GitHub: git push -u origin feature-login.',
          'Open your repo on GitHub and click "Compare & pull request".',
          'Add a clear title, short description, and select the base branch (main).',
          'Teammates review the Files Changed tab, leave comments, or click "Approve".',
          'Click "Merge pull request" (or close it without merging if the change is no longer needed).',
        ],
      },
      {
        id: 'pr-vs-merge',
        title: 'Pull Request vs. Git Merge',
        body: 'git merge is a local Git command that combines branches on your machine. A Pull Request is a GitHub wrapper around merging that adds discussion, code review, approvals, and CI status checks before the merge happens.',
      },
    ],
    commands: [
      {
        command: 'git push -u origin feature-login',
        description: 'Push a new local branch to GitHub so you can open a Pull Request.',
        example: 'git push -u origin feature-login',
      },
    ],
    callouts: [
      {
        type: 'mistake',
        title: 'Opening massive PRs with 50+ changed files',
        description:
          'Small, focused Pull Requests are faster to review, easier to test, and far less likely to cause merge conflicts.',
      },
      {
        type: 'tip',
        title: 'Link PRs to Issues',
        description:
          'Write "Closes #12" in your PR description to automatically close Issue #12 when the PR is merged.',
      },
    ],
    relatedSlugs: ['git-branches', 'github-issues-and-discussions', 'common-git-workflows'],
  },
  {
    number: 11,
    slug: 'github-issues-and-discussions',
    title: 'GitHub Issues & Projects',
    category: 'github-features',
    difficulty: 'Beginner',
    summary:
      'Track bugs with Issues, organize tasks on Kanban boards with GitHub Projects, and host open Q&A in Discussions.',
    estimatedMinutes: 5,
    sections: [
      {
        id: 'github-issues',
        title: 'GitHub Issues & GitHub Projects',
        body: 'GitHub Issues are your project to-do list and bug tracker. Every issue gets a unique number (like #14) so you can reference it in commits and Pull Requests. GitHub Projects connects your Issues and PRs into a visual Kanban board (Todo, In Progress, Done) for simple team task management.',
        steps: [
          'Create an Issue with clear reproduction steps or feature requirements.',
          'Assign the Issue to the developer responsible for working on it.',
          'Add Labels (e.g., bug, enhancement, good first issue) to categorize work.',
          'Group related issues into a Milestone (e.g., v1.0 Launch) and add them to a GitHub Project board.',
          'Close the Issue once completed (manually or via "Closes #14" in a PR).',
        ],
      },
      {
        id: 'issues-vs-discussions',
        title: 'Issues vs. Discussions',
        body: 'GitHub Discussions is a forum-style space for questions, announcements, and brainstorming—things that do not have a clear "done" state yet.',
        table: {
          headers: ['Aspect', 'GitHub Issues', 'GitHub Discussions'],
          rows: [
            ['Purpose', 'Actionable tasks, bugs, and feature specs', 'Q&A, ideas, feedback, and announcements'],
            ['Outcome', 'Opened, worked on, and closed', 'Ongoing conversation or marked answer'],
            ['Organization', 'Assignees, Labels, Milestones', 'Categories, Polls, Upvotes'],
          ],
        },
      },
    ],
    commands: [],
    callouts: [
      {
        type: 'mistake',
        title: 'Using Issues for general support questions',
        description:
          'Keep Issues focused on actionable bugs and tasks. Use Discussions for "How do I...?" questions so your issue tracker stays clean.',
      },
      {
        type: 'tip',
        title: 'Use Issue Templates',
        description:
          'Adding a simple bug report template ensures contributors always include steps to reproduce and browser/OS details.',
      },
    ],
    relatedSlugs: ['github-pull-requests', 'readme-and-gitignore'],
  },
  {
    number: 12,
    slug: 'readme-and-gitignore',
    title: 'README & .gitignore',
    category: 'github-features',
    difficulty: 'Beginner',
    summary:
      'Document your project with a clean README.md and keep secrets, dependencies, and build files out of Git with .gitignore.',
    estimatedMinutes: 5,
    sections: [
      {
        id: 'readme-basics',
        title: 'What is README.md & Markdown Basics',
        body: 'README.md is the front page of your GitHub repository. GitHub automatically renders it below your file list. A good README explains what the project does, how to install it, and how to run it using Markdown syntax (# Headings, **bold**, `code`, and ```code blocks```).',
        codeBlock: {
          label: 'Starter README.md',
          code: '# My Project\n\nA short description of what this project does.\n\n## Getting Started\n\n```bash\nnpm install\nnpm run dev\n```',
        },
      },
      {
        id: 'gitignore-basics',
        title: 'What is .gitignore & Why Never Commit .env',
        body: 'A .gitignore file tells Git which files and folders to ignore completely. You should always ignore installed dependencies (node_modules/), build outputs (dist/), OS junk (.DS_Store), and secret environment files (.env). Never upload .env files—they contain API keys and database passwords that become public if pushed to a public repo.',
        codeBlock: {
          label: '.gitignore example',
          code: 'node_modules/\n.env\n.env.local\ndist/\n.DS_Store',
        },
      },
    ],
    commands: [
      {
        command: 'git rm --cached .env',
        description: 'Stop tracking an already-committed .env file without deleting it locally.',
        example: 'git rm --cached .env',
      },
    ],
    callouts: [
      {
        type: 'mistake',
        title: 'Adding .gitignore AFTER committing node_modules or .env',
        description:
          '.gitignore only ignores untracked files. If you already committed .env or node_modules, run git rm -r --cached <path> first, then commit.',
      },
      {
        type: 'tip',
        title: 'Provide a .env.example file',
        description:
          'Commit a .env.example file with empty placeholder keys (e.g. API_KEY=) so teammates know which environment variables are required.',
      },
    ],
    relatedSlugs: ['creating-and-initializing-repositories', 'working-with-github-repositories'],
  },
  {
    number: 13,
    slug: 'undoing-changes-and-fixing-mistakes',
    title: 'Undoing Changes & Fixing Mistakes',
    category: 'advanced-basics',
    difficulty: 'Intermediate',
    summary:
      'Safely discard unstaged edits, unstage files, amend your last commit, or undo commits using reset and revert.',
    estimatedMinutes: 6,
    diagram: {
      type: 'undo-zones',
      title: 'Choosing the Right Undo Command',
      caption: 'Pick restore for working files, restore --staged for staging, and reset or revert for commits.',
    },
    sections: [
      {
        id: 'undo-files',
        title: 'Undoing Unstaged & Staged File Changes',
        body: 'Before a commit is created, undoing is simple and local. Use git restore filename to discard uncommitted edits in a file, or git restore --staged filename to remove a file from the staging area while keeping your edits.',
      },
      {
        id: 'amend-and-commits',
        title: 'Modifying or Undoing Commits (Reset vs. Revert)',
        body: 'Need to fix a typo in your last commit message or include a forgotten file? Use git commit --amend. To undo an entire commit, choose between git reset (rewrites local history—use only before pushing) and git revert (creates a new undo commit—safe for shared branches).',
        table: {
          headers: ['Command', 'What It Does', 'Safe After Push?'],
          rows: [
            ['git commit --amend', 'Updates the last commit message or staged files', 'No (rewrites last commit)'],
            ['git reset --soft HEAD~1', 'Undoes last commit, keeps changes staged', 'No (rewrites history)'],
            ['git reset --mixed HEAD~1', 'Undoes last commit, keeps changes unstaged', 'No (rewrites history)'],
            ['git revert <commit-id>', 'Creates a new commit that reverses an earlier commit', 'Yes (safe for teams)'],
          ],
        },
      },
      {
        id: 'clean-untracked',
        title: 'Deleting Untracked Files (Basic)',
        body: 'To remove untracked temporary files from your working directory, preview them first with git clean -n, then delete them with git clean -f.',
      },
    ],
    commands: [
      {
        command: 'git restore filename',
        description: 'Discard unstaged changes in a specific file.',
        example: 'git restore index.html',
      },
      {
        command: 'git restore --staged filename',
        description: 'Unstage a file without losing your local edits.',
        example: 'git restore --staged index.html',
      },
      {
        command: 'git commit --amend',
        description: 'Modify the most recent commit message or add newly staged changes.',
        example: 'git commit --amend -m "Fix typo in header"',
      },
      {
        command: 'git revert <commit-id>',
        description: 'Safely undo a pushed commit by creating a new inverse commit.',
        example: 'git revert a1b2c3d',
      },
      {
        command: 'git reset --soft HEAD~1',
        description: 'Undo the last commit while keeping its changes staged.',
        example: 'git reset --soft HEAD~1',
      },
      {
        command: 'git reset --mixed HEAD~1',
        description: 'Undo the last commit and unstage its changes (keeps file edits).',
        example: 'git reset --mixed HEAD~1',
      },
      {
        command: 'git reset --hard HEAD~1',
        description: 'Permanently delete the last commit AND discard all its file changes.',
        example: 'git reset --hard HEAD~1',
        destructive: true,
      },
    ],
    callouts: [
      {
        type: 'mistake',
        title: 'Running git reset --hard without checking',
        description:
          'git reset --hard permanently deletes uncommitted changes. Prefer --soft or --mixed unless you are 100% sure you want to throw away your edits.',
      },
      {
        type: 'tip',
        title: 'Always use git revert on shared branches',
        description:
          'If you already pushed a commit to main, use git revert <commit-id> so teammates do not run into history conflicts.',
      },
    ],
    relatedSlugs: ['basic-git-commands', 'git-stash', 'common-git-errors-and-solutions'],
  },
];

