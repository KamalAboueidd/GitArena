import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { a as createUserSession, d as isSecureRequest, l as getDb, m as parseCookies, u as getEnv } from "./auth_DlTvoy63.mjs";
// src/pages/api/auth/oauth/google/callback.js
var callback_exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	prerender: () => false
});
async function GET({ request, locals }) {
	const url = new URL(request.url);
	const code = url.searchParams.get("code") || "";
	const returnedState = url.searchParams.get("state") || "";
	const cookies = parseCookies(request);
	let saved = {
		state: "",
		next: "/"
	};
	try {
		saved = JSON.parse(cookies.gitarena_oauth_state || "{}");
	} catch {
		saved = {
			state: "",
			next: "/"
		};
	}
	const safeNext = saved.next && saved.next.startsWith("/") && !saved.next.startsWith("//") ? saved.next : "/";
	const clearStateCookie = `gitarena_oauth_state=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${isSecureRequest(request) ? "; Secure" : ""}`;
	if (!code || !returnedState || returnedState !== saved.state) return new Response(null, {
		status: 302,
		headers: {
			Location: new URL(`${safeNext}?auth_error=oauth_state`, request.url).toString(),
			"Set-Cookie": clearStateCookie
		}
	});
	const clientId = getEnv(locals, "GOOGLE_CLIENT_ID", "");
	const clientSecret = getEnv(locals, "GOOGLE_CLIENT_SECRET", "");
	const db = getDb(locals);
	if (!clientId || !clientSecret || !db) return new Response(null, {
		status: 302,
		headers: {
			Location: new URL(`${safeNext}?auth_error=google_not_configured`, request.url).toString(),
			"Set-Cookie": clearStateCookie
		}
	});
	try {
		const accessToken = (await (await fetch("https://oauth2.googleapis.com/token", {
			method: "POST",
			headers: { "Content-Type": "application/x-www-form-urlencoded" },
			body: new URLSearchParams({
				client_id: clientId,
				client_secret: clientSecret,
				code,
				grant_type: "authorization_code",
				redirect_uri: new URL("/api/auth/oauth/google/callback", request.url).toString()
			})
		})).json().catch(() => ({}))).access_token;
		if (!accessToken) return new Response(null, {
			status: 302,
			headers: {
				Location: new URL(`${safeNext}?auth_error=google_token`, request.url).toString(),
				"Set-Cookie": clearStateCookie
			}
		});
		const profile = await (await fetch("https://www.googleapis.com/oauth2/v2/userinfo", { headers: { Authorization: `Bearer ${accessToken}` } })).json().catch(() => ({}));
		if (!profile?.email) return new Response(null, {
			status: 302,
			headers: {
				Location: new URL(`${safeNext}?auth_error=google_email`, request.url).toString(),
				"Set-Cookie": clearStateCookie
			}
		});
		const { cookie } = await createUserSession(db, profile.email, request, {
			provider: "google",
			avatarUrl: typeof profile.picture === "string" ? profile.picture : ""
		});
		const headers = new Headers();
		headers.set("Location", new URL(safeNext, request.url).toString());
		headers.append("Set-Cookie", clearStateCookie);
		headers.append("Set-Cookie", cookie);
		return new Response(null, {
			status: 302,
			headers
		});
	} catch {
		return new Response(null, {
			status: 302,
			headers: {
				Location: new URL(`${safeNext}?auth_error=google_failed`, request.url).toString(),
				"Set-Cookie": clearStateCookie
			}
		});
	}
}
// \0virtual:astro:page:src/pages/api/auth/oauth/google/callback@_@js
var page = () => callback_exports;
export { page };
