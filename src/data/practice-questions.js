import { PRACTICE_PART_1 } from './practice-part1.js';
import { PRACTICE_PART_2 } from './practice-part2.js';
import { PRACTICE_PART_3 } from './practice-part3.js';

export const PRACTICE_QUESTIONS = {
  ...PRACTICE_PART_1,
  ...PRACTICE_PART_2,
  ...PRACTICE_PART_3,
};

export function getPracticeForSlug(slug) {
  return PRACTICE_QUESTIONS[slug] || [];
}
