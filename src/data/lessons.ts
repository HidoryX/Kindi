import type { Lesson } from '../types';

export const LESSONS: Lesson[] = [
  { id: 1, title_es: 'Saludos Básicos', title_inga: 'Napaykuna', category: 'greetings', difficulty: 1, wordIds: [1, 2, 4], icon: '👋', requiredLessonId: null },
  { id: 2, title_es: 'La Selva', title_inga: 'Sacha', category: 'nature', difficulty: 1, wordIds: [6, 7, 8, 9], icon: '🌿', requiredLessonId: 1 },
  { id: 3, title_es: 'El Río', title_inga: 'Yaku', category: 'fishing', difficulty: 1, wordIds: [14, 15, 16], icon: '🎣', requiredLessonId: 2 },
  { id: 4, title_es: 'La Huerta', title_inga: 'Chagra', category: 'farming', difficulty: 1, wordIds: [19, 20, 22, 23], icon: '🌾', requiredLessonId: 3 },
  { id: 5, title_es: 'Animales I', title_inga: 'Animalkunapa', category: 'animals', difficulty: 1, wordIds: [24, 25, 28], icon: '🦜', requiredLessonId: 4 },
  { id: 6, title_es: 'Mi Familia', title_inga: 'Ayllu', category: 'family', difficulty: 1, wordIds: [30, 31, 32], icon: '👨‍👩‍👧', requiredLessonId: 5 },
];
