const player = document.querySelector('.lens-trailer');
const film = player.querySelector('video');
const sound = player.querySelector('[data-lens-label="sound"]');
const expand = player.querySelector('[data-lens-label="fullscreen"]');

// Browsers may require a user gesture for playback with audio.
function startFilm() {
  film.play().catch(() => {
    film.style.cursor = 'pointer';
  });
}
film.addEventListener('playing', () => {
  film.style.cursor = '';
});
film.addEventListener('click', () => {
  if (film.paused) startFilm();
});
document.querySelector('a[href="#trailer"]').addEventListener('click', startFilm);
startFilm();

sound.addEventListener('click', () => {
  film.muted = !film.muted;
  if (film.paused) startFilm();
});
film.addEventListener('volumechange', () => {
  sound.setAttribute('aria-pressed', String(!film.muted));
});

const seek = player.querySelector('.film-seek');

function updateProgress() {
  if (!Number.isFinite(film.duration) || !film.duration) return;
  const percent = film.currentTime / film.duration * 100;
  seek.value = percent;
  seek.style.setProperty('--played', percent + '%');
}
film.addEventListener('timeupdate', updateProgress);
seek.addEventListener('input', () => {
  if (Number.isFinite(film.duration)) film.currentTime = film.duration * seek.valueAsNumber / 100;
  updateProgress();
});

function updateScreen() {
  expand.setAttribute('aria-pressed', String(document.fullscreenElement === player || player.classList.contains('expanded')));
}
function toggleWindow() {
  player.classList.toggle('expanded');
  updateScreen();
}
expand.addEventListener('click', async () => {
  if (document.fullscreenElement === player) {
    await document.exitFullscreen();
  } else if (player.classList.contains('expanded') || !document.fullscreenEnabled) {
    toggleWindow();
  } else {
    try {
      await player.requestFullscreen();
    } catch {
      toggleWindow();
    }
  }
});
document.addEventListener('fullscreenchange', updateScreen);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && player.classList.contains('expanded')) toggleWindow();
});
