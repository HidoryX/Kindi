window.Kindi = window.Kindi || {};

Kindi.Exercises = {
  currentLesson: null,
  exercises: [],
  currentIndex: 0,
  correctCount: 0,
  
  setLesson(lessonId) {
    this.currentLesson = Kindi.Data.lessons.find(l => l.id === lessonId);
    this.exercises = this.generateExercises(this.currentLesson);
    this.currentIndex = 0;
    this.correctCount = 0;
  },
  
  generateExercises(lesson) {
    const lessonWords = lesson.wordIds.map(id => Kindi.Data.vocabulary.find(w => w.id === id)).filter(Boolean);
    const exercises = [];
    const NUM_EXERCISES = 6;
    
    for (let i = 0; i < NUM_EXERCISES; i++) {
      const targetWord = lessonWords[Math.floor(Math.random() * lessonWords.length)];
      const type = Math.random() > 0.5 ? 'translate_to_spanish' : 'translate_to_inga';
      
      const wrongWords = Kindi.Data.vocabulary
        .filter(w => w.id !== targetWord.id)
        .sort(() => 0.5 - Math.random())
        .slice(0, 3);
        
      const options = [targetWord, ...wrongWords].sort(() => 0.5 - Math.random());
      
      exercises.push({
        type,
        targetWord,
        options
      });
    }
    
    return exercises;
  },
  
  render() {
    if (!this.currentLesson || this.exercises.length === 0) {
      return `<div class="p-4 text-center">Error loading exercises</div>`;
    }
    
    const progress = (this.currentIndex / this.exercises.length) * 100;
    
    return `
      <div class="exercise">
        <div class="exercise__header">
          <button class="exercise__close" id="btn-close-exercise">✖</button>
          <div class="exercise__progress-bar">
            <div class="exercise__progress-fill" style="width: ${progress}%"></div>
          </div>
          <div class="stat-badge stat-badge--hearts">
            <span class="stat-badge__icon">❤️</span>
            <span class="stat-badge__value" id="ex-hearts">${Kindi.Storage.getUser().hearts}</span>
          </div>
        </div>
        
        <div class="exercise__body" id="exercise-body">
          ${this.renderCurrentExercise()}
        </div>
        
        <div class="exercise__footer" id="exercise-footer">
          <button class="btn btn--primary btn--lg btn--full" id="btn-check-answer" disabled>Comprobar</button>
        </div>
      </div>
    `;
  },
  
  renderCurrentExercise() {
    const ex = this.exercises[this.currentIndex];
    const isToSpanish = ex.type === 'translate_to_spanish';
    
    const questionText = isToSpanish ? 'Traduce esta palabra al español' : 'Traduce esta palabra al Inga';
    const promptWord = isToSpanish ? ex.targetWord.inga : ex.targetWord.spanish;
    
    let optionsHtml = ex.options.map(opt => {
      const displayWord = isToSpanish ? opt.spanish : opt.inga;
      return `<button class="exercise__option" data-id="${opt.id}">${displayWord}</button>`;
    }).join('');
    
    return `
      <h3 class="exercise__question">${questionText}</h3>
      <div class="exercise__prompt">${promptWord}</div>
      <div class="exercise__options" id="ex-options">
        ${optionsHtml}
      </div>
    `;
  },
  
  init() {
    document.getElementById('btn-close-exercise')?.addEventListener('click', () => {
      Kindi.App.showModal(`
        <div class="confirm-modal text-center">
          <h3>¿Seguro que quieres salir?</h3>
          <p>Perderás tu progreso en esta lección.</p>
          <div class="mt-2" style="display:flex; gap:1rem;">
            <button class="btn btn--ghost" style="flex:1" onclick="Kindi.App.hideModal()">Cancelar</button>
            <button class="btn btn--danger" style="flex:1" id="btn-confirm-quit">Salir</button>
          </div>
        </div>
      `);
      document.getElementById('btn-confirm-quit').addEventListener('click', () => {
        Kindi.App.hideModal();
        Kindi.App.endExercise();
      });
    });
    
    this.attachOptionListeners();
    
    document.getElementById('btn-check-answer')?.addEventListener('click', () => this.checkAnswer());
  },
  
  attachOptionListeners() {
    const options = document.querySelectorAll('.exercise__option');
    const checkBtn = document.getElementById('btn-check-answer');
    
    options.forEach(opt => {
      opt.addEventListener('click', () => {
        // Deselect others
        options.forEach(o => o.classList.remove('exercise__option--selected'));
        opt.classList.add('exercise__option--selected');
        checkBtn.disabled = false;
      });
    });
  },
  
  checkAnswer() {
    const selected = document.querySelector('.exercise__option--selected');
    if (!selected) return;
    
    const selectedId = parseInt(selected.dataset.id);
    const ex = this.exercises[this.currentIndex];
    const isCorrect = selectedId === ex.targetWord.id;
    
    const checkBtn = document.getElementById('btn-check-answer');
    const footer = document.getElementById('exercise-footer');
    
    // Disable all options
    document.querySelectorAll('.exercise__option').forEach(o => o.style.pointerEvents = 'none');
    
    Kindi.Storage.recordAttempt(isCorrect);
    
    if (isCorrect) {
      this.correctCount++;
      selected.classList.add('exercise__option--correct');
      footer.style.backgroundColor = 'rgba(16, 185, 129, 0.2)';
      checkBtn.textContent = 'Continuar';
      checkBtn.className = 'btn btn--lg btn--full btn--success';
      checkBtn.style.backgroundColor = 'var(--color-success)';
      Kindi.App.showToast('¡Correcto!', 'success');
    } else {
      selected.classList.add('exercise__option--wrong');
      const correctOpt = document.querySelector(`.exercise__option[data-id="${ex.targetWord.id}"]`);
      if (correctOpt) correctOpt.classList.add('exercise__option--correct'); // Show correct answer
      
      const hearts = Kindi.Storage.loseHeart();
      document.getElementById('ex-hearts').textContent = hearts;
      
      footer.style.backgroundColor = 'rgba(239, 68, 68, 0.2)';
      checkBtn.textContent = 'Continuar';
      checkBtn.className = 'btn btn--lg btn--full btn--danger';
      Kindi.App.showToast('Respuesta incorrecta', 'error');
      
      if (hearts <= 0) {
        setTimeout(() => this.showGameOver(), 1000);
        return;
      }
    }
    
    // Replace listener for 'Continuar'
    const newBtn = checkBtn.cloneNode(true);
    checkBtn.parentNode.replaceChild(newBtn, checkBtn);
    newBtn.addEventListener('click', () => this.nextExercise());
  },
  
  nextExercise() {
    this.currentIndex++;
    
    if (this.currentIndex >= this.exercises.length) {
      this.showResults();
    } else {
      // Re-render exercise
      const body = document.getElementById('exercise-body');
      body.style.opacity = 0;
      setTimeout(() => {
        body.innerHTML = this.renderCurrentExercise();
        
        // Update progress bar
        const progress = (this.currentIndex / this.exercises.length) * 100;
        document.querySelector('.exercise__progress-fill').style.width = `${progress}%`;
        
        // Reset footer
        const footer = document.getElementById('exercise-footer');
        footer.style.backgroundColor = 'var(--color-bg)';
        footer.innerHTML = `<button class="btn btn--primary btn--lg btn--full" id="btn-check-answer" disabled>Comprobar</button>`;
        
        this.attachOptionListeners();
        document.getElementById('btn-check-answer').addEventListener('click', () => this.checkAnswer());
        
        body.style.opacity = 1;
      }, 200);
    }
  },
  
  showGameOver() {
    document.getElementById('exercise-body').innerHTML = `
      <div class="text-center" style="margin-top: 5rem;">
        <div style="font-size: 5rem; margin-bottom: 1rem;">💔</div>
        <h2 style="color: var(--color-danger); margin-bottom: 1rem;">Te quedaste sin vidas</h2>
        <p class="text-muted">Espera a que se recarguen o practica lecciones completadas.</p>
      </div>
    `;
    const footer = document.getElementById('exercise-footer');
    footer.innerHTML = `<button class="btn btn--danger btn--lg btn--full" id="btn-quit-fail">Volver</button>`;
    document.getElementById('btn-quit-fail').addEventListener('click', () => Kindi.App.endExercise());
  },
  
  showResults() {
    const passed = this.correctCount >= (this.exercises.length * 0.6); // 60% to pass
    
    if (passed) {
      Kindi.Storage.markLessonComplete(this.currentLesson.id);
      this.currentLesson.wordIds.forEach(id => Kindi.Storage.markWordLearned(id));
      Kindi.Gamification.awardXP(Kindi.Gamification.XP_LESSON_COMPLETE, 'lesson');
      Kindi.Gamification.showConfetti();
      Kindi.Gamification.checkAchievements();
    }
    
    const title = passed ? '¡Lección Completada!' : 'Casi lo logras';
    const color = passed ? 'var(--color-primary)' : 'var(--color-secondary)';
    const icon = passed ? '🎉' : '💪';
    
    document.getElementById('exercise-body').innerHTML = `
      <div class="text-center" style="margin-top: 3rem;">
        <div style="font-size: 5rem; margin-bottom: 1rem;">${icon}</div>
        <h2 style="color: ${color}; margin-bottom: 2rem;">${title}</h2>
        
        <div class="glass-card mb-2">
          <div style="font-size: 2rem; font-weight: bold; color: var(--color-primary-light)">
            ${this.correctCount} / ${this.exercises.length}
          </div>
          <p class="text-muted">Respuestas correctas</p>
        </div>
        
        ${passed ? `
          <div class="glass-card">
            <div style="font-size: 1.5rem; font-weight: bold; color: var(--color-xp)">
              +${Kindi.Gamification.XP_LESSON_COMPLETE} XP
            </div>
            <p class="text-muted">Experiencia ganada</p>
          </div>
        ` : ''}
      </div>
    `;
    
    const footer = document.getElementById('exercise-footer');
    footer.innerHTML = `<button class="btn btn--primary btn--lg btn--full" id="btn-finish">Continuar</button>`;
    document.getElementById('btn-finish').addEventListener('click', () => Kindi.App.endExercise());
  }
};
