
  /* Intakes timeline: the first intake that has not started yet gets the "Kỳ gần nhất" badge (data-start = YYYY-MM-DD) */
  (function () {
    var today = new Date(); today.setHours(0, 0, 0, 0);
    [].forEach.call(document.querySelectorAll('.intakes'), function (list) {
      var next = [].filter.call(list.querySelectorAll('.intake[data-start]'), function (el) { return new Date(el.dataset.start + 'T00:00:00') >= today; })[0];
      if (!next) return;
      next.classList.add('is-next');
      var b = document.createElement('span'); b.className = 'tag tag-brand intake-badge'; b.textContent = 'Kỳ gần nhất';
      next.querySelector('.intake-c').insertBefore(b, next.querySelector('.intake-c').firstChild);
    });
  })();

  /* Counters - count up once when visible */
  var fmt = function (v, d) { return v.toLocaleString('vi-VN', { minimumFractionDigits: d, maximumFractionDigits: d }); };
  var cio = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      cio.unobserve(e.target);
      var el = e.target, to = parseFloat(el.dataset.count), d = +(el.dataset.dec || 0), pre = el.dataset.pre || '', suf = el.dataset.suf || '';
      if (reduce) { el.textContent = pre + fmt(to, d) + suf; return; }
      var t0 = performance.now(), dur = 2000;   /* count-up standard: 2s, blur 6px → 0 over 2.25s */
      (function tick(now) {
        var k = Math.min((now - t0) / dur, 1), v = to * (1 - Math.pow(1 - k, 3));
        el.textContent = pre + fmt(k < 1 ? (d ? v : Math.round(v)) : to, d) + suf;
        el.style.filter = 'blur(' + (6 * (1 - Math.min((now - t0) / 2250, 1))).toFixed(2) + 'px)';
        if (now - t0 < 2250) requestAnimationFrame(tick); else el.style.filter = '';
      })(t0);
    });
  }, { threshold: .4 });

  /* =====================================================================
     PROGRAM TEMPLATE - one long page: section menu with scroll-spy, grouped tabs (PSO Global universities)
     ===================================================================== */
  var prog = document.getElementById('chuong-trinh');
  var navLinks = [].slice.call(document.querySelectorAll('.stabs a.tab'));
  var secs = navLinks.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); });
  document.querySelectorAll('[data-count]').forEach(function (el) { cio.observe(el); });
  /* Scroll-spy: the section whose top has passed the reading line is current */
  var curSec = -1;
  /* Mobile: burger menu at the right of the sticky bar opens the section list */
  var pside = document.querySelector('.pside'), pmBtn = document.querySelector('.pside-menu'), pmCur = pmBtn && pmBtn.querySelector('.pm-cur');
  function setMenu(on) {
    if (!pmBtn) return;
    pside.classList.toggle('open', on); pmBtn.setAttribute('aria-expanded', on);
    pmBtn.querySelector('.sr-only').textContent = on ? 'Đóng mục lục' : 'Mở mục lục';
  }
  if (pmBtn) {
    pmBtn.addEventListener('click', function () { setMenu(!pside.classList.contains('open')); });
    navLinks.forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    document.addEventListener('click', function (e) { if (pside.classList.contains('open') && !e.target.closest('.pside')) setMenu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && pside.classList.contains('open')) { setMenu(false); pmBtn.focus(); } });
    desktop.addEventListener('change', function () { setMenu(false); });
    // below 1024 the stuck bar fills the strip under the header (.is-stuck); stuck = its top has reached the sticky offset
    var stuckOn = false;
    function checkStuck() {
      var lim = stuckOn ? 0 : parseFloat(getComputedStyle(pside).top) || 0;
      var on = !desktop.matches && pside.getBoundingClientRect().top <= lim + 0.5;
      if (on === stuckOn) return;
      stuckOn = on; pside.classList.toggle('is-stuck', on); pside.classList.remove('stuck-ready');
      if (on) requestAnimationFrame(function () { requestAnimationFrame(function () { if (stuckOn) pside.classList.add('stuck-ready'); }); });
    }
    addEventListener('scroll', checkStuck, { passive: true }); addEventListener('resize', checkStuck); desktop.addEventListener('change', checkStuck); checkStuck();
  }
  function spy() {
    var line = (desktop.matches ? 140 : 170), i = 0;
    secs.forEach(function (s, j) { if (s && s.getBoundingClientRect().top - line <= 0) i = j; });
    if (scrollY + innerHeight >= document.documentElement.scrollHeight - 4) i = secs.length - 1;   // page bottom: last section
    if (i === curSec) return; curSec = i;
    navLinks.forEach(function (a, j) { var on = j === i; a.classList.toggle('is-current', on); if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
    if (pmCur) pmCur.textContent = navLinks[i].textContent;   // mobile menu button shows the section in view
  }
  addEventListener('scroll', spy, { passive: true }); addEventListener('resize', spy); spy();

  /* Grouped tabs (PSO Global: Monash · Western Sydney · Waikato) */
  var gtabs = [].slice.call(document.querySelectorAll('.gtabs .tab'));
  function showSchool(slug, scroll) {
    var t = document.getElementById('tab-' + slug); if (!t || gtabs.indexOf(t) < 0) return false;
    gtabs.forEach(function (x) {
      var on = x === t, p = document.getElementById(x.getAttribute('aria-controls'));
      x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; p.hidden = !on;
      if (on && !reduce) { p.classList.remove('enter'); void p.offsetWidth; p.classList.add('enter'); }
      if (on) p.querySelectorAll('.fade:not(.in)').forEach(function (el) { io.observe(el); });
    });
    if (scroll) { var sec = t.closest('.ppanel'); scrollTo({ top: sec.getBoundingClientRect().top + scrollY - (desktop.matches ? 112 : 140), behavior: reduce ? 'auto' : 'smooth' }); }
    return true;
  }
  gtabs.forEach(function (t, i) {
    t.addEventListener('click', function () { showSchool(t.getAttribute('aria-controls')); history.replaceState(null, '', '#' + t.getAttribute('aria-controls')); });
    t.addEventListener('keydown', function (e) {
      var k = e.key, n = null;
      if (k === 'ArrowRight') n = (i + 1) % gtabs.length; else if (k === 'ArrowLeft') n = (i - 1 + gtabs.length) % gtabs.length;
      else if (k === 'Home') n = 0; else if (k === 'End') n = gtabs.length - 1;
      if (n !== null) { e.preventDefault(); gtabs[n].focus(); gtabs[n].click(); }
    });
  });
  /* links to a university (school cards, #monash-university) open its tab and scroll to the section */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]'); if (!a) return;
    var slug = dec(a.getAttribute('href').slice(1));
    if (showSchool(slug, true)) { e.preventDefault(); history.pushState(null, '', '#' + slug); }
  });
  function dec(h) { try { return decodeURIComponent(h); } catch (er) { return h; } }   // a malformed hash (#%E0) must not stop the page script
  function fromHash() { var h = dec(location.hash.slice(1)); if (h) showSchool(h, true); }
  fromHash(); addEventListener('hashchange', fromHash);

  /* "Đăng ký tư vấn" inside a university tab pre-fills that school in step 2 of the form */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href="#dang-ky"]'), sel = document.getElementById('f-school');
    if (!a || !sel) return;
    var p = a.closest('[data-school]'), name = p && p.dataset.school;
    [].forEach.call(sel.options, function (o) { if (o.value === name) sel.value = name; });
  });

  /* Mobile bottom CTA bar - shows while the program body is on screen (not over the hero or the form) */
  var pbar = document.getElementById('pbar'), fsecEl = document.getElementById('dang-ky');
  function barState() {
    if (!pbar) return;
    var r = prog.getBoundingClientRect(), f = fsecEl.getBoundingClientRect();
    pbar.classList.toggle('on', r.top < innerHeight * .6 && f.top > innerHeight * .9);
  }

  /* Lecturer rails - arrow buttons scroll one card */
  document.querySelectorAll('[data-rail]').forEach(function (wrap) {
    var rail = wrap.querySelector('.rail'), prev = wrap.querySelector('[data-dir="-1"]'), next = wrap.querySelector('[data-dir="1"]');
    function upd() { prev.disabled = rail.scrollLeft < 4; next.disabled = rail.scrollLeft + rail.clientWidth > rail.scrollWidth - 4; }
    [prev, next].forEach(function (b) { b.addEventListener('click', function () { var c = rail.firstElementChild; rail.scrollBy({ left: +b.dataset.dir * (c.offsetWidth + 12), behavior: reduce ? 'auto' : 'smooth' }); }); });
    rail.addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd();
    new MutationObserver(upd).observe(wrap.closest('.gpanel') || wrap.closest('.ppanel'), { attributes: true, attributeFilter: ['hidden'] });
  });

  /* Video lightbox (YouTube, privacy-enhanced) */
  var lbox = document.getElementById('lbox'), lframe = lbox && lbox.querySelector('.lbox-in'), lastFocus, lboxT;
  function clearFrames() { [].forEach.call(lframe.querySelectorAll('iframe'), function (x) { x.remove(); }); }
  function closeBox() { lbox.classList.remove('open'); lbox.setAttribute('aria-hidden', 'true'); clearTimeout(lboxT); lboxT = setTimeout(clearFrames, 400); if (!document.body.classList.contains('pp-open')) document.body.style.overflow = ''; lastFocus && lastFocus.focus(); }
  document.querySelectorAll('.vid[data-yt]').forEach(function (v) {
    v.addEventListener('click', function () {
      lastFocus = v;
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + v.dataset.yt + '?autoplay=1&rel=0';
      f.allow = 'autoplay; encrypted-media; picture-in-picture'; f.allowFullscreen = true; f.title = v.querySelector('h4').textContent;
      clearTimeout(lboxT); clearFrames(); lframe.appendChild(f);
      lbox.classList.add('open'); lbox.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden';
      lbox.querySelector('.lbox-x').focus();
    });
  });
  if (lbox) {
    lbox.addEventListener('click', function (e) { if (e.target === lbox || e.target.closest('.lbox-x')) closeBox(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && lbox.classList.contains('open')) closeBox(); });
  }

  /* FAQ - one open at a time per list */
  document.querySelectorAll('.faq-q').forEach(function (q) {
    q.addEventListener('click', function () {
      var item = q.closest('.faq-item'), open = !item.classList.contains('open');
      item.parentNode.querySelectorAll('.faq-item').forEach(function (i) { i.classList.remove('open'); i.querySelector('.faq-q').setAttribute('aria-expanded', 'false'); });
      item.classList.toggle('open', open); q.setAttribute('aria-expanded', open);
    });
  });

  /* Checklists - tick off documents (kept for this visit only), print */
  document.querySelectorAll('[data-checks]').forEach(function (box) {
    var inputs = [].slice.call(box.querySelectorAll('input')), out = box.querySelector('[data-done]');
    var line = box.querySelector('[data-left-line]');
    function upd() {   /* counts what is still missing (user, 2026-12-01): "Cần hoàn thiện 3/8 giấy tờ"; all ticked → "Đã chuẩn bị đủ 8/8 giấy tờ" */
      var n = inputs.length, left = inputs.filter(function (i) { return !i.checked; }).length;
      if (!line) { out.textContent = left + '/' + n; return; }
      line.innerHTML = left ? 'Cần hoàn thiện <b data-done>' + left + '/' + n + '</b> giấy tờ' : 'Đã chuẩn bị đủ <b data-done>' + n + '/' + n + '</b> giấy tờ';
      out = line.querySelector('[data-done]');
    }
    inputs.forEach(function (i) { i.addEventListener('change', upd); }); upd();
    var pr = box.querySelector('[data-print]');
    /* "In danh sách" prints ONLY this checklist (user, 2026-12-01): a hidden iframe gets a one-page A4 sheet
       with the programme, the block heading, each document with its tick state, the count and a contact line */
    if (pr) pr.addEventListener('click', function () {
      var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
      var blk = box.closest('.blk'), h = blk && blk.querySelector('.blk-head h3, .blk-head .h3'), eb = blk && blk.querySelector('.blk-head .eyebrow');
      var prog = (document.title.split('·')[0] || '').trim();
      var rows = inputs.map(function (i) {
        var t = i.closest('label').querySelector('span:last-child').textContent.trim();
        return '<li class="' + (i.checked ? 'on' : '') + '"><span class="b">' + (i.checked ? '&#10003;' : '') + '</span>' + esc(t) + '</li>';
      }).join('');
      var left = inputs.filter(function (i) { return !i.checked; }).length, n = inputs.length;
      var d = new Date(), date = ('0' + d.getDate()).slice(-2) + '/' + ('0' + (d.getMonth() + 1)).slice(-2) + '/' + d.getFullYear();
      var html = '<!doctype html><html lang="vi"><head><meta charset="utf-8"><title>' + esc(prog + ' - ' + (eb ? eb.textContent : 'Hồ sơ')) + '</title><style>' +
        '@page{size:A4;margin:18mm}*{box-sizing:border-box;margin:0;padding:0}body{font:400 12pt/1.5 "PSO Google Sans Flex","Google Sans",system-ui,sans-serif;color:#251237}' +
        '.top{display:flex;justify-content:space-between;align-items:flex-end;padding-bottom:10pt;border-bottom:1pt solid #d9d4e2;margin-bottom:16pt}' +
        '.k{font-size:9pt;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#4E2A84}h1{font-size:18pt;line-height:1.25;margin-top:4pt}' +
        '.date{font-size:9pt;color:#6b5f78}ul{list-style:none}li{display:flex;gap:10pt;align-items:flex-start;padding:9pt 0;border-bottom:.6pt solid #e6e2ec}' +
        '.b{flex:none;width:13pt;height:13pt;margin-top:2pt;border:1.2pt solid #4E2A84;border-radius:3pt;display:grid;place-items:center;font-size:9pt;font-weight:700;color:#fff}' +
        'li.on .b{background:#4E2A84}.sum{margin-top:14pt;font-weight:600}.foot{margin-top:24pt;font-size:9pt;color:#6b5f78}</style></head><body>' +
        '<div class="top"><div><div class="k">' + esc(prog) + '</div><h1>' + esc(eb ? eb.textContent : (h ? h.textContent : 'Hồ sơ nhập học')) + '</h1></div><div class="date">' + date + '</div></div>' +
        '<ul>' + rows + '</ul>' +
        '<p class="sum">' + (left ? 'Cần hoàn thiện ' + left + '/' + n + ' giấy tờ' : 'Đã chuẩn bị đủ ' + n + '/' + n + ' giấy tờ') + '</p>' +
        '<p class="foot">Viện Khoa học Ứng dụng PSO · Hotline 0902 893 823 · admission@pso.edu.vn</p></body></html>';
      var f = document.createElement('iframe');
      f.setAttribute('aria-hidden', 'true'); f.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden';
      document.body.appendChild(f);
      var doc = f.contentDocument; doc.open(); doc.write(html); doc.close();
      setTimeout(function () { f.contentWindow.focus(); f.contentWindow.print(); setTimeout(function () { f.remove(); }, 1000); }, 250);
    });
  });

  /* Instalment calculator - illustration only: fee ÷ months at 0% */
  document.querySelectorAll('[data-calc]').forEach(function (c) {
    var fee = +c.dataset.calc, r = c.querySelector('.range'), m = c.querySelector('[data-months]'), o = c.querySelector('[data-monthly]');
    function upd() {
      var n = +r.value; r.style.setProperty('--p', ((n - r.min) / (r.max - r.min) * 100) + '%');
      m.textContent = n + ' tháng'; o.textContent = fmt(Math.round(fee / n / 1000) * 1000, 0);
    }
    r.addEventListener('input', upd); upd();
  });

  /* ---------- ĐĂNG KÝ: 2-step form, front-end check only ----------
     TODO (Tech): send step 1 to the CRM straight away (a lead even if step 2 is skipped), then patch it with step 2. */
  var form = document.getElementById('progForm');
  if (form) {
    var s1 = form.querySelector('[data-step="1"]'), s2 = form.querySelector('[data-step="2"]'), dots = form.querySelectorAll('.fsteps > span');
    function check(scope) {
      var ok = true;
      scope.querySelectorAll('.input[required]').forEach(function (f) {
        var v = f.value.trim(), bad = !v || (f.type === 'email' && !/^\S+@\S+\.\S+$/.test(v)) || (f.type === 'tel' && v.replace(/\D/g, '').length < 9);
        f.classList.toggle('err', bad); if (bad) ok = false;
      });
      if (!ok) scope.querySelector('.input.err').focus();
      return ok;
    }
    form.querySelector('[data-next]').addEventListener('click', function () {
      if (!check(s1)) return;
      s1.hidden = true; s2.hidden = false;
      dots[0].classList.replace('on', 'ok'); dots[1].classList.add('on');
      s2.querySelector('select, input, textarea').focus();
    });
    form.querySelector('[data-back]').addEventListener('click', function () {
      s2.hidden = true; s1.hidden = false; dots[1].classList.remove('on'); dots[0].classList.replace('ok', 'on');
    });
    form.addEventListener('submit', function (e) { e.preventDefault(); if (s2.hidden) { form.querySelector('[data-next]').click(); return; } if (!check(s2)) return; form.classList.add('sent'); });
  }

/* Scholarship groups - each opens on its own (user, 2026-12-01) */
document.querySelectorAll('.sch-btn').forEach(function (b) {
  b.addEventListener('click', function () {
    var g = b.closest('.sch-g'), open = !g.classList.contains('open');
    g.classList.toggle('open', open); b.setAttribute('aria-expanded', open);
  });
});

/* Sub-tabs (PSO Global · Tổng quan): click jumps to the heading, the current section is marked while scrolling */
document.querySelectorAll('[data-subnav]').forEach(function (nav) {
  var btns = [].slice.call(nav.querySelectorAll('[data-jump]'));
  var secs = btns.map(function (b) { return document.getElementById(b.dataset.jump); });
  btns.forEach(function (b, i) {
    b.addEventListener('click', function () {
      var y = secs[i].getBoundingClientRect().top + scrollY, up = y < scrollY + 200;
      var off = nav.getBoundingClientRect().height + (up ? 100 : 64) + 24;   // scrolling up expands the header (bar sits at 100px), down collapses it (64px)
      scrollTo({ top: y - off, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    });
  });
  function spy() {
    var line = nav.getBoundingClientRect().bottom + 110, cur = 0;   // generous: the header may shrink after a jump
    secs.forEach(function (s, i) { if (s && s.getBoundingClientRect().top <= line) cur = i; });
    btns.forEach(function (b, i) { b.classList.toggle('is-current', i === cur); });
    var c = btns[cur]; if (c && nav.scrollWidth > nav.clientWidth) nav.scrollTo({ left: c.offsetLeft - 24, behavior: 'smooth' });
  }
  /* follow the header: when it expands on scroll-up (utility bar + full row) the bar slides down with it instead of hiding under it */
  var hdRow = document.querySelector('.hd-row'), hdUtils = document.querySelector('.hd-utils'), until = 0, raf = 0;
  function dock() {
    var b = 0;
    [hdRow, hdUtils].forEach(function (e) { if (e) { var r = e.getBoundingClientRect(); if (r.bottom > 0 && r.top < 200) b = Math.max(b, r.bottom); } });
    nav.style.top = Math.max(0, Math.round(b - 8)) + 'px';
    raf = performance.now() < until ? requestAnimationFrame(dock) : 0;
  }
  function follow() { until = performance.now() + 700; if (!raf) raf = requestAnimationFrame(dock); }   // header morph runs ~.45s
  addEventListener('scroll', function () { spy(); follow(); }, { passive: true }); addEventListener('resize', function () { spy(); follow(); }); spy(); follow();

});

  /* Lecturer cards (.lect--pop) open the profile side panel, same as the Giảng viên page (user, 2026-12-04).
     Content is read from the card itself (photo or initials, name, role, list, tags); bio is a marcom placeholder. */
  (function () {
    var cards = document.querySelectorAll('.lect--pop');
    if (!cards.length) return;
    var TAGCLS = { 'PSO MBA': 'mba', 'PSO Global': 'global', 'Western MBA': 'western', 'MBA Talent': 'talent', 'MBA Stack Plus': 'stack', 'PSO Executive': 'exec' };
    var HIDE = { 'MBA Stack Plus': 1 };   // hidden programme (2026-11-25)
    var X = '<svg viewBox="0 0 16 16" fill="none"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';
    var scrim = document.createElement('div'); scrim.className = 'pp-scrim'; scrim.setAttribute('aria-hidden', 'true');
    var pp = document.createElement('aside');
    pp.className = 'pp'; pp.setAttribute('role', 'dialog'); pp.setAttribute('aria-modal', 'true'); pp.setAttribute('aria-labelledby', 'ppName'); pp.setAttribute('aria-hidden', 'true'); pp.tabIndex = -1;
    pp.innerHTML = '<div class="pp-top"><span class="eyebrow" id="ppGroup"></span><button class="pp-close" type="button" aria-label="Đóng">' + X + '</button></div>' +
      '<div class="pp-body"><div class="pp-img"></div><h2 id="ppName"></h2><p class="pp-role"></p><div class="pp-list"></div><div class="tags"></div>' +
      '<div class="pp-bio"><span class="eyebrow">Tiểu sử</span><span class="ph">[Tiểu sử giảng viên - cần nội dung từ marcom]</span></div></div>';
    document.body.appendChild(scrim); document.body.appendChild(pp);
    var $ = function (s) { return pp.querySelector(s); }, closeBtn = $('.pp-close'), last = null;
    function esc(t) { var d = document.createElement('div'); d.textContent = t; return d.innerHTML; }
    function open(card) {
      last = card;
      $('#ppGroup').textContent = card.dataset.g || 'Giảng viên';
      var img = card.querySelector('.lect-img').cloneNode(true);
      [].forEach.call(img.querySelectorAll('img'), function (i) { i.removeAttribute('loading'); i.alt = ''; });
      $('.pp-img').innerHTML = img.innerHTML;
      var cs = getComputedStyle(card);   // sub-brand themes live on <main>: carry the card's photo-slot colours into the panel
      ['--brand', '--light-blue', '--depth'].forEach(function (v) { $('.pp-img').style.setProperty(v, cs.getPropertyValue(v)); });
      $('#ppName').textContent = card.querySelector('.lect-txt b').textContent;
      var role = card.querySelector('.lect-role'); $('.pp-role').textContent = role ? role.textContent : ''; $('.pp-role').hidden = !role;
      var list = card.querySelector('.lect-list'); $('.pp-list').innerHTML = list ? list.outerHTML : '';
      var tags = (card.dataset.tags || '').split('|').filter(function (t) { return t && !HIDE[t]; });
      var tagHtml = tags.length ? tags.map(function (t) { return '<span class="tag' + (TAGCLS[t] ? ' tag-p-' + TAGCLS[t] : ' tag-wash') + '">' + esc(t) + '</span>'; }).join('')
        : (card.querySelector('.lect-txt .tags') || { innerHTML: '' }).innerHTML;
      $('.tags').innerHTML = tagHtml; $('.tags').hidden = !tagHtml;
      $('.pp-body').scrollTop = 0;
      document.body.classList.add('pp-open'); pp.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      setTimeout(function () { closeBtn.focus({ preventScroll: true }); }, 60);
    }
    function close() {
      if (!document.body.classList.contains('pp-open')) return;
      document.body.classList.remove('pp-open'); pp.setAttribute('aria-hidden', 'true');
      var lb = document.getElementById('lbox'); if (!(lb && lb.classList.contains('open'))) document.body.style.overflow = '';   // the video lightbox may still need the lock
      if (last) last.focus({ preventScroll: true });
    }
    [].forEach.call(cards, function (c) {
      c.addEventListener('click', function (e) {
        var rail = c.closest('.rail');   // a drag on the lecturer rail is not a click
        if (rail && rail.dataset.dragged === '1') return;
        open(c);
      });
      c.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(c); } });
    });
    closeBtn.addEventListener('click', close); scrim.addEventListener('click', close);
    document.addEventListener('keydown', function (e) {
      if (!document.body.classList.contains('pp-open')) return;
      if (e.key === 'Escape') { close(); return; }
      if (e.key === 'Tab') {
        var f = [].filter.call(pp.querySelectorAll('button,a[href],[tabindex]:not([tabindex="-1"])'), function (x) { return x.offsetParent; });
        if (!f.length) return; var a = f[0], z = f[f.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
        else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
      }
    });
  })();
