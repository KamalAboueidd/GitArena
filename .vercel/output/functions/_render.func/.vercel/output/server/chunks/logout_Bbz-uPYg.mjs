import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { _ as sha256Hex, d as isSecureRequest, i as buildClearSessionCookie, l as getDb, m as parseCookies, r as SESSION_COOKIE_NAME } from "./auth_DlTvoy63.mjs";
// src/pages/api/auth/logout.js
var logout_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
async function POST({ request, locals }) {
	try {
		const db = getDb(locals);
		const token = parseCookies(request)[SESSION_COOKIE_NAME];
		if (db && token) {
			const tokenHash = await sha256Hex(token);
			await db.prepare(`DELETE FROM sessions WHERE token_hash = ?1`).bind(tokenHash).run();
		}
		return new Response(JSON.stringify({ ok: true }), {
			status: 200,
			headers: {
				"Content-Type": "application/json",
				"Set-Cookie": buildClearSessionCookie(isSecureRequest(request))
			}
		});
	} catch {
		return Response.json({ ok: false }, { status: 500 });
	}
}
// \0virtual:astro:page:src/pages/api/auth/logout@_@js
var page = () => logout_exports;
export { page };
