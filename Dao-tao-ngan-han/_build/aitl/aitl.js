/* AI Transformation - DOM side of the key visual (user, 2026-12-25). The three.js scenes load after the page. */
(function () {
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, fine = matchMedia('(hover:hover)').matches;
  addEventListener('load', function () { var s = document.createElement('script'); s.src = '../assets/aitl/scene.js'; document.body.appendChild(s); });

  /* glass cards: a light follows the pointer */
  if (fine) document.querySelectorAll('.lp-card,.lp-hl,.lp-mod,.lp-stat,.k-skill,.lp-schol').forEach(function (c) {
    c.addEventListener('pointermove', function (e) { var r = c.getBoundingClientRect(); c.style.setProperty('--gx', (e.clientX - r.left) + 'px'); c.style.setProperty('--gy', (e.clientY - r.top) + 'px'); });
  });

  /* skills ↔ brain: hovering a card lights its region; left alone, they take turns */
  var skills = [].slice.call(document.querySelectorAll('.k-skill')), box = document.querySelector('.k-skills'), cur = -1, timer = 0;
  function pick(i) { if (i === cur) return; cur = i; skills.forEach(function (s, j) { s.classList.toggle('on', j === i); }); dispatchEvent(new CustomEvent('aitl:skill', { detail: i })); }
  function play() { clearInterval(timer); if (!reduce) timer = setInterval(function () { pick((cur + 1) % skills.length); }, 3200); }
  if (box) {
    pick(0);
    skills.forEach(function (s, i) { s.addEventListener('pointerenter', function () { clearInterval(timer); pick(i); }); s.addEventListener('click', function () { clearInterval(timer); pick(i); }); });
    box.addEventListener('pointerleave', play);
    new IntersectionObserver(function (e) { if (e[0].isIntersecting) play(); else clearInterval(timer); }, { threshold: .15 }).observe(box);
  }

  /* community slider: native scroll + drag, slides turn like the KV panels */
  document.querySelectorAll('.k-slider').forEach(function (sl) {
    var tr = sl.querySelector('.k-track'), it = [].slice.call(tr.children), bar = sl.querySelector('.k-prog i'), prev = sl.querySelector('.k-prev'), next = sl.querySelector('.k-next'), x0 = null, s0 = 0, v = 0, lx = 0;
    function paint() {
      var w = tr.clientWidth, mid = tr.scrollLeft + w / 2, max = tr.scrollWidth - w;
      if (!reduce) it.forEach(function (s) { var d = Math.max(-1, Math.min(1, (s.offsetLeft + s.offsetWidth / 2 - mid) / (w * .62))); s.style.setProperty('--d', d.toFixed(3)); s.style.setProperty('--a', Math.abs(d).toFixed(3)); });
      bar.style.transform = 'translateX(' + (max > 0 ? tr.scrollLeft / max * 300 : 0).toFixed(1) + '%)';
      prev.disabled = tr.scrollLeft < 4; next.disabled = tr.scrollLeft > max - 4;
    }
    function go(dir) {
      v = 0; tr.classList.remove('grab');
      var pad = parseFloat(getComputedStyle(tr).paddingLeft), x = tr.scrollLeft, t = null;
      if (dir > 0) it.some(function (s) { if (s.offsetLeft - pad > x + 8) { t = s.offsetLeft - pad; return true; } });
      else it.forEach(function (s) { if (s.offsetLeft - pad < x - 8) t = s.offsetLeft - pad; });
      tr.scrollTo({ left: t === null ? (dir > 0 ? tr.scrollWidth : 0) : t, behavior: reduce ? 'auto' : 'smooth' });
    }
    prev.addEventListener('click', function () { go(-1); }); next.addEventListener('click', function () { go(1); });
    tr.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); go(e.key === 'ArrowRight' ? 1 : -1); } });
    tr.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse' || e.button) return; x0 = lx = e.clientX; s0 = tr.scrollLeft; v = 0; });
    addEventListener('pointermove', function (e) { if (x0 === null) return; tr.classList.add('grab'); v = e.clientX - lx; lx = e.clientX; tr.scrollLeft = s0 - (e.clientX - x0); });
    addEventListener('pointerup', function () {
      if (x0 === null) return; x0 = null; v = Math.max(-36, Math.min(36, v));  /* a flick carries about one photo */
      (function glide() { v *= .94; if (Math.abs(v) > .5 && x0 === null && !reduce) { tr.scrollLeft -= v; requestAnimationFrame(glide); } else if (x0 === null) tr.classList.remove('grab'); })();
    });
    tr.addEventListener('scroll', paint, { passive: true }); addEventListener('resize', paint); paint();
  });
})();
