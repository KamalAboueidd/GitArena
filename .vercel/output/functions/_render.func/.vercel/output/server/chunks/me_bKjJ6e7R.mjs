import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { c as getAuthenticatedUser, l as getDb, u as getEnv } from "./auth_MSiIVBee.mjs";
// src/pages/api/auth/me.js
var me_exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	prerender: () => false
});
async function GET({ request, locals }) {
	const providers = {
		github: Boolean(getEnv(locals, "GITHUB_CLIENT_ID", "")),
		google: Boolean(getEnv(locals, "GOOGLE_CLIENT_ID", ""))
	};
	try {
		if (!getDb(locals)) return Response.json({
			authenticated: false,
			user: null,
			dbConfigured: false,
			providers
		});
		const user = await getAuthenticatedUser(request, locals);
		if (!user) return Response.json({
			authenticated: false,
			user: null,
			dbConfigured: true,
			providers
		});
		return Response.json({
			authenticated: true,
			user,
			dbConfigured: true,
			providers
		});
	} catch {
		return Response.json({
			authenticated: false,
			user: null,
			providers
		});
	}
}
// \0virtual:astro:page:src/pages/api/auth/me@_@js
var page = () => me_exports;
export { page };
