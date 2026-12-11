import { getEnv, parseCookies, sha256Hex } from './auth';

export const ADMIN_COOKIE_NAME = 'ga_admin_session';
const DEFAULT_ADMIN_PASSWORD = 'GitArena@Kamal#2026!';
const ADMIN_SESSION_TTL_SECONDS = 7 * 24 * 60 * 60; // 7 days

export function getExpectedAdminPassword(locals) {
  const envPass = String(getEnv(locals, 'ADMIN_DASHBOARD_PASSWORD', '') || '').trim();
  return envPass || DEFAULT_ADMIN_PASSWORD;
}

export async function computeAdminSessionToken(password) {
  return sha256Hex(`gitarena-admin-hq-v1::${password}`);
}

export async function isAdminAuthenticated(request, locals) {
  const cookies = parseCookies(request);
  const token = cookies[ADMIN_COOKIE_NAME];
  if (!token) return false;
  const expected = await computeAdminSessionToken(getExpectedAdminPassword(locals));
  return token === expected;
}

export function buildAdminCookie(token, isSecure = true) {
  const parts = [
    `${ADMIN_COOKIE_NAME}=${encodeURIComponent(token)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    `Max-Age=${ADMIN_SESSION_TTL_SECONDS}`,
  ];
  if (isSecure) parts.push('Secure');
  return parts.join('; ');
}

export function buildClearAdminCookie(isSecure = true) {
  const parts = [
    `${ADMIN_COOKIE_NAME}=`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    'Max-Age=0',
  ];
  if (isSecure) parts.push('Secure');
  return parts.join('; ');
}
