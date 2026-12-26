// Muse Beauty draft: mobile menu only. Motion lives in motion-kit/.
(function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('nav');
  if (!toggle || !nav) return;
  function setOpen(open) {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  toggle.addEventListener('click', function () { setOpen(!nav.classList.contains('is-open')); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
})();

// Quick-book bar (phones): floats in once no main Book button (top of the page, Visit section) is on
// screen, so there are never two to choose from. Without JS the bar simply shows.
(function () {
  var bar = document.querySelector('.book-bar');
  var ctas = document.querySelectorAll('.hero .cta-row, #visit .cta-row');
  if (!bar || !ctas.length || !('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('bookbar-js');
  // the sticky header covers the top of the screen, so a CTA row hidden under it counts as gone
  var header = document.querySelector('.site-header');
  var top = header ? header.offsetHeight : 0;
  var seen = new Set();
  var watcher = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) seen.add(e.target); else seen.delete(e.target); });
    bar.classList.toggle('is-shown', seen.size === 0);
  }, { rootMargin: '-' + top + 'px 0px 0px 0px' });
  ctas.forEach(function (c) { watcher.observe(c); });
})();

// Phone menu: a tap outside the open menu (on the dimmed page) only closes it.
// Capture phase, so the tap never reaches the link underneath (e.g. a Book button).
(function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('nav');
  if (!toggle || !nav) return;
  document.addEventListener('click', function (e) {
    if (nav.classList.contains('is-open') && !nav.contains(e.target) && !toggle.contains(e.target)) {
      e.preventDefault();
      e.stopPropagation();
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  }, true);
})();

// iOS Safari only shows :active press states when the page listens for touches.
document.addEventListener('touchstart', function () {}, { passive: true });

/* Studio film: plays silently while it is on screen. Without this script the browser's own controls show. */
(function () {
  var box = document.querySelector('[data-film]');
  if (!box) return;
  var video = box.querySelector('video'), play = box.querySelector('[data-film-play]'), sound = box.querySelector('[data-film-sound]');
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches || (navigator.connection && navigator.connection.saveData);
  var stopped = !!calm; // true once the visitor has paused it, or if it should not start by itself
  video.removeAttribute('controls');
  video.muted = true;
  box.querySelector('.film-btns').hidden = false;
  function draw() {
    box.classList.toggle('playing', !video.paused);
    box.classList.toggle('sound', !video.muted);
    play.setAttribute('aria-label', video.paused ? 'Play the film' : 'Pause the film');
    sound.setAttribute('aria-label', video.muted ? 'Turn the sound on' : 'Turn the sound off');
  }
  function start() { var p = video.play(); if (p) p.catch(draw); }
  function toggle() { stopped = !video.paused; if (stopped) video.pause(); else start(); }
  play.addEventListener('click', toggle);
  video.addEventListener('click', toggle);
  sound.addEventListener('click', function () { video.muted = !video.muted; if (!video.muted && video.paused) { stopped = false; start(); } draw(); });
  ['play', 'pause', 'volumechange'].forEach(function (e) { video.addEventListener(e, draw); });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      var on = entries[entries.length - 1].isIntersecting;
      if (!on) video.pause(); else if (!stopped) start();
    }, { threshold: 0.35 }).observe(video);
  }
  draw();
})();
