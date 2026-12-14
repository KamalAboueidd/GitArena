import { STORY_LESSONS_PART_1 } from './story-lessons-part1.js';
import { STORY_LESSONS_PART_2 } from './story-lessons-part2.js';

export const STORY_LESSONS = {
  ...STORY_LESSONS_PART_1,
  ...STORY_LESSONS_PART_2,
};

export function getStoryLesson(slug) {
  return STORY_LESSONS[slug] || null;
}
