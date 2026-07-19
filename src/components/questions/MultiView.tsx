import { useState } from 'react';
import { Check } from 'lucide-react';
import type { MultiQuestion } from '../../types';

interface Props {
  question: MultiQuestion;
  revealed: boolean;
  onGrade: (correct: boolean) => void;
}

export function MultiView({ question, revealed, onGrade }: Props) {
  const [selected, setSelected] = useState<Set<number>>(new Set());

  const toggle = (i: number) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  };

  const grade = () => {
    const correct = new Set(question.correctIndices);
    const isCorrect =
      selected.size === correct.size && [...selected].every((i) => correct.has(i));
    onGrade(isCorrect);
  };

  const classFor = (i: number) => {
    const isAnswer = question.correctIndices.includes(i);
    if (!revealed) return selected.has(i) ? 'option-btn option-selected' : 'option-btn';
    if (isAnswer) return 'option-btn option-correct';
    if (selected.has(i)) return 'option-btn option-wrong';
    return 'option-btn opacity-50';
  };

  return (
    <div className="space-y-3">
      <p className="text-xs uppercase tracking-widest text-cyan-300/80 font-semibold">
        Select all that apply
      </p>
      {question.options.map((opt, i) => (
        <button key={i} className={classFor(i)} disabled={revealed} onClick={() => toggle(i)}>
          <span
            className={`inline-flex w-5 h-5 mr-3 rounded border items-center justify-center align-middle ${
              selected.has(i) ? 'bg-violet-500 border-violet-400' : 'border-white/30'
            }`}
          >
            {selected.has(i) && <Check size={14} />}
          </span>
          {opt}
        </button>
      ))}
      {!revealed && (
        <button className="btn-primary w-full mt-2" disabled={selected.size === 0} onClick={grade}>
          Lock in answer
        </button>
      )}
    </div>
  );
}
