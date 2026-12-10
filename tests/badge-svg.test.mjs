import test from 'node:test';
import assert from 'node:assert/strict';
import { renderGitArenaBadgeSvg } from '../src/lib/badge-svg.js';

test('renderGitArenaBadgeSvg produces balanced SVG in dark and light themes', () => {
  for (const theme of ['dark', 'light']) {
    const svg = renderGitArenaBadgeSvg({
      username: 'kamalaboueidd',
      lessonsDone: 12,
      totalLessons: 24,
      challengesSolved: 42,
      totalChallenges: 85,
      rankLabel: 'Architect',
      theme,
    });
    assert.ok(svg.startsWith('<svg '), `Expected <svg> root for ${theme}`);
    assert.ok(svg.endsWith('</svg>'), `Expected closing </svg> for ${theme}`);
    assert.match(svg, /@kamalaboueidd/);
    assert.match(svg, /12\/24 \(50%\)/);
    assert.match(svg, /42\/85 \(49%\)/);
    assert.match(svg, /RANK: ARCHITECT/);
  }
});

test('renderGitArenaBadgeSvg shows CERTIFIED badge when all lessons are complete', () => {
  const svg = renderGitArenaBadgeSvg({
    username: 'masterdev',
    lessonsDone: 24,
    totalLessons: 24,
    challengesSolved: 85,
    totalChallenges: 85,
    rankLabel: 'Legend',
    theme: 'dark',
  });
  assert.match(svg, /CERTIFIED ✓/);
  assert.match(svg, /100%/);
});

test('renderGitArenaBadgeSvg escapes XML special characters safely', () => {
  const svg = renderGitArenaBadgeSvg({
    username: '<script>&"test"</script>',
    rankLabel: 'A&B',
  });
  assert.equal(svg.includes('<script>'), false);
  assert.match(svg, /&lt;script&gt;&amp;&quot;test&quot;&lt;\/script&gt;/);
});
