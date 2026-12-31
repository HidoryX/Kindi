import { useEffect, useState } from 'react';
import { AppHeader } from './components/AppHeader';
import { BottomNav } from './components/BottomNav';
import { Modal } from './components/Modal';
import { SplashScreen } from './components/SplashScreen';
import { ToastContainer } from './components/ToastContainer';
import { getLevelForXp } from './data/gamification';
import { CommunityView } from './features/community/CommunityView';
import { DictionaryView } from './features/dictionary/DictionaryView';
import { ExerciseView } from './features/exercises/ExerciseView';
import { LessonsView } from './features/lessons/LessonsView';
import { ProfileView } from './features/profile/ProfileView';
import { KindiProvider, useKindi } from './hooks/useKindi';
import { ThemeProvider } from './hooks/useTheme';
import { listenBackButton } from './lib/native';
import { hasOnboarded, markOnboarded } from './lib/repository';
import type { AppRoute, Lesson } from './types';

function KindiShell() {
  const { user, celebrations, dismissCelebration, tr } = useKindi();
  const [showSplash, setShowSplash] = useState<boolean>(
    () => !hasOnboarded() && user.xp === 0 && user.lessonsCompleted.length === 0,
  );
  const [route, setRoute] = useState<AppRoute>('lessons');
  const [activeLesson, setActiveLesson] = useState<{ lesson: Lesson; recoverHeart: boolean } | null>(
    null,
  );

  // Botón físico / gesto "Atrás" en Android (Capacitor)
  useEffect(() => {
    return listenBackButton(() => {
      if (celebrations.length > 0) {
        dismissCelebration();
        return true;
      }
      if (activeLesson) {
        setActiveLesson(null);
        return true;
      }
      if (route !== 'lessons') {
        setRoute('lessons');
        return true;
      }
      return false;
    });
  }, [activeLesson, celebrations.length, dismissCelebration, route]);

  const handleStart = () => {
    markOnboarded();
    setShowSplash(false);
  };

  if (showSplash) {
    return (
      <>
        <SplashScreen onStart={handleStart} />
        <ToastContainer />
      </>
    );
  }

  if (activeLesson) {
    return (
      <>
        <ExerciseView
          lesson={activeLesson.lesson}
          recoverHeartMode={activeLesson.recoverHeart}
          onExit={() => {
            setActiveLesson(null);
            setRoute('lessons');
          }}
        />
        <ToastContainer />
      </>
    );
  }

  const currentCelebration = celebrations[0] ?? null;

  return (
    <div className="flex min-h-dvh flex-col bg-bg">
      <AppHeader />

      <main
        className="mx-auto w-full max-w-md flex-1 px-4 pt-5"
        style={{ paddingBottom: 'calc(5.5rem + var(--safe-bottom))' }}
      >
        {route === 'lessons' && (
          <LessonsView
            onStartLesson={(lesson, recoverHeart = false) =>
              setActiveLesson({ lesson, recoverHeart })
            }
            onNavigate={setRoute}
          />
        )}
        {route === 'community' && <CommunityView />}
        {route === 'dictionary' && <DictionaryView />}
        {route === 'profile' && <ProfileView />}
      </main>

      <BottomNav activeRoute={route} onNavigate={setRoute} />
      <ToastContainer />

      {/* Celebration Modals (Level Up / Achievements) */}
      <Modal open={Boolean(currentCelebration)} onClose={dismissCelebration}>
        {currentCelebration?.kind === 'level' && (() => {
          const lvl = getLevelForXp(user.xp);
          const name = user.lang === 'inga' ? lvl.name_inga : lvl.name_es;
          return (
            <div className="text-center">
              <div className="mb-2 text-6xl">{lvl.icon}</div>
              <h3 className="text-2xl font-extrabold text-primary">{tr('level_up_title')}</h3>
              <p className="mt-1 mb-5 text-base font-bold text-text">
                {tr('profile_level')} {currentCelebration.level}: {name}
              </p>
              <button
                type="button"
                onClick={dismissCelebration}
                className="btn-tactile w-full rounded-2xl bg-primary py-3.5 text-sm font-bold text-primary-fg"
              >
                {tr('continue')}
              </button>
            </div>
          );
        })()}

        {currentCelebration?.kind === 'achievement' && (
          <div className="text-center">
            <div className="mb-2 text-6xl">{currentCelebration.achievement.icon}</div>
            <h3 className="text-xl font-extrabold text-xp">{tr('achievement_unlocked_title')}</h3>
            <p className="mt-1 text-base font-bold text-text">
              {user.lang === 'inga'
                ? currentCelebration.achievement.title_inga
                : currentCelebration.achievement.title_es}
            </p>
            <p className="mt-1 mb-5 text-sm text-muted">
              {user.lang === 'inga'
                ? currentCelebration.achievement.description_inga
                : currentCelebration.achievement.description_es}
            </p>
            <button
              type="button"
              onClick={dismissCelebration}
              className="btn-tactile w-full rounded-2xl bg-primary py-3.5 text-sm font-bold text-primary-fg"
            >
              {tr('continue')}
            </button>
          </div>
        )}
      </Modal>
    </div>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <KindiProvider>
        <KindiShell />
      </KindiProvider>
    </ThemeProvider>
  );
}

export default App;
