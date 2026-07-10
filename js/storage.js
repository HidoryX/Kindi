window.Kindi = window.Kindi || {};

Kindi.Storage = {
  KEYS: {
    USER: 'kindi_user',
    COMMUNITY: 'kindi_community_words'
  },
  
  getUser() {
    const data = localStorage.getItem(this.KEYS.USER);
    if (!data) return this.initDefaultUser();
    return JSON.parse(data);
  },
  
  saveUser(userData) {
    localStorage.setItem(this.KEYS.USER, JSON.stringify(userData));
  },
  
  initDefaultUser() {
    const user = { 
      name: 'Iachakuk', // Estudiante en Inga
      xp: 0, 
      streak: 0, 
      hearts: 5, 
      maxHearts: 5, 
      lastPractice: null, 
      lang: 'es', 
      wordsLearned: [], 
      lessonsCompleted: [], 
      achievements: [], 
      totalCorrect: 0, 
      totalAttempts: 0 
    };
    this.saveUser(user);
    return user;
  },
  
  addXP(amount) {
    const user = this.getUser();
    const oldLevel = this._calculateLevel(user.xp);
    user.xp += amount;
    const newLevel = this._calculateLevel(user.xp);
    
    this.saveUser(user);
    return { newXp: user.xp, leveledUp: newLevel > oldLevel, newLevel: newLevel };
  },
  
  _calculateLevel(xp) {
    let currentLevel = 1;
    for (const level of Kindi.Data.levels) {
      if (xp >= level.minXp) currentLevel = level.level;
    }
    return currentLevel;
  },
  
  updateStreak() {
    const user = this.getUser();
    const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
    
    if (user.lastPractice === today) return; // Ya practicó hoy
    
    if (user.lastPractice) {
      const last = new Date(user.lastPractice);
      const now = new Date(today);
      const diffTime = Math.abs(now - last);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
      
      if (diffDays === 1) {
        user.streak += 1;
      } else if (diffDays > 1) {
        user.streak = 1; // Racha perdida
      }
    } else {
      user.streak = 1;
    }
    
    user.lastPractice = today;
    this.saveUser(user);
  },
  
  loseHeart() {
    const user = this.getUser();
    if (user.hearts > 0) {
      user.hearts -= 1;
      this.saveUser(user);
    }
    return user.hearts;
  },
  
  regenerateHearts() {
    const user = this.getUser();
    user.hearts = user.maxHearts;
    this.saveUser(user);
  },
  
  markLessonComplete(lessonId) {
    const user = this.getUser();
    if (!user.lessonsCompleted.includes(lessonId)) {
      user.lessonsCompleted.push(lessonId);
      this.saveUser(user);
    }
  },
  
  isLessonComplete(lessonId) {
    return this.getUser().lessonsCompleted.includes(lessonId);
  },
  
  markWordLearned(wordId) {
    const user = this.getUser();
    if (!user.wordsLearned.includes(wordId)) {
      user.wordsLearned.push(wordId);
      this.saveUser(user);
    }
  },
  
  isWordLearned(wordId) {
    return this.getUser().wordsLearned.includes(wordId);
  },
  
  unlockAchievement(achievementId) {
    const user = this.getUser();
    if (!user.achievements.includes(achievementId)) {
      user.achievements.push(achievementId);
      this.saveUser(user);
    }
  },
  
  isAchievementUnlocked(achievementId) {
    return this.getUser().achievements.includes(achievementId);
  },
  
  // Community
  getCommunityWords() {
    const data = localStorage.getItem(this.KEYS.COMMUNITY);
    return data ? JSON.parse(data) : [];
  },
  
  addCommunityWord(word) {
    const words = this.getCommunityWords();
    words.push(word);
    localStorage.setItem(this.KEYS.COMMUNITY, JSON.stringify(words));
  },
  
  voteWord(wordId, direction) {
    const words = this.getCommunityWords();
    const word = words.find(w => w.id === wordId);
    if (word) {
      word.votes += (direction === 'up' ? 1 : -1);
      localStorage.setItem(this.KEYS.COMMUNITY, JSON.stringify(words));
    }
  },
  
  // Language
  getLang() {
    return this.getUser().lang || 'es';
  },
  
  setLang(lang) {
    const user = this.getUser();
    user.lang = lang;
    this.saveUser(user);
  },
  
  // Stats helpers
  getAccuracy() {
    const user = this.getUser();
    if (user.totalAttempts === 0) return 0;
    return Math.round((user.totalCorrect / user.totalAttempts) * 100);
  },
  
  recordAttempt(isCorrect) {
    const user = this.getUser();
    user.totalAttempts += 1;
    if (isCorrect) user.totalCorrect += 1;
    this.saveUser(user);
  }
};
