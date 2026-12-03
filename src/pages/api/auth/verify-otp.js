import {
  buildSessionCookie,
  generateRandomToken,
  getDb,
  isSecureRequest,
  isValidEmail,
  normalizeEmail,
  SESSION_TTL_SECONDS,
  sha256Hex,
} from '../../../lib/server/auth';

export const prerender = false;

export async function POST({ request, locals }) {
  try {
    const body = await request.json().catch(() => ({}));
    const email = normalizeEmail(body?.email);
    const code = String(body?.code || '').trim();

    if (!isValidEmail(email)) {
      return Response.json({ ok: false, error: 'Invalid email address.' }, { status: 400 });
    }
    if (!/^\d{6}$/.test(code)) {
      return Response.json({ ok: false, error: 'Enter the 6-digit verification code.' }, { status: 400 });
    }

    const db = getDb(locals);
    if (!db) {
      return Response.json(
        { ok: false, error: 'Cloudflare D1 database binding (DB) is not configured yet.' },
        { status: 503 }
      );
    }

    const now = Date.now();
    const otpRow = await db
      .prepare(
        `SELECT id, code_hash, expires_at, attempts, used
         FROM otp_codes
         WHERE email = ?1 AND used = 0 AND expires_at > ?2
         ORDER BY created_at DESC
         LIMIT 1`
      )
      .bind(email, now)
      .first();

    if (!otpRow) {
      return Response.json(
        { ok: false, error: 'Code expired or not found. Please request a new code.' },
        { status: 401 }
      );
    }

    if (otpRow.attempts >= 5) {
      await db.prepare(`UPDATE otp_codes SET used = 1 WHERE id = ?1`).bind(otpRow.id).run();
      return Response.json(
        { ok: false, error: 'Too many invalid attempts. Please request a new code.' },
        { status: 429 }
      );
    }

    const submittedHash = await sha256Hex(`${email}:${code}`);
    if (submittedHash !== otpRow.code_hash) {
      await db
        .prepare(`UPDATE otp_codes SET attempts = attempts + 1 WHERE id = ?1`)
        .bind(otpRow.id)
        .run();
      return Response.json({ ok: false, error: 'Incorrect verification code.' }, { status: 401 });
    }

    await db.prepare(`UPDATE otp_codes SET used = 1 WHERE id = ?1`).bind(otpRow.id).run();

    let user = await db
      .prepare(`SELECT id, email, created_at FROM users WHERE email = ?1 LIMIT 1`)
      .bind(email)
      .first();

    if (!user) {
      const userId = crypto.randomUUID ? crypto.randomUUID() : generateRandomToken().slice(0, 32);
      await db
        .prepare(`INSERT INTO users (id, email, created_at, last_login_at) VALUES (?1, ?2, ?3, ?3)`)
        .bind(userId, email, now)
        .run();
      user = { id: userId, email, created_at: now };
    } else {
      await db.prepare(`UPDATE users SET last_login_at = ?1 WHERE id = ?2`).bind(now, user.id).run();
    }

    const sessionToken = generateRandomToken();
    const tokenHash = await sha256Hex(sessionToken);
    const expiresAt = now + SESSION_TTL_SECONDS * 1000;

    await db
      .prepare(
        `INSERT INTO sessions (token_hash, user_id, expires_at, created_at)
         VALUES (?1, ?2, ?3, ?4)`
      )
      .bind(tokenHash, user.id, expiresAt, now)
      .run();

    const cookie = buildSessionCookie(sessionToken, isSecureRequest(request));

    return new Response(
      JSON.stringify({
        ok: true,
        user: { id: user.id, email: user.email },
      }),
      {
        status: 200,
        headers: {
          'Content-Type': 'application/json',
          'Set-Cookie': cookie,
        },
      }
    );
  } catch {
    return Response.json({ ok: false, error: 'Verification failed. Please try again.' }, { status: 500 });
  }
}
