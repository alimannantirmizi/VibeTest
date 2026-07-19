import { useState } from 'react';
import type { McqQuestion } from '../../types';

interface Props {
  question: McqQuestion;
  revealed: boolean;
  onGrade: (correct: boolean) => void;
}

export function McqView({ question, revealed, onGrade }: Props) {
  const [selected, setSelected] = useState<number | null>(null);

  const classFor = (i: number) => {
    if (!revealed) return selected === i ? 'option-btn option-selected' : 'option-btn';
    if (i === question.correctIndex) return 'option-btn option-correct';
    if (i === selected) return 'option-btn option-wrong';
    return 'option-btn opacity-50';
  };

  return (
    <div className="space-y-3">
      {question.options.map((opt, i) => (
        <button
          key={i}
          className={classFor(i)}
          disabled={revealed}
          onClick={() => setSelected(i)}
        >
          <span className="font-mono text-xs text-gray-400 mr-3">{String.fromCharCode(65 + i)}</span>
          {opt}
        </button>
      ))}
      {!revealed && (
        <button
          className="btn-primary w-full mt-2"
          disabled={selected === null}
          onClick={() => onGrade(selected === question.correctIndex)}
        >
          Lock in answer
        </button>
      )}
    </div>
  );
}
