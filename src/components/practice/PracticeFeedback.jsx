import { useState } from 'react';
import { CheckCircle2, HelpCircle, Info } from 'lucide-react';

export default function PracticeFeedback({
  answerState,
  hintAr,
  hasCommandInput,
  externalShowHint,
}) {
  const [internalShowHint, setInternalShowHint] = useState(false);

  const hasSubmitted = Boolean(answerState);
  const isCorrect = Boolean(answerState?.isCorrect);
  const isControlledExternally = typeof externalShowHint === 'boolean';
  const showHint = isControlledExternally ? externalShowHint : internalShowHint;
  const canShowHint = Boolean(hintAr) && !isCorrect && (!hasSubmitted || hasCommandInput);

  return (
    <div className="pl-feedback-area">
      {!isControlledExternally && canShowHint && (
        <div className="pl-helper-row">
          <button
            type="button"
            onClick={() => setInternalShowHint((prev) => !prev)}
            className="brutal-btn pl-helper-btn rtl-text"
          >
            <HelpCircle size={14} strokeWidth={2.5} />
            <span>{showHint ? 'إخفاء التلميح' : 'تلميح (Hint)'}</span>
          </button>
        </div>
      )}

      {showHint && canShowHint && (
        <div className="pl-hint-box rtl-text">
          <strong>تلميح:</strong> {hintAr}
        </div>
      )}

      {hasSubmitted && (
        <div className={`pl-feedback-box ${isCorrect ? 'is-correct' : 'is-wrong'}`}>
          <div className="pl-fb-head rtl-text">
            {isCorrect ? (
              <CheckCircle2 size={18} strokeWidth={2.5} />
            ) : (
              <Info size={18} strokeWidth={2.5} />
            )}
            <strong>{answerState.message}</strong>
          </div>
          {answerState.detail && (
            <p className="pl-fb-detail rtl-text">{answerState.detail}</p>
          )}
        </div>
      )}
    </div>
  );
}
