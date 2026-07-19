import type { Course, CourseProgress, SavedGameMeta } from '../types';
import { percentComplete } from './progress';

const PROGRESS_PREFIX = 'questacademy.progress.';
const GENERATED_COURSES_KEY = 'questacademy.generatedCourses';
const META_KEY = 'questacademy.savedGames';

export function saveProgress(course: Course, progress: CourseProgress): void {
  try {
    localStorage.setItem(PROGRESS_PREFIX + course.id, JSON.stringify(progress));
    const metas = loadSavedGameMetas().filter((m) => m.courseId !== course.id);
    metas.push({
      courseId: course.id,
      courseTitle: course.title,
      courseEmoji: course.emoji,
      percentComplete: percentComplete(course, progress),
      lastPlayedAt: progress.lastPlayedAt,
      completed: progress.completed,
    });
    localStorage.setItem(META_KEY, JSON.stringify(metas));
  } catch {
    // Storage full or unavailable — play continues without persistence.
  }
}

export function loadProgress(courseId: string): CourseProgress | null {
  try {
    const raw = localStorage.getItem(PROGRESS_PREFIX + courseId);
    return raw ? (JSON.parse(raw) as CourseProgress) : null;
  } catch {
    return null;
  }
}

export function deleteProgress(courseId: string): void {
  try {
    localStorage.removeItem(PROGRESS_PREFIX + courseId);
    const metas = loadSavedGameMetas().filter((m) => m.courseId !== courseId);
    localStorage.setItem(META_KEY, JSON.stringify(metas));
  } catch {
    // ignore
  }
}

export function loadSavedGameMetas(): SavedGameMeta[] {
  try {
    const raw = localStorage.getItem(META_KEY);
    const metas = raw ? (JSON.parse(raw) as SavedGameMeta[]) : [];
    return metas.sort((a, b) => b.lastPlayedAt - a.lastPlayedAt);
  } catch {
    return [];
  }
}

export function saveGeneratedCourse(course: Course): void {
  try {
    const courses = loadGeneratedCourses().filter((c) => c.id !== course.id);
    courses.push(course);
    localStorage.setItem(GENERATED_COURSES_KEY, JSON.stringify(courses));
  } catch {
    // ignore — course still playable this session
  }
}

export function loadGeneratedCourses(): Course[] {
  try {
    const raw = localStorage.getItem(GENERATED_COURSES_KEY);
    return raw ? (JSON.parse(raw) as Course[]) : [];
  } catch {
    return [];
  }
}

export function deleteGeneratedCourse(courseId: string): void {
  try {
    const courses = loadGeneratedCourses().filter((c) => c.id !== courseId);
    localStorage.setItem(GENERATED_COURSES_KEY, JSON.stringify(courses));
    deleteProgress(courseId);
  } catch {
    // ignore
  }
}
