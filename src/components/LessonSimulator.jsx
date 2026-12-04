import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react';

export default function LessonSimulator({ simulation }) {
  const [stepIdx, setStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const steps = simulation?.steps || [];

  useEffect(() => {
    if (!isPlaying || steps.length <= 1) return;
    const timer = setInterval(() => {
      setStepIdx((prev) => {
        if (prev >= steps.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1800);
    return () => clearInterval(timer);
  }, [isPlaying, steps.length]);

  if (!simulation || steps.length === 0) {
    return null;
  }

  const current = steps[stepIdx] || steps[0];

  function handlePlayToggle() {
    if (isPlaying) {
      setIsPlaying(false);
      return;
    }
    if (stepIdx >= steps.length - 1) {
      setStepIdx(0);
    }
    setIsPlaying(true);
  }

  function handleReset() {
    setIsPlaying(false);
    setStepIdx(0);
  }

  return (
    <section className="brutal-card ls-sim-card" aria-label="Interactive Lesson Simulation">
      <div className="ls-sim-head">
        <div className="ls-sim-top-bar" dir="ltr">
          <div className="ls-sim-controls">
            <button
              type="button"
              className={`brutal-btn ls-sim-ctrl-btn is-play ${isPlaying ? 'is-playing' : ''}`}
              onClick={handlePlayToggle}
              title={isPlaying ? 'إيقاف التشغيل التلقائي' : 'تشغيل المحاكاة تلقائياً'}
            >
              {isPlaying ? <Pause size={12} strokeWidth={2.7} /> : <Play size={12} strokeWidth={2.7} />}
              <span>{isPlaying ? 'إيقاف' : 'تشغيل'}</span>
            </button>

            <button
              type="button"
              className="brutal-btn ls-sim-ctrl-btn"
              onClick={handleReset}
              title="إعادة المحاكاة من البداية"
              aria-label="Reset simulation"
            >
              <RotateCcw size={12} strokeWidth={2.5} />
              <span>إعادة</span>
            </button>
          </div>

          <h3 className="ls-sim-title rtl-text">{simulation.titleAr}</h3>
        </div>

        <p className="ls-sim-scenario rtl-text">{simulation.scenarioAr}</p>
      </div>

      {/* Step Selector Pills (Strict L-to-R Order) */}
      <div className="ls-sim-steps-bar" dir="ltr" role="tablist" aria-label="Simulation steps">
        {steps.map((s, idx) => (
          <button
            key={idx}
            type="button"
            role="tab"
            aria-selected={idx === stepIdx}
            onClick={() => {
              setIsPlaying(false);
              setStepIdx(idx);
            }}
            className={`ls-sim-step-pill ${idx === stepIdx ? 'is-active' : idx < stepIdx ? 'is-done' : ''}`}
          >
            <span className="ls-sim-step-num">{String(idx + 1).padStart(2, '0')}</span>
            <code className="ls-sim-step-cmd">{s.cmd}</code>
          </button>
        ))}
      </div>

      {/* Active Command & Live State Stages */}
      <div className="ls-sim-body">
        <div className="ls-sim-terminal" dir="ltr">
          <span className="ls-sim-dollar">$</span>
          <code>{current.cmd}</code>
        </div>

        <div className="ls-sim-stages" dir="ltr">
          {current.stages.map((st, i) => (
            <div key={i} className={`ls-sim-stage is-${st.status}`}>
              <div className="ls-sim-stage-name">{st.name}</div>
              <div className="ls-sim-stage-detail rtl-text">{st.detail}</div>
            </div>
          ))}
        </div>

        <div className="ls-sim-legend rtl-text" aria-label="دليل ألوان المحاكاة">
          <span className="ls-sim-legend-item">
            <span className="ls-sim-legend-swatch is-active" aria-hidden="true" />
            <span>برتقالي: شغال هنا دلوقتي</span>
          </span>
          <span className="ls-sim-legend-item">
            <span className="ls-sim-legend-swatch is-done" aria-hidden="true" />
            <span>أخضر: خلص وجاهز</span>
          </span>
          {current.stages.some((st) => st.status === 'warn') && (
            <span className="ls-sim-legend-item">
              <span className="ls-sim-legend-swatch is-warn" aria-hidden="true" />
              <span>أصفر: تعديل أو تحذير</span>
            </span>
          )}
          <span className="ls-sim-legend-item">
            <span className="ls-sim-legend-swatch is-idle" aria-hidden="true" />
            <span>رمادي: مستني دوره</span>
          </span>
        </div>

        <p className="ls-sim-explain rtl-text">{current.explainAr}</p>

        <div className="ls-sim-nav" dir="ltr">
          <button
            type="button"
            className="brutal-btn ls-sim-nav-btn"
            disabled={stepIdx === 0}
            onClick={() => {
              setIsPlaying(false);
              setStepIdx((p) => Math.max(0, p - 1));
            }}
          >
            <ChevronLeft size={15} strokeWidth={2.5} />
            <span>السابق</span>
          </button>

          <span className="ls-sim-counter">
            {stepIdx + 1} / {steps.length}
          </span>

          <button
            type="button"
            className="brutal-btn brutal-btn-primary ls-sim-nav-btn"
            disabled={stepIdx === steps.length - 1}
            onClick={() => {
              setIsPlaying(false);
              setStepIdx((p) => Math.min(steps.length - 1, p + 1));
            }}
          >
            <span>التالي</span>
            <ChevronRight size={15} strokeWidth={2.5} />
          </button>
        </div>
      </div>
    </section>
  );
}
