import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { c as getAuthenticatedUser, l as getDb } from "./auth_DlTvoy63.mjs";
// src/pages/api/profile/avatar.js
var avatar_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
async function POST({ request, locals }) {
	try {
		const db = getDb(locals);
		if (!db) return Response.json({
			ok: false,
			error: "Database not configured."
		}, { status: 503 });
		const user = await getAuthenticatedUser(request, locals);
		if (!user) return Response.json({
			ok: false,
			error: "Unauthorized"
		}, { status: 401 });
		const body = await request.json().catch(() => ({}));
		const avatarUrl = typeof body?.avatarUrl === "string" ? body.avatarUrl.trim() : "";
		if (avatarUrl && !avatarUrl.startsWith("data:image/") && !avatarUrl.startsWith("https://")) return Response.json({
			ok: false,
			error: "Invalid avatar format."
		}, { status: 400 });
		if (avatarUrl.length > 22e4) return Response.json({
			ok: false,
			error: "Avatar image is too large."
		}, { status: 400 });
		await db.prepare(`UPDATE users SET avatar_url = ?1 WHERE id = ?2`).bind(avatarUrl, user.id).run();
		return Response.json({
			ok: true,
			user: {
				...user,
				avatarUrl
			}
		});
	} catch {
		return Response.json({
			ok: false,
			error: "Failed to update avatar."
		}, { status: 500 });
	}
}
// \0virtual:astro:page:src/pages/api/profile/avatar@_@js
var page = () => avatar_exports;
export { page };
