import { Clock, Flame, Home, Zap } from 'lucide-react';
import type { Course, CourseProgress } from '../types';
import { formatPlayTime, percentComplete } from '../lib/progress';

interface Props {
  course: Course;
  progress: CourseProgress;
  onHome: () => void;
}

/** Top bar during gameplay: overall progress, XP, streak, and real play time. */
export function HUD({ course, progress, onHome }: Props) {
  const pct = percentComplete(course, progress);
  return (
    <div className="sticky top-0 z-20 bg-[var(--color-night)]/85 backdrop-blur-md border-b border-white/10">
      <div className="max-w-3xl mx-auto px-4 py-3">
        <div className="flex items-center gap-3">
          <button
            className="btn-ghost !px-3 !py-2 shrink-0"
            onClick={onHome}
            title="Save & exit to home"
          >
            <Home size={16} />
          </button>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between text-[11px] text-gray-400 mb-1">
              <span className="truncate mr-2">
                {course.emoji} {course.title}
              </span>
              <span className="font-mono shrink-0">{pct}% complete</span>
            </div>
            <div className="progress-track !h-2.5">
              <div className="progress-fill" style={{ width: `${Math.max(pct, 2)}%` }} />
            </div>
          </div>
          <div className="flex items-center gap-3 shrink-0 text-xs font-mono">
            <span className="flex items-center gap-1 text-amber-300" title="XP earned">
              <Zap size={13} /> {progress.xp}
            </span>
            <span
              className={`flex items-center gap-1 ${progress.streak >= 3 ? 'text-orange-400' : 'text-gray-500'}`}
              title="Current correct-answer streak"
            >
              <Flame size={13} /> {progress.streak}
            </span>
            <span className="hidden sm:flex items-center gap-1 text-cyan-300" title="Actual time playing">
              <Clock size={13} /> {formatPlayTime(progress.playTimeMs)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
