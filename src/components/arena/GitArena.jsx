import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Eye,
  HelpCircle,
  ListFilter,
  RotateCcw,
  Send,
  Terminal,
  X,
  XCircle,
} from 'lucide-react';
import ArenaIllustration from './ArenaIllustration';
import CopyButton from '../CopyButton';
import { validateCommandAnswer } from '../../utils/command-validator';
import {
  loadArenaState,
  resetArenaChallenge,
  saveArenaState,
} from '../../utils/arena-storage';
import { getAuthState, openAuthModal } from '../../utils/sync-client';
import { getArenaRank } from '../../data/arena-challenges';

function ArenaDropdown({ value, options, onChange, label }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  useEffect(() => {
    const onDocClick = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  const selected = options.find((o) => String(o.value) === String(value)) || options[0];

  return (
    <div ref={wrapRef} className="ga-dd-wrap">
      <button
        type="button"
        aria-label={label}
        aria-expanded={open}
        onClick={() => setOpen((p) => !p)}
        className="ga-dd-trigger"
      >
        <span className="ga-dd-val">{selected?.label}</span>
        <ChevronDown
          size={14}
          strokeWidth={2.75}
          style={{
            transform: open ? 'rotate(180deg)' : 'none',
            transition: 'transform 0.15s ease',
            flexShrink: 0,
          }}
        />
      </button>

      {open && (
        <div className="ga-dd-menu" role="listbox">
          {options.map((opt) => {
            const isSelected = String(opt.value) === String(value);
            return (
              <button
                key={opt.value}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
                className={`ga-dd-opt ${isSelected ? 'is-selected' : ''}`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function GitArena({ challenges, levels }) {
  const [arenaState, setArenaState] = useState({
    activeId: challenges[0]?.id || 'arena-01',
    challenges: {},
  });
  const [hydrated, setHydrated] = useState(false);
  const [levelFilter, setLevelFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [mobileListOpen, setMobileListOpen] = useState(false);
  const [commandInput, setCommandInput] = useState('');
  const [stepFeedback, setStepFeedback] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [revealedStep, setRevealedStep] = useState(false);
  const [showCompletedLog, setShowCompletedLog] = useState(false);
  const [confirmReset, setConfirmReset] = useState(null); // 'challenge' | 'all' | null

  useEffect(() => {
    const saved = loadArenaState();
    let requestedChallengeId = null;
    if (typeof window !== 'undefined') {
      const param = new URLSearchParams(window.location.search).get('challenge');
      if (param) {
        const normalized = param.trim().toLowerCase();
        const padded = normalized.padStart(2, '0');
        const matched = challenges.find(
          (c) =>
            c.id.toLowerCase() === normalized ||
            c.code.toLowerCase() === padded ||
            c.id.toLowerCase() === `arena-${padded}`
        );
        if (matched) {
          requestedChallengeId = matched.id;
        }
      }
    }

    if (requestedChallengeId) {
      const next = { ...saved, activeId: requestedChallengeId };
      setArenaState(next);
      saveArenaState(next);
    } else {
      setArenaState(saved);
    }
    setHydrated(true);

    const onArenaSync = () => {
      const synced = loadArenaState();
      if (requestedChallengeId && !synced.activeId) {
        setArenaState({ ...synced, activeId: requestedChallengeId });
      } else {
        setArenaState(synced);
      }
    };
    window.addEventListener('gitarena-arena-changed', onArenaSync);
    const onPopState = () => {
      const param = new URLSearchParams(window.location.search).get('challenge');
      const current = loadArenaState();
      if (!param) {
        setArenaState({ ...current, activeId: null });
        return;
      }
      const norm = param.trim().toLowerCase();
      const pad = norm.padStart(2, '0');
      const match = challenges.find(
        (c) => c.id.toLowerCase() === norm || c.code.toLowerCase() === pad || c.id.toLowerCase() === `arena-${pad}`
      );
      if (match) {
        setArenaState({ ...current, activeId: match.id });
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => {
      window.removeEventListener('gitarena-arena-changed', onArenaSync);
      window.removeEventListener('popstate', onPopState);
    };
  }, [challenges]);

  const activeChallenge = useMemo(
    () => (arenaState.activeId ? challenges.find((c) => c.id === arenaState.activeId) || null : null),
    [challenges, arenaState.activeId]
  );

  const nextUnsolvedChallenge = useMemo(
    () => challenges.find((c) => !arenaState.challenges[c.id]?.solved) || challenges[0],
    [challenges, arenaState.challenges]
  );

  const challengeProgress = activeChallenge
    ? arenaState.challenges[activeChallenge.id] || {
        completedSteps: 0,
        solved: false,
        commands: [],
      }
    : { completedSteps: 0, solved: false, commands: [] };

  const solvedCount = useMemo(
    () => challenges.filter((c) => arenaState.challenges[c.id]?.solved).length,
    [challenges, arenaState.challenges]
  );

  const rank = getArenaRank(solvedCount);
  const pct = Math.round((solvedCount / challenges.length) * 100);

  const filteredChallenges = useMemo(() => {
    return challenges.filter((c) => {
      if (levelFilter !== 'all' && c.level !== Number(levelFilter)) return false;
      const isSolved = Boolean(arenaState.challenges[c.id]?.solved);
      if (statusFilter === 'solved' && !isSolved) return false;
      if (statusFilter === 'unsolved' && isSolved) return false;
      return true;
    });
  }, [challenges, levelFilter, statusFilter, arenaState.challenges]);

  const selectChallenge = (id) => {
    const next = { ...arenaState, activeId: id };
    setArenaState(next);
    saveArenaState(next);
    setMobileListOpen(false);
    if (typeof window !== 'undefined') {
      const targetUrl = id ? `/arena?challenge=${id}` : '/arena';
      if (window.location.pathname + window.location.search !== targetUrl) {
        window.history.pushState(null, '', targetUrl);
      }
    }
    setCommandInput('');
    setStepFeedback(null);
    setShowHint(false);
    setRevealedStep(false);
    setShowCompletedLog(false);
    setConfirmReset(null);
  };

  const currentStepIndex = challengeProgress.completedSteps;
  const activeStep = activeChallenge ? activeChallenge.steps[currentStepIndex] : null;

  const handleStepSubmit = (e) => {
    e.preventDefault();
    if (!getAuthState().authenticated) {
      openAuthModal('سجل دخول بحسابك الأول عشان تحل تحديات GitLabs وتحفظ تقدمك في قاعدة البيانات.');
      return;
    }
    if (!activeStep || challengeProgress.solved) return;

    const result = validateCommandAnswer(commandInput, activeStep);
    if (result.isCorrect) {
      const nextStepCount = currentStepIndex + 1;
      const isNowSolved = nextStepCount >= activeChallenge.steps.length;
      const nextCommands = [
        ...(challengeProgress.commands || []),
        { command: commandInput.trim(), explanationAr: activeStep.explanationAr },
      ];
      const nextState = {
        ...arenaState,
        challenges: {
          ...arenaState.challenges,
          [activeChallenge.id]: {
            completedSteps: nextStepCount,
            solved: isNowSolved,
            commands: nextCommands,
            updatedAt: Date.now(),
            solvedAt: isNowSolved ? Date.now() : challengeProgress.solvedAt || null,
          },
        },
      };
      setArenaState(nextState);
      if (isNowSolved) {
        saveArenaState(nextState);
      }
      setCommandInput('');
      setStepFeedback({
        isCorrect: true,
        message: isNowSolved ? 'عاش يا بطل! التحدي اتحل بالكامل.' : 'ممتاز! الخطوة دي صح.',
        detail: activeStep.explanationAr,
      });
      setShowHint(false);
      setRevealedStep(false);
    } else {
      setStepFeedback({
        isCorrect: false,
        message: result.message,
        detail: result.detail,
      });
    }
  };

  const handleConfirmReset = () => {
    const next = resetArenaChallenge(arenaState, activeChallenge.id);
    setArenaState(next);
    setCommandInput('');
    setStepFeedback(null);
    setShowHint(false);
    setRevealedStep(false);
    setShowCompletedLog(false);
    setConfirmReset(null);
  };

  const activeIndexInList = activeChallenge
    ? challenges.findIndex((c) => c.id === activeChallenge.id)
    : -1;
  const nextChallenge =
    activeIndexInList >= 0 && activeIndexInList < challenges.length - 1
      ? challenges[activeIndexInList + 1]
      : null;

  return (
    <div className="ga-root">
      {/* Top Progress & Rank Bar */}
      <div className="brutal-card ga-stats-bar">
        <div className="ga-stats-left">
          <div className="ga-rank-pill">
            <Award size={17} strokeWidth={2.5} />
            <span>RANK: {rank.toUpperCase()}</span>
          </div>
          <div className="ga-score-text">
            <strong>
              {hydrated ? solvedCount : 0} / {challenges.length}
            </strong>{' '}
            Challenges Solved ({hydrated ? pct : 0}%)
          </div>
        </div>

        <div className="ga-stats-right">
          <div className="ga-bar-track">
            <div className="ga-bar-fill" style={{ width: `${hydrated ? pct : 0}%` }} />
          </div>
        </div>
      </div>

      {/* Mobile-only Drawer Trigger */}
      <button
        type="button"
        className="brutal-btn ga-mobile-list-trigger"
        onClick={() => setMobileListOpen(true)}
      >
        <span className="ga-mobile-trigger-left">
          <ListFilter size={16} strokeWidth={2.5} />
          <span>
            {activeChallenge
              ? `Challenges (${challenges.length}) · #${activeChallenge.code}`
              : `Browse All ${challenges.length} Challenges`}
          </span>
        </span>
        <ChevronDown size={16} strokeWidth={2.5} style={{ transform: 'rotate(-90deg)' }} />
      </button>

      {mobileListOpen && (
        <div
          className="ga-list-backdrop"
          onClick={() => setMobileListOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Main 2-Column Arena Workspace */}
      <div className="ga-grid">
        {/* LEFT: 85 Challenges Browser (Slide-over Drawer on Mobile) */}
        <aside
          className={`brutal-card ga-list-panel ${mobileListOpen ? 'is-open' : ''}`}
          aria-label="Arena Challenges List"
        >
          <div className="ga-list-header">
            <div className="ga-list-title-row">
              <div className="ga-list-title">Challenges ({challenges.length})</div>
              <button
                type="button"
                className="ga-list-close"
                onClick={() => setMobileListOpen(false)}
                aria-label="Close challenges list"
              >
                <X size={18} strokeWidth={2.6} />
              </button>
            </div>
            <div className="ga-filters">
              <ArenaDropdown
                label="Filter by level"
                value={levelFilter}
                onChange={setLevelFilter}
                options={[
                  { value: 'all', label: 'All Levels' },
                  ...levels.map((lvl) => ({
                    value: String(lvl.id),
                    label: `Level ${lvl.id} (${lvl.lessons})`,
                  })),
                ]}
              />

              <ArenaDropdown
                label="Filter by status"
                value={statusFilter}
                onChange={setStatusFilter}
                options={[
                  { value: 'all', label: 'All Status' },
                  { value: 'unsolved', label: 'Unsolved' },
                  { value: 'solved', label: 'Solved' },
                ]}
              />
            </div>
          </div>

          <div className="ga-list-scroll">
            {filteredChallenges.map((c) => {
              const isSolved = Boolean(arenaState.challenges[c.id]?.solved);
              const isActive = activeChallenge ? c.id === activeChallenge.id : false;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => selectChallenge(c.id)}
                  className={`ga-item-btn ${isActive ? 'is-active' : ''} ${
                    isSolved ? 'is-solved' : ''
                  }`}
                >
                  <span className="ga-item-code">{c.code}</span>
                  <span className="ga-item-title">{c.title}</span>
                  <span className="ga-item-meta">
                    {isSolved ? (
                      <CheckCircle2 size={15} strokeWidth={2.75} style={{ color: '#16A34A' }} />
                    ) : (
                      <span className="ga-lvl-tag">L{c.level}</span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </aside>

        {/* RIGHT: Welcome Hub OR Active Challenge Arena */}
        <section className="brutal-card ga-workspace" aria-label="Challenge Workspace">
          {!activeChallenge ? (
            <div className="ga-hub-empty">
              <div className="ga-hub-badge-row">
                <span className="brutal-badge" style={{ backgroundColor: 'var(--color-accent-secondary)' }}>
                  GITLABS ARENA · {challenges.length} CHALLENGES
                </span>
              </div>

              <div className="ga-hub-icon-box" aria-hidden="true">
                <svg
                  width="36"
                  height="36"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="var(--color-accent-primary)"
                  strokeWidth="2.5"
                  strokeLinecap="square"
                >
                  <circle cx="6" cy="6" r="3" />
                  <circle cx="18" cy="8" r="3" />
                  <circle cx="6" cy="18" r="3" />
                  <path d="M6 9v6" />
                  <path d="M6 15c0-4 12-1 12-4" />
                </svg>
              </div>

              <h2 className="ga-hub-title rtl-text">
                {solvedCount > 0
                  ? `عاش! حليت ${solvedCount} من ${challenges.length} تحدي لحد دلوقتي`
                  : 'جاهز تبدأ تحديات GitLabs؟'}
              </h2>

              <p className="ga-hub-desc rtl-text">
                {solvedCount > 0
                  ? `كمّل من التحدي اللي عليه الدور (#${nextUnsolvedChallenge.code} — ${nextUnsolvedChallenge.title}) أو اختار أي مسألة من القائمة على الشمال.`
                  : 'مواقف شغل حقيقية بين فريق التطوير — اختار مستوى أو ابدأ بالترتيب من التحدي رقم 01 واكتب الأوامر بإيدك.'}
              </p>

              <div className="ga-hub-cta-row">
                <button
                  type="button"
                  className="brutal-btn brutal-btn-primary"
                  onClick={() => selectChallenge(nextUnsolvedChallenge.id)}
                >
                  <span>
                    {solvedCount > 0
                      ? `Continue #${nextUnsolvedChallenge.code} · ${nextUnsolvedChallenge.title}`
                      : `Start Challenge #01 · ${challenges[0]?.title}`}
                  </span>
                  <ArrowRight size={16} strokeWidth={2.5} />
                </button>
              </div>

              <div className="ga-hub-levels">
                {levels.map((lvl) => {
                  const lvlChallenges = challenges.filter((c) => c.level === lvl.id);
                  const lvlSolved = lvlChallenges.filter((c) => arenaState.challenges[c.id]?.solved).length;
                  const firstUnsolved =
                    lvlChallenges.find((c) => !arenaState.challenges[c.id]?.solved) || lvlChallenges[0];
                  return (
                    <button
                      key={lvl.id}
                      type="button"
                      className="ga-hub-level-btn"
                      onClick={() => {
                        setLevelFilter(String(lvl.id));
                        if (firstUnsolved) selectChallenge(firstUnsolved.id);
                      }}
                    >
                      <div className="ga-hub-lvl-top">
                        <strong>{lvl.title}</strong>
                        <span className="ga-hub-lvl-count">
                          {lvlSolved}/{lvlChallenges.length}
                        </span>
                      </div>
                      <span className="ga-hub-lvl-meta">Challenges {lvl.range} · {lvl.lessons}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <>
              <div className="ga-ws-header">
                <div className="ga-ws-badges">
                  <button
                    type="button"
                    className="brutal-badge ga-hub-back-btn"
                    onClick={() => {
                      selectChallenge(null);
                    }}
                    title="Back to GitLabs Hub"
                  >
                    ← Hub
                  </button>
                  <span className="brutal-badge">CHALLENGE {activeChallenge.code}</span>
                  <span className="brutal-badge">LEVEL {activeChallenge.level}</span>
              {activeChallenge.lessonRef && (
                <a
                  href={`/topics/${activeChallenge.lessonRef.slug}`}
                  className="brutal-badge"
                  style={{ backgroundColor: 'var(--color-accent-secondary)', textDecoration: 'none' }}
                  title={activeChallenge.lessonRef.title}
                >
                  LESSON {String(activeChallenge.lessonRef.number).padStart(2, '0')} ↗
                </a>
              )}
              {challengeProgress.solved && (
                <span className="brutal-badge brutal-badge-beginner">ACCEPTED ✓</span>
              )}
            </div>
            <h2 className="ga-ws-title">{activeChallenge.title}</h2>
          </div>

          <div className="ga-ws-body">
            {/* Live Visual Simulation */}
            <ArenaIllustration
              visual={activeChallenge.visual}
              solved={challengeProgress.solved}
              completedSteps={challengeProgress.completedSteps}
              totalSteps={activeChallenge.steps.length}
            />

            {/* Story Prompt */}
            <div className="ga-story-box">
              <p className="rtl-text ga-story-text">{activeChallenge.storyAr}</p>
              <div className="ga-repo-bar">
                <span>
                  <strong>Branch:</strong> <code>{activeChallenge.repoState.branch}</code>
                </span>
                <span>
                  <strong>Remote:</strong> <code>{activeChallenge.repoState.remote}</code>
                </span>
                {activeChallenge.repoState.files.length > 0 && (
                  <span>
                    <strong>Files:</strong>{' '}
                    <code>{activeChallenge.repoState.files.join(', ')}</code>
                  </span>
                )}
              </div>
            </div>

            {/* Active Step Runner OR Solved Banner (Stays fixed in place!) */}
            {challengeProgress.solved ? (
              <div className="ga-solved-box">
                <div className="ga-solved-copy rtl-text">
                  <strong>عاش يا بطل!</strong> خلصت كل خطوات تحدي{' '}
                  <code>{activeChallenge.title}</code> بنجاح.
                </div>
                {nextChallenge && (
                  <button
                    type="button"
                    onClick={() => selectChallenge(nextChallenge.id)}
                    className="brutal-btn brutal-btn-primary ga-next-btn rtl-text"
                  >
                    <span>التحدي اللي بعده ({nextChallenge.code})</span>
                    <ArrowRight size={15} strokeWidth={2.5} />
                  </button>
                )}
              </div>
            ) : (
              activeStep && (
                <div className="ga-step-card">
                  <div className="ga-step-head">
                    <span className="brutal-badge">
                      STEP {currentStepIndex + 1} OF {activeChallenge.steps.length}
                    </span>
                  </div>
                  <p className="rtl-text ga-step-inst">{activeStep.instructionAr}</p>

                  <form onSubmit={handleStepSubmit} className="pl-cmd-form">
                    <div className="pl-cmd-input-row">
                      <span className="pl-cmd-prompt" aria-hidden="true">$</span>
                      <input
                        type="text"
                        value={commandInput}
                        onChange={(e) => setCommandInput(e.target.value)}
                        placeholder="Type your Git command..."
                        className="pl-cmd-input"
                        autoComplete="off"
                        autoCapitalize="none"
                        spellCheck={false}
                      />
                    </div>

                    <div className="ga-step-actions">
                      <button
                        type="submit"
                        className="brutal-btn brutal-btn-primary pl-submit-btn rtl-text"
                      >
                        <Send size={15} strokeWidth={2.5} />
                        <span>تحقق من الخطوة</span>
                      </button>
                    </div>
                  </form>

                  {stepFeedback && (
                    <div
                      className={`pl-feedback-box ${
                        stepFeedback.isCorrect ? 'is-correct' : 'is-wrong'
                      }`}
                    >
                      <div className="pl-fb-head rtl-text">
                        {stepFeedback.isCorrect ? (
                          <CheckCircle2 size={17} strokeWidth={2.5} />
                        ) : (
                          <XCircle size={17} strokeWidth={2.5} />
                        )}
                        <strong>{stepFeedback.message}</strong>
                      </div>
                      <p className="pl-fb-detail rtl-text">{stepFeedback.detail}</p>

                      {/* Smart Lesson Reference on Mistake */}
                      {!stepFeedback.isCorrect && activeChallenge.lessonRef && (
                        <a
                          href={`/topics/${activeChallenge.lessonRef.slug}`}
                          className="ga-ref-link"
                        >
                          <BookOpen size={15} strokeWidth={2.5} />
                          <span>
                            Need a refresher? Review Lesson {String(activeChallenge.lessonRef.number).padStart(2, '0')}:{' '}
                            {activeChallenge.lessonRef.title} →
                          </span>
                        </a>
                      )}
                    </div>
                  )}

                </div>
              )
            )}

            {/* Collapsible Completed Steps (Below terminal so active input never jumps) */}
            {challengeProgress.commands && challengeProgress.commands.length > 0 && (
              <div className="ga-completed-wrap">
                <button
                  type="button"
                  className="ga-completed-toggle"
                  onClick={() => setShowCompletedLog((v) => !v)}
                >
                  <CheckCircle2 size={14} strokeWidth={2.5} style={{ color: '#16A34A' }} />
                  <span>
                    Completed Steps ({challengeProgress.commands.length}/{activeChallenge.steps.length})
                  </span>
                  <ChevronDown
                    size={14}
                    strokeWidth={2.5}
                    style={{
                      transform: showCompletedLog ? 'rotate(180deg)' : 'none',
                      transition: 'transform 0.15s ease',
                    }}
                  />
                </button>

                {showCompletedLog && (
                  <div className="ga-steps-log">
                    {challengeProgress.commands.map((item, idx) => (
                      <div key={idx} className="ga-log-row">
                        <div className="ga-log-cmd">
                          <CheckCircle2 size={15} strokeWidth={2.5} />
                          <code>$ {item.command}</code>
                        </div>
                        <span className="rtl-text ga-log-exp">{item.explanationAr}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Reset Controls */}
            <div className="pl-reset-bar">
              {confirmReset ? (
                <div className="pl-confirm-box rtl-text">
                  <span>متأكد إنك عايز تعيد التحدي ده من الأول؟</span>
                  <div className="pl-confirm-btns">
                    <button
                      type="button"
                      onClick={handleConfirmReset}
                      className="brutal-btn brutal-btn-primary pl-confirm-yes"
                    >
                      أيوه، امسح
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(null)}
                      className="brutal-btn pl-confirm-no"
                    >
                      إلغاء
                    </button>
                  </div>
                </div>
              ) : (
                (currentStepIndex > 0 || challengeProgress.solved) && (
                  <div className="pl-reset-btns" style={{ justifyContent: 'flex-end' }}>
                    <button
                      type="button"
                      onClick={() => setConfirmReset('challenge')}
                      className="pl-reset-link"
                    >
                      <RotateCcw size={13} strokeWidth={2.5} />
                      <span>Reset Challenge</span>
                    </button>
                  </div>
                )
              )}
            </div>
          </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
