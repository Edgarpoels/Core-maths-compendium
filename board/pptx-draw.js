/* DNEP board: drawing helpers for PowerPoint slides.
 * Colours, fills, outlines, preset shapes, text layout and tables, all drawn straight onto a 2D canvas in slide CSS
 * pixels (96 dpi). The caller scales the context, so everything stays sharp at any zoom: nothing here is a bitmap
 * except the pictures themselves. Used by board/pptx.js (window.DNEPPptxDraw). No dependencies. */
(function () {
  'use strict';
  var EMU = 9525; // EMU per CSS px

  // ---------- XML helpers (namespace-blind, by local name) ----------
  function kids(el, name) { var out = []; if (!el) return out; for (var c = el.firstElementChild; c; c = c.nextElementSibling) if (c.localName === name) out.push(c); return out; }
  function kid(el, name) { if (!el) return null; for (var c = el.firstElementChild; c; c = c.nextElementSibling) if (c.localName === name) return c; return null; }
  function desc(el, name) { return el ? Array.prototype.slice.call(el.getElementsByTagNameNS('*', name)) : []; }
  function firstDesc(el, name) { return el ? el.getElementsByTagNameNS('*', name)[0] || null : null; }
  function path(el) { for (var i = 1; i < arguments.length; i++) { el = kid(el, arguments[i]); if (!el) return null; } return el; }
  function num(v, d) { if (d === undefined) d = 0; return (v == null || v === '' || isNaN(+v)) ? d : +v; }
  function at(el, a) { return el ? el.getAttribute(a) : null; }
  function clamp01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }

  // ---------- colour ----------
  var PRESET = { black: '000000', white: 'FFFFFF', red: 'FF0000', green: '008000', blue: '0000FF', yellow: 'FFFF00', cyan: '00FFFF', magenta: 'FF00FF', gray: '808080', grey: '808080', dkGray: 'A9A9A9', darkGray: 'A9A9A9', ltGray: 'D3D3D3', lightGray: 'D3D3D3', orange: 'FFA500', purple: '800080', navy: '000080', dkBlue: '00008B', darkBlue: '00008B', dkRed: '8B0000', darkRed: '8B0000', dkGreen: '006400', darkGreen: '006400', lime: '00FF00', silver: 'C0C0C0', maroon: '800000', olive: '808000', teal: '008080', brown: 'A52A2A', pink: 'FFC0CB', gold: 'FFD700', ltBlue: 'ADD8E6', lightBlue: 'ADD8E6', violet: 'EE82EE', indigo: '4B0082' };
  var SYS = { windowText: '000000', window: 'FFFFFF', btnFace: 'F0F0F0', btnText: '000000', highlight: '0078D7', highlightText: 'FFFFFF', grayText: '6D6D6D', menuText: '000000', captionText: '000000', '3dDkShadow': '696969', btnShadow: 'A0A0A0', btnHighlight: 'FFFFFF', infoText: '000000', infoBk: 'FFFFE1' };
  var CTAGS = { srgbClr: 1, schemeClr: 1, sysClr: 1, prstClr: 1, scrgbClr: 1, hslClr: 1 };
  function hex(h) { h = (h || '000000').replace('#', ''); if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2]; return [parseInt(h.slice(0, 2), 16) || 0, parseInt(h.slice(2, 4), 16) || 0, parseInt(h.slice(4, 6), 16) || 0]; }
  function rgbToHsl(c) { var r = c[0] / 255, g = c[1] / 255, b = c[2] / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), h = 0, s = 0, l = (mx + mn) / 2; if (mx !== mn) { var d = mx - mn; s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h /= 6; } return [h, s, l]; }
  function hslToRgb(c) { var h = c[0], s = c[1], l = c[2]; if (!s) return [l * 255, l * 255, l * 255]; var q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q; function f(t) { if (t < 0) t += 1; if (t > 1) t -= 1; return t < 1 / 6 ? p + (q - p) * 6 * t : t < 1 / 2 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p; } return [f(h + 1 / 3) * 255, f(h) * 255, f(h - 1 / 3) * 255]; }
  function lin2s(v) { v = clamp01(v); return v <= 0.0031308 ? v * 12.92 : 1.055 * Math.pow(v, 1 / 2.4) - 0.055; }
  // el: a colour element or anything holding one (solidFill, gs, fillRef, buClr ...); cx: { theme:{colours}, clrMap, phClr }
  function colour(el, cx) {
    if (!el) return null;
    var c = CTAGS[el.localName] ? el : null;
    if (!c) for (var k = el.firstElementChild; k; k = k.nextElementSibling) if (CTAGS[k.localName]) { c = k; break; }
    if (!c) return null;
    var rgb, a = 1;
    switch (c.localName) {
      case 'srgbClr': rgb = hex(at(c, 'val')); break;
      case 'sysClr': rgb = hex(at(c, 'lastClr') || SYS[at(c, 'val')] || '000000'); break;
      case 'prstClr': rgb = hex(PRESET[at(c, 'val')] || '000000'); break;
      case 'scrgbClr': rgb = ['r', 'g', 'b'].map(function (k2) { return lin2s(num(at(c, k2)) / 100000) * 255; }); break;
      case 'hslClr': rgb = hslToRgb([num(at(c, 'hue')) / 21600000, num(at(c, 'sat')) / 100000, num(at(c, 'lum')) / 100000]); break;
      default: {
        var v = at(c, 'val');
        if (v === 'phClr') { var p = cx && cx.phClr; rgb = p ? [p[0], p[1], p[2]] : [0, 0, 0]; a = p ? p[3] : 1; }
        else { var m = (cx && cx.clrMap && cx.clrMap[v]) || v; var cols = (cx && cx.theme && cx.theme.colours) || {}; rgb = hex(cols[m] || cols[v] || DEFAULT_SCHEME[m] || '000000'); }
      }
    }
    for (var mo = c.firstElementChild; mo; mo = mo.nextElementSibling) {
      var val = num(at(mo, 'val')) / 100000, h;
      switch (mo.localName) {
        case 'alpha': a = val; break;
        case 'alphaMod': a *= val; break;
        case 'alphaOff': a = clamp01(a + val); break;
        case 'lumMod': h = rgbToHsl(rgb); h[2] = clamp01(h[2] * val); rgb = hslToRgb(h); break;
        case 'lumOff': h = rgbToHsl(rgb); h[2] = clamp01(h[2] + val); rgb = hslToRgb(h); break;
        case 'satMod': h = rgbToHsl(rgb); h[1] = clamp01(h[1] * val); rgb = hslToRgb(h); break;
        case 'satOff': h = rgbToHsl(rgb); h[1] = clamp01(h[1] + val); rgb = hslToRgb(h); break;
        case 'hueMod': h = rgbToHsl(rgb); h[0] = (h[0] * val) % 1; rgb = hslToRgb(h); break;
        case 'hueOff': h = rgbToHsl(rgb); h[0] = ((h[0] + num(at(mo, 'val')) / 21600000) % 1 + 1) % 1; rgb = hslToRgb(h); break;
        case 'tint': rgb = rgb.map(function (x) { return x + (255 - x) * (1 - val); }); break;
        case 'shade': rgb = rgb.map(function (x) { return x * val; }); break;
        case 'comp': h = rgbToHsl(rgb); h[0] = (h[0] + 0.5) % 1; rgb = hslToRgb(h); break;
        case 'inv': rgb = rgb.map(function (x) { return 255 - x; }); break;
        case 'gray': { var g = 0.3 * rgb[0] + 0.59 * rgb[1] + 0.11 * rgb[2]; rgb = [g, g, g]; break; }
      }
    }
    return [rgb[0], rgb[1], rgb[2], a];
  }
  var DEFAULT_SCHEME = { dk1: '000000', lt1: 'FFFFFF', dk2: '44546A', lt2: 'E7E6E6', accent1: '4472C4', accent2: 'ED7D31', accent3: 'A5A5A5', accent4: 'FFC000', accent5: '5B9BD5', accent6: '70AD47', hlink: '0563C1', folHlink: '954F72', tx1: '000000', bg1: 'FFFFFF', tx2: '44546A', bg2: 'E7E6E6' };
  function css(c) { return c ? 'rgba(' + Math.round(c[0]) + ',' + Math.round(c[1]) + ',' + Math.round(c[2]) + ',' + (+c[3].toFixed(3)) + ')' : null; }
  function mix(a, b, t) { return [a[0] * (1 - t) + b[0] * t, a[1] * (1 - t) + b[1] * t, a[2] * (1 - t) + b[2] * t, a[3] * (1 - t) + b[3] * t]; }

  // ---------- fills ----------
  // returns undefined (not said here), null (no fill) or { t:'solid'|'grad'|'blip'|'grp', ... }
  function fill(el, cx) {
    if (!el) return undefined;
    for (var k = el.firstElementChild; k; k = k.nextElementSibling) {
      switch (k.localName) {
        case 'noFill': return null;
        case 'solidFill': return { t: 'solid', c: colour(k, cx) || [0, 0, 0, 1] };
        case 'gradFill': return gradFill(k, cx);
        case 'blipFill': return { t: 'blip', el: k, rels: cx && cx.rels };
        case 'pattFill': { var fg = colour(kid(k, 'fgClr'), cx) || [0, 0, 0, 1], bg = colour(kid(k, 'bgClr'), cx) || [255, 255, 255, 1]; return { t: 'solid', c: mix(fg, bg, 0.5) }; }
        case 'grpFill': return { t: 'grp' };
      }
    }
    return undefined;
  }
  function gradFill(g, cx) {
    var stops = desc(kid(g, 'gsLst'), 'gs').map(function (gs) { return { pos: num(at(gs, 'pos')) / 100000, c: colour(gs, cx) || [0, 0, 0, 1] }; }).sort(function (a, b) { return a.pos - b.pos; });
    var lin = kid(g, 'lin'), pth = kid(g, 'path');
    var out = { t: 'grad', stops: stops, ang: lin ? num(at(lin, 'ang')) / 60000 : 0, scaled: lin ? at(lin, 'scaled') === '1' : false };
    if (pth) { var r = kid(pth, 'fillToRect'); out.path = at(pth, 'path') || 'circle'; out.ftr = { l: num(at(r, 'l')) / 1e5, t: num(at(r, 't')) / 1e5, r: num(at(r, 'r')) / 1e5, b: num(at(r, 'b')) / 1e5 }; }
    return out;
  }
  function firstColourOfFill(f) { if (!f) return null; if (f.t === 'solid') return f.c; if (f.t === 'grad' && f.stops.length) return f.stops[0].c; return null; }
  function paintStyle(ctx, f, w, h) {
    if (!f) return null;
    if (f.t === 'solid') return css(f.c);
    if (f.t === 'grad') {
      if (!f.stops.length) return null;
      if (f.stops.length === 1) return css(f.stops[0].c);
      var g;
      if (f.path) {
        var r = f.ftr, cx0 = w * (r.l + (1 - r.r)) / 2, cy0 = h * (r.t + (1 - r.b)) / 2;
        var rad = Math.max(Math.hypot(cx0, cy0), Math.hypot(w - cx0, cy0), Math.hypot(cx0, h - cy0), Math.hypot(w - cx0, h - cy0)) || 1;
        if (f.path === 'rect' || f.path === 'shape') rad = Math.max(Math.max(cx0, w - cx0), Math.max(cy0, h - cy0)) * 1.15 || 1;
        g = ctx.createRadialGradient(cx0, cy0, 0, cx0, cy0, rad);
      } else {
        var ang = f.ang * Math.PI / 180;
        if (f.scaled && w && h) ang = Math.atan2(Math.sin(ang) * h, Math.cos(ang) * w);
        var dx = Math.cos(ang), dy = Math.sin(ang), L = Math.abs(w * dx) + Math.abs(h * dy);
        g = ctx.createLinearGradient(w / 2 - dx * L / 2, h / 2 - dy * L / 2, w / 2 + dx * L / 2, h / 2 + dy * L / 2);
      }
      f.stops.forEach(function (s) { g.addColorStop(clamp01(s.pos), css(s.c)); });
      return g;
    }
    return null;
  }

  // ---------- outlines ----------
  var DASH = { solid: null, sysDash: [3, 1], sysDot: [1, 1], sysDashDot: [3, 1, 1, 1], sysDashDotDot: [3, 1, 1, 1, 1, 1], dash: [4, 3], dot: [1, 3], dashDot: [4, 3, 1, 3], lgDash: [8, 3], lgDashDot: [8, 3, 1, 3], lgDashDotDot: [8, 3, 1, 3, 1, 3] };
  // ln: <a:ln> on the shape; base: theme line style (with phClr already in cx) used where ln says nothing
  function line(ln, cx, base, baseCx) {
    if (!ln && !base) return null;
    function pick(name) { return kid(ln, name) || null; }
    var fillEl = null, fcx = cx;
    var fl = ln && (kid(ln, 'noFill') || kid(ln, 'solidFill') || kid(ln, 'gradFill') || kid(ln, 'pattFill'));
    if (fl) fillEl = fl; else if (base) { fillEl = kid(base, 'noFill') || kid(base, 'solidFill') || kid(base, 'gradFill') || kid(base, 'pattFill'); fcx = baseCx || cx; }
    if (!fillEl || fillEl.localName === 'noFill') return null;
    var c = fillEl.localName === 'gradFill' ? firstColourOfFill(gradFill(fillEl, fcx)) : fillEl.localName === 'pattFill' ? colour(kid(fillEl, 'fgClr'), fcx) : colour(fillEl, fcx);
    if (!c) c = [0, 0, 0, 1];
    var w = at(ln, 'w') != null ? num(at(ln, 'w')) : base && at(base, 'w') != null ? num(at(base, 'w')) : 9525;
    w = Math.max(w / EMU, 0.5);
    var pd = pick('prstDash') || kid(base, 'prstDash'), cd = pick('custDash') || kid(base, 'custDash'), dash = null;
    if (cd) { dash = []; kids(cd, 'ds').forEach(function (d) { dash.push(num(at(d, 'd')) / 1e5, num(at(d, 'sp')) / 1e5); }); }
    else if (pd) dash = DASH[at(pd, 'val')] || null;
    var capA = at(ln, 'cap') || at(base, 'cap');
    var cap = capA === 'rnd' ? 'round' : capA === 'sq' ? 'square' : 'butt';
    var join = (pick('round') || (!ln || !(kid(ln, 'bevel') || kid(ln, 'miter'))) && kid(base, 'round')) ? 'round' : pick('bevel') ? 'bevel' : 'miter';
    function end(name) { var e = pick(name); var t = at(e, 'type'); if (!t || t === 'none') return null; return { type: t, w: at(e, 'w') || 'med', len: at(e, 'len') || 'med' }; }
    return { c: c, w: w, dash: dash, cap: cap, join: join, head: end('headEnd'), tail: end('tailEnd') };
  }
  function applyLine(ctx, ln) {
    ctx.strokeStyle = css(ln.c); ctx.lineWidth = ln.w; ctx.lineCap = ln.cap; ctx.lineJoin = ln.join;
    if (ln.dash) { var d = ln.dash.map(function (v) { return Math.max(v * ln.w, 0.5); }); if (ln.cap !== 'butt') d = d.map(function (v, i) { return i % 2 ? v + ln.w : Math.max(v - ln.w, 0.01); }); ctx.setLineDash(d); } else ctx.setLineDash([]);
  }
  function drawArrowHead(ctx, ln, end, x, y, fromX, fromY) {
    var ang = Math.atan2(y - fromY, x - fromX);
    var k = { sm: 2, med: 3, lg: 5 }, lw = Math.max(ln.w, 1);
    var hw = (k[end.w] || 3) * lw / 2 * 1.0, hl = (k[end.len] || 3) * lw;
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.setLineDash([]);
    ctx.fillStyle = css(ln.c); ctx.strokeStyle = css(ln.c); ctx.lineWidth = lw;
    ctx.beginPath();
    switch (end.type) {
      case 'oval': ctx.ellipse(0, 0, hl / 2, hw, 0, 0, Math.PI * 2); ctx.fill(); break;
      case 'diamond': ctx.moveTo(hl / 2, 0); ctx.lineTo(0, hw); ctx.lineTo(-hl / 2, 0); ctx.lineTo(0, -hw); ctx.closePath(); ctx.fill(); break;
      case 'arrow': ctx.lineJoin = 'miter'; ctx.moveTo(-hl, -hw); ctx.lineTo(0, 0); ctx.lineTo(-hl, hw); ctx.stroke(); break;
      case 'stealth': ctx.moveTo(0, 0); ctx.lineTo(-hl, hw); ctx.lineTo(-hl * 0.6, 0); ctx.lineTo(-hl, -hw); ctx.closePath(); ctx.fill(); break;
      default: ctx.moveTo(0, 0); ctx.lineTo(-hl, hw); ctx.lineTo(-hl, -hw); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  }
  // how far to pull a line's end back so the stroke does not poke through the arrow head
  function arrowInset(ln, end) { if (!end || end.type === 'arrow' || end.type === 'oval' || end.type === 'diamond') return 0; var k = { sm: 2, med: 3, lg: 5 }; return (k[end.len] || 3) * Math.max(ln.w, 1) * 0.8; }

  // ---------- geometry: a recorded path so we know where lines start and end ----------
  function Rec() { this.c = []; this.x = 0; this.y = 0; this.sx = 0; this.sy = 0; }
  Rec.prototype.M = function (x, y) { this.c.push(['M', x, y]); this.x = this.sx = x; this.y = this.sy = y; return this; };
  Rec.prototype.L = function (x, y) { this.c.push(['L', x, y]); this.x = x; this.y = y; return this; };
  Rec.prototype.C = function (a, b, c, d, e, f) { this.c.push(['C', a, b, c, d, e, f]); this.x = e; this.y = f; return this; };
  Rec.prototype.Q = function (a, b, c, d) { this.c.push(['Q', a, b, c, d]); this.x = c; this.y = d; return this; };
  Rec.prototype.Z = function () { this.c.push(['Z']); this.x = this.sx; this.y = this.sy; return this; };
  // DrawingML arcTo: radii wR,hR, start angle and sweep in degrees (visual angles), from the current point
  Rec.prototype.A = function (wR, hR, st, sw) {
    if (!wR || !hR) return this;
    var rad = Math.PI / 180;
    function par(deg) { var t = deg * rad; return Math.atan2(wR * Math.sin(t), hR * Math.cos(t)); }
    var t1 = par(st), t2 = par(st + sw), dt = t2 - t1;
    if (Math.abs(sw) >= 360) dt = sw > 0 ? 2 * Math.PI : -2 * Math.PI;
    else { if (sw > 0 && dt < 0) dt += 2 * Math.PI; if (sw < 0 && dt > 0) dt -= 2 * Math.PI; }
    var cx = this.x - wR * Math.cos(t1), cy = this.y - hR * Math.sin(t1);
    var n = Math.max(1, Math.ceil(Math.abs(dt) / (Math.PI / 2) - 1e-9)), step = dt / n;
    for (var i = 0; i < n; i++) {
      var a0 = t1 + i * step, a1 = a0 + step, k = 4 / 3 * Math.tan(step / 4);
      var x0 = cx + wR * Math.cos(a0), y0 = cy + hR * Math.sin(a0), x3 = cx + wR * Math.cos(a1), y3 = cy + hR * Math.sin(a1);
      this.C(x0 - k * wR * Math.sin(a0), y0 + k * hR * Math.cos(a0), x3 + k * wR * Math.sin(a1), y3 - k * hR * Math.cos(a1), x3, y3);
    }
    return this;
  };
  Rec.prototype.ellipse = function (cx, cy, rx, ry) { this.M(cx + rx, cy); this.A(rx, ry, 0, 360); return this.Z(); };
  Rec.prototype.poly = function (pts) { this.M(pts[0], pts[1]); for (var i = 2; i < pts.length; i += 2) this.L(pts[i], pts[i + 1]); return this.Z(); };
  Rec.prototype.rect = function (x, y, w, h) { return this.poly([x, y, x + w, y, x + w, y + h, x, y + h]); };
  Rec.prototype.toPath = function () {
    var p = new Path2D();
    this.c.forEach(function (c) { switch (c[0]) { case 'M': p.moveTo(c[1], c[2]); break; case 'L': p.lineTo(c[1], c[2]); break; case 'C': p.bezierCurveTo(c[1], c[2], c[3], c[4], c[5], c[6]); break; case 'Q': p.quadraticCurveTo(c[1], c[2], c[3], c[4]); break; case 'Z': p.closePath(); } });
    return p;
  };
  // first and last segment of the first/last sub-path (for arrow heads)
  Rec.prototype.ends = function () {
    var c = this.c; if (c.length < 2) return null;
    var s0 = c[0], s1 = c[1];
    var start = { x: s0[1], y: s0[2], fx: s1[0] === 'C' ? s1[1] : s1[0] === 'Q' ? s1[1] : s1[s1.length - 2], fy: s1[0] === 'C' ? s1[2] : s1[0] === 'Q' ? s1[2] : s1[s1.length - 1] };
    var li = c.length - 1; while (li > 0 && c[li][0] === 'Z') li--;
    var e = c[li], prev = c[li - 1] || s0;
    var px = e[0] === 'C' ? e[3] : e[0] === 'Q' ? e[1] : prev[prev.length - 2], py = e[0] === 'C' ? e[4] : e[0] === 'Q' ? e[2] : prev[prev.length - 1];
    return { start: start, end: { x: e[e.length - 2], y: e[e.length - 1], fx: px, fy: py } };
  };

  var OPEN = { line: 1, straightConnector1: 1, bentConnector2: 1, bentConnector3: 1, bentConnector4: 1, bentConnector5: 1, curvedConnector2: 1, curvedConnector3: 1, curvedConnector4: 1, curvedConnector5: 1, arc: 1, leftBracket: 1, rightBracket: 1, leftBrace: 1, rightBrace: 1, bracketPair: 1, bracePair: 1 };
  // shapes drawn only approximately (no warning: close enough for teaching)
  // returns { rec, open, extra:[Rec] (stroke-only details) } or null when the preset is not known
  function preset(prst, w, h, adj) {
    var ss = Math.min(w, h), hc = w / 2, vc = h / 2, r = new Rec(), extra = null;
    function A(n, d) { return adj && adj[n] != null ? adj[n] : d; }
    switch (prst) {
      case 'rect': case 'flowChartProcess': case 'textBox': r.rect(0, 0, w, h); break;
      case 'roundRect': case 'flowChartAlternateProcess': { var rr = Math.min(ss * Math.min(A('adj', 16667), 50000) / 100000, ss / 2); roundRect(r, w, h, rr, rr, rr, rr); break; }
      case 'round1Rect': { var r1 = ss * Math.min(A('adj', 16667), 50000) / 100000; roundRect(r, w, h, 0, r1, 0, 0); break; }
      case 'round2SameRect': { var ra = ss * Math.min(A('adj1', 16667), 50000) / 100000, rb = ss * Math.min(A('adj2', 0), 50000) / 100000; roundRect(r, w, h, ra, ra, rb, rb); break; }
      case 'round2DiagRect': { var rd1 = ss * Math.min(A('adj1', 16667), 50000) / 100000, rd2 = ss * Math.min(A('adj2', 0), 50000) / 100000; roundRect(r, w, h, rd1, rd2, rd1, rd2); break; }
      case 'snip1Rect': { var s1 = ss * Math.min(A('adj', 16667), 50000) / 100000; r.poly([0, 0, w - s1, 0, w, s1, w, h, 0, h]); break; }
      case 'snip2SameRect': { var s2 = ss * Math.min(A('adj1', 16667), 50000) / 100000; r.poly([s2, 0, w - s2, 0, w, s2, w, h, 0, h, 0, s2]); break; }
      case 'flowChartTerminator': { var rt = Math.min(h / 2, w / 2); roundRect(r, w, h, rt, rt, rt, rt); break; }
      case 'ellipse': case 'flowChartConnector': r.ellipse(hc, vc, w / 2, h / 2); break;
      case 'triangle': case 'flowChartExtract': r.poly([w * A('adj', 50000) / 100000, 0, w, h, 0, h]); break;
      case 'flowChartMerge': r.poly([0, 0, w, 0, hc, h]); break;
      case 'rtTriangle': r.poly([0, 0, w, h, 0, h]); break;
      case 'diamond': case 'flowChartDecision': r.poly([hc, 0, w, vc, hc, h, 0, vc]); break;
      case 'parallelogram': { var po = ss * A('adj', 25000) / 100000; r.poly([po, 0, w, 0, w - po, h, 0, h]); break; }
      case 'flowChartInputOutput': r.poly([w / 5, 0, w, 0, w * 4 / 5, h, 0, h]); break;
      case 'trapezoid': { var to = ss * A('adj', 25000) / 100000; r.poly([0, h, to, 0, w - to, 0, w, h]); break; }
      case 'flowChartManualOperation': r.poly([0, 0, w, 0, w * 4 / 5, h, w / 5, h]); break;
      case 'hexagon': { var ho = ss * A('adj', 25000) / 100000; r.poly([0, vc, ho, 0, w - ho, 0, w, vc, w - ho, h, ho, h]); break; }
      case 'flowChartPreparation': r.poly([0, vc, w / 5, 0, w * 4 / 5, 0, w, vc, w * 4 / 5, h, w / 5, h]); break;
      case 'octagon': { var oo = ss * A('adj', 29289) / 100000; r.poly([0, oo, oo, 0, w - oo, 0, w, oo, w, h - oo, w - oo, h, oo, h, 0, h - oo]); break; }
      case 'pentagon': { // regular pentagon
        var swd2 = w / 2 * 1.05146, shd2 = h / 2 * 1.10557, svc = vc * 1.10557, d18 = 18 * Math.PI / 180, d54 = 54 * Math.PI / 180;
        var y1 = svc - shd2 * Math.sin(d18), y2 = svc + shd2 * Math.sin(d54);
        r.poly([hc - swd2 * Math.cos(d18), y1, hc, 0, hc + swd2 * Math.cos(d18), y1, hc + swd2 * Math.cos(d54), y2, hc - swd2 * Math.cos(d54), y2]); break; }
      case 'homePlate': { var hp = Math.min(ss * A('adj', 50000) / 100000, w); r.poly([0, 0, w - hp, 0, w, vc, w - hp, h, 0, h]); break; }
      case 'chevron': { var co = Math.min(ss * A('adj', 50000) / 100000, w); r.poly([0, 0, w - co, 0, w, vc, w - co, h, 0, h, co, vc]); break; }
      case 'star4': star(r, 4, w, h, A('adj', 12500) / 50000, 1, 1); break;
      case 'star5': star(r, 5, w, h, A('adj', 19098) / 50000, 1.05146, 1.10557); break;
      case 'star6': star(r, 6, w, h, A('adj', 28868) / 50000, 1.1547, 1); break;
      case 'star8': star(r, 8, w, h, A('adj', 38250) / 50000, 1, 1); break;
      case 'star10': star(r, 10, w, h, A('adj', 42533) / 50000, 1.05146, 1); break;
      case 'star12': star(r, 12, w, h, A('adj', 37500) / 50000, 1, 1); break;
      case 'rightArrow': { var t = h * A('adj1', 50000) / 200000, o = Math.min(ss * A('adj2', 50000) / 100000, w); r.poly([0, vc - t, w - o, vc - t, w - o, 0, w, vc, w - o, h, w - o, vc + t, 0, vc + t]); break; }
      case 'leftArrow': { var tl = h * A('adj1', 50000) / 200000, ol = Math.min(ss * A('adj2', 50000) / 100000, w); r.poly([w, vc - tl, ol, vc - tl, ol, 0, 0, vc, ol, h, ol, vc + tl, w, vc + tl]); break; }
      case 'upArrow': { var tu = w * A('adj1', 50000) / 200000, ou = Math.min(ss * A('adj2', 50000) / 100000, h); r.poly([hc - tu, h, hc - tu, ou, 0, ou, hc, 0, w, ou, hc + tu, ou, hc + tu, h]); break; }
      case 'downArrow': { var td = w * A('adj1', 50000) / 200000, od = Math.min(ss * A('adj2', 50000) / 100000, h); r.poly([hc - td, 0, hc + td, 0, hc + td, h - od, w, h - od, hc, h, 0, h - od, hc - td, h - od]); break; }
      case 'leftRightArrow': { var tlr = h * A('adj1', 50000) / 200000, olr = Math.min(ss * A('adj2', 50000) / 100000, w / 2); r.poly([0, vc, olr, 0, olr, vc - tlr, w - olr, vc - tlr, w - olr, 0, w, vc, w - olr, h, w - olr, vc + tlr, olr, vc + tlr, olr, h]); break; }
      case 'upDownArrow': { var tud = w * A('adj1', 50000) / 200000, oud = Math.min(ss * A('adj2', 50000) / 100000, h / 2); r.poly([hc, 0, w, oud, hc + tud, oud, hc + tud, h - oud, w, h - oud, hc, h, 0, h - oud, hc - tud, h - oud, hc - tud, oud, 0, oud]); break; }
      case 'notchedRightArrow': { var tn = h * A('adj1', 50000) / 200000, on = Math.min(ss * A('adj2', 50000) / 100000, w), nx = tn * on / (h / 2 || 1); r.poly([0, vc - tn, w - on, vc - tn, w - on, 0, w, vc, w - on, h, w - on, vc + tn, 0, vc + tn, nx, vc]); break; }
      case 'plus': case 'flowChartOr': { if (prst === 'flowChartOr') { r.ellipse(hc, vc, w / 2, h / 2); extra = new Rec(); extra.M(hc, 0).L(hc, h).M(0, vc).L(w, vc); break; } var pl = ss * A('adj', 25000) / 100000; r.poly([pl, 0, w - pl, 0, w - pl, pl, w, pl, w, h - pl, w - pl, h - pl, w - pl, h, pl, h, pl, h - pl, 0, h - pl, 0, pl, pl, pl]); break; }
      case 'mathPlus': { var mp = ss * A('adj1', 23520) / 200000, mx = w * 0.0596, my = h * 0.0596; r.poly([hc - mp, my, hc + mp, my, hc + mp, vc - mp, w - mx, vc - mp, w - mx, vc + mp, hc + mp, vc + mp, hc + mp, h - my, hc - mp, h - my, hc - mp, vc + mp, mx, vc + mp, mx, vc - mp, hc - mp, vc - mp]); break; }
      case 'mathMinus': { var mm = h * A('adj1', 23520) / 200000; r.rect(w * 0.1137, vc - mm, w * 0.7726, mm * 2); break; }
      case 'mathEqual': { var me = h * A('adj1', 23520) / 100000, mg = h * A('adj2', 11760) / 200000; r.rect(w * 0.1137, vc - mg - me, w * 0.7726, me); r.rect(w * 0.1137, vc + mg, w * 0.7726, me); break; }
      case 'mathMultiply': { var mt = ss * A('adj1', 23520) / 200000, a = Math.atan2(h, w), cs = Math.cos(a), sn = Math.sin(a), L = Math.hypot(w, h) * 0.38;
        var bar = function (ang) { var c2 = Math.cos(ang), s2 = Math.sin(ang); var pts = [[-L, -mt], [L, -mt], [L, mt], [-L, mt]]; r.poly([].concat.apply([], pts.map(function (p) { return [hc + p[0] * c2 - p[1] * s2, vc + p[0] * s2 + p[1] * c2]; }))); };
        bar(a); bar(-a); void cs; void sn; break; }
      case 'mathDivide': { var dv = h * A('adj1', 23520) / 200000, dr = h * A('adj3', 11760) / 100000, dg = h * A('adj2', 5880) / 100000; r.rect(w * 0.1137, vc - dv, w * 0.7726, dv * 2); r.ellipse(hc, vc - dv - dg - dr, dr, dr); r.ellipse(hc, vc + dv + dg + dr, dr, dr); break; }
      case 'frame': { var fr = ss * A('adj1', 12500) / 100000; r.rect(0, 0, w, h); r.M(fr, fr).L(fr, h - fr).L(w - fr, h - fr).L(w - fr, fr).Z(); break; }
      case 'donut': { var dn = ss * A('adj', 25000) / 100000; r.ellipse(hc, vc, w / 2, h / 2); r.M(hc + w / 2 - dn, vc).A(w / 2 - dn, h / 2 - dn, 0, -360).Z(); break; }
      case 'flowChartPredefinedProcess': r.rect(0, 0, w, h); extra = new Rec(); extra.M(w / 8, 0).L(w / 8, h).M(w * 7 / 8, 0).L(w * 7 / 8, h); break;
      case 'flowChartDocument': r.M(0, 0).L(w, 0).L(w, h * 17322 / 21600).C(w * 0.5, h * 0.75, w * 0.5, h * 1.08, 0, h * 20172 / 21600).Z(); break;
      case 'flowChartPunchedCard': r.poly([w / 5, 0, w, 0, w, h, 0, h, 0, h / 5]); break;
      case 'flowChartOffpageConnector': r.poly([0, 0, w, 0, w, h * 0.8, hc, h, 0, h * 0.8]); break;
      case 'can': { var cy = ss * A('adj', 25000) / 200000; r.M(0, cy).A(hc, cy, 180, -180).L(w, h - cy).A(hc, cy, 0, 180).Z(); extra = new Rec(); extra.M(0, cy).A(hc, cy, 180, 180); break; }
      case 'cube': { var cb = ss * A('adj', 25000) / 100000; r.poly([0, cb, cb, 0, w, 0, w, h - cb, w - cb, h, 0, h]); extra = new Rec(); extra.M(0, cb).L(w - cb, cb).L(w, 0).M(w - cb, cb).L(w - cb, h); break; }
      case 'pie': { var p1 = A('adj1', 0) / 60000, p2 = A('adj2', 16200000) / 60000, sw = ((p2 - p1) % 360 + 360) % 360 || 360; var pt = ellPt(w / 2, h / 2, p1); r.M(hc, vc).L(hc + pt[0], vc + pt[1]).A(w / 2, h / 2, p1, sw).Z(); break; }
      case 'chord': { var c1 = A('adj1', 2700000) / 60000, c2 = A('adj2', 16200000) / 60000, csw = ((c2 - c1) % 360 + 360) % 360 || 360; var cp = ellPt(w / 2, h / 2, c1); r.M(hc + cp[0], vc + cp[1]).A(w / 2, h / 2, c1, csw).Z(); break; }
      case 'arc': { var a1 = A('adj1', 16200000) / 60000, a2 = A('adj2', 0) / 60000, asw = ((a2 - a1) % 360 + 360) % 360 || 360; var ap = ellPt(w / 2, h / 2, a1); r.M(hc + ap[0], vc + ap[1]).A(w / 2, h / 2, a1, asw); break; }
      case 'blockArc': { var b1 = A('adj1', 10800000) / 60000, b2 = A('adj2', 0) / 60000, bt = ss * A('adj3', 25000) / 100000, bsw = ((b2 - b1) % 360 + 360) % 360 || 360; var bp = ellPt(w / 2, h / 2, b1); r.M(hc + bp[0], vc + bp[1]).A(w / 2, h / 2, b1, bsw); var ip = ellPt(w / 2 - bt, h / 2 - bt, b2); r.L(hc + ip[0], vc + ip[1]).A(w / 2 - bt, h / 2 - bt, b2, -bsw).Z(); break; }
      case 'line': case 'straightConnector1': r.M(0, 0).L(w, h); break;
      case 'bentConnector2': r.M(0, 0).L(w, 0).L(w, h); break;
      case 'bentConnector3': { var bx = w * A('adj1', 50000) / 100000; r.M(0, 0).L(bx, 0).L(bx, h).L(w, h); break; }
      case 'bentConnector4': case 'bentConnector5': { var b4 = w * A('adj1', 50000) / 100000; r.M(0, 0).L(b4, 0).L(b4, h).L(w, h); break; }
      case 'curvedConnector2': r.M(0, 0).Q(w, 0, w, h); break;
      case 'curvedConnector3': case 'curvedConnector4': case 'curvedConnector5': { var cx3 = w * A('adj1', 50000) / 100000; r.M(0, 0).C(cx3, 0, cx3, h, w, h); break; }
      case 'leftBracket': { var lb = Math.min(ss * A('adj', 8333) / 100000, h / 2); r.M(w, h).Q(0, h, 0, h - lb).L(0, lb).Q(0, 0, w, 0); break; }
      case 'rightBracket': { var rb2 = Math.min(ss * A('adj', 8333) / 100000, h / 2); r.M(0, 0).Q(w, 0, w, rb2).L(w, h - rb2).Q(w, h, 0, h); break; }
      case 'leftBrace': { var e1 = Math.min(ss * A('adj1', 8333) / 100000, h / 4), ym = h * A('adj2', 50000) / 100000; r.M(w, h).Q(hc, h, hc, h - e1).L(hc, ym + e1).Q(hc, ym, 0, ym).Q(hc, ym, hc, ym - e1).L(hc, e1).Q(hc, 0, w, 0); break; }
      case 'rightBrace': { var e2 = Math.min(ss * A('adj1', 8333) / 100000, h / 4), ym2 = h * A('adj2', 50000) / 100000; r.M(0, 0).Q(hc, 0, hc, e2).L(hc, ym2 - e2).Q(hc, ym2, w, ym2).Q(hc, ym2, hc, ym2 + e2).L(hc, h - e2).Q(hc, h, 0, h); break; }
      case 'bracketPair': { var bp2 = ss * A('adj', 16667) / 100000; r.M(bp2, h).Q(0, h, 0, h - bp2).L(0, bp2).Q(0, 0, bp2, 0); r.M(w - bp2, 0).Q(w, 0, w, bp2).L(w, h - bp2).Q(w, h, w - bp2, h); break; }
      case 'bracePair': { var bq = ss * A('adj', 8333) / 100000; r.M(bq * 2, h).Q(bq, h, bq, h - bq).L(bq, vc + bq).Q(bq, vc, 0, vc).Q(bq, vc, bq, vc - bq).L(bq, bq).Q(bq, 0, bq * 2, 0); r.M(w - bq * 2, 0).Q(w - bq, 0, w - bq, bq).L(w - bq, vc - bq).Q(w - bq, vc, w, vc).Q(w - bq, vc, w - bq, vc + bq).L(w - bq, h - bq).Q(w - bq, h, w - bq * 2, h); break; }
      case 'wedgeRectCallout': case 'wedgeRoundRectCallout': case 'wedgeEllipseCallout': {
        var tx = hc + w * A('adj1', -20833) / 100000, ty = vc + h * A('adj2', 62500) / 100000;
        if (prst === 'wedgeEllipseCallout') r.ellipse(hc, vc, w / 2, h / 2);
        else if (prst === 'wedgeRoundRectCallout') { var wr = ss * 16667 / 100000; roundRect(r, w, h, wr, wr, wr, wr); }
        else r.rect(0, 0, w, h);
        // the pointer: a triangle from two points inside the body to the tip
        var ang2 = Math.atan2(ty - vc, tx - hc), bw = Math.min(w, h) * 0.18, px2 = Math.cos(ang2 + Math.PI / 2) * bw, py2 = Math.sin(ang2 + Math.PI / 2) * bw;
        var bx2 = hc + Math.cos(ang2) * Math.min(w, h) * 0.3, by2 = vc + Math.sin(ang2) * Math.min(w, h) * 0.3;
        r.M(bx2 - px2, by2 - py2).L(tx, ty).L(bx2 + px2, by2 + py2).Z();
        return { rec: r, open: false, extra: null, union: true };
      }
      case 'cloud': case 'cloudCallout': r.ellipse(hc, vc, w / 2, h / 2); return { rec: r, open: false, approx: true };
      default: return null;
    }
    return { rec: r, open: !!OPEN[prst], extra: extra };
  }
  function ellPt(rx, ry, deg) { var t = deg * Math.PI / 180, tp = Math.atan2(rx * Math.sin(t), ry * Math.cos(t)); return [rx * Math.cos(tp), ry * Math.sin(tp)]; }
  function roundRect(r, w, h, tl, tr, br, bl) {
    r.M(tl, 0).L(w - tr, 0); if (tr) r.A(tr, tr, 270, 90); r.L(w, h - br); if (br) r.A(br, br, 0, 90); r.L(bl, h); if (bl) r.A(bl, bl, 90, 90); r.L(0, tl); if (tl) r.A(tl, tl, 180, 90); r.Z();
  }
  function star(r, n, w, h, inner, hf, vf) {
    var rx = w / 2 * hf, ry = h / 2 * vf, cy = h / 2 * vf, cx = w / 2, pts = [];
    if (n === 4 || n === 8 || n === 12) cy = h / 2;
    if (n === 6) { rx = w / 2; ry = h / 2; cy = h / 2; }
    for (var i = 0; i < n * 2; i++) { var a = -Math.PI / 2 + i * Math.PI / n, k = i % 2 ? inner : 1; pts.push(cx + rx * k * Math.cos(a), cy + ry * k * Math.sin(a)); }
    r.poly(pts);
  }
  // inner rectangle PowerPoint uses for text in some shapes: [l, t, r, b] in px
  function textRect(prst, w, h, adj) {
    switch (prst) {
      case 'ellipse': case 'flowChartConnector': case 'wedgeEllipseCallout': { var k = (1 - Math.SQRT1_2) / 2; return [w * k, h * k, w * (1 - k), h * (1 - k)]; }
      case 'roundRect': { var rr = Math.min(w, h) * Math.min(adj && adj.adj != null ? adj.adj : 16667, 50000) / 100000 * 0.29289; return [rr, rr, w - rr, h - rr]; }
      case 'diamond': case 'flowChartDecision': return [w / 4, h / 4, w * 3 / 4, h * 3 / 4];
      case 'triangle': return [w / 4, h / 2, w * 3 / 4, h];
      case 'hexagon': case 'octagon': return [w / 8, h / 8, w * 7 / 8, h * 7 / 8];
      case 'rightArrow': case 'leftArrow': return [w * 0.1, h / 4, w * 0.9, h * 3 / 4];
      default: return [0, 0, w, h];
    }
  }

  // ---------- custom geometry (freeforms), with the DrawingML guide formulas ----------
  function guides(gdLst, vars) {
    kids(gdLst, 'gd').forEach(function (gd) { vars[at(gd, 'name')] = formula(at(gd, 'fmla') || '', vars); });
    return vars;
  }
  function formula(f, v) {
    var p = f.trim().split(/\s+/), op = p[0];
    function g(i) { var s = p[i]; if (s == null) return 0; if (/^-?[\d.]+$/.test(s)) return +s; return v[s] != null ? v[s] : 0; }
    var deg = Math.PI / 180 / 60000;
    switch (op) {
      case 'val': return g(1);
      case '*/': return g(3) ? g(1) * g(2) / g(3) : 0;
      case '+-': return g(1) + g(2) - g(3);
      case '+/': return g(3) ? (g(1) + g(2)) / g(3) : 0;
      case '?:': return g(1) > 0 ? g(2) : g(3);
      case 'abs': return Math.abs(g(1));
      case 'at2': return Math.atan2(g(2), g(1)) / deg;
      case 'cat2': return g(1) * Math.cos(Math.atan2(g(3), g(2)));
      case 'sat2': return g(1) * Math.sin(Math.atan2(g(3), g(2)));
      case 'cos': return g(1) * Math.cos(g(2) * deg);
      case 'sin': return g(1) * Math.sin(g(2) * deg);
      case 'tan': return g(1) * Math.tan(g(2) * deg);
      case 'max': return Math.max(g(1), g(2));
      case 'min': return Math.min(g(1), g(2));
      case 'mod': return Math.sqrt(g(1) * g(1) + g(2) * g(2) + g(3) * g(3));
      case 'pin': return g(2) < g(1) ? g(1) : g(2) > g(3) ? g(3) : g(2);
      case 'sqrt': return Math.sqrt(Math.max(0, g(1)));
      default: return 0;
    }
  }
  function custom(cust, w, h) {
    var r = new Rec(), anyOpen = false, noFillAll = true;
    var W = w * EMU, H = h * EMU;
    var vars = { w: W, h: H, l: 0, t: 0, r: W, b: H, wd2: W / 2, hd2: H / 2, hc: W / 2, vc: H / 2, ss: Math.min(W, H), ls: Math.max(W, H), cd2: 10800000, cd4: 5400000, cd8: 2700000, '3cd4': 16200000, '3cd8': 8100000, '5cd8': 13500000, '7cd8': 18900000, wd4: W / 4, hd4: H / 4, wd8: W / 8, hd8: H / 8, wd3: W / 3, hd3: H / 3, wd6: W / 6, hd6: H / 6, ssd2: Math.min(W, H) / 2, ssd4: Math.min(W, H) / 4, ssd8: Math.min(W, H) / 8 };
    guides(kid(cust, 'avLst'), vars); guides(kid(cust, 'gdLst'), vars);
    var noFillParts = [], strokeParts = [];
    kids(kid(cust, 'pathLst'), 'path').forEach(function (p) {
      var pw = num(at(p, 'w'), 0), ph = num(at(p, 'h'), 0);
      var sx = pw ? w / pw : 1 / EMU, sy = ph ? h / ph : 1 / EMU;
      var target = r;
      var pf = at(p, 'fill') === 'none', ps = at(p, 'stroke') === 'false';
      if (pf || ps) target = new Rec();
      function val(s) { return /^-?[\d.]+$/.test(s || '') ? +s : (vars[s] != null ? vars[s] : 0); }
      function pt(e) { return [val(at(e, 'x')) * sx, val(at(e, 'y')) * sy]; }
      var closed = false;
      for (var c = p.firstElementChild; c; c = c.nextElementSibling) {
        var pts = kids(c, 'pt').map(pt);
        switch (c.localName) {
          case 'moveTo': target.M(pts[0][0], pts[0][1]); break;
          case 'lnTo': target.L(pts[0][0], pts[0][1]); break;
          case 'cubicBezTo': if (pts.length === 3) target.C(pts[0][0], pts[0][1], pts[1][0], pts[1][1], pts[2][0], pts[2][1]); break;
          case 'quadBezTo': if (pts.length === 2) target.Q(pts[0][0], pts[0][1], pts[1][0], pts[1][1]); break;
          case 'arcTo': target.A(val(at(c, 'wR')) * sx, val(at(c, 'hR')) * sy, val(at(c, 'stAng')) / 60000, val(at(c, 'swAng')) / 60000); break;
          case 'close': target.Z(); closed = true; break;
        }
      }
      if (!closed) anyOpen = true;
      if (!pf) noFillAll = false;
      if (pf && !ps) strokeParts.push(target); else if (ps && !pf) noFillParts.push(target);
    });
    return { rec: r, open: anyOpen && noFillAll, extra: strokeParts.length ? strokeParts : null, fillOnly: noFillParts.length ? noFillParts : null };
  }

  // ---------- fonts ----------
  var SUBS = { 'calibri': 'Carlito', 'calibri light': 'Carlito', 'carlito': 'Carlito', 'cambria': 'Caladea', 'cambria math': 'Caladea', 'caladea': 'Caladea', 'arial': 'Liberation Sans', 'helvetica': 'Liberation Sans', 'helvetica neue': 'Liberation Sans', 'arial nova': 'Liberation Sans', 'liberation sans': 'Liberation Sans', 'arimo': 'Liberation Sans', 'times new roman': 'Liberation Serif', 'times': 'Liberation Serif', 'tinos': 'Liberation Serif', 'liberation serif': 'Liberation Serif', 'courier new': 'Liberation Mono', 'courier': 'Liberation Mono', 'cousine': 'Liberation Mono', 'liberation mono': 'Liberation Mono' };
  // ascent / descent as a share of the font size (Windows metrics, which PowerPoint uses)
  var METRICS = { 'Carlito': [0.952, 0.269], 'Caladea': [0.950, 0.222], 'Liberation Sans': [0.905, 0.212], 'Liberation Serif': [0.891, 0.216], 'Liberation Mono': [0.833, 0.300] };
  function substitute(name) {
    var k = (name || '').toLowerCase().trim();
    if (SUBS[k]) return SUBS[k];
    if (/mono|courier|consolas|code/.test(k)) return 'Liberation Mono';
    if (/times|georgia|garamond|book|roman|palatino|minion|baskerville|cambria|serif/.test(k) && !/sans/.test(k)) return 'Liberation Serif';
    return 'Liberation Sans';
  }
  var stackCache = {};
  function fontStack(name) {
    name = name || 'Calibri';
    if (stackCache[name]) return stackCache[name];
    var s = substitute(name), clean = name.replace(/["\\]/g, '');
    return (stackCache[name] = (s.toLowerCase() === clean.toLowerCase() ? '"' + s + '"' : '"' + clean + '", "' + s + '"') + ', sans-serif');
  }
  function fontMetrics(name) { return METRICS[substitute(name)] || [0.9, 0.25]; }
  function cssFont(s, px) { return (s.i ? 'italic ' : '') + (s.b ? 'bold ' : '') + px.toFixed(3) + 'px ' + fontStack(s.font); }

  var mctx = null, mcache = new Map(), hasLetterSpacing = null;
  function measurer() { if (!mctx) { var c = typeof OffscreenCanvas !== 'undefined' ? new OffscreenCanvas(8, 8) : document.createElement('canvas'); mctx = c.getContext('2d'); hasLetterSpacing = 'letterSpacing' in mctx; } return mctx; }
  function measure(text, font, spc) {
    var key = font + '|' + (spc || 0) + '|' + text, v = mcache.get(key);
    if (v !== undefined) return v;
    var c = measurer(); c.font = font;
    if (hasLetterSpacing) c.letterSpacing = (spc || 0) + 'px';
    v = c.measureText(text).width;
    if (spc && !hasLetterSpacing) v += spc * text.length;
    if (mcache.size > 200000) mcache.clear();
    mcache.set(key, v);
    return v;
  }

  // ---------- bullets and numbering ----------
  var WINGDINGS = { 'l': '\u25CF', 'n': '\u25A0', 'q': '\u274F', 'v': '\u2756', 'u': '\u25C6', '\u00D8': '\u27A2', '\u00A7': '\u25AA', '\u00FC': '\u2714', '\u00FB': '\u2718', 'o': '\u25A1', 'p': '\u25A1', '\u00E0': '\u2192', '\u00E8': '\u2794', '\u00F0': '\u21E8', '\u00A8': '\u25FB', 'Ø': '\u27A2', 'ü': '\u2714' };
  function bulletChar(ch, font) {
    var f = (font || '').toLowerCase();
    if (/wingdings/.test(f)) return WINGDINGS[ch] || '\u2022';
    if (f === 'symbol') return ch === '\u00B7' ? '\u2022' : ch === '\u00A8' ? '\u25C6' : ch;
    return ch;
  }
  function roman(n) { var v = [1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1], s = ['m', 'cm', 'd', 'cd', 'c', 'xc', 'l', 'xl', 'x', 'ix', 'v', 'iv', 'i'], o = ''; for (var i = 0; i < v.length; i++) while (n >= v[i]) { o += s[i]; n -= v[i]; } return o; }
  function alpha(n) { var o = ''; while (n > 0) { n--; o = String.fromCharCode(97 + n % 26) + o; n = Math.floor(n / 26); } return o; }
  function autoNumber(scheme, n) {
    var m = /^(arabic|alphaLc|alphaUc|romanLc|romanUc|circleNum)\w*?(Period|ParenR|ParenBoth|Plain|Minus|DbPlain|DbPeriod)?$/.exec(scheme || 'arabicPeriod') || [];
    var base = m[1] || 'arabic', s;
    s = base === 'alphaLc' ? alpha(n) : base === 'alphaUc' ? alpha(n).toUpperCase() : base === 'romanLc' ? roman(n) : base === 'romanUc' ? roman(n).toUpperCase() : String(n);
    var t = m[2] || (/Plain$/.test(scheme || '') ? 'Plain' : 'Period');
    return t === 'ParenR' ? s + ')' : t === 'ParenBoth' ? '(' + s + ')' : t === 'Plain' || t === 'DbPlain' ? s : t === 'Minus' ? s + ' -' : s + '.';
  }

  // ---------- text layout ----------
  // body = { ins:{l,t,r,b}, anchor:'t'|'ctr'|'b', anchorCtr, wrap, vert, autofit:{type,fontScale,lnRed}, paras:[para] }
  // para = { algn, marL, indent, lnSpc:{pct}|{pts}, spcBef, spcAft, bullet, tabs:[px], defTab, runs:[{t, s, br}], endS }
  // style s = { sz(pt), b, i, u, strike, c:[r,g,b,a], font, baseline, cap, hl, spc(pt), link }
  var PX = 96 / 72;
  function layoutText(body, W, H) {
    var fit = body.autofit;
    var fs = fit && fit.type === 'norm' ? (fit.fontScale || 1) : 1, lr = fit && fit.type === 'norm' ? (fit.lnRed || 0) : 0;
    var vert = body.vert === 'vert' || body.vert === 'eaVert' || body.vert === 'vert270' || body.vert === 'wordArtVert' || body.vert === 'mongolianVert' || body.vert === 'wordArtVertRtl';
    var BW = vert ? H : W, BH = vert ? W : H;
    var L = layoutOnce(body, BW, fs, lr);
    var avail = BH - body.ins.t - body.ins.b;
    if (fit && fit.type === 'norm') {
      var guard = 0;
      while (L.height > avail * 1.03 + 1 && fs > 0.25 && guard++ < 24) { fs *= 0.93; lr = Math.min(0.2, lr + 0.02); L = layoutOnce(body, BW, fs, lr); }
    }
    var top = body.ins.t;
    if (body.anchor === 'ctr') top = body.ins.t + (avail - L.height) / 2;
    else if (body.anchor === 'b') top = BH - body.ins.b - L.height;
    L.top = top; L.vert = vert ? body.vert : null; L.BW = BW; L.BH = BH; L.W = W; L.H = H;
    if (body.anchorCtr && body.wrap !== false) { // centre the block horizontally
      var mx = 0; L.lines.forEach(function (ln) { mx = Math.max(mx, ln.right); });
      L.shift = Math.max(0, (BW - body.ins.l - body.ins.r - (mx - body.ins.l)) / 2);
    } else L.shift = 0;
    return L;
  }
  function layoutOnce(body, W, fs, lr) {
    var ins = body.ins, innerL = ins.l, innerW = W - ins.l - ins.r;
    var wrap = body.wrap !== false && innerW > 0;
    if (innerW <= 0) innerW = 1;
    var lines = [], y = 0, counters = [], paraBoxes = [], prevAft = 0;
    body.paras.forEach(function (p, pi) {
      var hasText = p.runs.some(function (r) { return r.t && r.t.length; });
      // numbering counters
      if (p.bullet && p.bullet.kind === 'num' && hasText) {
        var lv = p.lvl || 0;
        for (var k = lv + 1; k < 9; k++) counters[k] = 0;
        counters[lv] = (counters[lv] ? counters[lv] + 1 : (p.bullet.startAt || 1));
        p._num = counters[lv];
      } else if (hasText) { for (var k2 = (p.lvl || 0); k2 < 9; k2++) counters[k2] = 0; }
      var firstSz = (p.runs.find(function (r) { return r.t; }) || {}).s || p.endS || { sz: 18 };
      var spB = p.spcBef ? (p.spcBef.pts != null ? p.spcBef.pts * PX : p.spcBef.pct * firstSz.sz * fs * PX) : 0;
      var spA = p.spcAft ? (p.spcAft.pts != null ? p.spcAft.pts * PX : p.spcAft.pct * firstSz.sz * fs * PX) : 0;
      if (pi > 0) y += Math.max(0, spB); // like PowerPoint, no space before the first paragraph
      void prevAft;
      var startY = y;
      var marL = p.marL || 0, indent = p.indent || 0;
      var firstX = Math.max(0, marL + indent);
      // pieces
      var items = [], bulletItem = null;
      if (p.bullet && p.bullet.kind !== 'none' && hasText) {
        var bs = Object.assign({}, firstSz);
        if (p.bullet.font) bs.font = p.bullet.font;
        if (p.bullet.c) bs.c = p.bullet.c;
        bs.u = false; bs.strike = false; bs.hl = null; bs.link = null; bs.baseline = 0;
        var bsz = p.bullet.szPts != null ? p.bullet.szPts : firstSz.sz * (p.bullet.szPct != null ? p.bullet.szPct : 1);
        bs.sz = bsz;
        var btxt = p.bullet.kind === 'num' ? autoNumber(p.bullet.scheme, p._num || 1) : bulletChar(p.bullet.char || '\u2022', p.bullet.font);
        if (/wingdings|symbol/i.test(p.bullet.font || '')) bs.font = firstSz.font;
        bulletItem = { text: btxt, s: bs, px: bsz * fs * PX };
        bulletItem.font = cssFont(bs, bulletItem.px); bulletItem.w = measure(btxt, bulletItem.font, 0);
      }
      p.runs.forEach(function (r) {
        if (r.br) { items.push({ br: true, s: r.s }); return; }
        var t = r.t || ''; if (!t) return;
        var s = r.s; if (s.cap === 'all') t = t.toUpperCase();
        var px = s.sz * fs * PX * (s.baseline ? 2 / 3 : 1);
        var font = cssFont(s, px), spc = (s.spc || 0) * PX * fs;
        var parts = t.split(/(\t|[ \u00A0\u2009\u200A]+|[^ \t\u00A0\u2009\u200A]*?[-\u2013\u2014\/](?=[^ \t\-\u2013\u2014\/])|[\u3000-\u9FFF\uAC00-\uD7AF])/);
        parts.forEach(function (tx) { if (!tx) return; items.push({ text: tx, s: s, px: px, font: font, spc: spc, space: /^[ \u00A0\u2009\u200A]+$/.test(tx) && tx.indexOf('\u00A0') < 0, tab: tx === '\t', w: tx === '\t' ? 0 : measure(tx, font, spc) }); });
      });
      // line building
      var lineItems = [], x = firstX, lineStart = firstX, plines = [];
      if (bulletItem) {
        var bx = firstX;
        bulletItem.x = bx;
        lineItems.push(bulletItem);
        var tx0 = indent < 0 ? Math.max(marL, bx + bulletItem.w) : bx + bulletItem.w + bulletItem.px * 0.25;
        x = tx0; lineStart = firstX;
      }
      function tabStop(cur) {
        var tabs = p.tabs || [];
        for (var i = 0; i < tabs.length; i++) if (tabs[i] > cur + 0.5) return tabs[i];
        var d = p.defTab || 96; return (Math.floor(cur / d + 1e-6) + 1) * d;
      }
      function flush(endsPara) {
        plines.push({ items: lineItems, start: lineStart, endsPara: endsPara });
        lineItems = []; x = marL; lineStart = marL;
      }
      for (var i = 0; i < items.length; i++) {
        var it = items[i];
        if (it.br) { lineItems.push({ text: '', s: it.s, px: it.s.sz * fs * PX, w: 0, empty: true }); flush(false); continue; }
        if (it.tab) { var nx = tabStop(x); it.x = x; it.w = nx - x; lineItems.push(it); x = nx; continue; }
        if (it.space) { it.x = x; lineItems.push(it); x += it.w; continue; }
        if (wrap && x + it.w > innerW + 0.01 && lineItems.some(function (q) { return !q.space && q !== bulletItem && !q.empty; })) {
          // drop trailing spaces before breaking
          flush(false);
        }
        if (wrap && it.w > innerW - x + 0.01 && it.text.length > 1) {
          // a word longer than the line: break it by letters
          var chars = Array.from(it.text), chunk = '';
          for (var c = 0; c < chars.length; c++) {
            var test = chunk + chars[c];
            if (chunk && x + measure(test, it.font, it.spc) > innerW + 0.01) {
              var piece = Object.assign({}, it, { text: chunk, w: measure(chunk, it.font, it.spc), x: x }); lineItems.push(piece); flush(false); chunk = chars[c];
            } else chunk = test;
          }
          if (chunk) { var last = Object.assign({}, it, { text: chunk, w: measure(chunk, it.font, it.spc), x: x }); lineItems.push(last); x += last.w; }
          continue;
        }
        it.x = x; lineItems.push(it); x += it.w;
      }
      flush(true);
      // metrics, alignment
      var ppx = (p.endS ? p.endS.sz : firstSz.sz) * fs * PX;
      var pbox = { x0: Infinity, x1: -Infinity, y0: startY, y1: startY, lines: [] };
      plines.forEach(function (pl, li) {
        var asc = 0, dsc = 0, maxPx = 0, any = false;
        pl.items.forEach(function (it2) {
          if (it2.empty && pl.items.length > 1) return;
          var m = fontMetrics(it2.s.font); var pxv = it2.px * (it2.s.baseline ? 1.5 : 1);
          asc = Math.max(asc, m[0] * pxv); dsc = Math.max(dsc, m[1] * pxv); maxPx = Math.max(maxPx, pxv); any = true;
        });
        if (!any) { var m2 = fontMetrics((p.endS || firstSz).font); asc = m2[0] * ppx; dsc = m2[1] * ppx; maxPx = ppx; }
        var natural = asc + dsc, lh, base;
        if (p.lnSpc && p.lnSpc.pts != null) { lh = p.lnSpc.pts * PX; base = lh * asc / (natural || 1); }
        else {
          var pct = p.lnSpc && p.lnSpc.pct != null ? p.lnSpc.pct : 1;
          pct = Math.max(pct * 0.5, pct - lr);
          lh = natural * pct; base = lh - dsc * (pct < 1 ? pct : 1);
        }
        // trailing spaces do not count for alignment
        var vis = pl.items.slice(); while (vis.length && vis[vis.length - 1].space) vis.pop();
        var right = vis.length ? vis[vis.length - 1].x + vis[vis.length - 1].w : pl.start;
        var left = pl.start, avail = innerW - left, used = right - left, off = 0;
        if (!wrap) avail = Math.max(innerW - left, used);
        var al = p.algn || 'l';
        if (al === 'ctr') off = (avail - used) / 2;
        else if (al === 'r') off = avail - used;
        else if ((al === 'just' && !pl.endsPara) || al === 'dist') {
          var spaces = vis.filter(function (q) { return q.space; });
          if (spaces.length && used < avail) { var extra = (avail - used) / spaces.length, acc = 0; pl.items.forEach(function (q) { q.x += acc; if (q.space) acc += extra; }); right += avail - used; }
        }
        pl.items.forEach(function (q) { q.x += off + innerL; });
        var lnObj = { y: y, h: lh, base: y + base, items: pl.items, para: pi, left: left + off + innerL, right: right + off + innerL, asc: asc, dsc: dsc };
        lines.push(lnObj); pbox.lines.push(lines.length - 1);
        pbox.x0 = Math.min(pbox.x0, lnObj.left); pbox.x1 = Math.max(pbox.x1, lnObj.right);
        y += lh;
        void li; void maxPx;
      });
      pbox.y1 = y;
      paraBoxes.push(pbox);
      y += Math.max(0, spA); prevAft = spA;
    });
    return { lines: lines, height: y, paras: paraBoxes, fontScale: fs };
  }
  // paint text; only: optional Set of paragraph indexes to draw (null = all)
  function drawText(ctx, L, only) {
    ctx.save();
    if (L.vert === 'vert270') { ctx.translate(0, L.H); ctx.rotate(-Math.PI / 2); }
    else if (L.vert) { ctx.translate(L.W, 0); ctx.rotate(Math.PI / 2); }
    ctx.translate(L.shift || 0, L.top);
    ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left';
    var supportsLS = 'letterSpacing' in ctx;
    L.lines.forEach(function (ln) {
      if (only && !only.has(ln.para)) return;
      ln.items.forEach(function (it) {
        if (it.empty || !it.text) return;
        var s = it.s, by = ln.base - (s.baseline ? s.baseline * it.px * 1.5 : 0);
        if (s.hl) { ctx.fillStyle = css(s.hl); ctx.fillRect(it.x, ln.base - ln.asc, it.w, ln.asc + ln.dsc); }
        if (it.tab || (it.space && !s.u && !s.strike)) return;
        ctx.font = it.font || cssFont(s, it.px);
        if (supportsLS) ctx.letterSpacing = (it.spc || 0) + 'px';
        ctx.fillStyle = css(s.c || [0, 0, 0, 1]);
        if (!it.space) ctx.fillText(it.text, it.x, by);
        if (s.u || s.strike) {
          var th = Math.max(it.px * 0.06, 0.5);
          if (s.u) ctx.fillRect(it.x, by + it.px * 0.12, it.w, th);
          if (s.strike) ctx.fillRect(it.x, by - it.px * 0.3, it.w, th);
        }
      });
    });
    if (supportsLS) ctx.letterSpacing = '0px';
    ctx.restore();
  }
  // rectangles of linked runs, in box coordinates
  function linkRects(L) {
    var out = [];
    L.lines.forEach(function (ln) {
      ln.items.forEach(function (it) {
        if (!it.s || !it.s.link || !it.w) return;
        var last = out[out.length - 1];
        var r = { x: it.x + (L.shift || 0), y: L.top + ln.base - ln.asc, w: it.w, h: ln.asc + ln.dsc, link: it.s.link };
        if (last && last.link === it.s.link && Math.abs(last.y - r.y) < 0.5 && Math.abs(last.x + last.w - r.x) < 1) last.w = r.x + r.w - last.x; else out.push(r);
      });
    });
    if (L.vert) out.forEach(function (r) { var x = r.x, y = r.y, w = r.w, h = r.h; if (L.vert === 'vert270') { r.x = y; r.y = L.H - x - w; } else { r.x = L.W - y - h; r.y = x; } r.w = h; r.h = w; });
    return out;
  }

  window.DNEPPptxDraw = {
    EMU: EMU, kids: kids, kid: kid, desc: desc, firstDesc: firstDesc, path: path, num: num, at: at,
    colour: colour, css: css, fill: fill, gradFill: gradFill, firstColourOfFill: firstColourOfFill, paintStyle: paintStyle,
    line: line, applyLine: applyLine, drawArrowHead: drawArrowHead, arrowInset: arrowInset,
    Rec: Rec, preset: preset, custom: custom, textRect: textRect,
    substitute: substitute, fontStack: fontStack, fontMetrics: fontMetrics, cssFont: cssFont, measure: measure,
    layoutText: layoutText, drawText: drawText, linkRects: linkRects, autoNumber: autoNumber
  };
})();
