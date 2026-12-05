import { env } from 'cloudflare:workers';

export const SESSION_COOKIE_NAME = 'gitarena_session';
export const OTP_TTL_MS = 10 * 60 * 1000; // 10 minutes
export const OTP_COOLDOWN_MS = 60 * 1000; // 60 seconds rate limit
export const SESSION_TTL_SECONDS = 30 * 24 * 60 * 60; // 30 days

export function normalizeEmail(email) {
  return String(email || '').trim().toLowerCase();
}

export function isValidEmail(email) {
  const normalized = normalizeEmail(email);
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(normalized) && normalized.length <= 254;
}

export async function sha256Hex(value) {
  const data = new TextEncoder().encode(String(value));
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export function generateOtpCode() {
  const arr = new Uint32Array(1);
  crypto.getRandomValues(arr);
  return String(arr[0] % 1000000).padStart(6, '0');
}

export function generateRandomToken() {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export function parseCookies(request) {
  const header = request.headers.get('cookie') || '';
  const cookies = {};
  for (const part of header.split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (key) {
      try {
        cookies[key] = decodeURIComponent(val);
      } catch {
        cookies[key] = val;
      }
    }
  }
  return cookies;
}

export function isSecureRequest(request) {
  try {
    return new URL(request.url).protocol === 'https:';
  } catch {
    return true;
  }
}

export function buildSessionCookie(token, isSecure = true) {
  const parts = [
    `${SESSION_COOKIE_NAME}=${encodeURIComponent(token)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    `Max-Age=${SESSION_TTL_SECONDS}`,
  ];
  if (isSecure) parts.push('Secure');
  return parts.join('; ');
}

export function buildClearSessionCookie(isSecure = true) {
  const parts = [
    `${SESSION_COOKIE_NAME}=`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    'Max-Age=0',
  ];
  if (isSecure) parts.push('Secure');
  return parts.join('; ');
}

function createD1HttpClient({ accountId, databaseId, apiToken }) {
  const endpoint = `https://api.cloudflare.com/client/v4/accounts/${accountId}/d1/database/${databaseId}/query`;

  async function execQuery(sql, params) {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ sql, params }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.success) {
      const msg = data?.errors?.[0]?.message || `D1 HTTP error (${res.status})`;
      throw new Error(msg);
    }
    const firstResult = Array.isArray(data.result) ? data.result[0] : data.result;
    return {
      results: firstResult?.results || [],
      meta: firstResult?.meta || {},
      success: true,
    };
  }

  return {
    prepare(sql) {
      let boundParams = [];
      const stmt = {
        bind(...args) {
          boundParams = args;
          return stmt;
        },
        async all() {
          return execQuery(sql, boundParams);
        },
        async first() {
          const out = await execQuery(sql, boundParams);
          return out.results?.[0] || null;
        },
        async run() {
          return execQuery(sql, boundParams);
        },
      };
      return stmt;
    },
  };
}

export function getDb(_locals) {
  if (env?.DB) return env.DB;
  const accountId = process.env?.CF_ACCOUNT_ID;
  const databaseId = process.env?.CF_D1_DATABASE_ID;
  const apiToken = process.env?.CF_API_TOKEN;
  if (accountId && databaseId && apiToken) {
    return createD1HttpClient({ accountId, databaseId, apiToken });
  }
  return null;
}

export function getEnv(_locals, key, fallback = '') {
  return env?.[key] ?? process.env?.[key] ?? fallback;
}

export function sanitizeUsernameBase(email) {
  const local = normalizeEmail(email).split('@')[0] || 'dev';
  const cleaned = local.replace(/[^a-z0-9_-]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');
  return (cleaned || 'dev').slice(0, 28);
}

export async function ensureUniqueUsername(db, email) {
  const base = sanitizeUsernameBase(email);
  let candidate = base;
  for (let i = 0; i < 20; i++) {
    const existing = await db
      .prepare(`SELECT id FROM users WHERE username = ?1 LIMIT 1`)
      .bind(candidate)
      .first();
    if (!existing) return candidate;
    candidate = `${base.slice(0, 22)}-${i + 2}`;
  }
  return `${base.slice(0, 20)}-${generateRandomToken().slice(0, 6)}`;
}

export async function getAuthenticatedUser(request, locals) {
  const db = getDb(locals);
  if (!db) return null;

  const cookies = parseCookies(request);
  const token = cookies[SESSION_COOKIE_NAME];
  if (!token) return null;

  const tokenHash = await sha256Hex(token);
  const now = Date.now();

  const row = await db
    .prepare(
      `SELECT u.id, u.email, u.username, u.avatar_url, u.auth_provider, u.created_at, s.expires_at
       FROM sessions s
       JOIN users u ON u.id = s.user_id
       WHERE s.token_hash = ?1 AND s.expires_at > ?2
       LIMIT 1`
    )
    .bind(tokenHash, now)
    .first();

  if (!row) return null;

  let username = row.username;
  if (!username) {
    username = await ensureUniqueUsername(db, row.email);
    await db.prepare(`UPDATE users SET username = ?1 WHERE id = ?2`).bind(username, row.id).run();
  }

  return {
    id: row.id,
    email: row.email,
    username,
    avatarUrl: row.avatar_url || '',
    authProvider: row.auth_provider || 'email',
    createdAt: row.created_at,
  };
}

export function buildOtpEmailHtml({ code }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>GitArena Verification Code</title>
</head>
<body style="margin:0;padding:32px 16px;background-color:#FBF9F5;color:#111111;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Inter,Roboto,sans-serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:480px;margin:0 auto;">
    <tr>
      <td>
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#FFFFFF;border:2.5px solid #111111;border-radius:4px;box-shadow:4px 4px 0 #111111;">
          <tr>
            <td style="padding:20px 24px;border-bottom:2.5px solid #111111;background-color:#FBF9F5;">
              <span style="display:inline-block;background-color:#FF5A36;color:#FFFFFF;font-weight:800;font-size:15px;letter-spacing:-0.02em;padding:5px 11px;border:2px solid #111111;border-radius:3px;">
                GitArena
              </span>
            </td>
          </tr>
          <tr>
            <td style="padding:28px 24px 24px;">
              <h1 style="margin:0 0 10px;font-size:20px;line-height:1.3;font-weight:800;color:#111111;">
                Your sign-in verification code
              </h1>
              <p style="margin:0 0 22px;font-size:14px;line-height:1.6;color:#4B5563;">
                Enter this 6-digit code in GitArena to sync your Keep Notes, topic progress, and GitLabs scores across devices.
              </p>

              <div style="margin:0 0 22px;padding:16px 20px;background-color:#F4F0E8;border:2.5px solid #111111;border-radius:4px;text-align:center;">
                <span style="font-family:'JetBrains Mono',ui-monospace,SFMono-Regular,Menlo,monospace;font-size:30px;font-weight:800;letter-spacing:8px;color:#111111;">
                  ${code}
                </span>
              </div>

              <p style="margin:0;font-size:12.5px;line-height:1.6;color:#6B7280;">
                This code expires in <strong>10 minutes</strong>. If you didn't request this sign-in, you can ignore this email.
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding:14px 24px;border-top:2px solid #E5E0D5;background-color:#FBF9F5;font-size:12px;color:#6B7280;">
              GitArena — Interactive Git &amp; GitHub Reference
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export async function createUserSession(
  db,
  email,
  request,
  { provider = 'email', avatarUrl = '' } = {}
) {
  const normalized = normalizeEmail(email);
  const now = Date.now();

  let user = await db
    .prepare(`SELECT id, email, username, avatar_url, auth_provider, created_at FROM users WHERE email = ?1 LIMIT 1`)
    .bind(normalized)
    .first();

  if (!user) {
    const userId = crypto.randomUUID ? crypto.randomUUID() : generateRandomToken().slice(0, 32);
    const username = await ensureUniqueUsername(db, normalized);
    await db
      .prepare(
        `INSERT INTO users (id, email, username, avatar_url, auth_provider, created_at, last_login_at)
         VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?6)`
      )
      .bind(userId, normalized, username, avatarUrl || '', provider, now)
      .run();
    user = {
      id: userId,
      email: normalized,
      username,
      avatar_url: avatarUrl || '',
      auth_provider: provider,
      created_at: now,
    };
  } else {
    const nextUsername = user.username || (await ensureUniqueUsername(db, normalized));
    const nextAvatar = user.avatar_url || avatarUrl || '';
    await db
      .prepare(
        `UPDATE users
         SET last_login_at = ?1,
             username = ?2,
             avatar_url = ?3,
             auth_provider = ?4
         WHERE id = ?5`
      )
      .bind(now, nextUsername, nextAvatar, provider, user.id)
      .run();
    user = {
      ...user,
      username: nextUsername,
      avatar_url: nextAvatar,
      auth_provider: provider,
    };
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
  return {
    user: {
      id: user.id,
      email: user.email,
      username: user.username,
      avatarUrl: user.avatar_url || '',
      authProvider: user.auth_provider || provider,
    },
    cookie,
  };
}

export async function sendBrevoOtpEmail({ apiKey, senderEmail, senderName = 'GitArena', toEmail, code }) {
  if (!apiKey || !senderEmail) {
    return { ok: false, missingConfig: true };
  }

  const res = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: {
      'api-key': apiKey,
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      sender: { name: senderName, email: senderEmail },
      to: [{ email: toEmail }],
      subject: `${code} is your GitArena sign-in code`,
      htmlContent: buildOtpEmailHtml({ code }),
      textContent: `Your GitArena verification code is: ${code}\n\nThis code expires in 10 minutes. If you didn't request it, you can ignore this email.`,
    }),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    return { ok: false, status: res.status, error: errText };
  }

  return { ok: true };
}

export async function sendOtpEmail({ apiKey, fromEmail, toEmail, code }) {
  if (!apiKey) {
    return { ok: false, missingApiKey: true };
  }

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: fromEmail || 'GitArena <onboarding@resend.dev>',
      to: [toEmail],
      subject: `${code} is your GitArena sign-in code`,
      html: buildOtpEmailHtml({ code }),
      text: `Your GitArena verification code is: ${code}\n\nThis code expires in 10 minutes. If you didn't request it, you can ignore this email.`,
    }),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    return { ok: false, status: res.status, error: errText };
  }

  return { ok: true };
}
