const root = document.documentElement;

try {
  if (localStorage.getItem('portfolio-theme') === 'light') {
    root.dataset.theme = 'light';
  }
} catch {}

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
  });
});
