import { CheckCircle2, XCircle } from 'lucide-react';

export default function MultipleChoice({
  options,
  selectedIndex,
  correctIndex,
  isSubmitted,
  onSelect,
}) {
  return (
    <div className="pl-mc-list">
      {options.map((opt, idx) => {
        const isPicked = selectedIndex === idx;
        const isRight = idx === correctIndex;

        let stateClass = '';
        if (isSubmitted && isPicked) {
          stateClass = isRight ? 'is-correct' : 'is-wrong';
        }

        return (
          <button
            key={idx}
            type="button"
            onClick={() => onSelect(idx)}
            className={`brutal-btn pl-mc-btn rtl-text ${stateClass}`}
            aria-pressed={isPicked}
          >
            <span style={{ flex: 1, minWidth: 0 }}>{opt}</span>
            {isSubmitted && isPicked && (
              <span className="pl-mc-icon" aria-hidden="true">
                {isRight ? (
                  <CheckCircle2 size={17} strokeWidth={2.5} />
                ) : (
                  <XCircle size={17} strokeWidth={2.5} />
                )}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
