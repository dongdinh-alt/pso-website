/* Mega menu: one photo per menu item (user, 2026-12-25).
   Hover or focus an item → the feature card fades to that item's photo; leaving the panel → back to the group photo.
   To change a photo: replace the file in assets/mega/ (landscape, about 1300 x 702, subject in the upper half).
   To add an item: put its photo in assets/mega/ and add a line below: 'page folder': 'file name'.
   An item without a line keeps the group photo. */
(function () {
  var MAP = {
    /* Thạc sĩ Quốc tế */
    'Chuong-trinh/MBA-Talent': 'mba-talent.webp',
    'Chuong-trinh/PSO-MBA': 'pso-mba.webp',
    'Chuong-trinh/PSO-Global': 'pso-global.webp',
    'Chuong-trinh/Western-MBA': 'western-mba.webp',
    /* Đào tạo ngắn hạn */
    'Dao-tao-ngan-han/CEO-MasterClass': 'ceo-masterclass.webp',
    'Dao-tao-ngan-han/Marketing-Leadership-MasterClass': 'marketing-leadership.webp',
    'Dao-tao-ngan-han/AI-Transformation': 'ai-transformation.webp',
    'Dao-tao-ngan-han/AI-Mastery-for-Work': 'ai-mastery.webp',
    /* PSO Certificate */
    'Chung-chi/ACEEP': 'aceep.webp',
    'Chung-chi/ACCA': 'acca.webp',
    'Chung-chi/ACCA-Applied-Knowledge': 'acca-applied-knowledge.webp',
    'Chung-chi/ACCA-Applied-Skills': 'acca-applied-skills.webp',
    'Chung-chi/CIM': 'cim.webp',
    'Chung-chi/CIM-Level-4': 'cim-level-4.webp',
    'Chung-chi/CIMA': 'cima.webp',
    'Chung-chi/CIMA-CGMA': 'cima-cgma.webp',
    /* Cộng đồng */
    'Tieu-diem': 'pso-insight.webp',
    'PSO-Connect': 'pso-connect.webp',
    'Su-kien': 'su-kien.webp',
    'Tin-tuc': 'tin-tuc.webp',
    'Cau-chuyen-hoc-vien': 'cau-chuyen.webp',
    'Cam-nang': 'cam-nang.webp',
    /* Về PSO */
    'Ve-PSO': 've-pso.webp',
    'Doi-tac': 'doi-tac.webp',
    'Giang-vien': 'giang-vien.webp',
    'Vay-hoc-thac-si': 'vay-hoc-thac-si.webp',
    'Lien-he': 'lien-he.webp'
  };
  var BASE = document.currentScript.src.replace(/shared\/mega-images\.js.*$/, 'mega/');
  var keys = Object.keys(MAP).sort(function (a, b) { return b.length - a.length; });
  function fileFor(a) {
    var path = a.pathname;
    for (var i = 0; i < keys.length; i++) if (path.indexOf('/' + keys[i] + '/') > -1 || path.slice(-keys[i].length - 1) === '/' + keys[i]) return MAP[keys[i]];
    return '';
  }

  var css = document.createElement('style');
  css.textContent = '.mega-feat img.mf-img{opacity:0;transition:none}' +
    '.hd.mega-open .mega-feat img.mf-img{scale:1;transition:none}' +
    '.hd.mega-open .mega-feat img.mf-img.on{opacity:1;transition:opacity .5s var(--e-sine)}' +
    '.hd.mega-open .mega-feat img.mf-img.out{transition:opacity .5s var(--e-sine)}' +
    /* keeps the white caption readable on bright photos; only the area behind the glass is darkened */
    '.mega-feat .glass{backdrop-filter:blur(24px) brightness(.42);-webkit-backdrop-filter:blur(24px) brightness(.42)}' +
    '@media (prefers-reduced-motion:reduce){.hd.mega-open .mega-feat img.mf-img{transition:none!important}}';
  document.head.appendChild(css);

  document.querySelectorAll('.mega-pane').forEach(function (pane) {
    var card = pane.querySelector('.mega-feat'), glass = card && card.querySelector('.glass');
    if (!glass) return;
    var imgs = {}, cur = '', timer;
    function get(f) {
      if (!imgs[f]) {
        var im = imgs[f] = new Image();
        im.className = 'mf-img'; im.alt = ''; im.decoding = 'async'; im.src = BASE + f;
        card.insertBefore(im, glass);
      }
      return imgs[f];
    }
    function each(fn) { Object.keys(imgs).forEach(function (k) { fn(imgs[k]); }); }
    function show(f) {
      if (f === cur) return;
      cur = f; clearTimeout(timer);
      if (!f) { each(function (o) { o.classList.add('out'); o.classList.remove('on'); }); return; }   // back to the group photo
      var im = get(f);
      var go = function () {
        if (cur !== f) return;
        im.classList.remove('on', 'out');
        card.insertBefore(im, glass);   // on top of the photo it replaces, so the group photo never flashes through
        void im.offsetWidth;
        im.classList.add('on');
        timer = setTimeout(function () { each(function (o) { if (o !== im) o.classList.remove('on', 'out'); }); }, 520);
      };
      if (im.complete && im.naturalWidth) go();
      else { im.onload = go; im.onerror = function () { if (cur === f) { cur = ''; show(''); } }; }
    }
    var ready = false;
    function preload() {   // the panel's photos load once, when it is first used with a pointer or keyboard
      if (ready || !card.offsetParent) return; ready = true;
      pane.querySelectorAll('.mega-col a').forEach(function (a) { var f = fileFor(a); if (f) get(f); });
    }
    pane.addEventListener('mouseenter', preload);
    pane.querySelectorAll('.mega-col a').forEach(function (a) {
      var on = function () { if (!card.offsetParent) return; preload(); show(fileFor(a)); };
      a.addEventListener('mouseenter', on); a.addEventListener('focus', on);
    });
    pane.addEventListener('mouseleave', function () { show(''); });
  });
})();
