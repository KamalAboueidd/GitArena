export type Difficulty = 'Beginner' | 'Intermediate';

export type CategoryId =
  | 'getting-started'
  | 'git-commands'
  | 'github-features'
  | 'advanced-basics'
  | 'practical-workflows';

export interface CategoryMeta {
  id: CategoryId;
  title: string;
  subtitle: string;
  description: string;
  order: number;
}

export interface CommandItem {
  command: string;
  description: string;
  example: string;
  exampleOutput?: string;
}

export interface TopicSection {
  id: string;
  title: string;
  body: string;
  steps?: string[];
  codeBlock?: {
    label: string;
    code: string;
  };
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export type DiagramType =
  | 'git-workflow'
  | 'local-vs-remote'
  | 'branching-merging'
  | 'commit-history'
  | 'clone-push-pull'
  | 'pull-request-flow'
  | 'undo-zones'
  | 'stash-flow';

export interface TopicDiagram {
  type: DiagramType;
  title: string;
  caption: string;
}

export interface CalloutItem {
  type: 'mistake' | 'tip';
  title: string;
  description: string;
}

export interface TopicArabicContent {
  introAr: string;
  whyUseAr: string;
  conceptTitleAr?: string;
  conceptAr: string;
  practicalTitleAr?: string;
  practicalAr: string;
  practicalStepsAr?: string[];
  commandDescriptionsAr?: Record<string, string>;
  mistakesAr: { title: string; description: string }[];
  proTipAr: string;
}

export interface Topic {
  number: number;
  slug: string;
  title: string;
  category: CategoryId;
  difficulty: Difficulty;
  summary: string;
  estimatedMinutes: number;
  diagram?: TopicDiagram;
  sections: TopicSection[];
  commands: CommandItem[];
  callouts: CalloutItem[];
  relatedSlugs: string[];
  arabic?: TopicArabicContent;
}
