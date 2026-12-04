import { ARENA_PART_1 } from './arena-part1.js';
import { ARENA_PART_2 } from './arena-part2.js';
import { ARENA_PART_3 } from './arena-part3.js';
import { ARENA_PART_4 } from './arena-part4.js';
import { ARENA_PART_5 } from './arena-part5.js';
import { ARENA_PART_6 } from './arena-part6.js';

export const ARENA_LEVELS = [
  { id: 1, title: 'Level 1 · Junior Setup & Basics', range: '19 challenges', lessons: 'Lessons 01–04, 12–13' },
  { id: 2, title: 'Level 2 · Branching & Merging', range: '21 challenges', lessons: 'Lessons 05–06, 09–10, 13–14, 18–19' },
  { id: 3, title: 'Level 3 · GitHub & Collaboration', range: '20 challenges', lessons: 'Lessons 07–10, 14, 16–18, 21, 23–24' },
  { id: 4, title: 'Level 4 · Rescue & Production', range: '25 challenges', lessons: 'Lessons 06, 13–20, 22, 24' },
];

export const ARENA_CHALLENGES = [
  ...ARENA_PART_1,
  ...ARENA_PART_2,
  ...ARENA_PART_3,
  ...ARENA_PART_4,
  ...ARENA_PART_5,
  ...ARENA_PART_6,
].sort((a, b) => Number(a.code) - Number(b.code));

export function getArenaRank(solvedCount) {
  if (solvedCount >= 70) return 'Git Master';
  if (solvedCount >= 45) return 'Maintainer';
  if (solvedCount >= 22) return 'Contributor';
  return 'Rookie';
}
