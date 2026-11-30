import type { CategoryMeta } from './types';

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'getting-started',
    title: 'Getting Started',
    subtitle: 'Introduction · Installation · Setup · Repositories',
    description:
      'Understand version control, install Git on your machine, configure your identity, and initialize your first repository.',
    order: 1,
  },
  {
    id: 'git-commands',
    title: 'Git Commands',
    subtitle: 'Add · Commit · Branch · Merge · Remotes',
    description:
      'Master the daily Git commands: staging changes, saving commits, working with branches, resolving merge conflicts, and syncing remotes.',
    order: 2,
  },
  {
    id: 'github-features',
    title: 'GitHub Features',
    subtitle: 'Repositories · Pull Requests · Issues · Docs',
    description:
      'Collaborate in the cloud with GitHub repositories, Pull Requests, Issues, Discussions, READMEs, and .gitignore files.',
    order: 3,
  },
  {
    id: 'advanced-basics',
    title: 'Advanced Basics',
    subtitle: 'Undo · Stash · Tags · Auth · Errors',
    description:
      'Fix mistakes safely, stash work-in-progress, tag releases, set up SSH & PAT authentication, and troubleshoot common Git errors.',
    order: 4,
  },
  {
    id: 'practical-workflows',
    title: 'Practical Workflows',
    subtitle: 'Real-world step-by-step recipes',
    description:
      'Put everything together with clear, repeatable step-by-step workflows for solo projects and team collaboration.',
    order: 5,
  },
];
