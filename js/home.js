(() => {
// The big line of words moves with the scroll, never by itself
const run = document.getElementById('run'), calm = matchMedia('(prefers-reduced-motion: reduce)');
const move = () => { if (!calm.matches) run.style.transform = `translateX(${(run.parentElement.getBoundingClientRect().top - innerHeight) * .55}px)`; };
addEventListener('scroll', () => requestAnimationFrame(move), { passive: true }); move();
})();
