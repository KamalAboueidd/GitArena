import { ARENA_PART_1 } from './arena-part1.js';
import { ARENA_PART_2 } from './arena-part2.js';
import { ARENA_PART_3 } from './arena-part3.js';
import { ARENA_PART_4 } from './arena-part4.js';
import { ARENA_PART_5 } from './arena-part5.js';

export const ARENA_LEVELS = [
  { id: 1, title: 'Level 1 · Junior Setup & Basics', range: '19 challenges', lessons: 'Lessons 01–04, 12–13' },
  { id: 2, title: 'Level 2 · Branching & Merging', range: '19 challenges', lessons: 'Lessons 05–06, 10, 13–14, 18' },
  { id: 3, title: 'Level 3 · GitHub & Collaboration', range: '16 challenges', lessons: 'Lessons 07–10, 14, 16–18' },
  { id: 4, title: 'Level 4 · Rescue & Production', range: '16 challenges', lessons: 'Lessons 06, 13–18' },
];

export const ARENA_CHALLENGES = [
  ...ARENA_PART_1,
  ...ARENA_PART_2,
  ...ARENA_PART_3,
  ...ARENA_PART_4,
  ...ARENA_PART_5,
].sort((a, b) => Number(a.code) - Number(b.code));

export function getArenaRank(solvedCount) {
  if (solvedCount >= 58) return 'Git Master';
  if (solvedCount >= 38) return 'Maintainer';
  if (solvedCount >= 18) return 'Contributor';
  return 'Rookie';
}
