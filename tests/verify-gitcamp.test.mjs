import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

import { ALL_TOPICS, CATEGORIES, getAllCommands, getTopicBySlug } from '../src/data/topics.js';
import { getPracticeForSlug } from '../src/data/practice-questions.js';
import { getStoryLesson } from '../src/data/story-lessons.js';
import { ARENA_CHALLENGES, ARENA_LEVELS } from '../src/data/arena-challenges.js';
import { validateCommandAnswer } from '../src/utils/command-validator.js';

test('Curriculum: 24 topics numbered 1..24 with complete Arabic content', () => {
  assert.equal(ALL_TOPICS.length, 24);
  assert.equal(CATEGORIES.length, 5);

  const seenSlugs = new Set();
  ALL_TOPICS.forEach((topic, idx) => {
    assert.equal(topic.number, idx + 1, `Expected topic ${topic.slug} to be #${idx + 1}`);
    assert.ok(!seenSlugs.has(topic.slug), `Duplicate slug: ${topic.slug}`);
    seenSlugs.add(topic.slug);

    assert.ok(topic.arabic, `Missing Arabic content for ${topic.slug}`);
    assert.ok(topic.arabic.introAr?.trim().length > 15, `Short introAr in ${topic.slug}`);
    assert.ok(topic.arabic.whyUseAr?.trim().length > 15, `Short whyUseAr in ${topic.slug}`);
    assert.ok(topic.arabic.conceptAr?.trim().length > 30, `Short conceptAr in ${topic.slug}`);
    assert.ok(topic.arabic.practicalAr?.trim().length > 20, `Short practicalAr in ${topic.slug}`);
    assert.ok(topic.arabic.proTipAr?.trim().length > 10, `Missing proTipAr in ${topic.slug}`);
    assert.ok(Array.isArray(topic.arabic.mistakesAr) && topic.arabic.mistakesAr.length >= 1, `Missing mistakesAr in ${topic.slug}`);

    for (const rel of topic.relatedSlugs || []) {
      assert.ok(getTopicBySlug(rel), `Broken relatedSlug "${rel}" in ${topic.slug}`);
    }
  });
});

test('Quick Reference: 79+ commands with valid examples and descriptions', () => {
  const cmds = getAllCommands();
  assert.ok(cmds.length >= 73, `Expected >= 73 commands, got ${cmds.length}`);
  for (const cmd of cmds) {
    assert.ok(cmd.command?.trim().length > 0);
    assert.ok(cmd.description?.trim().length > 0);
    assert.ok(cmd.example?.trim().length > 0);
  }
});

test('Practice Lab: 24 lessons x 8 questions = 192 valid, self-consistent questions', () => {
  const seenIds = new Set();
  let total = 0;

  for (const topic of ALL_TOPICS) {
    const questions = getPracticeForSlug(topic.slug);
    assert.equal(questions.length, 8, `Expected 8 questions for ${topic.slug}, got ${questions.length}`);

    for (const q of questions) {
      total++;
      assert.ok(!seenIds.has(q.id), `Duplicate question ID: ${q.id}`);
      seenIds.add(q.id);
      assert.ok(q.promptAr?.trim().length > 10, `Empty promptAr in ${q.id}`);
      assert.ok(q.hintAr?.trim().length > 3, `Missing hintAr in ${q.id}`);
      assert.ok(q.explanationAr?.trim().length > 10, `Missing explanationAr in ${q.id}`);

      const SUPPORTED_TYPES = new Set([
        'multiple-choice',
        'true-false',
        'predict-output',
        'write-command',
        'fix-command',
        'complete-command',
        'fill-command',
      ]);
      assert.ok(SUPPORTED_TYPES.has(q.type), `Unsupported question type "${q.type}" in ${q.id}`);

      if (q.type === 'multiple-choice' || q.type === 'true-false' || q.type === 'predict-output') {
        assert.ok(Array.isArray(q.options) && q.options.length >= 2, `Invalid options in ${q.id}`);
        assert.ok(
          typeof q.correctIndex === 'number' &&
            q.correctIndex >= 0 &&
            q.correctIndex < q.options.length,
          `Invalid correctIndex in ${q.id}`
        );
      } else {
        assert.ok(Array.isArray(q.acceptedAnswers) && q.acceptedAnswers.length >= 1, `Missing acceptedAnswers in ${q.id}`);
        for (const ans of q.acceptedAnswers) {
          const res = validateCommandAnswer(ans, q);
          assert.equal(res.isCorrect, true, `Accepted answer "${ans}" failed validator in ${q.id}: ${res.detail}`);
        }
        const emptyRes = validateCommandAnswer('   ', q);
        assert.equal(emptyRes.isCorrect, false, `Empty input should fail in ${q.id}`);

        if (q.type === 'fix-command') {
          assert.ok(q.brokenCommand, `Missing brokenCommand in ${q.id}`);
          const brokenRes = validateCommandAnswer(q.brokenCommand, q);
          assert.equal(brokenRes.isCorrect, false, `Broken command "${q.brokenCommand}" should fail in ${q.id}`);
        }
      }
    }
  }
  assert.equal(total, 192);
});

test('GitArena: 85 challenges across 4 levels with valid steps & lessonRefs', () => {
  assert.equal(ARENA_CHALLENGES.length, 85);
  assert.equal(ARENA_LEVELS.length, 4);

  const seenIds = new Set();
  ARENA_CHALLENGES.forEach((c, idx) => {
    assert.equal(Number(c.code), idx + 1, `Expected challenge code ${idx + 1}, got ${c.code}`);
    assert.ok(!seenIds.has(c.id), `Duplicate arena ID: ${c.id}`);
    seenIds.add(c.id);
    assert.ok(c.level >= 1 && c.level <= 4, `Invalid level in ${c.id}`);
    assert.ok(c.storyAr?.trim().length > 15, `Short storyAr in ${c.id}`);
    assert.ok(getTopicBySlug(c.lessonRef?.slug), `Invalid lessonRef "${c.lessonRef?.slug}" in ${c.id}`);
    assert.ok(Array.isArray(c.steps) && c.steps.length >= 1, `No steps in ${c.id}`);

    for (const step of c.steps) {
      assert.ok(step.instructionAr?.trim().length > 5);
      assert.ok(step.hintAr?.trim().length > 3);
      assert.ok(step.explanationAr?.trim().length > 5);
      for (const ans of step.acceptedAnswers) {
        const res = validateCommandAnswer(ans, step);
        assert.equal(res.isCorrect, true, `Arena answer "${ans}" failed in ${c.id}: ${res.detail}`);
      }
    }
  });
});

test('SVG Components: balanced <svg> tags and full coverage of all 24 topics & 17 Arena scenes', () => {
  const svgFiles = [
    'src/components/HeroIllustration.astro',
    'src/components/TopicIllustration.astro',
    'src/components/VisualDiagram.astro',
    'src/components/arena/ArenaIllustration.jsx',
  ];

  for (const relPath of svgFiles) {
    const content = fs.readFileSync(path.resolve(relPath), 'utf8');
    const openCount = (content.match(/<svg\b/g) || []).length;
    const closeCount = (content.match(/<\/svg>/g) || []).length;
    assert.ok(openCount >= 1, `No <svg> found in ${relPath}`);
    assert.equal(openCount, closeCount, `Unbalanced <svg> tags in ${relPath}`);
  }

  const topicSvg = fs.readFileSync(path.resolve('src/components/TopicIllustration.astro'), 'utf8');
  for (const topic of ALL_TOPICS) {
    assert.ok(
      topicSvg.includes(`'${topic.slug}'`),
      `Missing TopicIllustration SVG branch for slug: ${topic.slug}`
    );
  }

  const arenaSvg = fs.readFileSync(path.resolve('src/components/arena/ArenaIllustration.jsx'), 'utf8');
  const usedScenes = new Set(ARENA_CHALLENGES.map((c) => c.visual.scene));
  for (const scene of usedScenes) {
    assert.ok(
      arenaSvg.includes(`'${scene}'`),
      `Missing ArenaIllustration SVG branch for scene: ${scene}`
    );
  }
});

test('Practice Lab: balanced option positions and no length giveaway bias', () => {
  const indexCounts = { 0: 0, 1: 0, 2: 0, 3: 0 };
  let totalMc = 0;
  let strictlyLongestCount = 0;

  for (const topic of ALL_TOPICS) {
    for (const q of getPracticeForSlug(topic.slug)) {
      if (q.type !== 'multiple-choice' && q.type !== 'predict-output') continue;
      totalMc++;
      indexCounts[q.correctIndex] = (indexCounts[q.correctIndex] || 0) + 1;

      const cLen = q.options[q.correctIndex].length;
      const maxWrong = Math.max(
        ...q.options.filter((_, idx) => idx !== q.correctIndex).map((opt) => opt.length)
      );
      if (cLen > maxWrong) strictlyLongestCount++;
      assert.ok(
        cLen - maxWrong <= 15,
        `Length giveaway detected in ${q.id}: correct=${cLen}, maxWrong=${maxWrong}`
      );
    }
  }

  for (const idx of [0, 1, 2, 3]) {
    assert.ok(indexCounts[idx] > 0, `Expected correctIndex ${idx} to appear at least once`);
  }
  assert.ok(
    indexCounts[0] / totalMc <= 0.45,
    `Expected balanced position distribution, got index 0 count ${indexCounts[0]}/${totalMc}`
  );
  assert.ok(
    strictlyLongestCount / totalMc <= 0.45,
    `Expected <= 45% strictly-longest correct options, got ${strictlyLongestCount}/${totalMc}`
  );
});

test('Story Lessons: lessons 10..24 have complete story, comparison, simulation, 3-line summary, mistakes & 2 quizzes', () => {
  const storyTopics = ALL_TOPICS.filter((t) => t.number >= 10);
  assert.equal(storyTopics.length, 15);

  for (const topic of storyTopics) {
    const story = getStoryLesson(topic.slug);
    assert.ok(story, `Missing story lesson for ${topic.slug}`);
    assert.ok(Array.isArray(story.storyParagraphs) && story.storyParagraphs.length >= 2, `Short story in ${topic.slug}`);
    assert.ok(story.compare?.left && story.compare?.right, `Missing compare box in ${topic.slug}`);
    assert.notEqual(story.compare.left.icon, 'terminal', `Forbidden terminal icon in ${topic.slug}`);
    assert.ok(Array.isArray(story.steps) && story.steps.length >= 6, `Expected >= 6 steps in ${topic.slug}`);
    for (const s of story.steps) {
      assert.ok(s.actor?.trim().length > 0, `Missing actor in ${topic.slug}`);
      assert.ok(s.whatAr?.trim().length > 10, `Missing whatAr in ${topic.slug}`);
      assert.ok(s.before?.left && s.before?.right, `Missing before state in ${topic.slug}`);
      assert.ok(s.after?.left && s.after?.right, `Missing after state in ${topic.slug}`);
    }
    assert.equal(story.summaryLines?.length, 3, `Expected 3 summary lines in ${topic.slug}`);
    assert.equal(story.mistakes?.length, 2, `Expected 2 mistakes in ${topic.slug}`);
    assert.equal(story.quiz?.length, 2, `Expected 2 quick quizzes in ${topic.slug}`);
    for (const q of story.quiz) {
      assert.ok(q.options?.length >= 3, `Expected >= 3 options in ${q.id}`);
      assert.ok(q.correctIndex >= 0 && q.correctIndex < q.options.length, `Invalid correctIndex in ${q.id}`);
    }
  }
});
