(function () {
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var desktop = matchMedia('(min-width: 1024px)'), navDesk = matchMedia('(min-width: 1280px)'), mobile = matchMedia('(max-width: 767px)');
  /* No single-word last lines: bind the last two words of every heading */
  document.querySelectorAll('h1, h2, h3, .pg-title').forEach(function (h) {
    var w = document.createTreeWalker(h, NodeFilter.SHOW_TEXT), n, last = null;
    while ((n = w.nextNode())) if (/\S/.test(n.nodeValue)) last = n;
    if (last) last.nodeValue = last.nodeValue.replace(/(\S+)\s+(\S+)\s*$/, function (m, a, b) { return (a + b).length > 16 ? m : a + '\u00a0' + b; });   // skip when the pair is too long to fit a phone line
  });
  var clamp = function (v, a, b) { return Math.min(Math.max(v, a), b); };
  var lerp = function (a, b, t) { return a + (b - a) * t; };
  var ease = function (t) { return -(Math.cos(Math.PI * t) - 1) / 2; };   // sine.inOut (design-system motion token)
  /* ---------- HEADER v3: Split Dock (glass shape morph) ---------- */
  var hd = document.getElementById('siteHeader');
  var hdMain = document.getElementById('hdMain'), hdUtils = document.getElementById('hdUtils'), hdCta = document.getElementById('hdCta');
  var hdNav = document.getElementById('hdNav'), pill = hdNav.querySelector('.hd-pill');
  var menu = document.getElementById('menu'), sheet = document.getElementById('hdSheet');
  var overlay = document.getElementById('navOverlay'), mega = document.getElementById('mega');
  var bgA = hd.querySelector('.hd-bg.a'), bgB = hd.querySelector('.hd-bg.b'), hdRow = document.getElementById('hdRow');
  var split = null, morphT;
  function place(el, r) { el.style.left = r.left + 'px'; el.style.top = r.top + 'px'; el.style.width = r.width + 'px'; el.style.height = r.height + 'px'; }
  function layoutBg() {
    if (split) {
      var m = hdMain.getBoundingClientRect(), u = hdUtils.getBoundingClientRect(), c = hdCta.getBoundingClientRect();
      var right = c.width ? c.right + 10 : (u.width ? u.right : m.right);
      var off = hd.classList.contains('utils-on') ? 36 : 0;   // the strip offset is applied to the glass via translate
      place(bgA, { left: m.left, top: m.top - off, width: right - m.left, height: m.height });   // one pill around everything
    } else {
      var r = hdRow.getBoundingClientRect();                      // both layers collapse back into the full bar
      place(bgA, r); place(bgB, r);
    }
  }
  /* Smart animate: every element that exists in both states (logo, nav items, utilities, CTA)
     glides and resizes from its old box to its new one (FLIP), in step with the glass pill */
  var SMART_EASE = 'cubic-bezier(.65,0,.35,1)', SMART_MS = 450;
  function smartEls() { return [hd.querySelector('.hd-logo img')].concat([].slice.call(hd.querySelectorAll('.hd-row .menu-btn, .hd-utils .tool, .hd-utils .lang')), [hdCta]); }
  function setSplit(on) {
    if (on === split) return;
    var first = split === null; split = on;
    if (first || reduce || !navDesk.matches) { hd.classList.toggle('is-split', on); hd.classList.add('no-anim'); layoutBg(); return; }
    var els = smartEls(), before = els.map(function (el) { return el.getBoundingClientRect(); });
    hd.classList.toggle('is-split', on); layoutBg();
    els.forEach(function (el, k) {
      var a = before[k], b = el.getBoundingClientRect();
      if (!b.width || !a.width || !el.animate) return;
      var dx = a.left - b.left, dy = a.top - b.top, s = el.tagName === 'IMG' ? a.height / b.height : 1;
      el.animate([{ transformOrigin: '0 0', transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + s + ')' },
                  { transformOrigin: '0 0', transform: 'none' }], { duration: SMART_MS, easing: SMART_EASE });
    });
    if (hd.classList.contains('mega-open')) setTimeout(function () { pillTo(items.filter(function (it) { return it.classList.contains('active'); })[0]); }, SMART_MS);
  }
  addEventListener('resize', function () { layoutBg(); });
  hdRow.addEventListener('transitionend', function (e) { if (e.target === hdRow) layoutBg(); });   // re-fit the glass once the row has settled
  var lastY = scrollY;
  function headerState() {
    var y = scrollY;
    if (y < lastY - 4 && !mobile.matches) hd.classList.add('utils-on');   // phones have no strip: the bar stays put                 // scrolling up: Royal utility strip slides down
    else if (y > lastY + 4 || y <= 60) hd.classList.remove('utils-on'); // scrolling down / back at top: tuck it away
    lastY = y;
    setSplit(y > 60 || mobile.matches); if (hd.classList.contains('no-anim')) requestAnimationFrame(function () { hd.classList.remove('no-anim'); }); }

  /* Sliding pill indicator */
  var items = [].slice.call(menu.querySelectorAll('.menu-item'));
  function pillTo(it) {
    if (!it) { hdNav.classList.remove('pill-on'); return; }
    var b = it.querySelector('.menu-btn'), nr = hdNav.getBoundingClientRect(), r = b.getBoundingClientRect();
    pill.style.left = (r.left - nr.left) + 'px'; pill.style.width = r.width + 'px';
    hdNav.classList.add('pill-on');
  }

  /* Mega: clip-path curtain + staggered link reveal + Ken Burns feature image */
  var panes = [].slice.call(mega.querySelectorAll('.mega-pane')), closeT;
  panes.forEach(function (p) { p.querySelectorAll('.mega-col a').forEach(function (a, k) { a.style.setProperty('--k', k); }); });
  function openMega(i) {
    clearTimeout(closeT);
    var was = hd.classList.contains('mega-open');
    items.forEach(function (it, j) { it.classList.toggle('active', j === i); it.querySelector('.menu-btn').setAttribute('aria-expanded', j === i); });
    panes.forEach(function (p, j) { p.classList.toggle('active', j === i); });
    hd.classList.add('mega-open'); overlay.classList.add('show'); mega.setAttribute('aria-hidden', 'false');
    pillTo(items[i]);
  }
  function closeMega() {
    hd.classList.remove('mega-open'); overlay.classList.remove('show'); mega.setAttribute('aria-hidden', 'true');
    items.forEach(function (it) { it.classList.remove('active'); it.querySelector('.menu-btn').setAttribute('aria-expanded', 'false'); });
    pillTo(null);
  }
  function soonClose() { if (navDesk.matches) closeT = setTimeout(closeMega, 160); }
  items.forEach(function (it, i) {
    var btn = it.querySelector('.menu-btn');
    btn.addEventListener('click', function () {
      if (navDesk.matches) { if (hd.classList.contains('mega-open') && it.classList.contains('active')) closeMega(); else openMega(i); return; }
      var open = !it.classList.contains('open');
      items.forEach(function (o) { o.classList.remove('open'); o.querySelector('.menu-btn').setAttribute('aria-expanded', 'false'); });
      it.classList.toggle('open', open); btn.setAttribute('aria-expanded', open);
    });
  });
  /* mega opens on click, not hover (user, 2026-11-30): a click outside the header + panel closes it */
  document.addEventListener('click', function (e) { if (hd.classList.contains('mega-open') && !hdMain.contains(e.target) && !mega.contains(e.target)) closeMega(); });
  overlay.addEventListener('click', closeMega);

  /* Mega feature card: description follows the hovered link */
  panes.forEach(function (p) {
    var card = p.querySelector('.mega-feat'), g = card.querySelector('.glass');
    var tEl = g.querySelector('b'), dEl = g.querySelector('.mf-desc');
    var def = { t: tEl.textContent, d: dEl.textContent, h: card.getAttribute('href') }, cur = def.t, swapT;
    function show(t, d, h) {
      if (t === cur) return; cur = t; clearTimeout(swapT); g.classList.add('swap');
      swapT = setTimeout(function () { tEl.textContent = t; dEl.textContent = d; card.setAttribute('href', h); g.classList.remove('swap'); }, 160);
    }
    p.querySelectorAll('.mega-col a').forEach(function (a) {
      var on = function () { show(a.dataset.title, a.dataset.desc, a.getAttribute('href')); };
      a.addEventListener('mouseenter', on); a.addEventListener('focus', on);
    });
    p.addEventListener('mouseleave', function () { show(def.t, def.d, def.h); });
  });

  /* Mobile: circular clip-path sheet with staggered items (menu is moved into the sheet) */
  var toggle = hd.querySelector('.hd-toggle'), sheetMenu = sheet.querySelector('.sheet-menu');
  items.forEach(function (it, k) { it.style.setProperty('--k', k); });
  function setSheet(open) {
    if (open) sheetMenu.appendChild(menu);
    hd.classList.toggle('menu-open', open); sheet.classList.toggle('open', open);
    sheet.setAttribute('aria-hidden', !open); toggle.setAttribute('aria-expanded', open);
    toggle.setAttribute('aria-label', open ? 'Đóng menu' : 'Mở menu');
    document.body.style.overflow = open ? 'hidden' : '';
    if (!open) setTimeout(function () { if (!sheet.classList.contains('open')) hdNav.insertBefore(menu, pill); }, 450);
  }
  toggle.addEventListener('click', function () { setSheet(!sheet.classList.contains('open')); });
  document.querySelectorAll('.mega a, .hd-sheet a').forEach(function (a) { a.addEventListener('click', function () { closeMega(); if (sheet.classList.contains('open')) setSheet(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeMega(); if (sheet.classList.contains('open')) setSheet(false); } });

  /* Fade in once */
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.fade').forEach(function (el) { io.observe(el); });

  /* ---------- HERO: headline + sub rise ---------- */
  var heroHead = document.getElementById('heroHead');
  if (heroHead) requestAnimationFrame(function () { heroHead.classList.add('in'); });
  var perks = document.getElementById('perks');
  if (perks) requestAnimationFrame(function () { perks.classList.add('in'); });
