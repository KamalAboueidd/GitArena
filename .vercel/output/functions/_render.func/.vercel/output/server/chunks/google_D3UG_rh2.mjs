import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { d as isSecureRequest, s as generateRandomToken, u as getEnv } from "./auth_DlTvoy63.mjs";
// src/pages/api/auth/oauth/google.js
var google_exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	prerender: () => false
});
async function GET({ request, locals }) {
	const clientId = getEnv(locals, "GOOGLE_CLIENT_ID", "");
	if (!clientId) return Response.redirect(new URL("/?auth_error=google_not_configured", request.url).toString(), 302);
	const returnTo = new URL(request.url).searchParams.get("next") || "/";
	const safeNext = returnTo.startsWith("/") && !returnTo.startsWith("//") ? returnTo : "/";
	const state = generateRandomToken().slice(0, 24);
	const redirectUri = new URL("/api/auth/oauth/google/callback", request.url).toString();
	const authUrl = new URL("https://accounts.google.com/o/oauth2/v2/auth");
	authUrl.searchParams.set("client_id", clientId);
	authUrl.searchParams.set("redirect_uri", redirectUri);
	authUrl.searchParams.set("response_type", "code");
	authUrl.searchParams.set("scope", "openid email profile");
	authUrl.searchParams.set("state", state);
	authUrl.searchParams.set("prompt", "select_account");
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
// \0virtual:astro:page:src/pages/api/auth/oauth/google@_@js
var page = () => google_exports;
export { page };
