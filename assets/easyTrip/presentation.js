const tripScenes = [...document.querySelectorAll('.trip-scene')];
const reduceTripMotion = matchMedia('(prefers-reduced-motion: reduce)');
let tripFrame = 0;

function renderTripScroll() {
    tripFrame = 0;
    for (const scene of tripScenes) {
        const bounds = scene.getBoundingClientRect();
        const progress = (innerHeight - bounds.top) / (innerHeight + bounds.height);
        const position = Math.min(1, Math.max(0, progress));
        scene.style.setProperty('--rise', reduceTripMotion.matches ? '0px' : `${(1 - position * 2) * 22}px`);
    }
}

function queueTripScroll() {
    if (!tripFrame) tripFrame = requestAnimationFrame(renderTripScroll);
}

addEventListener('scroll', queueTripScroll, { passive: true });
addEventListener('resize', queueTripScroll);
reduceTripMotion.addEventListener('change', queueTripScroll);
renderTripScroll();
