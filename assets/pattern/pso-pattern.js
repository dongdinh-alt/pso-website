/*!
 * PSO Pattern - "fluted light" generator
 * Rebuilds the PSO brand pattern (pattern.svg) as resolution-independent SVG.
 * No dependencies.
 *
 * Construction (measured from pattern.svg):
 *   - N flutes laid left → right. Each flute is a rect filled with a radial glow
 *     anchored on its left edge: narrow horizontally (0.8 × flute width),
 *     tall vertically (½ flute height).
 *   - Flute width, pitch, height and opacity taper linearly across the set
 *     (last flute = 40% width/height, 0% opacity).
 *   - Each glow's vertical centre is shifted along an S-curve: up for the first
 *     third, crossing centre around 60%, down at the end. `shift` scales it.
 *
 * Usage
 *   <script src="pso-pattern.js"></script>
 *   <pso-pattern variant="purple"></pso-pattern>               // fills its box, re-renders on resize
 *   <pso-pattern variant="black" shift="1.5" shift-curve="wave"></pso-pattern>
 *   <pso-pattern base="#260841" light="#A570E5"></pso-pattern>  // custom colours
 *   PSOPattern.svg({ variant: 'white', width: 1920, height: 1080 })  // → SVG string
 *   PSOPattern.dataURL({...}) / PSOPattern.toPNG({...}, 2)
 *
 * Entrance (optional, plays once when the element scrolls into view)
 *   <pso-pattern entrance></pso-pattern>                 // starts on the rising diagonal ('rise')
 *   <pso-pattern entrance entrance-from="diagonal"></pso-pattern>   // same-direction diagonal (subtler)
 *   1. Open - flutes appear left → right on the start curve: opacity 0 → 1, scaleY .35 → 1
 *      (.9s power2.out, stagger .06s)
 *   2. Settle - once all are shown, flutes glide to their final shift curve
 *      (1.2s power2.inOut, stagger .03s, after a .15s pause)
 *   Respects prefers-reduced-motion. el.replay() re-runs it.
 *   CSS vars: --psop-dur, --psop-stagger, --psop-pause, --psop-shift-dur.
 *
 * Hover (optional, pointer devices only)
 *   <pso-pattern interactive></pso-pattern>
 *   Flutes near the pointer lean their glow toward it (30% of the distance) and stretch
 *   up to 12% taller, with a Gaussian falloff across the width; they ease back on leave
 *   (.7s power2.out). Listens on the parent element, so content laid over the pattern
 *   still triggers it.
 */
(function (global) {
  'use strict';

  /* Brand colours (colors.pdf) */
  var COLORS = {
    royalPurple: '#4E2A84',
    deepPurple: '#260841',
    periwinkle: '#7473C0',
    lavender: '#9EADE5',
    lightBlue: '#DEE5FF',
    springViolet: '#C9ACE2',
    black: '#000000',
    white: '#FFFFFF'
  };

  var VARIANTS = {
    purple: { base: COLORS.royalPurple, light: '#A570E5', lightOpacity: 1 },   // default (pattern.svg)
    black:  { base: COLORS.black,       light: COLORS.white, lightOpacity: 0.7 }, // monotone
    white:  { base: COLORS.white,       light: COLORS.black, lightOpacity: 0.16 } // monotone
  };

  /* Vertical shift of each glow centre, as a fraction of height, sampled from
     pattern.svg (14 flutes, k = 0 → 1). */
  var BRAND_SHIFT = [0.002, -0.070, -0.114, -0.134, -0.134, -0.117, -0.088,
                     -0.050, -0.007, 0.037, 0.077, 0.111, 0.134, 0.143];

  var CURVES = {
    brand: function (k) {
      var p = k * (BRAND_SHIFT.length - 1), i = Math.min(Math.floor(p), BRAND_SHIFT.length - 2), f = p - i;
      return BRAND_SHIFT[i] + (BRAND_SHIFT[i + 1] - BRAND_SHIFT[i]) * f;
    },
    wave: function (k) { return -0.14 * Math.sin(2 * Math.PI * k); },
    arc: function (k) { return -0.14 * Math.sin(Math.PI * k); },
    diagonal: function (k) { return 0.14 * (2 * k - 1); },
    rise: function (k) { return 0.14 * (1 - 2 * k); }       // opposite diagonal (low left → high right)
  };

  /* Glow alpha ramp, from pattern.svg */
  var STOPS = [[0, 1], [0.09, 0.92], [0.24, 0.72], [0.38, 0.5], [0.52, 0.32],
               [0.65, 0.18], [0.78, 0.08], [0.9, 0.02], [1, 0]];

  var DEFAULTS = {
    variant: 'purple',
    width: 1440,
    height: 810,
    stripes: 14,          // flute count
    reach: 'auto',        // share of width the flutes cover; auto = 1 for portrait/square, less for landscape
    taper: 0.6,           // how much flutes shrink left → right (0 = none, 0.6 = brand)
    falloff: 1,           // opacity curve across flutes (1 = linear, as in brand)
    edge: 0.8,            // glow width as a share of flute width
    spread: 1,            // glow height as a share of flute height
    shift: 1,             // vertical shift amount (0 = aligned, 1 = brand, negative = mirrored)
    shiftCurve: 'brand',  // brand | wave | arc | diagonal
    originY: 0.5,         // vertical centre of the set (0 = top, 1 = bottom)
    flip: false,          // light from the right edge
    intensity: 1
  };

  var uid = 0;

  function resolve(opts) {
    var o = {}, k;
    opts = opts || {};
    var v = VARIANTS[opts.variant] || VARIANTS[DEFAULTS.variant];
    for (k in DEFAULTS) o[k] = DEFAULTS[k];
    for (k in v) o[k] = v[k];
    for (k in opts) if (opts[k] !== undefined && opts[k] !== null && opts[k] !== '') o[k] = opts[k];
    return o;
  }

  function n(x) { return Math.round(x * 100) / 100; }

  function svg(opts) {
    var o = resolve(opts);
    var W = o.width, H = o.height, N = Math.max(2, Math.round(o.stripes));
    var id = 'psop' + (++uid);
    var reach = o.reach === 'auto' ? Math.min(1, Math.max(0.45, (H / W) * 1.1)) : o.reach;
    var curve = CURVES[o.shiftCurve] || CURVES.brand;
    var from = o.entranceFrom ? (CURVES[o.entranceFrom] || CURVES.rise) : null;

    // Solve the first pitch P so the set spans reach × W.
    // pitch_i = P(1 − 0.57·taper·k), width_i = 1.18·P(1 − taper·k)   (ratios from pattern.svg)
    var sum = 0;
    for (var j = 0; j < N - 1; j++) sum += 1 - 0.57 * o.taper * (j / (N - 1));
    var P = (reach * W) / (sum + 1.18 * (1 - o.taper));
    // minFlute (px): drop flutes until the first one is at least this wide, so small boxes never get hairline flutes
    while (o.minFlute && N > 3 && P < o.minFlute) {
      N--; sum = 0;
      for (j = 0; j < N - 1; j++) sum += 1 - 0.57 * o.taper * (j / (N - 1));
      P = (reach * W) / (sum + 1.18 * (1 - o.taper));
    }

    var defs = [], rects = [], x = 0;
    for (var i = 0; i < N; i++) {
      var k = i / (N - 1);
      var a = Math.pow(1 - k, o.falloff) * o.lightOpacity * o.intensity;
      var w = 1.18 * P * (1 - o.taper * k);
      var h = H * (1 - o.taper * k);
      var cy = H * o.originY + curve(k) * H * o.shift;
      var rx = w * o.edge, ry = (h / 2) * o.spread;
      if (a > 0.004) {
        var gid = id + 'g' + i;
        defs.push('<radialGradient id="' + gid + '" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="1" ' +
          'gradientTransform="translate(' + n(x) + ' ' + n(cy) + ') scale(' + n(rx) + ' ' + n(ry) + ')">' +
          STOPS.map(function (s) {
            return '<stop offset="' + s[0] + '" stop-color="' + o.light + '" stop-opacity="' + s[1] + '"/>';
          }).join('') + '</radialGradient>');
        rects.push('<rect x="' + n(x) + '" y="' + n(cy - h / 2) + '" width="' + n(w) + '" height="' + n(h) +
          '" fill="url(#' + gid + ')" opacity="' + n(Math.min(1, a)) + '" class="psop-f" style="--i:' + i +
          (from ? ';--dy:' + n((from(k) - curve(k)) * H * o.shift) : '') + '"/>');
      }
      x += P * (1 - 0.57 * o.taper * k);
    }

    var flip = o.flip ? ' transform="translate(' + W + ' 0) scale(-1 1)"' : '';
    return '<svg xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '">' +
      '<defs>' + defs.join('') + '<clipPath id="' + id + 'c"><rect width="' + W + '" height="' + H + '"/></clipPath></defs>' +
      '<g clip-path="url(#' + id + 'c)"><rect width="' + W + '" height="' + H + '" fill="' + o.base + '"/>' +
      '<g' + flip + '>' + rects.join('') + '</g></g></svg>';
  }

  function dataURL(opts) {
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg(opts));
  }

  // Rasterise to PNG (browser only). scale = pixel density multiplier.
  function toPNG(opts, scale) {
    scale = scale || 2;
    var o = resolve(opts);
    return new Promise(function (res, rej) {
      var img = new Image();
      img.onload = function () {
        var c = document.createElement('canvas');
        c.width = o.width * scale; c.height = o.height * scale;
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        c.toBlob(res, 'image/png');
      };
      img.onerror = rej;
      img.src = dataURL(o);
    });
  }

  /* <pso-pattern> - responsive element. Attributes mirror the options (kebab-case). */
  if (global.customElements && !global.customElements.get('pso-pattern')) {
    var OUT = 'cubic-bezier(.215,.61,.355,1)', INOUT = 'cubic-bezier(.645,.045,.355,1)';
    var MOTION_CSS =
      'pso-pattern .psop-f{transform-box:fill-box;transform-origin:50% 50%;' +
        'translate:0 calc(var(--hy,0) * 1px);scale:1 var(--hs,1)}' +
      'pso-pattern[interactive]:not([data-entered="play"]) .psop-f{transition:translate .7s ' + OUT + ',scale .7s ' + OUT + '}' +
      'pso-pattern[entrance]:not([data-entered]) .psop-f{opacity:0}' +
      'pso-pattern[data-entered="play"] .psop-f{animation:' +
        'psop-in var(--psop-dur,.9s) ' + OUT + ' calc(var(--i) * var(--psop-stagger,.06s)) both,' +
        'psop-shift var(--psop-shift-dur,1.2s) ' + INOUT +
        ' calc(var(--psop-in-total,1.7s) + var(--psop-pause,.15s) + var(--i) * .03s) both}' +
      '@keyframes psop-in{from{opacity:0;scale:1 .35}}' +
      '@keyframes psop-shift{from{translate:0 calc(var(--dy,0) * 1px)}}';
    var injectCSS = function () {
      if (document.getElementById('psop-motion-css')) return;
      var st = document.createElement('style');
      st.id = 'psop-motion-css'; st.textContent = MOTION_CSS;
      document.head.appendChild(st);
    };
    var mq = function (q) { return global.matchMedia && global.matchMedia(q).matches; };
    var reduceMotion = function () { return mq('(prefers-reduced-motion: reduce)'); };
    var secs = function (el, name, d) { var v = parseFloat(getComputedStyle(el).getPropertyValue(name)); return isNaN(v) ? d : v; };

    var NUMS = ['light-opacity', 'stripes', 'reach', 'taper', 'falloff', 'edge', 'spread', 'shift', 'origin-y', 'intensity', 'min-flute'];
    var ATTRS = NUMS.concat(['variant', 'shift-curve', 'flip', 'base', 'light', 'entrance-from']);
    var camel = function (s) { return s.replace(/-(\w)/g, function (_, c) { return c.toUpperCase(); }); };

    var El = function () { return Reflect.construct(HTMLElement, [], El); };
    El.prototype = Object.create(HTMLElement.prototype);
    El.prototype.constructor = El;
    Object.setPrototypeOf(El, HTMLElement);
    Object.defineProperty(El, 'observedAttributes', { get: function () { return ATTRS; } });

    El.prototype.connectedCallback = function () {
      var self = this;
      if (!this.style.display) this.style.display = 'block';
      injectCSS();
      this._ro = new ResizeObserver(function () { self.render(); });
      this._ro.observe(this);
      this.render();
      if (this.hasAttribute('entrance')) this.armEntrance();
      if (this.hasAttribute('interactive')) this.armHover();
    };
    El.prototype.disconnectedCallback = function () {
      if (this._ro) this._ro.disconnect();
      if (this._io) this._io.disconnect();
      if (this._hoverOff) this._hoverOff();
    };
    El.prototype.attributeChangedCallback = function () { if (this.isConnected) this.render(); };
    El.prototype.options = function () {
      var self = this, o = {
        variant: this.getAttribute('variant') || undefined,
        shiftCurve: this.getAttribute('shift-curve') || undefined,
        base: this.getAttribute('base') || undefined,    // colour overrides
        light: this.getAttribute('light') || undefined,
        flip: this.hasAttribute('flip')
      };
      if (this.hasAttribute('entrance')) o.entranceFrom = this.getAttribute('entrance-from') || 'rise';
      NUMS.forEach(function (a) {
        var v = self.getAttribute(a);
        if (v != null && v !== '' && !isNaN(parseFloat(v))) o[camel(a)] = parseFloat(v);
      });
      return o;
    };
    El.prototype.render = function () {
      var r = this.getBoundingClientRect();
      var o = this.options();
      o.width = Math.max(1, Math.round(r.width)); o.height = Math.max(1, Math.round(r.height));
      this.innerHTML = svg(o).replace('<svg ', '<svg style="display:block;width:100%;height:100%" ');
    };

    /* ---- Entrance: open on the start curve, then settle into the final curve ---- */
    El.prototype.armEntrance = function () {
      var self = this;
      if (reduceMotion()) { this.setAttribute('data-entered', 'done'); return; }
      if (this._io) this._io.disconnect();
      this._io = new IntersectionObserver(function (es) {
        if (!es[0].isIntersecting) return;
        self._io.disconnect();
        self.play();
      }, { threshold: 0.3 });
      this._io.observe(this);
    };
    El.prototype.play = function () {
      var self = this;
      var n = this.querySelectorAll('.psop-f').length;
      var dur = secs(this, '--psop-dur', 0.9), stg = secs(this, '--psop-stagger', 0.06);
      var pause = secs(this, '--psop-pause', 0.15), sdur = secs(this, '--psop-shift-dur', 1.2);
      var inTotal = dur + stg * Math.max(0, n - 1);
      this.style.setProperty('--psop-in-total', inTotal + 's');
      this.resetHover();
      this.removeAttribute('data-entered');
      void this.offsetWidth;
      this.setAttribute('data-entered', 'play');
      clearTimeout(this._t);
      this._t = setTimeout(function () { self.setAttribute('data-entered', 'done'); },
        (inTotal + pause + sdur + 0.03 * n) * 1000 + 50);
    };
    El.prototype.replay = function () { if (!reduceMotion()) this.play(); };

    /* ---- Hover: flutes lean toward the pointer ---- */
    El.prototype.armHover = function () {
      var self = this;
      if (reduceMotion() || !mq('(hover: hover) and (pointer: fine)')) return;
      var target = this.parentElement || this, raf = 0, last = null;
      var move = function (e) {
        last = e;
        if (!raf) raf = requestAnimationFrame(function () { raf = 0; self.lean(last.clientX, last.clientY); });
      };
      var leave = function () { self.resetHover(); };
      target.addEventListener('pointermove', move);
      target.addEventListener('pointerleave', leave);
      this._hoverOff = function () {
        target.removeEventListener('pointermove', move);
        target.removeEventListener('pointerleave', leave);
      };
    };
    El.prototype.lean = function (cx, cy) {
      if (this.getAttribute('data-entered') === 'play') return;
      var r = this.getBoundingClientRect();
      var W = r.width, H = r.height, px = cx - r.left, py = cy - r.top;
      if (px < 0 || py < 0 || px > W || py > H) { this.resetHover(); return; }
      if (this.hasAttribute('flip')) px = W - px;
      var pull = 0.3, sigma = 0.14 * W, max = 0.18 * H;
      this.querySelectorAll('.psop-f').forEach(function (f) {
        var x = +f.getAttribute('x'), w = +f.getAttribute('width');
        var y = +f.getAttribute('y'), h = +f.getAttribute('height');
        var d = px - (x + w * 0.4);
        var inf = Math.exp(-(d * d) / (2 * sigma * sigma));
        var hy = Math.max(-max, Math.min(max, (py - (y + h / 2)) * pull * inf));
        f.style.setProperty('--hy', hy.toFixed(1));
        f.style.setProperty('--hs', (1 + 0.12 * inf).toFixed(3));
      });
    };
    El.prototype.resetHover = function () {
      this.querySelectorAll('.psop-f').forEach(function (f) {
        f.style.removeProperty('--hy'); f.style.removeProperty('--hs');
      });
    };
    global.customElements.define('pso-pattern', El);
  }

  global.PSOPattern = { svg: svg, dataURL: dataURL, toPNG: toPNG, variants: VARIANTS, colors: COLORS, curves: CURVES, defaults: DEFAULTS };
  if (typeof module !== 'undefined' && module.exports) module.exports = global.PSOPattern;
})(typeof window !== 'undefined' ? window : globalThis);
