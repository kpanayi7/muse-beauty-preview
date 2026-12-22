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
