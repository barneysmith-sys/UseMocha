/* Mocha · Preview section. Live search bar: the waveform runs, the bar types each step of the
   interview, and the matching part of the review lights up. No dependencies.
   Without JavaScript, with reduced motion, or off screen, the section shows its static state. */
(function () {
  var STEPS = [
    { text: 'Tell me about a time you influenced\u2026', hold: 3400 },
    { text: 'we ended up aligning the team', hold: 4400 },
    { text: 'Who disagreed?', hold: 3400 },
    { text: '6.9 overall · Ownership 5.4', hold: 3800 }
  ];
  var STATIC_STEP = 1;

  function init(root) {
    var live = root.querySelector('.mpv-live');
    var groups = Array.prototype.slice.call(root.querySelectorAll('.mpv-g'));
    if (!live || !groups.length) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    var step = -1, holdTimer = null, typeTimer = null, running = false;

    function type(text) {
      clearInterval(typeTimer);
      var n = 0, speed = Math.max(18, Math.round(900 / text.length));
      live.textContent = '';
      live.classList.add('mpv-typing');
      typeTimer = setInterval(function () {
        n += 1;
        live.textContent = text.slice(0, n);
        if (n >= text.length) { clearInterval(typeTimer); live.classList.remove('mpv-typing'); }
      }, speed);
    }
    function show(k) {
      step = k;
      groups.forEach(function (g) { g.classList.toggle('is-active', Number(g.getAttribute('data-step')) === k); });
      type(STEPS[k].text);
      clearTimeout(holdTimer);
      holdTimer = setTimeout(function () { show((step + 1) % STEPS.length); }, STEPS[k].hold);
    }
    function start() {
      if (running) return;
      running = true;
      root.classList.add('mpv-on');
      show(step < 0 ? 0 : step);
    }
    function stop() {
      if (!running) return;
      running = false;
      clearTimeout(holdTimer); clearInterval(typeTimer);
      root.classList.remove('mpv-on');
      groups.forEach(function (g) { g.classList.remove('is-active'); });
      live.classList.remove('mpv-typing');
      live.textContent = STEPS[STATIC_STEP].text;
    }

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) start(); else stop(); });
      }, { threshold: 0.25 }).observe(root);
    } else {
      start();
    }
  }

  function boot() { Array.prototype.forEach.call(document.querySelectorAll('.mpv'), init); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
