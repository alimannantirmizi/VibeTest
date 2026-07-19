import { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import type { OrderingQuestion } from '../../types';
import { shuffledDifferent } from '../../lib/shuffle';

interface Props {
  question: OrderingQuestion;
  revealed: boolean;
  onGrade: (correct: boolean) => void;
}

export function OrderingView({ question, revealed, onGrade }: Props) {
  const displayItems = useMemo(
    () => shuffledDifferent(question.items),
    [question.id], // eslint-disable-line react-hooks/exhaustive-deps
  );
  /** Indices into displayItems, in the order the player tapped them. */
  const [sequence, setSequence] = useState<number[]>([]);

  const tap = (i: number) => {
    if (revealed) return;
    setSequence((prev) => (prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]));
  };

  const playerOrder = sequence.map((i) => displayItems[i]);
  const isCorrect =
    playerOrder.length === question.items.length &&
    playerOrder.every((item, i) => item === question.items[i]);

  const itemClass = (i: number) => {
    if (revealed) {
      const pos = sequence.indexOf(i);
      const correctHere = pos !== -1 && displayItems[i] === question.items[pos];
      return `option-btn text-sm ${correctHere ? 'option-correct' : 'option-wrong'}`;
    }
    return `option-btn text-sm ${sequence.includes(i) ? 'option-selected' : ''}`;
  };

  return (
    <div className="space-y-4">
      <p className="text-xs uppercase tracking-widest text-cyan-300/80 font-semibold">
        Tap the items in the correct order (tap again to undo)
      </p>
      <div className="space-y-3">
        {displayItems.map((item, i) => {
          const pos = sequence.indexOf(i);
          return (
            <button key={i} className={itemClass(i)} onClick={() => tap(i)}>
              <span
                className={`inline-flex w-7 h-7 mr-3 rounded-full items-center justify-center text-xs font-bold align-middle border ${
                  pos !== -1
                    ? 'bg-violet-500 border-violet-400 text-white'
                    : 'border-white/25 text-gray-500'
                }`}
              >
                {pos !== -1 ? pos + 1 : '·'}
              </span>
              {item}
            </button>
          );
        })}
      </div>
      {revealed && !isCorrect && (
        <div className="card p-4 text-sm">
          <p className="font-semibold text-gray-300 mb-2">Correct order:</p>
          <ol className="list-decimal list-inside space-y-1 text-gray-300">
            {question.items.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ol>
        </div>
      )}
      {!revealed && (
        <div className="flex gap-3">
          <button
            className="btn-ghost"
            disabled={sequence.length === 0}
            onClick={() => setSequence([])}
          >
            <RotateCcw size={16} /> Reset
          </button>
          <button
            className="btn-primary flex-1"
            disabled={sequence.length !== displayItems.length}
            onClick={() => onGrade(isCorrect)}
          >
            Lock in order
          </button>
        </div>
      )}
    </div>
  );
}
