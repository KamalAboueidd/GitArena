import { ARENA_PART_1 } from './arena-part1.js';
import { ARENA_PART_2 } from './arena-part2.js';
import { ARENA_PART_3 } from './arena-part3.js';

export const ARENA_LEVELS = [
  { id: 1, title: 'Level 1 · Junior Setup & Basics', range: '01–09', lessons: 'Lessons 01–04, 12–13' },
  { id: 2, title: 'Level 2 · Branching & Merging', range: '10–18', lessons: 'Lessons 05–06, 10, 13' },
  { id: 3, title: 'Level 3 · GitHub & Collaboration', range: '19–27', lessons: 'Lessons 07–10, 14, 16–17' },
  { id: 4, title: 'Level 4 · Rescue & Production', range: '28–36', lessons: 'Lessons 06, 13–18' },
];

export const ARENA_CHALLENGES = [
  ...ARENA_PART_1,
  ...ARENA_PART_2,
  ...ARENA_PART_3,
].sort((a, b) => Number(a.code) - Number(b.code));

export function getArenaRank(solvedCount) {
  if (solvedCount >= 32) return 'Git Master';
  if (solvedCount >= 22) return 'Maintainer';
  if (solvedCount >= 10) return 'Contributor';
  return 'Rookie';
}
