window.Kindi = window.Kindi || {};

Kindi.Community = {
  currentTab: 'contribute',
  
  render() {
    return `
      <div class="community">
        <div class="community__header">
          <h2 class="section-title">${Kindi.App.t('community_title')}</h2>
          <p class="section-subtitle">${Kindi.App.t('community_subtitle')}</p>
        </div>
        
        <div class="community-tabs">
          <button class="community-tab ${this.currentTab === 'contribute' ? 'community-tab--active' : ''}" data-tab="contribute">
            <span>✍️</span> ${Kindi.App.t('tab_contribute')}
          </button>
          <button class="community-tab ${this.currentTab === 'review' ? 'community-tab--active' : ''}" data-tab="review">
            <span>👀</span> ${Kindi.App.t('tab_review')}
          </button>
          <button class="community-tab ${this.currentTab === 'ranking' ? 'community-tab--active' : ''}" data-tab="ranking">
            <span>🏆</span> ${Kindi.App.t('tab_ranking')}
          </button>
        </div>
        
        <div class="community__content" id="community-content">
          ${this.renderTab()}
        </div>
      </div>
    `;
  },
  
  renderTab() {
    switch(this.currentTab) {
      case 'contribute': return this.renderContributeForm();
      case 'review': return this.renderReviewList();
      case 'ranking': return this.renderRanking();
    }
  },
  
  renderContributeForm() {
    const cats = Kindi.Data.categories.map(c => 
      `<option value="${c.id}">${Kindi.Storage.getLang() === 'inga' ? c.name_inga : c.name_es}</option>`
    ).join('');
    
    return `
      <div class="glass-card fade-in">
        <h3 class="mb-2">Nueva Palabra Inga</h3>
        <form id="contribute-form">
          <div class="form-group">
            <label>Palabra en Inga</label>
            <input type="text" id="word-inga" class="glass-input" required placeholder="Ej: Atun yaku">
          </div>
          <div class="form-group">
            <label>Traducción al Español</label>
            <input type="text" id="word-spanish" class="glass-input" required placeholder="Ej: Río grande">
          </div>
          <div class="form-group">
            <label>Categoría</label>
            <select id="word-category" class="glass-select" required>
              <option value="" disabled selected>Selecciona...</option>
              ${cats}
            </select>
          </div>
          <div class="form-group">
            <label>Ejemplo de uso (Opcional)</label>
            <textarea id="word-example" class="glass-textarea" rows="2" placeholder="Ej: Atun yakuma rini (Voy al río grande)"></textarea>
          </div>
          <button type="submit" class="btn btn--primary btn--full mt-1">
            <span>➕</span> Aportar Palabra
          </button>
        </form>
      </div>
    `;
  },
  
  renderReviewList() {
    const words = Kindi.Storage.getCommunityWords();
    
    if (words.length === 0) {
      return `
        <div class="text-center" style="margin-top: 3rem;">
          <div style="font-size: 4rem; margin-bottom: 1rem;">🌱</div>
          <h3 class="text-muted">Aún no hay aportes</h3>
          <p class="text-muted text-sm mt-1">¡Sé el primero en compartir vocabulario Inga!</p>
        </div>
      `;
    }
    
    return words.sort((a, b) => b.votes - a.votes).map(word => {
      const cat = Kindi.Data.categories.find(c => c.id === word.category);
      const catName = Kindi.Storage.getLang() === 'inga' ? cat.name_inga : cat.name_es;
      
      return `
        <div class="glass-card word-card fade-in">
          <div class="word-card__header">
            <div>
              <div class="word-card__inga">${word.inga}</div>
              <div class="word-card__spanish">${word.spanish}</div>
            </div>
            <span class="chip" style="color: ${cat.color}; border: 1px solid ${cat.color}40">${cat.icon} ${catName}</span>
          </div>
          ${word.example ? `<div class="word-card__example">"${word.example}"</div>` : ''}
          <div class="word-card__footer">
            <div class="word-card__author">Por: <strong>${word.author}</strong></div>
            <div class="word-card__votes">
              <button class="vote-btn" data-id="${word.id}" data-dir="up">👍</button>
              <span style="font-weight: bold; min-width: 20px; text-align: center;">${word.votes}</span>
              <button class="vote-btn" data-id="${word.id}" data-dir="down">👎</button>
            </div>
          </div>
        </div>
      `;
    }).join('');
  },
  
  renderRanking() {
    const words = Kindi.Storage.getCommunityWords();
    const authors = {};
    
    words.forEach(w => {
      if (!authors[w.author]) authors[w.author] = { words: 0, votes: 0 };
      authors[w.author].words++;
      authors[w.author].votes += w.votes;
    });
    
    const ranking = Object.keys(authors).map(name => ({
      name,
      ...authors[name],
      score: authors[name].words * 5 + authors[name].votes * 2
    })).sort((a, b) => b.score - a.score);
    
    if (ranking.length === 0) {
      return `<div class="text-center text-muted mt-2">No hay datos suficientes</div>`;
    }
    
    return `
      <div class="glass-card fade-in">
        <h3 class="mb-2 text-center" style="color: var(--color-secondary)">Top Contribuidores</h3>
        <div style="display: flex; flex-direction: column; gap: 1rem;">
          ${ranking.map((user, i) => {
            let medal = '';
            if (i === 0) medal = '🥇';
            else if (i === 1) medal = '🥈';
            else if (i === 2) medal = '🥉';
            else medal = `<span style="display:inline-block; width: 24px; text-align: center; color: var(--color-text-muted)">${i+1}</span>`;
            
            return `
              <div style="display: flex; align-items: center; justify-content: space-between; padding-bottom: 0.5rem; border-bottom: 1px solid rgba(255,255,255,0.05);">
                <div style="display: flex; align-items: center; gap: 1rem;">
                  <span style="font-size: 1.5rem;">${medal}</span>
                  <span style="font-weight: bold; font-size: 1.1rem;">${user.name}</span>
                </div>
                <div style="text-align: right;">
                  <div style="color: var(--color-primary-light); font-weight: bold;">${user.score} pts</div>
                  <div style="font-size: 0.8rem; color: var(--color-text-muted)">${user.words} palabras</div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  },
  
  init() {
    document.querySelectorAll('.community-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        this.currentTab = tab.dataset.tab;
        
        document.querySelectorAll('.community-tab').forEach(t => t.classList.remove('community-tab--active'));
        tab.classList.add('community-tab--active');
        
        const content = document.getElementById('community-content');
        content.style.opacity = 0;
        setTimeout(() => {
          content.innerHTML = this.renderTab();
          this.attachListeners();
          content.style.opacity = 1;
        }, 150);
      });
    });
    
    this.attachListeners();
  },
  
  attachListeners() {
    const form = document.getElementById('contribute-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        this.submitWord();
      });
    }
    
    document.querySelectorAll('.vote-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        Kindi.Storage.voteWord(btn.dataset.id, btn.dataset.dir);
        // Refresh tab
        const content = document.getElementById('community-content');
        content.innerHTML = this.renderTab();
        this.attachListeners();
        Kindi.App.showToast(Kindi.App.t('vote_recorded'), 'success');
      });
    });
  },
  
  submitWord() {
    const inga = document.getElementById('word-inga').value.trim();
    const spanish = document.getElementById('word-spanish').value.trim();
    const category = document.getElementById('word-category').value;
    const example = document.getElementById('word-example').value.trim();
    
    if (!inga || !spanish || !category) return;
    
    Kindi.Storage.addCommunityWord({
      id: Date.now().toString(),
      inga,
      spanish,
      category,
      example,
      author: Kindi.Storage.getUser().name,
      votes: 0,
      timestamp: new Date().toISOString()
    });
    
    Kindi.Gamification.awardXP(Kindi.Gamification.XP_CONTRIBUTION, 'contribution');
    Kindi.Gamification.checkAchievements();
    
    Kindi.App.showToast(Kindi.App.t('word_added'), 'success');
    
    // Switch to review tab to see the new word
    document.querySelector('.community-tab[data-tab="review"]').click();
  }
};
