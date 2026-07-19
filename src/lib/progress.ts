import type { Course, CourseProgress, Domain, GamePhase, Question } from '../types';

export function newProgress(courseId: string): CourseProgress {
  const now = Date.now();
  return {
    courseId,
    domainIndex: 0,
    chapterIndex: 0,
    phase: 'story',
    sceneIndex: 0,
    questionIndex: 0,
    answers: {},
    openGaps: [],
    clearedGaps: [],
    xp: 0,
    streak: 0,
    bestStreak: 0,
    playTimeMs: 0,
    lastPlayedAt: now,
    startedAt: now,
    completed: false,
  };
}

/** A "step" is one story scene, one chapter question, or one boss question. */
export function totalSteps(course: Course): number {
  return course.domains.reduce(
    (sum, d) =>
      sum +
      d.bossQuestions.length +
      d.chapters.reduce((s, c) => s + c.scenes.length + c.questions.length, 0),
    0,
  );
}

export function completedSteps(course: Course, p: CourseProgress): number {
  if (p.completed) return totalSteps(course);
  let steps = 0;
  for (let di = 0; di < p.domainIndex; di++) {
    const d = course.domains[di];
    steps += d.bossQuestions.length;
    steps += d.chapters.reduce((s, c) => s + c.scenes.length + c.questions.length, 0);
  }
  const domain = course.domains[p.domainIndex];
  if (!domain) return steps;
  if (p.phase === 'boss' || p.phase === 'boss-coaching') {
    steps += domain.chapters.reduce((s, c) => s + c.scenes.length + c.questions.length, 0);
    steps += p.phase === 'boss-coaching' ? domain.bossQuestions.length : p.questionIndex;
    return steps;
  }
  for (let ci = 0; ci < p.chapterIndex; ci++) {
    const c = domain.chapters[ci];
    steps += c.scenes.length + c.questions.length;
  }
  const chapter = domain.chapters[p.chapterIndex];
  if (!chapter) return steps;
  if (p.phase === 'story') {
    steps += p.sceneIndex;
  } else {
    // quiz or coaching
    steps += chapter.scenes.length;
    steps += p.phase === 'coaching' ? chapter.questions.length : p.questionIndex;
  }
  return steps;
}

export function percentComplete(course: Course, p: CourseProgress): number {
  const total = totalSteps(course);
  return total === 0 ? 0 : Math.round((completedSteps(course, p) / total) * 100);
}

export function currentDomain(course: Course, p: CourseProgress): Domain {
  return course.domains[p.domainIndex];
}

export function currentQuestion(course: Course, p: CourseProgress): Question | null {
  const d = course.domains[p.domainIndex];
  if (!d) return null;
  if (p.phase === 'boss') return d.bossQuestions[p.questionIndex] ?? null;
  if (p.phase === 'quiz') return d.chapters[p.chapterIndex]?.questions[p.questionIndex] ?? null;
  return null;
}

export const XP_BY_DIFFICULTY: Record<Question['difficulty'], number> = {
  core: 10,
  medium: 20,
  advanced: 35,
};

export const GOTCHA_BONUS = 15;
export const BOSS_MULTIPLIER = 2;

/**
 * Advance to the next step after the current one is finished.
 * Coaching phases are entered when the finished chapter/boss produced open gaps.
 */
export function advance(course: Course, p: CourseProgress): CourseProgress {
  const next = { ...p };
  const domain = course.domains[p.domainIndex];
  const chapter = domain.chapters[p.chapterIndex];

  switch (p.phase satisfies GamePhase) {
    case 'story': {
      if (p.sceneIndex + 1 < chapter.scenes.length) {
        next.sceneIndex = p.sceneIndex + 1;
      } else {
        next.phase = 'quiz';
        next.questionIndex = 0;
      }
      return next;
    }
    case 'quiz': {
      if (p.questionIndex + 1 < chapter.questions.length) {
        next.questionIndex = p.questionIndex + 1;
        return next;
      }
      if (p.openGaps.length > 0) {
        next.phase = 'coaching';
        return next;
      }
      return leaveChapter(course, next);
    }
    case 'coaching': {
      next.clearedGaps = [...new Set([...p.clearedGaps, ...p.openGaps])];
      next.openGaps = [];
      return leaveChapter(course, next);
    }
    case 'boss': {
      if (p.questionIndex + 1 < domain.bossQuestions.length) {
        next.questionIndex = p.questionIndex + 1;
        return next;
      }
      if (p.openGaps.length > 0) {
        next.phase = 'boss-coaching';
        return next;
      }
      return leaveDomain(course, next);
    }
    case 'boss-coaching': {
      next.clearedGaps = [...new Set([...p.clearedGaps, ...p.openGaps])];
      next.openGaps = [];
      return leaveDomain(course, next);
    }
  }
}

function leaveChapter(course: Course, p: CourseProgress): CourseProgress {
  const domain = course.domains[p.domainIndex];
  if (p.chapterIndex + 1 < domain.chapters.length) {
    return { ...p, chapterIndex: p.chapterIndex + 1, phase: 'story', sceneIndex: 0, questionIndex: 0 };
  }
  return { ...p, phase: 'boss', questionIndex: 0 };
}

function leaveDomain(course: Course, p: CourseProgress): CourseProgress {
  if (p.domainIndex + 1 < course.domains.length) {
    return {
      ...p,
      domainIndex: p.domainIndex + 1,
      chapterIndex: 0,
      phase: 'story',
      sceneIndex: 0,
      questionIndex: 0,
    };
  }
  return { ...p, completed: true, completedAt: Date.now() };
}

/** Find the concept a gap tag refers to, scanning all scenes in the course. */
export function conceptForTag(course: Course, tag: string) {
  for (const d of course.domains) {
    for (const c of d.chapters) {
      for (const s of c.scenes) {
        if (s.concept.tag === tag) return s.concept;
      }
    }
  }
  return null;
}

/** Questions the player got wrong for a given set of tags (for coaching context). */
export function missedQuestionsForTags(
  course: Course,
  p: CourseProgress,
  tags: string[],
): Question[] {
  const tagSet = new Set(tags);
  const missed: Question[] = [];
  for (const d of course.domains) {
    const all = [...d.chapters.flatMap((c) => c.questions), ...d.bossQuestions];
    for (const q of all) {
      const rec = p.answers[q.id];
      if (rec && !rec.correct && tagSet.has(q.conceptTag)) missed.push(q);
    }
  }
  return missed;
}

export function formatPlayTime(ms: number): string {
  const totalSec = Math.floor(ms / 1000);
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  if (h > 0) return `${h}h ${m}m`;
  if (m > 0) return `${m}m ${s.toString().padStart(2, '0')}s`;
  return `${s}s`;
}
