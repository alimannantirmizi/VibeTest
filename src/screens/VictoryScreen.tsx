import { motion } from 'motion/react';
import { Clock, Flame, Home, Map, RotateCcw, Target, Trophy, Zap } from 'lucide-react';
import type { Course, CourseProgress } from '../types';
import { formatPlayTime } from '../lib/progress';
import { Confetti } from '../components/Confetti';

interface Props {
  course: Course;
  progress: CourseProgress;
  onHome: () => void;
  onMap: () => void;
  onReplay: () => void;
}

export function VictoryScreen({ course, progress, onHome, onMap, onReplay }: Props) {
  const records = Object.values(progress.answers);
  const total = records.length;
  const correct = records.filter((r) => r.correct).length;
  const accuracy = total === 0 ? 0 : Math.round((correct / total) * 100);
  const gotchasDodged = records.filter((r) => r.wasGotcha && r.correct).length;
  const gapsCleared = progress.clearedGaps.length;

  const stats = [
    { icon: Zap, label: 'XP earned', value: String(progress.xp), color: 'text-amber-300' },
    { icon: Target, label: 'Accuracy', value: `${accuracy}%`, color: 'text-emerald-300' },
    { icon: Flame, label: 'Best streak', value: String(progress.bestStreak), color: 'text-orange-400' },
    { icon: Clock, label: 'Time played', value: formatPlayTime(progress.playTimeMs), color: 'text-cyan-300' },
  ];

  return (
    <div className="max-w-2xl mx-auto px-4 py-16 pb-24 text-center">
      <Confetti />
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', damping: 14 }}
      >
        <motion.div
          animate={{ rotate: [0, -8, 8, -4, 4, 0] }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="inline-block"
        >
          <Trophy size={72} className="text-amber-300 mx-auto mb-6 drop-shadow-[0_0_24px_rgba(251,191,36,0.6)]" />
        </motion.div>
        <p className="text-xs uppercase tracking-[0.4em] text-amber-300 font-bold mb-3">
          Quest complete
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold glow-text mb-3">
          {course.world.name} is saved!
        </h1>
        <p className="text-gray-400 mb-10">
          You finished <span className="text-white font-medium">{course.title}</span> as its{' '}
          {course.world.heroRole}.
          {gotchasDodged > 0 && <> You dodged {gotchasDodged} gotcha trap{gotchasDodged > 1 ? 's' : ''}.</>}
          {gapsCleared > 0 && <> {gapsCleared} knowledge gap{gapsCleared > 1 ? 's' : ''} found and coached away.</>}
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-10">
          {stats.map(({ icon: Icon, label, value, color }) => (
            <div key={label} className="card p-4">
              <Icon size={18} className={`${color} mx-auto mb-2`} />
              <p className="text-xl font-bold font-mono">{value}</p>
              <p className="text-[11px] text-gray-500 uppercase tracking-wider">{label}</p>
            </div>
          ))}
        </div>

        <div className="flex gap-3 justify-center flex-wrap">
          <button className="btn-primary" onClick={onReplay}>
            <RotateCcw size={16} /> Play again
          </button>
          <button className="btn-ghost" onClick={onMap}>
            <Map size={16} /> View the map
          </button>
          <button className="btn-ghost" onClick={onHome}>
            <Home size={16} /> More quests
          </button>
        </div>
      </motion.div>
    </div>
  );
}
