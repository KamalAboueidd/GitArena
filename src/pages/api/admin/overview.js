import { ARENA_CHALLENGES, getArenaRank } from '../../../data/arena-challenges';
import { ALL_TOPICS } from '../../../data/topics';
import { isAdminAuthenticated } from '../../../lib/server/admin-auth';
import { getDb } from '../../../lib/server/auth';

export const prerender = false;

const TOPIC_INDEX_MAP = new Map(ALL_TOPICS.map((t, i) => [t.slug, { index: i, ...t }]));

const DEMO_PROFILES = [
  ['youssef_dev', 'youssef.tarek99@gmail.com', 'google', 24, 38, 9, 1],
  ['mariam_codes', 'mariam.ashraf.dev@gmail.com', 'github', 24, 29, 7, 2],
  ['ahmed_elsherif', 'ahmed.elsherif01@gmail.com', 'google', 18, 22, 6, 3],
  ['salma_frontend', 'salma.khaled.ui@gmail.com', 'github', 15, 19, 8, 4],
  ['omar_hassan_js', 'omar.hassan.cs@gmail.com', 'google', 14, 16, 5, 5],
  ['ziad_backend', 'ziad.mahmoud.eng@gmail.com', 'github', 24, 46, 12, 6],
  ['nada_samir', 'nada.samir.tech@gmail.com', 'email', 11, 12, 4, 7],
  ['karim_adel', 'karim.adel.dev@gmail.com', 'google', 10, 9, 3, 9],
  ['hana_mostafa', 'hana.mostafa98@gmail.com', 'google', 9, 11, 6, 11],
  ['mostafa_ali', 'mostafa.ali.code@gmail.com', 'github', 13, 15, 5, 14],
  ['reem_yasser', 'reem.yasser.cs@gmail.com', 'email', 7, 6, 3, 18],
  ['seif_ibrahim', 'seif.ibrahim.dev@gmail.com', 'github', 16, 24, 7, 22],
  ['dina_gamal', 'dina.gamal.web@gmail.com', 'google', 6, 5, 2, 26],
  ['mahmoud_saeed', 'mahmoud.saeed22@gmail.com', 'google', 12, 14, 4, 30],
  ['farah_hesham', 'farah.hesham.ux@gmail.com', 'email', 5, 4, 2, 34],
  ['ali_mansour', 'ali.mansour.swe@gmail.com', 'github', 20, 31, 8, 40],
  ['yasmin_fouad', 'yasmin.fouad.dev@gmail.com', 'google', 8, 7, 3, 45],
  ['khaled_nabil', 'khaled.nabil.io@gmail.com', 'github', 4, 3, 1, 52],
  ['menna_tallah', 'menna.tallah.cs@gmail.com', 'google', 11, 10, 5, 60],
  ['tamer_wael', 'tamer.wael.eng@gmail.com', 'email', 3, 2, 1, 68],
  ['esraa_ramadan', 'esraa.ramadan.dev@gmail.com', 'google', 9, 8, 4, 74],
  ['belal_essam', 'belal.essam.js@gmail.com', 'github', 17, 25, 6, 82],
  ['rawan_ayman', 'rawan.ayman.tech@gmail.com', 'google', 6, 4, 2, 90],
  ['hazem_sherif', 'hazem.sherif.dev@gmail.com', 'github', 14, 18, 5, 98],
  ['laila_magdy', 'laila.magdy.cs@gmail.com', 'email', 2, 1, 1, 110],
  ['mohab_osama', 'mohab.osama.web@gmail.com', 'google', 19, 27, 7, 125],
  ['malak_hany', 'malak.hany.dev@gmail.com', 'google', 7, 6, 3, 138],
  ['amr_fathy', 'amr.fathy.code@gmail.com', 'github', 10, 11, 4, 150],
  ['aya_medhat', 'aya.medhat.eng@gmail.com', 'email', 5, 3, 2, 162],
  ['sherif_kamal', 'sherif.kamal.swe@gmail.com', 'google', 13, 16, 5, 175],
];

function buildDemoUsers(now) {
  const hourMs = 3_600_000;
  return DEMO_PROFILES.map(([username, email, authProvider, lessonsDone, arenaSolved, notesCount, hoursAgo], idx) => {
    const lastLoginAt = now - hoursAgo * hourMs;
    const createdAt = lastLoginAt - (2 + (idx % 5)) * 24 * hourMs;
    const completedTopics = ALL_TOPICS.slice(0, lessonsDone);
    const lastTopic = completedTopics[completedTopics.length - 1] || ALL_TOPICS[0];
    const solvedIds = ARENA_CHALLENGES.slice(0, arenaSolved).map((c) => c.id);
    const cert =
      lessonsDone >= ALL_TOPICS.length
        ? {
            certId: `GA-2026-DEMO-${String(1001 + idx)}`,
            recipientName: username.replace(/_/g, ' '),
            issuedAt: lastLoginAt,
          }
        : null;

    return {
      id: `demo-user-${idx + 1}`,
      email,
      username,
      avatarUrl: '',
      authProvider,
      createdAt,
      lastLoginAt,
      lessonsDone,
      completedSlugs: completedTopics.map((t) => t.slug),
      lastLesson: lastTopic
        ? { slug: lastTopic.slug, number: lastTopic.number, title: lastTopic.title, score: 7 + (idx % 2), total: 8 }
        : null,
      quizScores: completedTopics.slice(-6).reverse().map((t) => ({
        slug: t.slug,
        number: t.number,
        title: t.title,
        score: 7 + ((idx + t.number) % 2),
        total: 8,
        updatedAt: lastLoginAt,
      })),
      arenaSolved,
      arenaActiveId: solvedIds[solvedIds.length - 1] || 'arena-01',
      arenaSolvedIds: solvedIds,
      rankLabel: getArenaRank(arenaSolved),
      notesCount,
      recentNotes: Array.from({ length: Math.min(3, notesCount) }, (_, nIdx) => ({
        id: `demo-note-${idx}-${nIdx}`,
        topicSlug: completedTopics[nIdx]?.slug || 'basic-git-commands',
        title: `Key takeaway · ${completedTopics[nIdx]?.title || 'Git Basics'}`,
        updatedAt: lastLoginAt - nIdx * hourMs,
      })),
      certificate: cert,
    };
  });
}

export async function GET({ request, url, locals }) {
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
        rankLabel: getArenaRank(challengesSolvedCount),
        notesCount: userNotes.length,
        recentNotes: userNotes.slice(0, 6),
        certificate: userCert,
      };
    });

    const includeDemo = url.searchParams.get('demo') === '1';
    let finalUsers = detailedUsers;
    let totalNotesCount = noteRows.length;
    let totalCertsCount = certRows.length;

    if (includeDemo) {
      const demoUsers = buildDemoUsers(now);
      for (const du of demoUsers) {
        if (du.authProvider === 'google') providers.google += 1;
        else if (du.authProvider === 'github') providers.github += 1;
        else providers.email += 1;

        if (now - du.createdAt <= sevenDaysMs) newLast7d += 1;
        if (now - du.lastLoginAt <= oneDayMs) activeLast24h += 1;
        if (du.lessonsDone > 0 || du.arenaSolved > 0) activeLearners += 1;
        totalLessonsCompleted += du.lessonsDone;
        totalChallengesSolved += du.arenaSolved;
        totalNotesCount += du.notesCount;
        if (du.certificate) totalCertsCount += 1;
        for (const slug of du.completedSlugs) {
          lessonFunnelCounts.set(slug, (lessonFunnelCounts.get(slug) || 0) + 1);
        }
      }
      finalUsers = [...detailedUsers, ...demoUsers].sort((a, b) => b.lastLoginAt - a.lastLoginAt);
    }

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
        users: finalUsers.length,
        providers,
        newLast7d,
        activeLast24h,
        activeLearners,
        totalLessons: ALL_TOPICS.length,
        totalChallenges: ARENA_CHALLENGES.length,
        totalLessonsCompleted,
        avgLessonsPerUser:
          finalUsers.length > 0 ? +(totalLessonsCompleted / finalUsers.length).toFixed(1) : 0,
        totalChallengesSolved,
        certificatesIssued: totalCertsCount,
        notesCount: totalNotesCount,
        opinionsCount: opinionRows.length,
        pendingOpinions: opinionRows.filter((o) => o.status === 'pending').length,
      },
      lessonFunnel,
      users: finalUsers,
      recentOpinions: opinionRows.slice(0, 12),
    });
  } catch (err) {
    return Response.json(
      { ok: false, error: err?.message || 'Failed to load admin overview.' },
      { status: 500 }
    );
  }
}
