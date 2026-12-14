/* Chứng nhận học viên - flow logic (2026-11-30). Reads window.CN_DATA (data.js, sample).
   States live in the URL (?q=&m= · ?hv= · ?cn=) so back/forward and shared links work. */
(function () {
  var D = window.CN_DATA, PER = 10;
  var $ = function (id) { return document.getElementById(id); };
  var main = $('main'), form = $('cnForm'), input = $('cnInput'), field = $('cnField');
  var vSearch = $('cnSearch'), vRes = $('cnResults'), vTr = $('cnTrainee'), vCert = $('cnCert');
  var modes = [].slice.call(document.querySelectorAll('.cn-modes .tab'));
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var mode = 'ten';

  /* ---------- data ---------- */
  var certs = [], byNo = {}, byId = {};
  D.trainees.forEach(function (t) {
    byId[t.id] = t; t.certs = [];
    t.c.forEach(function (c) {
      var co = D.courses[c[0]], no = c[1];
      var x = { no: no, t: co.t, kind: co.kind, prog: co.prog, start: c[2], issued: c[3], img: c[4], who: t };
      t.certs.push(x); certs.push(x); byNo[no] = x;
    });
    t.certs.sort(function (a, b) { return key(b.issued) - key(a.issued); });
  });
  function key(d) { var p = d.split('/'); return +(p[2] + p[1] + p[0]); }

  /* ---------- helpers ---------- */
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var norm = function (s) { return s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase().replace(/\s+/g, ' ').trim(); };
  var initials = function (n) { var w = n.trim().split(/\s+/); return (w.length > 1 ? w[w.length - 2][0] + w[w.length - 1][0] : w[0].slice(0, 2)).toUpperCase(); };
  function hl(name, q) {   /* mark matched words, accent-insensitive */
    var qs = norm(q).split(' ').filter(Boolean);
    return name.split(' ').map(function (w) { var n = norm(w); return qs.some(function (x) { return n.indexOf(x) === 0; }) ? '<mark>' + esc(w) + '</mark>' : esc(w); }).join(' ');
  }
  var I = {
    arrow: '<svg viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    chev: '<svg viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M4.5 2.5 8 6l-3.5 3.5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    phone: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M5.5 2.5h-2a1 1 0 0 0-1 1c0 5.5 4.5 10 10 10a1 1 0 0 0 1-1v-2l-2.5-1-1.2 1.2a7 7 0 0 1-3.5-3.5L7.5 6 6.5 3.5z" stroke-linejoin="round"/></svg>',
    cert: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2.5" width="12" height="9" rx="1"/><path d="M5 6h6M5 8.5h3.5"/><circle cx="11" cy="11.5" r="1.8"/><path d="m10 13 -.5 2 1.5-.8 1.5.8-.5-2"/></svg>',
    cal: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" aria-hidden="true"><rect x="2.5" y="3.5" width="11" height="10" rx="1.5"/><path d="M2.5 6.5h11M5.5 2v3M10.5 2v3"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.8l2.1 1.6 2.6-.3 1 2.4 2.4 1-.3 2.6 1.6 2.1-1.6 2.1.3 2.6-2.4 1-1 2.4-2.6-.3L12 21.2l-2.1-1.6-2.6.3-1-2.4-2.4-1 .3-2.6L2.6 12l1.6-2.1-.3-2.6 2.4-1 1-2.4 2.6.3z"/><path d="M8.6 12.2l2.3 2.3 4.5-4.8"/></svg>',
    copy: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5"/><path d="M10.5 5.5v-2a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2"/></svg>',
    dl: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2.5v8M4.5 7 8 10.5 11.5 7M3 13.5h10"/></svg>',
    link: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M6.5 9.5l3-3M7 4.5l1-1a2.8 2.8 0 0 1 4 4l-1 1M9 11.5l-1 1a2.8 2.8 0 0 1-4-4l1-1"/></svg>',
    li: '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M3.6 5.6h-2V14h2zM2.6 1.8a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zM14.4 9.3c0-2.3-1.2-3.8-3.2-3.8-1 0-1.8.5-2.2 1.2V5.6H7V14h2V9.6c0-1.2.5-2 1.6-2 1 0 1.5.8 1.5 2V14h2.2z"/></svg>',
    fb: '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M9.2 15V8.6h2.1l.3-2.5H9.2V4.5c0-.7.2-1.2 1.2-1.2h1.3V1.1A17 17 0 0 0 9.8 1C8 1 6.7 2.1 6.7 4.2v1.9H4.6v2.5h2.1V15z"/></svg>',
    plus: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><rect x="1.5" y="1.5" width="13" height="13" rx="3"/><path d="M8 5v6M5 8h6"/></svg>',
    zoom: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M10 2.5h3.5V6M6 13.5H2.5V10M13.5 2.5 9.5 6.5M2.5 13.5l4-4"/></svg>'
  };

  /* ---------- certificate: the issued image from certificate.pso.edu.vn (not redesigned) ---------- */
  function certHTML(c, opts) {
    opts = opts || {};
    return '<div class="cert-fit' + (opts.cls ? ' ' + opts.cls : '') + '">' +
      '<img src="' + esc(c.img) + '" alt="' + (opts.label ? esc(opts.label) : '') + '"' + (opts.eager ? '' : ' loading="lazy"') + ' decoding="async"></div>';
  }
  var watch = function () {};

  /* ---------- views ---------- */
  function href(p) { var u = new URLSearchParams(p); var s = u.toString(); return 'index.html' + (s ? '?' + s : ''); }
  function crumb(items) {
    return '<nav class="cn-crumb" aria-label="Breadcrumb">' + items.map(function (it, i) {
      return (i ? I.chev : '') + (it.h ? '<a href="' + it.h + '" data-nav>' + esc(it.t) + '</a>' : '<span aria-current="page">' + esc(it.t) + '</span>');
    }).join('') + '</nav>';
  }
  function show(v) {
    [vRes, vTr, vCert].forEach(function (x) { x.hidden = x !== v; });
    vSearch.hidden = !(v === vRes || v === null);
    main.classList.toggle('has-q', v === vRes);
  }
  function setMode(m) {
    mode = m;
    modes.forEach(function (t) { var on = t.dataset.m === m; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; });
    input.placeholder = m === 'ma' ? 'Ví dụ: WORKSHOP-ACEEP-PSO-2026-0002' : 'Ví dụ: Nguyễn Minh Anh';
    input.autocapitalize = m === 'ma' ? 'characters' : 'words';
    field.classList.remove('cn-input-err');
  }

  function renderHome() { show(null); input.value = ''; field.classList.remove('has-q'); }

  function renderResults(q, page) {
    show(vRes);
    input.value = q; field.classList.toggle('has-q', !!q);
    var qs = norm(q).split(' ').filter(Boolean);
    var hits = D.trainees.filter(function (t) { var n = norm(t.n); return qs.every(function (x) { return (' ' + n).indexOf(' ' + x) > -1; }); });
    var sum = $('cnSum'), out = $('cnList'), pager = $('cnPager');
    if (!hits.length) {
      sum.innerHTML = 'Không có học viên nào khớp với <b>“' + esc(q) + '”</b>';
      out.innerHTML = emptyHTML('name'); pager.hidden = true; return swap(out);
    }
    var pages = Math.ceil(hits.length / PER); page = Math.min(Math.max(page || 1, 1), pages);
    sum.innerHTML = 'Tìm thấy <b>' + hits.length + ' học viên</b> cho <b>“' + esc(q) + '”</b>';
    out.innerHTML = '<div class="cn-list">' + hits.slice((page - 1) * PER, page * PER).map(function (t) {
      return '<a class="cn-row" href="' + href({ hv: t.id }) + '" data-nav>' +
        '<span class="cn-av" aria-hidden="true">' + initials(t.n) + '</span>' +
        '<span><h3>' + hl(t.n, q) + '</h3><span class="cn-row-meta"><span>' + I.phone + '<span class="sr-only">Số điện thoại</span>' + t.p + '</span></span></span>' +
        '<span class="cn-row-end"><span class="cn-go" aria-hidden="true">' + I.arrow + '</span></span>' +
      '</a>';
    }).join('') + '</div>';
    pagerHTML(pager, page, pages, q);
    swap(out);
  }
  function emptyHTML(kind) {
    return '<div class="cn-empty"><h2>' + (kind === 'code' ? 'Không tìm thấy chứng nhận với mã này' : 'Chưa tìm thấy học viên') + '</h2>' +
      '<p>' + (kind === 'code' ? 'Mã chứng nhận cần đúng toàn bộ ký tự, gồm cả dấu gạch nối.' : 'Thử lại với một vài gợi ý sau:') + '</p><ul>' +
      (kind === 'code'
        ? '<li>Kiểm tra lại mã in ở góc dưới bên trái chứng nhận</li><li>Thử tra cứu theo họ và tên học viên</li>'
        : '<li>Nhập đầy đủ họ và tên như khi đăng ký khóa học</li><li>Thử chỉ nhập tên, ví dụ “Anh” thay vì cả họ tên</li><li>Tra cứu bằng mã chứng nhận nếu bạn có</li>') +
      '</ul></div>';
  }
  function pagerHTML(nav, page, pages, q) {
    if (pages < 2) { nav.hidden = true; nav.innerHTML = ''; return; }
    var b = '<button class="pager-btn pager-arrow" data-p="' + (page - 1) + '"' + (page < 2 ? ' disabled' : '') + ' aria-label="Trang trước"><svg viewBox="0 0 16 16" fill="none"><path d="M10 4 6 8l4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button>';
    for (var i = 1; i <= pages; i++) b += '<button class="pager-btn" data-p="' + i + '"' + (i === page ? ' aria-current="page"' : '') + '>' + i + '</button>';
    b += '<button class="pager-btn pager-arrow" data-p="' + (page + 1) + '"' + (page >= pages ? ' disabled' : '') + ' aria-label="Trang sau"><svg viewBox="0 0 16 16" fill="none"><path d="m6 4 4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button>';
    nav.innerHTML = b; nav.hidden = false;
    nav.onclick = function (e) { var x = e.target.closest('[data-p]'); if (!x || x.disabled || x.hasAttribute('aria-current')) return; go({ q: q, trang: x.dataset.p }); };
  }

  function renderTrainee(t) {
    show(vTr);
    var last = t.certs[0];
    vTr.innerHTML = crumb([{ t: 'Chứng nhận học viên', h: 'index.html' }, { t: t.n }]) +
      '<header class="cn-prof on-dark">' +
        '<pso-pattern class="cn-prof-pat" flip reach="1" min-flute="28" base="#260841" light="#A570E5"></pso-pattern>' +
        '<span class="cn-av" aria-hidden="true">' + initials(t.n) + '</span>' +
        '<div><span class="eyebrow">Học viên Viện PSO</span><h1 class="h2">' + esc(t.n) + '</h1>' +
        '<p class="cn-prof-meta">Số khóa học đã hoàn thành: ' + t.certs.length + '</p></div>' +
      '</header>' +
      '<div class="cn-sec-h"><h2 class="h4">Chứng nhận đã cấp</h2><span>' + t.certs.length + ' chứng nhận</span></div>' +
      '<div class="cn-cards">' + t.certs.map(cardHTML).join('') + '</div>';
    watch(vTr); swap(vTr);
  }
  function cardHTML(c) {
    return '<a class="cn-card" href="' + href({ cn: c.no }) + '" data-nav>' + certHTML(c) +
      '<span class="cn-card-body"><h3>' + esc(c.t) + '</h3>' +
      '<dl><div><dt>Certificate No</dt><dd>' + c.no + '</dd></div><div><dt>Ngày khai giảng</dt><dd>' + c.start + '</dd></div><div><dt>Ngày cấp</dt><dd>' + c.issued + '</dd></div></dl></span></a>';
  }

  function renderCert(c) {
    show(vCert);
    var t = c.who, url = location.origin + location.pathname + '?cn=' + encodeURIComponent(c.no);
    var y = c.issued.split('/'), others = t.certs.filter(function (x) { return x !== c; });
    var liAdd = 'https://www.linkedin.com/profile/add?startTask=CERTIFICATION_NAME&name=' + encodeURIComponent(c.t) +
      '&organizationName=' + encodeURIComponent('Viện Khoa học Ứng dụng PSO') + '&issueYear=' + y[2] + '&issueMonth=' + (+y[1]) +
      '&certId=' + encodeURIComponent(c.no) + '&certUrl=' + encodeURIComponent(url);
    vCert.innerHTML = crumb([{ t: 'Chứng nhận học viên', h: 'index.html' }, { t: t.n, h: href({ hv: t.id }) }, { t: c.t }]) +
      '<div class="cn-cv">' +
        '<div class="cn-stage">' + certHTML(c, { eager: true, cls: 'cn-print', label: 'Chứng nhận hoàn thành ' + c.t + ' cấp cho ' + t.n + ', mã số ' + c.no }) + '</div>' +
        '<aside class="cn-panel" aria-label="Thông tin chứng nhận">' +
          '<div class="cn-ok"><span class="cn-chip-ic">' + I.check + '</span><span><b>Chứng nhận hợp lệ</b><span>Được cấp và lưu trữ bởi Viện PSO</span></span></div>' +
          '<div><span class="tag tag-sm tag-wash">' + esc(c.kind) + '</span><h1 class="cn-h">' + esc(c.t) + '</h1></div>' +
          '<dl>' +
            '<div><dt>Học viên</dt><dd><a href="' + href({ hv: t.id }) + '" data-nav>' + esc(t.n) + '</a></dd></div>' +
            '<div><dt>Mã chứng nhận</dt><dd>' + c.no + '<button class="cn-copy" type="button" data-copy="' + c.no + '" aria-label="Sao chép mã chứng nhận">' + I.copy + '</button></dd></div>' +
            '<div><dt>Chương trình</dt><dd>' + esc(c.prog) + '</dd></div>' +
            '<div><dt>Ngày khai giảng</dt><dd>' + c.start + '</dd></div>' +
            '<div><dt>Ngày cấp</dt><dd>' + c.issued + '</dd></div>' +
          '</dl>' +
          '<div class="cn-acts">' +
            '<button class="btn btn-primary" type="button" data-pdf>' + I.dl + 'Tải PDF</button>' +
            '<button class="btn btn-secondary" type="button" data-copy="' + esc(url) + '" data-msg="Đã sao chép đường dẫn chứng nhận">' + I.link + 'Sao chép đường dẫn</button>' +
          '</div>' +
          '<div class="cn-share"><span>Chia sẻ</span>' +
            '<a class="cn-soc" href="https://www.linkedin.com/sharing/share-offsite/?url=' + encodeURIComponent(url) + '" target="_blank" rel="noopener" aria-label="Chia sẻ lên LinkedIn">' + I.li + '</a>' +
            '<a class="cn-soc" href="https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url) + '" target="_blank" rel="noopener" aria-label="Chia sẻ lên Facebook">' + I.fb + '</a>' +
          '</div>' +
          '<a class="cn-li" href="' + liAdd + '" target="_blank" rel="noopener">' + I.plus + '<span>Thêm vào mục Chứng chỉ trên hồ sơ LinkedIn</span></a>' +
        '</aside>' +
      '</div>' +
      (others.length ? '<div class="cn-sec-h"><h2 class="h4">Chứng nhận khác của ' + esc(t.n) + '</h2><a class="cn-li" href="' + href({ hv: t.id }) + '" data-nav><span>Xem tất cả</span></a></div><div class="cn-cards">' + others.map(cardHTML).join('') + '</div>' : '');
    document.title = c.t + ' - ' + t.n + ' · Chứng nhận học viên PSO';
    watch(vCert); swap(vCert);
  }
  function renderCodeMiss(q) {
    show(vRes); input.value = q; field.classList.add('has-q');
    $('cnSum').innerHTML = 'Không có chứng nhận nào mang mã <b>“' + esc(q) + '”</b>';
    $('cnList').innerHTML = emptyHTML('code'); $('cnPager').hidden = true; swap($('cnList'));
  }
  function swap(el) { if (reduce) return; el.classList.remove('cn-out', 'swap'); void el.offsetWidth; el.classList.add('cn-out', 'swap'); }

  /* ---------- router ---------- */
  var baseTitle = document.title;
  function route() {
    var p = new URLSearchParams(location.search);
    document.title = baseTitle;
    if (p.get('cn')) { var c = byNo[p.get('cn').toUpperCase().trim()]; setMode('ma'); return c ? renderCert(c) : renderCodeMiss(p.get('cn')); }
    if (p.get('hv') && byId[p.get('hv')]) return renderTrainee(byId[p.get('hv')]);
    setMode(p.get('m') === 'ma' ? 'ma' : 'ten');
    if (p.get('q')) return renderResults(p.get('q'), +p.get('trang') || 1);
    renderHome();
  }
  function go(params, replace) {
    history[replace ? 'replaceState' : 'pushState'](null, '', href(params));
    route(); scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  }
  addEventListener('popstate', route);

  /* ---------- events ---------- */
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var q = input.value.trim();
    if (!q) { field.classList.add('cn-input-err'); input.focus(); return; }
    if (mode === 'ma') go({ cn: q.toUpperCase() }); else go({ q: q });
  });
  input.addEventListener('input', function () { field.classList.toggle('has-q', !!input.value); field.classList.remove('cn-input-err'); });
  $('cnClear').addEventListener('click', function () { input.value = ''; field.classList.remove('has-q'); input.focus(); });
  modes.forEach(function (t) {
    t.addEventListener('click', function () { setMode(t.dataset.m); input.value = ''; field.classList.remove('has-q'); input.focus(); });
    t.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      var o = modes[(modes.indexOf(t) + 1) % modes.length]; o.focus(); o.click();
    });
  });
  document.addEventListener('click', function (e) {
    var m = e.target.closest('[data-mode]'); if (m) { setMode(m.dataset.mode); input.focus(); return; }
    var a = e.target.closest('a[data-nav]');
    if (a && !e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) { e.preventDefault(); history.pushState(null, '', a.getAttribute('href')); route(); scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); return; }
    var cp = e.target.closest('[data-copy]');
    if (cp) { (navigator.clipboard ? navigator.clipboard.writeText(cp.dataset.copy) : Promise.reject()).catch(function () {}); toast(cp.dataset.msg || 'Đã sao chép mã chứng nhận'); return; }
    if (e.target.closest('[data-pdf]')) window.print();   /* TODO Tech: link the issued PDF file (live site has its own PDF export) */
  });
  var tEl = $('cnToast'), tTimer;
  function toast(msg) { tEl.lastChild.textContent = msg; tEl.classList.add('on'); clearTimeout(tTimer); tTimer = setTimeout(function () { tEl.classList.remove('on'); }, 2200); }

  /* home art + reveals */
  var art = $('cnArt');
  if (art) {
    var a = byNo['WORKSHOP-ACEEP-PSO-2026-0002'], b = byNo['AI0320092606'];
    art.insertAdjacentHTML('afterbegin', certHTML(b, { cls: 'a1', eager: true }) + certHTML(a, { cls: 'a2', eager: true }));
    watch(art);
  }
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -10% 0px' });
  document.querySelectorAll('.cn-feats, .cn-art').forEach(function (el) { io.observe(el); });
  requestAnimationFrame(function () { $('heroHead').classList.add('in'); });

  route();
})();
