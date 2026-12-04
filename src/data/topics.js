import { ARABIC_CONTENT } from './arabic-content.js';
import { BONUS_LESSONS } from './bonus-lessons.js';
import { CATEGORIES } from './categories.js';
import { MINI_PRACTICE } from './mini-practice.js';
import { TOPICS_PART_1 } from './topics-part1.js';
import { TOPICS_PART_2 } from './topics-part2.js';
import { TOPICS_PART_3 } from './topics-part3.js';
import { TOPICS_PART_4 } from './topics-part4.js';

export { CATEGORIES };

export const ALL_TOPICS = [
  ...TOPICS_PART_1,
  ...TOPICS_PART_2,
  ...TOPICS_PART_3,
  ...TOPICS_PART_4,
]
  .map((topic) => ({
    ...topic,
    arabic: ARABIC_CONTENT[topic.slug],
    bonus: BONUS_LESSONS[topic.slug],
    practice: MINI_PRACTICE[topic.slug],
  }))
  .sort((a, b) => a.number - b.number);

export function getTopicBySlug(slug) {
  return ALL_TOPICS.find((t) => t.slug === slug);
}

export function getTopicsByCategory(categoryId) {
  return ALL_TOPICS.filter((t) => t.category === categoryId);
}

export function getAdjacentTopics(slug) {
  const index = ALL_TOPICS.findIndex((t) => t.slug === slug);
  if (index === -1) return {};
  return {
    prev: index > 0 ? ALL_TOPICS[index - 1] : undefined,
    next: index < ALL_TOPICS.length - 1 ? ALL_TOPICS[index + 1] : undefined,
  };
}

export function getAllCommands() {
  const entries = [];
  for (const topic of ALL_TOPICS) {
    for (const cmd of topic.commands) {
      entries.push({
        ...cmd,
        descriptionAr: topic.arabic?.commandDescriptionsAr?.[cmd.command],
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
