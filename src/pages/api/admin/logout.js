import { buildClearAdminCookie } from '../../../lib/server/admin-auth';
import { isSecureRequest } from '../../../lib/server/auth';

export const prerender = false;

export async function POST({ request }) {
  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
      'Set-Cookie': buildClearAdminCookie(isSecureRequest(request)),
    },
  });
}
