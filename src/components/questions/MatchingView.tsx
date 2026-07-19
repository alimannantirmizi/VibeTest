import { useMemo, useState } from 'react';
import { Check, X } from 'lucide-react';
import type { MatchingQuestion } from '../../types';
import { shuffled } from '../../lib/shuffle';

interface Props {
  question: MatchingQuestion;
  revealed: boolean;
  onGrade: (correct: boolean) => void;
}

const PAIR_COLORS = [
  'border-violet-400 bg-violet-500/20 text-violet-200',
  'border-cyan-400 bg-cyan-500/20 text-cyan-200',
  'border-amber-400 bg-amber-500/20 text-amber-200',
  'border-pink-400 bg-pink-500/20 text-pink-200',
  'border-emerald-400 bg-emerald-500/20 text-emerald-200',
];

export function MatchingView({ question, revealed, onGrade }: Props) {
  // Right column is shuffled once per mount; left column keeps authored order.
  const rightItems = useMemo(
    () => shuffled(question.pairs.map((p) => p.right)),
    [question.id], // eslint-disable-line react-hooks/exhaustive-deps
  );
  const [activeLeft, setActiveLeft] = useState<number | null>(null);
  /** leftIndex -> rightIndex (into rightItems) */
  const [links, setLinks] = useState<Record<number, number>>({});

  const rightToLeft = useMemo(() => {
    const map: Record<number, number> = {};
    for (const [l, r] of Object.entries(links)) map[r as number] = Number(l);
    return map;
  }, [links]);

  const clickLeft = (i: number) => {
    if (revealed) return;
    if (links[i] !== undefined) {
      // Unpair on click.
      setLinks((prev) => {
        const next = { ...prev };
        delete next[i];
        return next;
      });
      setActiveLeft(i);
      return;
    }
    setActiveLeft(activeLeft === i ? null : i);
  };

  const clickRight = (ri: number) => {
    if (revealed) return;
    const pairedLeft = rightToLeft[ri];
    if (pairedLeft !== undefined) {
      setLinks((prev) => {
        const next = { ...prev };
        delete next[pairedLeft];
        return next;
      });
      return;
    }
    if (activeLeft === null) return;
    setLinks((prev) => ({ ...prev, [activeLeft]: ri }));
    setActiveLeft(null);
  };

  const allPaired = Object.keys(links).length === question.pairs.length;

  const isPairCorrect = (leftIdx: number) =>
    rightItems[links[leftIdx]] === question.pairs[leftIdx].right;

  const grade = () => onGrade(question.pairs.every((_, i) => isPairCorrect(i)));

  const leftClass = (i: number) => {
    if (revealed) {
      return `option-btn text-sm ${isPairCorrect(i) ? 'option-correct' : 'option-wrong'}`;
    }
    if (links[i] !== undefined) {
      return `option-btn text-sm ${PAIR_COLORS[i % PAIR_COLORS.length]}`;
    }
    return `option-btn text-sm ${activeLeft === i ? 'option-selected' : ''}`;
  };

  const rightClass = (ri: number) => {
    const pairedLeft = rightToLeft[ri];
    if (revealed) {
      if (pairedLeft === undefined) return 'option-btn text-sm opacity-50';
      return `option-btn text-sm ${isPairCorrect(pairedLeft) ? 'option-correct' : 'option-wrong'}`;
    }
    if (pairedLeft !== undefined) {
      return `option-btn text-sm ${PAIR_COLORS[pairedLeft % PAIR_COLORS.length]}`;
    }
    return 'option-btn text-sm';
  };

  return (
    <div className="space-y-4">
      <p className="text-xs uppercase tracking-widest text-cyan-300/80 font-semibold">
        Tap an item on the left, then its match on the right
      </p>
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-3">
          {question.pairs.map((p, i) => (
            <button key={i} className={leftClass(i)} onClick={() => clickLeft(i)}>
              {p.left}
            </button>
          ))}
        </div>
        <div className="space-y-3">
          {rightItems.map((r, ri) => (
            <button key={ri} className={rightClass(ri)} onClick={() => clickRight(ri)}>
              {r}
            </button>
          ))}
        </div>
      </div>
      {revealed && !question.pairs.every((_, i) => isPairCorrect(i)) && (
        <div className="card p-4 text-sm space-y-1.5">
          <p className="font-semibold text-gray-300 mb-2">Correct pairings:</p>
          {question.pairs.map((p, i) => (
            <p key={i} className="flex items-start gap-2 text-gray-300">
              {isPairCorrect(i) ? (
                <Check size={16} className="text-emerald-400 mt-0.5 shrink-0" />
              ) : (
                <X size={16} className="text-red-400 mt-0.5 shrink-0" />
              )}
              <span>
                <span className="text-white">{p.left}</span>
                <span className="text-gray-500 mx-1.5">→</span>
                {p.right}
              </span>
            </p>
          ))}
        </div>
      )}
      {!revealed && (
        <button className="btn-primary w-full" disabled={!allPaired} onClick={grade}>
          Lock in matches
        </button>
      )}
    </div>
  );
}
