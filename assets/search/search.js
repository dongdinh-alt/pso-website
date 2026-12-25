/* =====================================================================
   HEADER SEARCH PANEL - shared by every page that uses the "Split Dock" header (#siteHeader).
   Same box as the mega menu: width, white Lift card, 16px radius, clip-path curtain, 70% black page overlay.
   - Open: the search button in the utility bar, a search icon in the header pill / mobile bar, "/" or Ctrl/⌘ K.
   - Empty field: quick keywords + 4 suggestion cards. Typing: suggestions give way to the 5 best matches.
   - Matching ignores Vietnamese diacritics ("hoc bong" finds "Học bổng"); matched words are highlighted.
   - Keyboard: ↑ ↓ to move, Enter to open, Esc to close; focus stays inside the panel while it is open.
   - Enter with nothing selected = full results page (Tim-kiem/index.html?q=...).
   Index: assets/search/index.js (generated from the site's data), loaded the first time search is used.
   ===================================================================== */
(function () {
  var hd = document.getElementById('siteHeader'), hdMain = hd && hd.querySelector('.hd-main');
  if (!hd || !hdMain) return;
  var ROOT = new URL('../../', document.currentScript.src).href;   // site root: this file lives in assets/search/
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  var CSS = '' +
  /* trigger in the header pill (desktop, scrolled) and in the mobile bar */
  '.hd-sbtn{display:grid;place-items:center;width:40px;height:40px;flex:none;border:0;border-radius:var(--r-md);background:none;color:inherit;cursor:pointer}' +
  '.hd-sbtn svg{width:20px;height:20px;transition:scale .3s var(--e-out-strong),stroke-width .3s}' +
  /* bare icon: no tile, no ring (user, 2026-12-25); hover and keyboard focus show on the icon itself */
  '.hd .hd-sbtn,.hd .hd-sbtn:hover,.hd .hd-sbtn:focus-visible{background:none;outline:none;box-shadow:none}' +
  '.hd-sbtn:hover svg{scale:1.12}.hd-sbtn:focus-visible svg{scale:1.12;stroke-width:2.2}' +
  '.hd-utils .tool[aria-label="Tìm kiếm"]{display:none}' +   /* one search icon, beside the CTA in both header states (user, 2026-12-25) */
  '@media (max-width:1279px){.hd-sbtn{margin-left:auto}.hd-sbtn + .hd-toggle{margin-left:0}}' +   /* burger range: search sits beside the burger, not the logo */
  /* panel - geometry and motion copied from .hd-mega */
  '.hs{position:absolute;top:calc(100% + 10px);left:50%;translate:-50% 0;width:min(1320px,calc(100% - 32px));clip-path:inset(0 0 100% 0 round 16px);visibility:hidden;transition:clip-path .5s cubic-bezier(.65,0,.35,1),visibility 0s .45s}' +
  '.hd.search-open .hs{clip-path:inset(0 0 0 0 round 16px);visibility:visible;transition:clip-path .5s cubic-bezier(.16,1,.3,1),visibility 0s}' +
  '.hs-card{display:flex;flex-direction:column;max-height:calc(100vh - 150px);max-height:calc(100dvh - 150px);border-radius:16px;background:var(--lift);color:var(--ink);padding:16px;box-shadow:0 30px 80px rgba(0,0,0,.25)}' +
  '.hs-scrim{position:fixed;inset:0;z-index:var(--z-overlay,40);background:rgba(0,0,0,.7);opacity:0;visibility:hidden;transition:opacity .5s cubic-bezier(.65,0,.35,1),visibility 0s .45s}' +
  '.hs-scrim.show{opacity:1;visibility:visible;transition:opacity .7s}' +
  /* field - design-system input fill (Depth) at B1 Lead size, borderless */
  '.hs-form{flex:none}' +
  '.hs-field{display:flex;align-items:center;gap:14px;height:72px;padding:0 14px 0 22px;border-radius:var(--r-lg);background:var(--depth);cursor:text}' +   /* no border, also on focus (the icon turns Royal Purple instead) */
  '.hs-ic{flex:none;width:24px;height:24px;color:var(--ink-48);transition:color .3s,scale .5s var(--e-out-strong)}' +
  '.hs-field:focus-within .hs-ic{color:var(--brand)}' +
  '.hs.busy .hs-ic{animation:hs-pulse .7s var(--e-sine) infinite alternate}' +
  '@keyframes hs-pulse{to{scale:.82;opacity:.55}}' +
  '.hs-input{flex:1;min-width:0;height:100%;padding:0;border:0;background:none;outline:none;color:var(--ink);font:400 20px/28px var(--f-sans);letter-spacing:0}' +
  '.hs-input::placeholder{color:var(--ink-48);opacity:1}' +
  '.hs-input::-webkit-search-cancel-button,.hs-input::-webkit-search-decoration{-webkit-appearance:none;appearance:none}' +
  '.hs-clear{flex:none;display:grid;place-items:center;width:32px;height:32px;border:0;border-radius:50%;background:var(--ink-8);color:var(--ink);cursor:pointer;opacity:0;scale:.6;pointer-events:none;transition:opacity .3s,scale .3s var(--e-out-strong),background-color .3s}' +
  '.hs-clear svg{width:14px;height:14px}' +
  '.hs-clear:hover{background:var(--light-blue)}' +
  '.hs.has-q .hs-clear{opacity:1;scale:1;pointer-events:auto}' +
  '.hs-close{flex:none;display:none;align-items:center;height:40px;padding:0 10px;border:0;border-radius:var(--r-md);background:none;color:var(--brand);font:600 15px/1 var(--f-sans);cursor:pointer}' +   /* phones: text button, so it never looks like the clear (×) button */
  '.hs-close:hover{background:var(--ink-4)}' +
  /* body */
  '.hs-body{min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:28px 8px 8px}' +
  '.hs-label{display:block;margin-bottom:14px;font-weight:600;font-size:13px;line-height:16px;letter-spacing:.12em;text-transform:uppercase;color:var(--ink-64)}' +
  '.hs-quick{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:32px}' +
  '.hs-chip{display:inline-flex;align-items:center;gap:6px;height:36px;padding:0 14px;border:0;border-radius:var(--r-md);background:var(--ink-4);color:var(--ink);font:600 14px/1 var(--f-sans);cursor:pointer;transition:background-color .3s,color .3s}' +
  '.hs-chip svg{width:14px;height:14px;color:var(--ink-48);transition:color .3s,translate .3s var(--e-out-strong)}' +
  '.hs-chip:hover{background:var(--light-blue);color:var(--brand)}' +
  '.hs-chip:hover svg{color:var(--brand);translate:2px -2px}' +
  /* suggestion cards - the mega menu feature card in miniature: photo + glass caption */
  '.hs-cards{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}' +
  '.hs-sc{position:relative;isolation:isolate;display:block;aspect-ratio:4/3;border-radius:var(--r-lg);overflow:hidden;color:#fff;background:var(--depth)}' +
  '.hs-sc img{position:absolute;inset:0;z-index:-2;width:100%;height:100%;object-fit:cover;transition:scale 1s cubic-bezier(.16,1,.3,1)}' +
  '.hs-sc::after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,rgba(37,18,55,0) 35%,rgba(37,18,55,.55))}' +
  '.hs-sc:hover img{scale:1.06}' +
  '.hs-sc .glass{position:absolute;left:12px;right:12px;bottom:12px;padding:14px 16px;border-radius:var(--r-md);background:var(--light-12);border:1px solid var(--light-16);backdrop-filter:blur(24px);-webkit-backdrop-filter:blur(24px)}' +
  '.hs-sc b{display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:17px;line-height:23px}' +
  '.hs-sc b svg{flex:none;width:16px;height:16px;transition:translate .5s var(--e-out-strong)}' +
  '.hs-sc:hover b svg{translate:4px 0}' +
  '.hs-sc .d{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;margin-top:4px;font-size:13px;line-height:19px;color:var(--light-88)}' +
  '.hs-sc:focus-visible,.hs-res a:focus-visible,.hs-all:focus-visible{outline:2px solid var(--brand);outline-offset:2px}' +
  /* staggered reveal on open (same timing as the mega links) */
  '.hs-anim{opacity:0;translate:0 16px;transition:opacity 0s .45s,translate 0s .45s}' +
  '.hd.search-open .hs-anim{opacity:1;translate:0 0;transition:opacity .5s var(--e-out-strong) calc(.18s + var(--k,0) * 45ms),translate .7s var(--e-out-strong) calc(.18s + var(--k,0) * 45ms)}' +
  /* results */
  '.hs-sugg[hidden],.hs-results[hidden],.hs-empty[hidden],.hs-foot[hidden]{display:none}' +
  '.hs-res-head{display:flex;justify-content:space-between;align-items:baseline;gap:16px}' +
  '.hs-res-head .hs-label{margin-bottom:10px}' +
  '.hs-list{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:2px}' +
  '.hs-res a{display:grid;grid-template-columns:112px minmax(0,1fr) 20px;align-items:center;gap:18px;padding:10px;border-radius:var(--r-lg);color:var(--ink);transition:background-color .3s var(--e-sine)}' +
  '.hs-res a:hover,.hs-res[aria-selected="true"] a{background:var(--ink-4)}' +
  '.hs-th{display:grid;place-items:center;aspect-ratio:16/9;border-radius:var(--r-sm);overflow:hidden;background:var(--violet-wash);color:var(--brand)}' +
  '.hs-th img{width:100%;height:100%;object-fit:cover}' +
  '.hs-th svg{width:24px;height:24px}' +
  '.hs-meta{display:flex;align-items:center;flex-wrap:wrap;gap:4px 10px;min-width:0;font-size:13px;line-height:18px;color:var(--ink-48)}' +
  '.hs-meta .m{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%}' +
  '.hs-tag{display:inline-flex;align-items:center;height:22px;padding:0 8px;border-radius:var(--r-sm);background:var(--light-blue);color:var(--brand);font-weight:600;font-size:11px;line-height:12px;letter-spacing:.12em;text-transform:uppercase;white-space:nowrap}' +
  '.hs-title{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;margin-top:6px;font-weight:600;font-size:17px;line-height:24px;letter-spacing:-.01em}' +
  '.hs-title mark{background:none;color:var(--brand);box-shadow:inset 0 -.32em 0 var(--light-blue)}' +
  '.hs-go{width:20px;height:20px;color:var(--brand);opacity:0;translate:-8px 0;transition:opacity .3s,translate .3s var(--e-out-strong)}' +
  '.hs-res a:hover .hs-go,.hs-res[aria-selected="true"] .hs-go{opacity:1;translate:0 0}' +
  '.hs-list.enter .hs-res{animation:hs-in .5s var(--e-out-strong) both;animation-delay:calc(var(--k) * 35ms)}' +
  '@keyframes hs-in{from{opacity:0;translate:0 10px}}' +
  '.hs-foot{margin-top:10px;padding:16px 10px 6px;border-top:1px solid var(--ink-8)}' +
  '.hs-all{position:relative;display:inline-flex;align-items:center;max-width:100%;padding:0 0 4px;border:0;background:none;overflow:hidden;white-space:nowrap;color:var(--brand);font:600 15px/20px var(--f-sans);cursor:pointer;transition:color .3s}' +
  '.hs-all::after{content:"";position:absolute;left:0;right:0;bottom:0;height:1px;background:currentColor;transition:transform .5s linear}' +
  '.hs-all:hover{color:var(--ink)}.hs-all:hover::after{transform:translateX(101%)}' +
  '.hs-all-txt{overflow:hidden;text-overflow:ellipsis}' +
  '.hs-empty{padding:28px 10px 12px;color:var(--ink-64)}' +
  '.hs-empty b{display:block;margin-bottom:6px;font-size:18px;line-height:26px;color:var(--ink)}' +
  '.hs-empty a{color:var(--brand);font-weight:600}' +
  '.hs-on .toc-fab{opacity:0!important;pointer-events:none!important}' +   /* floating page buttons stay under the overlay */
  '.hs-sr{position:absolute;width:1px;height:1px;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}' +
  /* tablet / phone */
  '@media (max-width:1023px){' +
    '.hs{width:calc(100% - 16px)}' +
    '.hs-card{max-height:calc(100vh - 96px);max-height:calc(100dvh - 96px);padding:12px}' +
    '.hs-close{display:inline-flex}' +
  '}' +
  '@media (max-width:1023px){.hs-cards{gap:12px}.hs-sc .d{display:none}.hs-sc b{font-size:15px;line-height:20px}}' +
  '@media (max-width:767px){' +
    '.hs-field{height:60px;gap:6px;padding:0 4px 0 12px}' +
    '.hs-ic{width:20px;height:20px}' +
    '.hs-body{padding:20px 4px 4px}' +
    '.hs-quick{margin-bottom:24px}' +
    '.hs-cards{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.hs-sc{aspect-ratio:1/1}.hs-sc .glass{left:8px;right:8px;bottom:8px;padding:10px 12px}.hs-sc b{font-size:15px;line-height:20px}.hs-sc .d{display:none}' +
    '.hs-res a{grid-template-columns:80px minmax(0,1fr);gap:12px;padding:8px}.hs-go{display:none}' +
    '.hs-title{font-size:16px;line-height:22px}' +
  '}' +
  '@media (prefers-reduced-motion:reduce){.hs,.hs-anim,.hs-list.enter .hs-res{transition:none!important;animation:none!important}}';

  var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);

  /* ---------- markup ---------- */
  var ICON = {
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    arrow: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>',
    out: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 11 11 5M6 5h5v5"/></svg>',
    cap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/></svg>',
    page: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/></svg>'
  };
  var SUGGEST = [
    { t: 'Chương trình Thạc sĩ', d: 'Bằng thạc sĩ quốc tế cho người đi làm, học tại Việt Nam hoặc du học.', u: 'Trang-chu/index.html#chuong-trinh', img: 'Trang-chu/assets/option-2/mentoring.webp' },
    { t: 'PSO Insight', d: 'Góc nhìn, phân tích và bài viết chuyên môn từ chuyên gia PSO.', u: 'Tieu-diem/index.html', img: 'Trang-chu/assets/option-2/writing.avif' },
    { t: 'Sự kiện', d: 'MBA Talk, webinar và hội thảo chuyên đề cùng chuyên gia và doanh nhân.', u: 'Su-kien/index.html', img: 'Trang-chu/assets/option-2/presenting.avif' },
    { t: 'Cẩm nang học thạc sĩ', d: 'Hướng dẫn chọn chương trình, chuẩn bị hồ sơ và lên lộ trình học thạc sĩ.', u: 'Cam-nang/index.html', img: 'Trang-chu/assets/option-2/advising.avif' }
  ];
  var QUICK = ['MBA', 'ACCA', 'Học bổng', 'IELTS', 'CEO MasterClass', 'AI'];
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };
  var abs = function (u) { return /^https?:/.test(u) ? u : ROOT + u; };

  var k = 0;
  var panel = document.createElement('div');
  panel.className = 'hs'; panel.id = 'hdSearch';
  panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-modal', 'true'); panel.setAttribute('aria-label', 'Tìm kiếm'); panel.setAttribute('aria-hidden', 'true');
  panel.innerHTML =
    '<div class="hs-card">' +
      '<form class="hs-form" role="search" action="#" novalidate>' +
        '<label class="hs-field">' + ICON.search.replace('<svg', '<svg class="hs-ic"') +
          '<span class="hs-sr">Tìm kiếm trên website PSO</span>' +
          '<input class="hs-input" id="hsInput" type="search" name="q" role="combobox" aria-expanded="false" aria-controls="hsList" aria-autocomplete="list" aria-describedby="hsHint" placeholder="Tìm chương trình, bài viết, sự kiện, giảng viên…" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search">' +
          '<button class="hs-clear" type="button" aria-label="Xoá nội dung tìm kiếm">' + ICON.close + '</button>' +
          '<button class="hs-close" type="button" aria-label="Đóng tìm kiếm">Huỷ</button>' +
        '</label>' +
        '<span class="hs-sr" id="hsHint">Dùng phím mũi tên lên xuống để chọn kết quả, Enter để mở, Esc để đóng.</span>' +
      '</form>' +
      '<div class="hs-body">' +
        '<div class="hs-sugg">' +
          '<span class="hs-label hs-anim" style="--k:' + (k++) + '">Tìm nhanh</span>' +
          '<div class="hs-quick">' + QUICK.map(function (q) { return '<button class="hs-chip hs-anim" type="button" style="--k:' + (k++) + '">' + esc(q) + ICON.out.replace('M5 11 11 5M6 5h5v5', 'M5 11 11 5M6 5h5v5') + '</button>'; }).join('') + '</div>' +
          '<span class="hs-label hs-anim" style="--k:' + (k++) + '">Gợi ý cho bạn</span>' +
          '<div class="hs-cards">' + SUGGEST.map(function (s) {
            return '<a class="hs-sc hs-anim" style="--k:' + (k++) + '" href="' + esc(abs(s.u)) + '"><img src="' + esc(abs(s.img)) + '" alt="" loading="lazy"><span class="glass"><b>' + esc(s.t) + ICON.arrow + '</b><span class="d">' + esc(s.d) + '</span></span></a>';
          }).join('') + '</div>' +
        '</div>' +
        '<div class="hs-results" hidden>' +
          '<div class="hs-res-head"><span class="hs-label" id="hsCount"></span></div>' +
          '<ul class="hs-list" id="hsList" role="listbox" aria-label="Kết quả tìm kiếm"></ul>' +
          '<div class="hs-empty" hidden></div>' +
          '<div class="hs-foot" hidden><button class="hs-all" type="button"><span class="hs-all-txt"></span></button></div>' +
        '</div>' +
      '</div>' +
      '<p class="hs-sr" aria-live="polite" id="hsLive"></p>' +
    '</div>';
  hd.appendChild(panel);
  var scrim = document.createElement('div'); scrim.className = 'hs-scrim'; scrim.setAttribute('aria-hidden', 'true');
  document.body.appendChild(scrim);

  /* header pill / mobile trigger, next to the menu toggle */
  var sbtn = document.createElement('button');
  sbtn.className = 'hd-sbtn'; sbtn.type = 'button'; sbtn.setAttribute('aria-label', 'Tìm kiếm'); sbtn.title = 'Tìm kiếm (Ctrl K)'; sbtn.innerHTML = ICON.search;
  hdMain.insertBefore(sbtn, hdMain.querySelector('.hd-toggle'));
  var triggers = [sbtn].concat([].slice.call(hd.querySelectorAll('.hd-utils .tool[aria-label="Tìm kiếm"]')));
  triggers.forEach(function (b) {
    b.setAttribute('aria-haspopup', 'dialog'); b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-controls', 'hdSearch');
    if (!b.title) b.title = 'Tìm kiếm (Ctrl K)';
    b.addEventListener('click', function () { isOpen ? close(true) : open(b); });
    b.addEventListener('pointerenter', load); b.addEventListener('focus', load);
  });

  var input = panel.querySelector('.hs-input'), phone = matchMedia('(max-width:767px)');
  var setPh = function () { input.placeholder = phone.matches ? 'Tìm trên PSO…' : 'Tìm chương trình, bài viết, sự kiện, giảng viên…'; };   // short on phones so it is never cut
  var _i = 0; sugg = panel.querySelector('.hs-sugg'), results = panel.querySelector('.hs-results');
  var list = panel.querySelector('.hs-list'), count = panel.querySelector('#hsCount'), empty = panel.querySelector('.hs-empty');
  var all = panel.querySelector('.hs-all'), foot = panel.querySelector('.hs-foot'), allTxt = panel.querySelector('.hs-all-txt'), live = panel.querySelector('#hsLive');
  setPh(); phone.addEventListener('change', setPh);

  /* ---------- index (lazy) ---------- */
  var INDEX = null, loading = false;
  function norm(s) {   // one output char per input char, so match positions map straight back onto the title
    var o = ''; s = String(s);
    for (var i = 0; i < s.length; i++) {
      var c = s[i], n = c.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().charAt(0) || c;
      o += n === 'đ' ? 'd' : n;
    }
    return o;
  }
  function load() {
    if (INDEX || loading) return; loading = true;
    var sc = document.createElement('script'); sc.src = ROOT + 'assets/search/index.js'; sc.async = true;
    sc.onload = function () {
      INDEX = (window.PSO_SEARCH || []).map(function (e, i) { e._i = i; e._t = norm(e.t); e._x = norm(e.x + ' ' + e.m + ' ' + e.ty); return e; });
      panel.classList.remove('busy'); if (input.value.trim()) search();
    };
    sc.onerror = function () { loading = false; panel.classList.remove('busy'); };
    document.head.appendChild(sc);
  }

  /* ---------- ranking ---------- */
  var TYPE_W = { 'Chương trình': 30, 'Trang': 18, 'Giảng viên': 4, 'Cẩm nang': 2 };
  var isWordStart = function (s, i) { return i === 0 || /[^a-z0-9]/.test(s[i - 1]); };
  function wordAt(s, tok) {   // first match that starts a word ("si" finds "sĩ", not the middle of "Rising")
    var i = -1;
    while ((i = s.indexOf(tok, i + 1)) > -1) if (isWordStart(s, i)) return i;
    return -1;
  }
  function score(e, toks, phrase) {
    var s = 0, inTitle = 0;
    for (var j = 0; j < toks.length; j++) {
      if (wordAt(e._t, toks[j]) > -1) { s += 12; inTitle++; }
      else if (wordAt(e._x, toks[j]) > -1) s += 2;
      else return 0;                                              // every word must match somewhere
    }
    if (toks.length > 1 && e._t.indexOf(phrase) > -1) s += 10;
    if (e._t.indexOf(phrase) === 0) s += 8;
    if (e._t === phrase) s += 20;
    var w = TYPE_W[e.ty] || 0;
    return s + (inTitle ? w : w / 6);
  }
  function highlight(t, toks) {
    var nt = norm(t), marks = [];
    toks.forEach(function (tok) { var i = -1; while ((i = nt.indexOf(tok, i + 1)) > -1) if (isWordStart(nt, i)) marks.push([i, i + tok.length]); });
    if (!marks.length) return esc(t);
    marks.sort(function (a, b) { return a[0] - b[0]; });
    var out = '', pos = 0, cur = null;
    marks.forEach(function (m) { if (cur && m[0] <= cur[1]) cur[1] = Math.max(cur[1], m[1]); else { if (cur) { out += esc(t.slice(pos, cur[0])) + '<mark>' + esc(t.slice(cur[0], cur[1])) + '</mark>'; pos = cur[1]; } cur = m.slice(); } });
    out += esc(t.slice(pos, cur[0])) + '<mark>' + esc(t.slice(cur[0], cur[1])) + '</mark>' + esc(t.slice(cur[1]));
    return out;
  }

  /* ---------- render ---------- */
  var active = -1, items = [], mode = 'sugg', lastQ = '';
  function setMode(m) {
    if (m === mode) return; mode = m;
    sugg.hidden = m !== 'sugg'; results.hidden = m === 'sugg';
    input.setAttribute('aria-expanded', m === 'results' && items.length ? 'true' : 'false');
  }
  function search() {
    var q = input.value.trim();
    panel.classList.toggle('has-q', !!input.value);
    if (!q) { setMode('sugg'); setActive(-1); live.textContent = ''; lastQ = ''; return; }
    var first = mode === 'sugg';
    setMode('results');
    if (!INDEX) { load(); panel.classList.add('busy'); count.textContent = 'Đang tải…'; list.innerHTML = ''; empty.hidden = foot.hidden = true; return; }
    var nq = norm(q).replace(/\s+/g, ' '), toks = nq.split(' ').filter(Boolean);
    var hits = [];
    INDEX.forEach(function (e) { var s = score(e, toks, nq); if (s) hits.push([s, e]); });
    hits.sort(function (a, b) { return b[0] - a[0] || a[1]._i - b[1]._i; });
    if (hits.length) { var floor = hits[0][0] * .3; hits = hits.filter(function (h) { return h[0] >= floor; }); }   // drop words scattered across unrelated text
    var top = hits.slice(0, 5).map(function (h) { return h[1]; });
    items = top; active = -1; input.removeAttribute('aria-activedescendant');
    count.textContent = hits.length ? hits.length + ' kết quả' : '';
    list.innerHTML = top.map(function (e, i) {
      var ext = /^https?:/.test(e.u), th = e.img ? '<img src="' + esc(abs(e.img)) + '" alt="" loading="lazy">' : (e.ty === 'Chương trình' ? ICON.cap : ICON.page);
      return '<li class="hs-res" id="hsOpt' + i + '" role="option" aria-selected="false" style="--k:' + i + '">' +
        '<a href="' + esc(abs(e.u)) + '" tabindex="-1"' + (ext ? ' target="_blank" rel="noopener"' : '') + '>' +
        '<span class="hs-th">' + th + '</span>' +
        '<span><span class="hs-meta"><span class="hs-tag">' + esc(e.ty) + '</span>' + (e.m ? '<span class="m">' + esc(e.m) + '</span>' : '') + '</span>' +
        '<span class="hs-title">' + highlight(e.t, toks) + '</span></span>' +
        (ext ? ICON.out : ICON.arrow).replace('<svg', '<svg class="hs-go"') + '</a></li>';
    }).join('');
    if (first || q.length < lastQ.length - 2) { list.classList.remove('enter'); void list.offsetWidth; if (!reduce) list.classList.add('enter'); }
    lastQ = q;
    empty.hidden = !!top.length;
    if (!top.length) empty.innerHTML = '<b>Không tìm thấy kết quả cho “' + esc(q) + '”</b>Thử từ khóa ngắn hơn hoặc khác, ví dụ “MBA”, “ACCA”, “học bổng”. Hoặc <a href="' + esc(abs('Lien-he/index.html')) + '">liên hệ đội ngũ tư vấn PSO</a>.';
    foot.hidden = !top.length; allTxt.textContent = 'Xem tất cả kết quả cho “' + q + '”';
    input.setAttribute('aria-expanded', top.length ? 'true' : 'false');
    live.textContent = top.length ? hits.length + ' kết quả' : 'Không có kết quả';
  }
  function setActive(i) {
    var lis = list.querySelectorAll('.hs-res');
    active = i;
    lis.forEach(function (li, j) { li.setAttribute('aria-selected', j === i ? 'true' : 'false'); });
    if (i > -1 && lis[i]) { input.setAttribute('aria-activedescendant', lis[i].id); lis[i].scrollIntoView({ block: 'nearest' }); }
    else input.removeAttribute('aria-activedescendant');
  }
  function goAll() {   // full results page, same query
    location.href = ROOT + 'Tim-kiem/index.html?q=' + encodeURIComponent(input.value.trim());
  }

  var t;
  input.addEventListener('input', function () { clearTimeout(t); panel.classList.toggle('has-q', !!input.value); t = setTimeout(search, input.value.trim() ? 90 : 0); });
  input.addEventListener('keydown', function (e) {
    var n = list.querySelectorAll('.hs-res').length;
    if (e.key === 'ArrowDown' && mode === 'results' && n) { e.preventDefault(); setActive(active < n - 1 ? active + 1 : 0); }
    else if (e.key === 'ArrowUp' && mode === 'results' && n) { e.preventDefault(); setActive(active > 0 ? active - 1 : n - 1); }
    else if (e.key === 'Enter') {
      e.preventDefault();
      if (active > -1) { var a = list.querySelectorAll('.hs-res a')[active]; if (a) a.click(); }
      else if (input.value.trim() && items.length) goAll();
    }
  });
  panel.querySelector('.hs-form').addEventListener('submit', function (e) { e.preventDefault(); });
  panel.querySelector('.hs-clear').addEventListener('click', function () { input.value = ''; search(); input.focus(); });
  panel.querySelector('.hs-close').addEventListener('click', function () { close(true); });
  panel.querySelectorAll('.hs-chip').forEach(function (c) { c.addEventListener('click', function () { input.value = c.textContent; search(); input.focus(); }); });
  list.addEventListener('mousemove', function (e) { var li = e.target.closest('.hs-res'); if (li) { var i = [].indexOf.call(list.children, li); if (i !== active) setActive(i); } });
  all.addEventListener('click', goAll);
  panel.addEventListener('click', function (e) { var a = e.target.closest('a[href]'); if (a && a.target !== '_blank') close(false); });   // same-page anchors need the scroll lock lifted

  /* ---------- open / close ---------- */
  var isOpen = false, lastTrigger = null, padR = '';
  function lock(on) {
    var b = document.body;
    if (on) { var sw = innerWidth - document.documentElement.clientWidth; padR = b.style.paddingRight; b.style.overflow = 'hidden'; if (sw > 0) b.style.paddingRight = sw + 'px'; }
    else { b.style.overflow = ''; b.style.paddingRight = padR; }
  }
  function open(from) {
    if (isOpen) return;
    // close the mega menu / mobile sheet first (the page's own Escape handler does both)
    if (hd.classList.contains('mega-open') || hd.classList.contains('menu-open')) document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    isOpen = true; lastTrigger = from || document.activeElement; load();
    hd.classList.add('search-open'); document.documentElement.classList.add('hs-on'); panel.removeAttribute('aria-hidden'); scrim.classList.add('show'); lock(true);
    triggers.forEach(function (b) { b.setAttribute('aria-expanded', 'true'); });
    void panel.offsetHeight;                                       // visibility flips now, so focus() works inside the user's tap (iOS keyboard)
    input.focus({ preventScroll: true });
    if (input.value) input.select();
  }
  function close(restore) {
    if (!isOpen) return;
    isOpen = false;
    hd.classList.remove('search-open'); document.documentElement.classList.remove('hs-on'); panel.setAttribute('aria-hidden', 'true'); scrim.classList.remove('show'); lock(false);
    triggers.forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
    setActive(-1);
    if (restore && lastTrigger && lastTrigger.offsetParent) lastTrigger.focus({ preventScroll: true }); else if (panel.contains(document.activeElement)) document.activeElement.blur();
  }
  scrim.addEventListener('click', function () { close(true); });
  // the mega menu or mobile sheet takes over: hide the panel
  hd.querySelectorAll('.menu-item').forEach(function (it) { it.addEventListener('mouseenter', function () { if (matchMedia('(min-width:1280px)').matches) close(false); }); });
  hd.querySelectorAll('.menu-btn, .hd-toggle').forEach(function (b) { b.addEventListener('click', function () { close(false); }); });

  document.addEventListener('keydown', function (e) {
    if (isOpen && e.key === 'Escape' && e.isTrusted) { e.preventDefault(); close(true); return; }
    if (isOpen && e.key === 'Tab') {                               // keep focus inside the panel
      var f = [].filter.call(panel.querySelectorAll('input, button, a[href]:not([tabindex="-1"])'), function (el) { return el.offsetParent && !el.disabled && getComputedStyle(el).visibility !== 'hidden' && !el.closest('[hidden]'); });
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      return;
    }
    var typing = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable;
    if (!isOpen && ((e.key === '/' && !typing) || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k'))) { e.preventDefault(); open(null); }
  });
})();
