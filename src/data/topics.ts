import { ARABIC_CONTENT } from './arabic-content';
import { CATEGORIES } from './categories';
import { TOPICS_PART_1 } from './topics-part1';
import { TOPICS_PART_2 } from './topics-part2';
import { TOPICS_PART_3 } from './topics-part3';
import type { CategoryId, CommandItem, Topic } from './types';

export { CATEGORIES };

export const ALL_TOPICS: Topic[] = [
  ...TOPICS_PART_1,
  ...TOPICS_PART_2,
  ...TOPICS_PART_3,
]
  .map((topic) => ({
    ...topic,
    arabic: ARABIC_CONTENT[topic.slug],
  }))
  .sort((a, b) => a.number - b.number);

export function getTopicBySlug(slug: string): Topic | undefined {
  return ALL_TOPICS.find((t) => t.slug === slug);
}

export function getTopicsByCategory(categoryId: CategoryId): Topic[] {
  return ALL_TOPICS.filter((t) => t.category === categoryId);
}

export function getAdjacentTopics(slug: string): { prev?: Topic; next?: Topic } {
  const index = ALL_TOPICS.findIndex((t) => t.slug === slug);
  if (index === -1) return {};
  return {
    prev: index > 0 ? ALL_TOPICS[index - 1] : undefined,
    next: index < ALL_TOPICS.length - 1 ? ALL_TOPICS[index + 1] : undefined,
  };
}

export interface QuickCommandEntry extends CommandItem {
  topicNumber: number;
  topicTitle: string;
  topicSlug: string;
  category: CategoryId;
  difficulty: Topic['difficulty'];
}

export function getAllCommands(): QuickCommandEntry[] {
  const entries: QuickCommandEntry[] = [];
  for (const topic of ALL_TOPICS) {
    for (const cmd of topic.commands) {
      entries.push({
        ...cmd,
        topicNumber: topic.number,
        topicTitle: topic.title,
        topicSlug: topic.slug,
        category: topic.category,
        difficulty: topic.difficulty,
      });
    }
  }
  return entries;
}
