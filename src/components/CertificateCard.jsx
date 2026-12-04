import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Check, Copy, Download, Printer } from 'lucide-react';

function formatIssuedDate(timestamp) {
  const date = timestamp ? new Date(timestamp) : new Date();
  const month = date.toLocaleString('en-US', { month: 'short' }).toUpperCase();
  // User requested 2027 year branding on the certificate
  const year = Math.max(2027, date.getFullYear());
  return `${month} ${year}`;
}

function GitTreeSideSvg({ flip = false }) {
  return (
    <svg
      viewBox="0 0 64 260"
      className={`cert-side-tree ${flip ? 'is-flipped' : ''}`}
      fill="none"
      aria-hidden="true"
    >
      <path d="M32 16 V244" stroke="#CBC5B9" strokeWidth="2.5" />
      <path d="M32 54 C32 72, 14 78, 14 96 V164 C14 182, 32 188, 32 206" stroke="#CBC5B9" strokeWidth="2.5" />
      <path d="M32 82 C32 98, 50 104, 50 122 V146 C50 164, 32 170, 32 186" stroke="#CBC5B9" strokeWidth="2.5" />
      <circle cx="32" cy="18" r="5" fill="#FF5A36" />
      <circle cx="14" cy="112" r="4.5" fill="#FF5A36" />
      <circle cx="50" cy="134" r="5" fill="#FF5A36" />
      <circle cx="14" cy="156" r="4.5" fill="#FF5A36" />
      <circle cx="32" cy="218" r="4.5" fill="#FF5A36" />
      <circle cx="32" cy="244" r="5" fill="#FF5A36" />
    </svg>
  );
}

function GoldSealSvg() {
  return (
    <svg viewBox="0 0 140 140" className="cert-gold-seal" aria-label="Verified GitArena 2027 Seal">
      <defs>
        <linearGradient id="certGoldGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F5D77F" />
          <stop offset="50%" stopColor="#D4A63B" />
          <stop offset="100%" stopColor="#A67B1E" />
        </linearGradient>
        <path id="sealTopArc" d="M 28,70 A 42,42 0 1,1 112,70" />
        <path id="sealBottomArc" d="M 24,70 A 46,46 0 0,0 116,70" />
      </defs>

      {/* Serrated outer gold badge */}
      <g transform="translate(70,70)">
        {Array.from({ length: 24 }).map((_, i) => (
          <polygon
            key={i}
            points="-6,-64 0,-69 6,-64"
            fill="url(#certGoldGrad)"
            stroke="#7B5812"
            strokeWidth="0.8"
            transform={`rotate(${i * 15})`}
          />
        ))}
        <circle cx="0" cy="0" r="61" fill="url(#certGoldGrad)" stroke="#7B5812" strokeWidth="2" />
        <circle cx="0" cy="0" r="52" fill="#181818" stroke="#F3D37A" strokeWidth="1.5" />
        <circle cx="0" cy="0" r="32" fill="#222222" stroke="#D4A63B" strokeWidth="1.5" />
      </g>

      <text fill="#F6DC8C" fontSize="9.2" fontWeight="800" fontFamily="JetBrains Mono, monospace" letterSpacing="1.6">
        <textPath href="#sealTopArc" startOffset="50%" textAnchor="middle">
          VERIFIED · GITARENA
        </textPath>
      </text>
      <text fill="#F6DC8C" fontSize="9.2" fontWeight="800" fontFamily="JetBrains Mono, monospace" letterSpacing="1.8">
        <textPath href="#sealBottomArc" startOffset="50%" textAnchor="middle">
          GITARENA · 2027
        </textPath>
      </text>

      {/* Center Git Branch Icon */}
      <g transform="translate(53, 53) scale(1.42)" fill="none" stroke="#F6DC8C" strokeWidth="2.4" strokeLinecap="square">
        <circle cx="6" cy="6" r="2.7" />
        <circle cx="18" cy="8" r="2.7" />
        <circle cx="6" cy="18" r="2.7" />
        <path d="M6 9v6" />
        <path d="M6 15c0-4 12-1 12-4" />
      </g>
    </svg>
  );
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
      : `https://gitarena.kamalaboueid.workers.dev/verify/${certId}`);

  const issuedLabel = formatIssuedDate(issuedAt);

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(resolvedVerifyUrl, {
      width: 240,
      margin: 1,
      color: {
        dark: '#111111',
        light: '#FDFBF7',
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

      // 1. Archival cream background + subtle dot grid
      ctx.fillStyle = '#FDFBF7';
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = 'rgba(17, 17, 17, 0.08)';
      for (let x = 36; x < W - 20; x += 36) {
        for (let y = 36; y < H - 20; y += 36) {
          ctx.beginPath();
          ctx.arc(x, y, 1.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 2. Colored edge accents
      ctx.fillStyle = '#FF5A36';
      ctx.fillRect(46, 36, 460, 14);
      ctx.fillRect(46, H - 50, 260, 14);
      ctx.fillStyle = '#FFD166';
      ctx.fillRect(36, 200, 14, 340);
      ctx.fillStyle = '#22C55E';
      ctx.fillRect(W - 50, 620, 14, 684);
      ctx.fillRect(W - 310, H - 50, 260, 14);

      // 3. Double Neo-Brutalist Border
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = 10;
      ctx.strokeRect(50, 50, W - 100, H - 100);
      ctx.lineWidth = 4;
      ctx.strokeRect(72, 72, W - 144, H - 144);

      // 4. GitArena Brand Mark (top left)
      ctx.fillStyle = '#111111';
      ctx.fillRect(142, 134, 112, 112);
      ctx.fillStyle = '#FF5A36';
      ctx.fillRect(132, 124, 112, 112);
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = 6;
      ctx.strokeRect(132, 124, 112, 112);

      // GitArena SVG icon inside badge
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 8;
      ctx.lineCap = 'square';
      const ix = 148;
      const iy = 140;
      const sc = 3.3;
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

      ctx.fillStyle = '#111111';
      ctx.font = '800 60px "Space Grotesk", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('GitArena', 274, 178);
      ctx.font = '600 25px "JetBrains Mono", monospace';
      ctx.fillStyle = '#444444';
      ctx.fillText('OFFICIAL DEVELOPER CREDENTIAL', 276, 220);

      // Top right subtle git commit tag line
      ctx.textAlign = 'right';
      ctx.font = '700 24px "JetBrains Mono", monospace';
      ctx.fillStyle = '#222222';
      ctx.fillText('main  ──●──●──  tag: v1.0-graduate', W - 140, 186);

      // 5. Main Title + Coral Underline
      ctx.textAlign = 'center';
      ctx.fillStyle = '#FF5A36';
      ctx.fillRect(W / 2 - 580, 396, 1160, 26);

      ctx.fillStyle = '#111111';
      ctx.font = '800 108px "Space Grotesk", sans-serif';
      ctx.fillText('CERTIFICATE OF MASTERY', W / 2, 402);

      ctx.font = '700 32px "JetBrains Mono", monospace';
      ctx.fillStyle = '#222222';
      ctx.fillText('GIT, GITHUB & PRODUCTION WORKFLOW ENGINEERING', W / 2, 480);

      // 6. Recipient Name
      ctx.font = '600 26px "JetBrains Mono", monospace';
      ctx.fillStyle = '#555555';
      ctx.fillText('AWARDED TO', W / 2, 575);

      ctx.font = '700 96px "Playfair Display", Georgia, serif';
      ctx.fillStyle = '#111111';
      ctx.fillText(recipientName, W / 2, 682);

      ctx.strokeStyle = '#111111';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(W / 2 - 500, 720);
      ctx.lineTo(W / 2 + 500, 720);
      ctx.stroke();

      // 7. Course completion honor statement
      ctx.font = '500 31px "Space Grotesk", sans-serif';
      ctx.fillStyle = '#333333';
      ctx.fillText(
        'For successfully completing the GitArena Git & GitHub Engineering Curriculum,',
        W / 2,
        800
      );
      ctx.fillText(
        'mastering version control, branching, collaboration, and production workflows.',
        W / 2,
        848
      );

      // 8. Footer: Signature (left)
      ctx.textAlign = 'center';
      ctx.font = 'italic 600 58px "Dancing Script", cursive';
      ctx.fillStyle = '#111111';
      ctx.fillText('Kamal Abou Eid', 470, 1085);

      ctx.strokeStyle = '#111111';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(230, 1112);
      ctx.lineTo(710, 1112);
      ctx.stroke();

      ctx.font = '600 22px "JetBrains Mono", monospace';
      ctx.fillStyle = '#333333';
      ctx.fillText('Kamal Abou Eid — Co-Founder, GitArena', 470, 1154);

      // 9. Footer: Gold Seal (center)
      const sx = W / 2;
      const sy = 1095;
      const grad = ctx.createLinearGradient(sx - 110, sy - 110, sx + 110, sy + 110);
      grad.addColorStop(0, '#F5D77F');
      grad.addColorStop(0.5, '#D4A63B');
      grad.addColorStop(1, '#A67B1E');

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(sx, sy, 126, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 5;
      ctx.strokeStyle = '#7B5812';
      ctx.stroke();

      ctx.fillStyle = '#181818';
      ctx.beginPath();
      ctx.arc(sx, sy, 106, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#F3D37A';
      ctx.stroke();

      ctx.fillStyle = '#F6DC8C';
      ctx.font = '800 18px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('VERIFIED · GITARENA', sx, sy - 64);
      ctx.fillText('GITARENA · 2027', sx, sy + 78);

      // Seal inner branch icon
      ctx.strokeStyle = '#F6DC8C';
      ctx.lineWidth = 5;
      const gx = sx - 24;
      const gy = sy - 24;
      ctx.beginPath();
      ctx.arc(gx + 12, gy + 12, 5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(gx + 36, gy + 16, 5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(gx + 12, gy + 36, 5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(gx + 12, gy + 17);
      ctx.lineTo(gx + 12, gy + 31);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(gx + 12, gy + 31);
      ctx.bezierCurveTo(gx + 12, gy + 22, gx + 36, gy + 28, gx + 36, gy + 21);
      ctx.stroke();

      // 10. Footer: Cert ID & QR Code (right)
      ctx.textAlign = 'left';
      ctx.font = '700 24px "JetBrains Mono", monospace';
      ctx.fillStyle = '#222222';
      ctx.fillText(`CERT ID: ${certId}`, 1520, 1072);
      ctx.fillText(`ISSUED: ${issuedLabel}`, 1520, 1116);

      if (qrDataUrl) {
        const qrImg = new Image();
        qrImg.src = qrDataUrl;
        await new Promise((resolve) => {
          qrImg.onload = resolve;
          qrImg.onerror = resolve;
        });
        ctx.fillStyle = '#FDFBF7';
        ctx.fillRect(2020, 1000, 210, 210);
        ctx.strokeStyle = '#111111';
        ctx.lineWidth = 4;
        ctx.strokeRect(2020, 1000, 210, 210);
        ctx.drawImage(qrImg, 2030, 1010, 190, 190);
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
      <article className="cert-sheet bg-swiss-dots" aria-label={`GitArena Certificate of Mastery for ${recipientName}`}>
        {/* Decorative edge accents */}
        <span className="cert-edge cert-edge-top" aria-hidden="true" />
        <span className="cert-edge cert-edge-left" aria-hidden="true" />
        <span className="cert-edge cert-edge-right" aria-hidden="true" />
        <span className="cert-edge cert-edge-bottom-l" aria-hidden="true" />
        <span className="cert-edge cert-edge-bottom-r" aria-hidden="true" />

        <div className="cert-inner-frame">
          <GitTreeSideSvg />
          <GitTreeSideSvg flip />

          {/* Header */}
          <header className="cert-header">
            <div className="cert-brand">
              <span className="cert-brand-mark" aria-hidden="true">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.75" strokeLinecap="square">
                  <circle cx="6" cy="6" r="3" />
                  <circle cx="18" cy="8" r="3" />
                  <circle cx="6" cy="18" r="3" />
                  <path d="M6 9v6" />
                  <path d="M6 15c0-4 12-1 12-4" />
                </svg>
              </span>
              <div className="cert-brand-text">
                <div className="cert-brand-name">GitArena</div>
                <div className="cert-brand-sub">OFFICIAL DEVELOPER CREDENTIAL</div>
              </div>
            </div>

            <div className="cert-commit-line" aria-hidden="true">
              <span>main</span>
              <span className="cert-commit-dots">──●──●──</span>
              <span>tag: v1.0-graduate</span>
            </div>
          </header>

          {/* Main Body */}
          <div className="cert-body">
            <h1 className="cert-main-title">
              <span>CERTIFICATE OF MASTERY</span>
            </h1>
            <p className="cert-course-sub">GIT, GITHUB &amp; PRODUCTION WORKFLOW ENGINEERING</p>

            <div className="cert-awarded-label">AWARDED TO</div>
            <div className="cert-recipient-name">{recipientName}</div>
            <div className="cert-recipient-rule" aria-hidden="true" />

            <p className="cert-recognition-text">
              For successfully completing the GitArena Git &amp; GitHub Engineering Curriculum,
              mastering version control, branching, collaboration, and production workflows.
            </p>
          </div>

          {/* Footer */}
          <footer className="cert-footer">
            <div className="cert-sig-block">
              <div className="cert-sig-script">Kamal Abou Eid</div>
              <div className="cert-sig-line" />
              <div className="cert-sig-caption">Kamal Abou Eid — Co-Founder, GitArena</div>
            </div>

            <div className="cert-seal-wrap">
              <GoldSealSvg />
            </div>

            <div className="cert-verify-block">
              <div className="cert-verify-meta">
                <div>CERT ID: <strong>{certId}</strong></div>
                <div>ISSUED: <strong>{issuedLabel}</strong></div>
              </div>
              {qrDataUrl && (
                <a
                  href={resolvedVerifyUrl}
                  className="cert-qr-box"
                  title="Scan or click to verify certificate"
                >
                  <img src={qrDataUrl} alt={`QR verification code for ${certId}`} />
                </a>
              )}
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
            <span>{downloading ? 'Generating PNG...' : 'Download PNG'}</span>
          </button>

          <button
            type="button"
            className="brutal-btn brutal-btn-secondary"
            onClick={handlePrint}
          >
            <Printer size={16} strokeWidth={2.5} />
            <span>Print / Save PDF</span>
          </button>

          <button
            type="button"
            className="brutal-btn"
            onClick={handleCopyLink}
          >
            {copied ? <Check size={16} strokeWidth={2.5} /> : <Copy size={16} strokeWidth={2.5} />}
            <span>{copied ? 'Link Copied!' : 'Copy Verify Link'}</span>
          </button>
        </div>
      )}
    </div>
  );
}
