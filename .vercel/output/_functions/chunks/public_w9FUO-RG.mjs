import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { l as getDb } from "./auth_MSiIVBee.mjs";
// src/pages/api/profile/public.js
var public_exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	getPublicProfileByUsername: () => getPublicProfileByUsername,
	prerender: () => false
});
async function getPublicProfileByUsername(db, rawUsername) {
	const username = String(rawUsername || "").trim().toLowerCase();
	if (!db || !username) return null;
	const user = await db.prepare(`SELECT id, username, avatar_url, auth_provider, created_at
       FROM users WHERE lower(username) = ?1 LIMIT 1`).bind(username).first();
	if (!user) return null;
	const [topicsRes, lessonsRes, arenaRes] = await Promise.all([
		db.prepare(`SELECT topic_slug FROM topic_progress WHERE user_id = ?1`).bind(user.id).all(),
		db.prepare(`SELECT topic_slug, state_json FROM lesson_scores WHERE user_id = ?1`).bind(user.id).all(),
		db.prepare(`SELECT state_json FROM arena_progress WHERE user_id = ?1`).bind(user.id).first()
	]);
	const completedTopics = (topicsRes.results || []).map((r) => r.topic_slug);
	const practiceByLesson = {};
	for (const r of lessonsRes.results || []) try {
		practiceByLesson[r.topic_slug] = JSON.parse(r.state_json);
	} catch {}
	let arenaState = { challenges: {} };
	if (arenaRes?.state_json) try {
		arenaState = JSON.parse(arenaRes.state_json);
	} catch {
		arenaState = { challenges: {} };
	}
	return {
		profile: {
			username: user.username,
			avatarUrl: user.avatar_url || "",
			authProvider: user.auth_provider || "email",
			createdAt: user.created_at
		},
		completedTopics,
		practiceByLesson,
		arenaState
	};
}
async function GET({ url, locals }) {
	const db = getDb(locals);
	if (!db) return Response.json({
		ok: false,
		error: "Database not configured."
	}, { status: 503 });
	const data = await getPublicProfileByUsername(db, url.searchParams.get("username") || "");
	if (!data) return Response.json({
		ok: false,
		error: "Profile not found."
	}, { status: 404 });
	return Response.json({
		ok: true,
		...data
	});
}
export { public_exports as n, getPublicProfileByUsername as t };
