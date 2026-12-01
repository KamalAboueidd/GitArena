import { useState } from 'react';
import { CheckCircle2, Eye, HelpCircle, Info } from 'lucide-react';
import CopyButton from '../CopyButton';

export default function PracticeFeedback({
  answerState,
  hintAr,
  correctCommand,
  revealed,
  onReveal,
}) {
  const [showHint, setShowHint] = useState(false);

  const hasSubmitted = Boolean(answerState);
  const isCorrect = Boolean(answerState?.isCorrect);
  const canShowHint = Boolean(hintAr) && !isCorrect && !revealed && (!hasSubmitted || Boolean(correctCommand));

  return (
    <div className="pl-feedback-area">
      {(canShowHint || (hasSubmitted && !isCorrect && correctCommand && !revealed)) && (
        <div className="pl-helper-row">
          {canShowHint && (
            <button
              type="button"
              onClick={() => setShowHint((prev) => !prev)}
              className="brutal-btn pl-helper-btn rtl-text"
            >
              <HelpCircle size={14} strokeWidth={2.5} />
              <span>{showHint ? 'إخفاء التلميح' : 'تلميح (Hint)'}</span>
            </button>
          )}

          {hasSubmitted && !isCorrect && correctCommand && !revealed && (
            <button
              type="button"
              onClick={onReveal}
              className="brutal-btn pl-helper-btn rtl-text"
            >
              <Eye size={14} strokeWidth={2.5} />
              <span>اعرض الإجابة الصحيحة</span>
            </button>
          )}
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

      {revealed && correctCommand && (
        <div className="pl-reveal-box">
          <div className="pl-reveal-top">
            <span>CORRECT COMMAND</span>
            <CopyButton text={correctCommand} compact />
          </div>
          <code className="pl-reveal-code">$ {correctCommand}</code>
        </div>
      )}
    </div>
  );
}
