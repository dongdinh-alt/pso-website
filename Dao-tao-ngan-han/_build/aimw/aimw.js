/* AI Mastery for Work - DOM side of the key visual (user, 2026-12-25). The three.js scenes load after the page. */
(function () {
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  addEventListener('load', function () { var s = document.createElement('script'); s.src = '../assets/aimw/scene.js'; document.body.appendChild(s); });

  /* card drawings run only while they are on screen */
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { e.target.classList.toggle('run', e.isIntersecting); }); }, { threshold: .2 });
  document.querySelectorAll('.m-art').forEach(function (a) { io.observe(a); });

  /* skills ↔ chip layers: hover or click a card and its layer slides out (or click the layer); left alone, they take turns */
  var box = document.querySelector('.m-skills'), cards = [].slice.call(document.querySelectorAll('.m-skill')), cur = -1, timer = 0;
  if (!box) return;
  function pick(i) { if (i === cur) return; cur = i; cards.forEach(function (c, j) { c.classList.toggle('on', j === i); }); dispatchEvent(new CustomEvent('aimw:skill', { detail: i })); }
  function play() { clearInterval(timer); if (!reduce) timer = setInterval(function () { pick((cur + 1) % cards.length); }, 3400); }
  pick(0);
  cards.forEach(function (c, i) { c.addEventListener('pointerenter', function () { clearInterval(timer); pick(i); }); c.addEventListener('click', function () { clearInterval(timer); pick(i); }); });
  addEventListener('aimw:pick', function (e) { clearInterval(timer); pick(e.detail); });
  box.addEventListener('pointerleave', play);
  new IntersectionObserver(function (e) { if (e[0].isIntersecting) play(); else clearInterval(timer); }, { threshold: .15 }).observe(box);
})();
