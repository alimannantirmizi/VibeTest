import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Bell,
  BellRing,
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
    <div className="max-w-3xl mx-auto px-4 py-10 pb-24">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        {/* Hero */}
        <div className="text-center mb-10">
          <p className="text-xs uppercase tracking-[0.4em] text-violet-300/80 font-bold mb-3">
            ⚔️ QuestAcademy
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold glow-text mb-3">
            Learn like it's a game.
          </h1>
          <p className="text-gray-400 max-w-xl mx-auto">
            Pick a quest, journey through its story, battle bosses, and let the coaching corner
            patch every gap — explained like you're 10.
          </p>
        </div>

        {/* Unfinished-game reminders */}
        {stale.map((m) => (
          <motion.div
            key={m.courseId}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            className="card border-amber-400/40 bg-amber-500/[0.07] p-4 mb-4 flex items-center gap-3 flex-wrap"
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
        <div className="grid sm:grid-cols-2 gap-4 mb-10">
          {courses.map((course) => {
            const meta = metaFor(course.id);
            return (
              <div
                key={course.id}
                className="card card-hover p-6 relative group"
                onClick={() => onSelectCourse(course)}
              >
                {course.generated && (
                  <button
                    className="absolute top-3 right-3 p-1.5 rounded-lg text-gray-600 hover:text-red-400 hover:bg-red-500/10 opacity-0 group-hover:opacity-100 transition-all"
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
                <div className="text-4xl mb-3">{course.emoji}</div>
                <h3 className="font-bold mb-1 leading-snug">{course.title}</h3>
                <p className="text-xs text-gray-400 mb-4">{course.tagline}</p>
                {meta ? (
                  meta.completed ? (
                    <p className="text-xs font-semibold text-amber-300 flex items-center gap-1.5">
                      <Trophy size={13} /> Conquered! Play again anytime.
                    </p>
                  ) : (
                    <div>
                      <div className="progress-track !h-1.5 mb-1.5">
                        <div
                          className="progress-fill"
                          style={{ width: `${Math.max(meta.percentComplete, 2)}%` }}
                        />
                      </div>
                      <p className="text-xs text-gray-400 flex items-center gap-1.5">
                        <Play size={11} /> {meta.percentComplete}% — continue where you stopped
                      </p>
                    </div>
                  )
                ) : (
                  <p className="text-xs font-semibold text-violet-300 flex items-center gap-1.5">
                    <Swords size={13} /> New adventure
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {/* AI course generator */}
        <h2 className="text-sm uppercase tracking-widest text-gray-400 font-bold mb-4">
          Or forge a new quest with AI
        </h2>
        <div className="card p-6">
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
              <code className="text-gray-400">.env.local</code>. The built-in quest works without it.
            </p>
          )}
        </div>
      </motion.div>
    </div>
  );
}
