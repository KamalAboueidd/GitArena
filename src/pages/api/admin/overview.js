import { ARENA_CHALLENGES, getArenaRank } from '../../../data/arena-challenges';
import { ALL_TOPICS } from '../../../data/topics';
import { isAdminAuthenticated } from '../../../lib/server/admin-auth';
import { getDb } from '../../../lib/server/auth';

export const prerender = false;

const TOPIC_INDEX_MAP = new Map(ALL_TOPICS.map((t, i) => [t.slug, { index: i, ...t }]));

export async function GET({ request, locals }) {
  const authed = await isAdminAuthenticated(request, locals);
  if (!authed) {
    return Response.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const db = getDb(locals);
  if (!db) {
    return Response.json({ ok: false, error: 'Database not configured.' }, { status: 503 });
  }

  try {
    const [usersRes, topicsRes, scoresRes, arenaRes, notesRes, certsRes, opinionsRes] =
      await Promise.all([
        db
          .prepare(
            `SELECT id, email, username, avatar_url, auth_provider, created_at, last_login_at
             FROM users ORDER BY last_login_at DESC`
          )
          .all(),
        db
          .prepare(`SELECT user_id, topic_slug, completed_at FROM topic_progress`)
          .all(),
        db
          .prepare(
            `SELECT user_id, topic_slug, score, total_questions, completed, updated_at
             FROM lesson_scores`
          )
          .all(),
        db
          .prepare(
            `SELECT user_id, active_id, solved_count, state_json, updated_at
             FROM arena_progress`
          )
          .all(),
        db
          .prepare(
            `SELECT user_id, id, topic_slug, title, updated_at
             FROM notes WHERE deleted = 0 ORDER BY updated_at DESC`
          )
          .all(),
        db
          .prepare(`SELECT cert_id, user_id, recipient_name, issued_at FROM certificates`)
          .all(),
        db
          .prepare(
            `SELECT id, author_name, content, status, created_at
             FROM opinions ORDER BY created_at DESC LIMIT 30`
          )
          .all(),
      ]);

    const users = usersRes.results || [];
    const topicRows = topicsRes.results || [];
    const scoreRows = scoresRes.results || [];
    const arenaRows = arenaRes.results || [];
    const noteRows = notesRes.results || [];
    const certRows = certsRes.results || [];
    const opinionRows = opinionsRes.results || [];

    // Index by user_id
    const topicsByUser = new Map();
    const lessonFunnelCounts = new Map();
    for (const r of topicRows) {
      if (!topicsByUser.has(r.user_id)) topicsByUser.set(r.user_id, []);
      topicsByUser.get(r.user_id).push({ slug: r.topic_slug, completedAt: r.completed_at });
      lessonFunnelCounts.set(r.topic_slug, (lessonFunnelCounts.get(r.topic_slug) || 0) + 1);
    }

    const scoresByUser = new Map();
    for (const r of scoreRows) {
      if (!scoresByUser.has(r.user_id)) scoresByUser.set(r.user_id, []);
      scoresByUser.get(r.user_id).push({
        slug: r.topic_slug,
        score: Number(r.score || 0),
        total: Number(r.total_questions || 8),
        completed: Boolean(r.completed),
        updatedAt: Number(r.updated_at || 0),
      });
    }

    const arenaByUser = new Map();
    for (const r of arenaRows) {
      let solvedIds = [];
      try {
        const parsed = JSON.parse(r.state_json || '{}');
        solvedIds = Object.entries(parsed.challenges || {})
          .filter(([, v]) => v && v.solved)
          .map(([k]) => k);
      } catch {
        solvedIds = [];
      }
      arenaByUser.set(r.user_id, {
        activeId: r.active_id || 'arena-01',
        solvedCount: Number(r.solved_count || solvedIds.length || 0),
        solvedIds,
        updatedAt: Number(r.updated_at || 0),
      });
    }

    const notesByUser = new Map();
    for (const r of noteRows) {
      if (!notesByUser.has(r.user_id)) notesByUser.set(r.user_id, []);
      notesByUser.get(r.user_id).push({
        id: r.id,
        topicSlug: r.topic_slug,
        title: r.title || '(Untitled Note)',
        updatedAt: Number(r.updated_at || 0),
      });
    }

    const certByUser = new Map();
    for (const r of certRows) {
      certByUser.set(r.user_id, {
        certId: r.cert_id,
        recipientName: r.recipient_name,
        issuedAt: Number(r.issued_at || 0),
      });
    }

    const now = Date.now();
    const sevenDaysMs = 7 * 24 * 60 * 60 * 1000;
    const oneDayMs = 24 * 60 * 60 * 1000;

    const providers = { google: 0, github: 0, email: 0 };
    let newLast7d = 0;
    let activeLast24h = 0;
    let activeLearners = 0;
    let totalLessonsCompleted = 0;
    let totalChallengesSolved = 0;

    const detailedUsers = users.map((u) => {
      const prov = (u.auth_provider || 'email').toLowerCase();
      if (prov === 'google') providers.google += 1;
      else if (prov === 'github') providers.github += 1;
      else providers.email += 1;

      const createdAt = Number(u.created_at || 0);
      const lastLoginAt = Number(u.last_login_at || 0);
      if (now - createdAt <= sevenDaysMs) newLast7d += 1;
      if (now - lastLoginAt <= oneDayMs) activeLast24h += 1;

      const userTopics = topicsByUser.get(u.id) || [];
      const userScores = (scoresByUser.get(u.id) || []).sort((a, b) => b.updatedAt - a.updatedAt);
      const userArena = arenaByUser.get(u.id) || {
        activeId: null,
        solvedCount: 0,
        solvedIds: [],
        updatedAt: 0,
      };
      const userNotes = notesByUser.get(u.id) || [];
      const userCert = certByUser.get(u.id) || null;

      const lessonsDoneCount = userTopics.length;
      const challengesSolvedCount = userArena.solvedCount;

      if (lessonsDoneCount > 0 || challengesSolvedCount > 0 || userScores.length > 0) {
        activeLearners += 1;
      }
      totalLessonsCompleted += lessonsDoneCount;
      totalChallengesSolved += challengesSolvedCount;

      // Determine latest lesson reached (most recently updated score, else highest completed lesson)
      let lastLesson = null;
      if (userScores.length > 0 && TOPIC_INDEX_MAP.has(userScores[0].slug)) {
        const meta = TOPIC_INDEX_MAP.get(userScores[0].slug);
        lastLesson = {
          slug: meta.slug,
          number: meta.number,
          title: meta.title,
          score: userScores[0].score,
          total: userScores[0].total,
        };
      } else if (userTopics.length > 0) {
        let best = null;
        for (const tp of userTopics) {
          const meta = TOPIC_INDEX_MAP.get(tp.slug);
          if (meta && (!best || meta.number > best.number)) {
            best = { slug: meta.slug, number: meta.number, title: meta.title };
          }
        }
        lastLesson = best;
      }

      return {
        id: u.id,
        email: u.email,
        username: u.username || '',
        avatarUrl: u.avatar_url || '',
        authProvider: prov,
        createdAt,
        lastLoginAt,
        lessonsDone: lessonsDoneCount,
        completedSlugs: userTopics.map((t) => t.slug),
        lastLesson,
        quizScores: userScores.map((s) => {
          const meta = TOPIC_INDEX_MAP.get(s.slug);
          return {
            slug: s.slug,
            number: meta?.number || 0,
            title: meta?.title || s.slug,
            score: s.score,
            total: s.total,
            updatedAt: s.updatedAt,
          };
        }),
        arenaSolved: challengesSolvedCount,
        arenaActiveId: userArena.activeId,
        arenaSolvedIds: userArena.solvedIds,
        rankLabel: getArenaRank(challengesSolvedCount).label,
        notesCount: userNotes.length,
        recentNotes: userNotes.slice(0, 6),
        certificate: userCert,
      };
    });

    const lessonFunnel = ALL_TOPICS.map((t) => ({
      slug: t.slug,
      number: t.number,
      title: t.title,
      completedBy: lessonFunnelCounts.get(t.slug) || 0,
    }));

    return Response.json({
      ok: true,
      generatedAt: now,
      totals: {
        users: users.length,
        providers,
        newLast7d,
        activeLast24h,
        activeLearners,
        totalLessons: ALL_TOPICS.length,
        totalChallenges: ARENA_CHALLENGES.length,
        totalLessonsCompleted,
        avgLessonsPerUser: users.length > 0 ? +(totalLessonsCompleted / users.length).toFixed(1) : 0,
        totalChallengesSolved,
        certificatesIssued: certRows.length,
        notesCount: noteRows.length,
        opinionsCount: opinionRows.length,
        pendingOpinions: opinionRows.filter((o) => o.status === 'pending').length,
      },
      lessonFunnel,
      users: detailedUsers,
      recentOpinions: opinionRows.slice(0, 12),
    });
  } catch (err) {
    return Response.json(
      { ok: false, error: err?.message || 'Failed to load admin overview.' },
      { status: 500 }
    );
  }
}
