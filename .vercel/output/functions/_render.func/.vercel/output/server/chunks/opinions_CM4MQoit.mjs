import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { c as getAuthenticatedUser, l as getDb } from "./auth_DlTvoy63.mjs";
import { n as ensureOpinionsTables } from "./opinions_D942HfyS.mjs";
// src/pages/api/opinions.js
var opinions_exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	POST: () => POST,
	prerender: () => false
});
async function GET({ request, locals }) {
	const db = getDb(locals);
	if (!db) return Response.json({
		ok: false,
		error: "Database not configured."
	}, { status: 503 });
	await ensureOpinionsTables(db);
	const approvedRes = await db.prepare(`SELECT id, author_name, author_avatar, content, created_at
       FROM opinions
       WHERE status = 'approved'
       ORDER BY created_at DESC
       LIMIT 30`).all();
	const user = await getAuthenticatedUser(request, locals);
	let myOpinion = null;
	if (user) {
		const mine = await db.prepare(`SELECT id, content, status, created_at
         FROM opinions
         WHERE user_id = ?1
         ORDER BY created_at DESC
         LIMIT 1`).bind(user.id).first();
		if (mine) myOpinion = {
			id: mine.id,
			content: mine.content,
			status: mine.status,
			createdAt: Number(mine.created_at)
		};
	}
	const opinions = (approvedRes.results || []).map((r) => ({
		id: r.id,
		authorName: r.author_name,
		authorAvatar: r.author_avatar || "",
		content: r.content,
		createdAt: Number(r.created_at)
	}));
	return Response.json({
		ok: true,
		opinions,
		myOpinion
	});
}
async function POST({ request, locals }) {
	const db = getDb(locals);
	if (!db) return Response.json({
		ok: false,
		error: "Database not configured."
	}, { status: 503 });
	const user = await getAuthenticatedUser(request, locals);
	if (!user) return Response.json({
		ok: false,
		error: "Sign in required."
	}, { status: 401 });
	let body = {};
	try {
		body = await request.json();
	} catch {
		return Response.json({
			ok: false,
			error: "Invalid JSON payload."
		}, { status: 400 });
	}
	const content = String(body.content || "").replace(/\s+/g, " ").trim();
	if (content.length < 6 || content.length > 400) return Response.json({
		ok: false,
		error: "اكتب رأيك بشكل واضح (من 6 لـ 400 حرف)."
	}, { status: 400 });
	await ensureOpinionsTables(db);
	const authorName = user.username || (user.email ? user.email.split("@")[0] : "Developer");
	const authorAvatar = user.avatarUrl || "";
	const id = crypto.randomUUID();
	const now = Date.now();
	await db.prepare(`INSERT INTO opinions (id, user_id, author_name, author_avatar, content, status, created_at)
       VALUES (?1, ?2, ?3, ?4, ?5, 'pending', ?6)`).bind(id, user.id, authorName.slice(0, 60), authorAvatar, content, now).run();
	return Response.json({
		ok: true,
		opinion: {
			id,
			content,
			status: "pending",
			createdAt: now
		}
	});
}
// \0virtual:astro:page:src/pages/api/opinions@_@js
var page = () => opinions_exports;
export { page };
