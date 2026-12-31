import { HEART_REGEN_MS, MAX_HEARTS } from '../data/gamification';
import type { CommunityWord, ThemePreference, UserState } from '../types';

export const STORAGE_KEYS = {
  USER: 'kindi_v2_user',
  COMMUNITY: 'kindi_v2_community_words',
  THEME: 'kindi_v2_theme',
  ONBOARDED: 'kindi_v2_onboarded',
} as const;

const CURRENT_SCHEMA_VERSION = 2;

export function createDefaultUser(): UserState {
  return {
    schemaVersion: CURRENT_SCHEMA_VERSION,
    name: 'Iachakuk',
    xp: 0,
    streak: 0,
    hearts: MAX_HEARTS,
    maxHearts: MAX_HEARTS,
    lastHeartLossAt: null,
    lastPractice: null,
    lang: 'es',
    wordsLearned: [],
    lessonsCompleted: [],
    achievements: [],
    totalCorrect: 0,
    totalAttempts: 0,
  };
}

/**
 * Contratos preparados para reemplazar la implementación local por Supabase
 * sin cambiar la lógica de las pantallas React.
 */
export interface UserRepository {
  load(): UserState;
  save(user: UserState): void;
  reset(): UserState;
}

export interface CommunityRepository {
  list(): CommunityWord[];
  add(word: CommunityWord): CommunityWord[];
  vote(wordId: string, direction: 'up' | 'down'): CommunityWord[];
  clear(): void;
}

function getTodayKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function applyHeartRegeneration(user: UserState, nowMs = Date.now()): UserState {
  if (user.hearts >= user.maxHearts || !user.lastHeartLossAt) {
    if (user.lastHeartLossAt !== null && user.hearts >= user.maxHearts) {
      return { ...user, lastHeartLossAt: null };
    }
    return user;
  }

  const startMs = new Date(user.lastHeartLossAt).getTime();
  if (Number.isNaN(startMs)) {
    return { ...user, lastHeartLossAt: null };
  }

  const elapsed = Math.max(0, nowMs - startMs);
  const regenerated = Math.floor(elapsed / HEART_REGEN_MS);
  if (regenerated <= 0) return user;

  const nextHearts = Math.min(user.maxHearts, user.hearts + regenerated);
  const nextLossAt =
    nextHearts >= user.maxHearts
      ? null
      : new Date(startMs + regenerated * HEART_REGEN_MS).toISOString();

  return {
    ...user,
    hearts: nextHearts,
    lastHeartLossAt: nextLossAt,
  };
}

export function getNextHeartMs(user: UserState, nowMs = Date.now()): number | null {
  if (user.hearts >= user.maxHearts || !user.lastHeartLossAt) return null;
  const startMs = new Date(user.lastHeartLossAt).getTime();
  if (Number.isNaN(startMs)) return null;
  const remaining = HEART_REGEN_MS - (Math.max(0, nowMs - startMs) % HEART_REGEN_MS);
  return Math.max(0, remaining);
}

export function computeStreak(user: UserState): UserState {
  const today = getTodayKey();
  if (user.lastPractice === today) return user;

  let nextStreak = 1;
  if (user.lastPractice) {
    const last = new Date(`${user.lastPractice}T00:00:00`);
    const now = new Date(`${today}T00:00:00`);
    const diffDays = Math.round((now.getTime() - last.getTime()) / (1000 * 60 * 60 * 24));
    if (diffDays === 1) {
      nextStreak = user.streak + 1;
    } else if (diffDays === 0) {
      return user;
    }
  }

  return {
    ...user,
    streak: nextStreak,
    lastPractice: today,
  };
}

export const localUserRepository: UserRepository = {
  load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.USER);
      if (!raw) {
        const fresh = createDefaultUser();
        localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(fresh));
        return fresh;
      }
      const parsed = JSON.parse(raw) as Partial<UserState>;
      const merged: UserState = {
        ...createDefaultUser(),
        ...parsed,
        schemaVersion: CURRENT_SCHEMA_VERSION,
      };
      const regenerated = applyHeartRegeneration(merged);
      if (regenerated !== merged) {
        localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(regenerated));
      }
      return regenerated;
    } catch {
      return createDefaultUser();
    }
  },
  save(user) {
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
  },
  reset() {
    const fresh = createDefaultUser();
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(fresh));
    localStorage.removeItem(STORAGE_KEYS.COMMUNITY);
    return fresh;
  },
};

export const localCommunityRepository: CommunityRepository = {
  list() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.COMMUNITY);
      return raw ? (JSON.parse(raw) as CommunityWord[]) : [];
    } catch {
      return [];
    }
  },
  add(word) {
    const words = [...this.list(), word];
    localStorage.setItem(STORAGE_KEYS.COMMUNITY, JSON.stringify(words));
    return words;
  },
  vote(wordId, direction) {
    const words = this.list().map((w) => {
      if (w.id !== wordId) return w;
      const prev = w.userVote ?? null;
      let delta = 0;
      let nextVote: 'up' | 'down' | null = direction;

      if (prev === direction) {
        // Deshacer voto repetido
        delta = direction === 'up' ? -1 : 1;
        nextVote = null;
      } else if (prev === null) {
        delta = direction === 'up' ? 1 : -1;
      } else {
        // Cambiar de up a down o viceversa
        delta = direction === 'up' ? 2 : -2;
      }

      return { ...w, votes: w.votes + delta, userVote: nextVote };
    });
    localStorage.setItem(STORAGE_KEYS.COMMUNITY, JSON.stringify(words));
    return words;
  },
  clear() {
    localStorage.removeItem(STORAGE_KEYS.COMMUNITY);
  },
};

export function loadThemePreference(): ThemePreference {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.THEME);
    if (raw === 'light' || raw === 'dark' || raw === 'system') return raw;
  } catch {
    // Ignorar
  }
  return 'system';
}

export function saveThemePreference(theme: ThemePreference): void {
  localStorage.setItem(STORAGE_KEYS.THEME, theme);
}

export function hasOnboarded(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEYS.ONBOARDED) === '1';
  } catch {
    return false;
  }
}

export function markOnboarded(): void {
  localStorage.setItem(STORAGE_KEYS.ONBOARDED, '1');
}
