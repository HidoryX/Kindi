export type AppLang = 'es' | 'inga';

export type ThemePreference = 'light' | 'dark' | 'system';

export type AppRoute = 'lessons' | 'community' | 'dictionary' | 'profile';

export type CategoryId =
  | 'greetings'
  | 'nature'
  | 'fishing'
  | 'farming'
  | 'animals'
  | 'family'
  | 'food'
  | 'daily';

export interface Category {
  id: CategoryId;
  name_es: string;
  name_inga: string;
  icon: string;
  color: string;
}

export interface VocabWord {
  id: number;
  inga: string;
  spanish: string;
  category: CategoryId;
  difficulty: 1 | 2 | 3;
}

export interface Lesson {
  id: number;
  title_es: string;
  title_inga: string;
  category: CategoryId;
  difficulty: 1 | 2 | 3;
  wordIds: number[];
  icon: string;
  requiredLessonId: number | null;
}

export interface Achievement {
  id: string;
  title_es: string;
  title_inga: string;
  description_es: string;
  description_inga: string;
  icon: string;
  type: 'lessons' | 'words' | 'streak' | 'community';
  threshold: number;
}

export interface LevelInfo {
  level: number;
  name_es: string;
  name_inga: string;
  minXp: number;
  icon: string;
}

export interface UserState {
  schemaVersion: number;
  name: string;
  xp: number;
  streak: number;
  hearts: number;
  maxHearts: number;
  lastHeartLossAt: string | null;
  lastPractice: string | null;
  lang: AppLang;
  wordsLearned: number[];
  lessonsCompleted: number[];
  achievements: string[];
  totalCorrect: number;
  totalAttempts: number;
}

export interface CommunityWord {
  id: string;
  inga: string;
  spanish: string;
  category: CategoryId;
  example?: string;
  author: string;
  votes: number;
  userVote?: 'up' | 'down' | null;
  timestamp: string;
}

export type ExerciseType = 'translate_to_spanish' | 'translate_to_inga';

export interface ExerciseQuestion {
  id: string;
  type: ExerciseType;
  targetWord: VocabWord;
  options: VocabWord[];
}

export interface ToastMessage {
  id: number;
  text: string;
  tone: 'success' | 'error' | 'info';
}
