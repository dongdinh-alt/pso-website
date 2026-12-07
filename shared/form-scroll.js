/* =====================================================================
   FORM SCROLL (shared, 2026-12-01)
   CTAs that jump to a form (#tu-van, #dang-ky, #hop-tac or any section holding a <form>)
   land with the WHOLE form on screen, below the sticky header:
   - form shorter than the free viewport → centred in it; taller → its top sits under the header
   - homepage #tu-van (scroll-pinned framed reveal) → scrolls to the point where the form has
     fully slid in, not to the section top
   - re-checks once the scroll settles, in case lazy images / reveals moved the layout
   Also fixes arriving from another page with the hash (e.g. header "Đăng ký tư vấn").
   + SNAP: scrolling past 5% of a pinned framed-reveal form glides on to 100% (see bottom).
   ===================================================================== */
(function () {
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var IDS = ['tu-van', 'dang-ky', 'hop-tac'];

  function isFormTarget(el) { return !!el && (IDS.indexOf(el.id) > -1 || !!el.querySelector('form')); }
  function headerBottom() {
    var h = document.querySelector('.hd-row') || document.querySelector('.hd');
    if (!h) return 0;
    var b = h.getBoundingClientRect().bottom;
    return b > 0 && b < 160 ? b : 0;
  }
  function targetY(el) {
    var vh = innerHeight;
    if (el.classList.contains('fsec') && el.offsetHeight > vh * 1.2) {   // homepage pinned reveal: form fully in at p ≈ .67
      var top = el.getBoundingClientRect().top + scrollY, span = el.offsetHeight - vh, lead = vh * .8;
      return top - (lead - .74 * (lead + span));
    }
    var f = el.querySelector('form') || el, r = f.getBoundingClientRect();
    var off = Math.max(headerBottom(), 0) + 16, avail = vh - off - 16, y = r.top + scrollY;
    return r.height <= avail ? y - off - (avail - r.height) / 2 : y - off;
  }
  function jump(y) {   // bypass html{scroll-behavior:smooth}
    var html = document.documentElement, prev = html.style.scrollBehavior;
    html.style.scrollBehavior = 'auto'; scrollTo(0, y); html.style.scrollBehavior = prev;
  }
  var timer;
  function go(el, smooth) {
    var y = Math.max(0, targetY(el));
    if (smooth && !reduce) scrollTo({ top: y, behavior: 'smooth' }); else jump(y);
    clearTimeout(timer);
    var last = -1, n = 0;
    (function settle() {
      timer = setTimeout(function () {
        if (Math.abs(scrollY - last) < 1) {   // scroll finished: correct for any layout shift
          var y2 = Math.max(0, targetY(el));
          if (Math.abs(y2 - scrollY) > 4) { if (smooth && !reduce) scrollTo({ top: y2, behavior: 'smooth' }); else jump(y2); }
          return;
        }
        last = scrollY; if (++n < 60) settle();
      }, 90);
    })();
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="#"]');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    var u = new URL(a.href, location.href);
    if (u.pathname !== location.pathname || !u.hash) return;
    var el = document.getElementById(decodeURIComponent(u.hash.slice(1)));
    if (!isFormTarget(el)) return;
    e.preventDefault();
    if (history.replaceState) history.replaceState(null, '', u.hash);
    go(el, true);
  });

  function fromHash() {
    var el = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (isFormTarget(el)) go(el, false);
  }
  if (document.readyState === 'complete') setTimeout(fromHash, 60);
  else addEventListener('load', function () { setTimeout(fromHash, 60); });

  /* ---------- SNAP (user, 2026-12-02, site-wide): scroll-pinned framed-reveal forms (.fsec)
     Scrolling down past 5% of the reveal (user, 2026-12-04; was 25%) glides on its own to 100% (form fully in, same point
     as the CTA target above). Re-arms once the reader scrolls back above the start. Any upward wheel,
     touch or key cancels the glide. Desktop only (the reveal is desktop only); off for reduced motion. */
  var desk = matchMedia('(min-width: 1024px)');
  var secs = Array.prototype.slice.call(document.querySelectorAll('.fsec'));
  if (!secs.length || reduce) return;
  var lastY = scrollY, anim = null, armed = secs.map(function () { return true; });
  function prog(el) {
    var vh = innerHeight, r = el.getBoundingClientRect(), span = el.offsetHeight - vh, lead = vh * .8;
    return (lead - r.top) / (lead + span);
  }
  var html = document.documentElement, prev = '';
  function stop() { if (anim) { cancelAnimationFrame(anim); anim = null; html.style.scrollBehavior = prev; } }   // an interrupted glide gives smooth anchor scrolling back
  function glide(y) {
    stop();
    var y0 = scrollY, d = y - y0, t0 = null, dur = Math.min(900, Math.max(450, Math.abs(d) * 1.1));
    prev = html.style.scrollBehavior;
    html.style.scrollBehavior = 'auto';
    (function step(t) {
      if (!t0) t0 = t;
      var k = Math.min(1, (t - t0) / dur), e = k;   // linear - no easing (user, 2026-12-02)
      scrollTo(0, y0 + d * e);
      if (k < 1) anim = requestAnimationFrame(step);
      else { anim = null; html.style.scrollBehavior = prev; }
    })(performance.now());
  }
  addEventListener('wheel', function (e) { if (anim && e.deltaY < 0) stop(); }, { passive: true });
  addEventListener('touchstart', stop, { passive: true });
  addEventListener('keydown', function (e) { if (/Arrow|Page|Home|End| /.test(e.key)) stop(); });
  addEventListener('scroll', function () {
    var y = scrollY, down = y > lastY; lastY = y;
    if (anim || !desk.matches) return;
    secs.forEach(function (el, i) {
      if (el.offsetHeight <= innerHeight * 1.2) return;   // not a pinned reveal
      var p = prog(el);
      if (p < .01) armed[i] = true;
      if (armed[i] && down && p >= .05 && p < .72) { armed[i] = false; glide(Math.max(0, targetY(el))); }
    });
  }, { passive: true });
})();
