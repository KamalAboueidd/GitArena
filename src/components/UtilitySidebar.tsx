import { useEffect, useState } from 'react';
import { ArrowRight, BarChart3, CheckCircle2, Circle, Lightbulb, Star, Zap } from 'lucide-react';
import CopyButton from './CopyButton';
import { getCompletedSlugs, PROGRESS_EVENT, toggleTopicCompleted } from '../utils/progress';

interface QuickCmd {
  command: string;
  description: string;
}

interface RelatedItem {
  number: number;
  slug: string;
  title: string;
}

interface UtilitySidebarProps {
  slug: string;
  totalTopics: number;
  quickCommands: QuickCmd[];
  proTipAr?: string;
  proTipEn?: string;
  relatedTopics: RelatedItem[];
  nextTopic?: RelatedItem | null;
}

export default function UtilitySidebar({
  slug,
  totalTopics,
  quickCommands,
  proTipAr,
  proTipEn,
  relatedTopics,
  nextTopic,
}: UtilitySidebarProps) {
  const [completedSlugs, setCompletedSlugs] = useState<string[]>([]);

  useEffect(() => {
    setCompletedSlugs(getCompletedSlugs());
    const onProgress = (e: Event) => {
      const custom = e as CustomEvent<string[]>;
      setCompletedSlugs(Array.isArray(custom.detail) ? custom.detail : getCompletedSlugs());
    };
    window.addEventListener(PROGRESS_EVENT, onProgress);
    return () => window.removeEventListener(PROGRESS_EVENT, onProgress);
  }, []);

  const isCompleted = completedSlugs.includes(slug);
  const count = completedSlugs.length;
  const pct = totalTopics > 0 ? Math.round((count / totalTopics) * 100) : 0;

  // SVG Circular Progress Ring math
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (pct / 100) * circumference;

  const commandsToShow =
    quickCommands.length > 0
      ? quickCommands.slice(0, 4)
      : [
          { command: 'git status', description: 'Check working tree' },
          { command: 'git add .', description: 'Stage changes' },
          { command: 'git commit -m "msg"', description: 'Save snapshot' },
          { command: 'git push', description: 'Upload to GitHub' },
        ];

  const allQuickText = commandsToShow.map((c) => c.command).join('\n');

  return (
    <aside className="us-aside" aria-label="Lesson Utilities">
      {/* 1. Your Progress Card (Desktop; on mobile it lives at top of Sidebar drawer) */}
      <div className="brutal-card us-card us-progress-card">
        <div className="us-card-header">
          <BarChart3 size={17} strokeWidth={2.5} style={{ color: 'var(--color-accent-primary)' }} />
          <span>Your Progress</span>
        </div>
        <div className="us-card-body">
          <div className="us-ring-row">
            <div className="us-ring-wrap">
              <svg width="84" height="84" viewBox="0 0 84 84">
                <circle
                  cx="42"
                  cy="42"
                  r={radius}
                  fill="none"
                  stroke="var(--color-surface-alt)"
                  strokeWidth="8"
                />
                <circle
                  cx="42"
                  cy="42"
                  r={radius}
                  fill="none"
                  stroke="var(--color-accent-primary)"
                  strokeWidth="8"
                  strokeLinecap="square"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  transform="rotate(-90 42 42)"
                  style={{ transition: 'stroke-dashoffset 0.3s ease' }}
                />
              </svg>
              <span className="us-ring-pct">{pct}%</span>
            </div>

            <div className="us-ring-meta">
              <strong>
                {count} of {totalTopics}
              </strong>
              <span>Topics Completed</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => toggleTopicCompleted(slug)}
            className={`brutal-btn us-action-btn ${
              isCompleted ? 'brutal-btn-secondary' : 'brutal-btn-primary'
            }`}
          >
            {isCompleted ? (
              <>
                <CheckCircle2 size={16} strokeWidth={2.5} />
                <span>Completed</span>
              </>
            ) : (
              <>
                <Circle size={16} strokeWidth={2.5} />
                <span>Mark as Studied</span>
              </>
            )}
          </button>

          {nextTopic && (
            <a href={`/topics/${nextTopic.slug}`} className="us-next-link">
              <span>Next: {nextTopic.title}</span>
              <ArrowRight size={14} strokeWidth={2.5} />
            </a>
          )}
        </div>
      </div>

      {/* 2. Quick Commands Card */}
      <div className="brutal-card us-card">
        <div className="us-card-header us-header-between">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <Zap size={17} strokeWidth={2.5} style={{ color: 'var(--color-accent-primary)' }} />
            <span>Quick Commands</span>
          </div>
          <CopyButton text={allQuickText} compact />
        </div>
        <div className="us-card-body">
          <div className="us-cmd-list">
            {commandsToShow.map((cmd, idx) => (
              <div key={`${cmd.command}-${idx}`} className="us-cmd-row">
                <code>{cmd.command}</code>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3. Pro Tips Card */}
      {(proTipAr || proTipEn) && (
        <div className="brutal-card us-card">
          <div className="us-card-header">
            <Star size={17} strokeWidth={2.5} style={{ color: 'var(--color-accent-primary)' }} />
            <span>Pro Tips</span>
          </div>
          <div className="us-card-body us-tip-body">
            <p className={proTipAr ? 'rtl-text us-tip-text' : 'us-tip-text'}>
              {proTipAr || proTipEn}
            </p>
            <div className="us-tip-doodle" aria-hidden="true">
              <Lightbulb size={28} strokeWidth={2.25} />
            </div>
          </div>
        </div>
      )}

      {/* 4. Related Topics */}
      {relatedTopics.length > 0 && (
        <div className="brutal-card us-card">
          <div className="us-card-header">
            <span>Related Topics</span>
          </div>
          <div className="us-card-body">
            <ul className="us-related-list">
              {relatedTopics.map((rel) => (
                <li key={rel.slug}>
                  <a href={`/topics/${rel.slug}`} className="us-related-link">
                    <span className="us-rel-num">{String(rel.number).padStart(2, '0')}</span>
                    <span>{rel.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </aside>
  );
}
