import { generateRandomToken, getEnv, isSecureRequest } from '../../../../lib/server/auth';

export const prerender = false;

export async function GET({ request, locals }) {
  const clientId = getEnv(locals, 'GOOGLE_CLIENT_ID', '');
  if (!clientId) {
    return Response.redirect(new URL('/?auth_error=google_not_configured', request.url).toString(), 302);
  }

  const url = new URL(request.url);
  const returnTo = url.searchParams.get('next') || '/';
  const safeNext = returnTo.startsWith('/') && !returnTo.startsWith('//') ? returnTo : '/';

  const state = generateRandomToken().slice(0, 24);
  const redirectUri = new URL('/api/auth/oauth/google/callback', request.url).toString();

  const authUrl = new URL('https://accounts.google.com/o/oauth2/v2/auth');
  authUrl.searchParams.set('client_id', clientId);
  authUrl.searchParams.set('redirect_uri', redirectUri);
  authUrl.searchParams.set('response_type', 'code');
  authUrl.searchParams.set('scope', 'openid email profile');
  authUrl.searchParams.set('state', state);
  authUrl.searchParams.set('prompt', 'select_account');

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
