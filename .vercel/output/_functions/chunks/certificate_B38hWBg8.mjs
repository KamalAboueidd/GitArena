import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { c as getAuthenticatedUser, l as getDb } from "./auth_MSiIVBee.mjs";
import { a as getCertificateByUserId, n as ensureCertificatesTable, o as getUserCourseCompletionCount, r as generateCertId, t as TOTAL_COURSE_TOPICS } from "./certificates_CcbMg-m7.mjs";
// src/pages/api/certificate.js
var certificate_exports = /* @__PURE__ */ __exportAll({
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
	const user = await getAuthenticatedUser(request, locals);
	if (!user) return Response.json({
		ok: false,
		error: "Sign in required."
	}, { status: 401 });
	const [completedCount, certificate] = await Promise.all([getUserCourseCompletionCount(db, user.id), getCertificateByUserId(db, user.id)]);
	return Response.json({
		ok: true,
		completedCount,
		totalTopics: TOTAL_COURSE_TOPICS,
		eligible: completedCount >= TOTAL_COURSE_TOPICS,
		certificate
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
	const recipientName = String(body.recipientName || "").replace(/\s+/g, " ").trim();
	if (recipientName.length < 2 || recipientName.length > 80) return Response.json({
		ok: false,
		error: "Please enter a valid full name (2–80 characters)."
	}, { status: 400 });
	await ensureCertificatesTable(db);
	const completedCount = await getUserCourseCompletionCount(db, user.id);
	if (completedCount < TOTAL_COURSE_TOPICS) return Response.json({
		ok: false,
		error: `Complete all ${TOTAL_COURSE_TOPICS} lessons first (${completedCount}/${TOTAL_COURSE_TOPICS} completed).`
	}, { status: 403 });
	const existing = await getCertificateByUserId(db, user.id);
	if (existing) {
		await db.prepare(`UPDATE certificates SET recipient_name = ?1 WHERE user_id = ?2`).bind(recipientName, user.id).run();
		return Response.json({
			ok: true,
			certificate: {
				...existing,
				recipientName
			}
		});
	}
	const certId = generateCertId();
	const issuedAt = Date.now();
	await db.prepare(`INSERT INTO certificates (cert_id, user_id, recipient_name, issued_at)
       VALUES (?1, ?2, ?3, ?4)`).bind(certId, user.id, recipientName, issuedAt).run();
	return Response.json({
		ok: true,
		certificate: {
			certId,
			userId: user.id,
			recipientName,
			issuedAt
		}
	});
}
// \0virtual:astro:page:src/pages/api/certificate@_@js
var page = () => certificate_exports;
export { page };
