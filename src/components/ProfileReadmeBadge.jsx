import { useMemo, useState } from 'react';
import { Check, Code2, Copy, Moon, Sun } from 'lucide-react';
import { renderGitArenaBadgeSvg } from '../lib/badge-svg';
import '../styles/profile-badge.css';

export default function ProfileReadmeBadge({
  username = '',
  lessonsDone = 0,
  totalLessons = 24,
  challengesSolved = 0,
  totalChallenges = 85,
  rankLabel = 'Rookie',
}) {
  const [theme, setTheme] = useState('dark');
  const [copied, setCopied] = useState(false);

  const handle = username || 'your-username';
  const badgeUrl = `https://gitarena.kamaal.online/api/badge/${encodeURIComponent(handle)}.svg?theme=${theme}`;
  const profileUrl = `https://gitarena.kamaal.online/profile/${encodeURIComponent(handle)}`;
  const embedCode = `<a href="${profileUrl}"><img src="${badgeUrl}" alt="GitArena Stats" /></a>`;

  const previewSvg = useMemo(
    () =>
      renderGitArenaBadgeSvg({
        username: handle,
        lessonsDone,
        totalLessons,
        challengesSolved,
        totalChallenges,
        rankLabel,
        theme,
      }),
    [handle, lessonsDone, totalLessons, challengesSolved, totalChallenges, rankLabel, theme]
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(embedCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <section className="brutal-card pf-section-card prb-section">
      <div className="pf-section-head prb-head">
        <div>
          <div className="prb-title-row">
            <h2>GitHub README Stats Badge</h2>
            <span className="prb-live-pill">LIVE SVG</span>
          </div>
          <p>
            Embed your live GitArena rank, lessons, and GitLabs progress right in your GitHub profile README.
          </p>
        </div>

        <div className="prb-theme-toggle" role="group" aria-label="Badge theme">
          <button
            type="button"
            className={`prb-theme-btn ${theme === 'dark' ? 'is-active' : ''}`}
            onClick={() => setTheme('dark')}
          >
            <Moon size={14} strokeWidth={2.5} />
            <span>GitHub Dark</span>
          </button>
          <button
            type="button"
            className={`prb-theme-btn ${theme === 'light' ? 'is-active' : ''}`}
            onClick={() => setTheme('light')}
          >
            <Sun size={14} strokeWidth={2.5} />
            <span>Neo Light</span>
          </button>
        </div>
      </div>

      <div className="prb-grid">
        {/* Live Pixel-Perfect SVG Preview */}
        <div className={`prb-preview-stage ${theme === 'dark' ? 'is-dark' : 'is-light'}`}>
          <div
            className="prb-svg-frame"
            dangerouslySetInnerHTML={{ __html: previewSvg }}
          />
        </div>

        {/* Markdown Embed Box + Copy Action */}
        <div className="prb-code-pane">
          <div className="prb-code-label">
            <Code2 size={14} strokeWidth={2.5} />
            <span>Paste into your GitHub README.md</span>
          </div>

          <pre className="prb-code-box">
            <code>{embedCode}</code>
          </pre>

          <div className="prb-actions">
            <button
              type="button"
              className="brutal-btn brutal-btn-primary prb-copy-btn"
              onClick={handleCopy}
            >
              {copied ? <Check size={15} strokeWidth={2.8} /> : <Copy size={15} strokeWidth={2.5} />}
              <span>{copied ? 'Code Copied!' : 'Copy Embed Code'}</span>
            </button>
            <span className="prb-hint">Updates automatically every time you solve a lesson or challenge.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
