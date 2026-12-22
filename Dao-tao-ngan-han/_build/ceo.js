/* CEO MasterClass landing - motion + interactions (Dao-tao-ngan-han/_build/ceo.js, 2026-12-02) */
(function () {
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- Hero: zoom-out + headline rise, video fades in over the poster (desktop only) ---------- */
  var hero = $('.mc-hero'), media = $('.mc-hero-media'), htxt = $('.mc-hero-txt'), vid = $('.mc-hero-video');
  requestAnimationFrame(function () { requestAnimationFrame(function () { hero.classList.add('ready'); }); });
  var saveData = navigator.connection && navigator.connection.saveData;
  if (vid && !reduce && !saveData && matchMedia('(min-width: 768px)').matches) {
    vid.src = vid.getAttribute('data-src');
    vid.addEventListener('playing', function () { vid.classList.add('on'); }, { once: true });
    var p = vid.play(); if (p && p.catch) p.catch(function () {});
  }

  var ticking = false;
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var y = scrollY;
      floats();
      if (!reduce && y < hero.offsetHeight) {   // hero parallax: media drifts slower, headline lifts + fades
        var sh = Math.round(y * .35);
        media.style.translate = '0 ' + sh + 'px';
        // cut the part pushed below the hero (+2px): otherwise its clipped edge leaks a bright row at the seam (user, 2026-12-22)
        media.style.clipPath = 'inset(0 0 ' + (sh + 2) + 'px 0)';
        htxt.style.translate = '0 ' + Math.round(y * -.12) + 'px';
        htxt.style.opacity = Math.max(0, 1 - y / (hero.offsetHeight * .7)).toFixed(3);
      }
    });
  }
  /* training stack: the two photos never rest on the text. They snap between two ends with one quick move
     (user, 2026-12-02): at rest photo 1 sits above card 12 and photo 2 under card 06; once the stack scrolls past
     the middle of the screen (stack top at 50% of the viewport), photo 1 jumps below card 12 (in front) and photo 2 above card 06 (behind the glass).
     Hysteresis (50% / 58%) so it does not flicker at the threshold. Desktop >=1200 only. */
  var stack = $('.mc-stack');
  function floats() {
    if (!stack || innerWidth < 1280) return;
    var top = stack.getBoundingClientRect().top, vh = innerHeight;   // shift as the section reaches mid-screen (user, 2026-12-02)
    // shifted only while the stack straddles the middle of the screen: photos swap ends as it arrives,
    // and swap back once it has scrolled past (user, 2026-12-02). 8% hysteresis on both edges.
    var bot = stack.getBoundingClientRect().bottom, on = stack.classList.contains('shifted');
    if (!on && top <= vh * .5 && bot >= vh * .5) stack.classList.add('shifted');
    else if (on && (top > vh * .58 || bot < vh * .42)) stack.classList.remove('shifted');
  }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', function () { placeInd(); onScroll(); });
  onScroll();

  /* ---------- Reveal once (rise + fade, staggered by --i) ---------- */
  var rvs = $$('.rv');
  function show(el) {
    el.classList.add('in');
    var i = parseFloat(getComputedStyle(el).getPropertyValue('--i')) || 0;
    setTimeout(function () { el.classList.add('settled'); }, 1100 + i * 90);
  }
  if (reduce || !('IntersectionObserver' in window)) rvs.forEach(show);
  else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { show(e.target); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: .12 });
    rvs.forEach(function (el) { io.observe(el); });
  }
  var core = $('.mc-core');
  if (core) {
    if (reduce || !('IntersectionObserver' in window)) core.classList.add('in');
    else new IntersectionObserver(function (es, o) { if (es[0].isIntersecting) { core.classList.add('in'); o.disconnect(); } }, { threshold: .25 }).observe(core);
  }

  /* ---------- Lottie (user's files): benefit icons loop while on screen; the wave ripples from the "5" ---------- */
  function initLottie() {
    if (!window.lottie) return;
    $$('[data-lottie]').forEach(function (box) {
      var a = lottie.loadAnimation({ container: box, renderer: 'svg', loop: true, autoplay: false, path: box.getAttribute('data-lottie'),
        rendererSettings: { preserveAspectRatio: 'xMidYMid meet', progressiveLoad: true } });
      if (box.classList.contains('mc-wave')) a.addEventListener('DOMLoaded', function () {   // the rings grow past the 1268px canvas: drop the comp clip
        Array.prototype.forEach.call(box.querySelectorAll('svg > g[clip-path]'), function (g) { g.removeAttribute('clip-path'); });
      });
      if (reduce) { a.addEventListener('DOMLoaded', function () { a.goToAndStop(a.totalFrames - 1, true); }); return; }
      if (!('IntersectionObserver' in window)) { a.play(); return; }
      new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) a.play(); else a.pause(); }); }, { threshold: .1 }).observe(box);
    });
  }
  if (window.lottie) initLottie(); else addEventListener('DOMContentLoaded', initLottie);

  /* ---------- Count-up (0 -> n, blur 6px -> 0, DS --d-count 2s out-strong) ---------- */
  var counters = $$('[data-count]');
  function count(el) {
    var n = +el.getAttribute('data-count'), pad = +(el.getAttribute('data-pad') || 0), t0 = null, dur = 2000;
    var fx = el.tagName === 'SPAN' && el.parentNode.tagName === 'B' ? [el.parentNode] : [el], sib = el.nextElementSibling;   // blur the sign with the number (user, 2026-12-08)
    if (fx[0] === el && sib && /^[+%]$/.test(sib.textContent.trim())) fx.push(sib);
    function blur(v) { fx.forEach(function (x) { x.style.filter = v; }); }
    if (reduce) return;
    blur('blur(6px)');
    function step(t) {
      if (!t0) t0 = t;
      var k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3), v = String(Math.round(n * e));
      while (v.length < pad) v = '0' + v;
      el.textContent = v;
      blur('blur(' + (6 * (1 - Math.min(1, k * 1.12))).toFixed(2) + 'px)');
      if (k < 1) requestAnimationFrame(step); else blur('');
    }
    requestAnimationFrame(step);
  }
  if ('IntersectionObserver' in window) {
    var cio = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { count(e.target); cio.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -20% 0px' });
    counters.forEach(function (el) { cio.observe(el); });
  }

  /* ---------- Glass spotlight follows the pointer ---------- */
  if (fine && !reduce) {
    document.addEventListener('pointermove', function (e) {
      var g = e.target.closest && e.target.closest('.glass');
      if (!g) return;
      var r = g.getBoundingClientRect();
      g.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      g.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }, { passive: true });
  }

  /* ---------- Intro video: thumbnail -> YouTube on click ---------- */
  var vbox = $('.mc-video');
  if (vbox) $('.mc-play', vbox).addEventListener('click', function () {
    var f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + vbox.getAttribute('data-yt') + '?autoplay=1&rel=0';
    f.title = 'Video giới thiệu CEO MasterClass';
    f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    f.allowFullscreen = true;
    vbox.appendChild(f); vbox.classList.add('playing');
  });

  /* ---------- Knot icons: still last frame at rest; the animated WebP plays from the start on hover
     (touch screens: while the card sits in view). The animation file is fetched once the card is near. ---------- */
  $$('.mc-knot').forEach(function (card) {
    var img = card.querySelector('img[data-anim]'); if (!img) return;
    var still = img.getAttribute('src'), anim = img.getAttribute('data-anim');
    var on = false, pre = function () { if (!img._pre) { img._pre = new Image(); img._pre.src = anim; } return img._pre; };
    var swap = function () { if (on) img.src = anim + '#' + Date.now(); };   // new URL each time = restart from frame 1
    var play = function () {   // swap only once the file is in: no blank flash on the first hover
      if (reduce) return; on = true; var p = pre();
      if (p.complete && p.naturalWidth) swap(); else p.addEventListener('load', swap, { once: true });
    };
    var stop = function () { on = false; img.src = still; };
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) pre();
        if (matchMedia('(hover: none)').matches) { if (e.intersectionRatio >= .6) play(); else stop(); }
      });
    }, { rootMargin: '200px 0px', threshold: [0, .6] });
    io.observe(card);
    card.addEventListener('mouseenter', play);
    card.addEventListener('mouseleave', stop);
  });

  /* ---------- Curriculum: vertical tabs with a sliding highlight ---------- */
  var tabs = $$('.mc-tab'), ind = $('.mc-tabs-ind');
  function placeInd() {
    var t = tabs.filter(function (b) { return b.getAttribute('aria-selected') === 'true'; })[0];
    if (!t || !ind) return;
    ind.style.transform = 'translateY(' + t.offsetTop + 'px)';
    ind.style.height = t.offsetHeight + 'px';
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
      if (matchMedia('(max-width: 1023px)').matches) {   // stacked layout: bring the opened panel into view
        var card = $('.mc-cur-card'), r = card.getBoundingClientRect();
        var hr = $('.hd-row'), hb = hr ? Math.max(0, hr.getBoundingClientRect().bottom) : 0;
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
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { placeInd(); });

  /* ---------- Curriculum on phones: panels move into the accordion (and back to the tab card from 768px) ---------- */
  var accItems = $$('.mc-acc-item'), curCard = $('.mc-cur-card'), mqPhone = matchMedia('(max-width: 767px)');
  function placePanels() {
    var phone = mqPhone.matches;
    accItems.forEach(function (it) {
      var pnl = document.getElementById(it.getAttribute('data-panel'));
      if (phone) { it.querySelector('.mc-acc-body > div').appendChild(pnl); pnl.hidden = false; }
      else curCard.appendChild(pnl);   // items are in module order, so the card keeps 1..6
    });
    if (!phone) { var t = tabs.filter(function (b) { return b.getAttribute('aria-selected') === 'true'; })[0] || tabs[0]; select(t); }
  }
  accItems.forEach(function (it) {
    var b = it.querySelector('.mc-acc-btn');
    b.addEventListener('click', function () {
      var open = !it.classList.contains('open');
      accItems.forEach(function (o) {   // one open at a time (user, 2026-12-22)
        var on = o === it && open; o.classList.toggle('open', on); o.querySelector('.mc-acc-btn').setAttribute('aria-expanded', on);
      });
      if (open) select(tabs[accItems.indexOf(it)]);   // the tab card shows the same module if the screen widens
      if (mqPhone.matches) placePanels();             // select() hid the other panels; keep them visible in the accordion
    });
  });
  if (curCard && accItems.length) { placePanels(); mqPhone.addEventListener('change', placePanels); }

  /* ---------- Testimonial slider: snap track, arrows (wrap), dots, mouse drag ---------- */
  var track = $('.mc-track'), cards = $$('.mc-tcard'), dots = $$('.mc-dotsnav button');
  function step() { return cards.length > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : track.clientWidth; }
  function idx() { return Math.round(track.scrollLeft / step()); }
  function maxIdx() { return Math.max(0, Math.round((track.scrollWidth - track.clientWidth) / step())); }
  function go(i) { track.scrollTo({ left: Math.max(0, Math.min(i, maxIdx())) * step(), behavior: reduce ? 'auto' : 'smooth' }); }
  function syncDots() {
    var i = Math.min(idx(), maxIdx()), atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
    dots.forEach(function (d, j) {   // at the end of the track the last dot lights (all cards seen)
      d.classList.toggle('on', atEnd ? j === cards.length - 1 : j === i);
      d.setAttribute('aria-current', d.classList.contains('on') ? 'true' : 'false');
    });
  }
  $('.mc-arrow.prev').addEventListener('click', function () { go(idx() <= 0 ? maxIdx() : idx() - 1); });
  $('.mc-arrow.next').addEventListener('click', function () { go(idx() >= maxIdx() ? 0 : idx() + 1); });
  dots.forEach(function (d, j) { d.addEventListener('click', function () { go(j); }); });
  track.addEventListener('scroll', function () { requestAnimationFrame(syncDots); }, { passive: true });
  track.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(idx() + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(idx() - 1); }
  });
  syncDots();
  var drag = null, moved = false;
  track.addEventListener('pointerdown', function (e) {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    drag = { x: e.clientX, s: track.scrollLeft }; moved = false;
  });
  addEventListener('pointermove', function (e) {
    if (!drag) return;
    var dx = e.clientX - drag.x;
    if (!moved && Math.abs(dx) > 6) { moved = true; track.classList.add('drag'); }
    if (moved) track.scrollLeft = drag.s - dx;
  });
  addEventListener('pointerup', function () {
    if (!drag) return;
    var was = moved; drag = null;
    if (was) { track.classList.remove('drag'); go(idx()); setTimeout(function () { moved = false; }, 50); }
  });

  /* ---------- Story popup ---------- */
  var stories = JSON.parse($('#mc-stories').textContent), modal = $('#mc-modal'), lastFocus = null, hideT;
  document.body.appendChild(modal);   // out of <main> (z-index 0 stacking context) so the popup sits above the PSO header
  function openStory(i) {
    var s = stories[i];
    $('.mc-modal-img img', modal).src = s.img;
    $('.mc-modal-img img', modal).alt = s.n;
    $('#mc-modal-n').textContent = s.n;
    $('.mc-modal-m', modal).textContent = s.m;
    var body = $('.mc-modal-body', modal); body.innerHTML = '';
    s.p.forEach(function (t) { var p = document.createElement('p'); p.textContent = t; body.appendChild(p); });
    $('.mc-modal-txt', modal).scrollTop = 0;
    lastFocus = document.activeElement;
    clearTimeout(hideT);   // a popup reopened within the close fade must not be hidden by it
    modal.hidden = false; document.body.classList.add('mc-lock');
    requestAnimationFrame(function () { requestAnimationFrame(function () { modal.classList.add('open'); }); });
    $('.mc-modal-x', modal).focus({ preventScroll: true });
  }
  function closeStory() {
    if (modal.hidden) return;
    modal.classList.remove('open'); document.body.classList.remove('mc-lock');
    hideT = setTimeout(function () { modal.hidden = true; }, reduce ? 0 : 450);
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }
  cards.forEach(function (c) { c.addEventListener('click', function (e) { if (moved) { e.preventDefault(); return; } openStory(+c.getAttribute('data-i')); }); });
  $$('[data-close]', modal).forEach(function (b) { b.addEventListener('click', closeStory); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeStory();
    if (e.key === 'Tab' && !modal.hidden) {   // keep focus inside the popup
      var f = $$('button, [href], [tabindex]:not([tabindex="-1"])', modal), a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    }
  });

  /* ---------- Certificate: 3D tilt + glare toward the pointer ---------- */
  var cw = $('.mc-cert-img'), tilt = $('.mc-tilt');
  if (cw && fine && !reduce) {
    cw.addEventListener('pointermove', function (e) {
      var r = cw.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      tilt.classList.add('live');
      tilt.style.setProperty('--ry', ((x - .5) * 10).toFixed(2) + 'deg');
      tilt.style.setProperty('--rx', ((.5 - y) * 8).toFixed(2) + 'deg');
      tilt.style.setProperty('--gx', (x * 100).toFixed(1) + '%');
      tilt.style.setProperty('--gy', (y * 100).toFixed(1) + '%');
    });
    cw.addEventListener('pointerleave', function () {
      tilt.classList.remove('live');
      tilt.style.setProperty('--rx', '0deg'); tilt.style.setProperty('--ry', '0deg');
    });
  }

  /* ---------- Form: front-end check only (TODO Tech: send to CRM) ---------- */
  var form = $('.mc-form');
  var MSG = { 'full-name': 'Vui lòng nhập họ và tên', phone: 'Vui lòng nhập số điện thoại hợp lệ', email: 'Vui lòng nhập email hợp lệ', experience: 'Vui lòng chọn kinh nghiệm làm việc' };
  function valid(el) {
    var v = el.value.trim();
    if (el.name === 'email') return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
    if (el.name === 'phone') return /^\+?[0-9\s.-]{9,14}$/.test(v) && v.replace(/\D/g, '').length >= 9;
    return el.required ? !!v : true;
  }
  function mark(el, show) {
    var ok = valid(el), field = el.closest('.mc-field'), msg = field && field.querySelector('.mc-err');
    el.classList.toggle('ok', ok && !!el.value.trim() && el.tagName !== 'SELECT');
    if (!show) { if (ok) { el.classList.remove('err'); if (msg) msg.remove(); } return ok; }
    el.classList.remove('err'); void el.offsetWidth; el.classList.toggle('err', !ok);
    el.setAttribute('aria-invalid', !ok);
    if (!ok && !msg && MSG[el.name]) { msg = document.createElement('p'); msg.className = 'mc-err'; msg.id = el.id + '-err'; msg.textContent = MSG[el.name]; field.appendChild(msg); el.setAttribute('aria-describedby', msg.id); }
    if (ok && msg) msg.remove();
    return ok;
  }
  $$('.mc-input', form).forEach(function (el) {
    el.addEventListener('blur', function () { if (el.value.trim()) mark(el, true); });
    el.addEventListener('input', function () { mark(el, el.classList.contains('err')); });
    el.addEventListener('change', function () { mark(el, el.classList.contains('err')); });
  });
  var consent = $('.mc-check input', form);
  consent.addEventListener('change', function () { consent.closest('.mc-check').classList.remove('err'); });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var first = null;
    $$('.mc-input', form).forEach(function (el) { if (!mark(el, true) && !first) first = el; });
    var chk = consent.closest('.mc-check');
    chk.classList.remove('err'); void chk.offsetWidth;
    if (!consent.checked) { chk.classList.add('err'); if (!first) first = consent; }
    if (first) { first.focus(); return; }
    var btn = $('.mc-submit', form); btn.classList.add('busy');
    setTimeout(function () { form.classList.add('sent'); }, reduce ? 0 : 900);
  });
})();
