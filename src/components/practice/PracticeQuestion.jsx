import { useEffect, useState } from 'react';
import MultipleChoice from './MultipleChoice';
import CommandInput from './CommandInput';
import PracticeFeedback from './PracticeFeedback';
import { validateCommandAnswer } from '../../utils/command-validator';

const TYPE_LABELS = {
  'multiple-choice': 'MULTIPLE CHOICE',
  'true-false': 'TRUE / FALSE',
  'write-command': 'WRITE THE COMMAND',
  'fix-command': 'FIX THE COMMAND',
  'predict-output': 'PREDICT THE OUTPUT',
  'complete-command': 'COMPLETE THE COMMAND',
};

export default function PracticeQuestion({
  question,
  index,
  total,
  savedAnswer,
  onSaveAnswer,
}) {
  const isCommandType =
    question.type === 'write-command' ||
    question.type === 'fix-command' ||
    question.type === 'complete-command';

  const [typedValue, setTypedValue] = useState(savedAnswer?.value || '');

  useEffect(() => {
    setTypedValue(typeof savedAnswer?.value === 'string' ? savedAnswer.value : '');
  }, [question.id, savedAnswer?.value]);

  const handleMultipleChoiceSelect = (optionIndex) => {
    const isCorrect = optionIndex === question.correctIndex;
    onSaveAnswer(question.id, {
      value: optionIndex,
      isCorrect,
      message: isCorrect
        ? 'ممتاز! إجابة صحيحة.'
        : 'غلطة بسيطة، تعالى نفهم السبب.',
      detail: question.explanationAr,
      attempts: (savedAnswer?.attempts || 0) + 1,
      revealed: savedAnswer?.revealed || false,
    });
  };

  const handleCommandSubmit = () => {
    let candidateInput = typedValue.trim();
    if (
      question.template &&
      /_{2,}/.test(question.template) &&
      candidateInput &&
      !candidateInput.toLowerCase().startsWith('git ')
    ) {
      candidateInput = question.template.replace(/_{2,}/, candidateInput);
    }
    const result = validateCommandAnswer(candidateInput, question);
    onSaveAnswer(question.id, {
      value: typedValue,
      isCorrect: result.isCorrect,
      message: result.message,
      detail: result.detail,
      attempts: (savedAnswer?.attempts || 0) + 1,
    });
  };

  return (
    <div className="pl-question-box">
      <div className="pl-q-meta">
        <span className="brutal-badge">{TYPE_LABELS[question.type] || 'PRACTICE'}</span>
        <span className="pl-q-counter">
          QUESTION {index + 1} OF {total}
        </span>
      </div>

      <p className="rtl-text pl-q-prompt">{question.promptAr}</p>

      {isCommandType ? (
        <CommandInput
          value={typedValue}
          onChange={setTypedValue}
          onSubmit={handleCommandSubmit}
          onClear={() => setTypedValue('')}
          brokenCommand={question.brokenCommand}
          template={question.template}
          isSolved={Boolean(savedAnswer?.isCorrect)}
        />
      ) : (
        <MultipleChoice
          options={question.options || []}
          selectedIndex={typeof savedAnswer?.value === 'number' ? savedAnswer.value : null}
          correctIndex={question.correctIndex}
          isSubmitted={Boolean(savedAnswer)}
          onSelect={handleMultipleChoiceSelect}
        />
      )}

      <PracticeFeedback
        answerState={savedAnswer}
        hintAr={question.hintAr}
        hasCommandInput={isCommandType}
      />
    </div>
  );
}
