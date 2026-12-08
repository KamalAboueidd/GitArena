import { useEffect, useState } from 'react';
import { CheckCircle2, ChevronLeft, ChevronRight, Cloud, FlaskConical, RotateCcw } from 'lucide-react';
import PracticeProgress from './PracticeProgress';
import PracticeQuestion from './PracticeQuestion';
import {
  loadLessonPractice,
  resetLessonPractice,
  saveLessonPractice,
} from '../../utils/practice-storage';
import { markTopicCompleted, unmarkTopicCompleted } from '../../utils/progress';
import { AUTH_EVENT, getAuthState, openAuthModal, PRACTICE_SYNC_EVENT } from '../../utils/sync-client';

export default function PracticeLab({ slug, lessonTitle, questions }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [hydrated, setHydrated] = useState(false);
  const [confirmMode, setConfirmMode] = useState(null); // 'lesson' | 'all' | null
  const [auth, setAuth] = useState({ authenticated: false, user: null, syncing: false });
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    const applySavedState = (syncIndex = false) => {
      const saved = loadLessonPractice(slug);
      if (syncIndex) {
        const safeIndex =
          questions.length > 0
            ? Math.min(Math.max(0, saved.activeIndex || 0), questions.length - 1)
            : 0;
        setActiveIndex(safeIndex);
      }
      setAnswers(saved.answers || {});
    };

    applySavedState(true);
    setAuth(getAuthState());
    setHydrated(true);
    setConfirmMode(null);

    const onCloudSync = () => applySavedState(false);
    const onAuth = (e) => setAuth(e.detail || getAuthState());
    window.addEventListener(PRACTICE_SYNC_EVENT, onCloudSync);
    window.addEventListener(AUTH_EVENT, onAuth);
    return () => {
      window.removeEventListener(PRACTICE_SYNC_EVENT, onCloudSync);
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
    if (!auth.authenticated) {
      openAuthModal('سجل دخول بحسابك الأول عشان تحل الأسئلة وتحفظ درجاتك في قاعدة البيانات.');
      return;
    }
    const nextAnswers = {
      ...answers,
      [questionId]: attemptData,
    };
    setAnswers(nextAnswers);
    persistState(activeIndex, nextAnswers);

    const wasAllCorrect = questions.every((q) => Boolean(answers[q.id]?.isCorrect));
    const nextCorrectCount = questions.filter((q) => Boolean(nextAnswers[q.id]?.isCorrect)).length;
    const passed = nextCorrectCount * 2 > questions.length;
    const allCorrect = questions.every((q) => Boolean(nextAnswers[q.id]?.isCorrect));
    if (passed) {
      markTopicCompleted(slug);
    } else {
      unmarkTopicCompleted(slug);
    }
    if (allCorrect && !wasAllCorrect) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 2200);
    }
  };

  const handleSelectIndex = (idx) => {
    setActiveIndex(idx);
  };

  const handleConfirmReset = () => {
    const fresh = resetLessonPractice(slug);
    unmarkTopicCompleted(slug);
    setActiveIndex(fresh.activeIndex);
    setAnswers(fresh.answers);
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
      </div>

      <div className="pl-body">
        {hydrated && (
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
                {correctCount * 2 > questions.length ? (
                  <div className="pl-completed-pill rtl-text">
                    <CheckCircle2 size={16} strokeWidth={2.5} />
                    <span>مكتمل — {correctCount}/{questions.length}</span>
                  </div>
                ) : (
                  <div
                    className="pl-completed-pill rtl-text"
                    style={{
                      backgroundColor: '#FEE2E2',
                      color: '#991B1B',
                      borderColor: '#DC2626',
                    }}
                  >
                    <span>
                      غير مكتمل ({correctCount}/{questions.length}) — لازم تجيب أعلى من النص ({Math.floor(questions.length / 2) + 1}/{questions.length} على الأقل) عشان الدرس يتحسب مكتمل
                    </span>
                  </div>
                )}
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
                  <span>متأكد إنك عايز تمسح إجابات الدرس ده؟</span>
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
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
