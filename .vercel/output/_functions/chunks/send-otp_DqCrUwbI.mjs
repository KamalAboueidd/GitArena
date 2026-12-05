import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { _ as sha256Hex, f as isValidEmail, g as sendOtpEmail, h as sendBrevoOtpEmail, l as getDb, n as OTP_TTL_MS, o as generateOtpCode, p as normalizeEmail, s as generateRandomToken, t as OTP_COOLDOWN_MS, u as getEnv } from "./auth_MSiIVBee.mjs";
// src/pages/api/auth/send-otp.js
var send_otp_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
async function POST({ request, locals }) {
	try {
		const body = await request.json().catch(() => ({}));
		const email = normalizeEmail(body?.email);
		if (!isValidEmail(email)) return Response.json({
			ok: false,
			error: "Please enter a valid email address."
		}, { status: 400 });
		const db = getDb(locals);
		if (!db) return Response.json({
			ok: false,
			error: "Cloudflare D1 database binding (DB) is not configured yet."
		}, { status: 503 });
		const now = Date.now();
		const recent = await db.prepare(`SELECT created_at FROM otp_codes
         WHERE email = ?1
         ORDER BY created_at DESC
         LIMIT 1`).bind(email).first();
		if (recent && now - recent.created_at < 6e4) {
			const retryAfterSeconds = Math.ceil((OTP_COOLDOWN_MS - (now - recent.created_at)) / 1e3);
			return Response.json({
				ok: false,
				error: `Please wait ${retryAfterSeconds}s before requesting another code.`,
				retryAfterSeconds
			}, { status: 429 });
		}
		const code = generateOtpCode();
		const codeHash = await sha256Hex(`${email}:${code}`);
		const otpId = generateRandomToken().slice(0, 24);
		await db.prepare(`INSERT INTO otp_codes (id, email, code_hash, expires_at, created_at, attempts, used)
         VALUES (?1, ?2, ?3, ?4, ?5, 0, 0)`).bind(otpId, email, codeHash, now + OTP_TTL_MS, now).run();
		const brevoKey = getEnv(locals, "BREVO_API_KEY", "");
		const brevoSender = getEnv(locals, "BREVO_SENDER_EMAIL", "");
		const resendKey = getEnv(locals, "RESEND_API_KEY", "");
		const fromEmail = getEnv(locals, "RESEND_FROM_EMAIL", "GitArena <onboarding@resend.dev>");
		let emailResult = {
			ok: false,
			missingApiKey: true
		};
		if (brevoKey && brevoSender) emailResult = await sendBrevoOtpEmail({
			apiKey: brevoKey,
			senderEmail: brevoSender,
			toEmail: email,
			code
		});
		else if (resendKey) emailResult = await sendOtpEmail({
			apiKey: resendKey,
			fromEmail,
			toEmail: email,
			code
		});
		if (!emailResult.ok) {
			emailResult.missingApiKey;
			return Response.json({
				ok: false,
				error: "Could not send verification email right now. Please try again shortly."
			}, { status: 502 });
		}
		return Response.json({
			ok: true,
			message: "Verification code sent to your email."
		});
	} catch {
		return Response.json({
			ok: false,
			error: "Unexpected error while sending code."
		}, { status: 500 });
	}
}
// \0virtual:astro:page:src/pages/api/auth/send-otp@_@js
var page = () => send_otp_exports;
export { page };
