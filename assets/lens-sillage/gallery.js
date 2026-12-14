(() => {
  const list = document.querySelector('.lens-style-list');
  const preview = document.querySelector('.lens-style-view img');
  const format = document.querySelector('.lens-preview-format');
  const title = document.getElementById('lens-preview-name');
  const demo = document.querySelector('.lens-preview-demo');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let selected = list.querySelector('[aria-pressed="true"]');

  function updateTitle() {
    title.textContent = selected.querySelector('.lens-style-name').textContent;
  }

  list.addEventListener('click', event => {
    const choice = event.target.closest('.lens-style-choice');
    if (!choice || choice === selected) return;

    selected.setAttribute('aria-pressed', 'false');
    selected = choice;
    selected.setAttribute('aria-pressed', 'true');
    const image = selected.querySelector('img');
    preview.setAttribute('width', image.getAttribute('width'));
    preview.setAttribute('height', image.getAttribute('height'));
    preview.src = image.src;
    format.hidden = !selected.hasAttribute('data-portrait');
    demo.hidden = !selected.dataset.scene;
    if (!demo.hidden) demo.href = selected.dataset.scene;
    updateTitle();

    if (!reduceMotion.matches) {
      preview.getAnimations().forEach(animation => animation.cancel());
      preview.animate([{ opacity: .25 }, { opacity: 1 }], { duration: 220, easing: 'ease-out' });
    }
  });

  document.addEventListener('languageChanged', updateTitle);
  updateTitle();
})();
