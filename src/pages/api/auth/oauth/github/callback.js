import {
  createUserSession,
  getDb,
  getEnv,
  isSecureRequest,
  parseCookies,
} from '../../../../../lib/server/auth';

export const prerender = false;

export async function GET({ request, locals }) {
  const url = new URL(request.url);
  const code = url.searchParams.get('code') || '';
  const returnedState = url.searchParams.get('state') || '';

  const cookies = parseCookies(request);
  let saved = { state: '', next: '/' };
  try {
    saved = JSON.parse(cookies.gitarena_oauth_state || '{}');
  } catch {
    saved = { state: '', next: '/' };
  }

  const safeNext = saved.next && saved.next.startsWith('/') && !saved.next.startsWith('//') ? saved.next : '/';
  const clearStateCookie = `gitarena_oauth_state=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${
    isSecureRequest(request) ? '; Secure' : ''
  }`;

  if (!code || !returnedState || returnedState !== saved.state) {
    return new Response(null, {
      status: 302,
      headers: {
        Location: new URL(`${safeNext}?auth_error=oauth_state`, request.url).toString(),
        'Set-Cookie': clearStateCookie,
      },
    });
  }

  const clientId = getEnv(locals, 'GITHUB_CLIENT_ID', '');
  const clientSecret = getEnv(locals, 'GITHUB_CLIENT_SECRET', '');
  const db = getDb(locals);

  if (!clientId || !clientSecret || !db) {
    return new Response(null, {
      status: 302,
      headers: {
        Location: new URL(`${safeNext}?auth_error=github_not_configured`, request.url).toString(),
        'Set-Cookie': clearStateCookie,
      },
    });
  }

  try {
    const tokenRes = await fetch('https://github.com/login/oauth/access_token', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        client_id: clientId,
        client_secret: clientSecret,
        code,
        redirect_uri: new URL('/api/auth/oauth/github/callback', request.url).toString(),
      }),
    });

    const tokenData = await tokenRes.json().catch(() => ({}));
    const accessToken = tokenData.access_token;
    if (!accessToken) {
      return new Response(null, {
        status: 302,
        headers: {
          Location: new URL(`${safeNext}?auth_error=github_token`, request.url).toString(),
          'Set-Cookie': clearStateCookie,
        },
      });
    }

    const [emailsRes, userProfileRes] = await Promise.all([
      fetch('https://api.github.com/user/emails', {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          Accept: 'application/vnd.github+json',
          'User-Agent': 'GitArena-App',
        },
      }),
      fetch('https://api.github.com/user', {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          Accept: 'application/vnd.github+json',
          'User-Agent': 'GitArena-App',
        },
      }),
    ]);

    const emails = await emailsRes.json().catch(() => []);
    const ghProfile = await userProfileRes.json().catch(() => ({}));
    const primary = Array.isArray(emails)
      ? emails.find((e) => e.primary && e.verified) || emails.find((e) => e.verified) || emails[0]
      : null;

    if (!primary?.email) {
      return new Response(null, {
        status: 302,
        headers: {
          Location: new URL(`${safeNext}?auth_error=github_email`, request.url).toString(),
          'Set-Cookie': clearStateCookie,
        },
      });
    }

    const { cookie } = await createUserSession(db, primary.email, request, {
      provider: 'github',
      avatarUrl: typeof ghProfile?.avatar_url === 'string' ? ghProfile.avatar_url : '',
    });
    const headers = new Headers();
    headers.set('Location', new URL(safeNext, request.url).toString());
    headers.append('Set-Cookie', clearStateCookie);
    headers.append('Set-Cookie', cookie);

    return new Response(null, { status: 302, headers });
  } catch {
    return new Response(null, {
      status: 302,
      headers: {
        Location: new URL(`${safeNext}?auth_error=github_failed`, request.url).toString(),
        'Set-Cookie': clearStateCookie,
      },
    });
  }
}
