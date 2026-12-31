import type { Achievement, LevelInfo } from '../types';

export const XP_REWARDS = {
  CORRECT_ANSWER: 10,
  LESSON_COMPLETE: 50,
  CONTRIBUTION: 5,
} as const;

export const HEART_REGEN_MS = 30 * 60 * 1000; // 30 minutos por vida
export const MAX_HEARTS = 5;

export const LEVELS: LevelInfo[] = [
  { level: 1, name_es: 'Semilla', name_inga: 'Muyu', minXp: 0, icon: '🌱' },
  { level: 2, name_es: 'Brote', name_inga: 'Mallki', minXp: 100, icon: '🌿' },
  { level: 3, name_es: 'Árbol', name_inga: 'Sacha', minXp: 300, icon: '🌳' },
  { level: 4, name_es: 'Río', name_inga: 'Yaku', minXp: 600, icon: '🏞️' },
  { level: 5, name_es: 'Cóndor', name_inga: 'Kuntur', minXp: 1000, icon: '🦅' },
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'first_lesson',
    title_es: 'Primer Paso',
    title_inga: 'Kallari',
    description_es: 'Completa tu primera lección',
    description_inga: 'Kallari iachakuita tukuchiy',
    icon: '🌱',
    type: 'lessons',
    threshold: 1,
  },
  {
    id: '10_words',
    title_es: 'Buscador de Palabras',
    title_inga: 'Shimi Maskak',
    description_es: 'Aprende 10 palabras',
    description_inga: '10 shimikunata iachakuy',
    icon: '📖',
    type: 'words',
    threshold: 10,
  },
  {
    id: '3_day_streak',
    title_es: 'Constante',
    title_inga: 'Mana Sakik',
    description_es: 'Practica por 3 días seguidos',
    description_inga: '3 punchakuna katik ruray',
    icon: '🔥',
    type: 'streak',
    threshold: 3,
  },
  {
    id: 'first_contribution',
    title_es: 'Voz del Pueblo',
    title_inga: 'Ayllu Rima',
    description_es: 'Aporta una palabra a la comunidad',
    description_inga: 'Shuk shimita aillukunama kuay',
    icon: '🌍',
    type: 'community',
    threshold: 1,
  },
];

export function getLevelForXp(xp: number): LevelInfo {
  let current = LEVELS[0];
  for (const lvl of LEVELS) {
    if (xp >= lvl.minXp) current = lvl;
  }
  return current;
}

export function getXpProgress(xp: number): { current: number; needed: number; progress: number; isMax: boolean } {
  const currentLevel = getLevelForXp(xp);
  const nextLevel = LEVELS.find((l) => l.level === currentLevel.level + 1);
  if (!nextLevel) {
    return { current: xp, needed: xp, progress: 100, isMax: true };
  }
  const inLevel = xp - currentLevel.minXp;
  const span = nextLevel.minXp - currentLevel.minXp;
  return {
    current: xp,
    needed: nextLevel.minXp,
    progress: Math.min(100, Math.round((inLevel / span) * 100)),
    isMax: false,
  };
}
