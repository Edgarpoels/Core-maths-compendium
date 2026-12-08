/* DNEP Board (stage 2, 8 Dec 2026): maths.js — graphs, lines and shapes.
 * The Maths panel (toolbar button "Maths") with three tabs: "Graphs and lines", "Shapes", "Manipulatives" (manip.js
 * fills that one through window.DNEPBoardManip.render(el)). Four kinds of item, each drawn at its own origin so that
 * select, move, resize, turn, undo, autosave and "Save as PDF" work with no extra code:
 *   graph    a coordinate grid with live graphs typed as equations and plotted points
 *            { xmin, xmax, ymin, ymax, xstep, ystep, square, deg, grid, eqs, fns: [{src, color}], pts: [[x, y]], join, coords }
 *   numline  a number line or a double number line
 *            { start, end, step, str: {start, end, step, start2, end2}, labels, fmt, boxes: ['a3'], arrows, dbl, start2, end2, pre1, suf1, pre2, suf2, color }
 *   poly     a flat shape with labels and marks; pts are 0..1 in the box (inside a margin kept for labels)
 *            { shape, pts, sl: [side labels], al: [angle labels], ticks: [], arrows: [], right: [], letters, stroke, fill, lw, pad?, circ, clabel }
 *   solid    a 3D shape in oblique or isometric view, hidden edges dashed, optional net beside it
 *            { s, view, hid, dims: [a, b, c], lab: [], net, stroke, lw }
 * Also B.inkDone: a pen stroke that is clearly a line, circle, ellipse, triangle, rectangle or polygon becomes an exact shape
 * (only when the teacher turns on "Tidy my drawings into exact shapes" in the Shapes tab).
 * Equations are read by a small parser written here (no eval: school web filters and content rules forbid it). */
(function () {
  'use strict';
  var B = window.DNEPBoard, G = window.DNEPBoardGeom;
  if (!B || !G) return;
  var FONT = G.FONT, MINUS = '−';
  var OI = ['#0072B2', '#D55E00', '#009E73', '#CC79A7', '#E69F00', '#000000'];
  var OI_NAMES = { '#0072B2': 'Blue', '#D55E00': 'Vermilion', '#009E73': 'Bluish green', '#CC79A7': 'Reddish purple', '#E69F00': 'Orange', '#000000': 'Black' };
  var PAPER_INK = '#1D2B22';
  var LS = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private window: not kept */ } }
  };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  /* ======================================================================================================
   * 1. The expression parser: + − × ÷ ^, brackets, implicit multiplication (2x, 3(x + 1), x sin x), sqrt, sin, cos,
   *    tan, abs, |x|, pi/π, ², ³, √. Builds a small tree that ev() works out. Mistakes give a plain message.
   * ====================================================================================================== */
  function MErr(msg) { this.message = msg; }
  var WORDS = ['sqrt', 'root', 'sin', 'cos', 'tan', 'abs', 'pi', 'x'];
  function tokenize(src) {
    var s = String(src).replace(/[−–—]/g, '-').replace(/[×·]/g, '*').replace(/÷/g, '/').replace(/π/g, ' pi ')
      .replace(/√/g, ' sqrt ').replace(/²/g, '^2').replace(/³/g, '^3').replace(/[\[{]/g, '(').replace(/[\]}]/g, ')').replace(/,(?=\d{3}\b)/g, '');
    var out = [], i = 0;
    var prevAllowsOpen = function () { var p = out[out.length - 1]; return !p || /^[-+*/^(]$/.test(p.k) || p.k === 'f' || (p.k === '|' && p.open); };
    while (i < s.length) {
      var c = s.charAt(i);
      if (/\s/.test(c)) { i++; continue; }
      if (/[0-9.]/.test(c)) {
        var m = /^(\d+\.?\d*|\.\d+)/.exec(s.slice(i));
        if (!m) throw new MErr('A point “.” needs a digit after it.');
        out.push({ k: 'n', v: parseFloat(m[1]) }); i += m[1].length; continue;
      }
      if (/[a-zA-Z]/.test(c)) {
        var run = /^[a-zA-Z]+/.exec(s.slice(i))[0].toLowerCase(), j = 0;
        while (j < run.length) {
          var hit = null;
          for (var w = 0; w < WORDS.length; w++) if (run.substr(j, WORDS[w].length) === WORDS[w]) { hit = WORDS[w]; break; }
          if (!hit) {
            var ch = run.charAt(j);
            if (ch === 'y') throw new MErr('Write it with y on its own on the left, such as y = 2x + 3.');
            throw new MErr('The board does not know “' + ch + '”. Use x for the variable.');
          }
          if (hit === 'x') out.push({ k: 'x' });
          else if (hit === 'pi') out.push({ k: 'c' });
          else out.push({ k: 'f', v: hit === 'root' ? 'sqrt' : hit });
          j += hit.length;
        }
        i += run.length; continue;
      }
      if (c === '|') { out.push({ k: '|', open: prevAllowsOpen() }); i++; continue; }
      if ('+-*/^()'.indexOf(c) >= 0) { out.push({ k: c }); i++; continue; }
      if (c === '=') throw new MErr('There is more than one “=”.');
      throw new MErr('The board does not know the sign “' + c + '”.');
    }
    return out;
  }
  function parseExpr(src) {
    var t = tokenize(src), i = 0;
    if (!t.length) throw new MErr('Type an expression after the “=”.');
    var peek = function () { return t[i]; };
    var starts = function (q) { return q && (q.k === 'n' || q.k === 'x' || q.k === 'c' || q.k === 'f' || q.k === '(' || (q.k === '|' && q.open)); };
    function expr() {
      var a = term();
      while (peek() && (peek().k === '+' || peek().k === '-')) { var o = t[i++].k; a = [o, a, term()]; }
      return a;
    }
    function term() {
      var a = unary();
      for (;;) {
        var q = peek();
        if (q && (q.k === '*' || q.k === '/')) { i++; a = [q.k, a, unary()]; }
        else if (starts(q)) a = ['*', a, power()];   // implicit: 2x, 3(x + 1), x sin x
        else break;
      }
      return a;
    }
    function unary() {
      var q = peek();
      if (q && q.k === '-') { i++; return ['neg', unary()]; }
      if (q && q.k === '+') { i++; return unary(); }
      return power();
    }
    function power() {
      var b = primary();
      if (peek() && peek().k === '^') { i++; return ['^', b, unary()]; }
      return b;
    }
    function primary() {
      var q = t[i++];
      if (!q) throw new MErr('Something is missing at the end.');
      if (q.k === 'n') return ['n', q.v];
      if (q.k === 'x') return ['x'];
      if (q.k === 'c') return ['n', Math.PI];
      if (q.k === '(') {
        if (peek() && peek().k === ')') throw new MErr('There is nothing inside the brackets “()”.');
        var e = expr();
        if (!peek() || peek().k !== ')') throw new MErr('A bracket is not closed: add a “)”.');
        i++; return e;
      }
      if (q.k === '|' && q.open) {
        var e2 = expr();
        if (!peek() || peek().k !== '|') throw new MErr('An absolute value bar “|” is not closed.');
        i++; return ['f', 'abs', e2];
      }
      if (q.k === 'f') {
        var arg;
        if (peek() && peek().k === '(') arg = primary();
        else {
          if (!starts(peek())) throw new MErr(q.v + ' needs something after it, such as ' + q.v + '(x).');
          arg = power();
          while (starts(peek()) && peek().k !== 'f') arg = ['*', arg, power()];   // sin 2x means sin(2x)
        }
        return ['f', q.v, arg];
      }
      if (q.k === ')') throw new MErr('There is a “)” with no “(” before it.');
      if (q.k === '|') throw new MErr('Something is missing before the “|”.');
      throw new MErr('Two signs are next to each other, or something is missing before “' + q.k + '”.');
    }
    var tree = expr();
    if (i < t.length) {
      if (t[i].k === ')') throw new MErr('There is a “)” with no “(” before it.');
      throw new MErr('Check the part near “' + (t[i].k === 'n' ? t[i].v : t[i].k) + '”.');
    }
    return tree;
  }
  function ev(n, x, deg) {
    switch (n[0]) {
      case 'n': return n[1];
      case 'x': return x;
      case 'neg': return -ev(n[1], x, deg);
      case '+': return ev(n[1], x, deg) + ev(n[2], x, deg);
      case '-': return ev(n[1], x, deg) - ev(n[2], x, deg);
      case '*': return ev(n[1], x, deg) * ev(n[2], x, deg);
      case '/': { var d = ev(n[2], x, deg); return d === 0 ? NaN : ev(n[1], x, deg) / d; }
      case '^': return Math.pow(ev(n[1], x, deg), ev(n[2], x, deg));
      case 'f': {
        var v = ev(n[2], x, deg), r = deg ? v * Math.PI / 180 : v;
        switch (n[1]) {
          case 'sin': return Math.sin(r);
          case 'cos': return Math.cos(r);
          case 'tan': { if (Math.abs(Math.cos(r)) < 1e-12) return NaN; return Math.tan(r); }
          case 'sqrt': return v < 0 ? NaN : Math.sqrt(v);
          case 'abs': return Math.abs(v);
        }
      }
    }
    return NaN;
  }
  var hasX = function (n) { if (n[0] === 'x') return true; for (var k = 1; k < n.length; k++) if (Array.isArray(n[k]) && hasX(n[k])) return true; return false; };

  // "y = 2x + 3", "x = 3", "f(x) = ...", or just "2x + 3" -> { kind: 'y', tree } | { kind: 'x', value }; throws MErr
  function parseEquation(src) {
    var s = String(src || '').trim();
    if (!s) throw new MErr('Type an equation, such as y = 2x + 3.');
    var m = /^(y|f\s*\(\s*x\s*\))\s*=(.*)$/i.exec(s);
    if (m) {
      if (m[2].indexOf('=') >= 0) throw new MErr('There is more than one “=”.');
      return { kind: 'y', tree: parseExpr(m[2]) };
    }
    m = /^x\s*=(.*)$/i.exec(s);
    if (m) {
      var tr = parseExpr(m[1]);
      if (hasX(tr)) throw new MErr('For a line like x = 3, the right-hand side must be a number.');
      var v = ev(tr, 0, false); if (!isFinite(v)) throw new MErr('That number cannot be worked out.');
      return { kind: 'x', value: v };
    }
    if (s.indexOf('=') >= 0) throw new MErr('Start with “y =” or “x =”.');
    return { kind: 'y', tree: parseExpr(s) };
  }
  var eqCache = {}, eqN = 0;
  function equation(src) {
    if (eqCache.hasOwnProperty(src)) return eqCache[src];
    if (++eqN > 400) { eqCache = {}; eqN = 0; }
    var r; try { r = parseEquation(src); } catch (e) { r = { error: e instanceof MErr ? e.message : 'That could not be read.' }; }
    return (eqCache[src] = r);
  }
  // a typed number: "3", "-2.5", "1/4", "2pi" -> number or NaN
  function numVal(s) {
    s = String(s == null ? '' : s).trim(); if (!s) return NaN;
    try { var tr = parseExpr(s); if (hasX(tr)) return NaN; return ev(tr, 0, false); } catch (e) { return NaN; }
  }

  /* ---------- numbers on screen ---------- */
  function fmt(v, dp) {
    if (!isFinite(v)) return '';
    var r = Math.round(v * 1e9) / 1e9;
    var s = Number.isInteger(r) ? String(r) : r.toFixed(dp == null ? 4 : dp).replace(/0+$/, '').replace(/\.$/, '');
    if (s === '-0') s = '0';
    return s.replace('-', MINUS);
  }
  function decimalsOf(v) { var s = String(Math.round(Math.abs(v) * 1e6) / 1e6), k = s.indexOf('.'); return k < 0 ? 0 : Math.min(6, s.length - k - 1); }
  function toFrac(v) {
    var sign = v < 0 ? -1 : 1, x = Math.abs(v), h1 = 1, h0 = 0, k1 = 0, k0 = 1, b = x;
    for (var i = 0; i < 24; i++) {
      var a = Math.floor(b), h2 = a * h1 + h0, k2 = a * k1 + k0;
      if (k2 > 1000) break;
      h0 = h1; h1 = h2; k0 = k1; k1 = k2;
      if (Math.abs(x - h1 / k1) < 1e-9) break;
      b = 1 / (b - a); if (!isFinite(b)) break;
    }
    return [sign * h1, k1 || 1];
  }
  var displayEq = function (s) { return String(s).replace(/\^2/g, '²').replace(/\^3/g, '³').replace(/\*/g, '×').replace(/-/g, MINUS).replace(/\bpi\b/g, 'π').replace(/\s*=\s*/, ' = '); };

  /* ---------- drawing helpers ---------- */
  function font(size, opt) { return (opt && opt.italic ? 'italic ' : '') + (opt && opt.bold ? '600 ' : '400 ') + Math.max(1, size) + 'px ' + FONT; }
  function text(ctx, s, x, y, size, color, align, base, opt) {
    ctx.font = font(size, opt); ctx.textAlign = align || 'center'; ctx.textBaseline = base || 'middle';
    if (opt && opt.halo) { ctx.lineJoin = 'round'; ctx.lineWidth = size * 0.32; ctx.strokeStyle = opt.halo; ctx.strokeText(s, x, y); }
    ctx.fillStyle = color; ctx.fillText(s, x, y);
  }
  function inkFor(color, page) {
    if (page && B.isDark && B.isDark(page)) { if (!color || color === '#000000') return '#FFFFFF'; }
    return color || '#000000';
  }
  function arrowHead(ctx, x, y, ang, L) {
    ctx.beginPath(); ctx.moveTo(x, y);
    ctx.lineTo(x - L * Math.cos(ang - 0.42), y - L * Math.sin(ang - 0.42));
    ctx.lineTo(x - L * Math.cos(ang + 0.42), y - L * Math.sin(ang + 0.42));
    ctx.closePath(); ctx.fill();
  }

  /* ======================================================================================================
   * 2. graph: the coordinate grid
   * ====================================================================================================== */
  function graphLayout(it) {
    var fs = clamp(Math.min(it.w, it.h) / 30, 9, 26);
    var padL = fs * 3.0, padB = fs * 2.3, padT = fs * 1.5, padR = fs * 1.6;
    var pw = Math.max(10, it.w - padL - padR), ph = Math.max(10, it.h - padT - padB);
    var xr = (it.xmax - it.xmin) || 1, yr = (it.ymax - it.ymin) || 1, ux = pw / xr, uy = ph / yr, x0 = padL, y0 = padT;
    if (it.square) { var u = Math.min(ux, uy); x0 += (pw - u * xr) / 2; y0 += (ph - u * yr) / 2; pw = u * xr; ph = u * yr; ux = uy = u; }
    return {
      fs: fs, x0: x0, y0: y0, pw: pw, ph: ph, ux: ux, uy: uy,
      X: function (x) { return x0 + (x - it.xmin) * ux; },
      Y: function (y) { return y0 + (it.ymax - y) * uy; },
      gx: function (px) { return it.xmin + (px - x0) / ux; },
      gy: function (py) { return it.ymax - (py - y0) / uy; }
    };
  }
  function labelEvery(step, unit, need, deg) {
    var m = deg ? [1, 3, 6, 12] : [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000];
    for (var i = 0; i < m.length; i++) if (m[i] * step * unit >= need) return m[i];
    return 2000;
  }
  function drawGraph(ctx, it, opt) {
    var L = graphLayout(it), fs = L.fs, hair = 1 / (opt.scale || 1);
    var xs = it.xstep > 0 ? it.xstep : 1, ys = it.ystep > 0 ? it.ystep : 1;
    ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, it.w, it.h);
    ctx.strokeStyle = '#B7C2BB'; ctx.lineWidth = Math.max(hair, 0.75); ctx.strokeRect(0, 0, it.w, it.h);
    var kx0 = Math.ceil(it.xmin / xs - 1e-9), kx1 = Math.floor(it.xmax / xs + 1e-9), ky0 = Math.ceil(it.ymin / ys - 1e-9), ky1 = Math.floor(it.ymax / ys + 1e-9);
    var tooMany = (kx1 - kx0) > 600 || (ky1 - ky0) > 600;
    if (it.grid !== false && !tooMany) {
      ctx.beginPath();
      for (var k = kx0; k <= kx1; k++) { var gx = L.X(k * xs); ctx.moveTo(gx, L.y0); ctx.lineTo(gx, L.y0 + L.ph); }
      for (var j = ky0; j <= ky1; j++) { var gy = L.Y(j * ys); ctx.moveTo(L.x0, gy); ctx.lineTo(L.x0 + L.pw, gy); }
      ctx.strokeStyle = '#C3D3DE'; ctx.lineWidth = Math.max(hair, fs * 0.04); ctx.stroke();
    }
    // the axes sit at 0, or along the edge when 0 is off the grid
    var ax = clamp(0, it.ymin, it.ymax), ay = clamp(0, it.xmin, it.xmax), AX = L.Y(ax), AY = L.X(ay);
    ctx.strokeStyle = PAPER_INK; ctx.fillStyle = PAPER_INK; ctx.lineWidth = Math.max(hair, fs * 0.085); ctx.lineCap = 'butt';
    var ext = fs * 0.7;
    ctx.beginPath(); ctx.moveTo(L.x0, AX); ctx.lineTo(L.x0 + L.pw + ext, AX); ctx.moveTo(AY, L.y0 + L.ph); ctx.lineTo(AY, L.y0 - ext); ctx.stroke();
    arrowHead(ctx, L.x0 + L.pw + ext + fs * 0.1, AX, 0, fs * 0.6);
    arrowHead(ctx, AY, L.y0 - ext - fs * 0.1, -Math.PI / 2, fs * 0.6);
    text(ctx, 'x', L.x0 + L.pw + ext + fs * 0.2, AX - fs * 0.8, fs * 1.1, PAPER_INK, 'center', 'middle', { italic: true });
    text(ctx, 'y', AY + fs * 0.85, L.y0 - ext + fs * 0.1, fs * 1.1, PAPER_INK, 'center', 'middle', { italic: true });
    // numbers
    if (!tooMany) {
      var nfs = fs * 0.88, ex = labelEvery(xs, L.ux, nfs * (it.xmax >= 100 || it.xmin <= -10 ? 3.2 : 2.3), it.deg && 90 % xs === 0), ey = labelEvery(ys, L.uy, nfs * 1.6);
      var dpx = decimalsOf(xs), dpy = decimalsOf(ys), tick = fs * 0.28, both0 = ax === 0 && ay === 0;
      ctx.lineWidth = Math.max(hair, fs * 0.07); ctx.beginPath();
      for (var a = kx0; a <= kx1; a++) {
        if (a % ex) continue;
        var v = a * xs, px = L.X(v);
        if (both0 && Math.abs(v) < 1e-9) continue;
        ctx.moveTo(px, AX - tick); ctx.lineTo(px, AX + tick);
        text(ctx, fmt(v, dpx), px, AX + tick + nfs * 0.2, nfs, PAPER_INK, 'center', 'top');
      }
      for (var b = ky0; b <= ky1; b++) {
        if (b % ey) continue;
        var w = b * ys, py = L.Y(w);
        if (both0 && Math.abs(w) < 1e-9) continue;
        ctx.moveTo(AY - tick, py); ctx.lineTo(AY + tick, py);
        text(ctx, fmt(w, dpy), AY - tick - nfs * 0.3, py, nfs, PAPER_INK, 'right', 'middle');
      }
      ctx.stroke();
      if (both0) text(ctx, '0', AY - nfs * 0.35, AX + nfs * 0.25, nfs, PAPER_INK, 'right', 'top');
    }
    // the lines
    ctx.save();
    ctx.beginPath(); ctx.rect(L.x0, L.y0, L.pw, L.ph); ctx.clip();
    var labels = [];
    (it.fns || []).forEach(function (f, fi) {
      var e = equation(f.src); if (!e || e.error) return;
      var col = f.color || OI[fi % OI.length];
      ctx.strokeStyle = col; ctx.lineWidth = Math.max(hair * 1.5, fs * 0.15); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      if (e.kind === 'x') {
        if (e.value < it.xmin || e.value > it.xmax) return;
        ctx.beginPath(); ctx.moveTo(L.X(e.value), L.y0); ctx.lineTo(L.X(e.value), L.y0 + L.ph); ctx.stroke();
        var vc = [];
        for (var q = 0; q <= 12; q++) vc.push([L.X(e.value), L.y0 + L.ph * (q / 12)]);
        labels.push({ s: f.src, cand: vc, col: col, vertical: true });
        return;
      }
      var N = clamp(Math.round(L.pw * 1.5), 240, 1800), yr = it.ymax - it.ymin, big = yr * 50;
      var prev = null, vis = [], down = false;
      var cy = function (y) { return L.Y(clamp(y, it.ymin - big, it.ymax + big)); };
      ctx.beginPath();
      for (var i = 0; i <= N; i++) {
        var x = it.xmin + (it.xmax - it.xmin) * i / N, y = ev(e.tree, x, it.deg);
        if (!isFinite(y)) { down = false; prev = null; continue; }
        if (prev) {
          // a jump across the grid with no values between (1/x, tan x): lift the pen
          if (Math.abs(y - prev.y) > yr * 0.5) {
            var ym = ev(e.tree, (x + prev.x) / 2, it.deg);
            if (!isFinite(ym) || ym > Math.max(y, prev.y) + 1e-9 || ym < Math.min(y, prev.y) - 1e-9) down = false;
          }
        }
        if (!down) { ctx.moveTo(L.X(x), cy(y)); down = true; } else ctx.lineTo(L.X(x), cy(y));
        prev = { x: x, y: y };
        if (y >= it.ymin && y <= it.ymax && i % 3 === 0) vis.push([L.X(x), L.Y(y)]);
      }
      ctx.stroke();
      if (vis.length) labels.push({ s: f.src, cand: vis.reverse(), col: col });
    });
    ctx.restore();
    // the points
    var pts = it.pts || [], pc = it.ptColor || '#000000', r = Math.max(fs * 0.3, 2.5);
    if (it.join && pts.length > 1) {
      ctx.save(); ctx.beginPath(); ctx.rect(L.x0, L.y0, L.pw, L.ph); ctx.clip();
      ctx.strokeStyle = pc; ctx.lineWidth = Math.max(hair * 1.5, fs * 0.12); ctx.lineJoin = 'round';
      ctx.beginPath(); pts.forEach(function (q, i) { if (i) ctx.lineTo(L.X(q[0]), L.Y(q[1])); else ctx.moveTo(L.X(q[0]), L.Y(q[1])); }); ctx.stroke();
      ctx.restore();
    }
    pts.forEach(function (q) {
      if (q[0] < it.xmin || q[0] > it.xmax || q[1] < it.ymin || q[1] > it.ymax) return;
      var px = L.X(q[0]), py = L.Y(q[1]);
      ctx.fillStyle = pc; ctx.beginPath(); ctx.arc(px, py, r, 0, Math.PI * 2); ctx.fill();
      if (it.coords) text(ctx, '(' + fmt(q[0]) + ', ' + fmt(q[1]) + ')', px + r + fs * 0.25, py - r - fs * 0.2, fs * 0.9, PAPER_INK, 'left', 'bottom', { halo: '#ffffff' });
    });
    // equations written beside their lines: the first spot along the line (from the right) where the words fit
    // inside the grid without covering another equation
    var placed = [[L.x0 - fs, AX - fs * 0.45, L.pw + fs * 2, fs * 1.75], [AY - fs * 3.2, L.y0 - fs, fs * 3.6, L.ph + fs * 2]];   // the axes' numbers
    var overlaps = function (r) { return placed.some(function (q) { return r[0] < q[0] + q[2] && q[0] < r[0] + r[2] && r[1] < q[1] + q[3] && q[1] < r[1] + r[3]; }); };
    if (it.eqs !== false) labels.forEach(function (l) {
      ctx.font = font(fs, { bold: true });
      var s = displayEq(/=/.test(l.s) ? l.s : 'y = ' + l.s), tw = ctx.measureText(s).width, th = fs * 1.2, m = fs * 0.35;
      for (var c = 0; c < l.cand.length; c++) {
        var px = l.cand[c][0], py = l.cand[c][1];
        var opts = l.vertical ? [[px + m, py - th / 2]] : [[px - tw - m, py - th - m * 0.6], [px + m, py + m * 0.6], [px + m, py - th - m * 0.6], [px - tw - m, py + m * 0.6]];
        for (var o = 0; o < opts.length; o++) {
          var r = [opts[o][0], opts[o][1], tw, th];
          if (r[0] < L.x0 + m || r[0] + tw > L.x0 + L.pw - m || r[1] < L.y0 + m || r[1] + th > L.y0 + L.ph - m || overlaps(r)) continue;
          placed.push(r);
          text(ctx, s, r[0], r[1] + th / 2, fs, l.col, 'left', 'middle', { bold: true, halo: '#ffffff' });
          return;
        }
      }
    });
  }
  function tapGraph(it, lx, ly) {
    var L = graphLayout(it);
    if (lx < L.x0 - L.fs || lx > L.x0 + L.pw + L.fs || ly < L.y0 - L.fs || ly > L.y0 + L.ph + L.fs) return false;
    var xs = it.xstep > 0 ? it.xstep : 1, ys = it.ystep > 0 ? it.ystep : 1;
    var gx = Math.round(L.gx(lx) / xs) * xs, gy = Math.round(L.gy(ly) / ys) * ys;
    gx = Math.round(clamp(gx, it.xmin, it.xmax) * 1e9) / 1e9; gy = Math.round(clamp(gy, it.ymin, it.ymax) * 1e9) / 1e9;
    it.pts = it.pts || [];
    for (var i = 0; i < it.pts.length; i++) if (Math.abs(it.pts[i][0] - gx) < 1e-9 && Math.abs(it.pts[i][1] - gy) < 1e-9) { it.pts.splice(i, 1); return true; }
    it.pts.push([gx, gy]); return true;
  }

  /* ======================================================================================================
   * 3. numline: a number line, or a double number line (two scales on the same marks)
   * ====================================================================================================== */
  function nlTicks(it) {
    var span = it.end - it.start, st = it.step;
    if (!(st > 0) || !(span > 0) || span / st > 200) return null;
    var n = Math.floor(span / st + 1e-9), out = [];
    for (var i = 0; i <= n; i++) out.push(it.start + i * st);
    return out;
  }
  function nlLayout(it) {
    var fs = clamp(it.h * (it.dbl ? 0.12 : 0.19), 11, 44), mx = Math.max(fs * 1.6, it.w * 0.04);
    return { fs: fs, mx: mx, W: Math.max(1, it.w - 2 * mx), y1: it.dbl ? it.h * 0.36 : it.h * 0.4, y2: it.h * 0.64 };
  }
  function drawNumberOrFrac(ctx, v, x, y, fs, ink, it, top, pre, suf) {
    // y is the edge nearest the line; top=true draws above it
    var fr = it.fmt === 'frac' || it.fmt === 'mixed' ? toFrac(v) : null;
    var simple = !fr || fr[1] === 1 || Math.abs(fr[0] / fr[1] - v) > 1e-6;
    if (simple) { text(ctx, (pre || '') + fmt(v, Math.max(decimalsOf(it.step), 1)) + (suf || ''), x, y, fs, ink, 'center', top ? 'bottom' : 'top'); return; }
    var neg = fr[0] < 0, num = Math.abs(fr[0]), den = fr[1], whole = 0;
    if (it.fmt === 'mixed' && num >= den) { whole = Math.floor(num / den); num = num % den; }
    var f2 = fs * 0.78, gap = fs * 0.12, hgt = f2 * 2 + gap * 2, yTop = top ? y - hgt : y;
    ctx.font = font(f2); var wn = Math.max(ctx.measureText(String(num)).width, ctx.measureText(String(den)).width) + fs * 0.2;
    ctx.font = font(fs); var lead = (pre || '') + (neg ? MINUS : '') + (whole ? whole : ''), wl = lead ? ctx.measureText(lead).width + fs * 0.08 : 0;
    var ws = suf ? ctx.measureText(suf).width : 0, total = wl + wn + ws, x0 = x - total / 2;
    if (lead) text(ctx, lead, x0, yTop + hgt / 2, fs, ink, 'left', 'middle');
    var fx = x0 + wl + wn / 2;
    text(ctx, String(num), fx, yTop + f2 / 2, f2, ink, 'center', 'middle');
    ctx.strokeStyle = ink; ctx.lineWidth = Math.max(1, fs * 0.07); ctx.beginPath(); ctx.moveTo(fx - wn / 2 + fs * 0.05, yTop + f2 + gap); ctx.lineTo(fx + wn / 2 - fs * 0.05, yTop + f2 + gap); ctx.stroke();
    text(ctx, String(den), fx, yTop + f2 * 1.5 + gap * 2, f2, ink, 'center', 'middle');
    if (suf) text(ctx, suf, x0 + wl + wn, yTop + hgt / 2, fs, ink, 'left', 'middle');
  }
  function drawNumline(ctx, it, opt) {
    var ink = inkFor(it.color, opt.page), L = nlLayout(it), fs = L.fs, ticks = nlTicks(it);
    ctx.strokeStyle = ink; ctx.fillStyle = ink; ctx.lineCap = 'round';
    if (!ticks) { text(ctx, 'Check the start, end and step of this number line.', it.w / 2, it.h / 2, fs * 0.8, ink); return; }
    var lw = Math.max(1.2, fs * 0.09), tk = fs * 0.45, boxes = it.boxes || [];
    var X = function (v) { return L.mx + (v - it.start) / (it.end - it.start) * L.W; };
    var line = function (y, which) {
      ctx.lineWidth = lw; ctx.beginPath();
      var ex = it.arrows ? fs * 0.9 : 0;
      ctx.moveTo(L.mx - ex, y); ctx.lineTo(L.mx + L.W + ex, y); ctx.stroke();
      if (it.arrows) { arrowHead(ctx, L.mx + L.W + ex + fs * 0.25, y, 0, fs * 0.55); arrowHead(ctx, L.mx - ex - fs * 0.25, y, Math.PI, fs * 0.55); }
      var top = which === 'b' ? false : (it.dbl ? true : false);
      ticks.forEach(function (v, i) {
        var x = X(v);
        ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(x, y - tk); ctx.lineTo(x, y + tk); ctx.stroke();
        var show = it.labels === 'all' || (it.labels === 'ends' && (i === 0 || i === ticks.length - 1)) || (it.labels === 'alt' && i % 2 === 0);
        var ly = top ? y - tk - fs * 0.3 : y + tk + fs * 0.3;
        if (boxes.indexOf(which + i) >= 0) {
          var bw = fs * 2.6, bh = fs * 1.7;
          ctx.lineWidth = Math.max(1, fs * 0.06); ctx.strokeRect(x - bw / 2, top ? ly - bh : ly, bw, bh);
          return;
        }
        if (!show) return;
        if (which === 'a') drawNumberOrFrac(ctx, v, x, ly, fs, ink, it, top, it.pre1, it.suf1);
        else {
          var n = ticks.length - 1, v2 = it.start2 + (it.end2 - it.start2) * ((v - it.start) / (it.end - it.start));
          drawNumberOrFrac(ctx, v2, x, ly, fs, ink, { fmt: it.fmt, step: (it.end2 - it.start2) / (n || 1) }, top, it.pre2, it.suf2);
        }
      });
    };
    if (it.dbl) { line(L.y1, 'a'); line(L.y2, 'b'); } else line(L.y1, 'a');
  }
  function tapNumline(it, lx, ly) {
    var L = nlLayout(it), ticks = nlTicks(it); if (!ticks) return false;
    var best = -1, bd = Infinity;
    ticks.forEach(function (v, i) { var d = Math.abs(L.mx + (v - it.start) / (it.end - it.start) * L.W - lx); if (d < bd) { bd = d; best = i; } });
    var gapPx = ticks.length > 1 ? L.W / (ticks.length - 1) : L.W;
    if (best < 0 || bd > Math.max(gapPx / 2, L.fs)) return false;
    var key = (it.dbl && ly > (L.y1 + L.y2) / 2 ? 'b' : 'a') + best;
    it.boxes = it.boxes || [];
    var k = it.boxes.indexOf(key);
    if (k >= 0) it.boxes.splice(k, 1); else it.boxes.push(key);
    return true;
  }

  /* ======================================================================================================
   * 4. poly: flat shapes with side labels, angle labels, right-angle marks, equal-side ticks, parallel arrows
   * ====================================================================================================== */
  var SHAPES = {
    tri: { name: 'Triangle', pts: [[0, 1], [1, 1], [0.3, 0]], aspect: 0.75 },
    rtri: { name: 'Right-angled triangle', pts: [[0, 0], [0, 1], [1, 1]], right: [1], aspect: 0.8 },
    isos: { name: 'Isosceles triangle', pts: [[0.5, 0], [1, 1], [0, 1]], ticks: [1, 0, 1], aspect: 1.15 },
    equi: { name: 'Equilateral triangle', pts: [[0.5, 0], [1, 1], [0, 1]], ticks: [1, 1, 1], aspect: 0.866 },
    square: { name: 'Square', pts: [[0, 0], [1, 0], [1, 1], [0, 1]], right: [0, 1, 2, 3], ticks: [1, 1, 1, 1], aspect: 1 },
    rect: { name: 'Rectangle', pts: [[0, 0], [1, 0], [1, 1], [0, 1]], right: [0, 1, 2, 3], aspect: 0.6 },
    para: { name: 'Parallelogram', pts: [[0.28, 0], [1, 0], [0.72, 1], [0, 1]], arrows: [1, 2, 1, 2], aspect: 0.55 },
    trap: { name: 'Trapezium', pts: [[0.25, 0], [0.75, 0], [1, 1], [0, 1]], arrows: [1, 0, 1, 0], aspect: 0.55 },
    kite: { name: 'Kite', pts: [[0.5, 0], [1, 0.32], [0.5, 1], [0, 0.32]], ticks: [1, 2, 2, 1], aspect: 1.25 },
    rhombus: { name: 'Rhombus', pts: [[0.5, 0], [1, 0.5], [0.5, 1], [0, 0.5]], ticks: [1, 1, 1, 1], arrows: [1, 2, 1, 2], aspect: 1.3 },
    reg: { name: 'Regular polygon', aspect: 1 },
    circle: { name: 'Circle', aspect: 1 }
  };
  var POLY_NAMES = { 5: 'Pentagon', 6: 'Hexagon', 7: 'Heptagon', 8: 'Octagon', 9: 'Nonagon', 10: 'Decagon' };
  function regPts(n) {
    var out = [], minx = 1, maxx = 0, miny = 1, maxy = 0, i, a;
    for (i = 0; i < n; i++) { a = -Math.PI / 2 + (i - (n % 2 ? 0 : 0.5)) * 2 * Math.PI / n; out.push([Math.cos(a), Math.sin(a)]); }
    out.forEach(function (q) { minx = Math.min(minx, q[0]); maxx = Math.max(maxx, q[0]); miny = Math.min(miny, q[1]); maxy = Math.max(maxy, q[1]); });
    return out.map(function (q) { return [(q[0] - minx) / (maxx - minx), (q[1] - miny) / (maxy - miny)]; });
  }
  function regAspect(n) {   // height over width of a regular polygon standing on a side
    var xs = [], ys = [];
    for (var i = 0; i < n; i++) { var a = -Math.PI / 2 + (i - (n % 2 ? 0 : 0.5)) * 2 * Math.PI / n; xs.push(Math.cos(a)); ys.push(Math.sin(a)); }
    return (Math.max.apply(null, ys) - Math.min.apply(null, ys)) / (Math.max.apply(null, xs) - Math.min.apply(null, xs));
  }
  function polyFs(it) { return it.fsz || clamp(Math.min(it.w, it.h) / 11, 12, 40); }
  function polyGeom(it) {
    var fs = polyFs(it), pad = it.pad != null ? it.pad : fs * 2.3;
    var aw = Math.max(1, it.w - 2 * pad), ah = Math.max(1, it.h - 2 * pad);
    return { fs: fs, pad: pad, aw: aw, ah: ah, P: (it.pts || []).map(function (q) { return [pad + q[0] * aw, pad + q[1] * ah]; }) };
  }
  function unit(x, y) { var l = Math.hypot(x, y) || 1; return [x / l, y / l]; }
  function drawPoly(ctx, it, opt) {
    var ink = inkFor(it.stroke, opt.page), g = polyGeom(it), P = g.P, n = P.length, fs = g.fs;
    ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.strokeStyle = ink; ctx.fillStyle = ink; ctx.lineWidth = it.lw || 3;
    if (it.shape === 'circle') { drawCircle(ctx, it, g, ink, opt); return; }
    if (n < 2) return;
    ctx.beginPath(); P.forEach(function (q, i) { if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.closePath();
    if (it.fill === 'light') { ctx.save(); ctx.globalAlpha = 0.16; ctx.fill(); ctx.restore(); }
    ctx.stroke();
    if (opt.icon) return;
    var cx = 0, cy = 0, area = 0;
    P.forEach(function (q, i) { var r = P[(i + 1) % n]; area += q[0] * r[1] - r[0] * q[1]; cx += q[0]; cy += q[1]; });
    cx /= n; cy /= n;
    var ori = area > 0 ? 1 : -1;
    var mlw = Math.max(1, (it.lw || 3) * 0.6);
    // sides: ticks, arrows, labels
    for (var i = 0; i < n; i++) {
      var a = P[i], b = P[(i + 1) % n], len = Math.hypot(b[0] - a[0], b[1] - a[1]); if (len < 1) continue;
      var u = [(b[0] - a[0]) / len, (b[1] - a[1]) / len], nr = [u[1] * ori, -u[0] * ori];   // points out of the shape
      var mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      if (nr[0] * (mid[0] - cx) + nr[1] * (mid[1] - cy) < 0 && n === 3) nr = [-nr[0], -nr[1]];
      var tk = (it.ticks || [])[i] || 0, ar = (it.arrows || [])[i] || 0;
      ctx.lineWidth = mlw;
      if (tk) {
        var tl = fs * 0.4, sp = fs * 0.25;
        ctx.beginPath();
        for (var t = 0; t < tk; t++) {
          var o = (t - (tk - 1) / 2) * sp, px = mid[0] + u[0] * o, py = mid[1] + u[1] * o;
          ctx.moveTo(px - nr[0] * tl, py - nr[1] * tl); ctx.lineTo(px + nr[0] * tl, py + nr[1] * tl);
        }
        ctx.stroke();
      }
      if (ar) {
        var as = fs * 0.36, base = tk ? fs * 0.9 : -(ar - 1) * fs * 0.15;
        ctx.beginPath();
        for (var k = 0; k < ar; k++) {
          var off = base + k * fs * 0.3, tx = mid[0] + u[0] * off, ty = mid[1] + u[1] * off;
          ctx.moveTo(tx - u[0] * as + nr[0] * as * 0.8, ty - u[1] * as + nr[1] * as * 0.8); ctx.lineTo(tx, ty);
          ctx.lineTo(tx - u[0] * as - nr[0] * as * 0.8, ty - u[1] * as - nr[1] * as * 0.8);
        }
        ctx.stroke();
      }
      var sl = (it.sl || [])[i];
      if (sl) {
        ctx.font = font(fs); var tw = ctx.measureText(sl).width;
        var d = fs * 0.55 + Math.abs(nr[0]) * tw / 2 + Math.abs(nr[1]) * fs * 0.55;
        text(ctx, sl, mid[0] + nr[0] * d, mid[1] + nr[1] * d, fs, ink);
      }
    }
    // corners: right-angle marks, angle arcs and labels, letters
    for (var v = 0; v < n; v++) {
      var V = P[v], pr = P[(v - 1 + n) % n], nx = P[(v + 1) % n];
      var e1 = unit(pr[0] - V[0], pr[1] - V[1]), e2 = unit(nx[0] - V[0], nx[1] - V[1]);
      var l1 = Math.hypot(pr[0] - V[0], pr[1] - V[1]), l2 = Math.hypot(nx[0] - V[0], nx[1] - V[1]);
      var crossZ = e2[0] * e1[1] - e2[1] * e1[0];   // the sign says whether the corner bends in or out
      var convex = crossZ * ori > 0;
      var bis = unit(e1[0] + e2[0], e1[1] + e2[1]);
      if (Math.hypot(e1[0] + e2[0], e1[1] + e2[1]) < 1e-6) bis = [-e1[1] * ori, e1[0] * ori];
      if (!convex) bis = [-bis[0], -bis[1]];
      var ang = Math.acos(clamp(e1[0] * e2[0] + e1[1] * e2[1], -1, 1));
      var al = (it.al || [])[v], isRight = (it.right || [])[v];
      ctx.lineWidth = mlw;
      var rr = Math.min(fs * 1.1, l1 / 3, l2 / 3);
      if (isRight) {
        var m = Math.min(fs * 0.75, l1 / 4, l2 / 4);
        ctx.beginPath(); ctx.moveTo(V[0] + e1[0] * m, V[1] + e1[1] * m); ctx.lineTo(V[0] + e1[0] * m + e2[0] * m, V[1] + e1[1] * m + e2[1] * m); ctx.lineTo(V[0] + e2[0] * m, V[1] + e2[1] * m); ctx.stroke();
      } else if (al) {
        var a1 = Math.atan2(e1[1], e1[0]), a2 = Math.atan2(e2[1], e2[0]), dd = a2 - a1;
        while (dd <= -Math.PI) dd += 2 * Math.PI; while (dd > Math.PI) dd -= 2 * Math.PI;
        var ccw = convex ? dd < 0 : dd > 0;
        ctx.beginPath(); ctx.arc(V[0], V[1], rr, a1, a2, ccw); ctx.stroke();
      }
      if (al) {
        var inside = convex ? ang : 2 * Math.PI - ang;
        var dist = isRight ? fs * 1.9 : clamp(Math.max(rr + fs * 0.85, fs * 0.9 / Math.max(0.2, Math.sin(Math.min(inside, Math.PI) / 2))), fs * 1.2, fs * 4);
        text(ctx, al, V[0] + bis[0] * dist, V[1] + bis[1] * dist, fs * 0.92, ink);
      }
      if (it.letters) text(ctx, String.fromCharCode(65 + v), V[0] - bis[0] * fs * 0.95, V[1] - bis[1] * fs * 0.95, fs, ink, 'center', 'middle', { bold: true });
    }
  }
  function drawCircle(ctx, it, g, ink, opt) {
    var cx = it.w / 2, cy = it.h / 2, rx = g.aw / 2, ry = g.ah / 2, fs = g.fs;
    ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    if (it.fill === 'light') { ctx.save(); ctx.globalAlpha = 0.16; ctx.fill(); ctx.restore(); }
    ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy, Math.max(2, (it.lw || 3) * 0.9), 0, Math.PI * 2); ctx.fill();
    if (opt.icon) return;
    ctx.lineWidth = Math.max(1, (it.lw || 3) * 0.7);
    if (it.circ === 'radius' || it.circ === 'diameter') {
      var x0 = it.circ === 'radius' ? cx : cx - rx;
      ctx.beginPath(); ctx.moveTo(x0, cy); ctx.lineTo(cx + rx, cy); ctx.stroke();
      if (it.clabel) text(ctx, it.clabel, it.circ === 'radius' ? cx + rx / 2 : cx + rx / 2, cy - fs * 0.75, fs, ink);
    } else if (it.clabel) text(ctx, it.clabel, cx, cy - ry - fs * 0.9, fs, ink);
    if (it.letters) text(ctx, 'O', cx - fs * 0.6, cy + fs * 0.8, fs, ink, 'center', 'middle', { bold: true });
  }
  function newPoly(kind, n) {
    var S = SHAPES[kind], it = { t: 'poly', shape: kind, stroke: '#000000', lw: 3, fill: 'none', letters: false, sl: [], al: [], ticks: [], arrows: [], right: [] };
    if (kind === 'reg') { it.n = n || 6; it.pts = regPts(it.n); it.ticks = it.pts.map(function () { return 1; }); }
    else if (kind === 'circle') { it.pts = []; it.circ = 'radius'; it.clabel = ''; }
    else {
      it.pts = S.pts.map(function (q) { return q.slice(); });
      it.ticks = S.ticks ? S.ticks.slice() : it.pts.map(function () { return 0; });
      it.arrows = S.arrows ? S.arrows.slice() : it.pts.map(function () { return 0; });
      it.right = it.pts.map(function (q, i) { return (S.right || []).indexOf(i) >= 0; });
    }
    it.sl = it.pts.map(function () { return ''; }); it.al = it.pts.map(function () { return ''; });
    return it;
  }

  /* ======================================================================================================
   * 5. solid: 3D shapes. A model gives drawing pieces in its own units; they are fitted to the box.
   *    pieces: {k:'l', a, b, dash} lines, {k:'e', c, rx, ry, a0, a1, dash} ellipse arcs, {k:'lab', a, b, s} edge labels
   * ====================================================================================================== */
  var SOLIDS = {
    cube: { name: 'Cube', dims: [3, 3, 3], labs: ['Edge'] },
    cuboid: { name: 'Cuboid', dims: [5, 3, 2.5], labs: ['Length', 'Width', 'Height'] },
    tprism: { name: 'Triangular prism', dims: [4, 6, 3], labs: ['Base of the triangle', 'Length', 'Height of the triangle'] },
    cylinder: { name: 'Cylinder', dims: [2, 0, 5], labs: ['Radius', '', 'Height'] },
    cone: { name: 'Cone', dims: [2, 0, 4.5], labs: ['Radius', 'Slant height', 'Height'] },
    pyramid: { name: 'Square-based pyramid', dims: [4, 4, 4], labs: ['Base edge', '', 'Height'] },
    sphere: { name: 'Sphere', dims: [3, 0, 0], labs: ['Radius'] }
  };
  function polyhedron(it) {
    var d = it.dims, a = d[0] || 1, b = d[1] || 1, c = d[2] || 1, V, F;
    if (it.s === 'cube') { b = c = a; }
    if (it.s === 'cube' || it.s === 'cuboid') {
      V = [[0, 0, 0], [a, 0, 0], [a, c, 0], [0, c, 0], [0, 0, b], [a, 0, b], [a, c, b], [0, c, b]];
      F = [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [3, 2, 6, 7], [0, 3, 7, 4], [1, 2, 6, 5]];
    } else if (it.s === 'tprism') {
      V = [[0, 0, 0], [a, 0, 0], [a / 2, c, 0], [0, 0, b], [a, 0, b], [a / 2, c, b]];
      F = [[0, 1, 2], [3, 4, 5], [0, 1, 4, 3], [1, 2, 5, 4], [2, 0, 3, 5]];
    } else {   // pyramid: base a by b, apex above the middle
      V = [[0, 0, 0], [a, 0, 0], [a, 0, b], [0, 0, b], [a / 2, c, b / 2]];
      F = [[0, 1, 2, 3], [0, 1, 4], [1, 2, 4], [2, 3, 4], [3, 0, 4]];
    }
    return { V: V, F: F, a: a, b: b, c: c };
  }
  function solidPieces(it) {
    var out = [], hid = it.hid || 'dash', lab = it.lab || [];
    if (it.s === 'cylinder' || it.s === 'cone' || it.s === 'sphere') {
      var r = it.dims[0] || 1, h = it.dims[2] || 1, e = 0.3;
      if (it.s === 'cylinder') {
        out.push({ k: 'e', c: [0, 0], rx: r, ry: r * e, a0: 0, a1: Math.PI * 2 });
        out.push({ k: 'e', c: [0, h], rx: r, ry: r * e, a0: 0, a1: Math.PI });
        if (hid !== 'hide') out.push({ k: 'e', c: [0, h], rx: r, ry: r * e, a0: Math.PI, a1: Math.PI * 2, dash: hid === 'dash' });
        out.push({ k: 'l', a: [-r, 0], b: [-r, h] }, { k: 'l', a: [r, 0], b: [r, h] });
        if (lab[0]) { out.push({ k: 'l', a: [0, 0], b: [r, 0], thin: true }, { k: 'lab', a: [0, 0], b: [r, 0], s: lab[0], side: -1, off: r * e }); }
        if (lab[2]) out.push({ k: 'lab', a: [r, 0], b: [r, h], s: lab[2], side: 1 });
      } else if (it.s === 'cone') {
        out.push({ k: 'e', c: [0, h], rx: r, ry: r * e, a0: 0, a1: Math.PI });
        if (hid !== 'hide') out.push({ k: 'e', c: [0, h], rx: r, ry: r * e, a0: Math.PI, a1: Math.PI * 2, dash: hid === 'dash' });
        out.push({ k: 'l', a: [0, 0], b: [-r, h] }, { k: 'l', a: [0, 0], b: [r, h] });
        if (lab[0]) { out.push({ k: 'l', a: [0, h], b: [r, h], thin: true, dash: true }, { k: 'lab', a: [0, h], b: [r, h], s: lab[0], side: 1, below: true, off: r * e }); }
        if (lab[2]) { out.push({ k: 'l', a: [0, 0], b: [0, h], thin: true, dash: true }, { k: 'lab', a: [0, 0], b: [0, h], s: lab[2], side: -1 }); }
        if (lab[1]) out.push({ k: 'lab', a: [0, 0], b: [r, h], s: lab[1], side: 1 });
      } else {
        out.push({ k: 'e', c: [0, 0], rx: r, ry: r, a0: 0, a1: Math.PI * 2 });
        out.push({ k: 'e', c: [0, 0], rx: r, ry: r * e, a0: 0, a1: Math.PI });
        if (hid !== 'hide') out.push({ k: 'e', c: [0, 0], rx: r, ry: r * e, a0: Math.PI, a1: Math.PI * 2, dash: hid === 'dash' });
        if (lab[0]) { out.push({ k: 'l', a: [0, 0], b: [r, 0], thin: true }, { k: 'lab', a: [0, 0], b: [r, 0], s: lab[0], side: -1, off: r * e }); }
      }
      if (lab[0]) out.push({ k: 'dot', c: it.s === 'cone' ? [0, h] : [0, 0] });   // the centre, where the radius starts
      return out;
    }
    var M = polyhedron(it), iso = it.view === 'iso';
    var proj = iso ? function (p) { return [(p[0] - p[2]) * 0.866, (p[0] + p[2]) * 0.5 - p[1]]; } : function (p) { return [p[0] + 0.3536 * p[2], -p[1] - 0.3536 * p[2]]; };
    var toV = iso ? [1, 1, 1] : [0.3536, 0.3536, -1];
    var C = [0, 0, 0]; M.V.forEach(function (p) { C[0] += p[0] / M.V.length; C[1] += p[1] / M.V.length; C[2] += p[2] / M.V.length; });
    var vis = M.F.map(function (f) {
      var nx = 0, ny = 0, nz = 0, fc = [0, 0, 0];
      f.forEach(function (vi, k) { var p = M.V[vi], q = M.V[f[(k + 1) % f.length]]; nx += (p[1] - q[1]) * (p[2] + q[2]); ny += (p[2] - q[2]) * (p[0] + q[0]); nz += (p[0] - q[0]) * (p[1] + q[1]); fc[0] += p[0] / f.length; fc[1] += p[1] / f.length; fc[2] += p[2] / f.length; });
      if (nx * (fc[0] - C[0]) + ny * (fc[1] - C[1]) + nz * (fc[2] - C[2]) < 0) { nx = -nx; ny = -ny; nz = -nz; }
      return nx * toV[0] + ny * toV[1] + nz * toV[2] > 1e-9;
    });
    var edges = {};
    M.F.forEach(function (f, fi) { f.forEach(function (vi, k) { var vj = f[(k + 1) % f.length], key = Math.min(vi, vj) + '-' + Math.max(vi, vj); (edges[key] = edges[key] || { i: Math.min(vi, vj), j: Math.max(vi, vj), f: [] }).f.push(fi); }); });
    var P = M.V.map(proj), list = Object.keys(edges).map(function (k) { var E = edges[k]; E.vis = E.f.some(function (fi) { return vis[fi]; }); return E; });
    list.forEach(function (E) { if (E.vis) out.push({ k: 'l', a: P[E.i], b: P[E.j] }); else if (hid !== 'hide') out.push({ k: 'l', a: P[E.i], b: P[E.j], dash: hid === 'dash' }); });
    // edge labels: a visible edge along each direction, the lowest and furthest right
    var pick = function (axis) {
      var best = null, bs = -Infinity;
      list.forEach(function (E) {
        if (!E.vis) return;
        var p = M.V[E.i], q = M.V[E.j], d = [q[0] - p[0], q[1] - p[1], q[2] - p[2]];
        var others = [0, 1, 2].filter(function (k) { return k !== axis; });
        if (Math.abs(d[axis]) < 1e-9 || others.some(function (k) { return Math.abs(d[k]) > 1e-9; })) return;
        var m = [(P[E.i][0] + P[E.j][0]) / 2, (P[E.i][1] + P[E.j][1]) / 2], sc = axis === 1 ? m[0] : m[1] + 0.3 * m[0];
        if (sc > bs) { bs = sc; best = E; }
      });
      return best;
    };
    var put = function (axis, s) { if (!s) return; var E = pick(axis); if (E) out.push({ k: 'lab', a: P[E.i], b: P[E.j], s: s }); };
    put(0, lab[0]);
    if (it.s !== 'cube') put(2, lab[1]);
    if (it.s === 'cuboid') put(1, lab[2]);
    if ((it.s === 'tprism' || it.s === 'pyramid') && lab[2]) {
      var top = it.s === 'tprism' ? [M.a / 2, M.c, 0] : [M.a / 2, M.c, M.b / 2], foot = [top[0], 0, top[2]];
      out.push({ k: 'l', a: proj(top), b: proj(foot), thin: true, dash: true }, { k: 'lab', a: proj(top), b: proj(foot), s: lab[2], side: -1, at: 0.72 });
    }
    return out;
  }
  function netPieces(it) {
    var out = [], d = it.dims, a = d[0] || 1, b = d[1] || 1, c = d[2] || 1;
    var poly = function (pts) { for (var i = 0; i < pts.length; i++) out.push({ k: 'l', a: pts[i], b: pts[(i + 1) % pts.length] }); };
    var rect = function (x, y, w, h) { poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]]); };
    if (it.s === 'cube') { b = c = a; }
    if (it.s === 'cube' || it.s === 'cuboid') {
      rect(0, b, b, c); rect(b, b, a, c); rect(b + a, b, b, c); rect(2 * b + a, b, a, c); rect(b, 0, a, b); rect(b, b + c, a, b);
    } else if (it.s === 'tprism') {
      var s = Math.hypot(a / 2, c);
      rect(0, c, s, b); rect(s, c, a, b); rect(s + a, c, s, b);
      poly([[s, c], [s + a, c], [s + a / 2, 0]]); poly([[s, c + b], [s + a, c + b], [s + a / 2, c + b + c]]);
    } else if (it.s === 'pyramid') {
      var ha = Math.hypot(c, b / 2), hb = Math.hypot(c, a / 2), x0 = hb, y0 = ha;
      rect(x0, y0, a, b);
      poly([[x0, y0], [x0 + a, y0], [x0 + a / 2, 0]]); poly([[x0, y0 + b], [x0 + a, y0 + b], [x0 + a / 2, y0 + b + ha]]);
      poly([[x0, y0], [x0, y0 + b], [0, y0 + b / 2]]); poly([[x0 + a, y0], [x0 + a, y0 + b], [x0 + a + hb, y0 + b / 2]]);
    } else if (it.s === 'cylinder') {
      var r = a, w = 2 * Math.PI * r;
      rect(0, 2 * r, w, c);
      out.push({ k: 'e', c: [w / 2, r], rx: r, ry: r, a0: 0, a1: Math.PI * 2 }, { k: 'e', c: [w / 2, 3 * r + c], rx: r, ry: r, a0: 0, a1: Math.PI * 2 });
    } else if (it.s === 'cone') {
      var rr = a, l = Math.hypot(rr, c), phi = 2 * Math.PI * rr / l, s0 = Math.PI / 2 - phi / 2, s1 = Math.PI / 2 + phi / 2;
      out.push({ k: 'e', c: [0, 0], rx: l, ry: l, a0: s0, a1: s1 });
      out.push({ k: 'l', a: [0, 0], b: [l * Math.cos(s0), l * Math.sin(s0)] }, { k: 'l', a: [0, 0], b: [l * Math.cos(s1), l * Math.sin(s1)] });
      out.push({ k: 'e', c: [0, l + rr], rx: rr, ry: rr, a0: 0, a1: Math.PI * 2 });
    }
    return out;
  }
  function piecesBox(list) {
    var x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    var add = function (p) { x0 = Math.min(x0, p[0]); y0 = Math.min(y0, p[1]); x1 = Math.max(x1, p[0]); y1 = Math.max(y1, p[1]); };
    list.forEach(function (q) {
      if (q.k === 'l') { add(q.a); add(q.b); }
      else if (q.k === 'e') { for (var i = 0; i <= 24; i++) { var t = q.a0 + (q.a1 - q.a0) * i / 24; add([q.c[0] + q.rx * Math.cos(t), q.c[1] + q.ry * Math.sin(t)]); } }
    });
    if (!isFinite(x0)) return { x0: 0, y0: 0, x1: 1, y1: 1 };
    return { x0: x0, y0: y0, x1: x1, y1: y1 };
  }
  function drawPieces(ctx, list, area, ink, fs, lw) {
    var bx = piecesBox(list), bw = Math.max(1e-6, bx.x1 - bx.x0), bh = Math.max(1e-6, bx.y1 - bx.y0);
    var s = Math.min(area.w / bw, area.h / bh), ox = area.x + (area.w - bw * s) / 2 - bx.x0 * s, oy = area.y + (area.h - bh * s) / 2 - bx.y0 * s;
    var T = function (p) { return [ox + p[0] * s, oy + p[1] * s]; };
    var cen = T([(bx.x0 + bx.x1) / 2, (bx.y0 + bx.y1) / 2]);
    ctx.strokeStyle = ink; ctx.fillStyle = ink; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    list.forEach(function (q) {
      ctx.lineWidth = q.thin ? Math.max(1, lw * 0.6) : lw;
      ctx.setLineDash(q.dash ? [lw * 2.6, lw * 2.2] : []);
      if (q.k === 'l') { var a = T(q.a), b = T(q.b); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
      else if (q.k === 'e') { var c = T(q.c); ctx.beginPath(); ctx.ellipse(c[0], c[1], Math.max(0.1, q.rx * s), Math.max(0.1, q.ry * s), 0, q.a0, q.a1); ctx.stroke(); }
      else if (q.k === 'dot') { var dc = T(q.c); ctx.beginPath(); ctx.arc(dc[0], dc[1], Math.max(1.5, lw * 0.8), 0, Math.PI * 2); ctx.fill(); }
    });
    ctx.setLineDash([]);
    list.forEach(function (q) {
      if (q.k !== 'lab') return;
      var a = T(q.a), b = T(q.b), at = q.at || 0.5, m = [a[0] + (b[0] - a[0]) * at, a[1] + (b[1] - a[1]) * at], u = unit(b[0] - a[0], b[1] - a[1]), nr = [-u[1], u[0]];
      if (q.side) { if (nr[0] * q.side < 0 || (Math.abs(nr[0]) < 1e-6 && nr[1] * q.side < 0)) nr = [-nr[0], -nr[1]]; if (q.below && nr[1] < 0) nr = [-nr[0], -nr[1]]; }
      else if (nr[0] * (m[0] - cen[0]) + nr[1] * (m[1] - cen[1]) < 0) nr = [-nr[0], -nr[1]];
      if (Math.abs(u[1]) < 0.05 && q.side === -1 && !q.below) nr = [0, -1];
      ctx.font = font(fs); var tw = ctx.measureText(q.s).width, dist = fs * 0.5 + Math.abs(nr[0]) * tw / 2 + Math.abs(nr[1]) * fs * 0.55 + (q.off || 0) * s;
      text(ctx, q.s, m[0] + nr[0] * dist, m[1] + nr[1] * dist, fs, ink);
    });
  }
  function drawSolid(ctx, it, opt) {
    var ink = inkFor(it.stroke, opt.page), fs = opt.icon ? 1 : clamp(Math.min(it.w, it.h) / 12, 12, 34), lw = it.lw || 3;
    var pad = opt.icon ? 3 : fs * 2.4, showNet = it.net && it.s !== 'sphere' && !opt.icon;
    var sw = showNet ? it.w * 0.46 : it.w;
    drawPieces(ctx, solidPieces(opt.icon ? Object.assign({}, it, { lab: [] }) : it), { x: pad, y: pad, w: Math.max(1, sw - 2 * pad), h: Math.max(1, it.h - 2 * pad) }, ink, fs, opt.icon ? 1.4 : lw);
    if (showNet) {
      var nx = sw + fs * 0.5;
      ctx.save(); ctx.strokeStyle = ink; ctx.globalAlpha = 0.35; ctx.lineWidth = 1; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(sw, pad); ctx.lineTo(sw, it.h - pad); ctx.stroke(); ctx.restore();
      drawPieces(ctx, netPieces(it), { x: nx + fs, y: pad + fs * 1.4, w: Math.max(1, it.w - nx - fs * 2), h: Math.max(1, it.h - 2 * pad - fs * 1.4) }, ink, fs, Math.max(1.5, lw * 0.75));
      text(ctx, 'Net', nx + fs, pad * 0.6 + fs * 0.4, fs * 0.85, ink, 'left', 'middle', { italic: true });
    }
  }

  /* ---------- registering the kinds ---------- */
  B.kinds.graph = { label: 'graph', draw: drawGraph, tap: tapGraph };
  B.kinds.numline = { label: 'number line', draw: drawNumline, tap: tapNumline };
  B.kinds.poly = { label: 'shape', draw: drawPoly };
  B.kinds.solid = { label: '3D shape', draw: drawSolid };
  var MINE = { graph: 'graphs', numline: 'graphs', poly: 'shapes', solid: 'shapes' };

  /* ======================================================================================================
   * 6. Ink to exact shape (B.inkDone): only when the teacher turns it on
   * ====================================================================================================== */
  var TIDY_KEY = 'dnep-board-tidy';
  var tidyOn = !!LS.get(TIDY_KEY, false), tidyToasts = 0;
  function resample(xy, N) {
    var L = 0, i; for (i = 1; i < xy.length; i++) L += Math.hypot(xy[i][0] - xy[i - 1][0], xy[i][1] - xy[i - 1][1]);
    if (L <= 0) return [xy[0]];
    var step = L / (N - 1), out = [xy[0].slice()], acc = 0, prev = xy[0].slice();
    for (i = 1; i < xy.length; i++) {
      var cur = xy[i], d = Math.hypot(cur[0] - prev[0], cur[1] - prev[1]);
      while (acc + d >= step && d > 0) {
        var t = (step - acc) / d, np = [prev[0] + (cur[0] - prev[0]) * t, prev[1] + (cur[1] - prev[1]) * t];
        out.push(np); prev = np; d = Math.hypot(cur[0] - prev[0], cur[1] - prev[1]); acc = 0;
      }
      acc += d; prev = cur.slice();
    }
    while (out.length < N) out.push(xy[xy.length - 1].slice());
    return out.slice(0, N);
  }
  function rdp(pts, eps, a, b, keep) {
    var md = -1, mi = -1;
    for (var i = a + 1; i < b; i++) { var d = G.distToSeg(pts[i][0], pts[i][1], pts[a][0], pts[a][1], pts[b][0], pts[b][1]); if (d > md) { md = d; mi = i; } }
    if (md > eps) { rdp(pts, eps, a, mi, keep); keep.push(mi); rdp(pts, eps, mi, b, keep); }
  }
  function recognise(st) {
    var P = st.pts, n = P.length / 3; if (n < 5) return null;
    var xy = [], pr = 0;
    for (var i = 0; i < n; i++) { xy.push([P[i * 3], P[i * 3 + 1]]); pr += P[i * 3 + 2]; }
    pr /= n;
    var bb = G.ptsBox(P), diag = Math.hypot(bb.w, bb.h); if (diag < 30) return null;
    var L = 0; for (i = 1; i < n; i++) L += Math.hypot(xy[i][0] - xy[i - 1][0], xy[i][1] - xy[i - 1][1]);
    var A = xy[0], Z = xy[n - 1], d = Math.hypot(Z[0] - A[0], Z[1] - A[1]);
    var lw = Math.round(st.size * (0.35 + 1.3 * pr) * 10) / 10, col = st.color;
    // a straight line
    var dev = 0; for (i = 0; i < n; i++) dev = Math.max(dev, G.distToSeg(xy[i][0], xy[i][1], A[0], A[1], Z[0], Z[1]));
    if (d > 0.9 * L && dev <= Math.max(3, d * 0.04)) {
      var ang = Math.atan2(Z[1] - A[1], Z[0] - A[0]), snap = Math.round(ang / (Math.PI / 4)) * Math.PI / 4;
      if (Math.abs(ang - snap) < 4 * Math.PI / 180 && Math.round(snap / (Math.PI / 2)) * (Math.PI / 2) === snap) { var cx0 = (A[0] + Z[0]) / 2, cy0 = (A[1] + Z[1]) / 2; A = [cx0 - Math.cos(snap) * d / 2, cy0 - Math.sin(snap) * d / 2]; Z = [cx0 + Math.cos(snap) * d / 2, cy0 + Math.sin(snap) * d / 2]; }
      return [{ t: 'line', kind: 'line', pts: [r2(A[0]), r2(A[1]), r2(Z[0]), r2(Z[1])], stroke: col, lw: lw }];
    }
    // otherwise it must close up on itself
    if (d > Math.max(0.2 * diag, 14) || L < diag * 1.8) return null;
    var ring = resample(xy.concat([xy[0]]), 97); ring.pop();
    var N = ring.length, mx = 0, my = 0;
    ring.forEach(function (q) { mx += q[0] / N; my += q[1] / N; });
    var tryEllipse = function () {
      // an ellipse? (principal axes, then how far each point is from the fitted outline)
      var sxx = 0, syy = 0, sxy = 0;
      ring.forEach(function (q) { var dx = q[0] - mx, dy = q[1] - my; sxx += dx * dx; syy += dy * dy; sxy += dx * dy; });
      var th = 0.5 * Math.atan2(2 * sxy, sxx - syy), ct = Math.cos(th), sn = Math.sin(th);
      var U = ring.map(function (q) { var dx = q[0] - mx, dy = q[1] - my; return [dx * ct + dy * sn, -dx * sn + dy * ct]; });
      var u0 = Infinity, u1 = -Infinity, v0 = Infinity, v1 = -Infinity;
      U.forEach(function (q) { u0 = Math.min(u0, q[0]); u1 = Math.max(u1, q[0]); v0 = Math.min(v0, q[1]); v1 = Math.max(v1, q[1]); });
      var ea = (u1 - u0) / 2, eb = (v1 - v0) / 2, uc = (u0 + u1) / 2, vc = (v0 + v1) / 2, err = 0, turn = 0;
      U.forEach(function (q) { err += Math.abs(Math.hypot((q[0] - uc) / (ea || 1), (q[1] - vc) / (eb || 1)) - 1); }); err /= N;
      for (i = 0; i < N; i++) { var p0 = U[i], p1 = U[(i + 1) % N], t0 = Math.atan2(p0[1] - vc, p0[0] - uc), t1 = Math.atan2(p1[1] - vc, p1[0] - uc), dt = t1 - t0; while (dt > Math.PI) dt -= 2 * Math.PI; while (dt < -Math.PI) dt += 2 * Math.PI; turn += dt; }
      var ecx = mx + uc * ct - vc * sn, ecy = my + uc * sn + vc * ct;
      if (err < 0.075 && Math.abs(turn) > 5.4 && eb > 6) {
        var rot = th * 180 / Math.PI, w = ea * 2, h = eb * 2;
        if (Math.abs(w - h) < 0.14 * Math.max(w, h)) { w = h = (w + h) / 2; rot = 0; }
        rot = snapRot(rot);
        return [{ t: 'shape', kind: 'ellipse', x: r2(ecx - w / 2), y: r2(ecy - h / 2), w: r2(w), h: r2(h), rot: rot, stroke: col, fill: 'none', lw: lw, sides: 6 }];
      }
      return null;
    };
    var tryPoly = function () {
      // a polygon: corners by Douglas–Peucker round the ring, then drop corners that hardly turn
      var far = 0, fd = -1;
      ring.forEach(function (q, k) { var dd = Math.hypot(q[0] - ring[0][0], q[1] - ring[0][1]); if (dd > fd) { fd = dd; far = k; } });
      var closed = ring.concat([ring[0]]), keep = [0, far], eps = Math.max(4, diag * 0.045);
      rdp(closed, eps, 0, far, keep); rdp(closed, eps, far, N, keep);
      keep = keep.filter(function (k, idx, arr) { return arr.indexOf(k) === idx && k < N; }).sort(function (x, y) { return x - y; });
      var ringLen = 0; for (var rl = 0; rl < N; rl++) ringLen += Math.hypot(ring[(rl + 1) % N][0] - ring[rl][0], ring[(rl + 1) % N][1] - ring[rl][1]);
      var turnAt = function (c) {
        var pa = ring[keep[(c - 1 + keep.length) % keep.length]], pb = ring[keep[c]], pc = ring[keep[(c + 1) % keep.length]];
        var t = Math.abs(Math.atan2(pc[1] - pb[1], pc[0] - pb[0]) - Math.atan2(pb[1] - pa[1], pb[0] - pa[0]));
        return t > Math.PI ? 2 * Math.PI - t : t;
      };
      var changed = true;
      while (changed && keep.length > 3) {
        changed = false;
        for (var c = 0; c < keep.length; c++) {
          var pa = ring[keep[(c - 1 + keep.length) % keep.length]], pb = ring[keep[c]], pc = ring[keep[(c + 1) % keep.length]];
          var a1 = Math.atan2(pb[1] - pa[1], pb[0] - pa[0]), a2 = Math.atan2(pc[1] - pb[1], pc[0] - pb[0]), tt = Math.abs(a2 - a1);
          if (tt > Math.PI) tt = 2 * Math.PI - tt;
          // a corner that hardly turns, or one of two corners squeezed together where the pen rounded a corner
          var close2 = Math.hypot(pc[0] - pb[0], pc[1] - pb[1]) < ringLen * 0.05;
          if (tt < 28 * Math.PI / 180 || (close2 && turnAt(c) <= turnAt((c + 1) % keep.length))) { keep.splice(c, 1); changed = true; break; }
        }
      }
      var k = keep.length; if (k < 3 || k > 8) return null;
      var per = 0, Vs = keep.map(function (ix) { return ring[ix]; });
      for (c = 0; c < k; c++) per += Math.hypot(Vs[(c + 1) % k][0] - Vs[c][0], Vs[(c + 1) % k][1] - Vs[c][1]);
      for (c = 0; c < k; c++) {
        var s0 = keep[c], s1 = keep[(c + 1) % k], va = ring[s0], vb = ring[s1], sl = Math.hypot(vb[0] - va[0], vb[1] - va[1]);
        if (sl < per * 0.06) return null;
        for (var q = s0; q !== s1; q = (q + 1) % N) if (G.distToSeg(ring[q][0], ring[q][1], va[0], va[1], vb[0], vb[1]) > Math.max(5, sl * 0.09)) return null;
      }
      if (k === 4) {
        var ok = true;
        for (c = 0; c < 4; c++) {
          var A1 = Vs[(c + 3) % 4], B1 = Vs[c], C1 = Vs[(c + 1) % 4], e1 = unit(A1[0] - B1[0], A1[1] - B1[1]), e2 = unit(C1[0] - B1[0], C1[1] - B1[1]);
          if (Math.abs(e1[0] * e2[0] + e1[1] * e2[1]) > Math.sin(14 * Math.PI / 180)) ok = false;
        }
        if (ok) {
          var s01 = Math.hypot(Vs[1][0] - Vs[0][0], Vs[1][1] - Vs[0][1]), s12 = Math.hypot(Vs[2][0] - Vs[1][0], Vs[2][1] - Vs[1][1]);
          var s23 = Math.hypot(Vs[3][0] - Vs[2][0], Vs[3][1] - Vs[2][1]), s30 = Math.hypot(Vs[0][0] - Vs[3][0], Vs[0][1] - Vs[3][1]);
          var rw = (s01 + s23) / 2, rh = (s12 + s30) / 2, ra = Math.atan2(Vs[1][1] - Vs[0][1], Vs[1][0] - Vs[0][0]) * 180 / Math.PI;
          while (ra > 45) { ra -= 90; var tmp = rw; rw = rh; rh = tmp; }
          while (ra <= -45) { ra += 90; var tmp2 = rw; rw = rh; rh = tmp2; }
          if (Math.abs(rw - rh) < 0.1 * Math.max(rw, rh)) rw = rh = (rw + rh) / 2;
          var rcx = (Vs[0][0] + Vs[1][0] + Vs[2][0] + Vs[3][0]) / 4, rcy = (Vs[0][1] + Vs[1][1] + Vs[2][1] + Vs[3][1]) / 4;
          return [{ t: 'shape', kind: 'rect', x: r2(rcx - rw / 2), y: r2(rcy - rh / 2), w: r2(rw), h: r2(rh), rot: snapRot(ra), stroke: col, fill: 'none', lw: lw, sides: 6 }];
        }
      }
      // a triangle or another polygon: the exact corners (geom.js's shapes are all symmetrical in their box, so these are 'poly' items)
      var minx = Infinity, miny = Infinity, maxx = -Infinity, maxy = -Infinity;
      Vs.forEach(function (v) { minx = Math.min(minx, v[0]); miny = Math.min(miny, v[1]); maxx = Math.max(maxx, v[0]); maxy = Math.max(maxy, v[1]); });
      var bw2 = Math.max(1, maxx - minx), bh2 = Math.max(1, maxy - miny);
      var it = { t: 'poly', shape: 'free', x: r2(minx), y: r2(miny), w: r2(bw2), h: r2(bh2), rot: 0, pad: 0, stroke: col, lw: lw, fill: 'none', letters: false,
        pts: Vs.map(function (v) { return [Math.round((v[0] - minx) / bw2 * 1e4) / 1e4, Math.round((v[1] - miny) / bh2 * 1e4) / 1e4]; }) };
      it.sl = it.pts.map(function () { return ''; }); it.al = it.sl.slice(); it.ticks = it.pts.map(function () { return 0; }); it.arrows = it.ticks.slice(); it.right = it.pts.map(function () { return false; });
      return [it];
    };
    // straight sides win over the ellipse (a regular hexagon is nearly round), except that a small circle can look like
    // a polygon with seven or eight short sides: then the ellipse wins
    var el = tryEllipse(), pl = tryPoly();
    if (pl && el && pl[0].t === 'poly' && pl[0].pts.length >= 7) return el;
    return pl || el;
  }
  function r2(v) { return Math.round(v * 100) / 100; }
  function snapRot(r) { r = ((r % 180) + 180) % 180; if (r > 90) r -= 180; if (Math.abs(r) < 5) return 0; if (Math.abs(Math.abs(r) - 90) < 5) return 90; return Math.round(r * 10) / 10; }
  var SHAPE_WORD = { line: 'a straight line', ellipse: 'an exact shape', rect: 'an exact rectangle', poly: 'an exact polygon' };
  B.inkDone = function (stroke, page, kind) {
    if (!tidyOn || kind !== 'pen' || !stroke || !stroke.pts) return null;
    var out = null;
    try { out = recognise(stroke); } catch (e) { console.warn('Board: tidy', e); return null; }
    if (!out) return null;
    out.forEach(function (o) { o.id = 'i' + B.uid(); });
    if (tidyToasts < 3 && B.toast) {
      tidyToasts++;
      var o0 = out[0], w = o0.t === 'line' ? SHAPE_WORD.line : o0.kind === 'ellipse' ? (o0.w === o0.h ? 'an exact circle' : 'an exact ellipse') : o0.kind === 'rect' ? (o0.w === o0.h ? 'an exact square' : 'an exact rectangle') : (o0.pts && o0.pts.length === 3 ? 'an exact triangle' : SHAPE_WORD.poly);
      B.toast('Tidied into ' + w + '. Undo takes it away.');
    }
    return out;
  };

  /* ======================================================================================================
   * 7. Putting new objects on the page
   * ====================================================================================================== */
  function viewInfo() {
    var p = B.page(), pn = B.panes[0];
    if (!pn || !pn.el) return { p: p, cx: p.w / 2, cy: p.h / 2, vw: p.w, vh: p.h };
    var r = pn.el.getBoundingClientRect(), c = pn.toPage(r.left + r.width / 2, r.top + r.height / 2), z = pn.view.z || 1;
    var vw = Math.min(p.w, r.width / z), vh = Math.min(p.h, (r.height - 60) / z);
    // with the panel open, use the part of the view it does not cover
    if (panel && !panel.hidden) {
      var pr = panel.getBoundingClientRect(), left = pr.left - r.left, right = r.right - pr.right;
      if (Math.max(left, right) > 260 && pr.right > r.left && pr.left < r.right) {
        var x0 = left >= right ? r.left : pr.right, x1 = left >= right ? pr.left : r.right;
        c = pn.toPage((x0 + x1) / 2, r.top + r.height / 2); vw = Math.min(vw, (x1 - x0 - 24) / z);
      }
    }
    return { p: p, cx: clamp(c.x, 0, p.w), cy: clamp(c.y, 0, p.h), vw: vw, vh: vh };
  }
  function place(it, label) {
    var v = viewInfo(), p = v.p;
    it.id = 'i' + B.uid(); it.rot = 0;
    it.x = Math.round(clamp(v.cx - it.w / 2, 0, Math.max(0, p.w - it.w))); it.y = Math.round(clamp(v.cy - it.h / 2, 0, Math.max(0, p.h - it.h)));
    B.edit(p, function () { p.items.push(it); }, label);
    B.setTool('select'); B.selPageId = p.id; B.select([it.id]);
    if (B.layoutOverlays) B.layoutOverlays();
    return it;
  }
  var GRAPHS = {
    g10: { label: '−10 to 10', xmin: -10, xmax: 10, ymin: -10, ymax: 10, xstep: 1, ystep: 1, square: true },
    g5: { label: '−5 to 5', xmin: -5, xmax: 5, ymin: -5, ymax: 5, xstep: 1, ystep: 1, square: true },
    q1: { label: 'First quadrant, 0 to 10', xmin: 0, xmax: 10, ymin: 0, ymax: 10, xstep: 1, ystep: 1, square: true },
    wide: { label: 'x −6 to 6, y −20 to 20', xmin: -6, xmax: 6, ymin: -20, ymax: 20, xstep: 1, ystep: 2, square: false },
    trig: { label: 'Trig graphs, 0° to 360°', xmin: 0, xmax: 360, ymin: -1.5, ymax: 1.5, xstep: 30, ystep: 0.5, square: false, deg: true, fns: [{ src: 'y = sin(x)', color: '#0072B2' }] }
  };
  function newGraph(key) {
    var g = GRAPHS[key], v = viewInfo();
    var it = { t: 'graph', xmin: g.xmin, xmax: g.xmax, ymin: g.ymin, ymax: g.ymax, xstep: g.xstep, ystep: g.ystep, square: !!g.square, deg: !!g.deg, grid: true, eqs: true,
      fns: (g.fns || []).map(function (f) { return { src: f.src, color: f.color }; }), pts: [], join: false, coords: false, ptColor: '#000000' };
    var hgt = Math.round(clamp(v.vh * 0.82, 220, 900));
    it.h = hgt; it.w = g.square ? Math.round(hgt * ((g.xmax - g.xmin) / (g.ymax - g.ymin)) + 40) : Math.round(Math.min(v.vw * 0.8, hgt * 1.6));
    if (it.w > v.vw * 0.92) { var f = v.vw * 0.92 / it.w; it.w = Math.round(it.w * f); it.h = Math.round(it.h * f); }
    place(it, 'Add a coordinate grid');
  }
  var LINES = {
    n10: { label: '0 to 10', start: 0, end: 10, step: 1 },
    n20: { label: '−10 to 10', start: -10, end: 10, step: 1 },
    tenths: { label: '0 to 1 in tenths', start: 0, end: 1, step: 0.1, str: { step: '0.1' } },
    quarters: { label: '0 to 2 in quarters', start: 0, end: 2, step: 0.25, fmt: 'frac', str: { step: '1/4' } },
    dbl: { label: 'Double number line', start: 0, end: 100, step: 10, dbl: true, start2: 0, end2: 40, pre2: '£', suf1: '%' }
  };
  function newNumline(key) {
    var g = LINES[key], v = viewInfo();
    var it = { t: 'numline', start: g.start, end: g.end, step: g.step, str: g.str ? JSON.parse(JSON.stringify(g.str)) : {}, labels: 'all', fmt: g.fmt || 'dec', boxes: [], arrows: false,
      dbl: !!g.dbl, start2: g.start2 || 0, end2: g.end2 || 10, pre1: g.pre1 || '', suf1: g.suf1 || '', pre2: g.pre2 || '', suf2: g.suf2 || '', color: B.isDark(v.p) ? '#FFFFFF' : '#000000' };
    it.w = Math.round(clamp(v.vw * 0.86, 300, 1600)); it.h = Math.round(clamp(it.w * (g.dbl ? 0.2 : 0.12), 70, 300));
    place(it, 'Add a number line');
  }
  function newShape(kind, n) {
    var it = newPoly(kind, n), v = viewInfo(), S = SHAPES[kind];
    var asp = kind === 'reg' ? regAspect(it.n) : S.aspect;
    var side = clamp(Math.min(v.vw, v.vh) * 0.5, 160, 520), fs = clamp(side / 11, 12, 40), pad = fs * 2.3, inner = side - 2 * pad;
    var iw = asp > 1 ? inner / asp : inner, ih = iw * asp;
    it.w = Math.round(iw + 2 * pad); it.h = Math.round(ih + 2 * pad);
    if (B.isDark(v.p)) it.stroke = '#FFFFFF';
    place(it, 'Add a shape');
  }
  function newSolid(s) {
    var v = viewInfo(), S = SOLIDS[s];
    var it = { t: 'solid', s: s, view: 'oblique', hid: 'dash', dims: S.dims.slice(), lab: ['', '', ''], net: false, stroke: B.isDark(v.p) ? '#FFFFFF' : '#000000', lw: 3 };
    var side = clamp(Math.min(v.vw, v.vh) * 0.55, 180, 560);
    it.w = Math.round(side); it.h = Math.round(side);
    place(it, 'Add a 3D shape');
  }

  /* ======================================================================================================
   * 8. The Maths panel
   * ====================================================================================================== */
  var panel = null, anchor = null, tab = LS.get('dnep-board-maths-tab', 'graphs'), shownKey = null, lastKey = null;
  function ensureCss() {
    if (document.querySelector('link[href$="/board/maths.css"]')) return;
    var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = '/board/maths.css'; document.head.appendChild(l);
  }
  function selItem() {
    if (!B.sel || B.sel.length !== 1) return null;
    var p = B.selPage && B.selPage(); if (!p) return null;
    for (var i = 0; i < p.items.length; i++) if (p.items[i].id === B.sel[0]) return MINE[p.items[i].t] ? p.items[i] : null;
    return null;
  }
  function findIn(p, id) { for (var i = 0; i < p.items.length; i++) if (p.items[i].id === id) return p.items[i]; return null; }
  function change(fn, label) {
    var it = selItem(), p = B.selPage(); if (!it || !p) return;
    B.edit(p, function () { var cur = findIn(p, it.id); if (cur) fn(cur); }, label || 'Change ' + B.kinds[it.t].label);
  }
  function icon(name) { return B.icon ? B.icon(name) : ''; }
  var tog = function (act, on, label) { return '<button type="button" class="opt" data-act="' + act + '" aria-pressed="' + (!!on) + '">' + esc(label) + '</button>'; };
  var seg = function (field, cur, opts) { return opts.map(function (o) { return '<button type="button" class="opt" data-setf="' + field + '" data-v="' + esc(o[0]) + '" aria-pressed="' + (String(o[0]) === String(cur)) + '">' + esc(o[1]) + '</button>'; }).join(''); };
  var inp = function (field, val, label, cls, extra) { return '<input class="mp-in ' + (cls || '') + '" data-f="' + field + '" value="' + esc(val) + '" aria-label="' + esc(label) + '" autocomplete="off" spellcheck="false"' + (extra || '') + '>'; };
  var swatches = function (field, cur) {
    return '<div class="row mp-sw">' + OI.map(function (c) { return '<button type="button" class="sw" style="background:' + c + '" data-setf="' + field + '" data-v="' + c + '" aria-label="' + OI_NAMES[c] + '" aria-pressed="' + (String(cur).toLowerCase() === c.toLowerCase()) + '"></button>'; }).join('') + '</div>';
  };

  function graphEdit(it) {
    var h = '<div class="mp-edit"><h3>Edit this graph</h3>';
    h += '<div class="mp-ranges"><span>x from</span>' + inp('xmin', fmt(it.xmin), 'x from') + '<span>to</span>' + inp('xmax', fmt(it.xmax), 'x to') +
      '<span>y from</span>' + inp('ymin', fmt(it.ymin), 'y from') + '<span>to</span>' + inp('ymax', fmt(it.ymax), 'y to') +
      '<span>Grid every</span>' + inp('xstep', fmt(it.xstep), 'Grid every, along x') + '<span>up</span>' + inp('ystep', fmt(it.ystep), 'Grid every, up y') + '</div>';
    h += '<p class="mp-err" data-err="range" role="status"></p>';
    h += '<div class="row">' + tog('square', it.square, 'Same scale on both axes') + tog('deg', it.deg, 'Angles in degrees') + tog('grid', it.grid !== false, 'Grid lines') + tog('eqs', it.eqs !== false, 'Equations on the lines') + '</div>';
    h += '<h3>Lines</h3>';
    (it.fns || []).forEach(function (f, i) {
      var col = f.color || OI[i % OI.length];
      h += '<div class="mp-fn"><button type="button" class="mp-col" data-act="fncol" data-i="' + i + '" style="background:' + col + '" aria-label="Colour: ' + (OI_NAMES[col] || 'your own') + '. Tap for the next colour"></button>' +
        inp('fns.' + i + '.src', f.src, 'Equation of line ' + (i + 1), 'mp-eq') +
        '<button type="button" class="mp-del" data-act="delfn" data-i="' + i + '" aria-label="Remove this line">' + icon('trash') + '</button></div>' +
        '<p class="mp-err" data-err="fn' + i + '" role="status">' + esc(errorOf(f.src)) + '</p>';
    });
    h += '<div class="mp-fn"><span class="mp-col mp-new" aria-hidden="true">+</span>' + inp('newfn', '', 'A new line, such as y = 2x + 3', 'mp-eq', ' placeholder="Type a line, such as y = 2x + 3" enterkeyhint="done"') + '</div>';
    h += '<p class="mp-err" data-err="newfn" role="status"></p>';
    h += '<div class="row mp-chips">' + ['y = 2x + 3', 'y = x^2 - 4', 'y = 1/x', 'y = sin(x)', 'x = 3', 'y = 3'].map(function (s) { return '<button type="button" class="opt" data-act="addfn" data-v="' + esc(s) + '">' + esc(displayEq(s)) + '</button>'; }).join('') + '</div>';
    h += '<p class="tray-note">You can type × as *, ÷ as /, and powers with ^ (x^2). Also sqrt( ), sin, cos, tan, abs and pi.</p>';
    h += '<h3>Points</h3>';
    h += '<div class="mp-fn">' + inp('newpts', '', 'Points to plot, such as (2, 3) (−1, 4)', 'mp-eq', ' placeholder="(2, 3)  (−1, 4)" enterkeyhint="done"') + '<button type="button" class="opt" data-act="addpts">Plot</button></div>';
    h += '<p class="mp-err" data-err="pts" role="status"></p>';
    h += '<div class="row">' + tog('join', it.join, 'Join the points') + tog('coords', it.coords, 'Show coordinates') + '<button type="button" class="opt" data-act="pointer">Plot by tapping</button>' + (it.pts && it.pts.length ? '<button type="button" class="opt" data-act="clearpts">Clear ' + it.pts.length + (it.pts.length === 1 ? ' point' : ' points') + '</button>' : '') + '</div>';
    h += '<p class="tray-note">With the Pointer, tap the grid to put a point on the nearest crossing; tap a point again to take it away.</p>';
    return h + '</div>';
  }
  function errorOf(src) { if (!String(src || '').trim()) return ''; var e = equation(src); return e && e.error ? e.error : ''; }
  function nlEdit(it) {
    var s = it.str || {};
    var h = '<div class="mp-edit"><h3>Edit this number line</h3>';
    h += '<div class="mp-ranges"><span>Start</span>' + inp('start', s.start != null ? s.start : fmt(it.start), 'Start') + '<span>End</span>' + inp('end', s.end != null ? s.end : fmt(it.end), 'End') +
      '<span>Step</span>' + inp('step', s.step != null ? s.step : fmt(it.step), 'Step') + '<span></span><span></span></div>';
    h += '<p class="mp-err" data-err="nl" role="status"></p>';
    h += '<h3>Numbers</h3><div class="row">' + seg('labels', it.labels, [['all', 'All'], ['alt', 'Every other'], ['ends', 'Only the ends'], ['none', 'None']]) + '</div>';
    h += '<div class="row" style="margin-top:6px">' + seg('fmt', it.fmt, [['dec', 'Decimals'], ['frac', 'Fractions'], ['mixed', 'Mixed numbers']]) + '</div>';
    h += '<h3>Boxes to fill in</h3><div class="row"><button type="button" class="opt" data-act="boxes" data-v="none">No boxes</button><button type="button" class="opt" data-act="boxes" data-v="alt">Every other</button><button type="button" class="opt" data-act="boxes" data-v="inner">All but the ends</button></div>';
    h += '<p class="tray-note">With the Pointer, tap a number on the line to swap it for a box, and tap again to bring it back.</p>';
    h += '<h3>Units</h3><div class="mp-ranges"><span>Before</span>' + inp('pre1', it.pre1, 'Before each number, such as £', 'mp-short') + '<span>After</span>' + inp('suf1', it.suf1, 'After each number, such as cm', 'mp-short') + '<span></span><span></span></div>';
    h += '<div class="row" style="margin-top:6px">' + tog('arrows', it.arrows, 'Arrows at the ends') + tog('dbl', it.dbl, 'Double number line') + '</div>';
    if (it.dbl) {
      h += '<h3>Second scale (underneath)</h3><div class="mp-ranges"><span>Start</span>' + inp('start2', s.start2 != null ? s.start2 : fmt(it.start2), 'Second scale start') + '<span>End</span>' + inp('end2', s.end2 != null ? s.end2 : fmt(it.end2), 'Second scale end') +
        '<span>Before</span>' + inp('pre2', it.pre2, 'Second scale: before each number', 'mp-short') + '<span>After</span>' + inp('suf2', it.suf2, 'Second scale: after each number', 'mp-short') + '</div>';
      h += '<p class="tray-note">The second scale uses the same marks: its numbers go up evenly from start to end.</p>';
    }
    h += '<h3>Colour</h3>' + swatches('color', it.color);
    return h + '</div>';
  }
  function polyEdit(it) {
    var name = it.shape === 'reg' ? POLY_NAMES[it.n] || 'Polygon' : it.shape === 'free' ? 'Shape' : SHAPES[it.shape].name;
    var h = '<div class="mp-edit"><h3>Edit this shape: ' + esc(name.toLowerCase()) + '</h3>';
    if (it.shape === 'circle') {
      h += '<div class="row">' + seg('circ', it.circ, [['radius', 'Radius line'], ['diameter', 'Diameter line'], ['none', 'No line']]) + '</div>';
      h += '<div class="mp-lab"><span>Label</span>' + inp('clabel', it.clabel, 'Label for the line or the circle', '', ' placeholder="such as 4 cm or r"') + '</div>';
    } else {
      var n = it.pts.length, L = function (i) { return String.fromCharCode(65 + i); };
      h += '<p class="tray-note" style="margin-top:0">Type a label for any side or angle, such as 5 cm, x or 40°. The buttons add equal-side marks (|) and parallel arrows (›).</p>';
      h += '<div class="mp-sides">';
      for (var i = 0; i < n; i++) {
        h += '<span class="mp-name">' + L(i) + L((i + 1) % n) + '</span>' + inp('sl.' + i, (it.sl || [])[i] || '', 'Side ' + L(i) + L((i + 1) % n)) +
          '<button type="button" class="opt mp-mark" data-act="tick" data-i="' + i + '" aria-label="Equal-side marks on ' + L(i) + L((i + 1) % n) + ': ' + ((it.ticks || [])[i] || 0) + '">' + markLabel('|', (it.ticks || [])[i]) + '</button>' +
          '<button type="button" class="opt mp-mark" data-act="arrow" data-i="' + i + '" aria-label="Parallel arrows on ' + L(i) + L((i + 1) % n) + ': ' + ((it.arrows || [])[i] || 0) + '">' + markLabel('›', (it.arrows || [])[i]) + '</button>';
      }
      h += '</div><div class="mp-sides">';
      for (var v = 0; v < n; v++) {
        h += '<span class="mp-name">∠' + L(v) + '</span>' + inp('al.' + v, (it.al || [])[v] || '', 'Angle at ' + L(v)) +
          '<button type="button" class="opt mp-mark wide2" data-act="right" data-i="' + v + '" aria-pressed="' + !!(it.right || [])[v] + '" aria-label="Right-angle mark at ' + L(v) + '">∟ Right angle</button>';
      }
      h += '</div><div class="row" style="margin-top:6px">' + seg('symb', '', [['°', 'Type °'], ['²', 'Type ²']]).replace(/data-setf="symb"/g, 'data-act="sym"') + '</div>';
    }
    h += '<div class="row" style="margin-top:8px">' + tog('letters', it.letters, it.shape === 'circle' ? 'Letter O at the centre' : 'Letters at the corners') + tog('fill', it.fill === 'light', 'Shade inside') + '</div>';
    if (it.shape === 'reg') h += '<h3>Sides</h3><div class="row"><button type="button" class="opt" data-act="sides" data-v="-1" aria-label="One side fewer">−</button><span class="mp-count">' + it.n + ' sides</span><button type="button" class="opt" data-act="sides" data-v="1" aria-label="One side more">+</button></div>';
    h += '<h3>Colour</h3>' + swatches('stroke', it.stroke);
    h += '<p class="tray-note">Drag a corner of the selection to stretch the shape.</p>';
    return h + '</div>';
  }
  function markLabel(ch, k) { k = k || 0; return k ? new Array(k + 1).join(ch) : '<span class="mp-dim">' + (ch === '|' ? 'no |' : 'no ›') + '</span>'; }
  function solidEdit(it) {
    var S = SOLIDS[it.s], h = '<div class="mp-edit"><h3>Edit this 3D shape: ' + esc(S.name.toLowerCase()) + '</h3>';
    var flat = it.s === 'cylinder' || it.s === 'cone' || it.s === 'sphere';
    if (!flat) h += '<div class="row">' + seg('view', it.view, [['oblique', 'Oblique'], ['iso', 'Isometric']]) + '</div>';
    h += '<div class="row" style="margin-top:6px">' + seg('hid', it.hid, [['dash', 'Hidden edges dashed'], ['hide', 'Hidden edges left out']]) + '</div>';
    h += '<h3>Labels</h3><div class="mp-labs">';
    S.labs.forEach(function (n, i) { if (!n) return; h += '<span class="mp-name2">' + esc(n) + '</span>' + inp('lab.' + i, (it.lab || [])[i] || '', n, '', ' placeholder="such as 5 cm"'); });
    h += '</div>';
    if (it.s !== 'cube' && it.s !== 'sphere') {
      h += '<h3>Proportions</h3><div class="mp-labs">';
      S.labs.forEach(function (n, i) { if (!n || (it.s === 'cone' && i === 1)) return; h += '<span class="mp-name2">' + esc(n) + '</span>' + inp('dims.' + i, fmt(it.dims[i]), n + ' (how long it is drawn)', 'mp-short'); });
      h += '</div><p class="tray-note">These only change how the shape is drawn. The labels say what the class sees.</p>';
    }
    h += '<div class="row" style="margin-top:8px">' + (it.s !== 'sphere' ? tog('net', it.net, 'Show the net beside it') : '<span class="tray-note">A sphere has no net.</span>') + '</div>';
    h += '<h3>Colour</h3>' + swatches('stroke', it.stroke);
    return h + '</div>';
  }

  function render() {
    if (!panel) return;
    var it = selItem(), body = panel.querySelector('.mp-body'), h = '';
    if (it) tab = MINE[it.t];
    var newKey = (it ? it.id : '') + '|' + tab, keepScroll = newKey === lastKey; lastKey = newKey;
    shownKey = it ? it.id : '';
    panel.querySelectorAll('[data-tab]').forEach(function (b) { b.setAttribute('aria-selected', String(b.dataset.tab === tab)); b.tabIndex = b.dataset.tab === tab ? 0 : -1; });
    if (tab === 'graphs') {
      if (it && it.t === 'graph') h += graphEdit(it);
      if (it && it.t === 'numline') h += nlEdit(it);
      h += '<h3>' + (it ? 'Another coordinate grid' : 'Coordinate grid') + '</h3><div class="mp-grid2">' + Object.keys(GRAPHS).map(function (k) { return '<button type="button" class="opt wide" data-new="graph" data-v="' + k + '"><canvas data-gicon="' + k + '" aria-hidden="true"></canvas>' + esc(GRAPHS[k].label) + '</button>'; }).join('') + '</div>';
      h += '<h3>' + (it ? 'Another number line' : 'Number line') + '</h3><div class="mp-grid2">' + Object.keys(LINES).map(function (k) { return '<button type="button" class="opt wide" data-new="numline" data-v="' + k + '">' + esc(LINES[k].label) + '</button>'; }).join('') + '</div>';
      h += '<p class="tray-note">Each one lands in the middle of the page, selected, so you can move it straight away. Jumps on a number line: draw them with the pen.</p>';
    } else if (tab === 'shapes') {
      if (it && it.t === 'poly') h += polyEdit(it);
      if (it && it.t === 'solid') h += solidEdit(it);
      h += '<h3>Flat shapes</h3><div class="mp-shapes">';
      ['tri', 'rtri', 'isos', 'equi', 'square', 'rect', 'para', 'trap', 'kite', 'rhombus', 'circle'].forEach(function (k) { h += '<button type="button" class="opt" data-new="poly" data-v="' + k + '"><canvas data-picon="' + k + '" aria-hidden="true"></canvas>' + esc(SHAPES[k].name.replace(' triangle', '')) + '</button>'; });
      [5, 6, 7, 8, 9, 10].forEach(function (n) { h += '<button type="button" class="opt" data-new="poly" data-v="reg" data-n="' + n + '"><canvas data-picon="reg" data-n="' + n + '" aria-hidden="true"></canvas>' + POLY_NAMES[n] + '</button>'; });
      h += '</div><p class="tray-note">Right-angled, isosceles and equilateral are triangles. The polygons are regular.</p>';
      h += '<h3>3D shapes</h3><div class="mp-shapes">';
      Object.keys(SOLIDS).forEach(function (k) { h += '<button type="button" class="opt" data-new="solid" data-v="' + k + '"><canvas data-sicon="' + k + '" aria-hidden="true"></canvas>' + esc(SOLIDS[k].name.replace('Square-based ', '').replace('Triangular ', 'Tri. ')) + '</button>'; });
      h += '</div>';
      h += '<h3>Drawing with the pen</h3><div class="row">' + tog('tidy', tidyOn, 'Tidy my drawings into exact shapes') + '</div>';
      h += '<p class="tray-note">When this is on, a straight line, circle, triangle, rectangle or other polygon drawn with the pen becomes an exact shape in the same colour. Anything unclear stays as you drew it. Undo takes the shape away.</p>';
    } else if (tab === 'charts') {
      h += '<div class="mp-charts"></div>';
    } else {
      h += '<div class="mp-manip"></div>';
    }
    body.innerHTML = h;
    if (tab === 'charts') {   // stage 3: stats.js fills this tab
      var ch = body.querySelector('.mp-charts');
      if (window.DNEPBoardStats && typeof window.DNEPBoardStats.render === 'function') { try { window.DNEPBoardStats.render(ch); } catch (e) { console.warn('Board: charts', e); ch.innerHTML = '<p class="tray-note">The charts could not be shown.</p>'; } }
      else ch.innerHTML = '<p class="tray-note">Not loaded.</p>';
    }
    if (tab === 'manip') {
      var host = body.querySelector('.mp-manip');
      if (window.DNEPBoardManip && typeof window.DNEPBoardManip.render === 'function') { try { window.DNEPBoardManip.render(host); } catch (e) { console.warn('Board: manipulatives', e); host.innerHTML = '<p class="tray-note">The manipulatives could not be shown.</p>'; } }
      else host.innerHTML = '<p class="tray-note">Not loaded.</p>';
    }
    drawIcons(body);
    if (!keepScroll) body.scrollTop = 0;   // something else selected: start at its settings
  }
  function drawIcons(root) {
    var dpr = window.devicePixelRatio || 1;
    root.querySelectorAll('canvas[data-picon], canvas[data-sicon], canvas[data-gicon]').forEach(function (c) {
      var W = c.dataset.gicon ? 40 : 46, H = c.dataset.gicon ? 30 : 36;
      c.width = W * dpr; c.height = H * dpr; var ctx = c.getContext('2d'); ctx.scale(dpr, dpr);
      if (c.dataset.picon) {
        var k = c.dataset.picon, it = newPoly(k, Number(c.dataset.n) || 6), asp = k === 'reg' ? regAspect(it.n) : SHAPES[k].aspect, ih = H - 6, iw = Math.min(W - 6, ih / asp);
        ih = iw * asp; it.w = iw; it.h = ih; it.pad = 0; it.lw = 1.6; it.stroke = '#EEF3E8';
        ctx.translate((W - iw) / 2, (H - ih) / 2); drawPoly(ctx, it, { icon: true });
      } else if (c.dataset.sicon) {
        var s = c.dataset.sicon; drawSolid(ctx, { s: s, view: 'oblique', hid: 'dash', dims: SOLIDS[s].dims.slice(), lab: [], w: W, h: H, stroke: '#EEF3E8', lw: 1.4 }, { icon: true });
      } else {
        var g = GRAPHS[c.dataset.gicon], it2 = { xmin: g.xmin, xmax: g.xmax, ymin: g.ymin, ymax: g.ymax }, x = function (v) { return 2 + (v - it2.xmin) / (it2.xmax - it2.xmin) * (W - 4); }, y = function (v) { return 2 + (it2.ymax - v) / (it2.ymax - it2.ymin) * (H - 4); };
        ctx.strokeStyle = '#5E7668'; ctx.lineWidth = 1; ctx.strokeRect(2, 2, W - 4, H - 4);
        ctx.strokeStyle = '#EEF3E8'; ctx.lineWidth = 1.4; ctx.beginPath();
        var ax = clamp(0, g.ymin, g.ymax), ay = clamp(0, g.xmin, g.xmax);
        ctx.moveTo(2, y(ax)); ctx.lineTo(W - 2, y(ax)); ctx.moveTo(x(ay), 2); ctx.lineTo(x(ay), H - 2); ctx.stroke();
        if (g.fns) { ctx.strokeStyle = '#56B4E9'; ctx.beginPath(); for (var i = 0; i <= 40; i++) { var xv = g.xmin + (g.xmax - g.xmin) * i / 40, yv = Math.sin(xv * Math.PI / 180); if (i) ctx.lineTo(x(xv), y(yv)); else ctx.moveTo(x(xv), y(yv)); } ctx.stroke(); }
      }
    });
  }

  function placePanel() {
    if (!panel || panel.hidden) return;
    var W = window.innerWidth, H = window.innerHeight, tw = panel.offsetWidth, th = panel.offsetHeight, x, y;
    var app = document.getElementById('app'), dock = app ? app.className.replace(/.*dock-(\w+).*/, '$1') : 'bottom';
    var r = anchor && anchor.getBoundingClientRect ? anchor.getBoundingClientRect() : { left: 8, right: 8, top: H - 60, bottom: H };
    if (dock === 'left') { x = r.right + 6; y = r.top - th / 2; }
    else if (dock === 'right') { x = r.left - tw - 6; y = r.top - th / 2; }
    else { x = r.left + r.width / 2 - tw / 2; y = r.top - th - 6; }
    x = Math.max(8, Math.min(W - tw - 8, x)); y = Math.max(8, Math.min(H - th - 8, y));
    panel.style.left = Math.round(x) + 'px'; panel.style.top = Math.round(y) + 'px';
  }
  function build() {
    ensureCss();
    panel = document.createElement('div');
    panel.id = 'mpanel'; panel.hidden = true; panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'Maths');
    panel.innerHTML = '<div class="mp-head" role="tablist" aria-label="Maths">' +
      '<button type="button" class="mp-tab" role="tab" data-tab="graphs">Graphs and lines</button>' +
      '<button type="button" class="mp-tab" role="tab" data-tab="shapes">Shapes</button>' +
      '<button type="button" class="mp-tab" role="tab" data-tab="manip">Manipulatives</button>' +
      '<button type="button" class="mp-tab" role="tab" data-tab="charts">Charts</button>' +
      '<button type="button" class="mp-x" data-act="close" aria-label="Close the maths panel">×</button></div><div class="mp-body"></div>';
    document.body.appendChild(panel);
    panel.addEventListener('click', onClick);
    panel.addEventListener('focusin', onFocus);
    panel.addEventListener('input', onInput);
    panel.addEventListener('change', onChange);
    panel.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && e.target.matches('input[data-f="newfn"], input[data-f="newpts"]')) { e.preventDefault(); if (e.target.dataset.f === 'newfn') addFn(e.target.value); else addPts(e.target.value); }
      else if (e.key === 'Enter' && e.target.matches('input[data-f]')) { e.target.blur(); }
      var tabs = Array.prototype.slice.call(panel.querySelectorAll('[data-tab]')), at = tabs.indexOf(e.target);
      if (at >= 0 && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) { var nb = tabs[(at + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length]; setTab(nb.dataset.tab); nb.focus(); }
    });
    // the board's other panels: close this one when the toolbar opens something else, and on taps that draw
    document.addEventListener('pointerdown', function (e) {
      if (!panel || panel.hidden || panel.contains(e.target)) return;
      var b = e.target.closest && e.target.closest('#toolbar [data-b], #topbar button');
      if (b) { var id = b.dataset.b || ''; if (id !== 'maths' && ['undo', 'redo', 'tool-select', 'tool-pointer', 'tool-hand'].indexOf(id) < 0) close(); return; }
      if (e.target.closest && e.target.closest('#selbar, #tray, #toast, #dialog')) return;
      if (e.target.closest && e.target.closest('.pane') && ['select', 'pointer', 'hand'].indexOf(B.tool) < 0) close();
    }, true);
    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && panel && !panel.hidden) { close(); e.stopImmediatePropagation(); e.preventDefault(); if (anchor && anchor.focus) anchor.focus(); }
    }, true);
    window.addEventListener('resize', placePanel);
    B.on('change', function () {
      if (!panel || panel.hidden) return;
      var it = selItem(), key = it ? it.id : '';
      if (key !== shownKey && !((tab === 'manip' || tab === 'charts') && !it)) { render(); placePanel(); }
      else if (key === '' && shownKey === '') { /* nothing to do */ }
    });
  }
  function setTab(t) { tab = t; LS.set('dnep-board-maths-tab', t); var it = selItem(); if (it && MINE[it.t] !== t) B.select([]); render(); placePanel(); }
  function open(btn) {
    if (!panel) build();
    anchor = btn || anchor || document.querySelector('#toolbar [data-b="maths"]');
    if (B.closeTrays) B.closeTrays();
    if (window.DNEPBoardInstruments && typeof window.DNEPBoardInstruments.close === 'function') { try { window.DNEPBoardInstruments.close(); } catch (e) { /* their panel */ } }
    panel.hidden = false; render(); placePanel();
    if (anchor && anchor.setAttribute) anchor.setAttribute('aria-pressed', 'true');
  }
  function close() {
    if (!panel || panel.hidden) return;
    if (document.activeElement && panel.contains(document.activeElement)) document.activeElement.blur();
    panel.hidden = true;
    if (anchor && anchor.setAttribute) anchor.setAttribute('aria-pressed', 'false');
  }

  /* ---------- panel actions ---------- */
  function onClick(e) {
    var t = e.target.closest('button'); if (!t) return;
    if (t.dataset.tab) { setTab(t.dataset.tab); return; }
    if (t.dataset.new) {
      var v = t.dataset.v;
      if (t.dataset.new === 'graph') newGraph(v); else if (t.dataset.new === 'numline') newNumline(v);
      else if (t.dataset.new === 'poly') newShape(v, Number(t.dataset.n) || 6); else newSolid(v);
      render(); placePanel(); return;
    }
    if (t.dataset.setf) {
      var f = t.dataset.setf, val = t.dataset.v;
      change(function (it) { it[f] = val; });
      render(); return;
    }
    var a = t.dataset.act, i = Number(t.dataset.i); if (!a) return;
    if (a === 'close') { close(); return; }
    if (a === 'tidy') { tidyOn = !tidyOn; LS.set(TIDY_KEY, tidyOn); t.setAttribute('aria-pressed', String(tidyOn)); B.toast(tidyOn ? 'Pen drawings will be tidied into exact shapes.' : 'Pen drawings stay as you draw them.'); return; }
    if (a === 'pointer') { B.setTool('pointer'); B.toast('Tap the grid to plot a point. Tap it again to take it away.'); close(); return; }
    if (a === 'addfn') { addFn(t.dataset.v); return; }
    if (a === 'addpts') { var pi = panel.querySelector('input[data-f="newpts"]'); addPts(pi ? pi.value : ''); return; }
    if (a === 'sym') { var fe = lastInput && panel.contains(lastInput) ? lastInput : null; if (fe) { insertAt(fe, t.dataset.v); } return; }
    var it = selItem(); if (!it) return;
    var simple = { square: 'square', deg: 'deg', join: 'join', coords: 'coords', arrows: 'arrows', letters: 'letters', net: 'net' };
    if (simple[a]) {
      change(function (x) {
        x[a] = !x[a];
        if (a === 'net') { var cx = x.x + x.w / 2; x.w = Math.round(x[a] ? x.w * 2.15 : x.w / 2.15); x.x = Math.round(cx - x.w / 2); }
      }); render(); return;
    }
    if (a === 'grid' || a === 'eqs') { change(function (x) { x[a] = x[a] === false; }); render(); return; }
    if (a === 'fill') { change(function (x) { x.fill = x.fill === 'light' ? 'none' : 'light'; }); render(); return; }
    if (a === 'dbl') { change(function (x) { x.dbl = !x.dbl; x.h = Math.round(x.dbl ? x.h * 1.7 : x.h / 1.7); }); render(); return; }
    if (a === 'fncol') { change(function (x) { var cur = x.fns[i].color || OI[i % OI.length]; x.fns[i].color = OI[(OI.indexOf(cur) + 1) % OI.length]; }); render(); return; }
    if (a === 'delfn') { change(function (x) { x.fns.splice(i, 1); }, 'Remove a line'); render(); return; }
    if (a === 'clearpts') { change(function (x) { x.pts = []; }, 'Clear the points'); render(); return; }
    if (a === 'tick' || a === 'arrow') { var key = a === 'tick' ? 'ticks' : 'arrows'; change(function (x) { x[key] = x[key] || []; x[key][i] = ((x[key][i] || 0) + 1) % 4; }); render(); return; }
    if (a === 'right') { change(function (x) { x.right = x.right || []; x.right[i] = !x.right[i]; }); render(); return; }
    if (a === 'sides') {
      change(function (x) { x.n = clamp(x.n + Number(t.dataset.v), 3, 12); x.pts = regPts(x.n); x.sl = x.pts.map(function (q, k) { return (x.sl || [])[k] || ''; }); x.al = x.pts.map(function (q, k) { return (x.al || [])[k] || ''; }); x.ticks = x.pts.map(function () { return 1; }); x.arrows = x.pts.map(function () { return 0; }); x.right = x.pts.map(function () { return false; }); });
      render(); return;
    }
    if (a === 'boxes') {
      change(function (x) {
        var ticks = nlTicks(x) || [], out = [], lines = x.dbl ? ['a', 'b'] : ['a'];
        lines.forEach(function (ln) { ticks.forEach(function (q, k) { if (t.dataset.v === 'alt' && k % 2 === 1) out.push(ln + k); if (t.dataset.v === 'inner' && k > 0 && k < ticks.length - 1) out.push(ln + k); }); });
        if (x.dbl && t.dataset.v !== 'none') out = out.filter(function (s) { return s.charAt(0) === 'b'; });   // a double line: boxes on the second scale
        x.boxes = out;
      }, 'Boxes on the number line'); render(); return;
    }
  }
  var lastInput = null;
  function insertAt(el, s) {
    var a = el.selectionStart != null ? el.selectionStart : el.value.length, b = el.selectionEnd != null ? el.selectionEnd : a;
    el.focus(); el.value = el.value.slice(0, a) + s + el.value.slice(b); el.setSelectionRange(a + s.length, a + s.length);
    el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true }));
  }
  function addFn(src) {
    src = String(src || '').trim(); var box = panel.querySelector('[data-err="newfn"]');
    if (!src) return;
    var e = equation(src);
    if (e.error) { if (box) box.textContent = e.error; return; }
    var it = selItem(); if (!it || it.t !== 'graph') return;
    change(function (x) {
      var used = (x.fns || []).map(function (f, k) { return f.color || OI[k % OI.length]; }), col = OI.filter(function (c) { return used.indexOf(c) < 0; })[0] || OI[(x.fns || []).length % OI.length];
      (x.fns = x.fns || []).push({ src: src, color: col });
    }, 'Add a line');
    render(); placePanel();
    var ni = panel.querySelector('input[data-f="newfn"]'); if (ni) ni.focus();
  }
  function addPts(s) {
    var norm = String(s || '').replace(/[−–]/g, '-'), re = /\(?\s*(-?\d*\.?\d+)\s*[,;]\s*(-?\d*\.?\d+)\s*\)?/g, m, out = [], box = panel.querySelector('[data-err="pts"]');
    while ((m = re.exec(norm))) out.push([Number(m[1]), Number(m[2])]);
    if (!out.length) { if (box) box.textContent = 'Type a point as (2, 3). Put several one after another.'; return; }
    var it = selItem(); if (!it || it.t !== 'graph') return;
    var off = out.filter(function (q) { return q[0] < it.xmin || q[0] > it.xmax || q[1] < it.ymin || q[1] > it.ymax; }).length;
    change(function (x) { x.pts = (x.pts || []).concat(out); }, 'Plot points');
    render(); placePanel();
    if (off) { var b2 = panel.querySelector('[data-err="pts"]'); if (b2) b2.textContent = (off === 1 ? 'One point is' : off + ' points are') + ' off the grid, so ' + (off === 1 ? 'it does' : 'they do') + ' not show. Make the grid bigger to see ' + (off === 1 ? 'it' : 'them') + '.'; }
  }
  // typing into a field: changes show at once; one undo step for the whole edit
  var live = null;
  function onFocus(e) {
    var el = e.target; if (!el.matches || !el.matches('input[data-f]')) return;
    lastInput = el;
    if (el.dataset.f === 'newfn' || el.dataset.f === 'newpts') return;
    var p = B.selPage && B.selPage(), it = selItem(); if (!p || !it) return;
    live = { p: p, id: it.id, before: B.snap(p) };
  }
  function setPath(obj, path, val) {
    var ks = path.split('.'), o = obj;
    for (var i = 0; i < ks.length - 1; i++) { if (o[ks[i]] == null) o[ks[i]] = /^\d+$/.test(ks[i + 1]) ? [] : {}; o = o[ks[i]]; }
    o[ks[ks.length - 1]] = val;
  }
  var NUMF = { xmin: 1, xmax: 1, ymin: 1, ymax: 1, xstep: 1, ystep: 1, start: 1, end: 1, step: 1, start2: 1, end2: 1 };
  function applyField(it, f, v) {
    var k0 = f.split('.')[0];
    if (k0 === 'dims') { var n = numVal(v); if (!(n > 0) || n > 1000) return 'Type a number bigger than 0.'; setPath(it, f, n); if (it.s === 'pyramid' && f === 'dims.0') it.dims[1] = n; return ''; }
    if (NUMF[f]) {
      var x = numVal(v);
      if (!isFinite(x)) return v.trim() ? '“' + v + '” is not a number the board can read.' : 'Type a number.';
      if (it.t === 'graph') {
        var t = JSON.parse(JSON.stringify(it)); t[f] = x;
        if (t.xmin >= t.xmax) return 'The x range must go from a smaller number to a bigger one.';
        if (t.ymin >= t.ymax) return 'The y range must go from a smaller number to a bigger one.';
        if (!(t.xstep > 0) || !(t.ystep > 0)) return 'The grid step must be bigger than 0.';
        if ((t.xmax - t.xmin) / t.xstep > 400 || (t.ymax - t.ymin) / t.ystep > 400) return 'That makes too many grid lines: make the step bigger.';
      } else {
        var u = JSON.parse(JSON.stringify(it)); u[f] = x;
        if (f === 'start' || f === 'end' || f === 'step') {
          if (u.end <= u.start) return 'The end must be bigger than the start.';
          if (!(u.step > 0)) return 'The step must be bigger than 0.';
          if ((u.end - u.start) / u.step > 200) return 'That makes more than 200 marks: make the step bigger.';
        }
        it.str = it.str || {}; it.str[f] = v.trim();
      }
      it[f] = x; return '';
    }
    setPath(it, f, v);
    return '';
  }
  function errBoxFor(el) {
    var f = el.dataset.f, k = f.split('.');
    if (k[0] === 'fns') return panel.querySelector('[data-err="fn' + k[1] + '"]');
    if (NUMF[f]) return panel.querySelector('[data-err="range"]') || panel.querySelector('[data-err="nl"]');
    return null;
  }
  function onInput(e) {
    var el = e.target; if (!el.matches || !el.matches('input[data-f]')) return;
    var f = el.dataset.f;
    if (f === 'newfn' || f === 'newpts') { var b0 = panel.querySelector('[data-err="' + f + '"]'); if (b0) b0.textContent = f === 'newfn' ? errorOf(el.value) : ''; return; }
    if (!live) onFocus(e);
    if (!live) return;
    var it = findIn(live.p, live.id); if (!it) return;
    var box = errBoxFor(el), msg;
    if (f.indexOf('fns.') === 0) { msg = errorOf(el.value); setPath(it, f, el.value); }   // a line with a mistake simply is not drawn until it is right
    else msg = applyField(it, f, el.value);
    if (box) box.textContent = msg || '';
    B.render();
  }
  function onChange(e) {
    var el = e.target; if (!el.matches || !el.matches('input[data-f]') || !live) return;
    if (el.dataset.f === 'newfn' || el.dataset.f === 'newpts') return;
    B.commit(live.p, live.before, 'Change ' + (B.kinds[(findIn(live.p, live.id) || {}).t] || { label: 'object' }).label);
    live.before = B.snap(live.p);
    B.render();
  }

  window.DNEPBoardMaths = {
    toggle: function (btn) { if (panel && !panel.hidden) close(); else open(btn); },
    open: open,
    close: close,
    // for tests: the parser and the recogniser
    _parse: parseEquation, _ev: ev, _recognise: recognise
  };
})();
