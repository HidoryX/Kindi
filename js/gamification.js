window.Kindi = window.Kindi || {};

Kindi.Gamification = {
  XP_CORRECT_ANSWER: 10,
  XP_LESSON_COMPLETE: 50,
  XP_CONTRIBUTION: 5,
  
  awardXP(amount, reason) {
    const result = Kindi.Storage.addXP(amount);
    Kindi.App.updateHeader();
    
    const xpEl = document.getElementById('header-xp');
    if (xpEl) {
      xpEl.classList.add('stat-badge--pulse');
      setTimeout(() => xpEl.classList.remove('stat-badge--pulse'), 600);
    }
    
    if (result.leveledUp) {
      this.showLevelUpModal(result.newLevel);
    }
    
    return result;
  },
  
  showLevelUpModal(newLevel) {
    const level = Kindi.Data.levels.find(l => l.level === newLevel);
    const lang = Kindi.Storage.getLang();
    const name = lang === 'inga' ? level.name_inga : level.name_es;
    
    Kindi.App.showModal(`
      <div class="level-up text-center">
        <div class="level-up__icon" style="font-size: 4rem; animation: bounce 1s infinite;">${level.icon}</div>
        <h2 class="level-up__title" style="color: var(--color-primary-light); font-size: 2rem;">${Kindi.App.t('level_up')}</h2>
        <p class="level-up__name" style="font-size: 1.5rem; margin-bottom: 1.5rem;">Nivel ${newLevel}: ${name}</p>
        <button class="btn btn--primary btn--lg" onclick="Kindi.App.hideModal()">${Kindi.App.t('continue')}</button>
      </div>
    `);
  },
  
  checkAchievements() {
    const user = Kindi.Storage.getUser();
    const newAchievements = [];
    
    Kindi.Data.achievements.forEach(achievement => {
      if (Kindi.Storage.isAchievementUnlocked(achievement.id)) return;
      
      let earned = false;
      switch(achievement.type) {
        case 'lessons': earned = user.lessonsCompleted.length >= achievement.threshold; break;
        case 'words': earned = user.wordsLearned.length >= achievement.threshold; break;
        case 'streak': earned = user.streak >= achievement.threshold; break;
        case 'community': 
          const myWords = Kindi.Storage.getCommunityWords().filter(w => w.author === user.name);
          earned = myWords.length >= achievement.threshold; 
          break;
      }
      
      if (earned) {
        Kindi.Storage.unlockAchievement(achievement.id);
        newAchievements.push(achievement);
      }
    });
    
    newAchievements.forEach((a, i) => {
      setTimeout(() => this.showAchievementModal(a), i * 2000);
    });
    
    return newAchievements;
  },
  
  showAchievementModal(achievement) {
    const lang = Kindi.Storage.getLang();
    const title = lang === 'inga' ? achievement.title_inga : achievement.title_es;
    
    Kindi.App.showModal(`
      <div class="achievement-unlock text-center">
        <div class="achievement-unlock__icon" style="font-size: 4rem; animation: bounce 1s infinite;">${achievement.icon}</div>
        <h2 class="achievement-unlock__title" style="color: var(--color-secondary); font-size: 1.5rem;">🏆 ${Kindi.App.t('achievement_unlocked')}</h2>
        <p class="achievement-unlock__name" style="font-size: 1.2rem; font-weight: bold;">${title}</p>
        <p class="mb-2 text-muted">${achievement.description_es}</p>
        <button class="btn btn--secondary btn--lg" onclick="Kindi.App.hideModal()">${Kindi.App.t('continue')}</button>
      </div>
    `);
  },
  
  getCurrentLevel() {
    const user = Kindi.Storage.getUser();
    const levels = Kindi.Data.levels;
    let currentLevel = levels[0];
    for (const level of levels) {
      if (user.xp >= level.minXp) currentLevel = level;
    }
    return currentLevel;
  },
  
  getXPForNextLevel() {
    const user = Kindi.Storage.getUser();
    const levels = Kindi.Data.levels;
    const currentLevel = this.getCurrentLevel();
    const nextLevel = levels.find(l => l.level === currentLevel.level + 1);
    
    if (!nextLevel) return { current: user.xp, needed: user.xp, progress: 100 };
    
    const xpInLevel = user.xp - currentLevel.minXp;
    const levelRange = nextLevel.minXp - currentLevel.minXp;
    
    return {
      current: user.xp,
      needed: nextLevel.minXp,
      progress: Math.round((xpInLevel / levelRange) * 100)
    };
  },
  
  showConfetti() {
    const container = document.getElementById('main-content');
    if (!container) return;
    
    const colors = ['#10B981', '#F59E0B', '#14B8A6', '#8B5CF6', '#EC4899'];
    for (let i = 0; i < 50; i++) {
      const confetto = document.createElement('div');
      confetto.style.position = 'absolute';
      confetto.style.width = '10px';
      confetto.style.height = '10px';
      confetto.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      confetto.style.top = '-10px';
      confetto.style.left = Math.random() * 100 + '%';
      confetto.style.zIndex = '9999';
      confetto.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
      
      // Simple physics animation
      const duration = Math.random() * 1.5 + 1.5;
      const delay = Math.random() * 0.5;
      
      confetto.animate([
        { transform: `translate3d(0, 0, 0) rotate(0deg)`, opacity: 1 },
        { transform: `translate3d(${Math.random()*100 - 50}px, 100vh, 0) rotate(${Math.random()*720}deg)`, opacity: 0 }
      ], {
        duration: duration * 1000,
        delay: delay * 1000,
        easing: 'cubic-bezier(.37,0,.63,1)',
        fill: 'forwards'
      });
      
      container.appendChild(confetto);
      setTimeout(() => confetto.remove(), (duration + delay) * 1000);
    }
  }
};
