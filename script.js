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

const preview = document.querySelector('.preview-dialog');
const previewTitle = preview.querySelector('h2');
const previewImage = preview.querySelector('img');

if (typeof preview.showModal === 'function') {
  for (const link of document.querySelectorAll('[data-preview]')) {
    link.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      previewTitle.textContent = link.dataset.preview;
      previewImage.alt = link.querySelector('img').alt;
      previewImage.src = link.href;
      preview.showModal();
    });
  }
}
