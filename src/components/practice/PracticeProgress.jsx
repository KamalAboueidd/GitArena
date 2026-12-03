export default function PracticeProgress({
  total,
  answeredCount,
  correctCount,
  activeIndex,
  answers,
  questions,
  onSelectIndex,
}) {
  const pct = total > 0 ? Math.round((answeredCount / total) * 100) : 0;
  const firstUnansweredIndex = questions.findIndex((q) => !answers[q.id]);
  const maxUnlockedIndex = firstUnansweredIndex === -1 ? questions.length - 1 : firstUnansweredIndex;

  return (
    <div className="pl-progress">
      <div className="pl-progress-top">
        <span className="pl-progress-label">
          PROGRESS: {answeredCount}/{total} ANSWERED · {correctCount} CORRECT
        </span>
        <span className="pl-progress-pct">{pct}%</span>
      </div>

      <div className="pl-progress-track">
        <div className="pl-progress-fill" style={{ width: `${pct}%` }} />
      </div>

      <div className="pl-dots-row" role="tablist" aria-label="Questions">
        {questions.map((q, idx) => {
          const ans = answers[q.id];
          const isCurrent = idx === activeIndex;
          const isLocked = idx > maxUnlockedIndex;
          const statusClass = ans
            ? ans.isCorrect
              ? 'is-correct'
              : 'is-wrong'
            : 'is-unanswered';

          return (
            <button
              key={q.id}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              aria-label={`Question ${idx + 1}${isLocked ? ' (Locked)' : ''}`}
              disabled={isLocked}
              onClick={() => {
                if (!isLocked) onSelectIndex(idx);
              }}
              className={`pl-dot-btn ${statusClass} ${isCurrent ? 'is-current' : ''} ${
                isLocked ? 'is-locked' : ''
              }`}
            >
              {idx + 1}
            </button>
          );
        })}
      </div>
    </div>
  );
}
