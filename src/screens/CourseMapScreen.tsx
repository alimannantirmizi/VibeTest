import { motion } from 'motion/react';
import {
  ArrowLeft,
  BookOpen,
  Check,
  Clock,
  Flame,
  Lock,
  Play,
  RotateCcw,
  Skull,
  Zap,
} from 'lucide-react';
import type { Course, CourseProgress } from '../types';
import { formatPlayTime, percentComplete } from '../lib/progress';

interface Props {
  course: Course;
  progress: CourseProgress;
  onPlay: () => void;
  onBack: () => void;
  onRestart: () => void;
}

type NodeStatus = 'done' | 'current' | 'locked';

export function CourseMapScreen({ course, progress, onPlay, onBack, onRestart }: Props) {
  const pct = percentComplete(course, progress);

  const chapterStatus = (di: number, ci: number): NodeStatus => {
    if (progress.completed || di < progress.domainIndex) return 'done';
    if (di > progress.domainIndex) return 'locked';
    if (progress.phase === 'boss' || progress.phase === 'boss-coaching') return 'done';
    if (ci < progress.chapterIndex) return 'done';
    if (ci === progress.chapterIndex) return 'current';
    return 'locked';
  };

  const bossStatus = (di: number): NodeStatus => {
    if (progress.completed || di < progress.domainIndex) return 'done';
    if (di > progress.domainIndex) return 'locked';
    return progress.phase === 'boss' || progress.phase === 'boss-coaching' ? 'current' : 'locked';
  };

  const NodeIcon = ({ status, boss }: { status: NodeStatus; boss?: boolean }) => (
    <span
      className={`w-9 h-9 rounded-full border flex items-center justify-center shrink-0 ${
        status === 'done'
          ? 'bg-emerald-500/20 border-emerald-400/60 text-emerald-300'
          : status === 'current'
            ? 'bg-violet-500/30 border-violet-400 text-violet-200 shadow-[0_0_14px_rgba(139,92,246,0.5)]'
            : 'bg-white/5 border-white/15 text-gray-600'
      }`}
    >
      {status === 'done' ? (
        <Check size={16} />
      ) : status === 'current' ? (
        <Play size={14} />
      ) : boss ? (
        <Skull size={15} />
      ) : (
        <Lock size={14} />
      )}
    </span>
  );

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 pb-24">
      <button className="btn-ghost mb-6" onClick={onBack}>
        <ArrowLeft size={16} /> All quests
      </button>

      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <div className="card p-6 sm:p-8 mb-6">
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold mb-1">
                {course.emoji} {course.title}
              </h1>
              <p className="text-sm text-gray-400">
                {course.world.name} · you are the {course.world.heroRole}
              </p>
            </div>
            <div className="flex gap-4 text-sm font-mono">
              <span className="flex items-center gap-1.5 text-amber-300">
                <Zap size={15} /> {progress.xp} XP
              </span>
              <span className="flex items-center gap-1.5 text-orange-400">
                <Flame size={15} /> best {progress.bestStreak}
              </span>
              <span className="flex items-center gap-1.5 text-cyan-300">
                <Clock size={15} /> {formatPlayTime(progress.playTimeMs)}
              </span>
            </div>
          </div>

          <div className="mt-5">
            <div className="flex justify-between text-xs text-gray-400 mb-1.5">
              <span>Journey to the end of the game</span>
              <span className="font-mono">{pct}%</span>
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${Math.max(pct, 1)}%` }} />
            </div>
          </div>

          <div className="mt-6 flex gap-3 flex-wrap">
            <button className="btn-primary flex-1 min-w-44" onClick={onPlay}>
              <Play size={17} />
              {progress.completed
                ? 'Review the quest'
                : pct === 0
                  ? 'Begin the quest'
                  : 'Continue where you stopped'}
            </button>
            {pct > 0 && (
              <button
                className="btn-ghost"
                onClick={() => {
                  if (confirm('Restart this quest from the beginning? Your progress will be reset.'))
                    onRestart();
                }}
              >
                <RotateCcw size={15} /> Restart
              </button>
            )}
          </div>
        </div>

        <div className="space-y-5">
          {course.domains.map((d, di) => (
            <div key={d.id} className="card p-5 sm:p-6">
              <p className="text-[11px] uppercase tracking-widest text-gray-500 font-mono mb-1">
                {d.examWeight}
              </p>
              <h2 className="font-bold text-lg mb-4">{d.title}</h2>
              <div className="space-y-3">
                {d.chapters.map((c, ci) => {
                  const status = chapterStatus(di, ci);
                  return (
                    <div
                      key={c.id}
                      className={`flex items-center gap-3 ${status === 'locked' ? 'opacity-50' : ''}`}
                    >
                      <NodeIcon status={status} />
                      <div className="min-w-0">
                        <p className="text-sm font-medium truncate flex items-center gap-2">
                          <BookOpen size={13} className="text-gray-500 shrink-0" /> {c.title}
                        </p>
                        <p className="text-xs text-gray-500">
                          {c.scenes.length} concepts · {c.questions.length} challenges
                        </p>
                      </div>
                    </div>
                  );
                })}
                {(() => {
                  const status = bossStatus(di);
                  return (
                    <div
                      className={`flex items-center gap-3 ${status === 'locked' ? 'opacity-50' : ''}`}
                    >
                      <NodeIcon status={status} boss />
                      <div>
                        <p className="text-sm font-medium text-red-300/90 flex items-center gap-2">
                          <Skull size={13} className="shrink-0" /> Boss: {d.bossName}
                        </p>
                        <p className="text-xs text-gray-500">
                          {d.bossQuestions.length} advanced challenges · double XP
                        </p>
                      </div>
                    </div>
                  );
                })()}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
