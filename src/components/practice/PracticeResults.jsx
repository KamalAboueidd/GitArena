import { Award, RotateCcw } from 'lucide-react';

export default function PracticeResults({
  lessonTitle,
  correctCount,
  total,
  onTryAgain,
}) {
  const pct = total > 0 ? Math.round((correctCount / total) * 100) : 0;

  return (
    <div className="pl-results-box">
      <div className="pl-results-top">
        <span className="pl-results-icon" aria-hidden="true">
          <Award size={26} strokeWidth={2.5} />
        </span>
        <div>
          <div className="pl-results-kicker">CHALLENGE COMPLETE</div>
          <h3 className="pl-results-title rtl-text">
            عاش يا بطل! كده خلصت تدريب {lessonTitle}.
          </h3>
        </div>
      </div>

      <div className="pl-results-stats">
        <div className="pl-stat">
          <span className="pl-stat-val">{pct}%</span>
          <span className="pl-stat-lbl">SCORE</span>
        </div>
        <div className="pl-stat">
          <span className="pl-stat-val">
            {correctCount}/{total}
          </span>
          <span className="pl-stat-lbl">CORRECT</span>
        </div>
        <div className="pl-stat">
          <span className="pl-stat-val">{total}</span>
          <span className="pl-stat-lbl">QUESTIONS</span>
        </div>
      </div>

      <button
        type="button"
        onClick={onTryAgain}
        className="brutal-btn brutal-btn-secondary rtl-text"
      >
        <RotateCcw size={15} strokeWidth={2.5} />
        <span>جرب التحدي تاني</span>
      </button>
    </div>
  );
}
