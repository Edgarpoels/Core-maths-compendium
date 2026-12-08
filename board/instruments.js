/* DNEP Board (stage 2, 8 Dec 2026): the geometry instruments. A 30 cm ruler, 180° and 360° protractors, two set squares,
 * a compass and an angle measurer float above the page like clear plastic on a desk. They are not items on the page:
 * they are drawn on the live layer (B.liveExtras), kept per page id in memory and in localStorage
 * ('dnep-board-instr'), never in undo, and never printed. What they make (a compass arc, a protractor arm, an angle's
 * arc and label) is ordinary ink, added through B.edit, so it undoes, saves and prints like any other ink.
 *
 * Everything is at true size on a printed page: 1 cm = 96 / 2.54 = 37.795 page units.
 * Input: B.preDown takes the pointer when it lands on an instrument (a finger always moves it; a pen or the mouse with
 * the pen or highlighter near a straight edge draws instead), B.inkSnap makes that ink follow the edge, and B.hover
 * shows where an edge will catch the pen. */
(function () {
  'use strict';
  var B = window.DNEPBoard, G = window.DNEPBoardGeom;
  if (!B || !G) return;

  var CM = 96 / 2.54, MM = CM / 10, PI = Math.PI;
  var LSKEY = 'dnep-board-instr', EDGE_PX = 14;
  var FONT = G.FONT || '"IBM Plex Sans", "Segoe UI", system-ui, sans-serif';
  // clear plastic: a pale plate you can see through, dark marks, readable on white paper and on the dark paper
  var darkNow = false, PLATE_DARK = 'rgba(214,234,244,0.84)';
  var PLATE = 'rgba(214,234,244,0.58)', PLATE_EDGE = '#22404F', MARK = '#13232B', INNER = '#005A8C';
  var BLUE = '#0072B2', VERM = '#D55E00', CHROME = '#12201a', CHROME_EDGE = '#34503f', AMBER = '#E0B23E';

  var rad = function (d) { return d * PI / 180; };
  var deg = function (r) { return r * 180 / PI; };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var norm360 = function (d) { d = d % 360; return d < 0 ? d + 360 : d; };
  var angDiff = function (a, b) { var d = (a - b) % (2 * PI); if (d > PI) d -= 2 * PI; if (d < -PI) d += 2 * PI; return d; };
  var r2 = function (v) { return Math.round(v * 100) / 100; };
  var fmtCm = function (u) { return (Math.round(u / MM) / 10).toFixed(1) + ' cm'; };

  /* ---------- what is kept: { v, radius (cm), pages: { pageId: { t, list: [instrument] } } } ---------- */
  var S = { v: 1, radius: 5, pages: {} };
  try { var kept = JSON.parse(localStorage.getItem(LSKEY) || 'null'); if (kept && kept.pages) S = { v: 1, radius: Number(kept.radius) || 5, pages: kept.pages }; } catch (e) {}
  var saveT = 0;
  function save() {
    clearTimeout(saveT);
    saveT = setTimeout(function () {
      // keep the 80 most recently used pages; empty pages are dropped
      var ids = Object.keys(S.pages).filter(function (k) { var e = S.pages[k]; return e && e.list && e.list.length; });
      ids.sort(function (a, b) { return S.pages[b].t - S.pages[a].t; });
      var pages = {}; ids.slice(0, 80).forEach(function (k) { pages[k] = S.pages[k]; });
      S.pages = pages;
      try { localStorage.setItem(LSKEY, JSON.stringify(S)); } catch (e) {}
    }, 300);
  }
  function listOf(pid, make) {
    var e = S.pages[pid];
    if (!e && make) e = S.pages[pid] = { t: Date.now(), list: [] };
    return e ? e.list : [];
  }
  function touch(pid) { if (S.pages[pid]) S.pages[pid].t = Date.now(); }
  var activeId = null;   // the instrument last handled: it shows its buttons
  var drag = null;       // what is being dragged now, for readouts: { I, what, ... }
  var snap = null;       // the pen following an edge: { pn, e, off, t0, t }
  var hoverEdge = null;  // { pn, e } the edge that would catch the pen

  /* ---------- an instrument's own frame: (x, y) is its origin on the page, rot in degrees clockwise ---------- */
  function toLocal(I, p) {
    var a = -rad(I.rot || 0), dx = p.x - I.x, dy = p.y - I.y;
    return { x: dx * Math.cos(a) - dy * Math.sin(a), y: dx * Math.sin(a) + dy * Math.cos(a) };
  }
  function toPage(I, lx, ly) {
    var a = rad(I.rot || 0);
    return { x: I.x + lx * Math.cos(a) - ly * Math.sin(a), y: I.y + lx * Math.sin(a) + ly * Math.cos(a) };
  }
  function inPoly(poly, x, y) {
    var inside = false;
    for (var i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      var xi = poly[i][0], yi = poly[i][1], xj = poly[j][0], yj = poly[j][1];
      if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) inside = !inside;
    }
    return inside;
  }
  // a convex polygon moved in by d on every side
  function inset(poly, d) {
    var n = poly.length, cx = 0, cy = 0, lines = [];
    poly.forEach(function (p) { cx += p[0] / n; cy += p[1] / n; });
    for (var i = 0; i < n; i++) {
      var a = poly[i], b = poly[(i + 1) % n], ux = b[0] - a[0], uy = b[1] - a[1], l = Math.hypot(ux, uy);
      ux /= l; uy /= l;
      var nx = -uy, ny = ux; if (nx * (cx - a[0]) + ny * (cy - a[1]) < 0) { nx = -nx; ny = -ny; }
      lines.push({ px: a[0] + nx * d, py: a[1] + ny * d, ux: ux, uy: uy });
    }
    return lines.map(function (L, i) {
      var M = lines[(i + n - 1) % n], den = M.ux * L.uy - M.uy * L.ux;
      var t = ((L.px - M.px) * L.uy - (L.py - M.py) * L.ux) / den;
      return [M.px + M.ux * t, M.py + M.uy * t];
    });
  }
  // the point along a corner's bisector that is `dist` from both sides
  function cornerPt(poly, i, dist) {
    var P = poly[i], A = poly[(i + 1) % poly.length], C = poly[(i + poly.length - 1) % poly.length];
    var ax = A[0] - P[0], ay = A[1] - P[1], la = Math.hypot(ax, ay), cx = C[0] - P[0], cy = C[1] - P[1], lc = Math.hypot(cx, cy);
    ax /= la; ay /= la; cx /= lc; cy /= lc;
    var bx = ax + cx, by = ay + cy, lb = Math.hypot(bx, by), half = Math.acos(clamp(ax * cx + ay * cy, -1, 1)) / 2;
    var d = dist / Math.sin(half);
    return { x: P[0] + bx / lb * d, y: P[1] + by / lb * d };
  }
  function rrect(ctx, x, y, w, h, r) {
    ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.arcTo(x + w, y, x + w, y + r, r); ctx.lineTo(x + w, y + h - r);
    ctx.arcTo(x + w, y + h, x + w - r, y + h, r); ctx.lineTo(x + r, y + h); ctx.arcTo(x, y + h, x, y + h - r, r);
    ctx.lineTo(x, y + r); ctx.arcTo(x, y, x + r, y, r); ctx.closePath();
  }
  function plate(ctx, z, path) {
    ctx.beginPath(); path();
    ctx.fillStyle = darkNow ? PLATE_DARK : PLATE; ctx.fill('evenodd');
    ctx.lineJoin = 'round'; ctx.lineWidth = 1.6 / z; ctx.strokeStyle = PLATE_EDGE; ctx.stroke();
  }
  function font(px, weight) { return (weight || 500) + ' ' + px + 'px ' + FONT; }
  // a scale of mm ticks along a line from (0,0) in direction u, ticks pointing along v (both unit vectors, local units)
  function ticks(ctx, z, from, count, ux, uy, vx, vy, lens) {
    var showMm = MM * z > 2.4;
    ctx.strokeStyle = MARK;
    for (var pass = 0; pass < 3; pass++) {
      ctx.beginPath();
      for (var i = from; i <= count; i++) {
        var kind = i % 10 === 0 ? 2 : i % 5 === 0 ? 1 : 0;
        if (kind !== pass || (kind === 0 && !showMm)) continue;
        var x = ux * i * MM, y = uy * i * MM, L = lens[kind];
        ctx.moveTo(x, y); ctx.lineTo(x + vx * L, y + vy * L);
      }
      ctx.lineWidth = (pass === 2 ? 1.5 : 1) / z; ctx.stroke();
    }
  }

  /* ---------- the instruments ---------- */
  var RUL = { L: 30 * CM + 1.2 * CM, W: 3.2 * CM, M: 0.6 * CM };
  var PR = 7.5 * CM, PSTRIP = 1.1 * CM;
  var SQ = {
    sq45: [[0, 0], [11 * CM, 0], [0, -11 * CM]],
    sq60: [[0, 0], [8 * CM * Math.sqrt(3), 0], [0, -8 * CM]]
  };
  var SQ_BAND = 2.2 * CM;
  var SQ_IN = { sq45: inset(SQ.sq45, SQ_BAND), sq60: inset(SQ.sq60, SQ_BAND) };

  var K = {};
  K.ruler = {
    label: 'Ruler (30 cm)', short: 'the ruler',
    body: function (I, x, y) { return Math.abs(x) <= RUL.L / 2 && Math.abs(y) <= RUL.W / 2; },
    edges: function () { var a = RUL.L / 2, b = RUL.W / 2; return [[-a, -b, a, -b], [-a, b, a, b]]; },
    pivot: function () { return { x: -RUL.L / 2 + RUL.M, y: -RUL.W / 2 }; },
    handles: function (I, z) { var a = RUL.L / 2, b = RUL.W / 2, k = 27 / z; return [{ n: 'close', x: -a + k, y: b - k }, { n: 'turn', x: a - k, y: b - k }]; },
    draw: function (ctx, I, z) {
      var L = RUL.L, W = RUL.W, x0 = -L / 2, y0 = -W / 2, zx = x0 + RUL.M;
      plate(ctx, z, function () { rrect(ctx, x0, y0, L, W, 0.12 * CM); });
      ctx.save(); ctx.translate(zx, y0);
      ticks(ctx, z, 0, 300, 1, 0, 0, 1, [0.26 * CM, 0.42 * CM, 0.62 * CM]);
      ctx.fillStyle = MARK; ctx.textAlign = 'center'; ctx.textBaseline = 'top'; ctx.font = font(0.4 * CM, 600);
      for (var c = 0; c <= 30; c++) ctx.fillText(String(c), c * CM, 0.7 * CM);
      ctx.font = font(0.28 * CM, 500); ctx.textAlign = 'left'; ctx.fillText('cm', 0.16 * CM, 1.22 * CM);
      ctx.restore();
    }
  };
  function protractor(full) {
    return {
      label: full ? 'Protractor (360°)' : 'Protractor (180°)', short: full ? 'the 360° protractor' : 'the 180° protractor',
      body: function (I, x, y) {
        var r = Math.hypot(x, y);
        if (full) return r <= PR;
        return (y <= 0 && r <= PR) || (y >= 0 && y <= PSTRIP && Math.abs(x) <= PR);
      },
      // the pen draws freely on the scale (to mark a point), and follows the 180° protractor's straight bottom edge
      free: function (I, x, y, z) { var r = Math.hypot(x, y); return r >= PR - 1.35 * CM && r <= PR + 4 / z && (full || y <= 0); },
      edges: function () { return full ? [] : [[-PR, PSTRIP, PR, PSTRIP]]; },
      pivot: function () { return { x: 0, y: 0 }; },
      handles: function (I, z) {
        var e = PR + 1.2 * CM, out = [{ n: 'arm', x: Math.cos(rad(I.a)) * e, y: -Math.sin(rad(I.a)) * e }];
        if (full) {
          var d = PR + 28 / z;
          out.push({ n: 'close', x: Math.cos(rad(225)) * d, y: -Math.sin(rad(225)) * d }, { n: 'turn', x: Math.cos(rad(315)) * d, y: -Math.sin(rad(315)) * d });
        } else out.push({ n: 'close', x: -PR + 0.6 * CM, y: PSTRIP / 2 }, { n: 'turn', x: PR - 0.6 * CM, y: PSTRIP / 2 });
        return out;
      },
      draw: function (ctx, I, z) {
        var top = full ? 360 : 180;
        plate(ctx, z, function () {
          if (full) ctx.arc(0, 0, PR, 0, 2 * PI);
          else { ctx.moveTo(PR, 0); ctx.arc(0, 0, PR, 0, PI, true); ctx.lineTo(-PR, PSTRIP); ctx.lineTo(PR, PSTRIP); ctx.closePath(); }
        });
        // degree marks round the edge
        ctx.strokeStyle = MARK;
        for (var pass = 0; pass < 3; pass++) {
          ctx.beginPath();
          for (var d = 0; d < (full ? 360 : 181); d++) {
            var kind = d % 10 === 0 ? 2 : d % 5 === 0 ? 1 : 0; if (kind !== pass) continue;
            var len = [0.28, 0.45, 0.7][kind] * CM, c = Math.cos(rad(d)), s = -Math.sin(rad(d));
            ctx.moveTo(c * PR, s * PR); ctx.lineTo(c * (PR - len), s * (PR - len));
          }
          ctx.lineWidth = (pass === 2 ? 1.5 : 1) / z; ctx.stroke();
        }
        // the inner ring and the 10° guides inside it
        var rin = PR - 1.95 * CM;
        ctx.beginPath(); if (full) ctx.arc(0, 0, rin, 0, 2 * PI); else ctx.arc(0, 0, rin, 0, PI, true);
        for (var g = 0; g < top; g += 10) { if (!full && g === 0) continue; var gc = Math.cos(rad(g)), gs = -Math.sin(rad(g)); ctx.moveTo(gc * rin, gs * rin); ctx.lineTo(gc * (rin - 0.35 * CM), gs * (rin - 0.35 * CM)); }
        ctx.lineWidth = 1 / z; ctx.strokeStyle = 'rgba(19,35,43,.55)'; ctx.stroke();
        // the base line and the centre mark
        ctx.beginPath(); ctx.moveTo(-PR, 0); ctx.lineTo(PR, 0);
        if (full) { ctx.moveTo(0, -PR); ctx.lineTo(0, PR); } else { ctx.moveTo(0, 0); ctx.lineTo(0, -rin + 0.35 * CM); }
        ctx.lineWidth = 1 / z; ctx.strokeStyle = 'rgba(19,35,43,.5)'; ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-0.45 * CM, 0); ctx.lineTo(0.45 * CM, 0); ctx.moveTo(0, -0.45 * CM); ctx.lineTo(0, 0.45 * CM);
        ctx.lineWidth = 1.6 / z; ctx.strokeStyle = MARK; ctx.stroke();
        ctx.beginPath(); ctx.arc(0, 0, 0.16 * CM, 0, 2 * PI); ctx.lineWidth = 1.2 / z; ctx.stroke();
        // two scales: the outer one reads from the left (clockwise on the 360°), the inner one from the right
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        for (var n = 0; n < (full ? 360 : 181); n += 10) {
          var t = rad(n), outer = full ? (360 - n) % 360 : 180 - n;
          [[PR - 1.0 * CM, outer, MARK, 0.36], [PR - 1.55 * CM, n, INNER, 0.3]].forEach(function (L) {
            ctx.save(); ctx.translate(Math.cos(t) * L[0], -Math.sin(t) * L[0]); ctx.rotate(PI / 2 - t);
            ctx.font = font(L[3] * CM, 600); ctx.fillStyle = L[2]; ctx.fillText(String(L[1]), 0, 0); ctx.restore();
          });
        }
        // the measuring arm and the angle it makes with the right-hand base line
        var a = rad(I.a), e = PR + 1.2 * CM;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * e, -Math.sin(a) * e);
        ctx.lineWidth = 2.5 / z; ctx.strokeStyle = VERM; ctx.stroke();
        if (I.a > 0) {
          ctx.beginPath(); ctx.arc(0, 0, 1.3 * CM, 0, -a, true);
          ctx.lineWidth = 3 / z; ctx.stroke();
        }
      }
    };
  }
  K.p180 = protractor(false);
  K.p360 = protractor(true);
  function setSquare(kind) {
    var poly = SQ[kind], inner = SQ_IN[kind], is45 = kind === 'sq45';
    var legX = poly[1][0], legY = -poly[2][1];
    return {
      label: is45 ? 'Set square (45°)' : 'Set square (30° and 60°)', short: is45 ? 'the 45° set square' : 'the 30°–60° set square',
      body: function (I, x, y) { return inPoly(poly, x, y) && !inPoly(inner, x, y); },
      edges: function () { return poly.map(function (p, i) { var q = poly[(i + 1) % poly.length]; return [p[0], p[1], q[0], q[1]]; }); },
      pivot: function () { return { x: 0, y: 0 }; },
      // the round handles sit just beyond the two sharp corners, off the scale
      handles: function (I, z) {
        var out = function (i) { var P = poly[i], c = cornerPt(poly, i, 1), dx = P[0] - c.x, dy = P[1] - c.y, l = Math.hypot(dx, dy); return { x: P[0] + dx / l * 26 / z, y: P[1] + dy / l * 26 / z }; };
        var t = out(1), c = out(2);
        return [{ n: 'turn', x: t.x, y: t.y }, { n: 'close', x: c.x, y: c.y }];
      },
      draw: function (ctx, I, z) {
        plate(ctx, z, function () {
          poly.forEach(function (p, i) { if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.closePath();
          inner.forEach(function (p, i) { if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.closePath();
        });
        // the scales stop short of the angle labels in the sharp corners
        var c1 = cornerPt(poly, 1, 0.62 * CM), c2 = cornerPt(poly, 2, 0.62 * CM);
        var nx = Math.floor((c1.x - 0.85 * CM) / MM), ny = Math.floor((-c2.y - 0.75 * CM) / MM), lens = [0.24 * CM, 0.4 * CM, 0.58 * CM];
        ticks(ctx, z, 1, nx, 1, 0, 0, -1, lens);
        ticks(ctx, z, 1, ny, 0, -1, 1, 0, lens);
        ctx.fillStyle = MARK; ctx.font = font(0.34 * CM, 600); ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
        for (var i = 1; i * 10 <= nx; i++) ctx.fillText(String(i), i * CM, -0.66 * CM);
        ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
        for (var j = 2; j * 10 <= ny; j++) ctx.fillText(String(j), 0.7 * CM, -j * CM);
        // the angles, in their corners
        ctx.font = font(0.36 * CM, 600); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = INNER;
        ctx.fillText(is45 ? '45°' : '30°', c1.x, c1.y);
        ctx.fillText(is45 ? '45°' : '60°', c2.x, c2.y);
        // the right angle
        var q = 0.45 * CM; ctx.beginPath(); ctx.rect(inner[0][0], inner[0][1] - q, q, q); ctx.lineWidth = 1.2 / z; ctx.strokeStyle = INNER; ctx.stroke();
      }
    };
  }
  K.sq45 = setSquare('sq45');
  K.sq60 = setSquare('sq60');

  /* the compass is drawn in page units with no turn of its own: (x, y) is the point, r the radius, a the pencil's direction */
  function compassGeo(I) {
    var c = Math.cos(I.a), s = Math.sin(I.a), T = { x: I.x + I.r * c, y: I.y + I.r * s };
    var leg = Math.max(9 * CM, I.r / 2 + 2 * CM), h = Math.sqrt(Math.max(0, leg * leg - I.r * I.r / 4));
    var nx = s, ny = -c;   // the hinge is to the left of point → pencil
    var H = { x: (I.x + T.x) / 2 + nx * h, y: (I.y + T.y) / 2 + ny * h };
    return { P: { x: I.x, y: I.y }, T: T, H: H, n: { x: nx, y: ny }, u: { x: c, y: s }, top: { x: H.x + nx * 1.6 * CM, y: H.y + ny * 1.6 * CM } };
  }
  function legPath(ctx, A, Bp, w0, w1) {
    var dx = Bp.x - A.x, dy = Bp.y - A.y, l = Math.hypot(dx, dy) || 1, px = -dy / l, py = dx / l;
    ctx.moveTo(A.x + px * w0, A.y + py * w0); ctx.lineTo(Bp.x + px * w1, Bp.y + py * w1);
    ctx.lineTo(Bp.x - px * w1, Bp.y - py * w1); ctx.lineTo(A.x - px * w0, A.y - py * w0); ctx.closePath();
  }
  function along(A, Bp, d) { var dx = Bp.x - A.x, dy = Bp.y - A.y, l = Math.hypot(dx, dy) || 1; return { x: A.x + dx / l * d, y: A.y + dy / l * d }; }
  K.compass = {
    label: 'Compass', short: 'the compass', page: true,
    body: function (I, x, y, z) {
      var g = compassGeo(I), tol = Math.max(0.3 * CM, 8 / z), q = { x: x + I.x, y: y + I.y };
      return G.distToSeg(q.x, q.y, g.P.x, g.P.y, g.H.x, g.H.y) < tol || G.distToSeg(q.x, q.y, g.T.x, g.T.y, g.H.x, g.H.y) < tol ||
        G.distToSeg(q.x, q.y, g.H.x, g.H.y, g.top.x, g.top.y) < tol;
    },
    edges: function () { return []; },
    controlsPage: function (I, z) {
      var g = compassGeo(I);
      return [{ n: 'point', x: g.P.x, y: g.P.y, ring: true }, { n: 'pencil', x: g.T.x, y: g.T.y, ring: true },
        { n: 'head', x: g.top.x, y: g.top.y }, { n: 'close', x: g.top.x - g.u.x * 44 / z, y: g.top.y - g.u.y * 44 / z }];
    },
    draw: function (ctx, I, z, pn, page) {
      var g = compassGeo(I);
      if (drag && drag.I === I && drag.arc) {   // the arc being drawn, in the pen's colour
        G.drawStroke(ctx, { tool: 'pen', color: inkColour(page), size: B.opt.pen.size, pts: arcPts(g.P, I.r, drag.arc.min, drag.arc.max) });
      }
      var showR = (drag && drag.I === I) || activeId === I.id;
      if (showR) {
        ctx.save(); ctx.setLineDash([6 / z, 5 / z]); ctx.beginPath(); ctx.moveTo(g.P.x, g.P.y); ctx.lineTo(g.T.x, g.T.y);
        ctx.lineWidth = 1.5 / z; ctx.strokeStyle = BLUE; ctx.stroke(); ctx.restore();
      }
      // legs: the needle leg and the pencil leg, tapering to their tips
      var nb = along(g.P, g.H, 0.9 * CM), pb = along(g.T, g.H, 1.6 * CM);
      ctx.beginPath(); legPath(ctx, g.H, nb, 0.26 * CM, 0.12 * CM); legPath(ctx, g.H, pb, 0.26 * CM, 0.16 * CM);
      ctx.fillStyle = 'rgba(74,96,108,0.62)'; ctx.fill(); ctx.lineWidth = 1.3 / z; ctx.strokeStyle = PLATE_EDGE; ctx.stroke();
      // the needle
      ctx.beginPath(); ctx.moveTo(nb.x, nb.y); ctx.lineTo(g.P.x, g.P.y); ctx.lineWidth = Math.max(1.6 / z, 0.06 * CM); ctx.strokeStyle = '#2b3338'; ctx.stroke();
      // the pencil: wood then lead
      var lead = along(g.T, g.H, 0.45 * CM);
      ctx.beginPath(); legPath(ctx, pb, lead, 0.16 * CM, 0.07 * CM); ctx.fillStyle = '#E69F00'; ctx.fill(); ctx.lineWidth = 1 / z; ctx.strokeStyle = '#7a5200'; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(lead.x, lead.y); ctx.lineTo(g.T.x, g.T.y); ctx.lineWidth = Math.max(1.6 / z, 0.1 * CM); ctx.strokeStyle = '#222'; ctx.stroke();
      // the hinge and the handle on top
      ctx.beginPath(); ctx.moveTo(g.H.x, g.H.y); ctx.lineTo(g.top.x, g.top.y); ctx.lineWidth = 0.22 * CM; ctx.lineCap = 'round'; ctx.strokeStyle = '#3f525c'; ctx.stroke(); ctx.lineCap = 'butt';
      ctx.beginPath(); ctx.arc(g.H.x, g.H.y, 0.42 * CM, 0, 2 * PI); ctx.fillStyle = '#3f525c'; ctx.fill(); ctx.lineWidth = 1.2 / z; ctx.strokeStyle = PLATE_EDGE; ctx.stroke();
      ctx.beginPath(); ctx.arc(g.H.x, g.H.y, 0.14 * CM, 0, 2 * PI); ctx.fillStyle = '#c9d4cc'; ctx.fill();
    }
  };
  /* the angle measurer: three points (an arm's end, the corner, the other arm's end), placed by tapping */
  function angleGeo(I) {
    var A = I.pts[0], V = I.pts[1], C = I.pts[2];
    var a1 = Math.atan2(A[1] - V[1], A[0] - V[0]), a2 = Math.atan2(C[1] - V[1], C[0] - V[0]), d = angDiff(a2, a1);
    var dA = Math.hypot(A[0] - V[0], A[1] - V[1]), dC = Math.hypot(C[0] - V[0], C[1] - V[1]);
    var ar = clamp(Math.min(dA, dC) * 0.3, 0.5 * CM, 1.6 * CM);
    return { V: { x: V[0], y: V[1] }, a1: a1, d: d, deg: Math.abs(deg(d)), bis: a1 + d / 2, ar: ar };
  }
  K.angle = {
    label: 'Angle measurer', short: 'the angle measurer', page: true,
    edges: function () { return []; },
    controlsPage: function (I) {
      var out = [];
      if (I.n >= 3) ['A', 'V', 'C'].forEach(function (k, i) { out.push({ n: k, x: I.pts[i][0], y: I.pts[i][1], ring: true }); });
      return out;
    },
    draw: function (ctx, I, z) {
      var pts = I.pts, n = Math.min(pts.length, 3);
      ctx.save(); ctx.lineCap = 'round';
      if (n >= 2) {
        ctx.setLineDash([8 / z, 6 / z]); ctx.beginPath(); ctx.moveTo(pts[1][0], pts[1][1]); ctx.lineTo(pts[0][0], pts[0][1]);
        if (n >= 3) ctx.lineTo(pts[2][0], pts[2][1]);
        ctx.lineWidth = 2 / z; ctx.strokeStyle = BLUE; ctx.stroke(); ctx.setLineDash([]);
      }
      if (n >= 3) {
        var g = angleGeo(I);
        ctx.beginPath(); ctx.arc(g.V.x, g.V.y, g.ar, g.a1, g.a1 + g.d, g.d < 0);
        ctx.lineWidth = 3 / z; ctx.strokeStyle = VERM; ctx.stroke();
      }
      for (var i = 0; i < n; i++) {
        ctx.beginPath(); ctx.arc(pts[i][0], pts[i][1], 4 / z, 0, 2 * PI); ctx.fillStyle = BLUE; ctx.fill();
        ctx.lineWidth = 1.5 / z; ctx.strokeStyle = '#fff'; ctx.stroke();
      }
      ctx.restore();
    }
  };

  /* ---------- controls and readouts, in screen pixels (they stay the same size at any zoom) ---------- */
  var mctx = document.createElement('canvas').getContext('2d');
  var R_HANDLE = 17;
  function btnSize(label) { mctx.font = font(15, 600); return { w: Math.ceil(mctx.measureText(label).width) + 26, h: 40 }; }
  function readoutsAndButtons(I, pn) {
    var z = pn.view.z, out = { readouts: [], buttons: [] }, k = I.k;
    if (k === 'p180' || k === 'p360') {
      var ang = I.a, mid = rad(ang < 50 ? ang + 32 : ang / 2), rr = PR * 0.5;
      var c = pn.toScreen.apply(null, xy(toPage(I, Math.cos(mid) * rr, -Math.sin(mid) * rr)));
      var outer = k === 'p180' ? 180 - ang : (360 - ang) % 360;
      out.readouts.push({ x: c.x, y: c.y, text: ang + '°', px: 40, sub: 'or ' + outer + '° on the outer scale' });
      if (activeId === I.id) { var s = btnSize('Draw this arm'); out.buttons.push({ n: 'drawarm', label: 'Draw this arm', x: c.x - s.w / 2, y: c.y + 46, w: s.w, h: s.h }); }
    }
    if (k === 'compass' && ((drag && drag.I === I) || activeId === I.id)) {
      var g = compassGeo(I), m = pn.toScreen((g.P.x + g.T.x) / 2, (g.P.y + g.T.y) / 2);
      // on the side away from the legs
      out.readouts.push({ x: m.x - g.n.x * 46, y: m.y - g.n.y * 46, text: fmtCm(I.r), px: 24, sub: 'radius' });
    }
    if (k === 'angle') {
      if (I.n >= 3) {
        // the size inside the angle; the buttons on the other side of the corner, clear of the arms
        var a = angleGeo(I), d = a.ar * z + 78, v = pn.toScreen(a.V.x, a.V.y);
        var rx = v.x + Math.cos(a.bis) * d, ry = v.y + Math.sin(a.bis) * d;
        out.readouts.push({ x: rx, y: ry, text: Math.round(a.deg) + '°', px: 40, sub: Math.round(a.deg) >= 180 ? '' : 'reflex angle ' + (360 - Math.round(a.deg)) + '°' });
        var bx = v.x - Math.cos(a.bis) * 125, by = v.y - Math.sin(a.bis) * 125;
        var s2 = btnSize('Keep on the page'), s3 = btnSize('Put away');
        out.buttons.push({ n: 'keep', label: 'Keep on the page', x: bx - s2.w / 2, y: by - s2.h - 3, w: s2.w, h: s2.h });
        out.buttons.push({ n: 'close', label: 'Put away', x: bx - s3.w / 2, y: by + 3, w: s3.w, h: s3.h });
      } else {
        var steps = ['Tap the end of one arm', 'Now tap the corner (the vertex)', 'Now tap the end of the other arm'];
        out.hint = steps[I.n] || '';
        var s4 = btnSize('Stop'); mctx.font = font(17, 600);
        out.buttons.push({ n: 'close', label: 'Stop', x: pn.W / 2 + (mctx.measureText(out.hint).width + 32) / 2 + 6, y: 66, w: s4.w, h: s4.h });
      }
    }
    if (drag && drag.I === I && drag.what === 'turn') {
      var pv = pn.toScreen(drag.P0.x, drag.P0.y);
      out.readouts.push({ x: pv.x, y: pv.y - 64, text: Math.round(norm360(360 - (I.rot || 0))) % 360 + '°', px: 30, sub: drag.free ? 'turning freely' : 'hold Shift to turn freely' });
    }
    return out;
  }
  function xy(p) { return [p.x, p.y]; }
  function controls(I, pn) {
    var Kd = K[I.k], z = pn.view.z, list = [];
    if (Kd.handles) Kd.handles(I, z).forEach(function (h) { var p = toPage(I, h.x, h.y), s = pn.toScreen(p.x, p.y); list.push({ n: h.n, x: s.x, y: s.y, round: true }); });
    if (Kd.controlsPage) Kd.controlsPage(I, z).forEach(function (h) { var s = pn.toScreen(h.x, h.y); list.push({ n: h.n, x: s.x, y: s.y, round: true, ring: h.ring }); });
    readoutsAndButtons(I, pn).buttons.forEach(function (b) { list.push(b); });
    return list;
  }
  function hitControl(c, s, touchy) {
    if (c.round) return Math.hypot(c.x - s.x, c.y - s.y) <= (touchy ? 28 : 22);
    return s.x >= c.x - 3 && s.x <= c.x + c.w + 3 && s.y >= c.y - 3 && s.y <= c.y + c.h + 3;
  }
  function drawControl(ctx, c) {
    if (!c.round) {
      ctx.beginPath(); rrect(ctx, c.x, c.y, c.w, c.h, 4); ctx.fillStyle = c.n === 'close' ? CHROME : BLUE; ctx.fill();
      ctx.lineWidth = 1; ctx.strokeStyle = c.n === 'close' ? CHROME_EDGE : '#004f7c'; ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.font = font(15, 600); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(c.label, c.x + c.w / 2, c.y + c.h / 2 + 1); return;
    }
    var x = c.x, y = c.y, r = R_HANDLE;
    if (c.ring) {   // a ring, so the exact point inside stays visible
      ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * PI); ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.stroke();
      ctx.lineWidth = 2.5; ctx.strokeStyle = c.n === 'pencil' ? VERM : BLUE; ctx.stroke();
      return;
    }
    ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * PI);
    ctx.fillStyle = c.n === 'close' ? CHROME : c.n === 'arm' ? VERM : BLUE; ctx.fill();
    ctx.lineWidth = 2; ctx.strokeStyle = '#fff'; ctx.stroke();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
    if (c.n === 'close') { ctx.beginPath(); ctx.moveTo(x - 6, y - 6); ctx.lineTo(x + 6, y + 6); ctx.moveTo(x + 6, y - 6); ctx.lineTo(x - 6, y + 6); ctx.stroke(); }
    else if (c.n === 'turn' || c.n === 'head') {
      var t0 = -PI * 0.35, t1 = t0 + PI * 1.45, ex = x + 7.5 * Math.cos(t1), ey = y + 7.5 * Math.sin(t1);
      ctx.beginPath(); ctx.arc(x, y, 7.5, t0, t1); ctx.stroke();
      var tx = -Math.sin(t1), ty = Math.cos(t1), nx = Math.cos(t1), ny = Math.sin(t1);
      ctx.beginPath(); ctx.moveTo(ex + tx * 5, ey + ty * 5); ctx.lineTo(ex - tx * 1.5 + nx * 4.5, ey - ty * 1.5 + ny * 4.5); ctx.lineTo(ex - tx * 1.5 - nx * 4.5, ey - ty * 1.5 - ny * 4.5); ctx.closePath();
      ctx.fillStyle = '#fff'; ctx.fill();
    } else if (c.n === 'arm') { ctx.beginPath(); ctx.arc(x, y, 4, 0, 2 * PI); ctx.fillStyle = '#fff'; ctx.fill(); }
    ctx.lineCap = 'butt';
  }
  function drawReadout(ctx, R) {
    ctx.font = font(R.px, 700); var tw = ctx.measureText(R.text).width, sw = 0;
    if (R.sub) { ctx.font = font(13, 500); sw = ctx.measureText(R.sub).width; }
    var w = Math.max(tw, sw) + 24, h = R.px * 1.2 + (R.sub ? 20 : 0) + 8, x = R.x - w / 2, y = R.y - h / 2;
    ctx.beginPath(); rrect(ctx, x, y, w, h, 4); ctx.fillStyle = 'rgba(18,32,26,.92)'; ctx.fill(); ctx.lineWidth = 1; ctx.strokeStyle = CHROME_EDGE; ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = font(R.px, 700);
    ctx.fillText(R.text, R.x, y + 4 + R.px * 0.62);
    if (R.sub) { ctx.font = font(13, 500); ctx.fillStyle = '#C9D6CD'; ctx.fillText(R.sub, R.x, y + h - 14); }
  }
  function drawHint(ctx, pn, text) {
    ctx.font = font(17, 600); var w = ctx.measureText(text).width + 32, x = pn.W / 2 - w / 2, y = 64;
    ctx.beginPath(); rrect(ctx, x, y, w, 44, 4); ctx.fillStyle = 'rgba(18,32,26,.94)'; ctx.fill(); ctx.lineWidth = 1; ctx.strokeStyle = AMBER; ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, pn.W / 2, y + 23);
  }

  /* ---------- drawing them all on the live layer ---------- */
  function drawAll(ctx, pn, page, z) {
    if (!page) return;
    var list = listOf(page.id);
    darkNow = B.isDark(page);
    list.forEach(function (I) {
      var Kd = K[I.k]; if (!Kd) return;
      ctx.save();
      if (!Kd.page) { ctx.translate(I.x, I.y); if (I.rot) ctx.rotate(rad(I.rot)); }
      Kd.draw(ctx, I, z, pn, page);
      ctx.restore();
    });
    var he = snap && snap.pn === pn ? snap.e : hoverEdge && hoverEdge.pn === pn ? hoverEdge.e : null;
    if (he) {
      ctx.save(); ctx.beginPath(); ctx.moveTo(he.a.x, he.a.y); ctx.lineTo(he.b.x, he.b.y);
      ctx.lineWidth = 4 / z; ctx.strokeStyle = 'rgba(0,114,178,.55)'; ctx.stroke(); ctx.restore();
    }
    ctx.save(); ctx.setTransform(pn.dpr, 0, 0, pn.dpr, 0, 0);
    list.forEach(function (I) {
      if (!K[I.k]) return;
      var rb = readoutsAndButtons(I, pn);
      rb.readouts.forEach(function (R) { drawReadout(ctx, R); });
      controls(I, pn).forEach(function (c) { drawControl(ctx, c); });
      if (rb.hint) drawHint(ctx, pn, rb.hint);
    });
    if (snap && snap.pn === pn && snap.cur) {
      var s = pn.toScreen(snap.cur.x, snap.cur.y);
      drawReadout(ctx, { x: s.x + snap.e.n.x * 46, y: s.y + snap.e.n.y * 46, text: fmtCm(Math.abs(snap.t - snap.t0)), px: 22 });
    }
    ctx.restore();
  }
  B.liveExtras = B.liveExtras || [];
  B.liveExtras.push(drawAll);

  /* ---------- edges the pen follows ---------- */
  function edgesOf(I) {
    var Kd = K[I.k]; if (Kd.page) return [];
    return Kd.edges(I).map(function (e) {
      var ax = e[0], ay = e[1], bx = e[2], by = e[3], len = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / len, uy = (by - ay) / len;
      var nx = -uy, ny = ux, mx = (ax + bx) / 2, my = (ay + by) / 2;
      if (Kd.body(I, mx + nx * 3, my + ny * 3, 1)) { nx = -nx; ny = -ny; }   // the normal points away from the plastic
      var a = toPage(I, ax, ay), b = toPage(I, bx, by), n2 = toPage(I, nx, ny);
      var pu = { x: (b.x - a.x) / len, y: (b.y - a.y) / len };
      return { a: a, b: b, u: pu, len: len, n: { x: n2.x - I.x, y: n2.y - I.y } };
    });
  }
  function nearestEdge(list, q, tol) {
    var best = null;
    list.forEach(function (I) {
      edgesOf(I).forEach(function (e) {
        var dx = q.x - e.a.x, dy = q.y - e.a.y, t = dx * e.u.x + dy * e.u.y;
        if (t < -tol || t > e.len + tol) return;
        var d = Math.abs(dx * e.n.x + dy * e.n.y);
        if (d <= tol && (!best || d < best.d)) best = { e: e, t: clamp(t, 0, e.len), d: d, I: I };
      });
    });
    return best;
  }
  function onEdge(e, t, off) { return { x: e.a.x + e.u.x * t + e.n.x * off, y: e.a.y + e.u.y * t + e.n.y * off }; }
  B.inkSnap = function (q, first, pn) {
    if (first) {
      snap = null;
      var page = pn.page(); if (!page || (B.tool !== 'pen' && B.tool !== 'hl')) return null;
      var hit = nearestEdge(listOf(page.id), q, EDGE_PX / pn.view.z); if (!hit) return null;
      var off = B.tool === 'hl' ? B.opt.hl.size / 2 + 0.5 : G.penWidth(B.opt.pen.size, 0.5) / 2 + 0.75;
      snap = { pn: pn, e: hit.e, off: off, t0: hit.t, t: hit.t };
      snap.cur = onEdge(hit.e, hit.t, off); hoverEdge = null;
      return snap.cur;
    }
    if (!snap || snap.pn !== pn) return null;
    var e = snap.e, t = clamp((q.x - e.a.x) * e.u.x + (q.y - e.a.y) * e.u.y, 0, e.len);
    snap.t = t; snap.cur = onEdge(e, t, snap.off);
    return snap.cur;
  };
  var endSnap = function () { if (snap) { snap = null; B.renderLive(); } };
  window.addEventListener('pointerup', endSnap);
  window.addEventListener('pointercancel', endSnap);

  /* ---------- ink the instruments make ---------- */
  function inkColour(page) {
    var c = B.opt.pen.color;
    return page && B.isDark(page) && String(c).toLowerCase() === '#000000' ? '#FFFFFF' : c;
  }
  function arcPts(P, r, a0, a1) {
    var step = Math.min(rad(2), 4 / Math.max(r, 1)), n = Math.max(2, Math.ceil(Math.abs(a1 - a0) / step)), pts = [];
    for (var i = 0; i <= n; i++) { var a = a0 + (a1 - a0) * i / n; pts.push(r2(P.x + r * Math.cos(a)), r2(P.y + r * Math.sin(a)), 0.5); }
    return pts;
  }
  function stroke(page, pts) { return { id: 'i' + B.uid(), t: 'stroke', tool: 'pen', color: inkColour(page), size: B.opt.pen.size, pts: pts }; }

  /* ---------- taking the pointer ---------- */
  function front(page, I) { var l = listOf(page.id), i = l.indexOf(I); if (i >= 0 && i < l.length - 1) { l.splice(i, 1); l.push(I); } activeId = I.id; touch(page.id); }
  function remove(page, I) {
    var l = listOf(page.id), i = l.indexOf(I); if (i >= 0) l.splice(i, 1);
    if (activeId === I.id) activeId = null;
    save(); B.renderLive(); refreshPanel();
  }
  function moveAct(page, I, q) {
    front(page, I);
    var ox = I.x, oy = I.y, opts = I.pts ? JSON.parse(JSON.stringify(I.pts)) : null;
    drag = { I: I, what: 'move' };
    var set = function (dx, dy) { I.x = ox + dx; I.y = oy + dy; if (opts) I.pts = opts.map(function (p) { return [p[0] + dx, p[1] + dy]; }); };
    return {
      move: function (s) { set(s.x - q.x, s.y - q.y); B.renderLive(); },
      up: function () { drag = null; save(); B.renderLive(); },
      cancel: function () { set(0, 0); drag = null; B.renderLive(); }
    };
  }
  function turnAct(page, I, q) {
    front(page, I);
    var pv = K[I.k].pivot(I), P0 = toPage(I, pv.x, pv.y), C0 = { x: I.x, y: I.y }, r0 = I.rot || 0;
    var a0 = Math.atan2(q.y - P0.y, q.x - P0.x);
    drag = { I: I, what: 'turn', P0: P0, free: false };
    var set = function (nr) {
      var d = rad(nr - r0), c = Math.cos(d), s = Math.sin(d), dx = C0.x - P0.x, dy = C0.y - P0.y;
      I.rot = norm360(nr); I.x = P0.x + dx * c - dy * s; I.y = P0.y + dx * s + dy * c;
    };
    return {
      move: function (s, ev) {
        var nr = r0 + deg(angDiff(Math.atan2(s.y - P0.y, s.x - P0.x), a0));
        drag.free = !!ev.shiftKey;
        if (!ev.shiftKey) { var t = Math.round(nr / 15) * 15; if (Math.abs(nr - t) < 4) nr = t; }   // it settles on every 15°
        set(Math.round(nr * 10) / 10); B.renderLive();
      },
      up: function () { drag = null; save(); B.renderLive(); },
      cancel: function () { set(r0); drag = null; B.renderLive(); }
    };
  }
  function armAct(page, I) {
    front(page, I);
    var a0 = I.a; drag = { I: I, what: 'arm' };
    return {
      move: function (s) {
        var l = toLocal(I, s), a = norm360(deg(Math.atan2(-l.y, l.x)));
        if (I.k === 'p180' && a > 180) a = a > 270 ? 0 : 180;
        I.a = Math.round(a) % 360; B.renderLive();
      },
      up: function () { drag = null; save(); B.renderLive(); },
      cancel: function () { I.a = a0; drag = null; B.renderLive(); }
    };
  }
  function tapAct(pn, c, fn) {
    return { up: function (s) { var p = pn.toScreen(s.x, s.y); if (hitControl(c, p, true)) fn(); B.renderLive(); }, cancel: function () {} };
  }
  function drawArm(page, I) {
    var e = PR + 0.8 * CM, O = toPage(I, 0, 0), E = toPage(I, Math.cos(rad(I.a)) * e, -Math.sin(rad(I.a)) * e);
    var st = stroke(page, [r2(O.x), r2(O.y), 0.5, r2(E.x), r2(E.y), 0.5]);
    B.edit(page, function (p) { p.items.push(st); }, 'Protractor arm');
    B.toast('The arm at ' + I.a + '° is drawn in ink.');
  }
  function keepAngle(page, I) {
    var g = angleGeo(I), col = inkColour(page);
    var st = stroke(page, arcPts(g.V, g.ar, g.a1, g.a1 + g.d));
    var size = 26, txt = { id: 'i' + B.uid(), t: 'text', x: 0, y: 0, w: 10, h: 10, rot: 0, text: Math.round(g.deg) + '°', size: size, bold: false, color: col };
    B.measure(txt);
    var d = g.ar + 0.35 * CM + Math.max(txt.w, txt.h) / 2, cx = g.V.x + Math.cos(g.bis) * d, cy = g.V.y + Math.sin(g.bis) * d;
    txt.x = r2(cx - txt.w / 2); txt.y = r2(cy - txt.h / 2);
    B.edit(page, function (p) { p.items.push(st, txt); }, 'Angle');
    remove(page, I);
  }
  function pointAct(page, I, idx) {
    front(page, I);
    var o = I.pts[idx].slice(); drag = { I: I, what: 'point' };
    return {
      move: function (s) { I.pts[idx] = [r2(s.x), r2(s.y)]; if (idx === 1) { I.x = s.x; I.y = s.y; } B.renderLive(); },
      up: function () { drag = null; save(); B.renderLive(); },
      cancel: function () { I.pts[idx] = o; drag = null; B.renderLive(); }
    };
  }
  function placeAct(page, I, q) {
    var idx = I.n; I.pts[idx] = [r2(q.x), r2(q.y)]; drag = { I: I, what: 'place' };
    B.renderLive();
    return {
      move: function (s) { I.pts[idx] = [r2(s.x), r2(s.y)]; B.renderLive(); },
      up: function () {
        I.n = idx + 1; drag = null;
        if (I.n >= 3) { activeId = I.id; I.x = I.pts[1][0]; I.y = I.pts[1][1]; }
        save(); B.renderLive();
      },
      cancel: function () { I.pts.length = idx; drag = null; B.renderLive(); }
    };
  }
  function compassAct(pn, page, I, q, how) {
    front(page, I);
    var P = { x: I.x, y: I.y }, sp = pn.toScreen(q.x, q.y), r0 = I.r, a0 = I.a, mode = how === 'head' ? 'draw' : null;
    var last = Math.atan2(q.y - P.y, q.x - P.x), q0d = Math.hypot(q.x - P.x, q.y - P.y), un = I.a, lo = I.a, hi = I.a;
    drag = { I: I, what: 'compass' };
    return {
      move: function (s) {
        var cur = Math.atan2(s.y - P.y, s.x - P.x), dist = Math.hypot(s.x - P.x, s.y - P.y);
        if (!mode) {   // the pencil: pulled outwards it sets the radius, moved round it draws
          var ss = pn.toScreen(s.x, s.y); if (Math.hypot(ss.x - sp.x, ss.y - sp.y) < 10) return;
          mode = Math.abs(dist - q0d) > q0d * Math.abs(angDiff(cur, last)) ? 'radius' : 'draw';
        }
        if (mode === 'radius') {
          I.r = Math.max(2 * MM, Math.round(dist / MM) * MM); I.a = cur; un = lo = hi = cur;
        } else {
          var d = angDiff(cur, last); un += d; I.a = un;
          lo = Math.min(lo, un); hi = Math.max(hi, un);
          if (hi - lo > 2 * PI) { if (d > 0) lo = hi - 2 * PI; else hi = lo + 2 * PI; }
          drag.arc = { min: lo, max: hi };
        }
        last = cur; B.renderLive();
      },
      up: function () {
        I.a = Math.atan2(Math.sin(I.a), Math.cos(I.a));
        if (mode === 'draw' && (hi - lo) * I.r * pn.view.z > 2) {
          var st = stroke(page, arcPts(P, I.r, lo, hi));
          B.edit(page, function (p) { p.items.push(st); }, 'Compass');
        }
        if (mode === 'radius') { S.radius = Math.round(I.r / MM) / 10; refreshPanel(); }
        drag = null; save(); B.renderLive();
      },
      cancel: function () { I.r = r0; I.a = a0; drag = null; B.renderLive(); }
    };
  }
  function controlAct(pn, page, I, c, q) {
    switch (c.n) {
      case 'close': return tapAct(pn, c, function () { remove(page, I); });
      case 'turn': return turnAct(page, I, q);
      case 'arm': return armAct(page, I);
      case 'drawarm': return tapAct(pn, c, function () { drawArm(page, I); });
      case 'keep': return tapAct(pn, c, function () { keepAngle(page, I); });
      case 'point': return moveAct(page, I, q);
      case 'pencil': case 'head': return compassAct(pn, page, I, q, c.n);
      case 'A': return pointAct(page, I, 0);
      case 'V': return pointAct(page, I, 1);
      case 'C': return pointAct(page, I, 2);
    }
    return null;
  }
  // what is under a point: { I, c } a control, { I, body: true, draw } the plastic (draw: the pen should draw here)
  function under(pn, page, q, e) {
    var list = listOf(page.id); if (!list.length) return null;
    var s = pn.toScreen(q.x, q.y), touchy = e.pointerType === 'touch', z = pn.view.z, i, j;
    for (i = list.length - 1; i >= 0; i--) {
      var I = list[i]; if (!K[I.k]) continue;
      var cs = controls(I, pn);
      for (j = cs.length - 1; j >= 0; j--) if (hitControl(cs[j], s, touchy)) return { I: I, c: cs[j] };
    }
    var inking = (B.tool === 'pen' || B.tool === 'hl') && !(touchy && B.penSeen);
    var edge = inking ? nearestEdge(list, q, EDGE_PX / z) : null;
    for (i = list.length - 1; i >= 0; i--) {
      var J = list[i], Kd = K[J.k]; if (!Kd || !Kd.body) continue;
      var l = Kd.page ? { x: q.x - J.x, y: q.y - J.y } : toLocal(J, q);
      if (!Kd.body(J, l.x, l.y, z)) continue;
      var draw = inking && (!!edge || (Kd.free && Kd.free(J, l.x, l.y, z)));
      return { I: J, body: true, draw: draw, edge: edge };
    }
    return edge ? { edge: edge, draw: true } : null;
  }
  B.preDown = function (pn, page, q, e) {
    if (B.tool === 'hand' || e.button === 1 || B.spaceDown) return null;
    var list = listOf(page.id); if (!list.length) return null;
    // an angle measurer waiting for its points takes every tap on its page (its Stop button first)
    var placing = null; list.forEach(function (I) { if (I.k === 'angle' && I.n < 3) placing = I; });
    if (placing) {
      var s = pn.toScreen(q.x, q.y), stop = readoutsAndButtons(placing, pn).buttons[0];
      if (stop && hitControl(stop, s, true)) return tapAct(pn, stop, function () { remove(page, placing); });
      return placeAct(page, placing, q);
    }
    var u = under(pn, page, q, e); if (!u) return null;
    if (u.c) return controlAct(pn, page, u.I, u.c, q, e);
    if (u.body && !u.draw) return moveAct(page, u.I, q);
    return null;   // the pen draws (and follows the edge)
  };
  B.hover = function (pn, q, e) {
    var page = pn.page(); if (!page) return;
    var cur = '', he = null;
    if (e.pointerType !== 'touch' && listOf(page.id).length) {
      var placing = listOf(page.id).some(function (I) { return I.k === 'angle' && I.n < 3; });
      var u = placing ? null : under(pn, page, q, e);
      if (placing) cur = 'crosshair';
      else if (u && u.c) cur = u.c.round && u.c.n !== 'close' ? 'grab' : 'pointer';
      else if (u && u.body && !u.draw) cur = 'move';
      if (u && u.edge && (B.tool === 'pen' || B.tool === 'hl')) he = { pn: pn, e: u.edge.e };
    }
    if (pn._instrCur !== cur) { pn.live.style.cursor = cur; pn._instrCur = cur; }
    var was = hoverEdge ? hoverEdge.e : null;
    if ((he ? he.e : null) !== was && !(he && was && he.e.a.x === was.a.x && he.e.a.y === was.a.y && he.e.b.x === was.b.x)) { hoverEdge = he; B.renderLive(); }
  };

  /* ---------- putting instruments on the page ---------- */
  function viewCentre(pn, page) {
    var v = pn.view, c = { x: (pn.W / 2 - v.x) / v.z, y: (pn.H / 2 - v.y) / v.z };
    return { x: clamp(c.x, 0, page.w), y: clamp(c.y, 0, page.h) };
  }
  function add(kind) {
    var pn = B.panes[0], page = pn && pn.page(); if (!page) return;
    var c = viewCentre(pn, page), list = listOf(page.id, true);
    var I = { id: 'n' + B.uid(), k: kind, x: c.x, y: c.y, rot: 0 };
    if (kind === 'p180') { I.y = c.y + PR * 0.45; I.a = 50; }
    if (kind === 'p360') I.a = 50;
    if (kind === 'sq45' || kind === 'sq60') { var sq = SQ[kind]; I.x = c.x - sq[1][0] / 3; I.y = c.y - sq[2][1] / 3; }
    if (kind === 'compass') { I.r = clamp(S.radius, 0.2, 40) * CM; I.a = 0; I.x = c.x - I.r / 2; I.y = c.y + 2 * CM; }
    if (kind === 'angle') {
      list.slice().forEach(function (J) { if (J.k === 'angle' && J.n < 3) list.splice(list.indexOf(J), 1); });
      I.pts = []; I.n = 0;
    }
    // not exactly on top of another of the same kind
    for (var tries = 0; tries < 8 && list.some(function (J) { return J.k === kind && Math.hypot(J.x - I.x, J.y - I.y) < 10; }); tries++) { I.x += CM; I.y += CM; }
    list.push(I); activeId = I.id; touch(page.id); save();
    if (kind === 'angle') close();
    B.renderLive(); refreshPanel();
  }
  function setRadius(cm) {
    cm = Math.round(clamp(cm, 0.2, 40) * 10) / 10; S.radius = cm;
    var page = B.page(); if (page) listOf(page.id).forEach(function (I) { if (I.k === 'compass') I.r = cm * CM; });
    save(); B.renderLive();
  }

  /* ---------- the panel ---------- */
  var ICONS = {
    ruler: '<rect x="2" y="8" width="20" height="8" rx="1"/><path d="M5 8v3M8 8v2M11 8v3M14 8v2M17 8v3M20 8v2"/>',
    p180: '<path d="M2 17a10 10 0 0 1 20 0z"/><path d="M12 17l5-6M12 7v2M5 10l1.4 1.4M19 10l-1.4 1.4"/>',
    p360: '<circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 12l5-5"/><circle cx="12" cy="12" r="1.2"/>',
    sq45: '<path d="M3 21V3l18 18z"/><path d="M7 17V12.5l4.5 4.5z"/>',
    sq60: '<path d="M3 21V7l18 14z"/><path d="M6.5 18v-5l6.5 5z"/>',
    compass: '<circle cx="12" cy="3.5" r="1.5"/><path d="M11 5L5 21M13 5l6 16M7.5 14h9"/>',
    angle: '<path d="M3 20h18M3 20L15 5"/><path d="M9 20a6 6 0 0 0-1.5-4"/>'
  };
  var ORDER = ['ruler', 'p180', 'p360', 'sq45', 'sq60', 'compass', 'angle'];
  var panel = null, panelBtn = null;
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function css() {
    if (document.querySelector('link[href$="/board/instruments.css"], link[href="instruments.css"]')) return;
    var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = '/board/instruments.css';
    l.onload = function () { if (panel && !panel.hidden) place(); };
    document.head.appendChild(l);
  }
  css();
  function panelHtml() {
    var page = B.page(), list = page ? listOf(page.id) : [];
    var h = '<h3>Put on this page</h3><div class="instr-grid">' + ORDER.map(function (k) {
      return '<button type="button" class="opt" data-add="' + k + '"><svg viewBox="0 0 24 24" aria-hidden="true">' + ICONS[k] + '</svg><span>' + esc(K[k].label) + '</span></button>';
    }).join('') + '</div>';
    h += '<h3>Compass radius</h3><div class="row instr-rad"><button type="button" class="opt" data-rad="-0.5" aria-label="Half a centimetre less">−</button>' +
      '<input class="num" type="number" min="0.2" max="40" step="0.1" value="' + S.radius.toFixed(1) + '" aria-label="Compass radius in centimetres"><span>cm</span>' +
      '<button type="button" class="opt" data-rad="0.5" aria-label="Half a centimetre more">+</button></div>';
    h += '<h3>On this page</h3>';
    if (!list.length) h += '<p class="tray-note instr-none">None yet.</p>';
    else {
      h += '<div class="menu">' + list.map(function (I) { return '<button type="button" class="opt" data-away="' + esc(I.id) + '">Put away ' + esc(K[I.k] ? K[I.k].short : 'this') + '</button>'; }).join('');
      if (list.length > 1) h += '<button type="button" class="opt" data-away="*">Put them all away</button>';
      h += '</div>';
    }
    h += '<p class="tray-note">Drag the plastic to move it. Turn it with the round arrow: it settles on every 15° (hold Shift to turn freely). ' +
      'Draw with the pen close to a straight edge and the line follows the edge. The instruments are not printed; what you draw with them is ink.</p>';
    return h;
  }
  function place() {
    if (!panel || !panelBtn) return;
    var r = panelBtn.getBoundingClientRect(), W = window.innerWidth, H = window.innerHeight, tw = panel.offsetWidth, th = panel.offsetHeight;
    var app = document.getElementById('app'), dock = app ? app.className.replace('dock-', '') : 'bottom', x, y;
    if (dock === 'left') { x = r.right + 6; y = r.top; }
    else if (dock === 'right') { x = r.left - tw - 6; y = r.top; }
    else { x = r.left; y = r.top - th - 6; }
    panel.style.left = Math.max(8, Math.min(W - tw - 8, x)) + 'px'; panel.style.top = Math.max(8, Math.min(H - th - 8, y)) + 'px';
  }
  function refreshPanel() { if (panel && !panel.hidden) { panel.innerHTML = panelHtml(); place(); } }
  function open(btn) {
    if (B.closeTrays) B.closeTrays();
    if (!panel) {
      panel = document.createElement('div'); panel.className = 'instr-panel'; panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'Instruments');
      document.body.appendChild(panel);
      panel.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        if (b.dataset.add) { add(b.dataset.add); return; }
        if (b.dataset.rad) { setRadius(S.radius + Number(b.dataset.rad)); refreshPanel(); return; }
        if (b.dataset.away) {
          var page = B.page(); if (!page) return;
          if (b.dataset.away === '*') { listOf(page.id).length = 0; activeId = null; save(); B.renderLive(); refreshPanel(); return; }
          listOf(page.id).slice().forEach(function (I) { if (I.id === b.dataset.away) remove(page, I); });
        }
      });
      panel.addEventListener('change', function (e) { if (e.target.matches('input.num')) { var v = parseFloat(e.target.value); if (isFinite(v)) setRadius(v); refreshPanel(); } });
      panel.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.matches('input.num')) { e.preventDefault(); e.target.blur(); } e.stopPropagation(); if (e.key === 'Escape') close(); });
    }
    panelBtn = btn || document.querySelector('#toolbar [data-b="instr"]');
    panel.hidden = false; panel.innerHTML = panelHtml(); place();
    if (panelBtn) panelBtn.setAttribute('aria-pressed', 'true');
  }
  function close() {
    if (panel) panel.hidden = true;
    var b = panelBtn || document.querySelector('#toolbar [data-b="instr"]'); if (b) b.setAttribute('aria-pressed', 'false');
  }
  document.addEventListener('pointerdown', function (e) {
    if (!panel || panel.hidden) return;
    var t = e.target;
    if (panel.contains(t) || (t.closest && t.closest('[data-b="instr"]'))) return;
    close();
  }, true);
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (panel && !panel.hidden) { close(); return; }
    var page = B.page(); if (!page) return;
    var l = listOf(page.id), n = l.length;
    for (var i = n - 1; i >= 0; i--) if (l[i].k === 'angle' && l[i].n < 3) l.splice(i, 1);
    if (l.length !== n) { save(); B.renderLive(); }
  });
  window.addEventListener('resize', function () { if (panel && !panel.hidden) place(); });
  B.on('page', function () { activeId = null; refreshPanel(); });

  window.DNEPBoardInstruments = {
    toggle: function (btn) { if (panel && !panel.hidden) close(); else open(btn); },
    add: add,
    // for tests: the instruments on a page
    list: function (pid) { return listOf(pid || (B.page() && B.page().id)); }
  };
})();
