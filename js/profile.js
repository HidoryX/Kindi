window.Kindi = window.Kindi || {};

Kindi.Profile = {
  render() {
    const user = Kindi.Storage.getUser();
    const currentLevel = Kindi.Gamification.getCurrentLevel();
    const xpProgress = Kindi.Gamification.getXPForNextLevel();
    const isInga = Kindi.Storage.getLang() === 'inga';
    const levelName = isInga ? currentLevel.name_inga : currentLevel.name_es;
    
    return `
      <div class="profile pb-4">
        <div class="profile-header fade-in">
          <div class="profile-avatar">${currentLevel.icon}</div>
          <h2 class="profile-name" id="user-name" style="cursor: pointer;">
            ${user.name} <span>✏️</span>
          </h2>
          <div class="profile-level">Nivel ${currentLevel.level} - ${levelName}</div>
          
          <div class="level-bar-container">
            <div class="level-bar">
              <div class="level-bar__fill" style="width: ${xpProgress.progress}%"></div>
            </div>
            <div class="level-text" style="display: flex; justify-content: space-between;">
              <span>${xpProgress.current} XP</span>
              <span>${xpProgress.needed} XP</span>
            </div>
          </div>
        </div>
        
        <div class="stats-grid fade-in">
          <div class="glass-card stat-card" style="border-top: 3px solid var(--color-streak)">
            <div class="stat-card__icon">🔥</div>
            <div class="stat-card__val" style="color: var(--color-streak)">${user.streak}</div>
            <div class="stat-card__label">${Kindi.App.t('streak_day')}</div>
          </div>
          <div class="glass-card stat-card" style="border-top: 3px solid var(--color-primary)">
            <div class="stat-card__icon">📖</div>
            <div class="stat-card__val" style="color: var(--color-primary)">${user.wordsLearned.length}</div>
            <div class="stat-card__label">${Kindi.App.t('words_learned')}</div>
          </div>
          <div class="glass-card stat-card" style="border-top: 3px solid var(--color-secondary)">
            <div class="stat-card__icon">📚</div>
            <div class="stat-card__val" style="color: var(--color-secondary)">${user.lessonsCompleted.length}</div>
            <div class="stat-card__label">Lecciones</div>
          </div>
          <div class="glass-card stat-card" style="border-top: 3px solid var(--color-accent)">
            <div class="stat-card__icon">🎯</div>
            <div class="stat-card__val" style="color: var(--color-accent)">${Kindi.Storage.getAccuracy()}%</div>
            <div class="stat-card__label">Precisión</div>
          </div>
        </div>
        
        <h3 class="mb-2 section-title" style="font-size: 1.5rem;">Logros (${user.achievements.length}/${Kindi.Data.achievements.length})</h3>
        <div class="glass-card mb-2 fade-in" style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem;">
          ${Kindi.Data.achievements.map(a => {
            const unlocked = Kindi.Storage.isAchievementUnlocked(a.id);
            const style = unlocked ? 'opacity: 1; filter: grayscale(0%);' : 'opacity: 0.3; filter: grayscale(100%);';
            return `
              <div class="achievement-icon text-center" style="${style} cursor: pointer; transition: all var(--transition-fast);" data-id="${a.id}">
                <div style="font-size: 2rem; margin-bottom: 0.25rem;">${a.icon}</div>
              </div>
            `;
          }).join('')}
        </div>
        
        <h3 class="mb-2 section-title" style="font-size: 1.5rem; margin-top: 2rem;">Ajustes</h3>
        <div class="glass-card fade-in">
          <div style="display: flex; justify-content: space-between; align-items: center; padding-bottom: 1rem; margin-bottom: 1rem; border-bottom: 1px solid rgba(255,255,255,0.05);">
            <div>
              <div style="font-weight: bold; margin-bottom: 0.25rem;">Idioma de la interfaz</div>
              <div class="text-sm text-muted">Español / Inga</div>
            </div>
            <label class="switch" style="position: relative; display: inline-block; width: 60px; height: 34px;">
              <input type="checkbox" id="lang-toggle" ${isInga ? 'checked' : ''} style="opacity: 0; width: 0; height: 0;">
              <span class="slider" style="position: absolute; cursor: pointer; top: 0; left: 0; right: 0; bottom: 0; background-color: var(--color-surface-light); transition: .4s; border-radius: 34px; border: 2px solid ${isInga ? 'var(--color-primary)' : 'var(--color-text-muted)'}">
                <span style="position: absolute; content: ''; height: 26px; width: 26px; left: 2px; bottom: 2px; background-color: white; transition: .4s; border-radius: 50%; transform: ${isInga ? 'translateX(26px)' : 'none'}"></span>
              </span>
            </label>
          </div>
          
          <button id="btn-reset" class="btn btn--danger btn--full mt-1">
            <span>⚠️</span> ${Kindi.App.t('reset_progress')}
          </button>
        </div>
      </div>
    `;
  },
  
  init() {
    const nameEl = document.getElementById('user-name');
    if (nameEl) {
      nameEl.addEventListener('click', () => {
        Kindi.App.showModal(`
          <div class="text-center">
            <h3 class="mb-2">${Kindi.App.t('edit_name')}</h3>
            <input type="text" id="new-name" class="glass-input" value="${Kindi.Storage.getUser().name}" maxlength="15">
            <div style="display:flex; gap:1rem;" class="mt-2">
              <button class="btn btn--ghost" style="flex:1" onclick="Kindi.App.hideModal()">${Kindi.App.t('cancel')}</button>
              <button class="btn btn--primary" style="flex:1" id="btn-save-name">${Kindi.App.t('save')}</button>
            </div>
          </div>
        `);
        document.getElementById('btn-save-name').addEventListener('click', () => {
          const val = document.getElementById('new-name').value.trim();
          if (val) {
            const user = Kindi.Storage.getUser();
            user.name = val;
            Kindi.Storage.saveUser(user);
            Kindi.App.hideModal();
            Kindi.App.navigate('profile');
            Kindi.App.showToast(Kindi.App.t('name_updated'), 'success');
          }
        });
      });
    }
    
    document.querySelectorAll('.achievement-icon').forEach(icon => {
      icon.addEventListener('click', () => {
        const a = Kindi.Data.achievements.find(ach => ach.id === icon.dataset.id);
        const unlocked = Kindi.Storage.isAchievementUnlocked(a.id);
        const lang = Kindi.Storage.getLang();
        const title = lang === 'inga' ? a.title_inga : a.title_es;
        
        Kindi.App.showModal(`
          <div class="text-center">
            <div style="font-size: 4rem; margin-bottom: 1rem; filter: ${unlocked?'none':'grayscale(100%)'}; opacity: ${unlocked?1:0.5}">${a.icon}</div>
            <h3 style="color: ${unlocked ? 'var(--color-primary-light)' : 'var(--color-text-muted)'}">${title}</h3>
            <p class="text-muted mt-1 mb-2">${a.description_es}</p>
            <div style="font-weight: bold; color: ${unlocked ? 'var(--color-success)' : 'var(--color-text-dim)'}">
              ${unlocked ? '✅ ' + Kindi.App.t('unlocked') : '🔒 ' + Kindi.App.t('locked')}
            </div>
            <button class="btn btn--ghost mt-2" onclick="Kindi.App.hideModal()">${Kindi.App.t('close')}</button>
          </div>
        `);
      });
    });
    
    const langToggle = document.getElementById('lang-toggle');
    if (langToggle) {
      langToggle.addEventListener('change', (e) => {
        const isInga = e.target.checked;
        Kindi.Storage.setLang(isInga ? 'inga' : 'es');
        Kindi.App.applyLanguage(isInga ? 'inga' : 'es');
        // Simple re-render with small delay for visual feedback
        setTimeout(() => Kindi.App.navigate('profile'), 150);
      });
    }
    
    const resetBtn = document.getElementById('btn-reset');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        Kindi.App.showModal(`
          <div class="text-center">
            <div style="font-size: 3rem; margin-bottom: 1rem;">⚠️</div>
            <h3 class="mb-1 text-danger">${Kindi.App.t('reset_progress')}</h3>
            <p class="text-muted mb-2">${Kindi.App.t('reset_confirm_text')}</p>
            <div style="display:flex; gap:1rem;">
              <button class="btn btn--ghost" style="flex:1" onclick="Kindi.App.hideModal()">${Kindi.App.t('cancel')}</button>
              <button class="btn btn--danger" style="flex:1" id="btn-confirm-reset">${Kindi.App.t('reset')}</button>
            </div>
          </div>
        `);
        
        document.getElementById('btn-confirm-reset').addEventListener('click', () => {
          localStorage.clear();
          Kindi.Storage.initDefaultUser();
          Kindi.App.hideModal();
          Kindi.App.navigate('profile');
          Kindi.App.showToast(Kindi.App.t('progress_reset'), 'info');
        });
      });
    }
  }
};
