/* DNEP Board (stage 2, 8 Dec 2026): manipulatives. One kind of item, t:'manip', with an `m` field saying which:
 *   bar      bar model: rows [{ name, eq, parts: [{ size, label, shade }] }], above, below (brace labels)
 *   tile     algebra tile: tk '1'|'x'|'x2'|'y'|'xy'|'y2', neg
 *   counter  two-colour counter: side 0|1
 *   frame    ten frame / tens grid: rows, cols, cells (string, one character per cell: 0 empty, 1, 2)
 *   pv       place value counter: val 1000|100|10|1|0.1|0.01
 *   pvchart  place value chart: hi, lo (powers of ten, e.g. 3 and 0 for thousands to ones)
 *   frac     fraction wall/bar: dens [1..12], sh [string per row of 0/1], show 'frac'|'dec'|'pct'|'none'
 *   hundred  hundred square or blank 10x10 grid: blank, cells (string of 100)
 *   ratio    ratio table: heads [..], cells [[..], ..] (strings)
 * Everything is plain JSON, so undo, autosave, copy and paste and the PDF work as for any item.
 *
 * window.DNEPBoardManip.render(containerEl) fills the Manipulatives tab of the Maths panel (maths.js): a palette to
 * drag from (or tap, to put one in the middle of the view).
 * With the Pointer tool: tap works the object (flip a counter or tile, shade a square or a fraction, open the editor
 * of a bar model or ratio table), dragging pulls out a copy, press and hold opens the editor. */
(function () {
  'use strict';
  var B = window.DNEPBoard, G = window.DNEPBoardGeom;
  if (!B || !G) return;
  var FONT = G.FONT, DARK_INK = '#1D2B22', LIGHT_INK = '#F1EEE4';

  // the stylesheet (kept beside this file; added here so the panel looks right even before index.html links it)
  if (!document.querySelector('link[href$="/board/manip.css"]')) {
    var lk = document.createElement('link'); lk.rel = 'stylesheet'; lk.href = '/board/manip.css'; document.head.appendChild(lk);
  }

  /* ---------- small drawing helpers ---------- */
  function font(px, weight, italic) { return (italic ? 'italic ' : '') + (weight || 500) + ' ' + px + 'px ' + FONT; }
  function inkOf(opt) { return opt && opt.page && B.isDark(opt.page) ? LIGHT_INK : DARK_INK; }
  function lwOf(opt, k) { return Math.max(1 / ((opt && opt.scale) || 1), k || 1.5); }
  // text that shrinks to fit maxW; returns the size used
  function fitText(ctx, txt, cx, cy, px, maxW, weight, italic) {
    ctx.font = font(px, weight, italic);
    var w = ctx.measureText(txt).width;
    if (w > maxW && w > 0) { px = Math.max(5, px * maxW / w); ctx.font = font(px, weight, italic); }
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(txt, cx, cy);
    return px;
  }
  // a label: "3/4" is drawn as a stacked fraction, anything else as a line of text
  var FRAC_RE = /^\s*(−|-)?\s*(\d{1,4})\s*\/\s*(\d{1,4})\s*$/;
  function drawLabel(ctx, txt, cx, cy, px, maxW, maxH, weight) {
    txt = String(txt == null ? '' : txt); if (!txt.trim()) return;
    var m = FRAC_RE.exec(txt);
    if (m && maxH >= px * 1.2) {
      var fp = Math.min(px * 0.8, maxH * 0.42), sign = m[1] ? '−' : '';
      ctx.font = font(fp, weight || 500);
      var nw = Math.max(ctx.measureText(m[2]).width, ctx.measureText(m[3]).width);
      if (nw > maxW * 0.9) { fp = fp * maxW * 0.9 / nw; nw = maxW * 0.9; }
      var sw = 0;
      if (sign) { ctx.font = font(fp, weight || 500); sw = ctx.measureText(sign).width + fp * 0.15; }
      var fx = cx + sw / 2;
      if (sign) { ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(sign, fx - nw / 2 - sw / 2, cy); }
      fitText(ctx, m[2], fx, cy - fp * 0.6, fp, maxW, weight);
      fitText(ctx, m[3], fx, cy + fp * 0.62, fp, maxW, weight);
      ctx.save(); ctx.lineWidth = Math.max(1, fp * 0.08); ctx.strokeStyle = ctx.fillStyle;
      ctx.beginPath(); ctx.moveTo(fx - nw / 2 - fp * 0.1, cy); ctx.lineTo(fx + nw / 2 + fp * 0.1, cy); ctx.stroke(); ctx.restore();
      return;
    }
    fitText(ctx, txt, cx, cy, px, maxW, weight);
  }
  // a curly brace along y from x0 to x1; dir -1 points up, +1 points down
  function brace(ctx, x0, x1, y, d, dir) {
    var m = (x0 + x1) / 2, q = Math.min(d / 2, (x1 - x0) / 4), h = dir * d / 2;
    ctx.beginPath();
    ctx.moveTo(x0, y);
    ctx.quadraticCurveTo(x0, y + h, x0 + q, y + h);
    ctx.lineTo(m - q, y + h);
    ctx.quadraticCurveTo(m, y + h, m, y + dir * d);
    ctx.quadraticCurveTo(m, y + h, m + q, y + h);
    ctx.lineTo(x1 - q, y + h);
    ctx.quadraticCurveTo(x1, y + h, x1, y);
    ctx.stroke();
  }
  function hatch(ctx, x, y, w, h, gap, color) {
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    ctx.strokeStyle = color; ctx.lineWidth = Math.max(0.8, gap * 0.12); ctx.beginPath();
    for (var k = -h; k < w; k += gap) { ctx.moveTo(x + k, y + h); ctx.lineTo(x + k + h, y); }
    ctx.stroke(); ctx.restore();
  }
  function disc(ctx, cx, cy, r, side, lw) {
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = side ? '#F0E442' : '#D55E00'; ctx.fill();
    ctx.lineWidth = lw; ctx.strokeStyle = side ? '#8F861A' : '#7A3300'; ctx.stroke();
    // the yellow side has a ring as well, so the two sides differ by more than colour
    if (side) { ctx.beginPath(); ctx.arc(cx, cy, r * 0.58, 0, Math.PI * 2); ctx.lineWidth = Math.max(lw, r * 0.1); ctx.stroke(); }
  }

  /* ---------- what each one looks like ---------- */
  var SHADE = [null, '#BCDCF0', '#F5D59B'];          // bar model parts: none, blue, orange
  var SHADE_NAME = ['No shading', 'Blue', 'Orange'];
  var CELL = [null, '#9DCBEA', '#F3C04F'];           // hundred square: blue, then orange with a hatch
  var TILE = {
    '1': { c: '#E69F00', t: DARK_INK, s: '1', name: '1' },
    x: { c: '#009E73', t: '#fff', s: 'x', name: 'x' },
    x2: { c: '#0072B2', t: '#fff', s: 'x²', name: 'x²' },
    y: { c: '#CC79A7', t: DARK_INK, s: 'y', name: 'y' },
    xy: { c: '#F0E442', t: DARK_INK, s: 'xy', name: 'xy' },
    y2: { c: '#56B4E9', t: DARK_INK, s: 'y²', name: 'y²' }
  };
  var U = 30, TX = 3.3, TY = 2.4;                    // algebra tile unit; the x and y lengths in units (not whole numbers)
  var TILE_DIM = { '1': [1, 1], x: [TX, 1], x2: [TX, TX], y: [TY, 1], xy: [TX, TY], y2: [TY, TY] };
  var PV = {
    '1000': { c: '#CC79A7', t: DARK_INK }, '100': { c: '#0072B2', t: '#fff' }, '10': { c: '#009E73', t: '#fff' },
    '1': { c: '#E69F00', t: DARK_INK }, '0.1': { c: '#56B4E9', t: DARK_INK }, '0.01': { c: '#F0E442', t: DARK_INK }
  };
  var PLACE = { 3: 'Thousands', 2: 'Hundreds', 1: 'Tens', 0: 'Ones', '-1': 'Tenths', '-2': 'Hundredths' };
  var PLACE_S = { 3: 'Th', 2: 'H', 1: 'T', 0: 'O', '-1': 't', '-2': 'h' };
  var PLACE_TINT = { 3: '#F0D6E5', 2: '#C7DFEF', 1: '#C3E7DA', 0: '#F7E1B5', '-1': '#D3ECF9', '-2': '#FAF5C4' };

  function rowTotal(r) { return r.parts.reduce(function (s, p) { return s + Math.max(0.05, Number(p.size) || 1); }, 0); }
  function barUnits(it) { var n = it.rows.length; return n + 0.35 * (n - 1) + (it.above ? 0.95 : 0) + (it.below ? 0.95 : 0); }

  function drawBar(ctx, it, opt) {
    var I = inkOf(opt), lw = lwOf(opt), R = it.h / barUnits(it), y = 0;
    var named = it.rows.some(function (r) { return r.name && r.name.trim(); });
    var nameW = named ? Math.min(it.w * 0.24, R * 2.8) : 0, bw = it.w - nameW;
    var tot = Math.max.apply(null, it.rows.map(rowTotal)) || 1, k = bw / tot, px = R * 0.4;
    ctx.lineJoin = 'round';
    if (it.above) {
      var aH = 0.95 * R, len0 = rowTotal(it.rows[0]) * k;
      ctx.fillStyle = I; drawLabel(ctx, it.above, nameW + len0 / 2, y + aH * 0.3, px, len0, aH * 0.6, 600);
      ctx.strokeStyle = I; ctx.lineWidth = lw; brace(ctx, nameW + 1, nameW + len0 - 1, y + aH - R * 0.06, aH * 0.42, -1);
      y += aH;
    }
    it.rows.forEach(function (r, i) {
      if (i) y += 0.35 * R;
      if (r.name && r.name.trim()) { ctx.fillStyle = I; ctx.save(); ctx.font = font(px * 0.95, 600); ctx.textAlign = 'right'; ctx.textBaseline = 'middle'; var nm = r.name, mw = nameW - R * 0.25; var tw = ctx.measureText(nm).width; if (tw > mw) ctx.font = font(Math.max(5, px * 0.95 * mw / tw), 600); ctx.fillText(nm, nameW - R * 0.2, y + R / 2); ctx.restore(); }
      var x = nameW;
      r.parts.forEach(function (pt) {
        var pw = Math.max(0.05, Number(pt.size) || 1) * k;
        ctx.fillStyle = SHADE[pt.shade || 0] || '#fff'; ctx.fillRect(x, y, pw, R);
        ctx.strokeStyle = DARK_INK; ctx.lineWidth = lw; ctx.strokeRect(x, y, pw, R);
        ctx.fillStyle = DARK_INK; drawLabel(ctx, pt.label, x + pw / 2, y + R / 2, px, pw - R * 0.15, R * 0.9, 500);
        x += pw;
      });
      // the bar's outline a little heavier than the lines between parts
      ctx.lineWidth = lw * 1.6; ctx.strokeRect(nameW, y, rowTotal(r) * k, R);
      y += R;
    });
    if (it.below) {
      var bH = 0.95 * R, lenN = rowTotal(it.rows[it.rows.length - 1]) * k;
      ctx.strokeStyle = I; ctx.lineWidth = lw; brace(ctx, nameW + 1, nameW + lenN - 1, y + R * 0.06, bH * 0.42, 1);
      ctx.fillStyle = I; drawLabel(ctx, it.below, nameW + lenN / 2, y + bH * 0.72, px, lenN, bH * 0.6, 600);
    }
  }

  function drawTile(ctx, it, opt) {
    var T = TILE[it.tk] || TILE['1'], lw = lwOf(opt, 1.2), w = it.w, h = it.h;
    ctx.fillStyle = it.neg ? '#D55E00' : T.c; ctx.fillRect(0, 0, w, h);
    ctx.lineWidth = lw; ctx.strokeStyle = 'rgba(0,0,0,.6)'; ctx.strokeRect(lw / 2, lw / 2, w - lw, h - lw);
    if (it.neg) {   // negative tiles: a dashed inner edge as well as the minus sign
      var ins = Math.min(w, h) * 0.12;
      ctx.save(); ctx.setLineDash([Math.max(2, ins * 0.6), Math.max(2, ins * 0.45)]); ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = lw;
      ctx.strokeRect(ins, ins, w - ins * 2, h - ins * 2); ctx.restore();
    }
    ctx.fillStyle = it.neg ? '#fff' : T.t;
    var px = Math.min(Math.min(w, h) * 0.6, U * 0.9), txt = (it.neg ? '−' : '') + T.s;
    fitText(ctx, txt, w / 2, h / 2 + px * 0.04, px, w * 0.86, 600, it.tk !== '1');
  }

  function drawCounter(ctx, it, opt) {
    var r = Math.min(it.w, it.h) / 2, lw = lwOf(opt, Math.max(1.2, r * 0.07));
    disc(ctx, it.w / 2, it.h / 2, r - lw / 2, it.side ? 1 : 0, lw);
  }

  function drawFrame(ctx, it, opt) {
    var lw = lwOf(opt), cw = it.w / it.cols, ch = it.h / it.rows;
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, it.w, it.h);
    ctx.strokeStyle = DARK_INK; ctx.lineWidth = lw; ctx.beginPath();
    for (var c = 1; c < it.cols; c++) { ctx.moveTo(c * cw, 0); ctx.lineTo(c * cw, it.h); }
    for (var r = 1; r < it.rows; r++) { ctx.moveTo(0, r * ch); ctx.lineTo(it.w, r * ch); }
    ctx.stroke();
    if (it.cols === 10) { ctx.lineWidth = lw * 2.2; ctx.beginPath(); ctx.moveTo(5 * cw, 0); ctx.lineTo(5 * cw, it.h); ctx.stroke(); }
    ctx.lineWidth = lw * 2.4; ctx.strokeRect(0, 0, it.w, it.h);
    var cells = it.cells || '', rr = Math.min(cw, ch) * 0.36;
    for (var i = 0; i < it.rows * it.cols; i++) {
      var v = cells.charAt(i); if (v !== '1' && v !== '2') continue;
      var cx = (i % it.cols + 0.5) * cw, cy = (Math.floor(i / it.cols) + 0.5) * ch;
      disc(ctx, cx, cy, rr, v === '2' ? 1 : 0, Math.max(lw, rr * 0.07));
    }
  }

  function drawPV(ctx, it, opt) {
    var P = PV[String(it.val)] || PV['1'], r = Math.min(it.w, it.h) / 2, lw = lwOf(opt, Math.max(1.2, r * 0.05));
    ctx.beginPath(); ctx.arc(it.w / 2, it.h / 2, r - lw / 2, 0, Math.PI * 2); ctx.fillStyle = P.c; ctx.fill();
    ctx.lineWidth = lw; ctx.strokeStyle = 'rgba(0,0,0,.55)'; ctx.stroke();
    ctx.beginPath(); ctx.arc(it.w / 2, it.h / 2, r * 0.8, 0, Math.PI * 2); ctx.strokeStyle = P.t === '#fff' ? 'rgba(255,255,255,.55)' : 'rgba(0,0,0,.28)'; ctx.lineWidth = lw * 0.8; ctx.stroke();
    ctx.fillStyle = P.t; fitText(ctx, String(it.val), it.w / 2, it.h / 2 + r * 0.03, r * 0.62, r * 1.4, 700);
  }

  function pvCols(it) { var a = []; for (var e = it.hi; e >= it.lo; e--) a.push(e); return a; }
  function drawPVChart(ctx, it, opt) {
    var lw = lwOf(opt), cols = pvCols(it), cw = it.w / cols.length, hh = Math.min(it.h * 0.16, cw * 0.45);
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, it.w, it.h);
    cols.forEach(function (e, i) {
      ctx.fillStyle = PLACE_TINT[e]; ctx.fillRect(i * cw, 0, cw, hh);
      ctx.fillStyle = DARK_INK;
      var full = PLACE[e]; ctx.font = font(hh * 0.4, 600);
      var txt = ctx.measureText(full).width > cw * 0.9 ? PLACE_S[e] : full;
      fitText(ctx, txt, i * cw + cw / 2, hh / 2, hh * 0.4, cw * 0.9, 600);
    });
    ctx.strokeStyle = DARK_INK; ctx.lineWidth = lw; ctx.beginPath();
    for (var i = 1; i < cols.length; i++) { ctx.moveTo(i * cw, 0); ctx.lineTo(i * cw, it.h); }
    ctx.moveTo(0, hh); ctx.lineTo(it.w, hh); ctx.stroke();
    var dp = cols.indexOf(-1);
    if (dp > 0) {   // the decimal point between ones and tenths
      ctx.lineWidth = lw * 2.4; ctx.beginPath(); ctx.moveTo(dp * cw, 0); ctx.lineTo(dp * cw, it.h); ctx.stroke();
      ctx.beginPath(); ctx.arc(dp * cw, it.h - hh * 0.45, Math.max(4, hh * 0.15), 0, Math.PI * 2); ctx.fillStyle = DARK_INK; ctx.fill();
    }
    ctx.lineWidth = lw * 2.2; ctx.strokeRect(0, 0, it.w, it.h);
  }

  function fracText(n, d, mode) {
    if (mode === 'none') return '';
    if (mode === 'frac') return d === 1 ? '1' : n + '/' + d;
    var dd = d; while (dd % 2 === 0) dd /= 2; while (dd % 5 === 0) dd /= 5;
    var v = n / d, ends = dd === 1;
    if (mode === 'pct') return ends ? String(+(v * 100).toFixed(2)) + '%' : (v * 100).toFixed(1) + '…%';
    return ends ? String(+v.toFixed(4)) : v.toFixed(2) + '…';
  }
  function drawFrac(ctx, it, opt) {
    var lw = lwOf(opt), n = it.dens.length, rh = it.h / n, px = Math.min(rh * 0.42, 26);
    it.dens.forEach(function (d, r) {
      var cw = it.w / d, y = r * rh, sh = (it.sh && it.sh[r]) || '';
      for (var i = 0; i < d; i++) {
        var x = i * cw, on = sh.charAt(i) === '1';
        ctx.fillStyle = on ? '#F3C04F' : '#fff'; ctx.fillRect(x, y, cw, rh);
        if (on) hatch(ctx, x, y, cw, rh, Math.max(6, rh * 0.28), 'rgba(29,43,34,.22)');
        var t = fracText(1, d, it.show);
        if (t) {
          ctx.fillStyle = DARK_INK;
          var lp = it.show === 'frac' ? px : Math.min(px * 0.85, cw * 0.3);
          if (cw > rh * 0.55 || it.show !== 'frac') drawLabel(ctx, t, x + cw / 2, y + rh / 2, lp, cw * 0.86, rh * 0.92, 500);
        }
      }
      ctx.strokeStyle = DARK_INK; ctx.lineWidth = lw; ctx.beginPath();
      for (var j = 1; j < d; j++) { ctx.moveTo(j * cw, y); ctx.lineTo(j * cw, y + rh); }
      ctx.stroke();
      ctx.strokeRect(0, y, it.w, rh);
    });
    ctx.lineWidth = lw * 2.2; ctx.strokeRect(0, 0, it.w, it.h);
  }

  function drawHundred(ctx, it, opt) {
    var lw = lwOf(opt), cw = it.w / 10, ch = it.h / 10, cells = it.cells || '', px = Math.min(cw, ch) * 0.38;
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, it.w, it.h);
    for (var i = 0; i < 100; i++) {
      var v = cells.charAt(i), x = (i % 10) * cw, y = Math.floor(i / 10) * ch;
      if (v === '1' || v === '2') {
        ctx.fillStyle = CELL[+v]; ctx.fillRect(x, y, cw, ch);
        if (v === '2') hatch(ctx, x, y, cw, ch, Math.max(5, cw * 0.26), 'rgba(29,43,34,.28)');
      }
      if (!it.blank) { ctx.fillStyle = DARK_INK; fitText(ctx, String(i + 1), x + cw / 2, y + ch / 2 + px * 0.04, px, cw * 0.86, 500); }
    }
    ctx.strokeStyle = DARK_INK; ctx.beginPath();
    for (var k = 1; k < 10; k++) {
      if (k === 5) continue;
      ctx.moveTo(k * cw, 0); ctx.lineTo(k * cw, it.h); ctx.moveTo(0, k * ch); ctx.lineTo(it.w, k * ch);
    }
    ctx.lineWidth = lw; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(5 * cw, 0); ctx.lineTo(5 * cw, it.h); ctx.moveTo(0, 5 * ch); ctx.lineTo(it.w, 5 * ch);
    ctx.lineWidth = lw * 1.8; ctx.stroke();
    ctx.lineWidth = lw * 2.4; ctx.strokeRect(0, 0, it.w, it.h);
  }

  function drawRatio(ctx, it, opt) {
    var lw = lwOf(opt), nc = it.heads.length, nr = it.cells.length + 1, cw = it.w / nc, ch = it.h / nr, px = Math.min(ch * 0.42, cw * 0.3);
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, it.w, it.h);
    ctx.fillStyle = '#ECE7D6'; ctx.fillRect(0, 0, it.w, ch);
    ctx.fillStyle = DARK_INK;
    it.heads.forEach(function (t, c) { drawLabel(ctx, t, c * cw + cw / 2, ch / 2, px * 0.9, cw * 0.9, ch * 0.9, 600); });
    it.cells.forEach(function (row, r) { row.forEach(function (t, c) { drawLabel(ctx, t, c * cw + cw / 2, (r + 1.5) * ch, px, cw * 0.9, ch * 0.92, 500); }); });
    ctx.strokeStyle = DARK_INK; ctx.lineWidth = lw; ctx.beginPath();
    for (var c = 1; c < nc; c++) { ctx.moveTo(c * cw, 0); ctx.lineTo(c * cw, it.h); }
    for (var r = 2; r < nr; r++) { ctx.moveTo(0, r * ch); ctx.lineTo(it.w, r * ch); }
    ctx.stroke();
    ctx.lineWidth = lw * 1.8; ctx.beginPath(); ctx.moveTo(0, ch); ctx.lineTo(it.w, ch); ctx.stroke();
    ctx.lineWidth = lw * 2.2; ctx.strokeRect(0, 0, it.w, it.h);
  }

  var DRAW = { bar: drawBar, tile: drawTile, counter: drawCounter, frame: drawFrame, pv: drawPV, pvchart: drawPVChart, frac: drawFrac, hundred: drawHundred, ratio: drawRatio };
  var NAME = { bar: 'bar model', tile: 'algebra tile', counter: 'counter', frame: 'ten frame', pv: 'place value counter', pvchart: 'place value chart', frac: 'fraction wall', hundred: 'hundred square', ratio: 'ratio table' };
  var nameOf = function (it) { if (it.m === 'frame' && it.cols === 10) return 'tens grid'; if (it.m === 'frac' && it.dens.length === 1) return 'fraction bar'; if (it.m === 'hundred' && it.blank) return '10 by 10 grid'; return NAME[it.m] || 'object'; };
  var HAS_EDITOR = { bar: 1, ratio: 1, frame: 1, frac: 1, hundred: 1, pvchart: 1 };
  var ROUND = { counter: 1, pv: 1 };

  /* ---------- the kind ---------- */
  function cellAt(it, lx, ly, cols, rows) {
    var c = Math.floor(lx / (it.w / cols)), r = Math.floor(ly / (it.h / rows));
    if (c < 0 || r < 0 || c >= cols || r >= rows) return -1;
    return r * cols + c;
  }
  function cycle(s, i, n, max) { s = (s || '').padEnd(n, '0'); var v = (Number(s.charAt(i)) + 1) % (max + 1); return s.slice(0, i) + v + s.slice(i + 1); }
  // works the object where it was tapped; true if it changed
  function tapItem(it, lx, ly) {
    switch (it.m) {
      case 'tile': it.neg = !it.neg; return true;
      case 'counter': it.side = it.side ? 0 : 1; return true;
      case 'frame': { var i = cellAt(it, lx, ly, it.cols, it.rows); if (i < 0) return false; it.cells = cycle(it.cells, i, it.rows * it.cols, 2); return true; }
      case 'hundred': { var j = cellAt(it, lx, ly, 10, 10); if (j < 0) return false; it.cells = cycle(it.cells, j, 100, 2); return true; }
      case 'frac': {
        var r = Math.floor(ly / (it.h / it.dens.length)); if (r < 0 || r >= it.dens.length) return false;
        var d = it.dens[r], c = Math.floor(lx / (it.w / d)); if (c < 0 || c >= d) return false;
        it.sh = it.sh || []; while (it.sh.length < it.dens.length) it.sh.push('');
        it.sh[r] = cycle(it.sh[r], c, d, 1); return true;
      }
    }
    return false;
  }
  B.kinds.manip = {
    label: 'manipulative',
    draw: function (ctx, it, opt) { var f = DRAW[it.m]; if (!f) return; ctx.save(); try { f(ctx, it, opt); } finally { ctx.restore(); } },
    hit: function (it, lx, ly, tol) {
      if (ROUND[it.m]) { var rx = it.w / 2 + tol, ry = it.h / 2 + tol, dx = lx - it.w / 2, dy = ly - it.h / 2; return dx * dx / (rx * rx) + dy * dy / (ry * ry) <= 1; }
      return lx >= -tol && ly >= -tol && lx <= it.w + tol && ly <= it.h + tol;
    },
    // used by tools.js's own pointer tool if press (below) is not wired in
    tap: function (it, lx, ly) {
      if (it.m === 'bar' || it.m === 'ratio' || it.m === 'pvchart') { var id = it.id, pg = B.page(); setTimeout(function () { openEditor(findPage(id) || pg, id); }, 0); return false; }
      return tapItem(it, lx, ly);
    },
    // the Pointer tool: tap works it, a drag pulls out a copy, press and hold opens its editor
    press: function (pn, p, obj, q, e) { return pressAct(pn, p, obj, q, e); },
    // small pieces go with the eraser (a zero pair); boards and grids do not, so rubbing out ink on them is safe
    erasable: function (it) { return it.m === 'tile' || it.m === 'counter' || it.m === 'pv'; }
  };

  function localPt(it, x, y) {
    var a = -(it.rot || 0) * Math.PI / 180, cx = it.x + it.w / 2, cy = it.y + it.h / 2, r = G.rotPt(x, y, cx, cy, a);
    return { x: r[0] - it.x, y: r[1] - it.y };
  }
  function findPage(id) {
    var found = null;
    Object.keys(B.byId).forEach(function (k) { var p = B.byId[k]; if (!found && p.items && p.items.some(function (it) { return it.id === id; })) found = p; });
    return found;
  }
  function itemOn(p, id) { if (!p) return null; for (var i = 0; i < p.items.length; i++) if (p.items[i].id === id) return p.items[i]; return null; }

  function pressAct(pn, p, obj, q, e) {
    var sx = e.clientX, sy = e.clientY, moved = false, done = false, copy = null;
    var hold = setTimeout(function () {
      if (moved || !HAS_EDITOR[obj.m]) return;
      done = true; openEditor(p, obj.id, pn);
    }, 560);
    var stop = function () { clearTimeout(hold); if (B.live && B.live.manip) { B.live = null; B.renderLive(); } };
    return {
      move: function (s, ev) {
        if (done) return;
        if (!moved && Math.hypot(ev.clientX - sx, ev.clientY - sy) > 8) {
          moved = true; clearTimeout(hold);
          copy = JSON.parse(JSON.stringify(obj)); copy.id = 'i' + B.uid();
          B.live = { pn: pn, manip: true, draw: function (ctx) { B.drawItem(ctx, copy, p, { scale: pn.view.z * pn.dpr, alpha: 0.82 }); } };
        }
        if (moved) { copy.x = obj.x + s.x - q.x; copy.y = obj.y + s.y - q.y; B.renderLive(); }
      },
      up: function (s) {
        stop(); if (done) return;
        if (moved) {
          B.edit(p, function () { p.items.push(copy); }, 'Copy ' + nameOf(copy));
          return;
        }
        if (obj.m === 'bar' || obj.m === 'ratio' || obj.m === 'pvchart') { openEditor(p, obj.id, pn); return; }
        var cur = itemOn(p, obj.id); if (!cur) return;
        var l = localPt(cur, s.x, s.y);
        B.edit(p, function () { tapItem(cur, l.x, l.y); }, 'Change ' + nameOf(cur));
        if (ed && ed.id === cur.id) refreshEditor(true);
      },
      cancel: stop
    };
  }

  /* Until tools.js asks kinds for press itself (see the report), wrap the Pointer tool and the Eraser. Both wrappers
   * step aside as soon as tools.js marks its own tools with .press / .kinds. */
  var TOOLS = B.TOOLS;
  if (TOOLS && TOOLS.pointer && !TOOLS.pointer.press) {
    var basePointer = TOOLS.pointer;
    TOOLS.pointer = function (pn, p, q, e) {
      var obj = B.hitTop(p, q.x, q.y, 2, function (it) { return B.kinds[it.t] && (B.kinds[it.t].tap || B.kinds[it.t].press); });
      if (obj && obj.t === 'manip') return pressAct(pn, p, obj, q, e);
      return basePointer.apply(this, arguments);
    };
  }
  if (TOOLS && TOOLS.eraser && !TOOLS.eraser.kinds) {
    var baseEraser = TOOLS.eraser;
    TOOLS.eraser = function (pn, p, q) {
      var act = baseEraser.apply(this, arguments), o = B.opt.eraser, r = (o.mode === 'area' ? o.size : 10) / pn.view.z, lx = q.x, ly = q.y;
      var rub = function (x, y) {
        var n = p.items.length;
        p.items = p.items.filter(function (it) {
          if (it.t !== 'manip' || !B.kinds.manip.erasable(it)) return true;
          var l = localPt(it, x, y); return !B.kinds.manip.hit(it, l.x, l.y, r);
        });
        if (p.items.length !== n) B.render();
      };
      rub(q.x, q.y);
      if (!act) return act;
      var mv = act.move;
      act.move = function (s) {
        var d = Math.hypot(s.x - lx, s.y - ly), k = Math.max(1, Math.ceil(d / (r * 0.7)));
        for (var i = 1; i <= k; i++) rub(lx + (s.x - lx) * i / k, ly + (s.y - ly) * i / k);
        lx = s.x; ly = s.y;
        return mv.apply(this, arguments);
      };
      return act;
    };
  }

  /* ---------- new ones ---------- */
  function part(label, size) { return { size: size || 1, label: label || '', shade: 0 }; }
  function equalParts(n) { var a = []; for (var i = 0; i < n; i++) a.push(part('')); return a; }
  function make(m, v) {
    var it = { t: 'manip', m: m, rot: 0 };
    switch (m) {
      case 'bar':
        if (v === 'compare2') { it.rows = [{ name: 'Ana', eq: true, parts: equalParts(3) }, { name: 'Ben', eq: true, parts: equalParts(5) }]; it.above = ''; it.below = ''; }
        else if (v === 'compare3') { it.rows = [{ name: 'A', eq: true, parts: equalParts(2) }, { name: 'B', eq: true, parts: equalParts(4) }, { name: 'C', eq: true, parts: equalParts(3) }]; it.above = ''; it.below = ''; }
        else if (v === 'partwhole') { it.rows = [{ name: '', eq: false, parts: [part('?', 3), part('24', 2)] }]; it.above = ''; it.below = '60'; }
        else { it.rows = [{ name: '', eq: true, parts: equalParts(4) }]; it.above = '120'; it.below = ''; }
        it.w = it.rows.length > 1 ? 600 : 520; it.h = 62 * barUnits(it); break;
      case 'tile': it.tk = v || 'x'; it.neg = false; it.w = TILE_DIM[it.tk][0] * U; it.h = TILE_DIM[it.tk][1] * U; break;
      case 'counter': it.side = 0; it.w = it.h = 46; break;
      case 'frame': if (v === 'tens') { it.cols = 10; it.rows = 2; } else { it.cols = 5; it.rows = 2; } it.cells = ''; it.w = it.cols * 54; it.h = it.rows * 54; break;
      case 'pv': it.val = v == null ? 1 : v; it.w = it.h = 58; break;
      case 'pvchart': if (v === 'dec') { it.hi = 2; it.lo = -2; } else { it.hi = 3; it.lo = 0; } it.w = (it.hi - it.lo + 1) * 140; it.h = 330; break;
      case 'frac':
        if (v === 'bar') { it.dens = [4]; it.w = 520; it.h = 64; }
        else { it.dens = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]; it.w = 640; it.h = 12 * 42; }
        it.sh = it.dens.map(function () { return ''; }); it.show = 'frac'; break;
      case 'hundred': it.blank = v === 'blank'; it.cells = ''; it.w = it.h = 420; break;
      case 'ratio': it.heads = ['Flour (g)', 'Butter (g)']; it.cells = [['200', '100'], ['400', ''], ['', '50']]; it.w = 2 * 150; it.h = 4 * 52; break;
    }
    return it;
  }
  // the size units each one is built from, so adding a row keeps the rows the same height
  function dims(it) {
    switch (it.m) {
      case 'bar': return [1, barUnits(it)];
      case 'ratio': return [it.heads.length, it.cells.length + 1];
      case 'frame': return [it.cols, it.rows];
      case 'frac': return [1, it.dens.length];
      case 'pvchart': return [it.hi - it.lo + 1, 1];
    }
    return [1, 1];
  }

  function targetPane() { return B.panes.filter(function (pn) { return !pn.el.hidden && pn.W; })[0] || B.panes[0]; }
  function place(pn, it, cx, cy) {
    var p = pn.page(); if (!p) return;
    var k = Math.min(1, p.w * 0.85 / it.w, p.h * 0.85 / it.h);
    if (k < 1) { it.w *= k; it.h *= k; }
    it.x = Math.max(0, Math.min(p.w - it.w, cx - it.w / 2)); it.y = Math.max(0, Math.min(p.h - it.h, cy - it.h / 2));
    it.id = 'i' + B.uid();
    B.edit(p, function () { p.items.push(it); }, 'Add ' + nameOf(it));
    B.setTool('select'); B.selPageId = p.id; B.select([it.id]);
    if (!told) { told = true; B.toast('Added and selected, so you can move it now. With the Pointer: tap to work it, drag to copy it.'); }
  }
  var told = false;
  function addMiddle(spec) {
    var pn = targetPane(); if (!pn) return;
    var r = pn.el.getBoundingClientRect(), m = pn.margins(), q = pn.toPage(r.left + r.width / 2, r.top + m.t + (r.height - m.t) / 2), p = pn.page();
    if (!p) return;
    place(pn, make(spec[0], spec[1]), Math.max(0, Math.min(p.w, q.x)), Math.max(0, Math.min(p.h, q.y)));
  }
  function paneAt(x, y) {
    var el = document.elementFromPoint(x, y);
    for (var i = 0; i < B.panes.length; i++) if (!B.panes[i].el.hidden && el && B.panes[i].el.contains(el)) return B.panes[i];
    return null;
  }

  /* ---------- the palette (the Manipulatives tab) ---------- */
  var GROUPS = [
    ['Bar models', [['bar', 'single', 'Bar in equal parts'], ['bar', 'partwhole', 'Part and whole'], ['bar', 'compare2', 'Compare two'], ['bar', 'compare3', 'Compare three']]],
    ['Algebra tiles', [['tile', '1', '1'], ['tile', 'x', 'x'], ['tile', 'x2', 'x²'], ['tile', 'y', 'y'], ['tile', 'xy', 'xy'], ['tile', 'y2', 'y²']], 'tiles'],
    ['Counters', [['counter', null, 'Two-colour counter'], ['frame', 'ten', 'Ten frame'], ['frame', 'tens', 'Tens grid']]],
    ['Place value', [['pv', 1000, '1000'], ['pv', 100, '100'], ['pv', 10, '10'], ['pv', 1, '1'], ['pv', 0.1, '0.1'], ['pv', 0.01, '0.01'], ['pvchart', 'int', 'Chart: thousands to ones'], ['pvchart', 'dec', 'Chart with decimals']]],
    ['Fractions', [['frac', 'wall', 'Fraction wall'], ['frac', 'bar', 'Fraction bar']]],
    ['Grids and tables', [['hundred', 'num', 'Hundred square'], ['hundred', 'blank', 'Blank 10 by 10'], ['ratio', null, 'Ratio table']]]
  ];
  var negTiles = false, palettes = [];
  var DARK_PAGE = { bg: 'dark', doc: null };
  function preview(canvas, it, wCss, hCss) {
    var d = window.devicePixelRatio || 1, pad = 5, k = Math.min((wCss - pad * 2) / it.w, (hCss - pad * 2) / it.h, 1.4);
    canvas.width = Math.round(wCss * d); canvas.height = Math.round(hCss * d);
    canvas.style.width = wCss + 'px'; canvas.style.height = hCss + 'px';
    var ctx = canvas.getContext('2d'), c = JSON.parse(JSON.stringify(it));
    c.x = (wCss / k - it.w) / 2; c.y = (hCss / k - it.h) / 2;
    ctx.setTransform(k * d, 0, 0, k * d, 0, 0);
    B.drawItem(ctx, c, DARK_PAGE, { scale: k * d });
  }
  function specOf(btn) { var m = btn.dataset.m, v = btn.dataset.v; if (m === 'pv') v = Number(v); if (v === '') v = null; return [m, v]; }
  function templ(spec) { var it = make(spec[0], spec[1]); if (spec[0] === 'tile') it.neg = negTiles; return it; }

  function render(host) {
    if (!host) return;
    host.classList.add('mn-pal');
    var h = '<p class="tray-note mn-lead">Drag one onto the page, or tap it to put it in the middle.</p>' +
      '<div class="mn-selected" hidden></div>';
    GROUPS.forEach(function (g) {
      h += '<h3>' + g[0] + '</h3>';
      if (g[2] === 'tiles') h += '<div class="row mn-seg" role="group" aria-label="Positive or negative tiles"><button type="button" class="opt" data-neg="0" aria-pressed="' + !negTiles + '">Positive</button><button type="button" class="opt" data-neg="1" aria-pressed="' + negTiles + '">Negative</button></div>';
      h += '<div class="mn-grid' + (g[2] === 'tiles' || g[0] === 'Place value' ? ' small' : '') + '">';
      g[1].forEach(function (s) {
        var small = s[0] === 'tile' || s[0] === 'pv' || s[0] === 'counter';
        h += '<button type="button" class="mn-item' + (small ? ' sm' : '') + (s[0] === 'pvchart' ? ' wide' : '') + '" data-m="' + s[0] + '" data-v="' + (s[1] == null ? '' : s[1]) + '" aria-label="' + B.esc((s[0] === 'tile' ? (negTiles ? 'Negative ' : '') + 'algebra tile ' : s[0] === 'pv' ? 'Place value counter ' : '') + s[2]) + '"><canvas aria-hidden="true"></canvas><span>' + (s[0] === 'tile' || s[0] === 'pv' ? '' : B.esc(s[2])) + '</span></button>';
      });
      h += '</div>';
    });
    h += '<h3>Using them</h3><p class="tray-note">With the <b>Pointer</b>: tap a counter or a tile to flip it; tap a square, a frame or a fraction to shade it; drag one to pull out a copy; press and hold to change it. Tap a bar model or a ratio table to type its numbers and labels.</p>' +
      '<p class="tray-note">With <b>Select</b>: move, resize, turn or delete. A zero pair of tiles or counters can be rubbed out with the Eraser.</p>';
    host.innerHTML = h;
    drawPreviews(host);
    host.querySelectorAll('.mn-item').forEach(bindItem);
    host.querySelectorAll('[data-neg]').forEach(function (b) {
      b.onclick = function () {
        negTiles = b.dataset.neg === '1';
        host.querySelectorAll('[data-neg]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        drawPreviews(host);
      };
    });
    host.addEventListener('click', function (e) { var b = e.target.closest('[data-edit-sel]'); if (b) { var p = B.selPage(); if (p) openEditor(p, b.dataset.editSel); } });
    if (palettes.indexOf(host) < 0) palettes.push(host);
    syncSelected();
  }
  function drawPreviews(host) {
    host.querySelectorAll('.mn-item').forEach(function (b) {
      var c = b.querySelector('canvas'), spec = specOf(b), small = b.classList.contains('sm');
      preview(c, templ(spec), b.classList.contains('wide') ? 150 : small ? 64 : 104, small ? 44 : 58);
    });
  }
  function bindItem(btn) {
    btn.addEventListener('click', function (e) { if (e.detail === 0) addMiddle(specOf(btn)); });   // the keyboard
    btn.addEventListener('pointerdown', function (e) {
      if (e.button) return;
      e.preventDefault();
      try { btn.setPointerCapture(e.pointerId); } catch (err) {}
      var sx = e.clientX, sy = e.clientY, ghost = null, spec = specOf(btn), it = null;
      var mv = function (ev) {
        if (!ghost && Math.hypot(ev.clientX - sx, ev.clientY - sy) > 8) {
          it = templ(spec);
          var pn = targetPane(), z = pn ? pn.view.z : 1, gw = it.w * z, gh = it.h * z, k = Math.min(1, 420 / Math.max(gw, gh));
          ghost = document.createElement('canvas'); ghost.className = 'mn-ghost';
          preview(ghost, it, Math.max(24, gw * k) + 10, Math.max(24, gh * k) + 10);
          document.body.appendChild(ghost); document.body.classList.add('mn-dragging');
        }
        if (ghost) ghost.style.transform = 'translate(' + (ev.clientX - ghost.offsetWidth / 2) + 'px,' + (ev.clientY - ghost.offsetHeight / 2) + 'px)';
      };
      var end = function (ev, cancelled) {
        btn.removeEventListener('pointermove', mv); btn.removeEventListener('pointerup', up); btn.removeEventListener('pointercancel', cn);
        if (ghost) { ghost.remove(); document.body.classList.remove('mn-dragging'); }
        if (cancelled) return;
        if (!ghost) { addMiddle(spec); return; }
        var pn = paneAt(ev.clientX, ev.clientY);
        if (!pn) { B.toast('Drop it on the page to add it, or tap it to put it in the middle.'); return; }
        var q = pn.toPage(ev.clientX, ev.clientY);
        place(pn, templ(spec), q.x, q.y);
      };
      var up = function (ev) { end(ev, false); }, cn = function (ev) { end(ev, true); };
      btn.addEventListener('pointermove', mv); btn.addEventListener('pointerup', up); btn.addEventListener('pointercancel', cn);
    });
  }
  // with one manipulative selected, the tab offers its editor
  function syncSelected() {
    palettes = palettes.filter(function (h) { return document.body.contains(h); });
    var p = B.selPage(), it = p && B.sel.length === 1 ? itemOn(p, B.sel[0]) : null;
    var show = it && it.t === 'manip' && HAS_EDITOR[it.m];
    palettes.forEach(function (host) {
      var box = host.querySelector('.mn-selected'); if (!box) return;
      if (!show) { box.hidden = true; box.innerHTML = ''; return; }
      var key = it.id;
      if (box.dataset.id !== key || box.hidden) { box.innerHTML = '<button type="button" class="opt wide" data-edit-sel="' + key + '">Change the selected ' + B.esc(nameOf(it)) + '…</button>'; box.dataset.id = key; }
      box.hidden = false;
    });
  }

  /* ---------- the editor: a small panel beside the object ---------- */
  var ed = null;   // { pid, id, el, before, ver }
  function edItem() { if (!ed) return null; return itemOn(B.byId[ed.pid], ed.id); }
  function openEditor(p, id, pn) {
    if (!p) return;
    var it = itemOn(p, id); if (!it || !HAS_EDITOR[it.m]) return;
    if (ed && (ed.pid !== p.id || ed.id !== id)) closeEditor();
    if (!ed) {
      var el = document.createElement('div'); el.id = 'manip-ed'; el.setAttribute('role', 'dialog');
      document.body.appendChild(el);
      ed = { pid: p.id, id: id, el: el, before: B.snap(p), ver: p.ver };
      el.addEventListener('input', onInput); el.addEventListener('change', onChange); el.addEventListener('click', onClick);
      el.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.tagName === 'INPUT') { e.target.blur(); } });
    }
    ed.el.setAttribute('aria-label', 'Change the ' + nameOf(it));
    buildEditor(); placeEditor(pn);
  }
  function closeEditor() {
    if (!ed) return;
    var e = ed; commit(); ed = null; e.el.remove();
  }
  function commit() {
    var p = ed && B.byId[ed.pid]; if (!p) return;
    var it = edItem();
    if (B.commit(p, ed.before, 'Change ' + (it ? nameOf(it) : 'object'))) { B.render(); }
    ed.before = B.snap(p); ed.ver = p.ver;
  }
  function placeEditor(pn) {
    if (!ed) return;
    var st = document.getElementById('stage'), r = st ? st.getBoundingClientRect() : { left: 0, top: 0, right: window.innerWidth, bottom: window.innerHeight, width: window.innerWidth, height: window.innerHeight };
    var it = edItem(), el = ed.el, w = Math.min(360, window.innerWidth - 16), left = r.right - w - 10;
    pn = pn || B.panes.filter(function (q) { return !q.el.hidden && q.page() && q.page().id === ed.pid; })[0];
    if (it && pn) {   // on the side away from the object
      var c = pn.toScreen(it.x + it.w / 2, it.y + it.h / 2), pr = pn.el.getBoundingClientRect();
      if (pr.left + c.x > r.left + r.width / 2) left = r.left + 10;
    }
    el.style.width = w + 'px'; el.style.left = Math.max(8, left) + 'px'; el.style.top = (r.top + 58) + 'px';
    el.style.maxHeight = Math.max(200, r.height - 70) + 'px';
  }
  function refreshEditor(force) {
    if (!ed) return;
    var p = B.byId[ed.pid], it = edItem();
    if (!p || !it || B.pages.indexOf(p) < 0 && !p.isWork) { closeEditor(); return; }
    if (force || p.ver !== ed.ver) {   // changed elsewhere (undo, a tap): start again from the page as it is
      if (ed.el.contains(document.activeElement) && document.activeElement.tagName === 'INPUT' && !force) return;
      ed.before = B.snap(p); ed.ver = p.ver; buildEditor();
    }
  }

  var esc = function (t) { return B.esc(String(t == null ? '' : t)); };
  function seg(a, cur, list) { return list.map(function (o) { return '<button type="button" class="opt" data-a="' + a + '" data-v="' + o[0] + '" aria-pressed="' + (String(cur) === String(o[0])) + '">' + o[1] + '</button>'; }).join(''); }
  function stepper(a, n, label, extra) {
    return '<div class="mn-step" role="group" aria-label="' + label + '"><span>' + label + '</span><button type="button" class="opt" data-a="' + a + '" data-v="-1"' + (extra || '') + ' aria-label="Fewer">−</button><b>' + n + '</b><button type="button" class="opt" data-a="' + a + '" data-v="1"' + (extra || '') + ' aria-label="More">+</button></div>';
  }
  function buildEditor() {
    var it = edItem(); if (!it) return;
    var h = '<div class="mn-edhead"><h3>' + esc(nameOf(it).charAt(0).toUpperCase() + nameOf(it).slice(1)) + '</h3><button type="button" class="opt" data-a="done">Done</button></div>';
    if (it.m === 'bar') {
      h += '<div class="row">' + seg('rows', it.rows.length, [[1, 'One bar'], [2, 'Two bars'], [3, 'Three bars']]) + '</div>';
      h += '<label class="mn-f">Label above, with a brace<input class="mn-in" data-f="above" value="' + esc(it.above) + '" placeholder="e.g. 120"></label>';
      it.rows.forEach(function (r, ri) {
        h += '<div class="mn-block">';
        if (it.rows.length > 1) h += '<label class="mn-f">Name of bar ' + (ri + 1) + '<input class="mn-in" data-f="name" data-r="' + ri + '" value="' + esc(r.name) + '"></label>';
        h += '<div class="row">' + stepper('parts', r.parts.length, 'Parts', ' data-r="' + ri + '"') +
          '<button type="button" class="opt" data-a="eq" data-r="' + ri + '" aria-pressed="' + !!r.eq + '">Equal parts</button></div>';
        h += '<div class="mn-parts">';
        r.parts.forEach(function (pt, pi) {
          h += '<div class="mn-part"><input class="mn-in" data-f="label" data-r="' + ri + '" data-p="' + pi + '" value="' + esc(pt.label) + '" placeholder="Part ' + (pi + 1) + '" aria-label="Label of part ' + (pi + 1) + '">' +
            (r.eq ? '' : '<input class="mn-in num" type="number" min="0.1" step="0.5" inputmode="decimal" data-f="size" data-r="' + ri + '" data-p="' + pi + '" value="' + esc(pt.size) + '" aria-label="Length of part ' + (pi + 1) + '" title="Length">') +
            '<button type="button" class="opt mn-sh" data-a="shade" data-r="' + ri + '" data-p="' + pi + '" aria-label="Shading: ' + SHADE_NAME[pt.shade || 0] + '" title="Shading"><i style="background:' + (SHADE[pt.shade || 0] || 'transparent') + '"></i></button></div>';
        });
        h += '</div></div>';
      });
      h += '<label class="mn-f">Label below, with a brace<input class="mn-in" data-f="below" value="' + esc(it.below) + '" placeholder="e.g. 60"></label>';
      h += '<p class="tray-note">Type 3/4 for a fraction. Turn off "Equal parts" to give each part its own length. The square button shades a part.</p>';
    } else if (it.m === 'ratio') {
      var nc = it.heads.length;
      h += '<div class="mn-table" style="grid-template-columns:repeat(' + nc + ',1fr)">';
      it.heads.forEach(function (t, c) { h += '<input class="mn-in head" data-f="head" data-c="' + c + '" value="' + esc(t) + '" aria-label="Heading ' + (c + 1) + '">'; });
      it.cells.forEach(function (row, r) { row.forEach(function (t, c) { h += '<input class="mn-in" data-f="cell" data-r="' + r + '" data-c="' + c + '" value="' + esc(t) + '" inputmode="decimal" aria-label="Row ' + (r + 1) + ', column ' + (c + 1) + '">'; }); });
      h += '</div><div class="row">' + stepper('rrows', it.cells.length, 'Rows') + stepper('rcols', nc, 'Columns') + '</div>';
      h += '<p class="tray-note">Leave a box empty for the class to fill in. You can write on the table with the pen too.</p>';
    } else if (it.m === 'frame') {
      h += '<div class="row">' + seg('cols', it.cols, [[5, 'Five across'], [10, 'Ten across']]) + '</div>';
      h += '<div class="row">' + stepper('frows', it.rows, 'Rows') + '</div>';
      h += '<div class="row"><button type="button" class="opt wide" data-a="clear">Take all the counters off</button></div>';
      h += '<p class="tray-note">With the Pointer, tap a square: a red counter, then yellow (with a ring), then empty.</p>';
    } else if (it.m === 'frac') {
      h += '<h3>Rows to show</h3><div class="mn-dens">';
      for (var d = 1; d <= 12; d++) h += '<button type="button" class="opt" data-a="den" data-v="' + d + '" aria-pressed="' + (it.dens.indexOf(d) >= 0) + '" aria-label="' + (d === 1 ? 'One whole' : 'Parts of ' + d) + '">' + (d === 1 ? '1' : '1/' + d) + '</button>';
      h += '</div><h3>Labels</h3><div class="row">' + seg('show', it.show, [['frac', 'Fractions'], ['dec', 'Decimals'], ['pct', 'Percentages'], ['none', 'None']]) + '</div>';
      h += '<div class="row" style="margin-top:8px"><button type="button" class="opt wide" data-a="clear">Clear the shading</button></div>';
      h += '<p class="tray-note">With the Pointer, tap a part to shade it; tap again to clear it. "…" means the decimal goes on.</p>';
    } else if (it.m === 'hundred') {
      h += '<div class="row">' + seg('blank', it.blank ? 1 : 0, [[0, 'Numbers 1 to 100'], [1, 'Blank']]) + '</div>';
      h += '<div class="row" style="margin-top:8px"><button type="button" class="opt wide" data-a="clear">Clear the shading</button></div>';
      h += '<p class="tray-note">With the Pointer, tap a square: blue, then orange with stripes, then clear.</p>';
    } else if (it.m === 'pvchart') {
      h += '<h3>From</h3><div class="row">' + seg('hi', it.hi, [[3, 'Thousands'], [2, 'Hundreds'], [1, 'Tens'], [0, 'Ones']]) + '</div>';
      h += '<h3>To</h3><div class="row">' + seg('lo', it.lo, [[0, 'Ones'], [-1, 'Tenths'], [-2, 'Hundredths']]) + '</div>';
      h += '<p class="tray-note">Drag place value counters onto the chart. With the Pointer, drag a counter to pull out another.</p>';
    }
    ed.el.innerHTML = h;
  }

  // changing the object: fn mutates it; the size grows or shrinks with its rows and columns
  function change(fn, rebuild) {
    var it = edItem(); if (!it) { closeEditor(); return; }
    var d0 = dims(it);
    fn(it);
    var d1 = dims(it);
    if (d1[0] !== d0[0]) it.w = it.w / d0[0] * d1[0];
    if (d1[1] !== d0[1]) it.h = it.h / d0[1] * d1[1];
    B.render();
    if (rebuild) { commit(); buildEditor(); }
  }
  function onInput(e) {
    var t = e.target, f = t.dataset.f; if (!f) return;
    var r = Number(t.dataset.r), pi = Number(t.dataset.p), c = Number(t.dataset.c), v = t.value;
    change(function (it) {
      if (f === 'above' || f === 'below') it[f] = v;
      else if (f === 'name') it.rows[r].name = v;
      else if (f === 'label') it.rows[r].parts[pi].label = v;
      else if (f === 'size') { var n = parseFloat(v); if (n > 0) it.rows[r].parts[pi].size = Math.min(100, n); }
      else if (f === 'head') it.heads[c] = v;
      else if (f === 'cell') it.cells[r][c] = v;
    });
  }
  function onChange(e) { if (e.target.dataset.f) { commit(); } }
  function onClick(e) {
    var b = e.target.closest('[data-a]'); if (!b) return;
    var a = b.dataset.a, v = b.dataset.v, r = Number(b.dataset.r), pi = Number(b.dataset.p);
    if (a === 'done') { closeEditor(); return; }
    change(function (it) {
      switch (a) {
        case 'rows': {
          var n = Number(v);
          while (it.rows.length < n) it.rows.push({ name: '', eq: true, parts: equalParts(it.rows[it.rows.length - 1].parts.length) });
          it.rows.length = n; break;
        }
        case 'parts': {
          var row = it.rows[r], k = Math.max(1, Math.min(12, row.parts.length + Number(v)));
          while (row.parts.length < k) row.parts.push(part('', row.eq ? 1 : (row.parts[row.parts.length - 1] || {}).size || 1));
          row.parts.length = k; break;
        }
        case 'eq': { var rw = it.rows[r]; rw.eq = !rw.eq; if (rw.eq) rw.parts.forEach(function (p) { p.size = 1; }); break; }
        case 'shade': { var pt = it.rows[r].parts[pi]; pt.shade = ((pt.shade || 0) + 1) % 3; break; }
        case 'rrows': {
          var nr = Math.max(1, Math.min(12, it.cells.length + Number(v)));
          while (it.cells.length < nr) it.cells.push(it.heads.map(function () { return ''; }));
          it.cells.length = nr; break;
        }
        case 'rcols': {
          var nc = Math.max(1, Math.min(6, it.heads.length + Number(v)));
          while (it.heads.length < nc) { it.heads.push(''); it.cells.forEach(function (row2) { row2.push(''); }); }
          it.heads.length = nc; it.cells.forEach(function (row3) { row3.length = nc; }); break;
        }
        case 'cols': { var oc = it.cols, ncs = Number(v); if (oc === ncs) break; var old = it.cells || '', out = ''; for (var y = 0; y < it.rows; y++) for (var x = 0; x < ncs; x++) out += x < oc ? (old.charAt(y * oc + x) || '0') : '0'; it.cols = ncs; it.cells = out; break; }
        case 'frows': { var fr = Math.max(1, Math.min(10, it.rows + Number(v))); it.cells = (it.cells || '').slice(0, fr * it.cols); it.rows = fr; break; }
        case 'clear': if (it.m === 'frac') it.sh = it.dens.map(function () { return ''; }); else it.cells = ''; break;
        case 'den': {
          var d = Number(v), at = it.dens.indexOf(d), shBy = {};
          it.dens.forEach(function (dd, i) { shBy[dd] = (it.sh || [])[i] || ''; });
          if (at >= 0) { if (it.dens.length > 1) it.dens.splice(at, 1); } else { it.dens.push(d); it.dens.sort(function (x, y2) { return x - y2; }); }
          it.sh = it.dens.map(function (dd) { return shBy[dd] || ''; }); break;
        }
        case 'show': it.show = v; break;
        case 'blank': it.blank = v === '1'; break;
        case 'hi': it.hi = Number(v); if (it.lo > it.hi) it.lo = it.hi; break;
        case 'lo': it.lo = Number(v); if (it.hi < it.lo) it.hi = it.lo; break;
      }
    }, true);
  }

  B.on('change', function () { syncSelected(); if (ed) refreshEditor(false); });
  B.on('page', function () { if (ed) { var p = B.byId[ed.pid]; if (!p || (B.page() !== p && B.page().work !== p.id)) closeEditor(); } });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && ed) closeEditor(); });
  window.addEventListener('resize', function () { if (ed) placeEditor(); });

  window.DNEPBoardManip = { render: render, make: make, close: closeEditor };
})();
