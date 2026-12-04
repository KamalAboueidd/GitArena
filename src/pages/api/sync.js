import { getAuthenticatedUser, getDb } from '../../lib/server/auth';

export const prerender = false;

async function readUserSnapshot(db, userId) {
  const [notesRes, topicsRes, lessonsRes, arenaRes] = await Promise.all([
    db
      .prepare(
        `SELECT id, topic_slug, title, content, image_data, color, pinned, updated_at, deleted
         FROM notes WHERE user_id = ?1 ORDER BY updated_at DESC`
      )
      .bind(userId)
      .all(),
    db
      .prepare(
        `SELECT tp.topic_slug, tp.completed_at
         FROM topic_progress tp
         INNER JOIN lesson_scores ls
           ON tp.user_id = ls.user_id AND tp.topic_slug = ls.topic_slug
         WHERE tp.user_id = ?1 AND (ls.score * 2) > ls.total_questions`
      )
      .bind(userId)
      .all(),
    db
      .prepare(
        `SELECT topic_slug, score, total_questions, completed, state_json, updated_at
         FROM lesson_scores WHERE user_id = ?1`
      )
      .bind(userId)
      .all(),
    db
      .prepare(`SELECT active_id, solved_count, state_json, updated_at FROM arena_progress WHERE user_id = ?1`)
      .bind(userId)
      .first(),
  ]);

  const notes = (notesRes.results || []).map((row) => ({
    id: row.id,
    topicSlug: row.topic_slug,
    title: row.title,
    content: row.content,
    imageData: row.image_data || '',
    color: row.color,
    pinned: Boolean(row.pinned),
    updatedAt: row.updated_at,
    deleted: Boolean(row.deleted),
  }));

  const completedTopics = (topicsRes.results || []).map((row) => row.topic_slug);

  const practiceByLesson = {};
  for (const row of lessonsRes.results || []) {
    try {
      practiceByLesson[row.topic_slug] = JSON.parse(row.state_json);
    } catch {
      practiceByLesson[row.topic_slug] = {
        activeIndex: 0,
        answers: {},
        completed: Boolean(row.completed),
        updatedAt: row.updated_at,
      };
    }
  }

  let arenaState = null;
  if (arenaRes?.state_json) {
    try {
      arenaState = JSON.parse(arenaRes.state_json);
    } catch {
      arenaState = null;
    }
  }

  return {
    notes,
    completedTopics,
    practiceByLesson,
    arenaState,
  };
}

function countCorrectAnswers(lessonState) {
  const answers = lessonState?.answers || {};
  let score = 0;
  for (const entry of Object.values(answers)) {
    if (entry && entry.isCorrect) score += 1;
  }
  return score;
}

export async function GET({ request, locals }) {
  const db = getDb(locals);
  if (!db) {
    return Response.json({ ok: false, error: 'Database not configured.' }, { status: 503 });
  }
  const user = await getAuthenticatedUser(request, locals);
  if (!user) {
    return Response.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const snapshot = await readUserSnapshot(db, user.id);
  return Response.json({ ok: true, user, ...snapshot });
}

export async function POST({ request, locals }) {
  try {
    const db = getDb(locals);
    if (!db) {
      return Response.json({ ok: false, error: 'Database not configured.' }, { status: 503 });
    }
    const user = await getAuthenticatedUser(request, locals);
    if (!user) {
      return Response.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json().catch(() => ({}));
    const syncMode = body?.syncMode === 'replace' ? 'replace' : 'merge';
    const now = Date.now();

    // 1. Sync Keep Notes (Last-Write-Wins by updatedAt)
    if (Array.isArray(body?.notes)) {
      for (const note of body.notes.slice(0, 500)) {
        if (!note || !note.id) continue;
        const noteId = String(note.id).slice(0, 80);
        const existing = await db
          .prepare(`SELECT updated_at FROM notes WHERE user_id = ?1 AND id = ?2`)
          .bind(user.id, noteId)
          .first();

        const incomingUpdatedAt = typeof note.updatedAt === 'number' ? note.updatedAt : now;
        if (!existing || incomingUpdatedAt >= existing.updated_at) {
          await db
            .prepare(
              `INSERT INTO notes (user_id, id, topic_slug, title, content, image_data, color, pinned, updated_at, deleted)
               VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10)
               ON CONFLICT(user_id, id) DO UPDATE SET
                 topic_slug = excluded.topic_slug,
                 title = excluded.title,
                 content = excluded.content,
                 image_data = excluded.image_data,
                 color = excluded.color,
                 pinned = excluded.pinned,
                 updated_at = excluded.updated_at,
                 deleted = excluded.deleted`
            )
            .bind(
              user.id,
              noteId,
              String(note.topicSlug || 'general').slice(0, 120),
              String(note.title || '').slice(0, 200),
              String(note.content || '').slice(0, 20000),
              String(note.imageData || '').slice(0, 250000),
              ['default', 'yellow', 'mint', 'coral'].includes(note.color) ? note.color : 'default',
              note.pinned ? 1 : 0,
              incomingUpdatedAt,
              note.deleted ? 1 : 0
            )
            .run();
        }
      }
    }

    // 2. Sync Lesson Quiz Scores FIRST (Git Labs per lesson) so topic completion can be verified against scores
    if (body?.practiceByLesson && typeof body.practiceByLesson === 'object') {
      for (const [slug, lessonState] of Object.entries(body.practiceByLesson)) {
        if (!lessonState || typeof lessonState !== 'object') continue;
        const incomingUpdatedAt = typeof lessonState.updatedAt === 'number' ? lessonState.updatedAt : now;
        const existing = await db
          .prepare(`SELECT updated_at FROM lesson_scores WHERE user_id = ?1 AND topic_slug = ?2`)
          .bind(user.id, slug)
          .first();

        if (!existing || incomingUpdatedAt >= existing.updated_at) {
          const score = countCorrectAnswers(lessonState);
          const total = Math.max(8, Object.keys(lessonState.answers || {}).length);
          await db
            .prepare(
              `INSERT INTO lesson_scores (user_id, topic_slug, score, total_questions, completed, state_json, updated_at)
               VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)
               ON CONFLICT(user_id, topic_slug) DO UPDATE SET
                 score = excluded.score,
                 total_questions = excluded.total_questions,
                 completed = excluded.completed,
                 state_json = excluded.state_json,
                 updated_at = excluded.updated_at`
            )
            .bind(
              user.id,
              slug.slice(0, 120),
              score,
              total,
              lessonState.completed ? 1 : 0,
              JSON.stringify(lessonState),
              incomingUpdatedAt
            )
            .run();
        }
      }
    }

    // 3. Sync Completed Topics (LAW: only allow completion if quiz score is strictly > 50%)
    if (Array.isArray(body?.completedTopics)) {
      const scoreRows = await db
        .prepare(`SELECT topic_slug, score, total_questions FROM lesson_scores WHERE user_id = ?1`)
        .bind(user.id)
        .all();

      const passedSlugs = new Set();
      for (const row of scoreRows.results || []) {
        const total = Math.max(8, Number(row.total_questions || 8));
        if (Number(row.score || 0) * 2 > total) {
          passedSlugs.add(row.topic_slug);
        }
      }

      const cleanSlugs = body.completedTopics
        .filter((s) => typeof s === 'string' && s.length > 0 && passedSlugs.has(s))
        .slice(0, 100);

      if (syncMode === 'replace') {
        await db.prepare(`DELETE FROM topic_progress WHERE user_id = ?1`).bind(user.id).run();
      }

      for (const slug of cleanSlugs) {
        await db
          .prepare(
            `INSERT INTO topic_progress (user_id, topic_slug, completed_at)
             VALUES (?1, ?2, ?3)
             ON CONFLICT(user_id, topic_slug) DO NOTHING`
          )
          .bind(user.id, slug.slice(0, 120), now)
          .run();
      }
    }

    // 4. Sync GitLabs Arena Challenges Progress (always merge unless explicit reset)
    if (body?.arenaState && typeof body.arenaState === 'object') {
      let mergedState = body.arenaState;

      if (syncMode === 'merge' || !body?.explicitArenaReset) {
        const existingArena = await db
          .prepare(`SELECT state_json FROM arena_progress WHERE user_id = ?1 LIMIT 1`)
          .bind(user.id)
          .first();

        if (existingArena?.state_json) {
          try {
            const serverArena = JSON.parse(existingArena.state_json);
            const mergedChallenges = { ...(serverArena.challenges || {}) };
            for (const [id, inc] of Object.entries(body.arenaState.challenges || {})) {
              const prev = mergedChallenges[id];
              if (!prev) {
                mergedChallenges[id] = inc;
              } else {
                mergedChallenges[id] = {
                  completedSteps: Math.max(prev.completedSteps || 0, inc?.completedSteps || 0),
                  solved: Boolean(prev.solved || inc?.solved),
                  commands:
                    (inc?.commands?.length || 0) >= (prev.commands?.length || 0)
                      ? inc.commands
                      : prev.commands,
                  updatedAt: Math.max(prev.updatedAt || 0, inc?.updatedAt || 0) || now,
                  solvedAt: prev.solvedAt || inc?.solvedAt || null,
                };
              }
            }
            mergedState = {
              version: body.arenaState.version || serverArena.version || 1,
              activeId: body.arenaState.activeId || serverArena.activeId || 'arena-01',
              challenges: mergedChallenges,
            };
          } catch {
            mergedState = body.arenaState;
          }
        }
      }

      const challenges = mergedState.challenges || {};
      const solvedCount = Object.values(challenges).filter((c) => c && c.solved).length;
      await db
        .prepare(
          `INSERT INTO arena_progress (user_id, active_id, solved_count, state_json, updated_at)
           VALUES (?1, ?2, ?3, ?4, ?5)
           ON CONFLICT(user_id) DO UPDATE SET
             active_id = excluded.active_id,
             solved_count = excluded.solved_count,
             state_json = excluded.state_json,
             updated_at = excluded.updated_at`
        )
        .bind(
          user.id,
          String(mergedState.activeId || 'arena-01').slice(0, 40),
          solvedCount,
          JSON.stringify(mergedState),
          now
        )
        .run();
    }

    const snapshot = await readUserSnapshot(db, user.id);
    return Response.json({ ok: true, user, ...snapshot });
  } catch {
    return Response.json({ ok: false, error: 'Sync failed.' }, { status: 500 });
  }
}
