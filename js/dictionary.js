window.Kindi = window.Kindi || {};

Kindi.Dictionary = {
  searchQuery: '',
  activeCategory: 'all',
  
  render() {
    const categories = Kindi.Data.categories;
    const lang = Kindi.Storage.getLang();
    
    let filterHtml = `<button class="chip category-pill ${this.activeCategory === 'all' ? 'category-pill--active' : ''}" data-cat="all" style="border: 1px solid var(--color-surface-light)">Todos</button>`;
    
    categories.forEach(c => {
      const name = lang === 'inga' ? c.name_inga : c.name_es;
      const active = this.activeCategory === c.id ? 'category-pill--active' : '';
      const style = active ? `background: ${c.color}; color: white; border: none;` : `border: 1px solid ${c.color}40; color: ${c.color};`;
      
      filterHtml += `<button class="chip category-pill ${active}" data-cat="${c.id}" style="${style}">${c.icon} ${name}</button>`;
    });
    
    return `
      <div class="dictionary">
        <div class="dictionary__header" style="margin-bottom: 1.5rem;">
          <h2 class="section-title">${Kindi.App.t('nav_dictionary')}</h2>
          <div style="position: relative; margin-top: 1rem;">
            <span style="position: absolute; left: 1rem; top: 50%; transform: translateY(-50%); font-size: 1.2rem;">🔍</span>
            <input type="text" id="dict-search" class="glass-input" placeholder="Buscar palabras..." style="padding-left: 3rem; margin-bottom: 0;" value="${this.searchQuery}">
          </div>
        </div>
        
        <div style="display: flex; gap: 0.5rem; overflow-x: auto; padding-bottom: 1rem; margin-bottom: 1rem; scrollbar-width: none;">
          ${filterHtml}
        </div>
        
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
          <span class="text-muted text-sm"><span id="dict-count">0</span> palabras</span>
        </div>
        
        <div id="dict-results" style="display: flex; flex-direction: column; gap: 0.75rem;">
          <!-- Results rendered via JS -->
        </div>
      </div>
    `;
  },
  
  init() {
    const searchInput = document.getElementById('dict-search');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.searchQuery = e.target.value.toLowerCase();
        this.updateResults();
      });
    }
    
    document.querySelectorAll('.category-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        this.activeCategory = pill.dataset.cat;
        // Re-render to update pills styling properly
        const container = document.getElementById('main-content');
        container.innerHTML = this.render();
        this.init();
      });
    });
    
    this.updateResults();
  },
  
  updateResults() {
    let words = [...Kindi.Data.vocabulary];
    const commWords = Kindi.Storage.getCommunityWords();
    
    words = words.concat(commWords.map(w => ({...w, isComm: true})));
    
    if (this.activeCategory !== 'all') {
      words = words.filter(w => w.category === this.activeCategory);
    }
    
    if (this.searchQuery) {
      const q = this.searchQuery;
      words = words.filter(w => w.inga.toLowerCase().includes(q) || w.spanish.toLowerCase().includes(q));
    }
    
    const countEl = document.getElementById('dict-count');
    if (countEl) countEl.textContent = words.length;
    
    const resultsContainer = document.getElementById('dict-results');
    if (!resultsContainer) return;
    
    if (words.length === 0) {
      resultsContainer.innerHTML = `
        <div class="text-center text-muted" style="margin-top: 2rem;">
          <div style="font-size: 3rem; margin-bottom: 1rem;">🔍</div>
          <p>${Kindi.App.t('no_results')}</p>
        </div>
      `;
      return;
    }
    
    const lang = Kindi.Storage.getLang();
    
    resultsContainer.innerHTML = words.map(w => {
      const cat = Kindi.Data.categories.find(c => c.id === w.category);
      const catName = lang === 'inga' ? cat.name_inga : cat.name_es;
      
      const badge = w.isComm ? 
        `<span style="font-size: 0.7rem; padding: 0.1rem 0.4rem; background: var(--color-secondary); color: white; border-radius: var(--radius-sm); margin-left: 0.5rem;">Comunidad</span>` : 
        '';
        
      return `
        <div class="glass-card" style="padding: 1rem; display: flex; justify-content: space-between; align-items: center;">
          <div>
            <div style="font-size: 1.2rem; font-weight: bold; color: var(--color-primary-light); margin-bottom: 0.2rem;">
              ${w.inga} ${badge}
            </div>
            <div style="color: var(--color-text);">${w.spanish}</div>
          </div>
          <div style="text-align: right;">
            <div class="chip" style="color: ${cat.color}; border: 1px solid ${cat.color}40; margin-bottom: 0.5rem;">
              ${cat.icon}
            </div>
            ${!w.isComm ? `<div style="font-size: 0.75rem; color: var(--color-text-muted)">Dificultad: ${'⭐'.repeat(w.difficulty)}</div>` : ''}
          </div>
        </div>
      `;
    }).join('');
  }
};
