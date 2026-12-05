import { t as ALL_TOPICS } from "./topics_B62Rf8Fi.mjs";
// src/lib/server/certificates.js
var TOTAL_COURSE_TOPICS = ALL_TOPICS.length || 18;
async function ensureCertificatesTable(db) {
	await db.prepare(`CREATE TABLE IF NOT EXISTS certificates (
        cert_id TEXT PRIMARY KEY,
        user_id TEXT UNIQUE NOT NULL,
        recipient_name TEXT NOT NULL,
        issued_at INTEGER NOT NULL,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      )`).run();
}
function generateCertId() {
	const bytes = /* @__PURE__ */ new Uint8Array(4);
	crypto.getRandomValues(bytes);
	const hex = Array.from(bytes).map((b) => b.toString(16).padStart(2, "0").toUpperCase()).join("");
	return `GA-2027-${hex.slice(0, 4)}-${hex.slice(4, 8)}`;
}
async function getUserCourseCompletionCount(db, userId) {
	const row = await db.prepare(`SELECT COUNT(DISTINCT tp.topic_slug) AS cnt
       FROM topic_progress tp
       INNER JOIN lesson_scores ls
         ON tp.user_id = ls.user_id AND tp.topic_slug = ls.topic_slug
       WHERE tp.user_id = ?1 AND (ls.score * 2) > ls.total_questions`).bind(userId).first();
	return Number(row?.cnt || 0);
}
async function getCertificateByUserId(db, userId) {
	await ensureCertificatesTable(db);
	const row = await db.prepare(`SELECT cert_id, user_id, recipient_name, issued_at
       FROM certificates
       WHERE user_id = ?1
       LIMIT 1`).bind(userId).first();
	if (!row) return null;
	return {
		certId: row.cert_id,
		userId: row.user_id,
		recipientName: row.recipient_name,
		issuedAt: Number(row.issued_at)
	};
}
async function getCertificateById(db, certId) {
	await ensureCertificatesTable(db);
	const normalized = String(certId || "").trim().toUpperCase();
	if (!normalized) return null;
	const row = await db.prepare(`SELECT cert_id, user_id, recipient_name, issued_at
       FROM certificates
       WHERE UPPER(cert_id) = ?1
       LIMIT 1`).bind(normalized).first();
	if (!row) return null;
	return {
		certId: row.cert_id,
		recipientName: row.recipient_name,
		issuedAt: Number(row.issued_at)
	};
}
export { getCertificateByUserId as a, getCertificateById as i, ensureCertificatesTable as n, getUserCourseCompletionCount as o, generateCertId as r, TOTAL_COURSE_TOPICS as t };
