import type { Category, VocabWord } from '../types';

export const CATEGORIES: Category[] = [
  { id: 'greetings', name_es: 'Saludos', name_inga: 'Napaykuna', icon: '👋', color: '#059669' },
  { id: 'nature', name_es: 'Naturaleza', name_inga: 'Sachakuna', icon: '🌿', color: '#0D9488' },
  { id: 'fishing', name_es: 'Pesca', name_inga: 'Challwakuna', icon: '🎣', color: '#0284C7' },
  { id: 'farming', name_es: 'Agricultura', name_inga: 'Tarpuykuna', icon: '🌾', color: '#65A30D' },
  { id: 'animals', name_es: 'Animales', name_inga: 'Animalkunapa', icon: '🦜', color: '#D97706' },
  { id: 'family', name_es: 'Familia', name_inga: 'Ayllu', icon: '👨‍👩‍👧‍👦', color: '#7C3AED' },
  { id: 'food', name_es: 'Comida', name_inga: 'Mikuykuna', icon: '🍽️', color: '#EA580C' },
  { id: 'daily', name_es: 'Vida Cotidiana', name_inga: 'Kawsay', icon: '🏡', color: '#9333EA' },
];

export const VOCABULARY: VocabWord[] = [
  // Saludos
  { id: 1, inga: 'imanalla', spanish: '¿cómo estás?', category: 'greetings', difficulty: 1 },
  { id: 2, inga: 'allilla', spanish: 'bien', category: 'greetings', difficulty: 1 },
  { id: 3, inga: 'napaykullayki', spanish: 'te saludo', category: 'greetings', difficulty: 2 },
  { id: 4, inga: 'ali puncha', spanish: 'buenos días', category: 'greetings', difficulty: 1 },
  { id: 5, inga: 'ali tuta', spanish: 'buenas noches', category: 'greetings', difficulty: 1 },

  // Naturaleza (Selva)
  { id: 6, inga: 'yaku', spanish: 'agua / río', category: 'nature', difficulty: 1 },
  { id: 7, inga: 'sacha', spanish: 'selva / monte', category: 'nature', difficulty: 1 },
  { id: 8, inga: 'allpa', spanish: 'tierra', category: 'nature', difficulty: 1 },
  { id: 9, inga: 'wayra', spanish: 'viento', category: 'nature', difficulty: 1 },
  { id: 10, inga: 'inti', spanish: 'sol', category: 'nature', difficulty: 1 },
  { id: 11, inga: 'killa', spanish: 'luna', category: 'nature', difficulty: 1 },
  { id: 12, inga: 'nina', spanish: 'fuego', category: 'nature', difficulty: 1 },
  { id: 13, inga: 'rumi', spanish: 'piedra', category: 'nature', difficulty: 2 },

  // Pesca
  { id: 14, inga: 'challwa', spanish: 'pez / pescado', category: 'fishing', difficulty: 1 },
  { id: 15, inga: 'wampu', spanish: 'canoa', category: 'fishing', difficulty: 2 },
  { id: 16, inga: 'yaku mama', spanish: 'madre del agua / boa', category: 'fishing', difficulty: 2 },
  { id: 17, inga: 'pinta', spanish: 'anzuelo', category: 'fishing', difficulty: 2 },
  { id: 18, inga: 'challwangapa', spanish: 'para pescar', category: 'fishing', difficulty: 3 },

  // Agricultura
  { id: 19, inga: 'tarpuy', spanish: 'sembrar', category: 'farming', difficulty: 2 },
  { id: 20, inga: 'chagra', spanish: 'huerta / sementera', category: 'farming', difficulty: 1 },
  { id: 21, inga: 'pallana', spanish: 'cosechar', category: 'farming', difficulty: 2 },
  { id: 22, inga: 'sara', spanish: 'maíz', category: 'farming', difficulty: 1 },
  { id: 23, inga: 'lumuku', spanish: 'yuca', category: 'farming', difficulty: 1 },

  // Animales
  { id: 24, inga: 'kindi', spanish: 'colibrí', category: 'animals', difficulty: 1 },
  { id: 25, inga: 'amarun', spanish: 'serpiente / anaconda', category: 'animals', difficulty: 2 },
  { id: 26, inga: 'atallpa', spanish: 'gallina', category: 'animals', difficulty: 1 },
  { id: 27, inga: 'alku', spanish: 'perro', category: 'animals', difficulty: 1 },
  { id: 28, inga: 'pishku', spanish: 'pájaro', category: 'animals', difficulty: 1 },
  { id: 29, inga: 'kuntur', spanish: 'cóndor', category: 'animals', difficulty: 2 },

  // Familia
  { id: 30, inga: 'taita', spanish: 'padre / señor', category: 'family', difficulty: 1 },
  { id: 31, inga: 'mama', spanish: 'madre / señora', category: 'family', difficulty: 1 },
  { id: 32, inga: 'wawa', spanish: 'niño / hijo', category: 'family', difficulty: 1 },
  { id: 33, inga: 'turi', spanish: 'hermano (de hermana)', category: 'family', difficulty: 2 },
  { id: 34, inga: 'pani', spanish: 'hermana (de hermano)', category: 'family', difficulty: 2 },

  // Comida (corregida propiedad sobrante del mockup v1 en id: 35)
  { id: 35, inga: 'mikuy', spanish: 'comer', category: 'food', difficulty: 1 },
  { id: 36, inga: 'aku', spanish: 'chicha', category: 'food', difficulty: 2 },
  { id: 37, inga: 'aycha', spanish: 'carne', category: 'food', difficulty: 1 },
  { id: 38, inga: 'papa', spanish: 'papa', category: 'food', difficulty: 1 },

  // Vida cotidiana
  { id: 39, inga: 'wasi', spanish: 'casa', category: 'daily', difficulty: 1 },
  { id: 40, inga: 'ñan', spanish: 'camino', category: 'daily', difficulty: 1 },
  { id: 41, inga: 'llamkay', spanish: 'trabajar', category: 'daily', difficulty: 2 },
  { id: 42, inga: 'puñuy', spanish: 'dormir', category: 'daily', difficulty: 1 },
];

export function getCategoryById(id: Category['id']): Category {
  return CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[0];
}
