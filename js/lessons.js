window.Kindi = window.Kindi || {};

Kindi.Lessons = {
  render() {
    const categories = [...new Set(Kindi.Data.lessons.map(l => l.category))];
    const lang = Kindi.Storage.getLang();
    let html = `
      <div class="banner-slider" id="home-banner-slider">
        <div class="banner-slides" id="home-banner-slides">
          <div class="banner-slide" style="background: linear-gradient(135deg, var(--color-primary), var(--color-accent));">
            <div class="banner-content">
              <h3>¡Descubre Kindi!</h3>
              <p>Aprende Inga cada día y conecta con tus raíces.</p>
              <button class="btn btn--sm btn--ghost" style="border-color: rgba(255,255,255,0.5); color: white;" onclick="Kindi.App.navigate('profile')">Ver Perfil</button>
            </div>
          </div>
          <div class="banner-slide" style="background: linear-gradient(135deg, #8B5CF6, #6D28D9);">
            <div class="banner-content">
              <h3>Comunidad Viva</h3>
              <p>Comparte y practica con otros estudiantes.</p>
              <button class="btn btn--sm" style="background: white; color: #6D28D9; border-radius: var(--radius-xl); padding: 0.5rem 1rem; font-weight: 600;" onclick="Kindi.App.navigate('community')">Explorar</button>
            </div>
          </div>
          <div class="banner-slide" style="background: linear-gradient(135deg, var(--color-secondary), var(--color-secondary-dark));">
            <div class="banner-content">
              <h3>Nuevo Vocabulario</h3>
              <p>Amplía tu léxico en el diccionario interactivo.</p>
              <button class="btn btn--sm" style="background: white; color: var(--color-secondary-dark); border-radius: var(--radius-xl); padding: 0.5rem 1rem; font-weight: 600;" onclick="Kindi.App.navigate('dictionary')">Buscar Palabras</button>
            </div>
          </div>
        </div>
        <div class="banner-dots" id="home-banner-dots">
          <span class="banner-dot active" data-index="0"></span>
          <span class="banner-dot" data-index="1"></span>
          <span class="banner-dot" data-index="2"></span>
        </div>
      </div>

      <div class="roadmap">
        <div class="roadmap__header">
          <h2 class="section-title">${Kindi.App.t('nav_lessons')}</h2>
        </div>
    `;
    
    categories.forEach((catId, catIndex) => {
      const categoryInfo = Kindi.Data.categories.find(c => c.id === catId);
      const catName = lang === 'inga' ? categoryInfo.name_inga : categoryInfo.name_es;
      const catLessons = Kindi.Data.lessons.filter(l => l.category === catId);
      
      html += `
        <div class="roadmap__section">
          <h3 class="roadmap__section-title" style="color: ${categoryInfo.color}; border-color: ${categoryInfo.color}40">${categoryInfo.icon} ${catName}</h3>
        </div>
        <div class="roadmap__path">
      `;
      
      catLessons.forEach((lesson, index) => {
        const isLeft = index % 2 === 0;
        const status = this.getLessonStatus(lesson.id);
        const lessonName = lang === 'inga' ? lesson.title_inga : lesson.title_es;
        
        let nodeClass = '';
        let connectorClass = '';
        let displayIcon = lesson.icon;
        
        if (status === 'completed') {
          nodeClass = 'roadmap__node--completed';
          connectorClass = 'roadmap__connector--completed';
          displayIcon = '✅';
        } else if (status === 'current') {
          nodeClass = 'roadmap__node--current';
          connectorClass = 'roadmap__connector--current';
        } else {
          nodeClass = 'roadmap__node--locked';
          connectorClass = 'roadmap__connector--locked';
          displayIcon = '🔒';
        }
        
        html += `
          <div class="roadmap__node-wrapper roadmap__node-wrapper--${isLeft ? 'left' : 'right'}">
            <div class="roadmap__connector ${connectorClass}"></div>
            <button class="roadmap__node ${nodeClass}" data-lesson="${lesson.id}" style="${status==='completed'?'background-color:'+categoryInfo.color:''}">
              <span class="roadmap__node-icon">${displayIcon}</span>
            </button>
            <span class="roadmap__node-label">${lessonName}</span>
          </div>
        `;
      });
      
      html += `</div>`;
    });
    
    html += `</div>`;
    return html;
  },
  
  init() {
    // Slider logic
    const slidesContainer = document.getElementById('home-banner-slides');
    const dots = document.querySelectorAll('.banner-dot');
    if (slidesContainer && dots.length > 0) {
      let currentSlide = 0;
      const totalSlides = dots.length;
      
      const updateSlider = (index) => {
        currentSlide = index;
        slidesContainer.style.transform = `translateX(-${currentSlide * 100}%)`;
        dots.forEach((dot, i) => {
          dot.classList.toggle('active', i === currentSlide);
        });
      };

      dots.forEach(dot => {
        dot.addEventListener('click', (e) => {
          updateSlider(parseInt(e.target.dataset.index));
        });
      });

      // Auto-slide
      if (this.sliderInterval) clearInterval(this.sliderInterval);
      this.sliderInterval = setInterval(() => {
        let next = (currentSlide + 1) % totalSlides;
        updateSlider(next);
      }, 5000);
    }

    document.querySelectorAll('.roadmap__node').forEach(node => {
      node.addEventListener('click', () => {
        const lessonId = parseInt(node.dataset.lesson);
        const status = this.getLessonStatus(lessonId);
        
        if (status !== 'locked') {
          this.showLessonPreview(lessonId);
        } else {
          Kindi.App.showToast(Kindi.App.t('locked'), 'error');
        }
      });
    });
    
    // Auto scroll to current lesson
    setTimeout(() => {
      const current = document.querySelector('.roadmap__node--current');
      if (current) {
        current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 300);
  },
  
  getLessonStatus(lessonId) {
    if (Kindi.Storage.isLessonComplete(lessonId)) {
      return 'completed';
    }
    
    const lesson = Kindi.Data.lessons.find(l => l.id === lessonId);
    if (!lesson.requiredLessonId || Kindi.Storage.isLessonComplete(lesson.requiredLessonId)) {
      return 'current';
    }
    
    return 'locked';
  },
  
  showLessonPreview(lessonId) {
    const lesson = Kindi.Data.lessons.find(l => l.id === lessonId);
    const lang = Kindi.Storage.getLang();
    const title = lang === 'inga' ? lesson.title_inga : lesson.title_es;
    const cat = Kindi.Data.categories.find(c => c.id === lesson.category);
    
    Kindi.App.showModal(`
      <div class="lesson-preview text-center">
        <div style="font-size: 3rem; margin-bottom: 1rem;">${lesson.icon}</div>
        <h2 style="font-size: 1.8rem; margin-bottom: 0.5rem; color: ${cat.color}">${title}</h2>
        <p class="text-muted mb-2">${lesson.wordIds.length} ${Kindi.App.t('words_learned')}</p>
        <button class="btn btn--primary btn--lg btn--full" id="btn-start-lesson">${Kindi.App.t('splash_start')}</button>
      </div>
      `);
    
    document.getElementById('btn-start-lesson').addEventListener('click', () => {
      Kindi.App.hideModal();
      Kindi.App.startLesson(lessonId);
    });
  }
};
