import { useState } from 'react';
import { CheckCircle2, ChevronDown, ChevronUp, Terminal, XCircle } from 'lucide-react';
import CopyButton from './CopyButton';

export default function MiniPractice({ practice }) {
  const [showSolution, setShowSolution] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);

  if (!practice) return null;

  return (
    <section className="brutal-card mp-card" aria-label="Mini Practice">
      <div className="mp-header">
        <div className="mp-header-left">
          <span className="mp-badge">MINI PRACTICE</span>
          <h3 className="mp-title rtl-text">{practice.title}</h3>
        </div>
      </div>

      <div className="mp-body">
        <p className="rtl-text mp-scenario">{practice.scenario}</p>

        {practice.tasks && practice.tasks.length > 0 && (
          <ol className="mp-tasks">
            {practice.tasks.map((task, idx) => (
              <li key={idx} className="mp-task-item">
                <span className="mp-task-num">{idx + 1}</span>
                <span className="rtl-text mp-task-text">{task}</span>
              </li>
            ))}
          </ol>
        )}

        {practice.question && practice.options && (
          <div className="mp-quiz">
            <p className="rtl-text mp-quiz-q">{practice.question}</p>
            <div className="mp-options">
              {practice.options.map((opt, idx) => {
                const isPicked = selectedOption === idx;
                const isCorrect = idx === practice.correctIndex;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedOption(idx)}
                    className={`brutal-btn mp-opt-btn rtl-text ${
                      isPicked
                        ? isCorrect
                          ? 'brutal-btn-secondary'
                          : 'mp-opt-wrong'
                        : ''
                    }`}
                  >
                    <span style={{ flex: 1, minWidth: 0 }}>{opt}</span>
                    {isPicked &&
                      (isCorrect ? (
                        <CheckCircle2 size={16} strokeWidth={2.5} />
                      ) : (
                        <XCircle size={16} strokeWidth={2.5} />
                      ))}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div className="mp-actions">
          <button
            type="button"
            onClick={() => setShowSolution((prev) => !prev)}
            className="brutal-btn brutal-btn-primary mp-toggle-btn rtl-text"
            aria-expanded={showSolution}
          >
            {showSolution ? (
              <>
                <ChevronUp size={16} strokeWidth={2.5} />
                <span>إخفاء الحل</span>
              </>
            ) : (
              <>
                <ChevronDown size={16} strokeWidth={2.5} />
                <span>اعرض الحل والشرح</span>
              </>
            )}
          </button>
        </div>

        {showSolution && (
          <div className="mp-solution">
            <div className="mp-sol-code-box">
              <div className="mp-sol-topbar">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Terminal size={14} strokeWidth={2.5} />
                  <span>SOLUTION</span>
                </span>
                <CopyButton text={practice.solutionCommands} compact />
              </div>
              <pre className="mp-sol-pre">
                <code>{practice.solutionCommands}</code>
              </pre>
            </div>
            <p className="rtl-text mp-sol-explain">{practice.explanationAr}</p>
          </div>
        )}
      </div>
    </section>
  );
}
