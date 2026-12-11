import {
  buildAdminCookie,
  computeAdminSessionToken,
  getExpectedAdminPassword,
} from '../../../lib/server/admin-auth';
import { isSecureRequest } from '../../../lib/server/auth';

export const prerender = false;

export async function POST({ request, locals }) {
  try {
    const body = await request.json().catch(() => ({}));
    const password = String(body?.password || '');
    const expected = getExpectedAdminPassword(locals);

    if (!password || password !== expected) {
      return Response.json({ ok: false, error: 'Incorrect admin password.' }, { status: 401 });
    }

    const token = await computeAdminSessionToken(expected);
    const cookie = buildAdminCookie(token, isSecureRequest(request));

    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Set-Cookie': cookie,
      },
    });
  } catch {
    return Response.json({ ok: false, error: 'Login failed.' }, { status: 500 });
  }
}
