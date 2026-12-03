import { useState } from 'react';
import { ChevronLeft, ChevronRight, Play, RotateCcw } from 'lucide-react';

export default function LessonSimulator({ simulation }) {
  const [stepIdx, setStepIdx] = useState(0);

  if (!simulation || !Array.isArray(simulation.steps) || simulation.steps.length === 0) {
    return null;
  }

  const steps = simulation.steps;
  const current = steps[stepIdx] || steps[0];

  return (
    <section className="brutal-card ls-sim-card" aria-label="Interactive Lesson Simulation">
      <div className="ls-sim-head">
        <div className="ls-sim-title-wrap rtl-text">
          <span className="ls-sim-badge">
            <Play size={11} strokeWidth={2.8} />
            <span>LIVE SIMULATION</span>
          </span>
          <h3 className="ls-sim-title">{simulation.titleAr}</h3>
          <p className="ls-sim-scenario">{simulation.scenarioAr}</p>
        </div>

        <button
          type="button"
          className="brutal-btn ls-sim-reset-btn"
          onClick={() => setStepIdx(0)}
          title="إعادة المحاكاة"
          aria-label="Reset simulation"
        >
          <RotateCcw size={13} strokeWidth={2.5} />
          <span>إعادة</span>
        </button>
      </div>

      {/* Step Selector Pills */}
      <div className="ls-sim-steps-bar" role="tablist" aria-label="Simulation steps">
        {steps.map((s, idx) => (
          <button
            key={idx}
            type="button"
            role="tab"
            aria-selected={idx === stepIdx}
            onClick={() => setStepIdx(idx)}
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

        <div className="ls-sim-stages">
          {current.stages.map((st, i) => (
            <div key={i} className={`ls-sim-stage is-${st.status}`}>
              <div className="ls-sim-stage-name">{st.name}</div>
              <div className="ls-sim-stage-detail rtl-text">{st.detail}</div>
            </div>
          ))}
        </div>

        <p className="ls-sim-explain rtl-text">{current.explainAr}</p>

        <div className="ls-sim-nav">
          <button
            type="button"
            className="brutal-btn ls-sim-nav-btn"
            disabled={stepIdx === 0}
            onClick={() => setStepIdx((p) => Math.max(0, p - 1))}
          >
            <ChevronLeft size={15} strokeWidth={2.5} />
            <span>الخطوة السابقة</span>
          </button>

          <span className="ls-sim-counter">
            {stepIdx + 1} / {steps.length}
          </span>

          <button
            type="button"
            className="brutal-btn brutal-btn-primary ls-sim-nav-btn"
            disabled={stepIdx === steps.length - 1}
            onClick={() => setStepIdx((p) => Math.min(steps.length - 1, p + 1))}
          >
            <span>الخطوة التالية</span>
            <ChevronRight size={15} strokeWidth={2.5} />
          </button>
        </div>
      </div>
    </section>
  );
}
