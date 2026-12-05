import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { d as isSecureRequest, s as generateRandomToken, u as getEnv } from "./auth_DlTvoy63.mjs";
// src/pages/api/auth/oauth/github.js
var github_exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	prerender: () => false
});
async function GET({ request, locals }) {
	const clientId = getEnv(locals, "GITHUB_CLIENT_ID", "");
	if (!clientId) return Response.redirect(new URL("/?auth_error=github_not_configured", request.url).toString(), 302);
	const returnTo = new URL(request.url).searchParams.get("next") || "/";
	const safeNext = returnTo.startsWith("/") && !returnTo.startsWith("//") ? returnTo : "/";
	const state = generateRandomToken().slice(0, 24);
	const redirectUri = new URL("/api/auth/oauth/github/callback", request.url).toString();
	const authUrl = new URL("https://github.com/login/oauth/authorize");
	authUrl.searchParams.set("client_id", clientId);
	authUrl.searchParams.set("redirect_uri", redirectUri);
	authUrl.searchParams.set("scope", "read:user user:email");
	authUrl.searchParams.set("state", state);
	const secureFlag = isSecureRequest(request) ? "; Secure" : "";
	const cookie = `gitarena_oauth_state=${encodeURIComponent(JSON.stringify({
		state,
		next: safeNext
	}))}; Path=/; HttpOnly; SameSite=Lax; Max-Age=600${secureFlag}`;
	return new Response(null, {
		status: 302,
		headers: {
			Location: authUrl.toString(),
			"Set-Cookie": cookie
		}
	});
}
// \0virtual:astro:page:src/pages/api/auth/oauth/github@_@js
var page = () => github_exports;
export { page };
