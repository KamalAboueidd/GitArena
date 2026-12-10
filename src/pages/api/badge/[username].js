import { ARENA_CHALLENGES, getArenaRank } from '../../../data/arena-challenges';
import { ALL_TOPICS } from '../../../data/topics';
import { renderGitArenaBadgeSvg } from '../../../lib/badge-svg';
import { getDb } from '../../../lib/server/auth';
import { getPublicProfileByUsername } from '../profile/public';

export const prerender = false;

export async function GET({ params, url, locals }) {
  const rawParam = String(params.username || '').trim();
  const cleanUsername = rawParam.replace(/\.svg$/i, '').trim();
  const theme = url.searchParams.get('theme') === 'light' ? 'light' : 'dark';

  const headers = {
    'Content-Type': 'image/svg+xml; charset=utf-8',
    'Cache-Control': 'public, max-age=300, s-maxage=300, stale-while-revalidate=600',
  };

  if (!cleanUsername) {
    return new Response(
      renderGitArenaBadgeSvg({ username: 'unknown', theme, notFound: true }),
      { status: 200, headers }
    );
  }

  const db = getDb(locals);
  if (!db) {
    // Graceful local/dev preview fallback when D1 is not bound
    return new Response(
      renderGitArenaBadgeSvg({
        username: cleanUsername,
        lessonsDone: 8,
        totalLessons: ALL_TOPICS.length,
        challengesSolved: 14,
        totalChallenges: ARENA_CHALLENGES.length,
        rankLabel: getArenaRank(14).label,
        theme,
      }),
      { status: 200, headers }
    );
  }

  try {
    const data = await getPublicProfileByUsername(db, cleanUsername);
    if (!data) {
      return new Response(
        renderGitArenaBadgeSvg({ username: cleanUsername, theme, notFound: true }),
        { status: 200, headers }
      );
    }

    const lessonsDone = Array.isArray(data.completedTopics) ? data.completedTopics.length : 0;
    const challengesMap = data.arenaState?.challenges || {};
    const challengesSolved = Object.values(challengesMap).filter((c) => c && c.solved).length;
    const rankLabel = getArenaRank(challengesSolved).label;

    const svg = renderGitArenaBadgeSvg({
      username: data.profile.username || cleanUsername,
      lessonsDone,
      totalLessons: ALL_TOPICS.length,
      challengesSolved,
      totalChallenges: ARENA_CHALLENGES.length,
      rankLabel,
      theme,
    });

    return new Response(svg, { status: 200, headers });
  } catch {
    return new Response(
      renderGitArenaBadgeSvg({ username: cleanUsername, theme, notFound: true }),
      { status: 200, headers }
    );
  }
}
