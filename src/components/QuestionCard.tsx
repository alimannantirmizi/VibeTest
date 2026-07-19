import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Baby, Lightbulb, Skull, Sparkles } from 'lucide-react';
import type { Question } from '../types';
import { McqView } from './questions/McqView';
import { MultiView } from './questions/MultiView';
import { MatchingView } from './questions/MatchingView';
import { OrderingView } from './questions/OrderingView';

interface Props {
  question: Question;
  isBoss?: boolean;
  xpForCorrect: number;
  onAnswered: (correct: boolean) => void;
  onContinue: () => void;
}

const DIFFICULTY_STYLE: Record<Question['difficulty'], string> = {
  core: 'border-emerald-400/40 text-emerald-300 bg-emerald-500/10',
  medium: 'border-amber-400/40 text-amber-300 bg-amber-500/10',
  advanced: 'border-red-400/40 text-red-300 bg-red-500/10',
};

const DIFFICULTY_LABEL: Record<Question['difficulty'], string> = {
  core: 'Core',
  medium: 'Medium',
  advanced: 'Advanced',
};

export function QuestionCard({ question, isBoss, xpForCorrect, onAnswered, onContinue }: Props) {
  const [result, setResult] = useState<'correct' | 'wrong' | null>(null);
  const revealed = result !== null;

  const handleGrade = (correct: boolean) => {
    setResult(correct ? 'correct' : 'wrong');
    onAnswered(correct);
  };

  const views = {
    mcq: McqView,
    multi: MultiView,
    matching: MatchingView,
    ordering: OrderingView,
  } as const;

  return (
    <motion.div
      key={question.id}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      className={`card p-6 sm:p-8 ${isBoss ? 'border-red-500/30' : ''}`}
    >
      <div className="flex flex-wrap items-center gap-2 mb-5">
        {isBoss && (
          <span className="chip border-red-400/50 text-red-300 bg-red-500/10">
            <Skull size={12} /> Boss battle
          </span>
        )}
        <span className={`chip ${DIFFICULTY_STYLE[question.difficulty]}`}>
          {DIFFICULTY_LABEL[question.difficulty]}
        </span>
        <span className="chip border-white/15 text-gray-400 bg-white/5">
          +{xpForCorrect} XP
        </span>
      </div>

      <h2 className="text-lg sm:text-xl font-semibold leading-snug mb-6">{question.prompt}</h2>

      {(() => {
        const View = views[question.type];
        return <View question={question as never} revealed={revealed} onGrade={handleGrade} />;
      })()}

      {revealed && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 space-y-4"
        >
          {result === 'correct' ? (
            <div className="rounded-xl border border-emerald-400/40 bg-emerald-500/10 p-4">
              <p className="font-bold text-emerald-300 flex items-center gap-2">
                <Sparkles size={18} />
                {question.gotcha ? 'You dodged a trap! 🪤' : 'Correct!'} +{xpForCorrect} XP
              </p>
              {question.gotcha && (
                <p className="text-sm text-emerald-200/80 mt-1">
                  This was a gotcha question built around a common misconception — and it didn't fool you.
                </p>
              )}
            </div>
          ) : (
            <div className="rounded-xl border border-red-400/40 bg-red-500/10 p-4">
              <p className="font-bold text-red-300">
                {question.gotcha ? '🪤 Gotcha! That was a trap.' : 'Not quite.'}
              </p>
              <p className="text-sm text-red-200/70 mt-1">
                No worries — this concept goes on your coaching list and we'll clear it up together.
              </p>
            </div>
          )}

          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
            <p className="text-sm text-gray-300 flex gap-2">
              <Lightbulb size={16} className="text-amber-300 mt-0.5 shrink-0" />
              <span>{question.explanation}</span>
            </p>
          </div>

          {result === 'wrong' && (
            <div className="rounded-xl border border-cyan-400/30 bg-cyan-500/10 p-4">
              <p className="text-xs uppercase tracking-widest text-cyan-300 font-bold mb-1.5 flex items-center gap-1.5">
                <Baby size={14} /> Like you're 10
              </p>
              <p className="text-sm text-cyan-100/90">{question.eli10}</p>
            </div>
          )}

          <button className="btn-primary w-full" onClick={onContinue}>
            Continue <ArrowRight size={18} />
          </button>
        </motion.div>
      )}
    </motion.div>
  );
}
