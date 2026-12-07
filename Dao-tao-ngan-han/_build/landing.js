/* AI course landing - motion + interactions (Dao-tao-ngan-han, 2026-11-30) */
(function () {
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var clamp = function (v, a, b) { return Math.min(Math.max(v, a), b); };
  var vi = new Intl.NumberFormat('vi-VN');

  /* count-up: data-count="88" (data-dec="1" → "5,9") */
  function countUp(el) {
    if (el.dataset.counted) return; el.dataset.counted = 1;   // each number counts up once (tab switches + the observer)
    var to = parseFloat(el.dataset.count), dec = +(el.dataset.dec || 0), suf = el.dataset.suf || '';
    var fmt = function (v) { return (dec ? v.toFixed(dec).replace('.', ',') : vi.format(Math.round(v))) + suf; };
    if (reduce) { el.textContent = fmt(to); return; }
    var t0 = null, dur = +(el.dataset.dur || 1600);
    (function step(t) {
      if (!t0) t0 = t;
      var k = clamp((t - t0) / dur, 0, 1), e = 1 - Math.pow(1 - k, 4);
      el.textContent = fmt(to * e);
      if (k < 1) requestAnimationFrame(step);
    })(performance.now());
  }

  /* reveal once */
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target; el.classList.add('in'); io.unobserve(el);
      if (el.dataset.count) countUp(el);
      el.querySelectorAll && el.querySelectorAll('[data-count]').forEach(countUp);
    });
  }, { rootMargin: '0px 0px -12% 0px' });
  document.querySelectorAll('.rv, .lp-bar, .lp-ring, .lp-ba-row, .lp-collage, [data-count]:not(.rv [data-count])').forEach(function (el) { io.observe(el); });

  /* hero: gentle parallax on the banner */
  var heroImg = document.querySelector('.lp-frame img'), frame = document.querySelector('.lp-frame');

  /* statement: words light up as it scrolls through */
  var ask = document.querySelector('.lp-ask'), words = [];
  if (ask) {
    ask.innerHTML = ask.textContent.trim().split(/\s+/).map(function (w) { return '<span class="w">' + w + '</span>'; }).join(' ');
    words = [].slice.call(ask.querySelectorAll('.w'));
  }

  /* curriculum timeline */
  var mods = document.querySelector('.lp-mods'), fill = mods && mods.querySelector('.lp-mods-fill');
  var modEls = mods ? [].slice.call(mods.querySelectorAll('.lp-mod')) : [], counter = document.querySelector('[data-mod-count]');

  /* sticky CTA */
  var sticky = document.querySelector('.lp-sticky'), reg = document.getElementById('dang-ky'), hero = document.querySelector('.lp-hero');

  function onScroll() {
    var vh = innerHeight, y = scrollY;
    if (heroImg && !reduce && y < vh * 1.2) heroImg.style.translate = '0 ' + (y * 0.12).toFixed(1) + 'px';
    if (words.length) {
      var r = ask.getBoundingClientRect(), p = clamp((vh * 0.85 - r.top) / (vh * 0.5), 0, 1);
      var n = reduce ? words.length : Math.round(p * words.length);
      words.forEach(function (w, i) { w.classList.toggle('on', i < n); });
    }
    if (mods) {
      var mr = mods.getBoundingClientRect(), line = vh * 0.55;
      fill.style.height = clamp(line - mr.top - 12, 0, mr.height - 24) + 'px';
      var cur = 0;
      modEls.forEach(function (m, i) { var on = m.getBoundingClientRect().top < line; m.classList.toggle('on', on); if (on) cur = i + 1; });
      if (counter) counter.textContent = String(Math.max(cur, 1)).padStart(2, '0');
    }
    if (sticky && hero && reg) {
      var past = hero.getBoundingClientRect().bottom < 0, rr = reg.getBoundingClientRect(), atReg = rr.top < vh && rr.bottom > 0;
      sticky.classList.toggle('show', past && !atReg);
    }
  }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();

  /* certificate: 3D tilt toward the pointer */
  document.querySelectorAll('.lp-cert').forEach(function (c) {
    var inner = c.querySelector('.lp-cert-in');
    if (reduce || !matchMedia('(hover:hover)').matches) return;
    c.addEventListener('mousemove', function (e) {
      var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      inner.style.transform = 'rotateY(' + (x * 10).toFixed(2) + 'deg) rotateX(' + (-y * 8).toFixed(2) + 'deg) scale(1.02)';
    });
    c.addEventListener('mouseleave', function () { inner.style.transform = ''; });
  });

  /* level tabs */
  document.querySelectorAll('.lp-tabs').forEach(function (list) {
    var tabs = [].slice.call(list.querySelectorAll('.tab'));
    tabs.forEach(function (t) {
      t.addEventListener('click', function () {
        tabs.forEach(function (o) {
          var on = o === t; o.setAttribute('aria-selected', on); o.tabIndex = on ? 0 : -1;
          var p = document.getElementById(o.getAttribute('aria-controls')); p.hidden = !on;
          if (on) p.querySelectorAll('.rv:not(.in)').forEach(function (el) { el.classList.add('in'); });
          if (on) p.querySelectorAll('[data-count]').forEach(countUp);
        });
      });
      t.addEventListener('keydown', function (e) {
        var i = tabs.indexOf(t), n = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : -9;
        if (n === -9) return; var to = tabs[(n + tabs.length) % tabs.length]; to.focus(); to.click();
      });
    });
  });

  /* module accordion */
  document.querySelectorAll('.lp-acc-btn').forEach(function (b) {
    b.addEventListener('click', function () {
      var it = b.closest('.lp-acc-item'), open = !it.classList.contains('open');
      it.classList.toggle('open', open); b.setAttribute('aria-expanded', open);
    });
  });

  /* plan buttons preselect the course in the form */
  document.querySelectorAll('[data-plan]').forEach(function (a) {
    a.addEventListener('click', function () { var r = document.querySelector('input[name="course"][value="' + a.dataset.plan + '"]'); if (r) r.checked = true; });
  });

  /* registration form: front-end check only (TODO Tech: submit to CRM) */
  document.querySelectorAll('.lp-form').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true;
      f.querySelectorAll('[required]').forEach(function (i) {
        var bad = !i.value.trim() || (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value)) || (i.type === 'tel' && !/^[0-9 +().-]{8,}$/.test(i.value));
        i.classList.toggle('err', bad); if (bad && ok) { i.focus(); ok = false; }
      });
      if (ok) f.classList.add('sent');
    });
  });
})();
