// src/lib/server/opinions.js
var OPINIONS_PW_KEY = "opinions_password_hash";
async function ensureOpinionsTables(db) {
	await db.prepare(`CREATE TABLE IF NOT EXISTS opinions (
        id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL,
        author_name TEXT NOT NULL,
        author_avatar TEXT NOT NULL DEFAULT '',
        content TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'pending',
        created_at INTEGER NOT NULL,
        reviewed_at INTEGER,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      )`).run();
	await db.prepare(`CREATE TABLE IF NOT EXISTS admin_settings (
        key TEXT PRIMARY KEY,
        value TEXT NOT NULL,
        updated_at INTEGER NOT NULL
      )`).run();
}
async function getAdminPasswordHash(db) {
	await ensureOpinionsTables(db);
	return (await db.prepare(`SELECT value FROM admin_settings WHERE key = ?1 LIMIT 1`).bind("opinions_password_hash").first())?.value || null;
}
export { ensureOpinionsTables as n, getAdminPasswordHash as r, OPINIONS_PW_KEY as t };
