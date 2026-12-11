import { isAdminAuthenticated } from '../../../lib/server/admin-auth';
import { getDb, getEnv, isValidEmail } from '../../../lib/server/auth';

export const prerender = false;

function escapeHtml(raw) {
  return String(raw ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildNeoBrutalistArabicEmailHtml({ recipientName, headline, bodyText, ctaLabel, ctaUrl }) {
  const safeName = recipientName ? escapeHtml(recipientName) : 'صديقنا المطور';
  const safeHeadline = escapeHtml(headline);
  const safeCtaLabel = escapeHtml(ctaLabel || 'شاركنا رأيك على GitHub Discussions');
  const safeCtaUrl = escapeHtml(
    ctaUrl || 'https://github.com/KamalAboueidd/GitArena/discussions'
  );

  const paragraphsHtml = String(bodyText || '')
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map(
      (p) =>
        `<p style="margin:0 0 14px;font-size:15px;line-height:1.85;color:#27272A;">${escapeHtml(p).replace(/\n/g, '<br />')}</p>`
    )
    .join('');

  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${safeHeadline}</title>
</head>
<body style="margin:0;padding:28px 14px;background-color:#F6F4EE;font-family:'Segoe UI',Tahoma,Arial,sans-serif;direction:rtl;text-align:right;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:560px;background-color:#FFFDF8;border:2.5px solid #111111;border-radius:8px;box-shadow:6px 6px 0px #111111;overflow:hidden;">
          <!-- Top Accent Bar -->
          <tr>
            <td style="height:6px;background-color:#FF5A36;font-size:0;line-height:0;">&nbsp;</td>
          </tr>

          <!-- Header -->
          <tr>
            <td style="padding:20px 26px;background-color:#F6F2E8;border-bottom:2px solid #111111;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td align="right">
                    <span style="display:inline-block;padding:6px 14px;background-color:#FF5A36;color:#FFFFFF;border:2px solid #111111;border-radius:5px;font-weight:800;font-size:16px;letter-spacing:-0.3px;">
                      GitArena
                    </span>
                  </td>
                  <td align="left" style="font-family:monospace;font-size:12px;font-weight:700;color:#52525B;">
                    gitarena.kamaal.online
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Main Content -->
          <tr>
            <td style="padding:28px 26px 22px;">
              <div style="display:inline-block;margin-bottom:14px;padding:4px 10px;background-color:#FFD60A;color:#111111;border:1.5px solid #111111;border-radius:999px;font-size:12px;font-weight:800;">
                أهلاً ${safeName} 👋
              </div>

              <h1 style="margin:0 0 16px;font-size:22px;line-height:1.45;font-weight:900;color:#111111;">
                ${safeHeadline}
              </h1>

              ${paragraphsHtml}

              <!-- CTA Buttons -->
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin:24px 0 10px;">
                <tr>
                  <td style="padding-left:10px;padding-bottom:10px;">
                    <a href="${safeCtaUrl}" target="_blank" style="display:inline-block;padding:12px 22px;background-color:#FF5A36;color:#FFFFFF;text-decoration:none;font-weight:800;font-size:14px;border:2px solid #111111;border-radius:6px;box-shadow:3px 3px 0px #111111;">
                      ${safeCtaLabel} ←
                    </a>
                  </td>
                  <td style="padding-bottom:10px;">
                    <a href="https://gitarena.kamaal.online" target="_blank" style="display:inline-block;padding:12px 18px;background-color:#FFFDF8;color:#111111;text-decoration:none;font-weight:800;font-size:14px;border:2px solid #111111;border-radius:6px;box-shadow:3px 3px 0px #111111;">
                      افتح GitArena
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:16px 26px;background-color:#F6F2E8;border-top:2px solid #111111;font-size:12px;color:#52525B;line-height:1.6;">
              بنتعلم Git &amp; GitHub خطوة بخطوة وبالبلدي 🧡<br />
              <strong style="color:#111111;">Kamal Abou Eid</strong> — GitArena
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

async function sendViaBrevo({ apiKey, senderEmail, toEmail, subject, htmlContent }) {
  const res = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: {
      'api-key': apiKey,
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      sender: { name: 'GitArena', email: senderEmail },
      to: [{ email: toEmail }],
      subject,
      htmlContent,
    }),
  });
  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(`Brevo (${res.status}): ${errText.slice(0, 140)}`);
  }
}

export async function POST({ request, locals }) {
  const authed = await isAdminAuthenticated(request, locals);
  if (!authed) {
    return Response.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const brevoKey = getEnv(locals, 'BREVO_API_KEY', '');
  const brevoSender = getEnv(locals, 'BREVO_SENDER_EMAIL', '');
  if (!brevoKey || !brevoSender) {
    return Response.json(
      { ok: false, error: 'BREVO_API_KEY or BREVO_SENDER_EMAIL is not configured.' },
      { status: 503 }
    );
  }

  try {
    const body = await request.json().catch(() => ({}));
    const mode = body?.mode === 'all' ? 'all' : 'test';
    const subject = String(body?.subject || '').trim().slice(0, 160);
    const headline = String(body?.headline || subject).trim().slice(0, 160);
    const bodyText = String(body?.bodyText || '').trim().slice(0, 4000);
    const ctaLabel = String(body?.ctaLabel || 'شاركنا رأيك في Discussions').trim().slice(0, 80);
    const ctaUrl = String(
      body?.ctaUrl || 'https://github.com/KamalAboueidd/GitArena/discussions'
    ).trim();

    if (!subject || !bodyText) {
      return Response.json(
        { ok: false, error: 'Subject and message body are required.' },
        { status: 400 }
      );
    }

    let recipients = [];
    if (mode === 'test') {
      const testEmail = String(body?.testEmail || '').trim().toLowerCase();
      if (!isValidEmail(testEmail)) {
        return Response.json({ ok: false, error: 'Enter a valid test email address.' }, { status: 400 });
      }
      recipients = [{ email: testEmail, username: testEmail.split('@')[0] }];
    } else {
      const db = getDb(locals);
      if (!db) {
        return Response.json({ ok: false, error: 'Database not configured.' }, { status: 503 });
      }
      const res = await db.prepare(`SELECT email, username FROM users`).all();
      recipients = (res.results || []).filter((u) => u && isValidEmail(u.email));
    }

    let sent = 0;
    let failed = 0;
    const errors = [];

    for (const user of recipients) {
      const htmlContent = buildNeoBrutalistArabicEmailHtml({
        recipientName: user.username || '',
        headline,
        bodyText,
        ctaLabel,
        ctaUrl,
      });
      try {
        await sendViaBrevo({
          apiKey: brevoKey,
          senderEmail: brevoSender,
          toEmail: user.email,
          subject,
          htmlContent,
        });
        sent += 1;
      } catch (err) {
        failed += 1;
        errors.push(`${user.email}: ${err?.message || 'Failed'}`);
      }
    }

    return Response.json({
      ok: true,
      mode,
      total: recipients.length,
      sent,
      failed,
      errors: errors.slice(0, 5),
    });
  } catch (err) {
    return Response.json(
      { ok: false, error: err?.message || 'Failed to send emails.' },
      { status: 500 }
    );
  }
}
