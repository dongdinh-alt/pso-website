/* Marketing Leadership MasterClass landing - motion + interactions (Dao-tao-ngan-han/_build/mlmc.js, 2026-12-02) */
(function () {
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var io = function (cb, opt) { return 'IntersectionObserver' in window ? new IntersectionObserver(cb, opt) : null; };

  /* ---------- Hero: logo + headline rise, video fades in under the aurora (desktop only) ---------- */
  var hero = $('.ml-hero'), vid = $('.ml-hero-video'), htxt = $('.ml-hero-txt');
  requestAnimationFrame(function () { requestAnimationFrame(function () { hero.classList.add('ready'); }); });
  var saveData = navigator.connection && navigator.connection.saveData;
  if (vid && !reduce && !saveData && matchMedia('(min-width: 768px)').matches) {
    vid.src = vid.getAttribute('data-src');
    vid.addEventListener('playing', function () { vid.classList.add('on'); }, { once: true });
    var pv = vid.play(); if (pv && pv.catch) pv.catch(function () {});
  }

  /* ---------- Reveal once ---------- */
  function show(el) {
    el.classList.add('in');
    var i = parseFloat(getComputedStyle(el).getPropertyValue('--i')) || 0;
    setTimeout(function () { el.classList.add('settled'); }, 1100 + i * 90);
  }
  var rio = reduce ? null : io(function (es) { es.forEach(function (e) { if (e.isIntersecting) { show(e.target); rio.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px', threshold: .12 });
  $$('.rv, .ml-slide').forEach(function (el) { if (rio) rio.observe(el); else show(el); });

  /* ---------- Overview: typing word (source: "NHÀ KINH DOANH" typed with a blinking caret, loops) ---------- */
  var typeEl = $('.ml-type-t');
  if (typeEl) {
    var word = typeEl.getAttribute('data-text'), started = false;
    if (reduce) typeEl.textContent = word;
    else {
      var tio = io(function (es) {
        if (!es[0].isIntersecting || started) return;
        started = true;
        (function loop() {
          var n = 0, back = false;
          (function tick() {
            n += back ? -1 : 1;
            typeEl.textContent = word.slice(0, n);
            if (!back && n === word.length) { back = true; return setTimeout(tick, 2600); }
            if (back && n === 0) return setTimeout(loop, 500);
            setTimeout(tick, back ? 45 : 95);
          })();
        })();
      }, { threshold: .4 });
      if (tio) tio.observe(typeEl); else typeEl.textContent = word;
    }
  }

  /* ---------- Scroll: hero parallax, overview grid drift, stack photos snap ---------- */
  var grid = $('.ml-ov-grid'), ov = $('.ml-ov'), stack = $('.ml-stack'), ticking = false;
  function floats() {
    if (!stack || innerWidth < 1280) return;
    var top = stack.getBoundingClientRect().top, vh = innerHeight;
    // shifted only while the stack straddles the middle of the screen: photos swap ends as it arrives,
    // and swap back once it has scrolled past (user, 2026-12-02). 8% hysteresis on both edges.
    var bot = stack.getBoundingClientRect().bottom, on = stack.classList.contains('shifted');
    if (!on && top <= vh * .5 && bot >= vh * .5) stack.classList.add('shifted');
    else if (on && (top > vh * .58 || bot < vh * .42)) stack.classList.remove('shifted');
  }
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var y = scrollY;
      floats();
      if (reduce) return;
      if (y < hero.offsetHeight) {
        htxt.style.translate = '0 ' + (y * -.12).toFixed(1) + 'px';
        htxt.style.opacity = Math.max(0, 1 - y / (hero.offsetHeight * .7)).toFixed(3);
      }
      if (grid) {
        var r = ov.getBoundingClientRect();
        if (r.bottom > 0 && r.top < innerHeight) grid.style.setProperty('--gy', ((innerHeight - r.top) * .25).toFixed(1) + 'px');
      }
    });
  }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', function () { placeInd(); onScroll(); });
  onScroll();

  /* ---------- Count-up ---------- */
  function count(el) {
    var n = +el.getAttribute('data-count'), t0 = null, dur = 2000;
    var fx = el.tagName === 'SPAN' && el.parentNode.tagName === 'B' ? [el.parentNode] : [el], sib = el.nextElementSibling;   // blur the sign with the number (user, 2026-12-08)
    if (fx[0] === el && sib && /^[+%]$/.test(sib.textContent.trim())) fx.push(sib);
    function blur(v) { fx.forEach(function (x) { x.style.filter = v; }); }
    if (reduce) return;
    blur('blur(6px)');
    (function step(t) {
      if (!t0) t0 = t;
      var k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(n * e);
      blur('blur(' + (6 * (1 - Math.min(1, k * 1.12))).toFixed(2) + 'px)');
      if (k < 1) requestAnimationFrame(step); else blur('');
    })(performance.now());
  }
  var cio = io(function (es) { es.forEach(function (e) { if (e.isIntersecting) { count(e.target); cio.unobserve(e.target); } }); }, { rootMargin: '0px 0px -20% 0px' });
  if (cio) $$('[data-count]').forEach(function (el) { cio.observe(el); });

  /* ---------- Curriculum: staged tabs with one sliding highlight ---------- */
  var tabs = $$('.ml-tab'), ind = $('.ml-tabs-ind'), wrapT = $('.ml-tabs');
  function placeInd() {
    var t = tabs.filter(function (b) { return b.getAttribute('aria-selected') === 'true'; })[0];
    if (!t || !ind) return;
    var r = t.getBoundingClientRect(), w = wrapT.getBoundingClientRect();
    ind.style.transform = 'translateY(' + (r.top - w.top) + 'px)';
    ind.style.height = r.height + 'px';
  }
  function select(t, focus) {
    tabs.forEach(function (b) {
      var on = b === t, p = document.getElementById(b.getAttribute('aria-controls'));
      b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1;
      p.hidden = !on; p.classList.toggle('on', on);
    });
    if (focus) t.focus();
    placeInd();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () {
      select(t);
      if (matchMedia('(max-width: 1279px)').matches) {
        var card = $('.ml-cur-card'), r = card.getBoundingClientRect(), hr = $('.hd-row'), hb = hr ? Math.max(0, hr.getBoundingClientRect().bottom) : 0;
        if (r.top > innerHeight * .6) scrollTo({ top: r.top + scrollY - hb - 16, behavior: reduce ? 'auto' : 'smooth' });
      }
    });
    t.addEventListener('keydown', function (e) {
      var k = e.key, j = k === 'ArrowDown' || k === 'ArrowRight' ? i + 1 : k === 'ArrowUp' || k === 'ArrowLeft' ? i - 1 : k === 'Home' ? 0 : k === 'End' ? tabs.length - 1 : null;
      if (j === null) return;
      e.preventDefault(); select(tabs[(j + tabs.length) % tabs.length], true);
    });
  });
  placeInd();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(placeInd);

  /* ---------- CMO quote popup ---------- */
  var stories = JSON.parse($('#ml-stories').textContent), modal = $('#ml-modal'), lastFocus = null, hideT;
  document.body.appendChild(modal);   // out of <main> (z-index 0 stacking context) so the popup sits above the PSO header
  function openStory(i) {
    var s = stories[i];
    $('.ml-modal-img img', modal).src = s.img; $('.ml-modal-img img', modal).alt = s.n;
    $('#ml-modal-n').textContent = s.n; $('.ml-modal-m', modal).textContent = s.m;
    var body = $('.ml-modal-body', modal); body.innerHTML = '';
    s.p.forEach(function (x) { var p = document.createElement('p'); p.textContent = x.t; if (x.b) p.className = 'q'; body.appendChild(p); });
    $('.ml-modal-txt', modal).scrollTop = 0;
    lastFocus = document.activeElement;
    clearTimeout(hideT);   // a popup reopened within the close fade must not be hidden by it
    modal.hidden = false; document.body.classList.add('ml-lock');
    requestAnimationFrame(function () { requestAnimationFrame(function () { modal.classList.add('open'); }); });
    $('.ml-modal-x', modal).focus({ preventScroll: true });
  }
  function closeStory() {
    if (modal.hidden) return;
    modal.classList.remove('open'); document.body.classList.remove('ml-lock');
    hideT = setTimeout(function () { modal.hidden = true; }, reduce ? 0 : 450);
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }
  $$('.ml-tcard').forEach(function (c) { c.addEventListener('click', function () { openStory(+c.getAttribute('data-i')); }); });
  $$('[data-close]', modal).forEach(function (b) { b.addEventListener('click', closeStory); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeStory();
    if (e.key === 'Tab' && !modal.hidden) {
      var f = $$('button, [href], [tabindex]:not([tabindex="-1"])', modal), a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    }
  });

  /* ---------- Certificate tilt ---------- */
  var cw = $('.ml-cert-img'), tilt = $('.ml-tilt');
  if (cw && fine && !reduce) {
    cw.addEventListener('pointermove', function (e) {
      var r = cw.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      tilt.classList.add('live');
      tilt.style.setProperty('--ry', ((x - .5) * 10).toFixed(2) + 'deg');
      tilt.style.setProperty('--rx', ((.5 - y) * 8).toFixed(2) + 'deg');
      tilt.style.setProperty('--gx', (x * 100).toFixed(1) + '%');
      tilt.style.setProperty('--gy', (y * 100).toFixed(1) + '%');
    });
    cw.addEventListener('pointerleave', function () { tilt.classList.remove('live'); tilt.style.setProperty('--rx', '0deg'); tilt.style.setProperty('--ry', '0deg'); });
  }

  /* ---------- Form: front-end check only (TODO Tech: send to CRM) ---------- */
  var form = $('.ml-form');
  var MSG = { 'full-name': 'Vui lòng nhập họ và tên', phone: 'Vui lòng nhập số điện thoại hợp lệ', email: 'Vui lòng nhập email hợp lệ', organization: 'Vui lòng nhập nơi công tác', 'experience-years': 'Vui lòng chọn số năm kinh nghiệm', 'job-title': 'Vui lòng nhập chức vụ' };
  function valid(el) {
    var v = el.value.trim();
    if (el.name === 'email') return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
    if (el.name === 'phone') return /^\+?[0-9\s.-]{9,14}$/.test(v) && v.replace(/\D/g, '').length >= 9;
    return el.required ? !!v : true;
  }
  function mark(el, show) {
    var ok = valid(el), field = el.closest('.ml-field'), msg = field && field.querySelector('.ml-err');
    el.classList.toggle('ok', ok && !!el.value.trim() && el.tagName !== 'SELECT');
    if (!show) { if (ok) { el.classList.remove('err'); if (msg) msg.remove(); } return ok; }
    el.classList.remove('err'); void el.offsetWidth; el.classList.toggle('err', !ok);
    el.setAttribute('aria-invalid', !ok);
    if (!ok && !msg && MSG[el.name]) { msg = document.createElement('p'); msg.className = 'ml-err'; msg.id = el.id + '-err'; msg.textContent = MSG[el.name]; field.appendChild(msg); el.setAttribute('aria-describedby', msg.id); }
    if (ok && msg) msg.remove();
    return ok;
  }
  $$('.ml-input', form).forEach(function (el) {
    el.addEventListener('blur', function () { if (el.value.trim()) mark(el, true); });
    el.addEventListener('input', function () { mark(el, el.classList.contains('err')); });
    el.addEventListener('change', function () { mark(el, el.classList.contains('err')); });
  });
  var consent = $('.ml-check input', form);
  consent.addEventListener('change', function () { consent.closest('.ml-check').classList.remove('err'); });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var first = null;
    $$('.ml-input', form).forEach(function (el) { if (!mark(el, true) && !first) first = el; });
    var chk = consent.closest('.ml-check');
    chk.classList.remove('err'); void chk.offsetWidth;
    if (!consent.checked) { chk.classList.add('err'); if (!first) first = consent; }
    if (first) { first.focus(); return; }
    $('.ml-submit', form).classList.add('busy');
    setTimeout(function () { form.classList.add('sent'); }, reduce ? 0 : 900);
  });
})();
