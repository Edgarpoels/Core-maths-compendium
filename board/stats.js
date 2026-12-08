/* DNEP Board (stage 3, 8 Dec 2026): stats.js — quick statistics charts.
 * One kind of item, `chart`, drawn at its own origin so select, move, resize, turn, undo, autosave and "Save as PDF" work
 * with no extra code. It is made from typed numbers in the Charts tab of the Maths panel (maths.js calls
 * window.DNEPBoardStats.render(containerEl)); with a chart selected, the tab shows "Edit this chart".
 *   { t:'chart', ct, title, xl, yl, rows: [[label, value]], cls: [[class, frequency]], xy: [[x, y]], raw, color,
 *     grid, vals, zero, angles, work, sym, per, bf, fit, mean, leaf, ord, five, show5, fd, tbl, join, qlines }
 *   ct: bar | vline | pict | pie | line | scatter | stem | hist | box | cf
 *   Each family keeps its own data (rows: label + value; cls: class + frequency; xy: pairs; raw: typed numbers), so
 *   changing between charts of the same family keeps what was typed.
 * Quartiles (box plots) use the (n + 1)/4 position with interpolation. No eval anywhere: numbers are read by hand. */
(function () {
  'use strict';
  var B = window.DNEPBoard, G = window.DNEPBoardGeom;
  if (!B || !G) return;
  var FONT = G.FONT, MINUS = '−', INK = '#1D2B22';
  // Okabe–Ito. Pies: six hues in an order that keeps neighbours apart for colour-blind readers, each with its own pattern.
  var PIE = ['#0072B2', '#E69F00', '#009E73', '#D55E00', '#56B4E9', '#CC79A7'];
  var COLS = ['#0072B2', '#D55E00', '#009E73', '#CC79A7', '#E69F00', '#000000'];
  var CNAMES = { '#0072B2': 'Blue', '#D55E00': 'Vermilion', '#009E73': 'Bluish green', '#CC79A7': 'Reddish purple', '#E69F00': 'Orange', '#000000': 'Black' };
  var PATS = ['none', 'diag', 'dots', 'cross', 'horiz', 'back', 'vert', 'grid'];
  var TYPES = {
    bar: { name: 'Bar chart', fam: 'rows' },
    vline: { name: 'Vertical line chart', fam: 'rows' },
    pict: { name: 'Pictogram', fam: 'rows' },
    pie: { name: 'Pie chart', fam: 'rows' },
    line: { name: 'Line graph', fam: 'rows' },
    scatter: { name: 'Scatter graph', fam: 'xy' },
    stem: { name: 'Stem and leaf', fam: 'raw' },
    box: { name: 'Box plot', fam: 'raw' },
    hist: { name: 'Histogram', fam: 'cls' },
    cf: { name: 'Cumulative frequency', fam: 'cls' }
  };
  var ORDER = ['bar', 'vline', 'pict', 'pie', 'line', 'scatter', 'stem', 'box', 'hist', 'cf'];
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  /* ======================================================================================================
   * 1. Reading numbers (by hand: no eval)
   * ====================================================================================================== */
  function num(s) {
    if (s == null) return NaN;
    s = String(s).trim().replace(/[−–]/g, '-').replace(/^£|%$/g, '').replace(/,(?=\d{3}(\D|$))/g, '');
    if (!s) return NaN;
    return /^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(s) ? parseFloat(s) : NaN;
  }
  // a list of numbers typed or pasted: "3, 5, 5, 7" or one per line
  function numList(s) {
    var out = [], bad = 0;
    String(s || '').split(/[\s,;]+/).forEach(function (w) { if (!w) return; var v = num(w); if (isFinite(v)) out.push(v); else bad++; });
    return { vals: out, bad: bad };
  }
  // groups for box plots: one per line, "Class A: 3, 5, 7" or just numbers
  function groups(raw) {
    var out = [], bad = 0;
    String(raw || '').split(/\n/).forEach(function (line) {
      if (!line.trim()) return;
      var m = /^\s*([^:0-9−\-.][^:]*):(.*)$/.exec(line), label = '', rest = line;
      if (m) { label = m[1].trim(); rest = m[2]; }
      var l = numList(rest); bad += l.bad;
      if (l.vals.length) out.push({ label: label, vals: l.vals });
    });
    return { groups: out, bad: bad };
  }
  // the two ends of a class: "10 < t ≤ 20", "10-20", "10 to 20", "−5 ≤ x < 0"
  function bounds(label) {
    var s = String(label || '').replace(/[−–—]/g, '-'), re = /\d*\.?\d+/g, m, nums = [];
    while ((m = re.exec(s)) && nums.length < 2) {
      var v = parseFloat(m[0]), i = m.index;
      if (i > 0 && s.charAt(i - 1) === '-' && (i === 1 || /[\s<≤(=]/.test(s.charAt(i - 2)))) v = -v;
      nums.push(v);
    }
    return nums.length === 2 && nums[1] > nums[0] ? [nums[0], nums[1]] : null;
  }
  function fmt(v, dp) {
    if (!isFinite(v)) return '';
    var k = Math.pow(10, dp == null ? 4 : dp), r = Math.round(v * k) / k;
    if (Math.abs(r) < 1e-9) r = 0;
    return String(r).replace('-', MINUS);
  }
  function ticks(lo, hi, n) {
    if (!(hi > lo)) { var c = lo; lo = c - 1; hi = c + 1; if (c === 0) lo = 0; }
    var raw = (hi - lo) / Math.max(1, n), mag = Math.pow(10, Math.floor(Math.log(raw) / Math.LN10)), f = raw / mag;
    var st = (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * mag;
    var a = Math.floor(lo / st + 1e-9) * st, b = Math.ceil(hi / st - 1e-9) * st, list = [];
    for (var v = a, i = 0; v <= b + st * 1e-6 && i < 60; v += st, i++) list.push(Math.round(v / st) * st);
    return { lo: a, hi: b, step: st, list: list };
  }
  function quart(a, p) {   // a sorted; the (n + 1)p-th value, interpolated
    var n = a.length, pos = p * (n + 1);
    if (n === 1 || pos <= 1) return a[0];
    if (pos >= n) return a[n - 1];
    var i = Math.floor(pos), f = pos - i;
    return a[i - 1] + f * (a[i] - a[i - 1]);
  }
  function five(vals) {
    var a = vals.slice().sort(function (x, y) { return x - y; });
    return [a[0], quart(a, 0.25), quart(a, 0.5), quart(a, 0.75), a[a.length - 1]];
  }
  // the data each chart uses, with a count of what could not be read
  function rowsData(it) {
    var out = [], bad = 0;
    (it.rows || []).forEach(function (r) { if (!String(r[0] || '').trim() && !String(r[1] || '').trim()) return; var v = num(r[1]); if (isFinite(v)) out.push({ label: String(r[0] || '').trim(), v: v }); else bad++; });
    return { rows: out, bad: bad };
  }
  function clsData(it) {
    var out = [], bad = 0;
    (it.cls || []).forEach(function (r) {
      if (!String(r[0] || '').trim() && !String(r[1] || '').trim()) return;
      var b = bounds(r[0]), f = num(r[1]);
      if (b && isFinite(f) && f >= 0) out.push({ label: String(r[0]).trim(), a: b[0], b: b[1], f: f }); else bad++;
    });
    out.sort(function (x, y) { return x.a - y.a; });
    return { cls: out, bad: bad };
  }
  function xyData(it) {
    var out = [], bad = 0;
    (it.xy || []).forEach(function (r) { if (!String(r[0] || '').trim() && !String(r[1] || '').trim()) return; var x = num(r[0]), y = num(r[1]); if (isFinite(x) && isFinite(y)) out.push([x, y]); else bad++; });
    return { pts: out, bad: bad };
  }
  function fitLine(pts) {
    var n = pts.length; if (n < 2) return null;
    var mx = 0, my = 0; pts.forEach(function (p) { mx += p[0]; my += p[1]; }); mx /= n; my /= n;
    var sxy = 0, sxx = 0; pts.forEach(function (p) { sxy += (p[0] - mx) * (p[1] - my); sxx += (p[0] - mx) * (p[0] - mx); });
    if (!sxx) return null;
    var b = sxy / sxx; return { m: b, c: my - b * mx, mx: mx, my: my };
  }

  /* ======================================================================================================
   * 2. Drawing helpers (page units; sizes grow with the chart so resizing keeps it in proportion)
   * ====================================================================================================== */
  var mctx = document.createElement('canvas').getContext('2d');
  function kit(it, opt) {
    opt = opt || {};
    var dark = !!(opt.page && B.isDark(opt.page)), s = Math.max(0.25, Math.min(it.w / 640, it.h / 420));
    return { s: s, fs: Math.max(5, 15 * s), icon: !!opt.icon, dark: dark, ink: dark ? '#F4F1E6' : INK,
      grid: dark ? 'rgba(255,255,255,.2)' : 'rgba(29,43,34,.16)', hair: 1 / (opt.scale || 1), paper: dark ? '#26302B' : '#FFFFFF' };
  }
  function font(K, size, bold) { return (bold ? '600 ' : '400 ') + (size || 1) * K.fs + 'px ' + FONT; }
  function tw(ctx, K, s, size, bold) { if (K.icon) return 0; ctx.font = font(K, size, bold); return ctx.measureText(String(s)).width; }
  function tx(ctx, K, s, x, y, o) {
    if (K.icon || s == null || s === '') return;
    o = o || {}; s = String(s);
    var size = o.size || 1;
    ctx.font = font(K, size, o.bold);
    if (o.maxw > 0) {
      var w = ctx.measureText(s).width;
      if (w > o.maxw) { size = size * Math.max(0.6, o.maxw / w); ctx.font = font(K, size, o.bold); }
      while (s.length > 2 && ctx.measureText(s).width > o.maxw) s = s.slice(0, -2) + '…';
    }
    ctx.fillStyle = o.color || K.ink; ctx.textAlign = o.align || 'left'; ctx.textBaseline = o.base || 'alphabetic';
    ctx.fillText(s, x, y);
  }
  function line(ctx, x0, y0, x1, y1) { ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); }
  function cross(ctx, x, y, r) { ctx.beginPath(); ctx.moveTo(x - r, y - r); ctx.lineTo(x + r, y + r); ctx.moveTo(x + r, y - r); ctx.lineTo(x - r, y + r); ctx.stroke(); }
  function empty(ctx, K, R, msg) {
    ctx.save(); ctx.strokeStyle = K.grid; ctx.lineWidth = Math.max(K.hair, K.s); ctx.setLineDash([6 * K.s, 5 * K.s]);
    ctx.strokeRect(R.x + 2, R.y + 2, R.w - 4, R.h - 4); ctx.restore();
    tx(ctx, K, msg || 'Type the numbers in the Charts panel.', R.x + R.w / 2, R.y + R.h / 2, { align: 'center', base: 'middle', maxw: R.w - 20, color: K.dark ? '#B9C4BC' : '#5E6B63' });
  }
  // a pattern clipped to the current path (so colour is never the only cue in a pie)
  function pattern(ctx, K, kind, box, light) {
    if (kind === 'none') return;
    ctx.save(); ctx.clip();
    ctx.strokeStyle = ctx.fillStyle = light ? 'rgba(255,255,255,.85)' : 'rgba(20,28,24,.6)';
    ctx.lineWidth = Math.max(K.hair, 1.6 * K.s);
    var g = 9 * K.s, x0 = box.x, y0 = box.y, x1 = box.x + box.w, y1 = box.y + box.h, d = box.w + box.h, i;
    ctx.beginPath();
    if (kind === 'diag' || kind === 'cross') for (i = -d; i < d; i += g) { ctx.moveTo(x0 + i, y1); ctx.lineTo(x0 + i + box.h, y0); }
    if (kind === 'back' || kind === 'cross') for (i = -d; i < d; i += g) { ctx.moveTo(x0 + i, y0); ctx.lineTo(x0 + i + box.h, y1); }
    if (kind === 'horiz' || kind === 'grid') for (i = y0 + g / 2; i < y1; i += g) { ctx.moveTo(x0, i); ctx.lineTo(x1, i); }
    if (kind === 'vert' || kind === 'grid') for (i = x0 + g / 2; i < x1; i += g) { ctx.moveTo(i, y0); ctx.lineTo(i, y1); }
    ctx.stroke();
    if (kind === 'dots') {
      for (var y = y0 + g / 2, row = 0; y < y1; y += g, row++) for (var x = x0 + (row % 2 ? g : g / 2); x < x1; x += g) { ctx.beginPath(); ctx.arc(x, y, 1.9 * K.s, 0, Math.PI * 2); ctx.fill(); }
    }
    ctx.restore();
  }
  function C(it, K) { var c = it.color || COLS[0]; return K.dark && c === '#000000' ? K.ink : c; }   // black ink turns white on dark paper
  var LIGHT_ON = { '#0072B2': 1, '#D55E00': 1, '#009E73': 1, '#000000': 1 };

  // the plot frame for charts with axes; returns the plot box and the scales
  function frame(ctx, it, K, R, o) {
    var gridOn = it.grid !== false, m;
    if (K.icon) m = { l: 4, r: 4, t: 4, b: 4 };
    else {
      var w = 0; ticks(o.y[0], o.y[1], 9).list.forEach(function (v) { w = Math.max(w, tw(ctx, K, fmt(v), 0.9)); });
      m = { l: w + K.fs * 0.8 + (o.ylab ? K.fs * 1.7 : 0), r: K.fs * 1.4, t: K.fs * 0.8, b: K.fs * (o.xrows || 1.9) + (o.xlab ? K.fs * 1.6 : 0) };
    }
    var L = { x0: R.x + m.l, y0: R.y + m.t, x1: R.x + R.w - m.r, y1: R.y + R.h - m.b };
    L.w = Math.max(10, L.x1 - L.x0); L.h = Math.max(10, L.y1 - L.y0); L.x1 = L.x0 + L.w; L.y1 = L.y0 + L.h;
    var ya = ticks(o.y[0], o.y[1], clamp(Math.floor(L.h / (K.fs * 2.4)), 2, 10));
    var Y = function (v) { return L.y1 - (v - ya.lo) / (ya.hi - ya.lo) * L.h; };
    var xa = null, X = null;
    if (o.x) { xa = ticks(o.x[0], o.x[1], clamp(Math.floor(L.w / (K.fs * 4.2)), 2, 12)); X = function (v) { return L.x0 + (v - xa.lo) / (xa.hi - xa.lo) * L.w; }; }
    var thin = Math.max(K.hair, 0.8 * K.s), axisW = Math.max(K.hair * 1.5, 1.5 * K.s), tk = K.fs * 0.35;
    ctx.save();
    if (gridOn) {
      ctx.strokeStyle = K.grid; ctx.lineWidth = thin;
      ya.list.forEach(function (v) { if (v > ya.lo) line(ctx, L.x0, Y(v), L.x1, Y(v)); });
      if (xa) xa.list.forEach(function (v) { if (v > xa.lo) line(ctx, X(v), L.y0, X(v), L.y1); });
    }
    ctx.strokeStyle = K.ink; ctx.lineWidth = axisW;
    ctx.beginPath(); ctx.moveTo(L.x0, L.y0); ctx.lineTo(L.x0, L.y1); ctx.lineTo(L.x1, L.y1); ctx.stroke();
    if (ya.lo < 0 && ya.hi > 0) { ctx.lineWidth = thin * 1.4; line(ctx, L.x0, Y(0), L.x1, Y(0)); }
    ctx.lineWidth = thin;
    ya.list.forEach(function (v) { line(ctx, L.x0 - tk, Y(v), L.x0, Y(v)); tx(ctx, K, fmt(v), L.x0 - tk - K.fs * 0.25, Y(v), { align: 'right', base: 'middle', size: 0.9 }); });
    if (xa) xa.list.forEach(function (v) { line(ctx, X(v), L.y1, X(v), L.y1 + tk); tx(ctx, K, fmt(v), X(v), L.y1 + tk + K.fs * 0.2, { align: 'center', base: 'top', size: 0.9 }); });
    if (o.xlab) tx(ctx, K, o.xlab, L.x0 + L.w / 2, R.y + R.h - K.fs * 0.3, { align: 'center', base: 'bottom', maxw: L.w });
    if (o.ylab && !K.icon) {
      ctx.save(); ctx.translate(R.x + K.fs * 0.2, L.y0 + L.h / 2); ctx.rotate(-Math.PI / 2);
      tx(ctx, K, o.ylab, 0, 0, { align: 'center', base: 'top', maxw: L.h }); ctx.restore();
    }
    ctx.restore();
    return { L: L, ya: ya, xa: xa, X: X, Y: Y };
  }
  function catLabels(ctx, K, L, cats) {
    var slot = L.w / Math.max(1, cats.length);
    cats.forEach(function (c, i) { tx(ctx, K, c, L.x0 + slot * (i + 0.5), L.y1 + K.fs * 0.5, { align: 'center', base: 'top', size: 0.92, maxw: slot * 0.96 }); });
  }

  /* ======================================================================================================
   * 3. The charts
   * ====================================================================================================== */
  var DRAW = {};
  DRAW.bar = DRAW.vline = function (ctx, it, K, R) {
    var d = rowsData(it).rows; if (!d.length) return empty(ctx, K, R);
    var lo = Math.min(0, Math.min.apply(null, d.map(function (r) { return r.v; }))), hi = Math.max(0, Math.max.apply(null, d.map(function (r) { return r.v; })));
    var F = frame(ctx, it, K, R, { y: [lo, hi], ylab: it.yl, xlab: it.xl }), L = F.L, slot = L.w / d.length, base = F.Y(clamp(0, F.ya.lo, F.ya.hi));
    catLabels(ctx, K, L, d.map(function (r) { return r.label; }));
    ctx.save();
    d.forEach(function (r, i) {
      var cx = L.x0 + slot * (i + 0.5), y = F.Y(r.v);
      if (it.ct === 'bar') { var bw = slot * 0.62; ctx.fillStyle = C(it, K); ctx.fillRect(cx - bw / 2, Math.min(y, base), bw, Math.abs(base - y)); }
      else { ctx.strokeStyle = C(it, K); ctx.lineWidth = Math.max(2 * K.hair, 3.5 * K.s); ctx.lineCap = 'butt'; line(ctx, cx, base, cx, y); }
      if (it.vals) tx(ctx, K, fmt(r.v), cx, r.v >= 0 ? y - K.fs * 0.3 : y + K.fs * 0.3, { align: 'center', base: r.v >= 0 ? 'bottom' : 'top', size: 0.9, bold: true });
    });
    ctx.restore();
  };
  DRAW.line = function (ctx, it, K, R) {
    var d = rowsData(it).rows; if (!d.length) return empty(ctx, K, R);
    var vs = d.map(function (r) { return r.v; }), lo = Math.min.apply(null, vs), hi = Math.max.apply(null, vs);
    if (it.zero !== false) { lo = Math.min(0, lo); hi = Math.max(0, hi); }
    else { var pad = (hi - lo) * 0.1 || 1; lo -= pad; hi += pad; }
    var F = frame(ctx, it, K, R, { y: [lo, hi], ylab: it.yl, xlab: it.xl }), L = F.L, slot = L.w / d.length;
    catLabels(ctx, K, L, d.map(function (r) { return r.label; }));
    ctx.save(); ctx.strokeStyle = C(it, K); ctx.lineWidth = Math.max(K.hair * 2, 2.4 * K.s); ctx.lineJoin = 'round';
    ctx.beginPath(); d.forEach(function (r, i) { var x = L.x0 + slot * (i + 0.5), y = F.Y(r.v); if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); }); ctx.stroke();
    ctx.lineWidth = Math.max(K.hair * 2, 2 * K.s);
    d.forEach(function (r, i) {
      var x = L.x0 + slot * (i + 0.5), y = F.Y(r.v); cross(ctx, x, y, 4.5 * K.s);
      if (it.vals) tx(ctx, K, fmt(r.v), x, y - K.fs * 0.55, { align: 'center', base: 'bottom', size: 0.9, bold: true });
    });
    ctx.restore();
  };
  function symbol(ctx, kind, x, y, sz) {   // x, y the top-left of a square of side sz
    var c = sz / 2;
    ctx.beginPath();
    if (kind === 'square') ctx.rect(x + sz * 0.08, y + sz * 0.08, sz * 0.84, sz * 0.84);
    else if (kind === 'star') {
      for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? sz * 0.21 : sz * 0.47; ctx.lineTo(x + c + r * Math.cos(a), y + c + 0.04 * sz + r * Math.sin(a)); }
      ctx.closePath();
    } else if (kind === 'person') {
      ctx.arc(x + c, y + sz * 0.2, sz * 0.16, 0, Math.PI * 2);
      ctx.moveTo(x + sz * 0.22, y + sz * 0.95); ctx.lineTo(x + sz * 0.22, y + sz * 0.6);
      ctx.quadraticCurveTo(x + sz * 0.22, y + sz * 0.42, x + c, y + sz * 0.42); ctx.quadraticCurveTo(x + sz * 0.78, y + sz * 0.42, x + sz * 0.78, y + sz * 0.6);
      ctx.lineTo(x + sz * 0.78, y + sz * 0.95); ctx.closePath();
    } else ctx.arc(x + c, y + c, sz * 0.43, 0, Math.PI * 2);
  }
  function pictPer(it, d) {
    var p = num(it.per); if (p > 0) return p;
    var mx = Math.max.apply(null, d.map(function (r) { return r.v; })) || 1, C = [1, 2, 4, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000, 2000, 5000, 10000];
    for (var i = 0; i < C.length; i++) if (mx / C[i] <= 10) return C[i];
    return C[C.length - 1];
  }
  DRAW.pict = function (ctx, it, K, R) {
    var d = rowsData(it).rows.filter(function (r) { return r.v >= 0; }); if (!d.length) return empty(ctx, K, R);
    var per = pictPer(it, d), most = Math.max(1, Math.ceil(Math.max.apply(null, d.map(function (r) { return r.v / per; })) - 1e-9));
    var lw = 0; d.forEach(function (r) { lw = Math.max(lw, tw(ctx, K, r.label)); });
    var keyH = K.icon ? 0 : K.fs * 2.6, labW = K.icon ? 0 : lw + K.fs * 1.2;
    var rh = (R.h - keyH) / d.length, sz = Math.min(rh * 0.8, (R.w - labW - K.fs) / most, 64 * K.s * 1.4);
    var x0 = R.x + labW + K.fs * 0.4, top = R.y + (R.h - keyH - rh * d.length) / 2;
    ctx.save();
    ctx.strokeStyle = K.ink; ctx.lineWidth = Math.max(K.hair, 1.4 * K.s);
    if (!K.icon) line(ctx, x0 - K.fs * 0.4, top, x0 - K.fs * 0.4, top + rh * d.length);
    d.forEach(function (r, i) {
      var y = top + rh * i, sy = y + (rh - sz) / 2, n = r.v / per;
      tx(ctx, K, r.label, x0 - K.fs * 0.9, y + rh / 2, { align: 'right', base: 'middle', maxw: labW - K.fs });
      if (i) { ctx.save(); ctx.strokeStyle = K.grid; ctx.lineWidth = Math.max(K.hair, 0.8 * K.s); line(ctx, R.x, y, R.x + R.w, y); ctx.restore(); }
      for (var j = 0; j < Math.ceil(n - 1e-9); j++) {
        var part = Math.min(1, n - j), sx = x0 + j * sz;
        ctx.save();
        if (part < 0.999) { ctx.beginPath(); ctx.rect(sx, sy - 1, sz * part, sz + 2); ctx.clip(); }
        symbol(ctx, it.sym, sx, sy, sz); ctx.fillStyle = C(it, K); ctx.fill(); ctx.stroke();
        ctx.restore();
      }
    });
    if (!K.icon) {
      var ky = R.y + R.h - keyH / 2, ksz = Math.min(sz, K.fs * 1.7);
      tx(ctx, K, 'Key:', R.x + K.fs * 0.4, ky, { base: 'middle', bold: true });
      var kx = R.x + K.fs * 0.4 + tw(ctx, K, 'Key:', 1, true) + K.fs * 0.5;
      symbol(ctx, it.sym, kx, ky - ksz / 2, ksz); ctx.fillStyle = C(it, K); ctx.fill(); ctx.stroke();
      tx(ctx, K, 'stands for ' + fmt(per) + (it.yl ? ' ' + it.yl : ''), kx + ksz + K.fs * 0.4, ky, { base: 'middle', maxw: R.w - (kx - R.x) - ksz - K.fs });
    }
    ctx.restore();
  };
  DRAW.pie = function (ctx, it, K, R) {
    var d = rowsData(it).rows.filter(function (r) { return r.v > 0; }); if (!d.length) return empty(ctx, K, R, 'A pie chart needs numbers above 0.');
    var total = d.reduce(function (a, r) { return a + r.v; }, 0);
    var keyW = K.icon ? 0 : Math.min(R.w * 0.48, Math.max.apply(null, d.map(function (r) { return tw(ctx, K, r.label + '  ' + fmt(r.v) + (it.angles ? '  →  ' + fmt(r.v / total * 360, 1) + '°' : '')); })) + K.fs * 3);
    var r0 = Math.max(4, Math.min((R.w - keyW) / 2 - K.fs * 0.8, R.h / 2 - K.fs * 0.6)), cx = R.x + (R.w - keyW) / 2, cy = R.y + R.h / 2;
    var a = -Math.PI / 2, edge = Math.max(K.hair * 1.5, 1.6 * K.s);
    ctx.save();
    d.forEach(function (r, i) {
      var sw = r.v / total * Math.PI * 2, col = PIE[i % PIE.length], pat = PATS[i % PATS.length];
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, r0, a, a + sw); ctx.closePath();
      ctx.fillStyle = col; ctx.fill();
      pattern(ctx, K, pat, { x: cx - r0, y: cy - r0, w: r0 * 2, h: r0 * 2 }, LIGHT_ON[col]);
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, r0, a, a + sw); ctx.closePath();
      ctx.strokeStyle = K.ink; ctx.lineWidth = edge; ctx.stroke();
      r._a = a; r._sw = sw; a += sw;
    });
    if (it.angles && !K.icon) d.forEach(function (r) {
      var mid = r._a + r._sw / 2, rr = r0 * (r._sw < 0.5 ? 0.72 : 0.6), t = fmt(r.v / total * 360, 1) + '°', x = cx + rr * Math.cos(mid), y = cy + rr * Math.sin(mid);
      var w = tw(ctx, K, t, 0.95, true) + K.fs * 0.5;
      ctx.fillStyle = K.paper; ctx.strokeStyle = K.ink; ctx.lineWidth = Math.max(K.hair, K.s);
      ctx.beginPath(); ctx.rect(x - w / 2, y - K.fs * 0.68, w, K.fs * 1.36); ctx.fill(); ctx.stroke();
      tx(ctx, K, t, x, y + K.fs * 0.04, { align: 'center', base: 'middle', size: 0.95, bold: true });
    });
    if (!K.icon) {
      var lh = Math.min(K.fs * 2, (R.h - (it.work ? K.fs * 2.4 : 0)) / d.length), sq = Math.min(K.fs * 1.4, lh * 0.8), kx = R.x + R.w - keyW + K.fs * 0.6;
      var ky = cy - lh * d.length / 2 - (it.work ? K.fs * 1.2 : 0);
      d.forEach(function (r, i) {
        var y = ky + lh * (i + 0.5), col = PIE[i % PIE.length];
        ctx.beginPath(); ctx.rect(kx, y - sq / 2, sq, sq); ctx.fillStyle = col; ctx.fill();
        pattern(ctx, K, PATS[i % PATS.length], { x: kx, y: y - sq / 2, w: sq, h: sq }, LIGHT_ON[col]);
        ctx.beginPath(); ctx.rect(kx, y - sq / 2, sq, sq); ctx.strokeStyle = K.ink; ctx.lineWidth = Math.max(K.hair, 1.2 * K.s); ctx.stroke();
        tx(ctx, K, (r.label || '—') + '  ' + fmt(r.v) + (it.angles ? '  →  ' + fmt(r.v / total * 360, 1) + '°' : ''), kx + sq + K.fs * 0.5, y, { base: 'middle', maxw: keyW - sq - K.fs * 1.2 });
      });
      if (it.work) {
        var wy = ky + lh * d.length + K.fs * 1.3;
        tx(ctx, K, 'Total ' + fmt(total) + ', so 1 stands for', kx, wy, { base: 'middle', size: 0.9, maxw: keyW - K.fs });
        tx(ctx, K, '360° ÷ ' + fmt(total) + ' = ' + fmt(360 / total, 2) + '°', kx, wy + K.fs * 1.2, { base: 'middle', size: 0.9, bold: true, maxw: keyW - K.fs });
      }
    }
    ctx.restore();
  };
  function scatterSetup(ctx, it, K, R) {
    var pts = xyData(it).pts; if (!pts.length) return null;
    var xs = pts.map(function (p) { return p[0]; }), ys = pts.map(function (p) { return p[1]; });
    var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
    var px = (x1 - x0) * 0.04 || 0.5, py = (y1 - y0) * 0.04 || 0.5;   // keep crosses off the axes
    x0 -= px; x1 += px; y0 -= py; y1 += py;
    if (it.zero) { x0 = Math.min(0, x0); y0 = Math.min(0, y0); }
    else { if (Math.min.apply(null, xs) >= 0) x0 = Math.max(0, x0); if (Math.min.apply(null, ys) >= 0) y0 = Math.max(0, y0); }
    var F = frame(ctx, it, K, R, { x: [x0, x1], y: [y0, y1], xlab: it.xl, ylab: it.yl });
    F.pts = pts; return F;
  }
  DRAW.scatter = function (ctx, it, K, R) {
    var F = scatterSetup(ctx, it, K, R); if (!F) return empty(ctx, K, R, 'Type pairs of numbers (x and y) in the panel.');
    var L = F.L, X = F.X, Y = F.Y;
    ctx.save(); ctx.strokeStyle = C(it, K); ctx.lineWidth = Math.max(K.hair * 2, 2 * K.s);
    F.pts.forEach(function (p) { cross(ctx, X(p[0]), Y(p[1]), 4.5 * K.s); });
    ctx.beginPath(); ctx.rect(L.x0, L.y0, L.w, L.h); ctx.clip();
    var fit = fitLine(F.pts), xa = F.xa;
    var through = function (xa1, ya1, xb, yb) {
      if (xb === xa1) { line(ctx, X(xa1), L.y0, X(xa1), L.y1); return; }
      var m = (yb - ya1) / (xb - xa1);
      line(ctx, X(xa.lo), Y(ya1 + m * (xa.lo - xa1)), X(xa.hi), Y(ya1 + m * (xa.hi - xa1)));
    };
    ctx.strokeStyle = K.ink; ctx.lineWidth = Math.max(K.hair * 2, 2.2 * K.s);
    if (it.bf === 'auto' && fit) through(0, fit.c, 1, fit.c + fit.m);
    if (it.bf === 'own' && it.fit && it.fit.length >= 2) {
      if (it.fit.length >= 4) through(it.fit[0], it.fit[1], it.fit[2], it.fit[3]);
      ctx.fillStyle = K.ink;
      for (var i = 0; i + 1 < it.fit.length; i += 2) { ctx.beginPath(); ctx.arc(X(it.fit[i]), Y(it.fit[i + 1]), 3.5 * K.s, 0, Math.PI * 2); ctx.fill(); }
    }
    if (it.mean && fit) {
      var mx = X(fit.mx), my = Y(fit.my), r = 7 * K.s;
      ctx.strokeStyle = COLS[1]; ctx.lineWidth = Math.max(K.hair * 2, 2 * K.s);
      ctx.beginPath(); ctx.arc(mx, my, r, 0, Math.PI * 2); ctx.stroke(); line(ctx, mx - r * 1.5, my, mx + r * 1.5, my); line(ctx, mx, my - r * 1.5, mx, my + r * 1.5);
      tx(ctx, K, 'mean (' + fmt(fit.mx, 2) + ', ' + fmt(fit.my, 2) + ')', mx + r * 1.8, my - r * 1.2, { base: 'bottom', size: 0.85, bold: true, align: mx > L.x0 + L.w * 0.7 ? 'right' : 'left' });
    }
    ctx.restore();
  };
  function stemData(it) {
    var vals = numList(it.raw).vals; if (!vals.length) return null;
    var lu = it.leaf === '10' ? 10 : it.leaf === '1' ? 1 : it.leaf === '0.1' ? 0.1 : null;
    if (!lu) lu = vals.every(function (v) { return Math.abs(v - Math.round(v)) < 1e-9; }) ? 1 : 0.1;
    var items = vals.map(function (v) { var q = Math.round(v / lu), st = Math.floor(q / 10); return { st: st, lf: q - st * 10 }; });
    var lo = Math.min.apply(null, items.map(function (x) { return x.st; })), hi = Math.max.apply(null, items.map(function (x) { return x.st; }));
    if (hi - lo > 40) return { tooWide: true };
    var rows = []; for (var s = lo; s <= hi; s++) rows.push({ st: s, lf: [] });
    items.forEach(function (x) { rows[x.st - lo].lf.push(x.lf); });
    if (it.ord !== false) rows.forEach(function (r) { r.lf.sort(function (a, b) { return a - b; }); });
    var ex = items[0];
    return { rows: rows, lu: lu, key: ex.st + ' | ' + ex.lf + ' means ' + fmt((ex.st * 10 + ex.lf) * lu), n: vals.length };
  }
  DRAW.stem = function (ctx, it, K, R) {
    var S = stemData(it); if (!S) return empty(ctx, K, R);
    if (S.tooWide) return empty(ctx, K, R, 'Too many stems: choose a bigger leaf unit.');
    var most = Math.max(1, Math.max.apply(null, S.rows.map(function (r) { return r.lf.length; })));
    var stw = 0; S.rows.forEach(function (r) { stw = Math.max(stw, String(r.st).length); });
    var lines = S.rows.length + (K.icon ? 0 : 2.2), fz = Math.min(R.h / lines / 1.45, (R.w - K.fs) / ((most + stw) * 0.95 + 2.2), K.fs * 1.7);
    var size = fz / K.fs, lh = fz * 1.45, gap = fz * 0.95, bw = stw * fz * 0.62 + fz * 1.25 + gap * most;
    var x0 = R.x + Math.max(K.fs * 0.6, (R.w - bw) / 2), xs = x0 + stw * fz * 0.62, xbar = xs + fz * 0.55;
    var top = R.y + (K.icon ? (R.h - lh * S.rows.length) / 2 : fz * 0.4);
    ctx.save(); ctx.strokeStyle = K.ink; ctx.lineWidth = Math.max(K.hair, 1.5 * K.s);
    line(ctx, xbar, top, xbar, top + lh * S.rows.length);
    S.rows.forEach(function (r, i) {
      var y = top + lh * (i + 0.5);
      tx(ctx, K, String(r.st).replace('-', MINUS), xs, y, { align: 'right', base: 'middle', size: size });
      r.lf.forEach(function (l, j) {
        if (K.icon) { ctx.fillStyle = K.ink; ctx.fillRect(xbar + gap * (j + 0.6), y - fz * 0.28, fz * 0.45, fz * 0.56); }
        else tx(ctx, K, String(l), xbar + fz * 0.7 + gap * j, y, { base: 'middle', size: size });
      });
    });
    tx(ctx, K, 'Key: ' + S.key.replace(/-/g, MINUS), x0, top + lh * S.rows.length + lh * 0.9, { base: 'middle', size: Math.min(size, 1), maxw: R.w - K.fs, bold: true });
    ctx.restore();
  };
  function boxData(it) {
    var g = groups(it.raw);
    return g.groups.map(function (x) {
      var f;
      if (it.five) { if (x.vals.length < 5) return null; f = x.vals.slice(0, 5).sort(function (a, b) { return a - b; }); }
      else f = five(x.vals);
      return { label: x.label, f: f, n: x.vals.length };
    }).filter(Boolean);
  }
  DRAW.box = function (ctx, it, K, R) {
    var d = boxData(it); if (!d.length) return empty(ctx, K, R, it.five ? 'Type the five numbers: lowest, lower quartile, median, upper quartile, highest.' : undefined);
    var lo = Math.min.apply(null, d.map(function (x) { return x.f[0]; })), hi = Math.max.apply(null, d.map(function (x) { return x.f[4]; }));
    var labW = 0; d.forEach(function (x) { labW = Math.max(labW, tw(ctx, K, x.label)); }); if (labW) labW += K.fs;
    var axisH = K.icon ? 4 : K.fs * 2.2 + (it.xl ? K.fs * 1.6 : 0), A = { x: R.x + labW + K.fs * 0.6, w: R.w - labW - K.fs * 1.8 };
    var xa = ticks(lo, hi, clamp(Math.floor(A.w / (K.fs * 4)), 2, 12)), X = function (v) { return A.x + (v - xa.lo) / (xa.hi - xa.lo) * A.w; };
    var ay = R.y + R.h - axisH, rowH = Math.min((ay - R.y) / d.length, K.fs * 6), top = R.y + (ay - R.y - rowH * d.length) / 2;
    ctx.save();
    var thin = Math.max(K.hair, 0.8 * K.s);
    if (it.grid !== false) { ctx.strokeStyle = K.grid; ctx.lineWidth = thin; xa.list.forEach(function (v) { line(ctx, X(v), R.y, X(v), ay); }); }
    ctx.strokeStyle = K.ink; ctx.lineWidth = Math.max(K.hair * 1.5, 1.5 * K.s); line(ctx, X(xa.lo), ay, X(xa.hi), ay);
    ctx.lineWidth = thin;
    xa.list.forEach(function (v) { line(ctx, X(v), ay, X(v), ay + K.fs * 0.35); tx(ctx, K, fmt(v), X(v), ay + K.fs * 0.55, { align: 'center', base: 'top', size: 0.9 }); });
    if (it.xl) tx(ctx, K, it.xl, A.x + A.w / 2, R.y + R.h - K.fs * 0.3, { align: 'center', base: 'bottom', maxw: A.w });
    d.forEach(function (x, i) {
      var cy = top + rowH * (i + 0.5) + (it.show5 ? rowH * 0.08 : 0), bh = Math.min(rowH * (it.show5 ? 0.26 : 0.42), K.fs * 2.6), f = x.f, col = C(it, K);
      ctx.strokeStyle = K.ink; ctx.lineWidth = Math.max(K.hair * 1.5, 1.8 * K.s);
      line(ctx, X(f[0]), cy, X(f[1]), cy); line(ctx, X(f[3]), cy, X(f[4]), cy);
      line(ctx, X(f[0]), cy - bh * 0.5, X(f[0]), cy + bh * 0.5); line(ctx, X(f[4]), cy - bh * 0.5, X(f[4]), cy + bh * 0.5);
      ctx.globalAlpha = 0.3; ctx.fillStyle = col; ctx.fillRect(X(f[1]), cy - bh, X(f[3]) - X(f[1]), bh * 2); ctx.globalAlpha = 1;
      ctx.strokeRect(X(f[1]), cy - bh, X(f[3]) - X(f[1]), bh * 2);
      ctx.strokeStyle = col === '#000000' ? K.ink : col; ctx.lineWidth = Math.max(K.hair * 2, 3 * K.s); line(ctx, X(f[2]), cy - bh, X(f[2]), cy + bh);
      tx(ctx, K, x.label, A.x - K.fs * 0.6, cy, { align: 'right', base: 'middle', maxw: labW });
      if (it.show5) {
        var last = -1e9;
        f.forEach(function (v, k) { var px = X(v), t = fmt(v, 2), w = tw(ctx, K, t, 0.8); var up = px - w / 2 < last + K.fs * 0.2 ? 1 : 0; tx(ctx, K, t, px, cy - bh - K.fs * (0.25 + up * 0.95), { align: 'center', base: 'bottom', size: 0.8 }); if (!up) last = px + w / 2; });
      }
    });
    ctx.restore();
  };
  function histTable(ctx, it, K, R, c, dens) {
    var heads = ['Class', 'Frequency'].concat(dens ? ['Width', 'Freq. density'] : []);
    var cells = c.map(function (x) { return [x.label, fmt(x.f)].concat(dens ? [fmt(x.b - x.a), fmt(x.f / (x.b - x.a), 3)] : []); });
    var cw = heads.map(function (h, j) { var w = tw(ctx, K, h, 0.85, true); cells.forEach(function (r) { w = Math.max(w, tw(ctx, K, r[j], 0.85)); }); return w + K.fs * 0.8; });
    var tot = cw.reduce(function (a, b) { return a + b; }, 0), k = Math.min(1, R.w / tot), rh = Math.min(K.fs * 1.7, R.h / (c.length + 1));
    var top = R.y + (R.h - rh * (c.length + 1)) / 2, x = R.x;
    ctx.save(); ctx.strokeStyle = K.ink; ctx.lineWidth = Math.max(K.hair, 0.9 * K.s);
    heads.forEach(function (h, j) {
      var w = cw[j] * k;
      [h].concat(cells.map(function (r) { return r[j]; })).forEach(function (t, i) {
        ctx.strokeRect(x, top + rh * i, w, rh);
        tx(ctx, K, t, x + w / 2, top + rh * (i + 0.5), { align: 'center', base: 'middle', size: 0.85, bold: i === 0, maxw: w - K.fs * 0.3 });
      });
      x += w;
    });
    ctx.restore();
  }
  DRAW.hist = function (ctx, it, K, R) {
    var c = clsData(it).cls.filter(function (x) { return x.b > x.a; }); if (!c.length) return empty(ctx, K, R, 'Type classes such as 10 < t ≤ 20 with their frequencies.');
    var dens = it.fd !== 'f';
    if (it.tbl && !K.icon) { var tw2 = R.w * 0.42; histTable(ctx, it, K, { x: R.x, y: R.y, w: tw2 - K.fs * 0.6, h: R.h }, c, dens); R = { x: R.x + tw2, y: R.y, w: R.w - tw2, h: R.h }; }
    var hv = c.map(function (x) { return dens ? x.f / (x.b - x.a) : x.f; });
    var F = frame(ctx, it, K, R, { x: [c[0].a, c[c.length - 1].b], y: [0, Math.max.apply(null, hv)], xlab: it.xl, ylab: it.yl || (dens ? 'Frequency density' : 'Frequency') });
    ctx.save(); ctx.strokeStyle = K.ink; ctx.lineWidth = Math.max(K.hair * 1.5, 1.5 * K.s);
    c.forEach(function (x, i) {
      var x0 = F.X(x.a), x1 = F.X(x.b), y = F.Y(hv[i]);
      ctx.globalAlpha = 0.45; ctx.fillStyle = C(it, K); ctx.fillRect(x0, y, x1 - x0, F.L.y1 - y); ctx.globalAlpha = 1;
      ctx.strokeRect(x0, y, x1 - x0, F.L.y1 - y);
    });
    ctx.restore();
  };
  // a curve through the points that never overshoots (monotone cubic), for cumulative frequency
  function tangents(xs, ys) {
    var n = xs.length, dl = [], m = [];
    for (var i = 0; i < n - 1; i++) dl.push((ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]));
    for (i = 0; i < n; i++) {
      if (i === 0) m.push(dl[0]); else if (i === n - 1) m.push(dl[n - 2]);
      else m.push(dl[i - 1] * dl[i] <= 0 ? 0 : (dl[i - 1] + dl[i]) / 2);
    }
    for (i = 0; i < n - 1; i++) {
      if (dl[i] === 0) { m[i] = 0; m[i + 1] = 0; continue; }
      var a = m[i] / dl[i], b = m[i + 1] / dl[i], h = a * a + b * b;
      if (h > 9) { var t = 3 / Math.sqrt(h); m[i] = t * a * dl[i]; m[i + 1] = t * b * dl[i]; }
    }
    return m;
  }
  function cfPoints(c) {
    var xs = [c[0].a], ys = [0], cum = 0;
    c.forEach(function (x) { cum += x.f; xs.push(x.b); ys.push(cum); });
    return { xs: xs, ys: ys, n: cum };
  }
  function cfAt(P, m, curve, y) {   // the x where the graph reaches height y
    var xs = P.xs, ys = P.ys;
    for (var i = 0; i < xs.length - 1; i++) {
      if (y >= ys[i] && y <= ys[i + 1] && ys[i + 1] > ys[i]) {
        if (!curve) return xs[i] + (y - ys[i]) / (ys[i + 1] - ys[i]) * (xs[i + 1] - xs[i]);
        var lo = 0, hi = 1, h = xs[i + 1] - xs[i];
        for (var k = 0; k < 40; k++) {
          var t = (lo + hi) / 2, t2 = t * t, t3 = t2 * t;
          var v = (2 * t3 - 3 * t2 + 1) * ys[i] + (t3 - 2 * t2 + t) * h * m[i] + (-2 * t3 + 3 * t2) * ys[i + 1] + (t3 - t2) * h * m[i + 1];
          if (v < y) lo = t; else hi = t;
        }
        return xs[i] + (lo + hi) / 2 * h;
      }
    }
    return null;
  }
  DRAW.cf = function (ctx, it, K, R) {
    var c = clsData(it).cls; if (!c.length) return empty(ctx, K, R, 'Type classes such as 10 < t ≤ 20 with their frequencies.');
    var P = cfPoints(c), curve = it.join !== 'lines', m = tangents(P.xs, P.ys);
    var F = frame(ctx, it, K, R, { x: [P.xs[0], P.xs[P.xs.length - 1]], y: [0, P.n], xlab: it.xl, ylab: it.yl || 'Cumulative frequency' }), X = F.X, Y = F.Y, L = F.L;
    ctx.save(); ctx.strokeStyle = C(it, K); ctx.lineWidth = Math.max(K.hair * 2, 2.4 * K.s); ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(X(P.xs[0]), Y(P.ys[0]));
    for (var i = 0; i < P.xs.length - 1; i++) {
      if (!curve) { ctx.lineTo(X(P.xs[i + 1]), Y(P.ys[i + 1])); continue; }
      var h = P.xs[i + 1] - P.xs[i];
      ctx.bezierCurveTo(X(P.xs[i] + h / 3), Y(P.ys[i] + m[i] * h / 3), X(P.xs[i + 1] - h / 3), Y(P.ys[i + 1] - m[i + 1] * h / 3), X(P.xs[i + 1]), Y(P.ys[i + 1]));
    }
    ctx.stroke();
    ctx.strokeStyle = K.ink; ctx.lineWidth = Math.max(K.hair * 2, 1.8 * K.s);
    for (i = 0; i < P.xs.length; i++) cross(ctx, X(P.xs[i]), Y(P.ys[i]), 4 * K.s);
    if (it.qlines && P.n > 0 && !K.icon) {
      var rd = [['LQ', P.n / 4], ['Median', P.n / 2], ['UQ', P.n * 3 / 4]].map(function (q) { return { name: q[0], y: q[1], x: cfAt(P, m, curve, q[1]) }; });
      ctx.save(); ctx.setLineDash([7 * K.s, 5 * K.s]); ctx.strokeStyle = COLS[1]; ctx.lineWidth = Math.max(K.hair * 1.5, 1.6 * K.s);
      rd.forEach(function (q) { if (q.x == null) return; line(ctx, L.x0, Y(q.y), X(q.x), Y(q.y)); line(ctx, X(q.x), Y(q.y), X(q.x), L.y1); });
      ctx.restore();
      var txts = rd.filter(function (q) { return q.x != null; }).map(function (q) { return q.name + ' ≈ ' + fmt(q.x, 1); });
      if (rd[0].x != null && rd[2].x != null) txts.push('IQR ≈ ' + fmt(rd[2].x - rd[0].x, 1));
      var bw = 0; txts.forEach(function (t) { bw = Math.max(bw, tw(ctx, K, t, 0.9, true)); });
      ctx.fillStyle = K.paper; ctx.strokeStyle = K.grid; ctx.lineWidth = Math.max(K.hair, K.s);
      var bh2 = txts.length * K.fs * 1.3 + K.fs * 0.5, bx = L.x1 - bw - K.fs * 1.6, by = L.y1 - bh2 - K.fs * 0.6;   // bottom right: the curve is not there
      ctx.fillRect(bx, by, bw + K.fs, bh2); ctx.strokeRect(bx, by, bw + K.fs, bh2);
      txts.forEach(function (t, j) { tx(ctx, K, t, bx + K.fs * 0.5, by + K.fs * (0.9 + j * 1.3), { base: 'middle', size: 0.9, bold: true }); });
    }
    ctx.restore();
  };

  function region(ctx, it, K) {
    var top = K.fs * 0.6;
    if (it.title && !K.icon) top = K.fs * 2.3;
    return { x: 0, y: top, w: it.w, h: Math.max(10, it.h - top - K.fs * 0.3) };
  }
  function drawChart(ctx, it, opt) {
    var K = kit(it, opt), R = region(ctx, it, K);
    ctx.save();
    if (it.title) tx(ctx, K, it.title, it.w / 2, K.fs * 0.5, { align: 'center', base: 'top', size: 1.25, bold: true, maxw: it.w - K.fs });
    try { (DRAW[it.ct] || DRAW.bar)(ctx, it, K, R); } catch (e) { console.warn('Board: chart', e); }
    ctx.restore();
  }
  // with "Draw my own" line of best fit, a tap with the Pointer puts down one end, the next the other, the third starts again
  function tapChart(it, lx, ly) {
    if (it.ct !== 'scatter' || it.bf !== 'own') return false;
    var K = kit(it, {}), R = region(mctx, it, K), F = scatterSetup(mctx, it, K, R);
    if (!F || lx < F.L.x0 || lx > F.L.x1 || ly < F.L.y0 || ly > F.L.y1) return false;
    var x = F.xa.lo + (lx - F.L.x0) / F.L.w * (F.xa.hi - F.xa.lo), y = F.ya.lo + (F.L.y1 - ly) / F.L.h * (F.ya.hi - F.ya.lo);
    var r = function (v, st) { return Math.round(v / st * 20) / 20 * st; };
    x = r(x, F.xa.step); y = r(y, F.ya.step);
    if (!it.fit || it.fit.length >= 4) it.fit = [x, y]; else it.fit = it.fit.concat([x, y]);
    return true;
  }
  B.kinds.chart = { label: 'chart', draw: drawChart, tap: tapChart };

  /* ======================================================================================================
   * 4. New charts (made-up data)
   * ====================================================================================================== */
  var SAMPLE = {
    rows: [['Walk', '12'], ['Bus', '9'], ['Car', '6'], ['Bike', '3']],
    line: [['Mon', '8'], ['Tue', '11'], ['Wed', '10'], ['Thu', '14'], ['Fri', '13']],
    xy: [['1', '32'], ['2', '41'], ['2', '36'], ['3', '50'], ['4', '52'], ['4', '61'], ['5', '63'], ['6', '70'], ['7', '74'], ['8', '85']],
    raw: '23, 31, 35, 18, 27, 42, 29, 33, 25, 38, 21, 30, 36, 44, 27',
    box: 'Class A: 23, 31, 35, 18, 27, 42, 29, 33, 25, 38, 21\nClass B: 30, 36, 44, 27, 40, 33, 47, 38, 29, 41, 35',
    cls: [['0 < t ≤ 10', '8'], ['10 < t ≤ 20', '14'], ['20 < t ≤ 30', '10'], ['30 < t ≤ 50', '12'], ['50 < t ≤ 80', '6']]
  };
  var TITLES = {
    bar: ['How we travel to school', 'Way of travelling', 'Number of pupils'], vline: ['How we travel to school', 'Way of travelling', 'Number of pupils'],
    pict: ['How we travel to school', '', 'pupils'], pie: ['How we travel to school', '', ''], line: ['Temperature at noon', 'Day', 'Temperature (°C)'],
    scatter: ['Revision and test scores', 'Hours of revision', 'Test score'], stem: ['Times to solve a puzzle (seconds)', '', ''],
    box: ['Test marks', 'Mark', ''], hist: ['Time spent on homework', 'Time, t (minutes)', ''], cf: ['Time spent on homework', 'Time, t (minutes)', '']
  };
  function newChart(ct) {
    var T = TITLES[ct];
    return { t: 'chart', ct: ct, title: T[0], xl: T[1], yl: T[2], w: 640, h: ct === 'pict' || ct === 'stem' ? 400 : 440,
      rows: JSON.parse(JSON.stringify(ct === 'line' ? SAMPLE.line : SAMPLE.rows)), cls: JSON.parse(JSON.stringify(SAMPLE.cls)), xy: JSON.parse(JSON.stringify(SAMPLE.xy)),
      raw: ct === 'box' ? SAMPLE.box : SAMPLE.raw, color: '#0072B2', grid: true, vals: false, zero: ct !== 'scatter', angles: false, work: false,
      sym: 'circle', per: '', bf: 'none', fit: null, mean: false, leaf: 'auto', ord: true, five: false, show5: false, fd: 'fd', tbl: false, join: 'curve', qlines: false };
  }
  function viewInfo(host) {
    var p = B.page(), pn = B.panes.filter(function (q) { return q.el && !q.el.hidden && q.W; })[0] || B.panes[0];
    if (!pn || !pn.el) return { p: p, pn: null, cx: p.w / 2, cy: p.h / 2 };
    p = pn.page() || p;
    var r = pn.el.getBoundingClientRect(), mt = pn.margins ? pn.margins().t : 58, cx = r.left + r.width / 2;
    var panel = host && host.closest ? host.closest('[role="dialog"]') : null;
    if (panel && !panel.hidden) {   // the half of the view the panel does not cover
      var pr = panel.getBoundingClientRect(), left = pr.left - r.left, right = r.right - pr.right;
      if (pr.right > r.left && pr.left < r.right && Math.max(left, right) > 260) cx = left >= right ? r.left + left / 2 : pr.right + right / 2;
    }
    var c = pn.toPage(cx, r.top + mt + (r.height - mt) / 2);
    return { p: p, pn: pn, cx: clamp(c.x, 0, p.w), cy: clamp(c.y, 0, p.h) };
  }
  function addChart(ct, host) {
    var v = viewInfo(host), p = v.p, it = newChart(ct);
    var k = Math.min(1, p.w * 0.85 / it.w, p.h * 0.85 / it.h); it.w = Math.round(it.w * k); it.h = Math.round(it.h * k);
    it.id = 'i' + B.uid(); it.rot = 0;
    it.x = Math.round(clamp(v.cx - it.w / 2, 0, Math.max(0, p.w - it.w))); it.y = Math.round(clamp(v.cy - it.h / 2, 0, Math.max(0, p.h - it.h)));
    for (var n = 0; n < 8 && p.items.some(function (o) { return o.t === 'chart' && Math.abs(o.x - it.x) < 4 && Math.abs(o.y - it.y) < 4; }); n++) {   // not exactly on top of the last one
      it.x = Math.round(clamp(it.x + 28, 0, Math.max(0, p.w - it.w))); it.y = Math.round(clamp(it.y + 28, 0, Math.max(0, p.h - it.h)));
    }
    B.edit(p, function () { p.items.push(it); }, 'Add a ' + TYPES[ct].name.toLowerCase());
    B.setTool('select'); B.selPageId = p.id; B.select([it.id]);
    if (B.layoutOverlays) B.layoutOverlays();
  }

  /* ======================================================================================================
   * 5. The Charts tab: new charts, and "Edit this chart" when one is selected
   * ====================================================================================================== */
  var CSS = [
    '.st-pal h3{font-size:12.5px;font-weight:600;color:var(--chrome-dim);margin:14px 0 6px;letter-spacing:.02em}',
    '.st-pal>h3:first-child,.st-ed>h3:first-child{margin-top:0}',
    '.st-gal{display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:6px}',
    '.st-gal .opt{flex-direction:column;gap:3px;justify-content:center;padding:6px 4px 7px;font-size:12.5px;line-height:1.2;text-align:center}',
    '.st-gal canvas{width:76px;height:50px;display:block}',
    '.st-ed{border-left:3px solid var(--amber);padding:2px 0 12px 11px;margin:0 0 6px -2px;border-bottom:1px solid var(--chrome-edge)}',
    '.st-ed>h3:first-child{color:var(--chrome-ink);font-size:13.5px}',
    '.st-in{min-height:44px;min-width:0;width:100%;box-sizing:border-box;border:1px solid var(--chrome-edge);background:#fff;color:#1D2B22;border-radius:4px;padding:0 10px;font:inherit;font-size:16px}',
    '.st-in:focus{outline:3px solid var(--amber);outline-offset:0}',
    'textarea.st-in{padding:8px 10px;min-height:92px;resize:vertical;line-height:1.4}',
    '.st-lab{display:block;font-size:13px;color:var(--chrome-dim);margin-top:8px}',
    '.st-lab .st-in{display:block;margin-top:4px}',
    '.st-rows{display:grid;grid-template-columns:1fr 96px 44px;gap:4px;align-items:center}',
    '.st-rows .st-hd{font-size:12px;color:var(--chrome-dim);padding:2px 2px 0}',
    '.st-rows .st-in{padding:0 8px}',
    '.st-x{width:44px;height:44px;border:1px solid var(--chrome-edge);background:var(--chrome-2);color:var(--chrome-ink);border-radius:4px;font-size:20px;line-height:1;padding:0}',
    '.st-x:hover{border-color:var(--chrome-dim)}',
    '.st-msg{color:#FFC2A1;font-size:13px;margin:6px 0 0;line-height:1.35}',
    '.st-msg:empty{display:none}',
    '.st-sum{font-size:13px;color:var(--chrome-ink);margin:8px 0 0;line-height:1.5;font-variant-numeric:tabular-nums}',
    '.st-ed .row{margin-top:6px}',
    '.st-ed .opt{font-size:14px}',
    '.st-more summary{min-height:44px;display:flex;align-items:center;cursor:pointer;color:var(--chrome-ink);font-size:14px}',
    '.st-more[open] summary{margin-bottom:4px}'
  ].join('\n');
  function ensureCss() {
    if (document.getElementById('dnep-stats-css')) return;
    var s = document.createElement('style'); s.id = 'dnep-stats-css'; s.textContent = CSS; document.head.appendChild(s);
  }

  var hosts = [], ed = null, busy = false;   // ed: { pid, id, before, ver }
  function findIn(p, id) { if (!p) return null; for (var i = 0; i < p.items.length; i++) if (p.items[i].id === id) return p.items[i]; return null; }
  function selChart() {
    if (!B.sel || B.sel.length !== 1 || !B.selPage) return null;
    var p = B.selPage(), it = findIn(p, B.sel[0]);
    return it && it.t === 'chart' ? { p: p, it: it } : null;
  }
  function edItem() { return ed ? findIn(B.byId[ed.pid], ed.id) : null; }
  function flush() {
    var p = ed && B.byId[ed.pid]; if (!p) return;
    if (p.ver !== ed.ver) { ed.before = B.snap(p); ed.ver = p.ver; return; }   // undo or another change came first: nothing of ours to keep
    busy = true;
    try { if (B.commit(p, ed.before, 'Change chart')) B.render(); } finally { busy = false; }
    ed.before = B.snap(p); ed.ver = p.ver;
  }
  function act(fn, label) {
    if (!ed) return;
    flush();
    var p = B.byId[ed.pid], id = ed.id; if (!p) return;
    busy = true;
    try { B.edit(p, function () { var it = findIn(p, id); if (it) fn(it); }, label || 'Change chart'); } finally { busy = false; }
    ed.before = B.snap(p); ed.ver = p.ver;
    refresh(true, true);
  }
  function live(fn) { var it = edItem(); if (!it) return; fn(it); B.render(); }

  var tog = function (a, on, label) { return '<button type="button" class="opt" data-a="' + a + '" aria-pressed="' + !!on + '">' + esc(label) + '</button>'; };
  var seg = function (a, cur, list) { return list.map(function (o) { return '<button type="button" class="opt" data-a="' + a + '" data-v="' + esc(o[0]) + '" aria-pressed="' + (String(cur) === String(o[0])) + '">' + esc(o[1]) + '</button>'; }).join(''); };
  var inp = function (f, val, label, ph) { return '<label class="st-lab">' + esc(label) + '<input class="st-in" data-sf="' + f + '" value="' + esc(val) + '" autocomplete="off"' + (ph ? ' placeholder="' + esc(ph) + '"' : '') + '></label>'; };

  function rowsGrid(it, field, h1, h2, ph) {
    var rows = it[field] || [], h = '<div class="st-rows" data-grid="' + field + '"><span class="st-hd">' + esc(h1) + '</span><span class="st-hd">' + esc(h2) + '</span><span></span>';
    rows.forEach(function (r, i) {
      h += '<input class="st-in" data-cell="' + field + '" data-r="' + i + '" data-c="0" value="' + esc(r[0]) + '" aria-label="' + esc(h1) + ', row ' + (i + 1) + '"' + (i === 0 && ph ? ' placeholder="' + esc(ph) + '"' : '') + ' autocomplete="off">' +
        '<input class="st-in" data-cell="' + field + '" data-r="' + i + '" data-c="1" value="' + esc(r[1]) + '" inputmode="decimal" aria-label="' + esc(h2) + ', row ' + (i + 1) + '" autocomplete="off">' +
        '<button type="button" class="st-x" data-a="delrow" data-v="' + i + '" aria-label="Remove row ' + (i + 1) + '">×</button>';
    });
    h += '</div><div class="row"><button type="button" class="opt" data-a="addrow">Add a row</button></div>';
    return h;
  }
  function problems(it) {
    var fam = TYPES[it.ct].fam, n = 0;
    if (fam === 'rows') n = rowsData(it).bad; else if (fam === 'cls') n = clsData(it).bad; else if (fam === 'xy') n = xyData(it).bad;
    else n = it.ct === 'box' ? groups(it.raw).bad : numList(it.raw).bad;
    var msg = n ? (n === 1 ? 'One entry is not a number the board can read, so it is left out.' : n + ' entries are not numbers the board can read, so they are left out.') : '';
    if (fam === 'cls' && n) msg += ' Write each class with two numbers, such as 10 < t ≤ 20 or 10–20.';
    if (it.ct === 'stem' && stemData(it) && stemData(it).tooWide) msg += ' Too many stems: choose a bigger leaf unit.';
    if (it.ct === 'box' && it.five && groups(it.raw).groups.some(function (g) { return g.vals.length < 5; })) msg += ' Each line needs five numbers.';
    return msg.trim();
  }
  function summary(it) {
    if (it.ct === 'box') return boxData(it).map(function (x) { var f = x.f; return (x.label ? '<b>' + esc(x.label) + '</b>: ' : '') + 'lowest ' + fmt(f[0], 2) + ', LQ ' + fmt(f[1], 2) + ', median ' + fmt(f[2], 2) + ', UQ ' + fmt(f[3], 2) + ', highest ' + fmt(f[4], 2) + ' (IQR ' + fmt(f[3] - f[1], 2) + ', range ' + fmt(f[4] - f[0], 2) + ')'; }).join('<br>');
    if (it.ct === 'scatter') { var f = fitLine(xyData(it).pts); return f ? 'Mean point (' + fmt(f.mx, 2) + ', ' + fmt(f.my, 2) + '). Worked-out line: y = ' + fmt(f.m, 3) + 'x ' + (f.c < 0 ? '− ' : '+ ') + fmt(Math.abs(f.c), 2) : ''; }
    if (it.ct === 'pie') { var d = rowsData(it).rows.filter(function (r) { return r.v > 0; }), t = d.reduce(function (a, r) { return a + r.v; }, 0); return t ? 'Total ' + fmt(t) + '. ' + d.map(function (r) { return esc(r.label) + ' ' + fmt(r.v / t * 360, 1) + '°'; }).join(', ') : ''; }
    if (it.ct === 'stem') { var S = stemData(it); return S && !S.tooWide ? S.n + ' values. Key: ' + esc(S.key) : ''; }
    if (it.ct === 'cf') { var c = clsData(it).cls; return c.length ? 'Total frequency ' + fmt(cfPoints(c).n) + '. Points are plotted at the upper end of each class.' : ''; }
    return '';
  }
  function editorHtml(it) {
    var T = TYPES[it.ct], fam = T.fam, h = '<div class="st-ed"><h3>Edit this chart: ' + esc(T.name.toLowerCase()) + '</h3>';
    var same = ORDER.filter(function (k) { return TYPES[k].fam === fam; });
    if (same.length > 1) h += '<div class="row" role="group" aria-label="Kind of chart">' + seg('ct', it.ct, same.map(function (k) { return [k, TYPES[k].name]; })) + '</div>';
    h += inp('title', it.title, 'Title');
    if (it.ct === 'pict') h += inp('yl', it.yl, 'What is counted (for the key)', 'e.g. pupils');
    else if (it.ct === 'box') h += inp('xl', it.xl, 'Label under the scale');
    else if (it.ct !== 'pie' && it.ct !== 'stem') h += inp('xl', it.xl, 'Label across the bottom') + inp('yl', it.yl, 'Label up the side', it.ct === 'hist' ? 'Frequency density' : it.ct === 'cf' ? 'Cumulative frequency' : '');
    h += '<h3>Numbers</h3>';
    if (fam === 'rows') {
      h += rowsGrid(it, 'rows', it.ct === 'line' ? 'Time' : 'Label', 'Value');
      h += '<details class="st-more"><summary>Count raw data into the table…</summary><textarea class="st-in" data-sf="count" placeholder="e.g. 3, 5, 5, 7 or red, blue, red" aria-label="Raw data to count"></textarea><div class="row"><button type="button" class="opt" data-a="count">Count them into the table</button></div></details>';
    } else if (fam === 'cls') h += rowsGrid(it, 'cls', 'Class', 'Frequency', 'e.g. 10 < t ≤ 20');
    else if (fam === 'xy') h += rowsGrid(it, 'xy', it.xl || 'x', it.yl || 'y');
    else h += '<textarea class="st-in" data-sf="raw" aria-label="The data" spellcheck="false">' + esc(it.raw) + '</textarea><p class="tray-note">' +
      (it.ct === 'box' ? (it.five ? 'One line per group: lowest, lower quartile, median, upper quartile, highest.' : 'One line per group, e.g. <i>Class A: 3, 5, 7, 9</i>. One line for one box plot.') : 'Commas or spaces between the numbers.') + '</p>';
    h += '<p class="st-msg" role="status">' + esc(problems(it)) + '</p>';
    if (fam !== 'raw') h += '<p class="tray-note">You can paste two columns from a spreadsheet into the table. Enter moves down a column.</p>';
    h += '<h3>Show</h3>';
    var row = [];
    if (it.ct === 'bar' || it.ct === 'vline' || it.ct === 'line') row.push(tog('vals', it.vals, 'Values on the chart'));
    if (it.ct === 'line') row.push(tog('zero', it.zero !== false, 'Scale from 0'));
    if (it.ct === 'pie') row.push(tog('angles', it.angles, 'The angles'), tog('work', it.work, 'The working'));
    if (it.ct === 'scatter') row.push(tog('mean', it.mean, 'The mean point'), tog('zero', it.zero, 'Axes from 0'));
    if (it.ct === 'box') row.push(tog('show5', it.show5, 'The five numbers'), tog('five', it.five, 'I will type the five numbers'));
    if (it.ct === 'stem') row.push(tog('ord', it.ord !== false, 'Leaves in order'));
    if (it.ct === 'hist') row.push(tog('tbl', it.tbl, 'The table beside it'));
    if (it.ct === 'cf') row.push(tog('qlines', it.qlines, 'Median and quartiles'));
    if (it.ct !== 'pie' && it.ct !== 'pict' && it.ct !== 'stem') row.push(tog('grid', it.grid !== false, 'Grid lines'));
    h += '<div class="row">' + row.join('') + '</div>';
    if (it.ct === 'scatter') {
      h += '<h3>Line of best fit</h3><div class="row">' + seg('bf', it.bf, [['none', 'None'], ['auto', 'Worked out'], ['own', 'Draw my own']]) + '</div>';
      if (it.bf === 'own') h += '<p class="tray-note">With the <b>Pointer</b>, tap two points on the graph for the line to pass through. Tap again to start a new line. You can also draw one with the pen.</p>';
    }
    if (it.ct === 'pict') {
      h += '<h3>Symbol</h3><div class="row">' + seg('sym', it.sym, [['circle', 'Circle'], ['square', 'Square'], ['star', 'Star'], ['person', 'Person']]) + '</div>';
      h += '<label class="st-lab">One symbol stands for<input class="st-in" data-sf="per" value="' + esc(it.per) + '" inputmode="decimal" placeholder="Chosen for you: ' + fmt(pictPer(it, rowsData(it).rows.length ? rowsData(it).rows : [{ v: 1 }])) + '" style="max-width:220px"></label>';
    }
    if (it.ct === 'stem') h += '<h3>Each leaf is</h3><div class="row">' + seg('leaf', it.leaf || 'auto', [['auto', 'Chosen for me'], ['0.1', 'Tenths'], ['1', 'Units'], ['10', 'Tens']]) + '</div>';
    if (it.ct === 'hist') h += '<h3>Height of the bars</h3><div class="row">' + seg('fd', it.fd || 'fd', [['fd', 'Frequency density'], ['f', 'Frequency (equal widths only)']]) + '</div>';
    if (it.ct === 'cf') h += '<h3>Join the points with</h3><div class="row">' + seg('join', it.join || 'curve', [['curve', 'A smooth curve'], ['lines', 'Straight lines']]) + '</div>';
    if (it.ct !== 'pie') h += '<h3>Colour</h3><div class="row">' + COLS.map(function (c) { return '<button type="button" class="sw" style="background:' + c + '" data-a="color" data-v="' + c + '" aria-label="' + CNAMES[c] + '" aria-pressed="' + (String(it.color).toLowerCase() === c.toLowerCase()) + '"></button>'; }).join('') + '</div>';
    else h += '<p class="tray-note">Each part of the pie has its own colour and its own pattern, so colour is never the only clue.</p>';
    var sm = summary(it); if (sm) h += '<p class="st-sum" data-sum>' + sm + '</p>';
    return h + '</div>';
  }
  function fill(host) {
    var sc = selChart(), it = sc && sc.it, h = '';
    host._key = it ? it.id : '';
    if (it) h += editorHtml(it);
    h += '<h3>' + (it ? 'Another chart' : 'New chart') + '</h3><div class="st-gal">' + ORDER.map(function (k) { return '<button type="button" class="opt" data-chart="' + k + '"><canvas data-icon="' + k + '" aria-hidden="true"></canvas>' + esc(TYPES[k].name) + '</button>'; }).join('') + '</div>';
    if (!it) h += '<p class="tray-note">Each chart lands in the middle of the page with made-up numbers, selected. Type your own numbers here; select a chart later to change it.</p>';
    host.innerHTML = h;
    drawIcons(host);
    // the panel grew or shrank with the editor: keep it on the screen
    var pnl = host.closest && host.closest('[role="dialog"]');
    if (pnl && getComputedStyle(pnl).position === 'fixed') {
      var r = pnl.getBoundingClientRect();
      if (r.bottom > window.innerHeight - 8) pnl.style.top = Math.max(8, Math.round(window.innerHeight - r.height - 8)) + 'px';
    }
  }
  var iconCache = {};
  function drawIcons(root) {
    var dpr = window.devicePixelRatio || 1, W = 76, H = 50;
    root.querySelectorAll('canvas[data-icon]').forEach(function (c) {
      var k = c.dataset.icon;
      c.width = W * dpr; c.height = H * dpr;
      var ctx = c.getContext('2d'), it = iconCache[k] || (iconCache[k] = newChart(k));
      if (k === 'scatter') { it.bf = 'auto'; }
      it.w = W; it.h = H; it.title = '';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var K = kit(it, { icon: true, scale: dpr, page: { bg: 'dark' } }); K.dark = true; K.ink = '#EEF3E8'; K.grid = 'rgba(255,255,255,.12)'; K.s = 0.35; K.hair = 1 / dpr;
      (DRAW[k])(ctx, it, K, { x: 0, y: 0, w: W, h: H });
    });
  }
  function refresh(force, hard) {
    hosts = hosts.filter(function (h) { return document.body.contains(h); });
    var sc = selChart(), key = sc ? sc.it.id : '';
    if (ed && ed.id !== key) { flush(); ed = null; }
    if (sc && !ed) ed = { pid: sc.p.id, id: key, before: B.snap(sc.p), ver: sc.p.ver };
    if (ed && !force) {
      var p = B.byId[ed.pid];
      if (p && p.ver !== ed.ver) { ed.before = B.snap(p); ed.ver = p.ver; force = true; }   // undo, a tap with the Pointer
    }
    hosts.forEach(function (h) {
      if (!force && h._key === key) return;
      var a = document.activeElement;
      if (hard || !force || !(a && h.contains(a) && /INPUT|TEXTAREA/.test(a.tagName))) { fill(h); return; }
      // typing: keep the box with the caret, refresh the rest next time
      var m = h.querySelector('.st-msg'); if (m) m.textContent = problems(sc ? sc.it : {});
    });
  }
  function bind(host) {
    host.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !host.contains(b)) return;
      if (b.dataset.chart) { flush(); addChart(b.dataset.chart, host); return; }
      var a = b.dataset.a, v = b.dataset.v; if (!a) return;
      if (a === 'count') {
        var ta = host.querySelector('textarea[data-sf="count"]'), toks = String(ta && ta.value || '').split(/[\n,;\t]+|\s{2,}/).map(function (s) { return s.trim(); }).filter(Boolean);
        if (toks.length === 1) toks = toks[0].split(/\s+/);
        if (!toks.length) { B.toast('Type or paste some data first.'); return; }
        var allNum = toks.every(function (s) { return isFinite(num(s)); }), counts = {}, keys = [];
        toks.forEach(function (s) { var k = allNum ? String(num(s)) : s.toLowerCase(); if (!(k in counts)) { counts[k] = { label: allNum ? fmt(num(s)) : s.charAt(0).toUpperCase() + s.slice(1), n: 0 }; keys.push(k); } counts[k].n++; });
        if (allNum) keys.sort(function (x, y) { return parseFloat(x) - parseFloat(y); });
        if (keys.length > 30) { B.toast('That is more than 30 different values: group them into classes and use a histogram.'); return; }
        act(function (it) { it.rows = keys.map(function (k) { return [counts[k].label, String(counts[k].n)]; }); }, 'Count data into the chart');
        B.toast('Counted ' + toks.length + ' values into ' + keys.length + ' rows.');
        return;
      }
      act(function (it) {
        var fam = TYPES[it.ct].fam, rf = fam === 'rows' ? 'rows' : fam;
        switch (a) {
          case 'ct': it.ct = v; break;
          case 'addrow': if ((it[rf] || []).length < 40) { it[rf] = (it[rf] || []).concat([['', '']]); } break;
          case 'delrow': it[rf].splice(Number(v), 1); break;
          case 'color': it.color = v; break;
          case 'bf': it.bf = v; if (v !== 'own') it.fit = null; break;
          case 'sym': case 'leaf': case 'fd': case 'join': it[a] = v; break;
          case 'zero': it.zero = it.ct === 'scatter' ? !it.zero : it.zero === false; break;
          case 'grid': case 'ord': it[a] = it[a] === false; break;
          default: it[a] = !it[a];
        }
      }, a === 'ct' ? 'Change the kind of chart' : a === 'addrow' ? 'Add a row' : a === 'delrow' ? 'Remove a row' : 'Change chart');
      if (a === 'addrow') { var ins = host.querySelectorAll('input[data-cell][data-c="0"]'); if (ins.length) ins[ins.length - 1].focus(); }
    });
    host.addEventListener('input', function (e) {
      var t = e.target;
      if (t.dataset.cell) {
        var f = t.dataset.cell, r = Number(t.dataset.r), c = Number(t.dataset.c), val = t.value;
        live(function (it) { it[f] = it[f] || []; while (it[f].length <= r) it[f].push(['', '']); it[f][r][c] = val; });
      } else if (t.dataset.sf && t.dataset.sf !== 'count') {
        var k = t.dataset.sf, val2 = t.value;
        live(function (it) { it[k] = val2; });
      } else return;
      var m = host.querySelector('.st-msg'), it2 = edItem(); if (m && it2) m.textContent = problems(it2);
      var sm = host.querySelector('[data-sum]'); if (sm && it2) sm.innerHTML = summary(it2);
    });
    host.addEventListener('change', function (e) { if (e.target.dataset.cell || (e.target.dataset.sf && e.target.dataset.sf !== 'count')) flush(); });
    host.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' || e.target.tagName !== 'INPUT') return;
      e.preventDefault();
      var t = e.target;
      if (t.dataset.cell) {   // Enter goes down the column, adding a row at the bottom
        var nx = host.querySelector('input[data-cell][data-r="' + (Number(t.dataset.r) + 1) + '"][data-c="' + t.dataset.c + '"]');
        if (nx) { nx.focus(); nx.select(); return; }
        var c = t.dataset.c; flush();
        act(function (it) { var f = t.dataset.cell; if (it[f].length < 40) it[f].push(['', '']); }, 'Add a row');
        var again = host.querySelector('input[data-cell][data-r="' + (Number(t.dataset.r) + 1) + '"][data-c="' + c + '"]'); if (again) again.focus();
        return;
      }
      t.blur();
    });
    // two columns pasted from a spreadsheet (or "label, value" lines) fill the table from that row down
    host.addEventListener('paste', function (e) {
      var t = e.target; if (!t.dataset || !t.dataset.cell) return;
      var text = (e.clipboardData || window.clipboardData).getData('text') || '';
      if (!/[\n\t]/.test(text.trim())) return;
      e.preventDefault();
      var lines = text.replace(/\r/g, '').split('\n').filter(function (l) { return l.trim(); }).slice(0, 40);
      var rows = lines.map(function (l) {
        var parts = l.indexOf('\t') >= 0 ? l.split('\t') : (function () { var i = l.lastIndexOf(','); if (i < 0) i = l.lastIndexOf(':'); return i < 0 ? l.trim().split(/\s+(?=\S+$)/) : [l.slice(0, i), l.slice(i + 1)]; })();
        return [String(parts[0] || '').trim(), String(parts[1] == null ? '' : parts[1]).trim()];
      });
      var f = t.dataset.cell, r0 = Number(t.dataset.r);
      flush();
      act(function (it) { var a = (it[f] || []).slice(0, r0).concat(rows); it[f] = a.slice(0, 40); }, 'Paste numbers');
      B.toast('Pasted ' + rows.length + ' rows.');
    });
  }
  function render(host) {
    if (!host) return;
    ensureCss();
    host.classList.add('st-pal');
    if (!host._stBound) { bind(host); host._stBound = true; }
    if (hosts.indexOf(host) < 0) hosts.push(host);
    var sc = selChart();
    if (ed && (!sc || ed.id !== sc.it.id)) { flush(); ed = null; }
    if (sc && !ed) ed = { pid: sc.p.id, id: sc.it.id, before: B.snap(sc.p), ver: sc.p.ver };
    fill(host);
  }
  B.on('change', function () { if (busy) return; if (hosts.length || ed) refresh(false); });
  B.on('page', function () { if (!busy && (hosts.length || ed)) refresh(false); });

  window.DNEPBoardStats = { render: render, add: function (ct) { if (TYPES[ct]) addChart(ct, null); } };
})();
