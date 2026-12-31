import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { ACHIEVEMENTS, getLevelForXp, XP_REWARDS } from '../data/gamification';
import { t, type TranslationKey } from '../data/i18n';
import {
  applyHeartRegeneration,
  computeStreak,
  localCommunityRepository,
  localUserRepository,
} from '../lib/repository';
import type {
  Achievement,
  AppLang,
  CategoryId,
  CommunityWord,
  ToastMessage,
  UserState,
} from '../types';

export type CelebrationEvent =
  | { kind: 'level'; level: number }
  | { kind: 'achievement'; achievement: Achievement };

interface KindiContextValue {
  user: UserState;
  communityWords: CommunityWord[];
  toasts: ToastMessage[];
  celebrations: CelebrationEvent[];
  tr: (key: TranslationKey) => string;
  showToast: (text: string, tone?: ToastMessage['tone']) => void;
  dismissCelebration: () => void;
  setLang: (lang: AppLang) => void;
  updateName: (name: string) => void;
  recordAttempt: (isCorrect: boolean) => void;
  awardXp: (amount: number) => void;
  loseHeart: () => number;
  recoverOneHeart: () => void;
  completeLesson: (lessonId: number, wordIds: number[], recoverHeartMode: boolean) => { xpEarned: number; recoveredHeart: boolean };
  addCommunityWord: (input: {
    inga: string;
    spanish: string;
    category: CategoryId;
    example?: string;
  }) => void;
  voteCommunityWord: (wordId: string, direction: 'up' | 'down') => void;
  resetAllProgress: () => void;
  accuracy: number;
}

const KindiContext = createContext<KindiContextValue | null>(null);

export function KindiProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserState>(() => {
    const loaded = localUserRepository.load();
    return applyHeartRegeneration(loaded);
  });
  const [communityWords, setCommunityWords] = useState<CommunityWord[]>(() =>
    localCommunityRepository.list(),
  );
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [celebrations, setCelebrations] = useState<CelebrationEvent[]>([]);
  const toastIdRef = useRef(1);

  const showToast = useCallback((text: string, tone: ToastMessage['tone'] = 'info') => {
    const id = toastIdRef.current++;
    setToasts((prev) => [...prev, { id, text, tone }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 2800);
  }, []);

  const dismissCelebration = useCallback(() => {
    setCelebrations((prev) => prev.slice(1));
  }, []);

  const persistUser = useCallback((updater: (prev: UserState) => UserState): UserState => {
    let updated!: UserState;
    setUser((prev) => {
      updated = updater(prev);
      localUserRepository.save(updated);
      return updated;
    });
    return updated;
  }, []);

  // Revisa periódicamente si se regeneró alguna vida
  useEffect(() => {
    const interval = window.setInterval(() => {
      setUser((prev) => {
        const next = applyHeartRegeneration(prev);
        if (next !== prev) {
          localUserRepository.save(next);
        }
        return next;
      });
    }, 30_000);
    return () => window.clearInterval(interval);
  }, []);

  const checkNewAchievements = useCallback(
    (nextUser: UserState, nextCommunity: CommunityWord[]): { userWithAchievements: UserState; unlocked: Achievement[] } => {
      const unlocked: Achievement[] = [];
      const myContributions = nextCommunity.filter((w) => w.author === nextUser.name).length;

      for (const ach of ACHIEVEMENTS) {
        if (nextUser.achievements.includes(ach.id)) continue;
        let met = false;
        switch (ach.type) {
          case 'lessons':
            met = nextUser.lessonsCompleted.length >= ach.threshold;
            break;
          case 'words':
            met = nextUser.wordsLearned.length >= ach.threshold;
            break;
          case 'streak':
            met = nextUser.streak >= ach.threshold;
            break;
          case 'community':
            met = myContributions >= ach.threshold;
            break;
        }
        if (met) unlocked.push(ach);
      }

      if (unlocked.length === 0) {
        return { userWithAchievements: nextUser, unlocked };
      }

      return {
        userWithAchievements: {
          ...nextUser,
          achievements: [...nextUser.achievements, ...unlocked.map((a) => a.id)],
        },
        unlocked,
      };
    },
    [],
  );

  const tr = useCallback((key: TranslationKey) => t(user.lang, key), [user.lang]);

  const setLang = useCallback(
    (lang: AppLang) => {
      persistUser((prev) => ({ ...prev, lang }));
    },
    [persistUser],
  );

  const updateName = useCallback(
    (name: string) => {
      const clean = name.trim().slice(0, 20);
      if (!clean) return;
      persistUser((prev) => ({ ...prev, name: clean }));
    },
    [persistUser],
  );

  const recordAttempt = useCallback(
    (isCorrect: boolean) => {
      persistUser((prev) => ({
        ...prev,
        totalAttempts: prev.totalAttempts + 1,
        totalCorrect: prev.totalCorrect + (isCorrect ? 1 : 0),
      }));
    },
    [persistUser],
  );

  const awardXp = useCallback(
    (amount: number) => {
      if (amount <= 0) return;
      setUser((prev) => {
        const oldLvl = getLevelForXp(prev.xp).level;
        const nextXp = prev.xp + amount;
        const newLvl = getLevelForXp(nextXp).level;
        const updated = { ...prev, xp: nextXp };
        localUserRepository.save(updated);
        if (newLvl > oldLvl) {
          setCelebrations((q) => [...q, { kind: 'level', level: newLvl }]);
        }
        return updated;
      });
    },
    [],
  );

  const loseHeart = useCallback((): number => {
    let remaining = 0;
    setUser((prev) => {
      if (prev.hearts <= 0) {
        remaining = 0;
        return prev;
      }
      remaining = prev.hearts - 1;
      const updated: UserState = {
        ...prev,
        hearts: remaining,
        lastHeartLossAt: prev.lastHeartLossAt ?? new Date().toISOString(),
      };
      localUserRepository.save(updated);
      return updated;
    });
    return remaining;
  }, []);

  const recoverOneHeart = useCallback(() => {
    persistUser((prev) => {
      const hearts = Math.min(prev.maxHearts, prev.hearts + 1);
      return {
        ...prev,
        hearts,
        lastHeartLossAt: hearts >= prev.maxHearts ? null : prev.lastHeartLossAt,
      };
    });
  }, [persistUser]);

  const completeLesson = useCallback(
    (lessonId: number, wordIds: number[], recoverHeartMode: boolean) => {
      const xpEarned = XP_REWARDS.LESSON_COMPLETE;
      let recoveredHeart = false;

      setUser((prev) => {
        const oldLvl = getLevelForXp(prev.xp).level;
        const withStreak = computeStreak(prev);
        const lessonsCompleted = withStreak.lessonsCompleted.includes(lessonId)
          ? withStreak.lessonsCompleted
          : [...withStreak.lessonsCompleted, lessonId];
        const mergedWords = new Set([...withStreak.wordsLearned, ...wordIds]);

        let hearts = withStreak.hearts;
        let lastHeartLossAt = withStreak.lastHeartLossAt;
        if (recoverHeartMode && hearts < withStreak.maxHearts) {
          hearts += 1;
          recoveredHeart = true;
          if (hearts >= withStreak.maxHearts) lastHeartLossAt = null;
        }

        const baseNext: UserState = {
          ...withStreak,
          xp: withStreak.xp + xpEarned,
          hearts,
          lastHeartLossAt,
          lessonsCompleted,
          wordsLearned: Array.from(mergedWords),
        };

        const { userWithAchievements, unlocked } = checkNewAchievements(baseNext, communityWords);
        localUserRepository.save(userWithAchievements);

        const newEvents: CelebrationEvent[] = [];
        const newLvl = getLevelForXp(userWithAchievements.xp).level;
        if (newLvl > oldLvl) newEvents.push({ kind: 'level', level: newLvl });
        unlocked.forEach((achievement) => newEvents.push({ kind: 'achievement', achievement }));
        if (newEvents.length > 0) {
          setCelebrations((q) => [...q, ...newEvents]);
        }

        return userWithAchievements;
      });

      return { xpEarned, recoveredHeart };
    },
    [checkNewAchievements, communityWords],
  );

  const addCommunityWord = useCallback(
    (input: { inga: string; spanish: string; category: CategoryId; example?: string }) => {
      const newWord: CommunityWord = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        inga: input.inga.trim(),
        spanish: input.spanish.trim(),
        category: input.category,
        example: input.example?.trim() || undefined,
        author: user.name,
        votes: 0,
        userVote: null,
        timestamp: new Date().toISOString(),
      };

      const nextList = localCommunityRepository.add(newWord);
      setCommunityWords(nextList);

      setUser((prev) => {
        const oldLvl = getLevelForXp(prev.xp).level;
        const baseNext: UserState = {
          ...prev,
          xp: prev.xp + XP_REWARDS.CONTRIBUTION,
        };
        const { userWithAchievements, unlocked } = checkNewAchievements(baseNext, nextList);
        localUserRepository.save(userWithAchievements);

        const newEvents: CelebrationEvent[] = [];
        const newLvl = getLevelForXp(userWithAchievements.xp).level;
        if (newLvl > oldLvl) newEvents.push({ kind: 'level', level: newLvl });
        unlocked.forEach((achievement) => newEvents.push({ kind: 'achievement', achievement }));
        if (newEvents.length > 0) {
          setCelebrations((q) => [...q, ...newEvents]);
        }
        return userWithAchievements;
      });
    },
    [checkNewAchievements, user.name],
  );

  const voteCommunityWord = useCallback((wordId: string, direction: 'up' | 'down') => {
    const nextList = localCommunityRepository.vote(wordId, direction);
    setCommunityWords(nextList);
  }, []);

  const resetAllProgress = useCallback(() => {
    const fresh = localUserRepository.reset();
    setUser(fresh);
    setCommunityWords([]);
    setCelebrations([]);
  }, []);

  const accuracy = useMemo(() => {
    if (user.totalAttempts === 0) return 0;
    return Math.round((user.totalCorrect / user.totalAttempts) * 100);
  }, [user.totalAttempts, user.totalCorrect]);

  const value = useMemo<KindiContextValue>(
    () => ({
      user,
      communityWords,
      toasts,
      celebrations,
      tr,
      showToast,
      dismissCelebration,
      setLang,
      updateName,
      recordAttempt,
      awardXp,
      loseHeart,
      recoverOneHeart,
      completeLesson,
      addCommunityWord,
      voteCommunityWord,
      resetAllProgress,
      accuracy,
    }),
    [
      user,
      communityWords,
      toasts,
      celebrations,
      tr,
      showToast,
      dismissCelebration,
      setLang,
      updateName,
      recordAttempt,
      awardXp,
      loseHeart,
      recoverOneHeart,
      completeLesson,
      addCommunityWord,
      voteCommunityWord,
      resetAllProgress,
      accuracy,
    ],
  );

  return <KindiContext.Provider value={value}>{children}</KindiContext.Provider>;
}

export function useKindi(): KindiContextValue {
  const ctx = useContext(KindiContext);
  if (!ctx) throw new Error('useKindi debe usarse dentro de KindiProvider');
  return ctx;
}
