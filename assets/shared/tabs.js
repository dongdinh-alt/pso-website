/* =====================================================================
   UNDERLINE TABS - sliding Lift indicator (shared)
   One white rounded "button" glides to the selected tab, 8px above the 1px --ink-8 divider
   (it never touches the divider). Works with any [role="tablist"] of .tab buttons: it follows
   aria-selected="true" (or .is-current), so each page keeps its own tab logic.
   Without this script the selected tab still shows a static Lift fill (page CSS fallback).
   ===================================================================== */
(function () {
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var st = document.createElement('style');
  st.textContent =
    '.tabs-ind{position:relative}' +
    '.tab-ind{position:absolute;left:0;top:0;width:0;height:0;border-radius:var(--r-md);background:var(--lift);box-shadow:0 1px 2px rgba(37,18,55,.06),0 2px 6px rgba(37,18,55,.08);pointer-events:none;opacity:0;' +
      'transition:translate .5s var(--e-out-strong),width .5s var(--e-out-strong),height .3s var(--e-out-strong),opacity .3s}' +
    '.tabs-ind .tab{position:relative;z-index:1}' +
    '.tabs-ind .tab[aria-selected="true"],.tabs-ind .tab.is-current{background:none}';
  document.head.appendChild(st);

  document.querySelectorAll('[role="tablist"], [data-tab-ind]').forEach(function (list) {   /* [data-tab-ind]: a section menu of links (programme pages) */
    if (!list.querySelector('.tab')) return;
    list.classList.add('tabs-ind');
    var ind = document.createElement('span');
    ind.className = 'tab-ind'; ind.setAttribute('aria-hidden', 'true');
    list.insertBefore(ind, list.firstChild);
    function place(anim) {
      var t = list.querySelector('.tab[aria-selected="true"], .tab.is-current');
      if (!t || !t.offsetWidth) { ind.style.opacity = 0; return; }
      var jump = !anim || reduce || ind.style.opacity !== '1';
      if (jump) ind.style.transition = 'none';
      ind.style.width = t.offsetWidth + 'px'; ind.style.height = t.offsetHeight + 'px';
      ind.style.translate = t.offsetLeft + 'px ' + t.offsetTop + 'px';
      ind.style.opacity = 1;
      if (jump) { void ind.offsetWidth; ind.style.transition = ''; }
    }
    place(false);
    new MutationObserver(function () { place(true); }).observe(list, { subtree: true, attributes: true, attributeFilter: ['aria-selected', 'class'] });
    addEventListener('resize', function () { place(false); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { place(false); });
  });
})();
