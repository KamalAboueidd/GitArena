import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Camera,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Cloud,
  LogOut,
  Mail,
  RefreshCw,
  Share2,
  StickyNote,
  Terminal,
  Trophy,
} from 'lucide-react';
import AvatarCropModal from './AvatarCropModal';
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
  { name: 'Newbie', minXp: 0, color: '#6B7280', bg: '#F3F4F6' },
  { name: 'Pupil', minXp: 300, color: '#15803D', bg: '#DCFCE7' },
  { name: 'Specialist', minXp: 800, color: '#0369A1', bg: '#E0F2FE' },
  { name: 'Expert', minXp: 1600, color: '#4338CA', bg: '#E0E7FF' },
  { name: 'Candidate Master', minXp: 2800, color: '#7E22CE', bg: '#F3E8FF' },
  { name: 'Grandmaster', minXp: 4200, color: '#FF5A36', bg: '#FFEDD5' },
];

function computeRank(xp) {
  let current = RANK_TIERS[0];
  for (const tier of RANK_TIERS) {
    if (xp >= tier.minXp) current = tier;
  }
  return current;
}

function ProviderBadge({ provider }) {
  if (provider === 'google') {
    return (
      <span className="pf-provider-pill">
        <svg width="12" height="12" viewBox="0 0 24 24" aria-hidden="true">
          <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z" />
          <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z" />
          <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z" />
          <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z" />
        </svg>
        <span>Google</span>
      </span>
    );
  }
  if (provider === 'github') {
    return (
      <span className="pf-provider-pill">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
        </svg>
        <span>GitHub</span>
      </span>
    );
  }
  return (
    <span className="pf-provider-pill">
      <Mail size={12} strokeWidth={2.4} />
      <span>Email</span>
    </span>
  );
}

export default function ProfileDashboard({ topics = [], publicData = null }) {
  const [auth, setAuth] = useState(getAuthState);
  const [completedSlugs, setCompletedSlugs] = useState(publicData?.completedTopics || []);
  const [practiceByLesson, setPracticeByLesson] = useState(publicData?.practiceByLesson || {});
  const [arenaState, setArenaState] = useState(publicData?.arenaState || { challenges: {} });
  const [noteCount, setNoteCount] = useState(0);
  const [activeTab, setActiveTab] = useState('progress'); // 'progress' | 'solutions'
  const [expandedSol, setExpandedSol] = useState(null);
  const [cropOpen, setCropOpen] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);
  const [showSkeleton, setShowSkeleton] = useState(true);

  const isPublicRoute = Boolean(publicData?.profile?.username);
  const isOwner = !isPublicRoute || (auth.authenticated && auth.user?.username === publicData?.profile?.username);

  useEffect(() => {
    const skelTimer = setTimeout(() => setShowSkeleton(false), 2000);
    setAuth(getAuthState());
    const onAuth = (e) => setAuth(e.detail || getAuthState());
    window.addEventListener(AUTH_EVENT, onAuth);

    if (isOwner) {
      const refreshAll = () => {
        setCompletedSlugs(getCompletedSlugs());
        setPracticeByLesson(loadAllPracticeData().byLesson || {});
        setArenaState(loadArenaState());
        setNoteCount(loadNotes().length);
      };
      refreshAll();
      window.addEventListener(PROGRESS_EVENT, refreshAll);
      window.addEventListener(PRACTICE_SYNC_EVENT, refreshAll);
      window.addEventListener(ARENA_SYNC_EVENT, refreshAll);
      window.addEventListener(NOTES_EVENT, refreshAll);
      return () => {
        clearTimeout(skelTimer);
        window.removeEventListener(AUTH_EVENT, onAuth);
        window.removeEventListener(PROGRESS_EVENT, refreshAll);
        window.removeEventListener(PRACTICE_SYNC_EVENT, refreshAll);
        window.removeEventListener(ARENA_SYNC_EVENT, refreshAll);
        window.removeEventListener(NOTES_EVENT, refreshAll);
      };
    }

    return () => {
      clearTimeout(skelTimer);
      window.removeEventListener(AUTH_EVENT, onAuth);
    };
  }, [isOwner]);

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

    const rankTier = computeRank(xp);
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
      rankTier,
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

  const username = publicData?.profile?.username || auth.user?.username || '';
  const email = isOwner ? auth.user?.email || '' : '';
  const displayHandle = username || (email ? email.split('@')[0] : 'Guest Learner');
  const avatarUrl =
    (isOwner && auth.user?.avatarUrl) || publicData?.profile?.avatarUrl || '';
  const authProvider =
    (isOwner && auth.user?.authProvider) || publicData?.profile?.authProvider || 'email';
  const initial = displayHandle ? displayHandle[0].toUpperCase() : 'G';
  const coursePct = topics.length > 0 ? Math.round((completedSlugs.length / topics.length) * 100) : 0;

  function handleShareProfile() {
    if (!username || typeof window === 'undefined') return;
    const shareUrl = `${window.location.origin}/profile/${username}`;
    navigator.clipboard?.writeText(shareUrl).then(() => {
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 1800);
    });
  }

  if (showSkeleton) {
    return (
      <div className="container pf-wrap" aria-busy="true" aria-label="Loading profile">
        <section className="brutal-card pf-hero-card pf-hero-borderless">
          <div className="pf-identity" style={{ width: '100%' }}>
            <div className="ga-skel" style={{ width: '190px', height: '30px' }} />
            <div className="ga-skel" style={{ width: '250px', maxWidth: '85%', height: '16px', marginTop: '0.55rem' }} />
            <div className="pf-identity-actions" style={{ marginTop: '1rem' }}>
              <div className="ga-skel" style={{ width: '112px', height: '34px' }} />
              <div className="ga-skel" style={{ width: '96px', height: '34px' }} />
              <div className="ga-skel" style={{ width: '88px', height: '34px' }} />
            </div>
          </div>
          <div className="pf-avatar-col">
            <div className="pf-avatar-frame pf-avatar-lg">
              <div className="ga-skel" style={{ width: '100%', height: '100%' }} />
            </div>
            <div className="pf-under-avatar">
              <div className="ga-skel" style={{ width: '72px', height: '24px' }} />
              <div className="ga-skel" style={{ width: '64px', height: '24px' }} />
            </div>
          </div>
        </section>

        <div className="pf-tabs-bar">
          <div className="ga-skel" style={{ width: '148px', height: '38px' }} />
          <div className="ga-skel" style={{ width: '156px', height: '38px' }} />
        </div>

        <section className="pf-stats-grid">
          {[0, 1, 2, 3].map((idx) => (
            <div key={idx} className="brutal-card pf-stat-card">
              <div className="ga-skel" style={{ width: '34px', height: '34px', flexShrink: 0 }} />
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                <div className="ga-skel" style={{ width: '60%', height: '12px' }} />
                <div className="ga-skel" style={{ width: '48%', height: '22px' }} />
              </div>
            </div>
          ))}
        </section>

        <section className="brutal-card pf-section-card">
          <div className="ga-skel" style={{ width: '180px', height: '20px', marginBottom: '0.9rem' }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            {[0, 1, 2, 3].map((row) => (
              <div key={row} className="ga-skel" style={{ width: '100%', height: '42px' }} />
            ))}
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="container pf-wrap">
      {/* 1. Profile Identity Section (Identity Left + Large Avatar Right) */}
      <section className="brutal-card pf-hero-card pf-hero-borderless">
        <div className="pf-identity">
          <div className="pf-name-row">
            <h1 className="pf-handle">{displayHandle}</h1>
          </div>

          <p className="pf-email-line">
            {isOwner
              ? auth.authenticated && email
                ? `${email} · /profile/${username}`
                : 'Local session — Sign in to get your shareable profile link and sync progress.'
              : `Public GitArena Profile · /profile/${username}`}
          </p>

          <div className="pf-identity-actions">
            {isOwner && username && (
              <button
                type="button"
                className="brutal-btn brutal-btn-secondary pf-sm-btn"
                onClick={handleShareProfile}
              >
                {copiedShare ? <Check size={14} strokeWidth={2.6} /> : <Share2 size={14} strokeWidth={2.4} />}
                <span>{copiedShare ? 'Link Copied!' : 'Share Profile'}</span>
              </button>
            )}

            {isOwner && auth.authenticated && (
              <>
                <button
                  type="button"
                  className="brutal-btn pf-sm-btn"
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
            )}

            {isOwner && !auth.authenticated && (
              <button
                type="button"
                className="brutal-btn brutal-btn-primary pf-sm-btn"
                onClick={() =>
                  openAuthModal('Sign in to save your progress and get your shareable profile link.')
                }
              >
                <Cloud size={14} strokeWidth={2.5} />
                <span>Sign in to Sync</span>
              </button>
            )}
          </div>
        </div>

        <div className="pf-avatar-col">
          <div className="pf-avatar-frame pf-avatar-lg">
            {avatarUrl ? (
              <img src={avatarUrl} alt={displayHandle} className="pf-avatar-img" />
            ) : (
              <div
                className="pf-avatar-fallback"
                style={{ backgroundColor: stats.rankTier.bg, color: stats.rankTier.color }}
              >
                {initial}
              </div>
            )}

            {isOwner && auth.authenticated && (
              <button
                type="button"
                className="pf-avatar-edit-btn"
                onClick={() => setCropOpen(true)}
                title="Change & zoom photo"
                aria-label="Edit profile photo"
              >
                <Camera size={14} strokeWidth={2.5} />
              </button>
            )}
          </div>

          <div className="pf-under-avatar">
            <span
              className="pf-rank-pill"
              style={{
                backgroundColor: stats.rankTier.bg,
                color: stats.rankTier.color,
              }}
            >
              <Award size={13} strokeWidth={2.6} />
              <span>{stats.rankTier.name}</span>
            </span>
            {(auth.authenticated || isPublicRoute) && <ProviderBadge provider={authProvider} />}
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

      {activeTab === 'progress' && !isOwner && (
        <>
          {/* Public Visitor View: Enrolled Course Card + GitLabs Levels */}
          <section className="brutal-card pf-section-card">
            <div className="pf-section-head">
              <div>
                <h2>Enrolled Course</h2>
                <p>Course progress &amp; hands-on GitLabs achievements.</p>
              </div>
            </div>

            <div className="pf-public-course-card">
              <div className="pf-public-course-top">
                <div>
                  <h3>Git &amp; GitHub Mastery</h3>
                  <p>
                    {completedSlugs.length} of {topics.length} lessons completed · Git Labs Score:{' '}
                    {stats.totalQuizCorrect}/{stats.totalQuizAnswered || 144}
                  </p>
                </div>
                <span className="pf-public-pct-badge">{coursePct}%</span>
              </div>
              <div className="pf-progress-track">
                <div className="pf-progress-fill" style={{ width: `${coursePct}%` }} />
              </div>
            </div>
          </section>

          <section className="brutal-card pf-section-card">
            <div className="pf-section-head">
              <div>
                <h2>GitLabs Skill Levels</h2>
                <p>
                  {stats.solvedArenaCount} / {ARENA_CHALLENGES.length} challenges solved · Rank:{' '}
                  {stats.arenaRank}
                </p>
              </div>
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
          </section>
        </>
      )}

      {activeTab === 'progress' && isOwner && (
        <>
          {/* 2. Summary Stats Row */}
          <section className={`pf-stats-grid ${!isOwner ? 'is-public-stats' : ''}`}>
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

            {isOwner && (
              <a href="/notes" className="brutal-card pf-stat-card pf-stat-link">
                <div className="pf-stat-head">
                  <StickyNote size={17} strokeWidth={2.4} style={{ color: 'var(--color-accent-primary)' }} />
                  <span>Keep Notes</span>
                </div>
                <div className="pf-stat-num">{noteCount}</div>
                <div className="pf-stat-sub">Open notebook →</div>
              </a>
            )}
          </section>

          {/* 3. GitLabs 4-Level Breakdown */}
          <section className="brutal-card pf-section-card">
            <div className="pf-section-head">
              <div>
                <h2>GitLabs Skill Levels</h2>
                <p>Hands-on team simulation progress across all 4 tiers.</p>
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

          {/* 4. Course Topics & Lesson Quiz Scores */}
          <section className="brutal-card pf-section-card">
            <div className="pf-section-head">
              <div>
                <h2>Git &amp; GitHub Course Roadmap</h2>
                <p>Studied lessons and Git Labs quiz scores.</p>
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
                      {totalAttempted > 0 && <span className="pf-score-badge">{correct}/8</span>}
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
        </>
      )}

      {activeTab === 'solutions' && (
        <section className="brutal-card pf-section-card">
          <div className="pf-section-head">
            <div>
              <h2>Last Solutions</h2>
              <p>Recent GitLabs challenge submissions, submitted commands, and quiz results.</p>
            </div>
          </div>

          {stats.recentSolutions.length === 0 && stats.recentQuizzes.length === 0 ? (
            <div className="pf-empty-solutions">
              <p>No submissions yet.</p>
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
                          {sol.solved ? 'Accepted' : `${sol.completedSteps}/${sol.totalSteps} steps`}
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

      {isOwner && (
        <AvatarCropModal
          open={cropOpen}
          onClose={() => setCropOpen(false)}
          initialImage={avatarUrl}
        />
      )}
    </div>
  );
}
