import {
  buildClearSessionCookie,
  getDb,
  isSecureRequest,
  parseCookies,
  SESSION_COOKIE_NAME,
  sha256Hex,
} from '../../../lib/server/auth';

export const prerender = false;

export async function POST({ request, locals }) {
  try {
    const db = getDb(locals);
    const cookies = parseCookies(request);
    const token = cookies[SESSION_COOKIE_NAME];

    if (db && token) {
      const tokenHash = await sha256Hex(token);
      await db.prepare(`DELETE FROM sessions WHERE token_hash = ?1`).bind(tokenHash).run();
    }

    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Set-Cookie': buildClearSessionCookie(isSecureRequest(request)),
      },
    });
  } catch {
    return Response.json({ ok: false }, { status: 500 });
  }
}
