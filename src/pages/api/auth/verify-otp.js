import {
  createUserSession,
  getDb,
  isValidEmail,
  normalizeEmail,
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

    const { user, cookie } = await createUserSession(db, email, request, {
      provider: 'email',
    });

    return new Response(
      JSON.stringify({
        ok: true,
        user,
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
