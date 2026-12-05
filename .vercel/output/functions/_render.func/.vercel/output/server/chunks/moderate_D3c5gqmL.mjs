import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { _ as sha256Hex, l as getDb } from "./auth_MSiIVBee.mjs";
import { n as ensureOpinionsTables, r as getAdminPasswordHash, t as OPINIONS_PW_KEY } from "./opinions_D942HfyS.mjs";
// src/pages/api/opinions/moderate.js
var moderate_exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	POST: () => POST,
	prerender: () => false
});
async function readAllOpinions(db) {
	return ((await db.prepare(`SELECT id, user_id, author_name, author_avatar, content, status, created_at, reviewed_at
       FROM opinions
       ORDER BY created_at DESC
       LIMIT 200`).all()).results || []).map((r) => ({
		id: r.id,
		authorName: r.author_name,
		authorAvatar: r.author_avatar || "",
		content: r.content,
		status: r.status,
		createdAt: Number(r.created_at),
		reviewedAt: r.reviewed_at ? Number(r.reviewed_at) : null
	}));
}
async function GET({ request, locals }) {
	const db = getDb(locals);
	if (!db) return Response.json({
		ok: false,
		error: "Database not configured."
	}, { status: 503 });
	const storedHash = await getAdminPasswordHash(db);
	if (!storedHash) return Response.json({
		ok: true,
		hasPassword: false,
		unlocked: false,
		opinions: []
	});
	const provided = request.headers.get("x-admin-password") || "";
	if (!provided) return Response.json({
		ok: true,
		hasPassword: true,
		unlocked: false,
		opinions: []
	});
	if (await sha256Hex(provided) !== storedHash) return Response.json({
		ok: false,
		hasPassword: true,
		unlocked: false,
		error: "Invalid password."
	}, { status: 401 });
	const opinions = await readAllOpinions(db);
	return Response.json({
		ok: true,
		hasPassword: true,
		unlocked: true,
		opinions
	});
}
async function POST({ request, locals }) {
	const db = getDb(locals);
	if (!db) return Response.json({
		ok: false,
		error: "Database not configured."
	}, { status: 503 });
	let body = {};
	try {
		body = await request.json();
	} catch {
		return Response.json({
			ok: false,
			error: "Invalid JSON payload."
		}, { status: 400 });
	}
	await ensureOpinionsTables(db);
	const storedHash = await getAdminPasswordHash(db);
	const action = String(body.action || "");
	const password = String(body.password || "");
	if (action === "setup") {
		if (storedHash) return Response.json({
			ok: false,
			error: "Admin password is already configured."
		}, { status: 409 });
		if (password.length < 4) return Response.json({
			ok: false,
			error: "Password must be at least 4 characters."
		}, { status: 400 });
		const hash = await sha256Hex(password);
		await db.prepare(`INSERT INTO admin_settings (key, value, updated_at)
         VALUES (?1, ?2, ?3)
         ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at`).bind(OPINIONS_PW_KEY, hash, Date.now()).run();
		const opinions = await readAllOpinions(db);
		return Response.json({
			ok: true,
			hasPassword: true,
			unlocked: true,
			opinions
		});
	}
	if (!storedHash) return Response.json({
		ok: false,
		hasPassword: false,
		error: "Password not configured yet."
	}, { status: 400 });
	if (await sha256Hex(password) !== storedHash) return Response.json({
		ok: false,
		error: "Incorrect password."
	}, { status: 401 });
	if (action === "login") {
		const opinions = await readAllOpinions(db);
		return Response.json({
			ok: true,
			hasPassword: true,
			unlocked: true,
			opinions
		});
	}
	const opinionId = String(body.id || "").trim();
	if (!opinionId) return Response.json({
		ok: false,
		error: "Missing opinion id."
	}, { status: 400 });
	if (action === "approve" || action === "reject") {
		const nextStatus = action === "approve" ? "approved" : "rejected";
		await db.prepare(`UPDATE opinions SET status = ?1, reviewed_at = ?2 WHERE id = ?3`).bind(nextStatus, Date.now(), opinionId).run();
	} else if (action === "delete") await db.prepare(`DELETE FROM opinions WHERE id = ?1`).bind(opinionId).run();
	else return Response.json({
		ok: false,
		error: "Unknown action."
	}, { status: 400 });
	const opinions = await readAllOpinions(db);
	return Response.json({
		ok: true,
		hasPassword: true,
		unlocked: true,
		opinions
	});
}
// \0virtual:astro:page:src/pages/api/opinions/moderate@_@js
var page = () => moderate_exports;
export { page };
