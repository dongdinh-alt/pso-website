/* <talent-pattern> - MBA Talent sub-brand pattern (replaces the PSO fluted pattern on MBA Talent pages).
   Source artwork: assets/pattern/pattern 2.svg (Talent brand). A tessellation of solid chevrons in columns; every other
   column is shifted up half a step, so the chevrons interlock with small diamond gaps. All chevrons are one colour
   (Talent Navy by default), except exactly one in Talent Red in the top row.
   Geometry from the artwork (cell width W = 91.15): shoulder 0.2796 W, band thickness 0.4789 W, row pitch 0.9578 W.

   Attributes (all optional):
     cell   chevron width in px (default 40)
     color  chevron fill; falls back to the CSS custom property --tp-fill, then #082963 (Talent Navy)
     red    the single red chevron (default #ed1c24; red="none" to drop it)
     red-at the red chevron's column as a share of the width, 0..1 (default .75 - inside the unmasked side of a .pat-corner)
   Redraws on resize. Decorative: give it aria-hidden="true". */
(function () {
  if (customElements.get('talent-pattern')) return;
  var NS = 'http://www.w3.org/2000/svg';

  class TalentPattern extends HTMLElement {
    connectedCallback() {
      if (!this.style.display) this.style.display = 'block';
      this._ro = new ResizeObserver(() => this.draw());
      this._ro.observe(this);
      this.draw();
    }
    disconnectedCallback() { if (this._ro) this._ro.disconnect(); }
    draw() {
      var w = Math.round(this.clientWidth), h = Math.round(this.clientHeight);
      if (!w || !h || (w === this._w && h === this._h)) return;
      this._w = w; this._h = h;
      var W = parseFloat(this.getAttribute('cell')) || 40;
      var fill = this.getAttribute('color') || getComputedStyle(this).getPropertyValue('--tp-fill').trim() || '#082963';
      var red = this.getAttribute('red') || '#ed1c24';
      var s = W * 25.49 / 91.15, t = W * 43.65 / 91.15, pitch = 2 * t;   // shoulder, band thickness, row pitch
      var svg = document.createElementNS(NS, 'svg');
      svg.setAttribute('width', w); svg.setAttribute('height', h); svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
      svg.style.cssText = 'display:block;width:100%;height:100%';
      var g = document.createElementNS(NS, 'g'); g.setAttribute('fill', fill);
      var cols = Math.ceil(w / W) + 1, rows = Math.ceil(h / pitch) + 2, redDone = red === 'none', redPath = null;
      var at = parseFloat(this.getAttribute('red-at')); if (isNaN(at)) at = .75;
      var redCol = Math.max(0, Math.min(Math.floor(w / W) - 1, Math.round(w * at / W - .5)));
      for (var c = 0; c < cols; c++) {
        var x = c * W, off = (c % 2 ? 0 : t) - pitch;   // even columns sit half a step lower, as in the artwork
        for (var r = 0; r < rows; r++) {
          var y = off + r * pitch;
          var d = 'M' + f(x + W) + ' ' + f(y + s) + 'V' + f(y + s + t) + 'L' + f(x + W / 2) + ' ' + f(y + t) + 'L' + f(x) + ' ' + f(y + s + t) +
                  'V' + f(y + s) + 'L' + f(x + W / 2) + ' ' + f(y) + 'Z';
          var p = document.createElementNS(NS, 'path'); p.setAttribute('d', d);
          // one red chevron: the first fully visible one in the chosen column
          if (!redDone && c === redCol && y >= t * .6 && y + s + t <= h) { p.setAttribute('fill', red); redDone = true; redPath = p; continue; }
          g.appendChild(p);
        }
      }
      svg.appendChild(g); if (redPath) svg.appendChild(redPath);
      this.replaceChildren(svg);
      function f(n) { return n.toFixed(2); }
    }
  }
  customElements.define('talent-pattern', TalentPattern);
})();
