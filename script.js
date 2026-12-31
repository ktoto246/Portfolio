const filters = document.querySelector('.filters');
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
