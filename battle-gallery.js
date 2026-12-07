const dialog = document.querySelector('#battle-viewer');
const figures = Array.from(document.querySelectorAll('figure.battle-shot'));

if (dialog && typeof dialog.showModal === 'function' && figures.length) {
  const fullImage = dialog.querySelector('img');
  const title = dialog.querySelector('#scene-title');
  const caption = dialog.querySelector('#scene-caption');
  let current = 0;

  function showScene(index) {
    current = (index + figures.length) % figures.length;
    const figure = figures[current];
    fullImage.src = figure.querySelector('.screen').href;
    fullImage.alt = figure.querySelector('img').alt;
    title.textContent = figure.querySelector('figcaption strong').textContent;
    caption.textContent = figure.querySelector('figcaption span').textContent;
  }

  figures.forEach((figure, index) => {
    figure.querySelector('.screen').addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      showScene(index);
      dialog.showModal();
    });
  });
  dialog.querySelector('[data-previous]').addEventListener('click', () => showScene(current - 1));
  dialog.querySelector('[data-next]').addEventListener('click', () => showScene(current + 1));
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      showScene(current + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
}
