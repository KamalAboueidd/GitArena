export const OPINIONS_PW_KEY = 'opinions_password_hash';

export async function ensureOpinionsTables(db) {
  await db
    .prepare(
      `CREATE TABLE IF NOT EXISTS opinions (
        id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL,
        author_name TEXT NOT NULL,
        author_avatar TEXT NOT NULL DEFAULT '',
        content TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'pending',
        created_at INTEGER NOT NULL,
        reviewed_at INTEGER,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      )`
    )
    .run();

  await db
    .prepare(
      `CREATE TABLE IF NOT EXISTS admin_settings (
        key TEXT PRIMARY KEY,
        value TEXT NOT NULL,
        updated_at INTEGER NOT NULL
      )`
    )
    .run();
}

export async function getAdminPasswordHash(db) {
  await ensureOpinionsTables(db);
  const row = await db
    .prepare(`SELECT value FROM admin_settings WHERE key = ?1 LIMIT 1`)
    .bind(OPINIONS_PW_KEY)
    .first();
  return row?.value || null;
}
