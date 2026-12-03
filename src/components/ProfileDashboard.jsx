import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Cloud,
  Flame,
  LogOut,
  RefreshCw,
  StickyNote,
  Terminal,
  Trophy,
} from 'lucide-react';
import { ARENA_CHALLENGES, ARENA_LEVELS, getArenaRank } from '../data/arena-challenges';
import { loadArenaState } from '../utils/arena-storage';
import { loadNotes, NOTES_EVENT } from '../utils/notes-storage';
import { loadAllPracticeData } from '../utils/practice-storage';
import { getCompletedSlugs, PROGRESS_EVENT } from '../utils/progress';
import {
  ARENA_SYNC_EVENT,
  AUTH_EVENT,
  getAuthState,
  logoutAccount,
  openAuthModal,
  PRACTICE_SYNC_EVENT,
  syncWithCloud,
} from '../utils/sync-client';

const RANK_TIERS = [
  { name: 'Newbie', minXp: 0, color: '#6B7280', bg: '#F3F4F6', tag: 'git init' },
  { name: 'Pupil', minXp: 300, color: '#15803D', bg: '#DCFCE7', tag: 'git commit' },
  { name: 'Specialist', minXp: 800, color: '#0369A1', bg: '#E0F2FE', tag: 'git branch' },
  { name: 'Expert', minXp: 1600, color: '#4338CA', bg: '#E0E7FF', tag: 'git rebase' },
  { name: 'Candidate Master', minXp: 2800, color: '#7E22CE', bg: '#F3E8FF', tag: 'git cherry-pick' },
  { name: 'Grandmaster', minXp: 4200, color: '#FF5A36', bg: '#FFEDD5', tag: 'Git Architect' },
];

function computeRank(xp) {
  let currentIdx = 0;
  for (let i = 0; i < RANK_TIERS.length; i++) {
    if (xp >= RANK_TIERS[i].minXp) currentIdx = i;
  }
  const current = RANK_TIERS[currentIdx];
  const next = RANK_TIERS[currentIdx + 1] || null;
  const pct = next
    ? Math.min(100, Math.round(((xp - current.minXp) / (next.minXp - current.minXp)) * 100))
    : 100;
  return { current, next, pct };
}

export default function ProfileDashboard({ topics = [] }) {
  const [auth, setAuth] = useState(getAuthState);
  const [completedSlugs, setCompletedSlugs] = useState([]);
  const [practiceByLesson, setPracticeByLesson] = useState({});
  const [arenaState, setArenaState] = useState({ challenges: {} });
  const [noteCount, setNoteCount] = useState(0);
  const [activeTab, setActiveTab] = useState('progress'); // 'progress' | 'solutions'
  const [expandedSol, setExpandedSol] = useState(null);

  useEffect(() => {
    const refreshAll = () => {
      setCompletedSlugs(getCompletedSlugs());
      setPracticeByLesson(loadAllPracticeData().byLesson || {});
      setArenaState(loadArenaState());
      setNoteCount(loadNotes().length);
    };

    setAuth(getAuthState());
    refreshAll();

    const onAuth = (e) => setAuth(e.detail || getAuthState());
    window.addEventListener(AUTH_EVENT, onAuth);
    window.addEventListener(PROGRESS_EVENT, refreshAll);
    window.addEventListener(PRACTICE_SYNC_EVENT, refreshAll);
    window.addEventListener(ARENA_SYNC_EVENT, refreshAll);
    window.addEventListener(NOTES_EVENT, refreshAll);
    return () => {
      window.removeEventListener(AUTH_EVENT, onAuth);
      window.removeEventListener(PROGRESS_EVENT, refreshAll);
      window.removeEventListener(PRACTICE_SYNC_EVENT, refreshAll);
      window.removeEventListener(ARENA_SYNC_EVENT, refreshAll);
      window.removeEventListener(NOTES_EVENT, refreshAll);
    };
  }, []);

  const stats = useMemo(() => {
    let totalQuizCorrect = 0;
    let totalQuizAnswered = 0;
    let completedQuizzes = 0;

    for (const lesson of Object.values(practiceByLesson)) {
      if (!lesson || typeof lesson !== 'object') continue;
      const answers = Object.values(lesson.answers || {});
      totalQuizAnswered += answers.length;
      totalQuizCorrect += answers.filter((a) => a && a.isCorrect).length;
      if (lesson.completed) completedQuizzes += 1;
    }

    const challengesMap = arenaState?.challenges || {};
    const solvedChallengeIds = new Set(
      Object.entries(challengesMap)
        .filter(([, val]) => val && val.solved)
        .map(([id]) => id)
    );
    const solvedArenaCount = solvedChallengeIds.size;

    const xp =
      completedSlugs.length * 100 +
      totalQuizCorrect * 15 +
      completedQuizzes * 50 +
      solvedArenaCount * 50;

    const rankInfo = computeRank(xp);
    const arenaRank = getArenaRank(solvedArenaCount);

    const levelBreakdown = ARENA_LEVELS.map((lvl) => {
      const lvlChallenges = ARENA_CHALLENGES.filter((c) => Number(c.level) === lvl.id);
      const solvedInLevel = lvlChallenges.filter((c) => solvedChallengeIds.has(c.id)).length;
      const pct = lvlChallenges.length > 0 ? Math.round((solvedInLevel / lvlChallenges.length) * 100) : 0;
      return {
        ...lvl,
        total: lvlChallenges.length,
        solved: solvedInLevel,
        pct,
      };
    });

    const solvedList = ARENA_CHALLENGES.filter((c) => solvedChallengeIds.has(c.id));

    const recentSolutions = ARENA_CHALLENGES.map((ch) => {
      const progress = challengesMap[ch.id];
      if (!progress || ((progress.completedSteps || 0) === 0 && !progress.solved)) return null;
      return {
        id: ch.id,
        code: ch.code,
        title: ch.title,
        level: ch.level,
        totalSteps: ch.steps.length,
        completedSteps: progress.completedSteps || 0,
        solved: Boolean(progress.solved),
        commands: Array.isArray(progress.commands) ? progress.commands : [],
        updatedAt: progress.solvedAt || progress.updatedAt || 0,
      };
    })
      .filter(Boolean)
      .sort((a, b) => b.updatedAt - a.updatedAt);

    const recentQuizzes = topics
      .map((t) => {
        const lesson = practiceByLesson[t.slug];
        if (!lesson || !lesson.answers || Object.keys(lesson.answers).length === 0) return null;
        const answerEntries = Object.values(lesson.answers);
        const correct = answerEntries.filter((a) => a && a.isCorrect).length;
        const commandAnswers = answerEntries
          .filter((a) => a && a.commandInput)
          .map((a) => ({ cmd: a.commandInput, isCorrect: a.isCorrect }));
        return {
          slug: t.slug,
          number: t.number,
          title: t.title,
          correct,
          answered: answerEntries.length,
          completed: Boolean(lesson.completed),
          commandAnswers,
          updatedAt: lesson.updatedAt || 0,
        };
      })
      .filter(Boolean)
      .sort((a, b) => b.updatedAt - a.updatedAt);

    return {
      xp,
      rankInfo,
      arenaRank,
      totalQuizCorrect,
      totalQuizAnswered,
      solvedArenaCount,
      solvedList,
      recentSolutions,
      recentQuizzes,
      levelBreakdown,
    };
  }, [completedSlugs, practiceByLesson, arenaState, topics]);

  const email = auth.user?.email || '';
  const handle = email ? email.split('@')[0] : 'Guest Learner';
  const initial = email ? handle[0].toUpperCase() : 'G';
  const coursePct = topics.length > 0 ? Math.round((completedSlugs.length / topics.length) * 100) : 0;

  return (
    <div className="container pf-wrap">
      {/* 1. Profile Identity & Rank Hero Card */}
      <section className="brutal-card pf-hero-card">
        <div className="pf-hero-left">
          <div
            className="pf-avatar"
            style={{
              backgroundColor: stats.rankInfo.current.bg,
              color: stats.rankInfo.current.color,
              borderColor: 'var(--color-border)',
            }}
          >
            {initial}
          </div>

          <div className="pf-identity">
            <div className="pf-name-row">
              <h1 className="pf-handle">{handle}</h1>
              <span
                className="pf-rank-pill"
                style={{
                  backgroundColor: stats.rankInfo.current.bg,
                  color: stats.rankInfo.current.color,
                }}
              >
                <Award size={14} strokeWidth={2.6} />
                <span>{stats.rankInfo.current.name}</span>
              </span>
            </div>

            <p className="pf-email-line">
              {auth.authenticated && email
                ? `${email} · Cloud Sync Active`
                : 'Local session — Sign in to save your rank, scores, and Keep Notes.'}
            </p>

            <div className="pf-identity-actions">
              {auth.authenticated ? (
                <>
                  <button
                    type="button"
                    className="brutal-btn brutal-btn-secondary pf-sm-btn"
                    onClick={() => syncWithCloud('merge')}
                    disabled={auth.syncing}
                  >
                    <RefreshCw size={14} strokeWidth={2.4} />
                    <span>{auth.syncing ? 'Syncing...' : 'Sync Now'}</span>
                  </button>
                  <button
                    type="button"
                    className="brutal-btn pf-sm-btn"
                    onClick={() => logoutAccount()}
                  >
                    <LogOut size={14} strokeWidth={2.4} />
                    <span>Sign Out</span>
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  className="brutal-btn brutal-btn-primary pf-sm-btn"
                  onClick={() =>
                    openAuthModal('Sign in to sync your GitArena rank, quiz scores, and Keep Notes.')
                  }
                >
                  <Cloud size={14} strokeWidth={2.5} />
                  <span>Sign in to Sync</span>
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="pf-rank-box">
          <div className="pf-rank-top">
            <div className="pf-xp-value">
              <Flame size={18} strokeWidth={2.5} style={{ color: stats.rankInfo.current.color }} />
              <span>{stats.xp.toLocaleString()} XP</span>
            </div>
            <span className="pf-rank-tag">{stats.rankInfo.current.tag}</span>
          </div>

          <div className="pf-progress-track">
            <div
              className="pf-progress-fill"
              style={{
                width: `${stats.rankInfo.pct}%`,
                backgroundColor: stats.rankInfo.current.color,
              }}
            />
          </div>

          <div className="pf-rank-foot">
            {stats.rankInfo.next ? (
              <span>
                {stats.rankInfo.next.minXp - stats.xp} XP to{' '}
                <strong>{stats.rankInfo.next.name}</strong>
              </span>
            ) : (
              <span>Max Rank Reached</span>
            )}
            <span>GitLabs: {stats.arenaRank}</span>
          </div>
        </div>
      </section>

      {/* 1.5 Profile View Switcher Tabs */}
      <div className="pf-tabs-bar" role="tablist" aria-label="Profile sections">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'progress'}
          className={`brutal-btn pf-tab-btn ${activeTab === 'progress' ? 'brutal-btn-primary' : ''}`}
          onClick={() => setActiveTab('progress')}
        >
          <BookOpen size={15} strokeWidth={2.4} />
          <span>Course Progress</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'solutions'}
          className={`brutal-btn pf-tab-btn ${activeTab === 'solutions' ? 'brutal-btn-primary' : ''}`}
          onClick={() => setActiveTab('solutions')}
        >
          <Terminal size={15} strokeWidth={2.4} />
          <span>
            Last Solutions ({stats.recentSolutions.length + stats.recentQuizzes.length})
          </span>
        </button>
      </div>

      {activeTab === 'progress' && (
        <>
      {/* 2. Summary Stats Row */}
      <section className="pf-stats-grid">
        <div className="brutal-card pf-stat-card">
          <div className="pf-stat-head">
            <BookOpen size={17} strokeWidth={2.4} style={{ color: 'var(--color-accent-primary)' }} />
            <span>Course Progress</span>
          </div>
          <div className="pf-stat-num">
            {completedSlugs.length} <span className="pf-stat-den">/ {topics.length}</span>
          </div>
          <div className="pf-stat-sub">{coursePct}% topics completed</div>
        </div>

        <div className="brutal-card pf-stat-card">
          <div className="pf-stat-head">
            <Terminal size={17} strokeWidth={2.4} style={{ color: 'var(--color-accent-primary)' }} />
            <span>Git Labs Score</span>
          </div>
          <div className="pf-stat-num">
            {stats.totalQuizCorrect}{' '}
            <span className="pf-stat-den">/ {stats.totalQuizAnswered || 144}</span>
          </div>
          <div className="pf-stat-sub">Correct quiz answers</div>
        </div>

        <div className="brutal-card pf-stat-card">
          <div className="pf-stat-head">
            <Trophy size={17} strokeWidth={2.4} style={{ color: 'var(--color-accent-primary)' }} />
            <span>GitLabs Challenges</span>
          </div>
          <div className="pf-stat-num">
            {stats.solvedArenaCount} <span className="pf-stat-den">/ {ARENA_CHALLENGES.length}</span>
          </div>
          <div className="pf-stat-sub">Rank: {stats.arenaRank}</div>
        </div>

        <a href="/notes" className="brutal-card pf-stat-card pf-stat-link">
          <div className="pf-stat-head">
            <StickyNote size={17} strokeWidth={2.4} style={{ color: 'var(--color-accent-primary)' }} />
            <span>Keep Notes</span>
          </div>
          <div className="pf-stat-num">{noteCount}</div>
          <div className="pf-stat-sub">Open notebook →</div>
        </a>
      </section>

      {/* 3. GitLabs 4-Level Breakdown */}
      <section className="brutal-card pf-section-card">
        <div className="pf-section-head">
          <div>
            <h2>GitLabs Skill Levels</h2>
            <p>Track your hands-on team simulation progress across all 4 tiers.</p>
          </div>
          <a href="/arena" className="brutal-btn brutal-btn-secondary pf-sm-btn">
            <span>Open GitLabs</span>
            <ArrowRight size={14} strokeWidth={2.5} />
          </a>
        </div>

        <div className="pf-levels-grid">
          {stats.levelBreakdown.map((lvl) => (
            <div key={lvl.id} className="pf-level-item">
              <div className="pf-level-top">
                <span className="pf-level-title">{lvl.title}</span>
                <span className="pf-level-count">
                  {lvl.solved}/{lvl.total}
                </span>
              </div>
              <div className="pf-progress-track">
                <div className="pf-progress-fill" style={{ width: `${lvl.pct}%` }} />
              </div>
            </div>
          ))}
        </div>

        {stats.solvedList.length > 0 && (
          <div className="pf-solved-wrap">
            <div className="pf-solved-label">Solved GitLabs Challenges ({stats.solvedList.length})</div>
            <div className="pf-solved-pills">
              {stats.solvedList.map((ch) => (
                <a key={ch.id} href="/arena" className="pf-solved-pill">
                  <CheckCircle2 size={13} strokeWidth={2.5} style={{ color: '#16a34a' }} />
                  <span>
                    {ch.code} · {ch.title}
                  </span>
                </a>
              ))}
            </div>
          </div>
        )}
      </section>
        </>
      )}

      {activeTab === 'solutions' && (
      <section className="brutal-card pf-section-card">
        <div className="pf-section-head">
          <div>
            <h2>Last Solutions</h2>
            <p>Your recent GitLabs challenge submissions, exact commands, and quiz results.</p>
          </div>
        </div>

        {stats.recentSolutions.length === 0 && stats.recentQuizzes.length === 0 ? (
          <div className="pf-empty-solutions">
            <p>No submissions yet. Solve a GitLabs challenge or lesson quiz to see your history here.</p>
            <a href="/arena" className="brutal-btn brutal-btn-primary pf-sm-btn">
              <span>Start Challenge #01</span>
              <ArrowRight size={14} strokeWidth={2.5} />
            </a>
          </div>
        ) : (
          <div className="pf-solutions-list">
            {stats.recentSolutions.map((sol) => {
              const isOpen = expandedSol === sol.id;
              return (
                <div key={sol.id} className="pf-solution-card">
                  <button
                    type="button"
                    className="pf-solution-header"
                    onClick={() => setExpandedSol(isOpen ? null : sol.id)}
                  >
                    <div className="pf-solution-title-wrap">
                      <span className="pf-topic-num">{sol.code}</span>
                      <span className="pf-solution-title">{sol.title}</span>
                      <span className="pf-solution-lvl">Level {sol.level}</span>
                    </div>

                    <div className="pf-solution-meta">
                      {sol.updatedAt > 0 && (
                        <span className="pf-solution-time">
                          <Clock size={12} strokeWidth={2.3} />
                          <span>
                            {new Date(sol.updatedAt).toLocaleDateString(undefined, {
                              month: 'short',
                              day: 'numeric',
                            })}
                          </span>
                        </span>
                      )}
                      <span className={`pf-verdict-badge ${sol.solved ? 'is-accepted' : 'is-partial'}`}>
                        {sol.solved
                          ? 'Accepted'
                          : `${sol.completedSteps}/${sol.totalSteps} steps`}
                      </span>
                      {isOpen ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                    </div>
                  </button>

                  {isOpen && sol.commands.length > 0 && (
                    <div className="pf-solution-body">
                      <div className="pf-solution-terminal">
                        {sol.commands.map((entry, cIdx) => (
                          <div key={cIdx} className="pf-sol-cmd-row">
                            <code className="pf-sol-cmd">
                              <span className="pf-sol-prompt">$</span> {entry.command}
                            </code>
                            {entry.explanationAr && (
                              <span className="pf-sol-note rtl-text">{entry.explanationAr}</span>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            {stats.recentQuizzes.map((qz) => (
              <div key={`qz-${qz.slug}`} className="pf-solution-card">
                <a href={`/topics/${qz.slug}`} className="pf-solution-header pf-quiz-link-row">
                  <div className="pf-solution-title-wrap">
                    <span className="pf-topic-num">{String(qz.number).padStart(2, '0')}</span>
                    <span className="pf-solution-title">{qz.title} · Git Labs</span>
                  </div>
                  <div className="pf-solution-meta">
                    <span className={`pf-verdict-badge ${qz.completed ? 'is-accepted' : 'is-partial'}`}>
                      Score {qz.correct}/8
                    </span>
                    <ArrowRight size={14} strokeWidth={2.4} />
                  </div>
                </a>
                {qz.commandAnswers.length > 0 && (
                  <div className="pf-solution-body">
                    <div className="pf-solution-terminal">
                      {qz.commandAnswers.map((ca, i) => (
                        <div key={i} className="pf-sol-cmd-row">
                          <code className="pf-sol-cmd">
                            <span className="pf-sol-prompt">$</span> {ca.cmd}
                          </code>
                          <span className={`pf-sol-mini-verdict ${ca.isCorrect ? 'is-ok' : 'is-err'}`}>
                            {ca.isCorrect ? '✓ Correct' : '✗ Wrong'}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
      )}

      {activeTab === 'progress' && (
      <section className="brutal-card pf-section-card">
        <div className="pf-section-head">
          <div>
            <h2>Git &amp; GitHub Course Roadmap</h2>
            <p>Every lesson you have studied along with your Git Labs quiz score.</p>
          </div>
        </div>

        <div className="pf-topics-grid">
          {topics.map((topic) => {
            const isStudied = completedSlugs.includes(topic.slug);
            const lessonData = practiceByLesson[topic.slug];
            const answers = Object.values(lessonData?.answers || {});
            const correct = answers.filter((a) => a && a.isCorrect).length;
            const totalAttempted = answers.length;

            return (
              <a
                key={topic.slug}
                href={`/topics/${topic.slug}`}
                className={`pf-topic-row ${isStudied ? 'is-studied' : ''}`}
              >
                <div className="pf-topic-left">
                  <span className="pf-topic-num">{String(topic.number).padStart(2, '0')}</span>
                  <span className="pf-topic-title">{topic.title}</span>
                </div>

                <div className="pf-topic-badges">
                  {totalAttempted > 0 && (
                    <span className="pf-score-badge">
                      {correct}/8
                    </span>
                  )}
                  {isStudied ? (
                    <span className="pf-status-badge is-done">
                      <CheckCircle2 size={13} strokeWidth={2.6} />
                      <span>Studied</span>
                    </span>
                  ) : (
                    <span className="pf-status-badge">Pending</span>
                  )}
                </div>
              </a>
            );
          })}
        </div>
      </section>
      )}
    </div>
  );
}
