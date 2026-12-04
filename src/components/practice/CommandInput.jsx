import { HelpCircle, RotateCcw, Send } from 'lucide-react';

export default function CommandInput({
  value,
  onChange,
  onSubmit,
  onClear,
  brokenCommand,
  template,
  placeholder,
  isSolved = false,
  canShowHint = false,
  showHint = false,
  onToggleHint,
}) {
  const isTemplateFill = Boolean(template && /_{2,}/.test(template));
  const resolvedPlaceholder =
    placeholder ||
    (isTemplateFill
      ? 'اكتب الكلمة الناقصة بس (أو الأمر كامل)...'
      : brokenCommand
        ? 'اكتب الكلمة المتصححة بس (أو الأمر كامل)...'
        : 'Type the Git command here...');
  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (isSolved) return;
    onSubmit();
  };

  return (
    <div className="pl-cmd-wrap">
      {brokenCommand && (
        <div className="pl-broken-box">
          <span className="pl-broken-label">BROKEN COMMAND:</span>
          <code>$ {brokenCommand}</code>
        </div>
      )}

      {template && (
        <div className="pl-template-box">
          <span className="pl-template-label">TEMPLATE:</span>
          <code>{template}</code>
        </div>
      )}

      <form onSubmit={handleFormSubmit} className="pl-cmd-form">
        <div className="pl-cmd-input-row">
          <span className="pl-cmd-prompt" aria-hidden="true">$</span>
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={resolvedPlaceholder}
            className="pl-cmd-input"
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
          />
        </div>

        <div className="pl-cmd-actions">
          {!isSolved && (
            <button type="submit" className="brutal-btn brutal-btn-primary pl-submit-btn rtl-text">
              <Send size={15} strokeWidth={2.5} />
              <span>تحقق من الإجابة</span>
            </button>
          )}
          {canShowHint && (
            <button
              type="button"
              onClick={onToggleHint}
              className="brutal-btn pl-helper-btn rtl-text"
            >
              <HelpCircle size={14} strokeWidth={2.5} />
              <span>{showHint ? 'إخفاء التلميح' : 'تلميح'}</span>
            </button>
          )}
          {(isSolved || value) && (
            <button
              type="button"
              onClick={onClear}
              className="brutal-btn pl-clear-btn rtl-text"
              title="امسح وجرب تاني"
            >
              <RotateCcw size={14} strokeWidth={2.5} />
              <span>مسح</span>
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
