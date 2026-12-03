import { generateRandomToken, getEnv, isSecureRequest } from '../../../../lib/server/auth';

export const prerender = false;

export async function GET({ request, locals }) {
  const clientId = getEnv(locals, 'GITHUB_CLIENT_ID', '');
  if (!clientId) {
    return Response.redirect(new URL('/?auth_error=github_not_configured', request.url).toString(), 302);
  }

  const url = new URL(request.url);
  const returnTo = url.searchParams.get('next') || '/';
  const safeNext = returnTo.startsWith('/') && !returnTo.startsWith('//') ? returnTo : '/';

  const state = generateRandomToken().slice(0, 24);
  const redirectUri = new URL('/api/auth/oauth/github/callback', request.url).toString();

  const authUrl = new URL('https://github.com/login/oauth/authorize');
  authUrl.searchParams.set('client_id', clientId);
  authUrl.searchParams.set('redirect_uri', redirectUri);
  authUrl.searchParams.set('scope', 'read:user user:email');
  authUrl.searchParams.set('state', state);

  const secureFlag = isSecureRequest(request) ? '; Secure' : '';
  const statePayload = encodeURIComponent(JSON.stringify({ state, next: safeNext }));
  const cookie = `gitarena_oauth_state=${statePayload}; Path=/; HttpOnly; SameSite=Lax; Max-Age=600${secureFlag}`;

  return new Response(null, {
    status: 302,
    headers: {
      Location: authUrl.toString(),
      'Set-Cookie': cookie,
    },
  });
}
