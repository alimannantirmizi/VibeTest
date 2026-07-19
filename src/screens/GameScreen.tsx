import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Skull, Swords } from 'lucide-react';
import type { Course, CourseProgress } from '../types';
import {
  advance,
  BOSS_MULTIPLIER,
  currentQuestion,
  GOTCHA_BONUS,
  XP_BY_DIFFICULTY,
} from '../lib/progress';
import { HUD } from '../components/HUD';
import { StorySceneView } from '../components/StorySceneView';
import { QuestionCard } from '../components/QuestionCard';
import { CoachingView } from '../components/CoachingView';

interface Props {
  course: Course;
  progress: CourseProgress;
  setProgress: (updater: (p: CourseProgress) => CourseProgress) => void;
  onHome: () => void;
  onCompleted: () => void;
}

export function GameScreen({ course, progress, setProgress, onHome, onCompleted }: Props) {
  const [domainIntroSeen, setDomainIntroSeen] = useState<Record<number, boolean>>({});
  const [bossIntroSeen, setBossIntroSeen] = useState<Record<number, boolean>>({});

  const domain = course.domains[progress.domainIndex];
  const chapter = domain?.chapters[progress.chapterIndex];

  const doAdvance = () => {
    setProgress((p) => {
      const next = advance(course, p);
      return { ...next, lastPlayedAt: Date.now() };
    });
  };

  // Completion is triggered on the render after advance() marks it.
  const completed = progress.completed;
  useEffect(() => {
    if (completed) onCompleted();
  }, [completed, onCompleted]);
  if (completed || !domain || !chapter) return null;

  const atDomainStart =
    progress.chapterIndex === 0 && progress.phase === 'story' && progress.sceneIndex === 0;
  const showDomainIntro = atDomainStart && !domainIntroSeen[progress.domainIndex];
  const showBossIntro =
    progress.phase === 'boss' &&
    progress.questionIndex === 0 &&
    !bossIntroSeen[progress.domainIndex];

  const question = currentQuestion(course, progress);
  const isBoss = progress.phase === 'boss';
  const xpForCorrect = question
    ? (XP_BY_DIFFICULTY[question.difficulty] + (question.gotcha ? GOTCHA_BONUS : 0)) *
      (isBoss ? BOSS_MULTIPLIER : 1)
    : 0;

  const handleAnswered = (correct: boolean) => {
    if (!question) return;
    setProgress((p) => {
      const answers = {
        ...p.answers,
        [question.id]: {
          correct,
          attempts: (p.answers[question.id]?.attempts ?? 0) + 1,
          wasGotcha: Boolean(question.gotcha),
        },
      };
      const streak = correct ? p.streak + 1 : 0;
      return {
        ...p,
        answers,
        xp: correct ? p.xp + xpForCorrect : p.xp,
        streak,
        bestStreak: Math.max(p.bestStreak, streak),
        openGaps:
          !correct && !p.openGaps.includes(question.conceptTag)
            ? [...p.openGaps, question.conceptTag]
            : p.openGaps,
        lastPlayedAt: Date.now(),
      };
    });
  };

  return (
    <div className="min-h-screen">
      <HUD course={course} progress={progress} onHome={onHome} />
      <div className="max-w-3xl mx-auto px-4 py-8 pb-24">
        {/* Location breadcrumb */}
        <p className="text-xs text-gray-500 font-mono mb-4">
          {domain.examWeight} · {domain.title}
          {progress.phase !== 'boss' && progress.phase !== 'boss-coaching' && (
            <> · Chapter {progress.chapterIndex + 1}: {chapter.title}</>
          )}
        </p>

        {showDomainIntro ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="card p-8 border-violet-400/30 text-center"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-violet-300 font-bold mb-3">
              New domain unlocked
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold mb-2 glow-text">{domain.title}</h1>
            <p className="text-sm text-gray-500 font-mono mb-6">{domain.examWeight}</p>
            <p className="text-gray-300 leading-relaxed italic mb-8">{domain.storyIntro}</p>
            <button
              className="btn-primary"
              onClick={() => setDomainIntroSeen((s) => ({ ...s, [progress.domainIndex]: true }))}
            >
              Enter <ArrowRight size={18} />
            </button>
          </motion.div>
        ) : showBossIntro ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="card p-8 border-red-500/40 text-center"
          >
            <Skull size={40} className="mx-auto text-red-400 mb-4" />
            <p className="text-xs uppercase tracking-[0.3em] text-red-300 font-bold mb-3">
              Boss battle
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold mb-4 text-red-200">{domain.bossName}</h1>
            <p className="text-gray-300 leading-relaxed italic mb-4">{domain.bossIntro}</p>
            <p className="text-sm text-gray-500 mb-8">
              {domain.bossQuestions.length} advanced challenges · double XP
            </p>
            <button
              className="btn-primary !from-red-600 !to-orange-500 hover:!from-red-500 hover:!to-orange-400"
              onClick={() => setBossIntroSeen((s) => ({ ...s, [progress.domainIndex]: true }))}
            >
              <Swords size={18} /> Begin the battle
            </button>
          </motion.div>
        ) : progress.phase === 'story' ? (
          <>
            {progress.sceneIndex === 0 && (
              <p className="text-gray-400 italic text-sm mb-4 border-l-2 border-violet-400/40 pl-3">
                {chapter.storyHook}
              </p>
            )}
            <StorySceneView
              scene={chapter.scenes[progress.sceneIndex]}
              narrator={course.world.narratorVoice}
              onContinue={doAdvance}
            />
          </>
        ) : progress.phase === 'quiz' || progress.phase === 'boss' ? (
          question && (
            <>
              <p className="text-xs text-gray-500 font-mono mb-3">
                Question {progress.questionIndex + 1} of{' '}
                {isBoss ? domain.bossQuestions.length : chapter.questions.length}
              </p>
              <QuestionCard
                key={question.id}
                question={question}
                isBoss={isBoss}
                xpForCorrect={xpForCorrect}
                onAnswered={handleAnswered}
                onContinue={doAdvance}
              />
            </>
          )
        ) : (
          <CoachingView
            course={course}
            progress={progress}
            afterBoss={progress.phase === 'boss-coaching'}
            onDone={doAdvance}
          />
        )}
      </div>
    </div>
  );
}
