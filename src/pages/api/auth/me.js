import { getAuthenticatedUser, getDb, getEnv } from '../../../lib/server/auth';

export const prerender = false;

export async function GET({ request, locals }) {
  const providers = {
    github: Boolean(getEnv(locals, 'GITHUB_CLIENT_ID', '')),
    google: Boolean(getEnv(locals, 'GOOGLE_CLIENT_ID', '')),
  };

  try {
    const db = getDb(locals);
    if (!db) {
      return Response.json({ authenticated: false, user: null, dbConfigured: false, providers });
    }
    const user = await getAuthenticatedUser(request, locals);
    if (!user) {
      return Response.json({ authenticated: false, user: null, dbConfigured: true, providers });
    }
    return Response.json({ authenticated: true, user, dbConfigured: true, providers });
  } catch {
    return Response.json({ authenticated: false, user: null, providers });
  }
}
