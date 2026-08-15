import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Bell,
  BellRing,
  BookOpen,
  Loader2,
  Play,
  Sparkles,
  Swords,
  Trash2,
  Trophy,
  Wand2,
} from 'lucide-react';
import type { Course, SavedGameMeta } from '../types';
import {
  notificationPermission,
  requestNotificationPermission,
  staleUnfinishedGames,
  timeAgo,
} from '../lib/reminders';
import { hasApiKey } from '../lib/gemini';
import { accentVars, courseAccent } from '../lib/courseTheme';

interface Props {
  courses: Course[];
  savedGames: SavedGameMeta[];
  onSelectCourse: (course: Course) => void;
  onGenerate: (topic: string) => Promise<void>;
  onDeleteGenerated: (courseId: string) => void;
}

export function HomeScreen({
  courses,
  savedGames,
  onSelectCourse,
  onGenerate,
  onDeleteGenerated,
}: Props) {
  const [topic, setTopic] = useState('');
  const [generating, setGenerating] = useState(false);
  const [genError, setGenError] = useState<string | null>(null);
  const [notifState, setNotifState] = useState(notificationPermission());

  const metaFor = (courseId: string) => savedGames.find((m) => m.courseId === courseId);
  const stale = staleUnfinishedGames(savedGames);

  // Total challenge count across all built-in + generated courses, for the scope line.
  const totalChallenges = useMemo(
    () =>
      courses.reduce(
        (sum, c) =>
          sum +
          c.domains.reduce(
            (d, dom) =>
              d +
              dom.bossQuestions.length +
              dom.chapters.reduce((cc, ch) => cc + ch.questions.length, 0),
            0,
          ),
        0,
      ),
    [courses],
  );

  const generate = async () => {
    if (!topic.trim() || generating) return;
    setGenerating(true);
    setGenError(null);
    try {
      await onGenerate(topic.trim());
      setTopic('');
    } catch (e) {
      setGenError(e instanceof Error ? e.message : 'Something went wrong. Please try again.');
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 pb-24">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        {/* Hero */}
        <div className="text-center mb-8">
          <motion.p
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.4em] text-violet-200/90 font-bold mb-5 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur"
          >
            <Swords size={13} className="text-amber-300" /> QuestAcademy
          </motion.p>
          <h1 className="text-4xl sm:text-6xl font-bold glow-text mb-4 leading-[1.05] text-balance">
            Learn like it's{' '}
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-300 to-amber-300 bg-clip-text text-transparent">
              a game.
            </span>
          </h1>
          <p className="text-gray-300/90 max-w-xl mx-auto text-base sm:text-lg">
            Pick a quest, journey through its story, battle bosses, and let the coaching corner
            patch every gap — explained like you're 10.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-mono text-gray-400">
            <span className="flex items-center gap-1.5">
              <BookOpen size={13} className="text-cyan-300" /> {courses.length} quests
            </span>
            <span className="flex items-center gap-1.5">
              <Swords size={13} className="text-amber-300" /> {totalChallenges} challenges
            </span>
            <span className="flex items-center gap-1.5">
              <Wand2 size={13} className="text-violet-300" /> ∞ AI-forged quests
            </span>
          </div>
        </div>

        {/* Unfinished-game reminders */}
        {stale.map((m) => (
          <motion.div
            key={m.courseId}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            className="card border-amber-400/40 bg-amber-500/[0.08] p-4 mb-4 flex items-center gap-3 flex-wrap"
          >
            <BellRing size={18} className="text-amber-300 shrink-0" />
            <p className="text-sm flex-1 min-w-52">
              <span className="font-semibold text-amber-200">Your quest awaits!</span>{' '}
              You paused <span className="font-medium">{m.courseTitle}</span> at{' '}
              {m.percentComplete}% — last played {timeAgo(m.lastPlayedAt)}.
            </p>
            {(() => {
              const course = courses.find((c) => c.id === m.courseId);
              return course ? (
                <button className="btn-primary !px-4 !py-2 text-sm" onClick={() => onSelectCourse(course)}>
                  <Play size={14} /> Resume
                </button>
              ) : null;
            })()}
          </motion.div>
        ))}

        {/* Notification opt-in */}
        {notifState === 'default' && (
          <div className="card p-4 mb-8 flex items-center gap-3 flex-wrap">
            <Bell size={18} className="text-cyan-300 shrink-0" />
            <p className="text-sm text-gray-300 flex-1 min-w-52">
              Want a nudge when you leave a quest unfinished? Enable reminder notifications.
            </p>
            <button
              className="btn-ghost text-sm"
              onClick={async () => {
                await requestNotificationPermission();
                setNotifState(notificationPermission());
              }}
            >
              Enable reminders
            </button>
          </div>
        )}
        {notifState === 'granted' && (
          <p className="text-xs text-gray-500 mb-8 flex items-center gap-1.5">
            <BellRing size={13} className="text-emerald-400" /> Reminders on — if you wander off
            mid-quest, we'll call you back.
          </p>
        )}

        {/* Course cards */}
        <h2 className="text-sm uppercase tracking-widest text-gray-400 font-bold mb-4">
          Choose your quest
        </h2>
        <div className="grid sm:grid-cols-2 gap-5 mb-12">
          {courses.map((course, i) => {
            const meta = metaFor(course.id);
            const accent = courseAccent(course.id);
            const domainCount = course.domains.length;
            return (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.04 * i }}
                className="quest-card group"
                style={accentVars(accent)}
                onClick={() => onSelectCourse(course)}
              >
                {/* Gradient banner + floating emoji */}
                <div className="quest-card-banner">
                  <div className="absolute -bottom-6 left-5 text-5xl quest-emoji">{course.emoji}</div>
                  {course.generated && (
                    <span className="absolute top-3 left-4 chip border-white/25 text-white/90 bg-black/25 backdrop-blur">
                      <Wand2 size={11} /> AI
                    </span>
                  )}
                  {course.generated && (
                    <button
                      className="absolute top-3 right-3 p-1.5 rounded-lg text-white/70 hover:text-white hover:bg-black/30 transition-colors z-10"
                      title="Delete this generated quest"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (confirm(`Delete "${course.title}" and its progress?`))
                          onDeleteGenerated(course.id);
                      }}
                    >
                      <Trash2 size={15} />
                    </button>
                  )}
                </div>

                <div className="p-5 pt-8">
                  <h3 className="font-bold text-lg leading-snug mb-1">{course.title}</h3>
                  <p className="text-xs text-gray-400 mb-4">{course.tagline}</p>

                  <div className="flex items-center gap-3 text-[11px] text-gray-500 font-mono mb-4">
                    <span className="flex items-center gap-1">
                      <BookOpen size={11} /> {domainCount} domains
                    </span>
                    <span className="text-white/15">·</span>
                    <span>{course.world.name}</span>
                  </div>

                  {meta ? (
                    meta.completed ? (
                      <p className="text-xs font-semibold text-amber-300 flex items-center gap-1.5">
                        <Trophy size={13} /> Conquered! Play again anytime.
                      </p>
                    ) : (
                      <div>
                        <div className="progress-track !h-2 mb-1.5" style={accentVars(accent)}>
                          <div
                            className="progress-fill"
                            style={{ width: `${Math.max(meta.percentComplete, 3)}%` }}
                          />
                        </div>
                        <p className="text-xs text-gray-400 flex items-center justify-between">
                          <span className="flex items-center gap-1.5">
                            <Play size={11} /> Continue where you stopped
                          </span>
                          <span className="font-mono">{meta.percentComplete}%</span>
                        </p>
                      </div>
                    )
                  ) : (
                    <p
                      className="text-xs font-semibold flex items-center gap-1.5"
                      style={{ color: accent.from }}
                    >
                      <Swords size={13} /> New adventure
                      <ArrowRight
                        size={13}
                        className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all"
                      />
                    </p>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* AI course generator */}
        <h2 className="text-sm uppercase tracking-widest text-gray-400 font-bold mb-4">
          Or forge a new quest with AI
        </h2>
        <div className="card p-6 border-violet-400/20">
          <p className="text-sm text-gray-400 mb-4 flex items-start gap-2">
            <Wand2 size={16} className="text-violet-300 mt-0.5 shrink-0" />
            Type any course, exam, or topic — Gemini writes a full story-driven quest with
            chapters, bosses, gotchas, and coaching.
          </p>
          <div className="flex gap-3 flex-wrap">
            <input
              className="flex-1 min-w-56 px-4 py-3 rounded-xl bg-white/5 border border-white/15 focus:border-violet-400 focus:outline-none focus:ring-1 focus:ring-violet-400/50 placeholder:text-gray-600 text-sm"
              placeholder='e.g. "PMP exam", "Kubernetes basics", "Spanish verb tenses"…'
              value={topic}
              disabled={generating}
              onChange={(e) => setTopic(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && generate()}
            />
            <button className="btn-primary" disabled={!topic.trim() || generating} onClick={generate}>
              {generating ? (
                <>
                  <Loader2 size={17} className="animate-spin" /> Forging…
                </>
              ) : (
                <>
                  <Sparkles size={17} /> Forge quest
                </>
              )}
            </button>
          </div>
          {generating && (
            <p className="text-xs text-gray-500 mt-3 animate-pulse">
              The AI is writing your storyline, questions, and coaching — takes ~30 seconds.
            </p>
          )}
          {genError && <p className="text-sm text-red-400 mt-3">{genError}</p>}
          {!hasApiKey() && (
            <p className="text-xs text-gray-500 mt-3">
              Requires a <code className="text-gray-400">GEMINI_API_KEY</code> in{' '}
              <code className="text-gray-400">.env.local</code>. The built-in quests work without it.
            </p>
          )}
        </div>
      </motion.div>
    </div>
  );
}
