import { useEffect, useState } from 'react';
import { CheckCircle2, ChevronLeft, ChevronRight, Cloud, Database, FlaskConical, RotateCcw, Trash2 } from 'lucide-react';
import PracticeProgress from './PracticeProgress';
import PracticeQuestion from './PracticeQuestion';
import {
  loadLessonPractice,
  resetAllPractice,
  resetLessonPractice,
  saveLessonPractice,
} from '../../utils/practice-storage';
import { markTopicCompleted } from '../../utils/progress';
import { AUTH_EVENT, getAuthState, openAuthModal, PRACTICE_SYNC_EVENT } from '../../utils/sync-client';

export default function PracticeLab({ slug, lessonTitle, questions }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [hydrated, setHydrated] = useState(false);
  const [confirmMode, setConfirmMode] = useState(null); // 'lesson' | 'all' | null
  const [auth, setAuth] = useState(getAuthState);
  const [showSkeleton, setShowSkeleton] = useState(true);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    setShowSkeleton(true);
    const skelTimer = setTimeout(() => setShowSkeleton(false), 2000);
    const syncFromStorage = () => {
      const saved = loadLessonPractice(slug);
      const safeIndex =
        questions.length > 0
          ? Math.min(Math.max(0, saved.activeIndex || 0), questions.length - 1)
          : 0;
      setActiveIndex(safeIndex);
      setAnswers(saved.answers || {});
    };

    syncFromStorage();
    setAuth(getAuthState());
    setHydrated(true);
    setConfirmMode(null);

    const onAuth = (e) => setAuth(e.detail || getAuthState());
    window.addEventListener(PRACTICE_SYNC_EVENT, syncFromStorage);
    window.addEventListener(AUTH_EVENT, onAuth);
    return () => {
      clearTimeout(skelTimer);
      window.removeEventListener(PRACTICE_SYNC_EVENT, syncFromStorage);
      window.removeEventListener(AUTH_EVENT, onAuth);
    };
  }, [slug, questions.length]);

  if (!questions || questions.length === 0) return null;

  const answeredCount = questions.filter((q) => Boolean(answers[q.id])).length;
  const correctCount = questions.filter((q) => answers[q.id]?.isCorrect).length;
  const allAnswered = answeredCount === questions.length;
  const currentQuestion = questions[activeIndex] || questions[0];

  const persistState = (nextIndex, nextAnswers) => {
    const isDone = questions.every((q) => Boolean(nextAnswers[q.id]));
    saveLessonPractice(slug, {
      activeIndex: nextIndex,
      answers: nextAnswers,
      completed: isDone,
    });
  };

  const handleSaveAnswer = (questionId, attemptData) => {
    const nextAnswers = {
      ...answers,
      [questionId]: attemptData,
    };
    setAnswers(nextAnswers);
    persistState(activeIndex, nextAnswers);

    const wasDone = questions.every((q) => Boolean(answers[q.id]));
    const isDone = questions.every((q) => Boolean(nextAnswers[q.id]));
    if (isDone) {
      markTopicCompleted(slug);
      if (!wasDone) {
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 2200);
      }
    }
  };

  const handleSelectIndex = (idx) => {
    setActiveIndex(idx);
    persistState(idx, answers);
  };

  const handleConfirmReset = () => {
    if (confirmMode === 'lesson') {
      const fresh = resetLessonPractice(slug);
      setActiveIndex(fresh.activeIndex);
      setAnswers(fresh.answers);
    } else if (confirmMode === 'all') {
      resetAllPractice();
      setActiveIndex(0);
      setAnswers({});
    }
    setConfirmMode(null);
  };

  return (
    <section className="brutal-card pl-section" aria-label="Git Labs">
      {/* Header */}
      <div className="pl-header">
        <div className="pl-header-title">
          <FlaskConical size={20} strokeWidth={2.5} style={{ color: 'var(--color-accent-primary)' }} />
          <div>
            <h2 className="pl-heading">Git Labs</h2>
            <p className="pl-sub">
              You&apos;ve learned the concepts. Now let&apos;s put them into practice!
            </p>
          </div>
        </div>
        <span className="pl-saved-pill" title="Saved automatically in your browser">
          <Database size={12} strokeWidth={2.5} />
          <span>Saved Locally</span>
        </span>
      </div>

      <div className="pl-body">
        {showSkeleton ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }} aria-busy="true" aria-label="Loading questions">
            <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
              {[0, 1, 2, 3, 4, 5, 6, 7].map((dot) => (
                <div key={dot} className="ga-skel" style={{ width: '32px', height: '32px' }} />
              ))}
            </div>
            <div className="ga-skel" style={{ width: '120px', height: '22px' }} />
            <div className="ga-skel" style={{ width: '88%', height: '22px' }} />
            <div className="ga-skel" style={{ width: '64%', height: '18px' }} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', marginTop: '0.35rem' }}>
              {[0, 1, 2, 3].map((opt) => (
                <div key={opt} className="ga-skel" style={{ width: '100%', height: '46px' }} />
              ))}
            </div>
            <div className="ga-skel" style={{ width: '150px', height: '40px', marginTop: '0.25rem' }} />
          </div>
        ) : (
          hydrated && (
          <>
            <PracticeProgress
              total={questions.length}
              answeredCount={answeredCount}
              correctCount={correctCount}
              activeIndex={activeIndex}
              answers={answers}
              questions={questions}
              onSelectIndex={handleSelectIndex}
            />

            <PracticeQuestion
              question={currentQuestion}
              index={activeIndex}
              total={questions.length}
              savedAnswer={answers[currentQuestion.id]}
              onSaveAnswer={handleSaveAnswer}
            />

            {/* Prev / Next Question Navigation */}
            <div className="pl-nav-row">
              <button
                type="button"
                onClick={() => handleSelectIndex(Math.max(0, activeIndex - 1))}
                disabled={activeIndex === 0}
                className="brutal-btn pl-nav-btn"
              >
                <ChevronLeft size={16} strokeWidth={2.5} />
                <span>Previous</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  handleSelectIndex(Math.min(questions.length - 1, activeIndex + 1))
                }
                disabled={activeIndex === questions.length - 1 || !answers[currentQuestion.id]}
                className="brutal-btn pl-nav-btn"
              >
                <span>Next Question</span>
                <ChevronRight size={16} strokeWidth={2.5} />
              </button>
            </div>

            {showConfetti && (
              <div className="pl-confetti-overlay" aria-hidden="true">
                {Array.from({ length: 28 }).map((_, i) => (
                  <span
                    key={i}
                    className="pl-confetti-piece"
                    style={{
                      left: `${(i * 3.6) % 98}%`,
                      animationDelay: `${(i % 7) * 70}ms`,
                      backgroundColor: ['#FF5A36', '#FFD166', '#16A34A', '#0284C7', '#111111'][i % 5],
                    }}
                  />
                ))}
              </div>
            )}

            {allAnswered && (
              <>
                <div className="pl-completed-pill rtl-text">
                  <CheckCircle2 size={16} strokeWidth={2.5} />
                  <span>مكتمل — {correctCount}/{questions.length}</span>
                </div>
                {!auth.authenticated && (
                  <div className="pl-sync-cta">
                    <button
                      type="button"
                      className="us-sync-prompt-btn"
                      onClick={() =>
                        openAuthModal('Sign in with your email to save your lesson score and progress.')
                      }
                    >
                      <Cloud size={14} strokeWidth={2.4} />
                      <span>Sign in to save your {correctCount}/{questions.length} score to your account</span>
                    </button>
                  </div>
                )}
              </>
            )}

            {/* Reset Controls */}
            <div className="pl-reset-bar">
              {confirmMode ? (
                <div className="pl-confirm-box rtl-text">
                  <span>
                    {confirmMode === 'lesson'
                      ? 'متأكد إنك عايز تمسح إجابات الدرس ده؟'
                      : 'تحذير: متأكد إنك عايز تمسح كل بيانات Practice Lab في كل الدروس؟'}
                  </span>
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
                      onClick={() => setConfirmMode(null)}
                      className="brutal-btn pl-confirm-no"
                    >
                      إلغاء
                    </button>
                  </div>
                </div>
              ) : (
                <div className="pl-reset-btns">
                  <button
                    type="button"
                    onClick={() => setConfirmMode('lesson')}
                    className="pl-reset-link"
                  >
                    <RotateCcw size={13} strokeWidth={2.5} />
                    <span>Reset This Lesson</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmMode('all')}
                    className="pl-reset-link is-danger"
                  >
                    <Trash2 size={13} strokeWidth={2.5} />
                    <span>Reset All Practice Data</span>
                  </button>
                </div>
              )}
            </div>
          </>
        )
        )}
      </div>
    </section>
  );
}
