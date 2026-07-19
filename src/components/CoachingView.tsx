import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Baby, GraduationCap, Lightbulb } from 'lucide-react';
import type { Course, CourseProgress } from '../types';
import { conceptForTag, missedQuestionsForTags } from '../lib/progress';

interface Props {
  course: Course;
  progress: CourseProgress;
  afterBoss: boolean;
  onDone: () => void;
}

/**
 * One coaching card per open gap: the concept re-explained like the player
 * is 10, its key points, and the specific question(s) they missed.
 */
export function CoachingView({ course, progress, afterBoss, onDone }: Props) {
  const gaps = progress.openGaps;
  const [index, setIndex] = useState(0);
  const tag = gaps[index];
  const concept = conceptForTag(course, tag);
  const missed = missedQuestionsForTags(course, progress, [tag]);
  const last = index === gaps.length - 1;

  // Defensive: if there is somehow nothing to coach, skip ahead.
  useEffect(() => {
    if (!tag) onDone();
  }, [tag, onDone]);
  if (!tag) return null;

  return (
    <motion.div
      key={tag}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4"
    >
      <div className="card p-6 sm:p-8 border-cyan-400/30">
        <div className="flex items-center justify-between mb-4">
          <p className="text-xs uppercase tracking-widest text-cyan-300 font-bold flex items-center gap-1.5">
            <GraduationCap size={15} /> Coaching corner
          </p>
          <span className="chip border-white/15 text-gray-400 bg-white/5">
            Gap {index + 1} of {gaps.length}
          </span>
        </div>

        <p className="text-sm text-gray-400 mb-4">
          {afterBoss
            ? 'The boss found a weak spot in your armor. Let\'s patch it before moving on.'
            : 'You stumbled here — totally normal. Let\'s make this concept impossible to forget.'}
        </p>

        {concept ? (
          <>
            <h2 className="text-xl font-bold mb-3">{concept.title}</h2>
            <div className="rounded-xl border border-cyan-400/30 bg-cyan-500/10 p-4 mb-4">
              <p className="text-xs uppercase tracking-widest text-cyan-300 font-bold mb-1.5 flex items-center gap-1.5">
                <Baby size={14} /> Like you're 10
              </p>
              <p className="text-sm text-cyan-100/90 leading-relaxed">{concept.eli10}</p>
            </div>
            <p className="text-sm text-gray-300 leading-relaxed mb-4">{concept.explanation}</p>
            <ul className="space-y-2 mb-2">
              {concept.keyPoints.map((kp, i) => (
                <li key={i} className="text-sm text-gray-300 flex gap-2">
                  <span className="text-cyan-400 shrink-0">◆</span> {kp}
                </li>
              ))}
            </ul>
          </>
        ) : (
          <h2 className="text-xl font-bold mb-3 capitalize">{tag.replace(/-/g, ' ')}</h2>
        )}
      </div>

      {missed.map((q) => (
        <div key={q.id} className="card p-5 border-amber-400/20">
          <p className="text-xs uppercase tracking-widest text-amber-300/90 font-bold mb-2">
            The one that got you
          </p>
          <p className="text-sm text-gray-300 mb-3">{q.prompt}</p>
          <p className="text-sm text-gray-300 flex gap-2 mb-2">
            <Lightbulb size={15} className="text-amber-300 mt-0.5 shrink-0" />
            <span>{q.explanation}</span>
          </p>
          <p className="text-sm text-cyan-200/90 flex gap-2">
            <Baby size={15} className="text-cyan-300 mt-0.5 shrink-0" />
            <span>{q.eli10}</span>
          </p>
        </div>
      ))}

      <button
        className="btn-primary w-full"
        onClick={() => (last ? onDone() : setIndex(index + 1))}
      >
        {last ? 'All gaps cleared — continue the quest' : 'Next gap'} <ArrowRight size={18} />
      </button>
    </motion.div>
  );
}
