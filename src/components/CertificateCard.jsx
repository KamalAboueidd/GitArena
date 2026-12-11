import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Check, Copy, Download } from 'lucide-react';

function formatIssuedShort(timestamp) {
  const date = timestamp ? new Date(timestamp) : new Date();
  const month = date.toLocaleString('en-US', { month: 'short', timeZone: 'UTC' });
  const year = Math.max(2027, date.getUTCFullYear());
  return `${month} ${year}`;
}

function formatIssuedFull(timestamp) {
  const date = timestamp ? new Date(timestamp) : new Date();
  const month = date.toLocaleString('en-US', { month: 'long', timeZone: 'UTC' });
  const day = date.getUTCDate();
  const year = Math.max(2027, date.getUTCFullYear());
  return `${month} ${day}, ${year}`;
}

export default function CertificateCard({
  recipientName,
  certId,
  issuedAt,
  verifyUrl,
  showActions = true,
}) {
  const [qrDataUrl, setQrDataUrl] = useState('');
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const resolvedVerifyUrl =
    verifyUrl ||
    (typeof window !== 'undefined'
      ? `${window.location.origin}/verify/${certId}`
      : `https://gitarena.kamaal.online/verify/${certId}`);

  const shareText = `I just earned my Git, GitHub & Production Workflow Engineering certificate on GitArena!`;
  const xShareUrl = `https://x.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(resolvedVerifyUrl)}`;
  const linkedInShareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(resolvedVerifyUrl)}`;

  const issuedShort = formatIssuedShort(issuedAt);
  const issuedFull = formatIssuedFull(issuedAt);

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(resolvedVerifyUrl, {
      width: 240,
      margin: 1,
      color: {
        dark: '#1C1D1F',
        light: '#FFFFFF',
      },
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [resolvedVerifyUrl]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(resolvedVerifyUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore
    }
  };

  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  const handleDownloadPng = async () => {
    if (downloading) return;
    setDownloading(true);
    try {
      if (document.fonts?.ready) {
        await document.fonts.ready;
      }

      const W = 2400;
      const H = 1350;
      const canvas = document.createElement('canvas');
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext('2d');

      // 1. Clean Udemy-style crisp white background + subtle outer hairline
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = '#E5E7EB';
      ctx.lineWidth = 4;
      ctx.strokeRect(44, 44, W - 88, H - 88);

      // 2. Top-left: GitArena Icon + Wordmark
      const lx = 136;
      const ly = 122;
      ctx.fillStyle = '#FF5A36';
      ctx.beginPath();
      ctx.roundRect(lx, ly, 108, 108, 18);
      ctx.fill();

      // White git-branch icon inside rounded square
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 8.5;
      ctx.lineCap = 'square';
      const ix = lx + 15;
      const iy = ly + 15;
      const sc = 3.25;
      ctx.beginPath();
      ctx.arc(ix + 6 * sc, iy + 6 * sc, 3 * sc, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(ix + 18 * sc, iy + 8 * sc, 3 * sc, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(ix + 6 * sc, iy + 18 * sc, 3 * sc, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(ix + 6 * sc, iy + 9 * sc);
      ctx.lineTo(ix + 6 * sc, iy + 15 * sc);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(ix + 6 * sc, iy + 15 * sc);
      ctx.bezierCurveTo(
        ix + 6 * sc,
        iy + 11 * sc,
        ix + 18 * sc,
        iy + 14 * sc,
        ix + 18 * sc,
        iy + 11 * sc
      );
      ctx.stroke();

      ctx.fillStyle = '#1C1D1F';
      ctx.font = '800 66px "Space Grotesk", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('GitArena', lx + 138, ly + 74);

      // 3. Top-right metadata
      ctx.textAlign = 'right';
      ctx.font = '500 24px "JetBrains Mono", monospace';
      ctx.fillStyle = '#6A6F73';
      ctx.fillText(`Certificate no: ${certId}`, W - 136, 152);
      ctx.fillText(`Verify at: /verify/${certId}`, W - 136, 192);
      ctx.fillText(`Issued: ${issuedShort}`, W - 136, 232);

      // 4. Middle section (left-aligned, Udemy style)
      ctx.textAlign = 'left';
      ctx.font = '600 26px "Plus Jakarta Sans", sans-serif';
      ctx.fillStyle = '#6A6F73';
      ctx.fillText('CERTIFICATE OF COMPLETION', 136, 360);

      ctx.fillStyle = '#1C1D1F';
      ctx.font = '800 84px "Space Grotesk", sans-serif';
      ctx.fillText('Git, GitHub & Production', 136, 468);
      ctx.fillText('Workflow Engineering', 136, 562);

      // Completion Date line right under title (instead of Instructor)
      ctx.font = '500 28px "Plus Jakarta Sans", sans-serif';
      ctx.fillStyle = '#6A6F73';
      ctx.fillText('Completed on', 136, 636);
      const labelW = ctx.measureText('Completed on ').width;
      ctx.font = '700 28px "Plus Jakarta Sans", sans-serif';
      ctx.fillStyle = '#1C1D1F';
      ctx.fillText(issuedFull, 136 + labelW + 8, 636);

      // 5. Recipient Name
      ctx.font = '800 84px "Plus Jakarta Sans", sans-serif';
      ctx.fillStyle = '#1C1D1F';
      ctx.fillText(recipientName, 136, 845);

      // 6. Bottom-left: Signature & Credential
      ctx.font = 'italic 600 64px "Dancing Script", cursive';
      ctx.fillStyle = '#1C1D1F';
      ctx.fillText('Kamal Abou Eid', 136, 1045);

      ctx.strokeStyle = '#D1D7DC';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(136, 1072);
      ctx.lineTo(540, 1072);
      ctx.stroke();

      ctx.font = '600 25px "Plus Jakarta Sans", sans-serif';
      ctx.fillStyle = '#1C1D1F';
      ctx.fillText('Creator of GitArena', 136, 1122);
      ctx.font = '500 24px "Plus Jakarta Sans", sans-serif';
      ctx.fillStyle = '#6A6F73';
      ctx.fillText('Credential: Verified GitArena Course Graduate', 136, 1166);

      // 7. Bottom-right: QR Code
      if (qrDataUrl) {
        const qrImg = new Image();
        qrImg.src = qrDataUrl;
        await new Promise((resolve) => {
          qrImg.onload = resolve;
          qrImg.onerror = resolve;
        });
        const qx = W - 366;
        const qy = 928;
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(qx, qy, 230, 230);
        ctx.strokeStyle = '#D1D7DC';
        ctx.lineWidth = 3;
        ctx.strokeRect(qx, qy, 230, 230);
        ctx.drawImage(qrImg, qx + 14, qy + 14, 202, 202);

        ctx.textAlign = 'center';
        ctx.font = '500 22px "Plus Jakarta Sans", sans-serif';
        ctx.fillStyle = '#6A6F73';
        ctx.fillText('Scan to verify', qx + 115, qy + 266);
      }

      const link = document.createElement('a');
      link.download = `GitArena-Certificate-${certId}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="cert-showcase-wrap">
      <article
        className="cert-udemy-sheet"
        aria-label={`GitArena Certificate of Completion for ${recipientName}`}
      >
        <div className="cert-udemy-frame">
          {/* Top Row */}
          <header className="cert-udemy-header">
            <div className="cert-udemy-brand">
              <span className="cert-udemy-mark" aria-hidden="true">
                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.75"
                  strokeLinecap="square"
                >
                  <circle cx="6" cy="6" r="3" />
                  <circle cx="18" cy="8" r="3" />
                  <circle cx="6" cy="18" r="3" />
                  <path d="M6 9v6" />
                  <path d="M6 15c0-4 12-1 12-4" />
                </svg>
              </span>
              <span className="cert-udemy-brand-name">GitArena</span>
            </div>

            <div className="cert-udemy-meta">
              <div>Certificate no: <span>{certId}</span></div>
              <div>Verify at: <span>/verify/{certId}</span></div>
              <div>Issued: <span>{issuedShort}</span></div>
            </div>
          </header>

          {/* Course Title & Completion Date */}
          <div className="cert-udemy-body">
            <div className="cert-udemy-kicker">CERTIFICATE OF COMPLETION</div>
            <h1 className="cert-udemy-title">
              Git, GitHub &amp; Production Workflow Engineering
            </h1>
            <div className="cert-udemy-date-line">
              <span className="cert-udemy-date-label">Completed on</span>{' '}
              <strong className="cert-udemy-date-val">{issuedFull}</strong>
            </div>

            <div className="cert-udemy-recipient">{recipientName}</div>
          </div>

          {/* Bottom Row: Signature + QR */}
          <footer className="cert-udemy-footer">
            <div className="cert-udemy-sig-block">
              <div className="cert-udemy-sig-script">Kamal Abou Eid</div>
              <div className="cert-udemy-sig-line" />
              <div className="cert-udemy-sig-name">Creator of GitArena</div>
              <div className="cert-udemy-credential">
                Credential: Verified GitArena Course Graduate
              </div>
            </div>

            <div className="cert-udemy-qr-wrap">
              {qrDataUrl && (
                <a
                  href={resolvedVerifyUrl}
                  className="cert-udemy-qr-box"
                  title="Scan or click to verify certificate"
                >
                  <img src={qrDataUrl} alt={`QR verification code for ${certId}`} />
                </a>
              )}
              <span className="cert-udemy-qr-caption">Scan to verify</span>
            </div>
          </footer>
        </div>
      </article>

      {showActions && (
        <div className="cert-actions-bar no-print">
          <button
            type="button"
            className="brutal-btn brutal-btn-primary"
            onClick={handleDownloadPng}
            disabled={downloading}
          >
            <Download size={16} strokeWidth={2.5} />
            <span>{downloading ? 'Downloading...' : 'Download'}</span>
          </button>

          <button type="button" className="brutal-btn" onClick={handleCopyLink}>
            {copied ? <Check size={16} strokeWidth={2.5} /> : <Copy size={16} strokeWidth={2.5} />}
            <span>{copied ? 'Link Copied!' : 'Copy Verify Link'}</span>
          </button>

          <a
            href={xShareUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="brutal-btn"
            aria-label="Share certificate on X"
          >
            <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
            <span>Share on X</span>
          </a>

          <a
            href={linkedInShareUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="brutal-btn"
            aria-label="Share certificate on LinkedIn"
          >
            <svg viewBox="0 0 24 24" width="15" height="15" fill="#0A66C2" aria-hidden="true">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
            <span>Share on LinkedIn</span>
          </a>
        </div>
      )}
    </div>
  );
}
