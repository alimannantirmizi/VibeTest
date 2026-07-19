// ─── Course content model ────────────────────────────────────────────────────

export type Difficulty = 'core' | 'medium' | 'advanced';

export type QuestionType = 'mcq' | 'multi' | 'matching' | 'ordering';

export interface BaseQuestion {
  id: string;
  type: QuestionType;
  difficulty: Difficulty;
  /** Trick question designed to catch a common misconception. */
  gotcha?: boolean;
  prompt: string;
  /** Concept this question tests — used for gap tracking + coaching. */
  conceptTag: string;
  /** Why the right answer is right (normal register). */
  explanation: string;
  /** Same idea, explained like the player is 10 years old. */
  eli10: string;
}

export interface McqQuestion extends BaseQuestion {
  type: 'mcq';
  options: string[];
  correctIndex: number;
}

export interface MultiQuestion extends BaseQuestion {
  type: 'multi';
  options: string[];
  correctIndices: number[];
}

export interface MatchingQuestion extends BaseQuestion {
  type: 'matching';
  /** Pairs are given in correct order; the UI shuffles the right column. */
  pairs: { left: string; right: string }[];
}

export interface OrderingQuestion extends BaseQuestion {
  type: 'ordering';
  /** Items listed in the correct order; the UI shuffles them. */
  items: string[];
}

export type Question = McqQuestion | MultiQuestion | MatchingQuestion | OrderingQuestion;

export interface Concept {
  /** Stable tag linking questions (via conceptTag) back to this concept for coaching. */
  tag: string;
  title: string;
  /** The proper explanation of the concept. */
  explanation: string;
  /** Explain-like-I'm-10 version, used for coaching. */
  eli10: string;
  keyPoints: string[];
}

export interface StoryScene {
  /** Narrative beat that frames the concept inside the storyline. */
  narrative: string;
  concept: Concept;
}

export interface Chapter {
  id: string;
  title: string;
  storyHook: string;
  scenes: StoryScene[];
  questions: Question[];
}

export interface Domain {
  id: string;
  title: string;
  /** e.g. "Domain 1 · 30% of the exam" */
  examWeight: string;
  storyIntro: string;
  bossName: string;
  bossIntro: string;
  chapters: Chapter[];
  bossQuestions: Question[];
}

export interface Course {
  id: string;
  title: string;
  emoji: string;
  tagline: string;
  world: {
    name: string;
    heroRole: string;
    narratorVoice: string;
  };
  domains: Domain[];
  /** True for courses generated at runtime by AI. */
  generated?: boolean;
}

// ─── Player progress model ───────────────────────────────────────────────────

export type GamePhase =
  | 'story'      // reading story scenes of current chapter
  | 'quiz'       // answering chapter questions
  | 'coaching'   // reviewing ELI10 coaching for chapter gaps
  | 'boss'       // domain boss battle
  | 'boss-coaching'; // coaching after the boss

export interface AnswerRecord {
  correct: boolean;
  attempts: number;
  wasGotcha: boolean;
}

export interface CourseProgress {
  courseId: string;
  domainIndex: number;
  chapterIndex: number;
  phase: GamePhase;
  sceneIndex: number;
  questionIndex: number;
  /** Question ids answered, with outcome. */
  answers: Record<string, AnswerRecord>;
  /** Concept tags the player got wrong and hasn't cleared via coaching yet. */
  openGaps: string[];
  /** Concept tags that were coached and cleared. */
  clearedGaps: string[];
  xp: number;
  streak: number;
  bestStreak: number;
  /** Milliseconds of real, active play time. */
  playTimeMs: number;
  lastPlayedAt: number;
  startedAt: number;
  completed: boolean;
  completedAt?: number;
}

export interface SavedGameMeta {
  courseId: string;
  courseTitle: string;
  courseEmoji: string;
  percentComplete: number;
  lastPlayedAt: number;
  completed: boolean;
}
