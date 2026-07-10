window.Kindi = window.Kindi || {};

Kindi.Data = {
  i18n: {
    es: {
      splash_subtitle: 'Aprende Inga con tu comunidad',
      splash_start: 'Comenzar',
      nav_lessons: 'Lecciones',
      nav_community: 'Comunidad',
      nav_dictionary: 'Diccionario',
      nav_profile: 'Perfil',
      community_title: 'Comunidad',
      community_subtitle: 'Aprende y comparte palabras con otros',
      tab_contribute: 'Aportar',
      tab_review: 'Revisar',
      tab_ranking: 'Ranking',
      edit_name: 'Editar Nombre',
      your_name: 'Tu nombre',
      cancel: 'Cancelar',
      save: 'Guardar',
      name_updated: 'Nombre actualizado',
      reset_progress: 'Reiniciar Progreso',
      reset_confirm_text: '¿Estás seguro? Perderás todo tu XP y niveles.',
      reset: 'Reiniciar',
      progress_reset: 'Progreso reiniciado',
      unlocked: 'Desbloqueado',
      locked: 'Bloqueado',
      close: 'Cerrar',
      achievement_unlocked: '¡Logro Desbloqueado!',
      no_results: 'No se encontraron resultados',
      fill_required: 'Por favor, llena los campos requeridos',
      word_added: '¡Palabra enviada a la comunidad!',
      vote_recorded: 'Voto registrado',
      correct: '¡Correcto!',
      incorrect: '¡Incorrecto!',
      continue: 'Continuar',
      try_again: 'Intentar de nuevo',
      lesson_completed: '¡Lección Completada!',
      xp_earned: 'XP Ganado',
      words_learned: 'Palabras Aprendidas',
      streak_day: 'Racha de días',
      level_up: '¡Subiste de Nivel!'
    },
    inga: {
      splash_subtitle: 'Inga rimaikunata iachakungapa',
      splash_start: 'Kallaringapa',
      nav_lessons: 'Iachakuikuna',
      nav_community: 'Aillukuna',
      nav_dictionary: 'Shimikuna',
      nav_profile: 'Kamba',
      community_title: 'Aillukuna',
      community_subtitle: 'Shuk aillukunawa shimikunata iachakui',
      tab_contribute: 'Kuay',
      tab_review: 'Kawapangapa',
      tab_ranking: 'Suma',
      edit_name: 'Suti allichingapa',
      your_name: 'Kamba suti',
      cancel: 'Sakiy',
      save: 'Wakaichingapa',
      name_updated: 'Suti allichishka',
      reset_progress: 'Kallaringapa kuti',
      reset_confirm_text: 'Tukuyta chingachinkachu?',
      reset: 'Chingachiy',
      progress_reset: 'Kallariska',
      unlocked: 'Paskariska',
      locked: 'Wichariska',
      close: 'Wichangapa',
      achievement_unlocked: '¡Suma paktariska!',
      no_results: 'Mana tiyanchu',
      fill_required: 'Tukuyta killkay',
      word_added: '¡Shimi aillukunama kachariska!',
      vote_recorded: 'Kawashka',
      correct: '¡Allilla!',
      incorrect: '¡Mana allilla!',
      continue: 'Katik',
      try_again: 'Kuti ruray',
      lesson_completed: '¡Tukuchiska!',
      xp_earned: 'XP',
      words_learned: 'Iachakuska shimikuna',
      streak_day: 'Punchakuna',
      level_up: '¡Atun iachakuk!'
    }
  },

  categories: [
    { id: 'greetings', name_es: 'Saludos', name_inga: 'Napaykuna', icon: '👋', color: '#10B981' },
    { id: 'nature', name_es: 'Naturaleza', name_inga: 'Sachakuna', icon: '🌿', color: '#059669' },
    { id: 'fishing', name_es: 'Pesca', name_inga: 'Challwakuna', icon: '🎣', color: '#06B6D4' },
    { id: 'farming', name_es: 'Agricultura', name_inga: 'Tarpuykuna', icon: '🌾', color: '#84CC16' },
    { id: 'animals', name_es: 'Animales', name_inga: 'Animalkunapa', icon: '🦜', color: '#F59E0B' },
    { id: 'family', name_es: 'Familia', name_inga: 'Ayllu', icon: '👨‍👩‍👧‍👦', color: '#8B5CF6' },
    { id: 'food', name_es: 'Comida', name_inga: 'Mikuykuna', icon: '🍽️', color: '#F97316' },
    { id: 'daily', name_es: 'Vida Cotidiana', name_inga: 'Kawsay', icon: '🏡', color: '#A855F7' }
  ],

  vocabulary: [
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
    
    // Comida
    { id: 35, Mikuykuna: 'comida', inga: 'mikuy', spanish: 'comer', category: 'food', difficulty: 1 },
    { id: 36, inga: 'aku', spanish: 'chicha', category: 'food', difficulty: 2 },
    { id: 37, inga: 'aycha', spanish: 'carne', category: 'food', difficulty: 1 },
    { id: 38, inga: 'papa', spanish: 'papa', category: 'food', difficulty: 1 },
    
    // Vida cotidiana
    { id: 39, inga: 'wasi', spanish: 'casa', category: 'daily', difficulty: 1 },
    { id: 40, inga: 'ñan', spanish: 'camino', category: 'daily', difficulty: 1 },
    { id: 41, inga: 'llamkay', spanish: 'trabajar', category: 'daily', difficulty: 2 },
    { id: 42, inga: 'puñuy', spanish: 'dormir', category: 'daily', difficulty: 1 }
  ],

  lessons: [
    { id: 1, title_es: 'Saludos Básicos', title_inga: 'Napaykuna', category: 'greetings', difficulty: 1, wordIds: [1, 2, 4], icon: '👋', requiredLessonId: null },
    { id: 2, title_es: 'La Selva', title_inga: 'Sacha', category: 'nature', difficulty: 1, wordIds: [6, 7, 8, 9], icon: '🌿', requiredLessonId: 1 },
    { id: 3, title_es: 'El Río', title_inga: 'Yaku', category: 'fishing', difficulty: 1, wordIds: [14, 15, 16], icon: '🎣', requiredLessonId: 2 },
    { id: 4, title_es: 'La Huerta', title_inga: 'Chagra', category: 'farming', difficulty: 1, wordIds: [19, 20, 22, 23], icon: '🌾', requiredLessonId: 3 },
    { id: 5, title_es: 'Animales I', title_inga: 'Animalkunapa', category: 'animals', difficulty: 1, wordIds: [24, 25, 28], icon: '🦜', requiredLessonId: 4 },
    { id: 6, title_es: 'Mi Familia', title_inga: 'Ayllu', category: 'family', difficulty: 1, wordIds: [30, 31, 32], icon: '👨‍👩‍👧', requiredLessonId: 5 }
  ],

  achievements: [
    { id: 'first_lesson', title_es: 'Primer Paso', title_inga: 'Kallari', description_es: 'Completa tu primera lección', icon: '🌱', type: 'lessons', threshold: 1 },
    { id: '10_words', title_es: 'Buscador de Palabras', title_inga: 'Shimi Maskak', description_es: 'Aprende 10 palabras', icon: '📖', type: 'words', threshold: 10 },
    { id: '3_day_streak', title_es: 'Constante', title_inga: 'Mana Sakik', description_es: 'Practica por 3 días seguidos', icon: '🔥', type: 'streak', threshold: 3 },
    { id: 'first_contribution', title_es: 'Voz del Pueblo', title_inga: 'Ayllu Rima', description_es: 'Aporta una palabra a la comunidad', icon: '🌍', type: 'community', threshold: 1 }
  ],

  levels: [
    { level: 1, name_es: 'Semilla', name_inga: 'Muyu', minXp: 0, icon: '🌱' },
    { level: 2, name_es: 'Brote', name_inga: 'Mallki', minXp: 100, icon: '🌿' },
    { level: 3, name_es: 'Árbol', name_inga: 'Sacha', minXp: 300, icon: '🌳' },
    { level: 4, name_es: 'Río', name_inga: 'Yaku', minXp: 600, icon: '🏞️' },
    { level: 5, name_es: 'Cóndor', name_inga: 'Kuntur', minXp: 1000, icon: '🦅' }
  ]
};
