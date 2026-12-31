const root = document.documentElement;

try {
  if (localStorage.getItem('portfolio-theme') === 'light') {
    root.dataset.theme = 'light';
  }
} catch {}

let isPageTransitioning = false;

window.addEventListener('pagereveal', (event) => {
  if (!event.viewTransition) return;

  isPageTransitioning = true;
  const finish = () => { isPageTransitioning = false; };
  event.viewTransition.finished.then(finish, finish);
});

document.addEventListener('DOMContentLoaded', () => {
  const themeToggle = document.querySelector('.theme-toggle');
  const themeLabel = themeToggle.querySelector('.theme-label');
  const themeColor = document.querySelector('meta[name="theme-color"]');

  function syncThemeControl() {
    const isLight = root.dataset.theme === 'light';
    const nextThemeLabel = isLight ? 'тёмную тему' : 'светлую тему';
    themeToggle.setAttribute('aria-label', `Переключить на ${nextThemeLabel}`);
    themeLabel.textContent = isLight ? 'Тёмная' : 'Светлая';
    themeColor.content = isLight ? '#f6f4f0' : '#11121a';
  }

  syncThemeControl();
  themeToggle.hidden = false;

  themeToggle.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    syncThemeControl();

    try {
      localStorage.setItem('portfolio-theme', root.dataset.theme);
    } catch {}
  });

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const entrances = new Map();

  function animateEntrance(element, delay) {
    if (isPageTransitioning || reducedMotion.matches || typeof element.animate !== 'function') return;

    entrances.get(element)?.cancel();
    const entrance = element.animate([
      { opacity: .58, transform: 'translateY(10px)' },
      { opacity: 1, transform: 'translateY(0)' },
    ], { duration: 360, delay, easing: 'cubic-bezier(.2, .75, .25, 1)', fill: 'backwards' });

    entrances.set(element, entrance);
    entrance.finished.catch(() => {}).then(() => {
      if (entrances.get(element) === entrance) entrances.delete(element);
    });
  }

  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) {
      for (const entrance of entrances.values()) entrance.cancel();
    }
  });

  let observer;
  if ('IntersectionObserver' in window) {
    observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting && !entry.target.hidden);
      visible.forEach(({ target }, index) => {
        animateEntrance(target, Math.min(index, 3) * 45);
        observer.unobserve(target);
      });
    }, { threshold: .13 });

    for (const element of document.querySelectorAll('.hero > *, .featured, .project-row, .about, .case-hero > *, .case-section')) {
      observer.observe(element);
    }
  }

  const filters = document.querySelector('.filters');
  if (!filters) return;

  const buttons = [...filters.querySelectorAll('button')];
  const projects = [...document.querySelectorAll('.project')];
  const status = document.querySelector('#filter-status');

  filters.hidden = false;

  filters.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-filter]');
    if (!button || button.getAttribute('aria-pressed') === 'true') return;

    const category = button.dataset.filter;
    for (const filter of buttons) {
      filter.setAttribute('aria-pressed', String(filter === button));
    }

    let visibleCount = 0;
    for (const project of projects) {
      const isVisible = category === 'all' || project.dataset.category === category;
      project.hidden = !isVisible;
      visibleCount += Number(isVisible);
    }

    status.textContent = `${button.textContent}. Показано проектов: ${visibleCount}.`;

    if (!reducedMotion.matches) {
      const visibleProjects = projects.filter((project) => {
        if (project.hidden) return false;
        const { top, bottom } = project.getBoundingClientRect();
        return bottom > 0 && top < innerHeight;
      });
      visibleProjects.forEach((project, index) => {
        observer?.unobserve(project);
        animateEntrance(project, Math.min(index, 3) * 35);
      });
    }
  });
});
