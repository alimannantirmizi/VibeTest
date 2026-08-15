import { useCallback, useEffect, useMemo, useState } from 'react';
import type { Course, CourseProgress } from './types';
import { awsSaaCourse } from './data/awsSaa';
import { claudeArchitectCourse } from './data/claudeArchitect';
import { az900Course } from './data/az900';
import { gcpDigitalLeaderCourse } from './data/gcpDigitalLeader';
import { newProgress, percentComplete } from './lib/progress';
import {
  deleteGeneratedCourse,
  loadGeneratedCourses,
  loadProgress,
  loadSavedGameMetas,
  saveGeneratedCourse,
  saveProgress,
} from './lib/storage';
import { cancelAwayReminder, scheduleAwayReminder } from './lib/reminders';
import { generateCourse } from './lib/gemini';
import { usePlayTime } from './hooks/usePlayTime';
import { AmbientBackground } from './components/AmbientBackground';
import { HomeScreen } from './screens/HomeScreen';
import { CourseMapScreen } from './screens/CourseMapScreen';
import { GameScreen } from './screens/GameScreen';
import { VictoryScreen } from './screens/VictoryScreen';

type Screen = 'home' | 'map' | 'play' | 'victory';

export default function App() {
  const [screen, setScreen] = useState<Screen>('home');
  const [generatedCourses, setGeneratedCourses] = useState<Course[]>(() => loadGeneratedCourses());
  const [savedGames, setSavedGames] = useState(() => loadSavedGameMetas());
  const [activeCourse, setActiveCourse] = useState<Course | null>(null);
  const [progress, setProgressState] = useState<CourseProgress | null>(null);

  const courses = useMemo(
    () => [awsSaaCourse, claudeArchitectCourse, az900Course, gcpDigitalLeaderCourse, ...generatedCourses],
    [generatedCourses],
  );

  // Persist progress on every change and keep the saved-games list fresh.
  useEffect(() => {
    if (activeCourse && progress) {
      saveProgress(activeCourse, progress);
      setSavedGames(loadSavedGameMetas());
    }
  }, [activeCourse, progress]);

  const setProgress = useCallback((updater: (p: CourseProgress) => CourseProgress) => {
    setProgressState((p) => (p ? updater(p) : p));
  }, []);

  // Real play time: ticks only while actually playing and the tab is visible.
  usePlayTime(screen === 'play', (deltaMs) => {
    setProgress((p) => ({ ...p, playTimeMs: p.playTimeMs + deltaMs, lastPlayedAt: Date.now() }));
  });

  // If the player hides the tab mid-quest, schedule a "come back" notification.
  useEffect(() => {
    const onVisibility = () => {
      if (document.visibilityState === 'hidden') {
        if (screen === 'play' && activeCourse && progress && !progress.completed) {
          scheduleAwayReminder(activeCourse.title, percentComplete(activeCourse, progress));
        }
      } else {
        cancelAwayReminder();
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, [screen, activeCourse, progress]);

  const selectCourse = (course: Course) => {
    const existing = loadProgress(course.id);
    setActiveCourse(course);
    setProgressState(existing ?? newProgress(course.id));
    setScreen('map');
  };

  const restartCourse = () => {
    if (!activeCourse) return;
    setProgressState(newProgress(activeCourse.id));
    setScreen('map');
  };

  const handleGenerate = async (topic: string) => {
    const course = await generateCourse(topic);
    saveGeneratedCourse(course);
    setGeneratedCourses(loadGeneratedCourses());
    selectCourse(course);
  };

  const handleDeleteGenerated = (courseId: string) => {
    deleteGeneratedCourse(courseId);
    setGeneratedCourses(loadGeneratedCourses());
    setSavedGames(loadSavedGameMetas());
  };

  const goHome = () => {
    setScreen('home');
    setSavedGames(loadSavedGameMetas());
  };

  return (
    <div className="min-h-screen">
      <AmbientBackground />
      {screen === 'home' && (
        <HomeScreen
          courses={courses}
          savedGames={savedGames}
          onSelectCourse={selectCourse}
          onGenerate={handleGenerate}
          onDeleteGenerated={handleDeleteGenerated}
        />
      )}
      {screen === 'map' && activeCourse && progress && (
        <CourseMapScreen
          course={activeCourse}
          progress={progress}
          onPlay={() => setScreen(progress.completed ? 'victory' : 'play')}
          onBack={goHome}
          onRestart={restartCourse}
        />
      )}
      {screen === 'play' && activeCourse && progress && (
        <GameScreen
          course={activeCourse}
          progress={progress}
          setProgress={setProgress}
          onHome={goHome}
          onCompleted={() => setScreen('victory')}
        />
      )}
      {screen === 'victory' && activeCourse && progress && (
        <VictoryScreen
          course={activeCourse}
          progress={progress}
          onHome={goHome}
          onMap={() => setScreen('map')}
          onReplay={() => {
            setProgressState(newProgress(activeCourse.id));
            setScreen('play');
          }}
        />
      )}
    </div>
  );
}
