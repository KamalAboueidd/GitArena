import { useEffect, useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  BookmarkPlus,
  Check,
  CheckCircle2,
  Circle,
  Cloud,
  Lightbulb,
  Star,
  StickyNote,
  Terminal,
} from 'lucide-react';
import CopyButton from './CopyButton';
import { getCompletedSlugs, PROGRESS_EVENT, toggleTopicCompleted } from '../utils/progress';
import { loadNotes, NOTES_EVENT, openKeepNotes, pinCommandToNotes } from '../utils/notes-storage';
import { AUTH_EVENT, getAuthState, openAuthModal } from '../utils/sync-client';

export default function UtilitySidebar({
  slug,
  totalTopics,
  quickCommands,
  proTipAr,
  proTipEn,
  relatedTopics,
  nextTopic,
}) {
  const [completedSlugs, setCompletedSlugs] = useState([]);
  const [lessonNoteCount, setLessonNoteCount] = useState(0);
  const [auth, setAuth] = useState(getAuthState);
  const [pinnedCmd, setPinnedCmd] = useState('');

  useEffect(() => {
    setCompletedSlugs(getCompletedSlugs());
    setLessonNoteCount(loadNotes().filter((n) => n.topicSlug === slug).length);
    setAuth(getAuthState());

    const onProgress = (e) => {
      setCompletedSlugs(Array.isArray(e.detail) ? e.detail : getCompletedSlugs());
    };
    const onNotes = (e) => {
      const list = Array.isArray(e.detail) ? e.detail : loadNotes();
      setLessonNoteCount(list.filter((n) => n.topicSlug === slug).length);
    };
    const onAuth = (e) => setAuth(e.detail || getAuthState());

    window.addEventListener(PROGRESS_EVENT, onProgress);
    window.addEventListener(NOTES_EVENT, onNotes);
    window.addEventListener(AUTH_EVENT, onAuth);
    return () => {
      window.removeEventListener(PROGRESS_EVENT, onProgress);
      window.removeEventListener(NOTES_EVENT, onNotes);
      window.removeEventListener(AUTH_EVENT, onAuth);
    };
  }, [slug]);

  const isCompleted = completedSlugs.includes(slug);
  const count = completedSlugs.length;
  const pct = totalTopics > 0 ? Math.round((count / totalTopics) * 100) : 0;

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
      {/* 1. Your Progress Card */}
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

          {!auth.authenticated && (
            <button
              type="button"
              className="us-sync-prompt-btn"
              onClick={() =>
                openAuthModal('Sign in with your email to save your progress, quiz scores, and Keep Notes.')
              }
            >
              <Cloud size={13} strokeWidth={2.4} />
              <span>Sign in to save progress &amp; scores</span>
            </button>
          )}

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
            <Terminal size={17} strokeWidth={2.5} style={{ color: 'var(--color-accent-primary)' }} />
            <span>Quick Commands</span>
          </div>
          <CopyButton text={allQuickText} compact />
        </div>
        <div className="us-card-body">
          <div className="us-cmd-list">
            {commandsToShow.map((cmd, idx) => {
              const justPinned = pinnedCmd === cmd.command;
              return (
                <div key={`${cmd.command}-${idx}`} className="us-cmd-row us-cmd-row-flex">
                  <code>{cmd.command}</code>
                  <button
                    type="button"
                    className={`us-pin-cmd-btn ${justPinned ? 'is-pinned' : ''}`}
                    title="Save to Keep Notes"
                    aria-label={`Save ${cmd.command} to Keep Notes`}
                    onClick={() => {
                      pinCommandToNotes({
                        topicSlug: slug,
                        topicTitle: slug.replace(/-/g, ' '),
                        command: cmd.command,
                        description: cmd.description || '',
                      });
                      setPinnedCmd(cmd.command);
                      setTimeout(() => setPinnedCmd(''), 1400);
                    }}
                  >
                    {justPinned ? <Check size={13} strokeWidth={2.6} /> : <BookmarkPlus size={13} strokeWidth={2.3} />}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 3. Keep Notes Card */}
      <div className="brutal-card us-card">
        <div className="us-card-header us-header-between">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <StickyNote size={17} strokeWidth={2.5} style={{ color: 'var(--color-accent-primary)' }} />
            <span>Keep Notes</span>
          </div>
          {lessonNoteCount > 0 && <span className="kn-mini-count">{lessonNoteCount}</span>}
        </div>
        <div className="us-card-body">
          <p className="us-notes-hint">
            Save commands &amp; takeaways for this topic.
          </p>
          <button
            type="button"
            className="brutal-btn us-action-btn"
            onClick={() => openKeepNotes({ topicSlug: slug, scope: 'lesson' })}
          >
            <StickyNote size={15} strokeWidth={2.4} />
            <span>Open Keep Notes</span>
          </button>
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
