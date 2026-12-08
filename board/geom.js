/* DNEP Board (stage 1, 7 Dec 2026): drawing and geometry that does not need the page.
 * Everything here works in page units: CSS pixels at 96 dpi, the same units the loaders give a page's width and height.
 *   - ink: smoothing a stroke when the pen lifts, drawing it with or without pressure, finding what a point touches
 *   - shapes: the outline of every shape the Shapes tool draws, in its own box (0,0)-(w,h)
 *   - paper: the backgrounds of blank pages (white, cream, squares, dots, lines, graph paper, dark)
 * Made-up data only in the tests that use it. */
(function () {
  'use strict';
  var CM = 96 / 2.54;   // one centimetre in page units

  /* ---------- ink ---------- */
  // pts is flat: [x, y, pressure, x, y, pressure, ...]
  function smooth(pts) {
    var n = pts.length / 3;
    if (n < 3) return pts.slice();
    // drop points closer than half a unit to the last kept one, then two passes of a 3-point average (ends stay put)
    var a = [pts[0], pts[1], pts[2]];
    for (var i = 1; i < n; i++) {
      var x = pts[i * 3], y = pts[i * 3 + 1], lx = a[a.length - 3], ly = a[a.length - 2];
      if (i === n - 1 || Math.hypot(x - lx, y - ly) >= 0.5) a.push(x, y, pts[i * 3 + 2]);
    }
    for (var pass = 0; pass < 2; pass++) {
      var m = a.length / 3, b = a.slice();
      for (var j = 1; j < m - 1; j++) {
        for (var k = 0; k < 3; k++) b[j * 3 + k] = (a[(j - 1) * 3 + k] + 2 * a[j * 3 + k] + a[(j + 1) * 3 + k]) / 4;
      }
      a = b;
    }
    return a.map(function (v) { return Math.round(v * 100) / 100; });
  }

  // width of the pen at a point: pressure from a stylus, constant (0.5) from a mouse or a finger
  function penWidth(size, p) { return size * (0.35 + 1.3 * p); }
  function constantPressure(pts) {
    for (var i = 5; i < pts.length; i += 3) if (Math.abs(pts[i] - pts[2]) > 0.02) return false;
    return true;
  }

  // draws a stroke object {pts, size, color, tool} into ctx (already transformed to page units)
  function drawStroke(ctx, s, alphaMul) {
    var pts = s.pts, n = pts.length / 3;
    if (!n) return;
    ctx.save();
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.strokeStyle = s.color; ctx.fillStyle = s.color;
    var alpha = alphaMul == null ? 1 : alphaMul;
    if (s.tool === 'hl') {
      ctx.globalAlpha = 0.42 * alpha;
      ctx.globalCompositeOperation = s.dark ? 'screen' : 'multiply';
      ctx.lineCap = s.flat ? 'butt' : 'round';
      pathThrough(ctx, pts); ctx.lineWidth = s.size; ctx.stroke();
      ctx.restore(); return;
    }
    ctx.globalAlpha = alpha;
    if (n === 1) { ctx.beginPath(); ctx.arc(pts[0], pts[1], penWidth(s.size, pts[2]) / 2, 0, Math.PI * 2); ctx.fill(); ctx.restore(); return; }
    if (constantPressure(pts)) {
      pathThrough(ctx, pts); ctx.lineWidth = penWidth(s.size, pts[2]); ctx.stroke();
    } else {
      // pressure: short curved pieces, each as wide as the pressure at its middle
      var px = pts[0], py = pts[1];
      for (var i = 1; i < n; i++) {
        var x = pts[i * 3], y = pts[i * 3 + 1], p = pts[i * 3 + 2], pp = pts[(i - 1) * 3 + 2];
        var mx = i < n - 1 ? (x + pts[(i + 1) * 3]) / 2 : x, my = i < n - 1 ? (y + pts[(i + 1) * 3 + 1]) / 2 : y;
        ctx.beginPath(); ctx.moveTo(px, py); ctx.quadraticCurveTo(x, y, mx, my);
        ctx.lineWidth = penWidth(s.size, (p + pp) / 2); ctx.stroke();
        px = mx; py = my;
      }
    }
    ctx.restore();
  }
  function pathThrough(ctx, pts) {
    var n = pts.length / 3;
    ctx.beginPath(); ctx.moveTo(pts[0], pts[1]);
    if (n === 2) { ctx.lineTo(pts[3], pts[4]); return; }
    for (var i = 1; i < n - 1; i++) {
      var x = pts[i * 3], y = pts[i * 3 + 1];
      ctx.quadraticCurveTo(x, y, (x + pts[(i + 1) * 3]) / 2, (y + pts[(i + 1) * 3 + 1]) / 2);
    }
    ctx.lineTo(pts[(n - 1) * 3], pts[(n - 1) * 3 + 1]);
  }

  // a highlighter stroke drawn roughly straight and roughly level becomes a level bar
  function snapLevel(pts) {
    var n = pts.length / 3;
    if (n < 2) return null;
    var x0 = pts[0], y0 = pts[1], x1 = pts[(n - 1) * 3], y1 = pts[(n - 1) * 3 + 1], len = Math.hypot(x1 - x0, y1 - y0);
    if (len < 30) return null;
    if (Math.abs(y1 - y0) / Math.abs(x1 - x0 || 1e-6) > Math.tan(12 * Math.PI / 180)) return null;
    var minX = Infinity, maxX = -Infinity, sumY = 0, dev = 0;
    for (var i = 0; i < n; i++) {
      var x = pts[i * 3], y = pts[i * 3 + 1];
      minX = Math.min(minX, x); maxX = Math.max(maxX, x); sumY += y;
      dev = Math.max(dev, distToSeg(x, y, x0, y0, x1, y1));
    }
    if (dev > Math.max(8, len * 0.06)) return null;
    var my = sumY / n;
    return [minX, my, 0.5, maxX, my, 0.5];
  }

  function distToSeg(px, py, ax, ay, bx, by) {
    var dx = bx - ax, dy = by - ay, l = dx * dx + dy * dy, t = l ? ((px - ax) * dx + (py - ay) * dy) / l : 0;
    t = Math.max(0, Math.min(1, t));
    return Math.hypot(px - ax - t * dx, py - ay - t * dy);
  }
  function strokeHit(s, x, y, r) {
    var pts = s.pts, n = pts.length / 3, w = (s.tool === 'hl' ? s.size : penWidth(s.size, 1)) / 2 + r;
    if (n === 1) return Math.hypot(x - pts[0], y - pts[1]) <= w;
    for (var i = 1; i < n; i++) if (distToSeg(x, y, pts[(i - 1) * 3], pts[(i - 1) * 3 + 1], pts[i * 3], pts[i * 3 + 1]) <= w) return true;
    return false;
  }
  // the area eraser: the parts of a stroke outside a circle (null when nothing was removed)
  function eraseArea(s, x, y, r) {
    var pts = s.pts, n = pts.length / 3, pieces = [], cur = [], hit = false;
    for (var i = 0; i < n; i++) {
      var px = pts[i * 3], py = pts[i * 3 + 1];
      if (Math.hypot(px - x, py - y) <= r + s.size / 2) { hit = true; if (cur.length) pieces.push(cur); cur = []; }
      else cur.push(px, py, pts[i * 3 + 2]);
    }
    if (!hit) return null;
    if (cur.length) pieces.push(cur);
    return pieces;
  }
  function ptsBox(pts) {
    var x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (var i = 0; i < pts.length; i += 3) { x0 = Math.min(x0, pts[i]); y0 = Math.min(y0, pts[i + 1]); x1 = Math.max(x1, pts[i]); y1 = Math.max(y1, pts[i + 1]); }
    return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
  }

  /* ---------- shapes ---------- */
  var LINES = { line: 1, arrow: 1, darrow: 1 };
  function polyPoints(kind, w, h, sides) {
    switch (kind) {
      case 'triangle': return [[w / 2, 0], [w, h], [0, h]];
      case 'rtriangle': return [[0, 0], [0, h], [w, h]];
      case 'para': return [[w * 0.25, 0], [w, 0], [w * 0.75, h], [0, h]];
      case 'polygon': {
        var n = Math.max(3, Math.min(12, sides || 6)), out = [];
        for (var i = 0; i < n; i++) { var a = -Math.PI / 2 + i * 2 * Math.PI / n; out.push([w / 2 + Math.cos(a) * w / 2, h / 2 + Math.sin(a) * h / 2]); }
        return out;
      }
      case 'star': {
        var k = Math.max(4, Math.min(12, sides || 5)), o = [];
        for (var j = 0; j < k * 2; j++) { var b = -Math.PI / 2 + j * Math.PI / k, r = j % 2 ? 0.42 : 1; o.push([w / 2 + Math.cos(b) * w / 2 * r, h / 2 + Math.sin(b) * h / 2 * r]); }
        return o;
      }
    }
    return null;
  }
  // a box shape {kind, w, h, sides, stroke, fill, lw} drawn at its own origin
  function drawShape(ctx, s) {
    ctx.save();
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.lineWidth = s.lw; ctx.strokeStyle = s.stroke;
    ctx.beginPath();
    if (s.kind === 'rect') ctx.rect(0, 0, s.w, s.h);
    else if (s.kind === 'ellipse') ctx.ellipse(s.w / 2, s.h / 2, Math.abs(s.w / 2), Math.abs(s.h / 2), 0, 0, Math.PI * 2);
    else {
      var p = polyPoints(s.kind, s.w, s.h, s.sides) || [];
      p.forEach(function (q, i) { if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); });
      ctx.closePath();
    }
    if (s.fill && s.fill !== 'none') {
      ctx.fillStyle = s.fillColor || s.stroke;
      ctx.globalAlpha = s.fill === 'light' ? 0.22 : 1;
      ctx.fill(); ctx.globalAlpha = 1;
    }
    ctx.stroke();
    if (s.kind === 'rtriangle' && Math.min(Math.abs(s.w), Math.abs(s.h)) > 30) {   // the right-angle mark
      var m = Math.min(18, Math.abs(s.w) / 5, Math.abs(s.h) / 5);
      ctx.lineWidth = Math.max(1, s.lw * 0.6);
      ctx.beginPath(); ctx.moveTo(0, s.h - m); ctx.lineTo(m, s.h - m); ctx.lineTo(m, s.h); ctx.stroke();
    }
    ctx.restore();
  }
  // a line shape {kind: line|arrow|darrow, pts:[x1,y1,x2,y2], stroke, lw} in page units
  function drawLine(ctx, s) {
    var p = s.pts;
    ctx.save();
    ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = s.stroke; ctx.fillStyle = s.stroke; ctx.lineWidth = s.lw;
    ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[2], p[3]); ctx.stroke();
    var head = function (fx, fy, tx, ty) {
      var a = Math.atan2(ty - fy, tx - fx), L = Math.max(12, s.lw * 4), sp = 0.45;
      ctx.beginPath(); ctx.moveTo(tx, ty);
      ctx.lineTo(tx - L * Math.cos(a - sp), ty - L * Math.sin(a - sp));
      ctx.lineTo(tx - L * Math.cos(a + sp), ty - L * Math.sin(a + sp));
      ctx.closePath(); ctx.fill();
    };
    if (s.kind === 'arrow' || s.kind === 'darrow') head(p[0], p[1], p[2], p[3]);
    if (s.kind === 'darrow') head(p[2], p[3], p[0], p[1]);
    ctx.restore();
  }

  /* ---------- text ---------- */
  var FONT = '"IBM Plex Sans", "Segoe UI", system-ui, -apple-system, sans-serif';
  function textFont(t) { return (t.bold ? '700 ' : '400 ') + t.size + 'px ' + FONT; }
  function measureText(ctx, t) {
    ctx.save(); ctx.font = textFont(t);
    var lines = String(t.text).split('\n'), w = 0;
    lines.forEach(function (l) { w = Math.max(w, ctx.measureText(l || ' ').width); });
    ctx.restore();
    return { w: Math.ceil(w) + 4, h: Math.ceil(lines.length * t.size * 1.25) + 4, lines: lines };
  }
  function drawText(ctx, t) {
    ctx.save(); ctx.font = textFont(t); ctx.fillStyle = t.color; ctx.textBaseline = 'top';
    String(t.text).split('\n').forEach(function (l, i) { ctx.fillText(l, 2, 2 + i * t.size * 1.25 + t.size * 0.1); });
    ctx.restore();
  }

  /* ---------- paper for blank pages ---------- */
  var PAPERS = {
    white: { label: 'White', fill: '#ffffff' },
    cream: { label: 'Cream', fill: '#FBF5E1' },
    squares: { label: 'Squares (1 cm)', fill: '#ffffff' },
    dots: { label: 'Dots', fill: '#ffffff' },
    lines: { label: 'Lines', fill: '#ffffff' },
    graph: { label: 'Graph paper', fill: '#ffffff' },
    dark: { label: 'Dark', fill: '#1B2A22', dark: true }
  };
  function drawPaper(ctx, kind, w, h, scale) {
    var P = PAPERS[kind] || PAPERS.white, hair = 1 / scale;
    ctx.fillStyle = P.fill; ctx.fillRect(0, 0, w, h);
    var grid = function (step, color, lw) {
      ctx.beginPath();
      for (var x = step; x < w; x += step) { ctx.moveTo(x, 0); ctx.lineTo(x, h); }
      for (var y = step; y < h; y += step) { ctx.moveTo(0, y); ctx.lineTo(w, y); }
      ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.stroke();
    };
    if (kind === 'squares') grid(CM, '#A9C4D6', Math.max(hair, 0.8));
    else if (kind === 'graph') { if (CM * 0.2 * scale > 3) grid(CM * 0.2, '#CFE3D3', Math.max(hair, 0.5)); grid(CM, '#7FB08B', Math.max(hair, 1)); }
    else if (kind === 'dots') {
      ctx.fillStyle = '#7d8a83';
      for (var x = CM; x < w; x += CM) for (var y = CM; y < h; y += CM) { ctx.beginPath(); ctx.arc(x, y, 1.6, 0, Math.PI * 2); ctx.fill(); }
    } else if (kind === 'lines') {
      ctx.beginPath();
      for (var ly = CM * 1.5; ly < h; ly += CM) { ctx.moveTo(0, ly); ctx.lineTo(w, ly); }
      ctx.strokeStyle = '#A9C4D6'; ctx.lineWidth = Math.max(hair, 0.8); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(CM * 2.5, 0); ctx.lineTo(CM * 2.5, h); ctx.strokeStyle = '#E3A1A1'; ctx.stroke();
    }
  }

  /* ---------- transforms ---------- */
  function rotPt(x, y, cx, cy, a) {
    var c = Math.cos(a), s = Math.sin(a), dx = x - cx, dy = y - cy;
    return [cx + dx * c - dy * s, cy + dx * s + dy * c];
  }

  window.DNEPBoardGeom = {
    CM: CM, smooth: smooth, penWidth: penWidth, drawStroke: drawStroke, snapLevel: snapLevel, strokeHit: strokeHit,
    eraseArea: eraseArea, ptsBox: ptsBox, distToSeg: distToSeg, LINES: LINES, drawShape: drawShape, drawLine: drawLine,
    polyPoints: polyPoints, FONT: FONT, textFont: textFont, measureText: measureText, drawText: drawText,
    PAPERS: PAPERS, drawPaper: drawPaper, rotPt: rotPt
  };
})();
