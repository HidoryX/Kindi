window.Kindi = window.Kindi || {};

Kindi.App = {
  currentRoute: 'lessons',
  
  init() {
    Kindi.Storage.initDefaultUser();
    
    document.getElementById('btn-start').addEventListener('click', () => this.hideSplash());
    
    const user = Kindi.Storage.getUser();
    if (user.xp > 0 || user.lessonsCompleted.length > 0) {
      this.hideSplash();
    }
    
    document.querySelectorAll('.nav-btn').forEach(btn => {
      btn.addEventListener('click', () => this.navigate(btn.dataset.route));
    });
    
    this.applyLanguage(Kindi.Storage.getLang());
    this.updateHeader();
    Kindi.Storage.updateStreak();
    this.navigate('lessons');
  },
  
  hideSplash() {
    const splash = document.getElementById('splash-screen');
    splash.classList.add('fade-out');
    setTimeout(() => {
      splash.style.display = 'none';
      document.getElementById('app-content').style.display = 'flex';
    }, 500);
  },
  
  navigate(route) {
    this.currentRoute = route;
    const mainContent = document.getElementById('main-content');
    
    document.querySelectorAll('.nav-btn').forEach(btn => {
      btn.classList.toggle('nav-btn--active', btn.dataset.route === route);
    });
    
    let html = '';
    switch(route) {
      case 'lessons': html = Kindi.Lessons ? Kindi.Lessons.render() : '<h2>Lessons module missing</h2>'; break;
      case 'exercise': html = Kindi.Exercises ? Kindi.Exercises.render() : '<h2>Exercises module missing</h2>'; break;
      case 'community': html = Kindi.Community ? Kindi.Community.render() : '<h2>Community module missing</h2>'; break;
      case 'dictionary': html = Kindi.Dictionary ? Kindi.Dictionary.render() : '<h2>Dictionary module missing</h2>'; break;
      case 'profile': html = Kindi.Profile ? Kindi.Profile.render() : '<h2>Profile module missing</h2>'; break;
      default: html = Kindi.Lessons ? Kindi.Lessons.render() : '';
    }
    
    // Add subtle fade in animation
    mainContent.style.opacity = 0;
    setTimeout(() => {
      mainContent.innerHTML = html;
      mainContent.scrollTop = 0;
      mainContent.style.transition = 'opacity 0.3s ease';
      mainContent.style.opacity = 1;
      
      switch(route) {
        case 'lessons': if (Kindi.Lessons) Kindi.Lessons.init(); break;
        case 'exercise': if (Kindi.Exercises) Kindi.Exercises.init(); break;
        case 'community': if (Kindi.Community) Kindi.Community.init(); break;
        case 'dictionary': if (Kindi.Dictionary) Kindi.Dictionary.init(); break;
        case 'profile': if (Kindi.Profile) Kindi.Profile.init(); break;
      }
      
      if (route !== 'lessons' && Kindi.Lessons && Kindi.Lessons.sliderInterval) {
        clearInterval(Kindi.Lessons.sliderInterval);
      }
      
      this.updateHeader();
    }, 150);
  },
  
  startLesson(lessonId) {
    if (!Kindi.Exercises) return;
    Kindi.Exercises.setLesson(lessonId);
    this.navigate('exercise');
    document.getElementById('bottom-nav').style.display = 'none';
    document.getElementById('app-header').style.display = 'none';
  },
  
  endExercise() {
    document.getElementById('bottom-nav').style.display = 'flex';
    document.getElementById('app-header').style.display = 'flex';
    this.navigate('lessons');
  },
  
  updateHeader() {
    const user = Kindi.Storage.getUser();
    document.getElementById('xp-value').textContent = user.xp;
    document.getElementById('streak-value').textContent = user.streak;
    document.getElementById('hearts-value').textContent = user.hearts;
  },
  
  showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;
    toast.textContent = message;
    container.appendChild(toast);
    
    setTimeout(() => toast.classList.add('toast--visible'), 10);
    setTimeout(() => {
      toast.classList.remove('toast--visible');
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  },
  
  showModal(html) {
    const overlay = document.getElementById('modal-overlay');
    document.getElementById('modal-content').innerHTML = html;
    overlay.style.display = 'flex';
    setTimeout(() => overlay.classList.add('modal-overlay--visible'), 10);
  },
  
  hideModal() {
    const overlay = document.getElementById('modal-overlay');
    overlay.classList.remove('modal-overlay--visible');
    setTimeout(() => overlay.style.display = 'none', 300);
  },
  
  applyLanguage(lang) {
    const strings = Kindi.Data.i18n[lang] || Kindi.Data.i18n.es;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      if (strings[key]) el.textContent = strings[key];
    });
  },
  
  t(key) {
    const lang = Kindi.Storage.getLang();
    return (Kindi.Data.i18n[lang] && Kindi.Data.i18n[lang][key]) || Kindi.Data.i18n.es[key] || key;
  }
};

document.addEventListener('DOMContentLoaded', () => {
  // Give a small delay to ensure all scripts are loaded
  setTimeout(() => Kindi.App.init(), 100);
});
