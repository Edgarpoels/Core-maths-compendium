/* DNEP Board (stage 1, 7 Dec 2026): the tools. Pen, highlighter, erasers, text, shapes, select, pointer (links and media),
 * laser, fading pen, hand; pinch and two-finger pan on touch; the screen shade, spotlight and magnifier.
 * Input is Pointer Events throughout, so a mouse, a finger and a pen all work; a pen's pressure changes the ink's width.
 * Once a pen has been used, a finger pans and zooms instead of drawing (a hand resting on the screen leaves no marks). */
(function () {
  'use strict';
  var B = window.DNEPBoard, G = window.DNEPBoardGeom;
  var BLACK = '#000000';
  B.tool = 'pen';
  B.opt = {
    pen: { color: BLACK, size: 4, fading: false },
    hl: { color: '#FFE14D', size: 22 },
    eraser: { mode: 'stroke', size: 28 },
    text: { size: 36, bold: false, color: BLACK },
    shape: { kind: 'rect', color: '#0072B2', lw: 4, fill: 'none', sides: 6 },
    laser: { mode: 'dot' }
  };
  B.penSeen = false;
  B.setTool = function (t) {
    if (B.tool === 'text' && t !== 'text') B.finishText();
    B.tool = t; if (t !== 'select') B.select([]);
    B.panes.forEach(function (pn) { pn.live.dataset.tool = t; });
    B.laser = null; B.eraserAt = null;
    B.hooks.change.forEach(function (f) { f(); }); B.renderLive(); B.layoutOverlays();
  };

  /* ---------- geometry of items ---------- */
  function lineBox(p) { var x = Math.min(p[0], p[2]), y = Math.min(p[1], p[3]); return { x: x, y: y, w: Math.abs(p[2] - p[0]), h: Math.abs(p[3] - p[1]), rot: 0 }; }
  B.itemBox = function (it) {
    if (it.t === 'stroke') { var b = G.ptsBox(it.pts), pad = it.size / 2; return { x: b.x - pad, y: b.y - pad, w: b.w + pad * 2, h: b.h + pad * 2, rot: 0 }; }
    if (it.t === 'line') { var l = lineBox(it.pts), q = it.lw / 2 + 4; return { x: l.x - q, y: l.y - q, w: l.w + q * 2, h: l.h + q * 2, rot: 0 }; }
    return { x: it.x, y: it.y, w: it.w, h: it.h, rot: it.rot || 0 };
  };
  function corners(b) {
    var cx = b.x + b.w / 2, cy = b.y + b.h / 2, a = (b.rot || 0) * Math.PI / 180;
    return [[b.x, b.y], [b.x + b.w, b.y], [b.x + b.w, b.y + b.h], [b.x, b.y + b.h]].map(function (c) { return G.rotPt(c[0], c[1], cx, cy, a); });
  }
  function localPt(it, x, y) {   // a page point in the item's own unrotated box
    var a = -(it.rot || 0) * Math.PI / 180, cx = it.x + it.w / 2, cy = it.y + it.h / 2, r = G.rotPt(x, y, cx, cy, a);
    return { x: r[0] - it.x, y: r[1] - it.y };
  }
  function hitItem(it, x, y, tol) {
    if (it.t === 'stroke') return G.strokeHit(it, x, y, tol);
    if (it.t === 'line') return G.distToSeg(x, y, it.pts[0], it.pts[1], it.pts[2], it.pts[3]) <= it.lw / 2 + tol;
    var l = localPt(it, x, y);
    if (B.kinds[it.t] && B.kinds[it.t].hit) return B.kinds[it.t].hit(it, l.x, l.y, tol);
    return l.x >= -tol && l.y >= -tol && l.x <= it.w + tol && l.y <= it.h + tol;
  }
  B.hitTop = function (p, x, y, tol, filter) {
    var hid = B.hiddenSet(p);
    for (var i = p.items.length - 1; i >= 0; i--) {
      var it = p.items[i];
      if (B.itemHidden(p, it, hid) || (filter && !filter(it))) continue;
      if (hitItem(it, x, y, tol)) return it;
    }
    return null;
  };
  function frameOf(p, ids) {
    var its = p.items.filter(function (it) { return ids.indexOf(it.id) >= 0; });
    if (!its.length) return null;
    if (its.length === 1 && its[0].t !== 'stroke' && its[0].t !== 'line') {
      var it = its[0]; return { cx: it.x + it.w / 2, cy: it.y + it.h / 2, w: it.w, h: it.h, rot: (it.rot || 0) * Math.PI / 180, single: it };
    }
    var x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    its.forEach(function (it) { corners(B.itemBox(it)).forEach(function (c) { x0 = Math.min(x0, c[0]); y0 = Math.min(y0, c[1]); x1 = Math.max(x1, c[0]); y1 = Math.max(y1, c[1]); }); });
    return { cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, w: x1 - x0, h: y1 - y0, rot: 0 };
  }
  B.frame = function () { var p = B.selPage(); return p && B.sel.length ? frameOf(p, B.sel) : null; };
  B.selPage = function () { return B.selPageId ? B.byId[B.selPageId] : null; };

  // moving, scaling and turning items, always from a copy taken when the drag began
  function moveItem(it, o, dx, dy) {
    if (it.pts) { it.pts = o.pts.map(function (v, i) { var stride = it.t === 'line' ? 2 : 3, k = i % stride; return k === 0 ? v + dx : k === 1 ? v + dy : v; }); }
    else { it.x = o.x + dx; it.y = o.y + dy; }
  }
  function scaleItem(it, o, fx, fy, sx, sy, ctx) {
    if (it.pts) {
      var stride = it.t === 'line' ? 2 : 3;
      it.pts = o.pts.map(function (v, i) { var k = i % stride; return k === 0 ? fx + (v - fx) * sx : k === 1 ? fy + (v - fy) * sy : v; });
      if (it.t === 'stroke') it.size = Math.max(0.5, o.size * Math.sqrt(Math.abs(sx * sy)));
      return;
    }
    var cx = o.x + o.w / 2, cy = o.y + o.h / 2, ncx = fx + (cx - fx) * sx, ncy = fy + (cy - fy) * sy;
    if (it.t === 'text') {
      it.size = Math.max(8, Math.round(o.size * Math.sqrt(Math.abs(sx * sy)) * 10) / 10);
      var m = G.measureText(ctx, it); it.w = m.w; it.h = m.h;
    } else { it.w = Math.max(4, o.w * Math.abs(sx)); it.h = Math.max(4, o.h * Math.abs(sy)); }
    it.x = ncx - it.w / 2; it.y = ncy - it.h / 2;
  }
  function rotateItem(it, o, cx, cy, a) {
    if (it.pts) {
      var stride = it.t === 'line' ? 2 : 3, out = o.pts.slice();
      for (var i = 0; i < out.length; i += stride) { var r = G.rotPt(o.pts[i], o.pts[i + 1], cx, cy, a); out[i] = r[0]; out[i + 1] = r[1]; }
      it.pts = out; return;
    }
    var c = G.rotPt(o.x + o.w / 2, o.y + o.h / 2, cx, cy, a);
    it.x = c[0] - o.w / 2; it.y = c[1] - o.h / 2;
    it.rot = Math.round(((o.rot || 0) + a * 180 / Math.PI) * 10) / 10 % 360;
  }
  var mctx = document.createElement('canvas').getContext('2d');
  B.measure = function (it) { var m = G.measureText(mctx, it); it.w = m.w; it.h = m.h; };

  /* ---------- the selection's buttons ---------- */
  B.selAction = function (what) {
    var p = B.selPage(); if (!p || !B.sel.length) return;
    var ids = B.sel.slice(), idx = function (it) { return ids.indexOf(it.id) >= 0; };
    if (what === 'delete') { B.edit(p, function () { p.items = p.items.filter(function (it) { return !idx(it); }); }, 'Delete'); B.select([]); return; }
    if (what === 'duplicate') {
      var copies = [];
      B.edit(p, function () {
        p.items.filter(idx).forEach(function (it) { var c = JSON.parse(JSON.stringify(it)); c.id = 'i' + B.uid(); moveItem(c, JSON.parse(JSON.stringify(c)), 24, 24); copies.push(c); });
        p.items = p.items.concat(copies);
      }, 'Duplicate');
      B.select(copies.map(function (c) { return c.id; })); return;
    }
    if (what === 'front' || what === 'back') {
      B.edit(p, function () {
        var a = p.items.filter(idx), rest = p.items.filter(function (it) { return !idx(it); });
        p.items = what === 'front' ? rest.concat(a) : a.concat(rest);
      }, what === 'front' ? 'Bring to front' : 'Send to back');
      return;
    }
    if (what === 'forward' || what === 'backward') {
      B.edit(p, function () {
        var arr = p.items.slice();
        if (what === 'forward') { for (var i = arr.length - 2; i >= 0; i--) if (idx(arr[i]) && !idx(arr[i + 1])) { var t = arr[i]; arr[i] = arr[i + 1]; arr[i + 1] = t; } }
        else { for (var j = 1; j < arr.length; j++) if (idx(arr[j]) && !idx(arr[j - 1])) { var u = arr[j]; arr[j] = arr[j - 1]; arr[j - 1] = u; } }
        p.items = arr;
      }, what === 'forward' ? 'Bring forward' : 'Send back');
    }
  };
  var clip = [];
  B.copySel = function () { var p = B.selPage(); if (!p) return; clip = p.items.filter(function (it) { return B.sel.indexOf(it.id) >= 0; }).map(function (it) { return JSON.parse(JSON.stringify(it)); }); };
  B.paste = function () {
    if (!clip.length) return;
    var p = B.page(), copies = clip.map(function (it) { var c = JSON.parse(JSON.stringify(it)); c.id = 'i' + B.uid(); moveItem(c, JSON.parse(JSON.stringify(c)), 20, 20); return c; });
    clip = copies.map(function (c) { return JSON.parse(JSON.stringify(c)); });
    B.edit(p, function () { p.items = p.items.concat(copies); }, 'Paste');
    B.setTool('select'); B.selPageId = p.id; B.select(copies.map(function (c) { return c.id; }));
  };
  B.nudge = function (dx, dy) {
    var p = B.selPage(); if (!p || !B.sel.length) return;
    B.edit(p, function () { p.items.forEach(function (it) { if (B.sel.indexOf(it.id) >= 0) moveItem(it, JSON.parse(JSON.stringify(it)), dx, dy); }); }, 'Move');
  };
  B.clearInk = function () {
    var p = B.page();
    B.edit(p, function () { p.items = p.items.filter(function (it) { return it.t === 'layer'; }); }, 'Clear my ink');
    B.temp[p.id] = [];
    B.select([]);
  };

  /* ---------- links and media on a document page ---------- */
  function linkAt(p, x, y) {
    var dp = B.dpage(p); if (!dp) return null;
    var inR = function (r) { return x >= r.x && y >= r.y && x <= r.x + r.w && y <= r.y + r.h; };
    for (var i = 0; i < (dp.media || []).length; i++) if (inR(dp.media[i])) return { media: dp.media[i] };
    for (var j = 0; j < (dp.links || []).length; j++) if (inR(dp.links[j])) return { link: dp.links[j] };
    return null;
  }
  B.follow = function (pn, hit) {
    if (hit.media) { B.playMedia(pn, hit.media); return; }
    var L = hit.link, p = pn.page();
    if (L.href && /^https?:\/\//i.test(L.href)) { window.open(L.href, '_blank', 'noopener'); return; }
    if (L.page != null) {
      for (var i = 0; i < B.pages.length; i++) if (B.pages[i].doc === p.doc && B.pages[i].idx === L.page) { B.go(i, 'next'); return; }
      B.toast('That slide is not on the board any more.');
    }
  };
  B.playMedia = function (pn, m) {
    B.stopMedia();
    var box = document.createElement('div'); box.className = 'media';
    var el = document.createElement(m.kind === 'audio' ? 'audio' : 'video');
    el.src = m.src; el.controls = true; el.autoplay = true; el.playsInline = true;
    el.addEventListener('error', function () { B.toast('This video or sound could not be played here.'); });
    var x = document.createElement('button'); x.type = 'button'; x.className = 'media-x'; x.textContent = 'Close'; x.onclick = B.stopMedia;
    box.appendChild(el); box.appendChild(x);
    box._m = m; box._pn = pn; pn.ovl.appendChild(box); B.media = box; B.layoutOverlays();
  };
  B.stopMedia = function () { if (B.media) { var v = B.media.querySelector('video,audio'); if (v) v.pause(); B.media.remove(); B.media = null; } };

  /* ---------- input ---------- */
  var MOVE_TOL = 6;
  B.attach = function (pn) {
    var el = pn.live, touches = {}, gesture = null, act = null;
    pn.live.dataset.tool = B.tool;
    var pt = function (e) { return pn.toPage(e.clientX, e.clientY); };
    var pressure = function (e) { return e.pointerType === 'pen' ? Math.max(0.08, Math.min(1, e.pressure || 0.5)) : 0.5; };
    var nTouch = function () { return Object.keys(touches).length; };

    el.addEventListener('pointerdown', function (e) {
      if (e.button === 2) return;
      B.closeTrays && B.closeTrays();
      if (e.pointerType === 'pen') B.penSeen = true;
      try { el.setPointerCapture(e.pointerId); } catch (err) {}
      if (e.pointerType === 'touch') {
        touches[e.pointerId] = { x: e.clientX, y: e.clientY };
        if (nTouch() >= 2) {   // a second finger: whatever the first started becomes a pinch
          if (act && act.cancel) act.cancel();
          act = null; startGesture(); e.preventDefault(); return;
        }
      }
      if (gesture) return;
      var p = pn.page(); if (!p) return;
      // stage 2: an instrument (ruler, protractor, compass) on top of the page takes the pointer first
      if (B.preDown) { var pre = B.preDown(pn, p, pt(e), e, pressure(e)); if (pre) { act = pre; e.preventDefault(); return; } }
      var hand = B.tool === 'hand' || e.button === 1 || B.spaceDown || (e.pointerType === 'touch' && B.penSeen && B.tool !== 'pointer' && B.tool !== 'select' && B.tool !== 'crop');
      if (hand) { act = panAct(e); return; }
      var T = TOOLS[B.tool]; if (!T) return;
      act = T(pn, p, pt(e), e, pressure(e)) || null;
      e.preventDefault();
    });
    el.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch' && touches[e.pointerId]) touches[e.pointerId] = { x: e.clientX, y: e.clientY };
      if (gesture) { moveGesture(); return; }
      if (act && act.move) {
        var list = e.getCoalescedEvents ? e.getCoalescedEvents() : null;
        if (act.coalesced && list && list.length) list.forEach(function (c) { act.move(pt(c), c, pressure(c)); });
        else act.move(pt(e), e, pressure(e));
        return;
      }
      if (B.hover) B.hover(pn, pt(e), e);
      // hovering: the laser follows a mouse or a hovering pen; the eraser shows its circle
      if (B.tool === 'laser' && e.pointerType !== 'touch') laserAt(pn, pt(e));
      if (B.tool === 'eraser' && e.pointerType !== 'touch') { B.eraserAt = { pn: pn, p: pt(e) }; B.renderLive(); }
      if (B.tool === 'pointer') { var h = linkAt(pn.page(), pt(e).x, pt(e).y); el.style.cursor = h ? 'pointer' : ''; }
    });
    var end = function (e, cancelled) {
      if (e.pointerType === 'touch') delete touches[e.pointerId];
      if (gesture) { if (nTouch() < 2) { gesture = null; } return; }
      if (act) { var a = act; act = null; if (cancelled) { if (a.cancel) a.cancel(); } else if (a.up) a.up(pt(e), e); }
    };
    el.addEventListener('pointerup', function (e) { end(e, false); });
    el.addEventListener('pointercancel', function (e) { end(e, true); });
    el.addEventListener('pointerleave', function (e) { if (e.pointerType !== 'touch' && !act) { if (B.laser && B.laser.mode === 'dot') { B.laser = null; B.renderLive(); } if (B.eraserAt) { B.eraserAt = null; B.renderLive(); } } });
    el.addEventListener('wheel', function (e) {
      e.preventDefault();
      var r = el.getBoundingClientRect();
      if (e.ctrlKey || e.metaKey) pn.zoomAt(Math.exp(-e.deltaY * 0.0022), e.clientX - r.left, e.clientY - r.top);
      else pn.pan(-e.deltaX, -e.deltaY);
    }, { passive: false });
    el.addEventListener('contextmenu', function (e) { e.preventDefault(); });

    function startGesture() {
      var ids = Object.keys(touches).slice(0, 2), a = touches[ids[0]], b = touches[ids[1]];
      gesture = { ids: ids, d: Math.hypot(a.x - b.x, a.y - b.y) || 1, mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2 };
    }
    function moveGesture() {
      var a = touches[gesture.ids[0]], b = touches[gesture.ids[1]]; if (!a || !b) return;
      var d = Math.hypot(a.x - b.x, a.y - b.y) || 1, mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, r = el.getBoundingClientRect();
      pn.view.x += mx - gesture.mx; pn.view.y += my - gesture.my;
      pn.zoomAt(d / gesture.d, mx - r.left, my - r.top);
      gesture.d = d; gesture.mx = mx; gesture.my = my;
    }
    function panAct(e) {
      var lx = e.clientX, ly = e.clientY;
      el.classList.add('panning');
      return {
        move: function (_, ev) { pn.pan(ev.clientX - lx, ev.clientY - ly); lx = ev.clientX; ly = ev.clientY; },
        up: function () { el.classList.remove('panning'); }, cancel: function () { el.classList.remove('panning'); }
      };
    }
  };

  /* ---------- each tool: (pane, page, point, event, pressure) -> { move, up, cancel } ---------- */
  var TOOLS = B.TOOLS = {};   // stage 2 files add tools here: TOOLS[name] = function (pn, page, point, event, pressure) -> { move, up, cancel }
  B.live = null;   // what the live layer shows: { pn, draw(ctx) }

  function inkTool(kind) {
    return function (pn, p, q, e, pr) {
      var o = kind === 'hl' ? B.opt.hl : B.opt.pen, fading = kind === 'pen' && o.fading;
      var dark = B.isDark(p), color = o.color;
      if (B.inkSnap) q = B.inkSnap(q, true, pn) || q;   // stage 2: a pen near a ruler's edge follows the edge
      var pts = [q.x, q.y, pr], sx = e.clientX, sy = e.clientY, moved = false, straight = false;
      var hold = null, hit = linkAt(p, q.x, q.y);
      if (hit) hold = setTimeout(function () { if (!moved) { cancel(); B.follow(pn, hit); } }, 600);   // a long press acts as a click
      var stroke = { t: 'stroke', tool: kind, color: color, size: o.size, pts: pts };
      if (kind === 'hl' && dark) stroke.dark = true;
      B.live = { pn: pn, draw: function (ctx) { G.drawStroke(ctx, stroke); } }; B.renderLive();
      function cancel() { clearTimeout(hold); B.live = null; B.renderLive(); }
      return {
        coalesced: true,
        move: function (r, ev, prs) {
          if (B.inkSnap) r = B.inkSnap(r, false, pn) || r;
          if (!moved && Math.hypot(ev.clientX - sx, ev.clientY - sy) > MOVE_TOL) { moved = true; clearTimeout(hold); }
          straight = ev.shiftKey;
          if (straight) stroke.pts = [pts[0], pts[1], pts[2], r.x, r.y, prs];
          else { if (stroke.pts !== pts) stroke.pts = pts; pts.push(r.x, r.y, prs); }
          B.renderLive();
        },
        up: function () {
          clearTimeout(hold);
          var final = straight ? stroke.pts : G.smooth(pts);
          if (kind === 'hl') { var lev = G.snapLevel(final); if (lev) { final = lev; stroke.flat = true; } }
          stroke.pts = final; stroke.id = 'i' + B.uid();
          B.live = null;
          if (fading) { (B.temp[p.id] = B.temp[p.id] || []).push({ item: stroke, born: performance.now() }); B.render(); }
          else {
            // stage 2: B.inkDone(stroke, page, kind) may give items to put instead (ink to exact shape); null keeps the ink
            var instead = B.inkDone ? B.inkDone(stroke, p, kind) : null;
            if (instead && instead.length) B.edit(p, function () { p.items = p.items.concat(instead); }, 'Shape');
            else B.edit(p, function () { p.items.push(stroke); }, kind === 'hl' ? 'Highlighter' : 'Pen');
          }
          B.renderLive();
        },
        cancel: cancel
      };
    };
  }
  TOOLS.pen = inkTool('pen');
  TOOLS.hl = inkTool('hl');

  TOOLS.eraser = function (pn, p, q) {
    var before = B.snap(p), o = B.opt.eraser, r = (o.mode === 'area' ? o.size : 10) / pn.view.z;
    var rub = function (x, y) {
      var changed = false;
      if (o.mode === 'area') {
        var out = [];
        p.items.forEach(function (it) {
          if (it.t !== 'stroke') { out.push(it); return; }
          var pieces = G.eraseArea(it, x, y, r);
          if (!pieces) { out.push(it); return; }
          changed = true;
          pieces.forEach(function (pc) { if (pc.length >= 3) { var c = JSON.parse(JSON.stringify(it)); c.id = 'i' + B.uid(); c.pts = pc; out.push(c); } });
        });
        if (changed) p.items = out;
      } else {
        var n = p.items.length;
        p.items = p.items.filter(function (it) { return !((it.t === 'stroke' || it.t === 'line' || it.t === 'shape' || (B.kinds[it.t] && B.kinds[it.t].erasable && B.kinds[it.t].erasable(it))) && hitItem(it, x, y, r)); });
        changed = p.items.length !== n;
      }
      // fading ink goes too
      var tmp = B.temp[p.id]; if (tmp) B.temp[p.id] = tmp.filter(function (f) { return !G.strokeHit(f.item, x, y, r); });
      if (changed) B.render();
    };
    var lx = q.x, ly = q.y;
    rub(q.x, q.y); B.eraserAt = { pn: pn, p: q }; B.renderLive();
    return {
      move: function (s) {
        // rub along the path so a fast swipe misses nothing
        var d = Math.hypot(s.x - lx, s.y - ly), n = Math.max(1, Math.ceil(d / (r * 0.7)));
        for (var i = 1; i <= n; i++) rub(lx + (s.x - lx) * i / n, ly + (s.y - ly) * i / n);
        lx = s.x; ly = s.y; B.eraserAt = { pn: pn, p: s }; B.renderLive();
      },
      up: function (s, e) { B.commit(p, before, 'Eraser'); if (e.pointerType === 'touch') B.eraserAt = null; B.render(); },
      cancel: function () { B.commit(p, before, 'Eraser'); B.eraserAt = null; B.render(); }
    };
  };

  function laserAt(pn, q) {
    var now = performance.now(), L = B.laser;
    if (!L || L.pn !== pn) L = B.laser = { pn: pn, trail: [], mode: B.opt.laser.mode };
    L.mode = B.opt.laser.mode; L.at = q; L.t = now;
    if (L.mode === 'trail') { L.trail.push({ x: q.x, y: q.y, t: now }); }
    B.renderLive(); laserTick();
  }
  var laserRaf = 0;
  function laserTick() {
    if (laserRaf) return;
    laserRaf = requestAnimationFrame(function () {
      laserRaf = 0; var L = B.laser; if (!L) return;
      var now = performance.now();
      L.trail = L.trail.filter(function (p) { return now - p.t < 700; });
      B.renderLive();
      if (L.trail.length) laserTick();
    });
  }
  TOOLS.laser = function (pn, p, q, e) {
    laserAt(pn, q);
    return {
      move: function (s) { laserAt(pn, s); },
      up: function (s, ev) { if (ev.pointerType !== 'mouse') setTimeout(function () { if (B.laser && B.laser.pn === pn) { B.laser.at = null; B.renderLive(); laserTick(); } }, 400); }
    };
  };

  TOOLS.pointer = function (pn, p, q, e) {
    // stage 2: tapping a maths object with the pointer works it (flip a counter, shade a square): B.kinds[t].tap(it, lx, ly) -> true if it changed
    var obj = B.hitTop(p, q.x, q.y, 2, function (it) { var K = B.kinds[it.t]; return K && (K.tap || K.press); });
    // press(pn, page, item, point, event) -> an action of its own (drag a copy out, hold to edit), or null
    if (obj && B.kinds[obj.t].press) { var pa = B.kinds[obj.t].press(pn, p, obj, q, e); if (pa) return pa; }
    if (obj && !B.kinds[obj.t].tap) obj = null;
    if (obj) return { up: function (s) { if (Math.hypot(s.x - q.x, s.y - q.y) > 8) return; var l = localPt(obj, s.x, s.y); B.edit(p, function () { B.kinds[obj.t].tap(obj, l.x, l.y); }, 'Change ' + (B.kinds[obj.t].label || 'object')); } };
    var hit = linkAt(p, q.x, q.y);
    return { up: function (s) { if (hit && linkAt(p, s.x, s.y) === null) return; if (hit) B.follow(pn, hit); } };
  };

  TOOLS.shape = function (pn, p, q) {
    var o = B.opt.shape, kind = o.kind, isLine = G.LINES[kind], end = q, shift = false, sx = q.x, sy = q.y;
    var build = function () {
      var x2 = end.x, y2 = end.y;
      if (isLine) {
        if (shift) { var a = Math.round(Math.atan2(y2 - sy, x2 - sx) / (Math.PI / 4)) * Math.PI / 4, d = Math.hypot(x2 - sx, y2 - sy); x2 = sx + Math.cos(a) * d; y2 = sy + Math.sin(a) * d; }
        return { t: 'line', kind: kind, pts: [sx, sy, x2, y2], stroke: o.color, lw: o.lw };
      }
      var w = x2 - sx, h = y2 - sy;
      if (shift) {
        var m = Math.max(Math.abs(w), Math.abs(h)), ratio = kind === 'triangle' || kind === 'polygon' || kind === 'star' ? (kind === 'triangle' ? Math.sqrt(3) / 2 : 1) : 1;
        w = (w < 0 ? -1 : 1) * m; h = (h < 0 ? -1 : 1) * m * ratio;
      }
      return { t: 'shape', kind: kind, x: Math.min(sx, sx + w), y: Math.min(sy, sy + h), w: Math.abs(w), h: Math.abs(h), rot: 0, stroke: o.color, fill: o.fill, lw: o.lw, sides: o.sides };
    };
    var cur = build();
    B.live = { pn: pn, draw: function (ctx) { B.drawItem(ctx, cur, p); } }; B.renderLive();
    return {
      move: function (s, e) { end = s; shift = e.shiftKey; cur = build(); B.renderLive(); },
      up: function (s, e) {
        B.live = null;
        var screenSize = Math.hypot(end.x - sx, end.y - sy) * pn.view.z;
        if (screenSize < 6) {   // a tap: a shape of a sensible size where it was tapped
          var D = 140 / Math.max(pn.view.z, 0.2) * Math.min(1, pn.view.z * 1.5);
          D = Math.max(60, Math.min(220, D));
          end = { x: sx + D, y: sy + (isLine ? 0 : D) };
          if (kind === 'triangle') end.y = sy + D * Math.sqrt(3) / 2;
          cur = build();
        }
        cur.id = 'i' + B.uid();
        B.edit(p, function () { p.items.push(cur); }, 'Shape');
        B.renderLive();
      },
      cancel: function () { B.live = null; B.renderLive(); }
    };
  };

  /* select: tap an object, drag a box, then move, resize with the corners, turn with the round handle */
  B.handles = function (pn) {
    var f = B.frame(); if (!f || B.selPage() !== pn.page()) return null;
    var z = pn.view.z, hw = f.w / 2, hh = f.h / 2;
    var pts = { nw: [-hw, -hh], ne: [hw, -hh], se: [hw, hh], sw: [-hw, hh], rot: [0, -hh - 30 / z] };
    var out = {};
    Object.keys(pts).forEach(function (k) { var r = G.rotPt(f.cx + pts[k][0], f.cy + pts[k][1], f.cx, f.cy, f.rot); out[k] = { x: r[0], y: r[1] }; });
    out.f = f; return out;
  };
  TOOLS.select = function (pn, p, q, e) {
    var z = pn.view.z, tol = 7 / z, hs = B.selPage() === p ? B.handles(pn) : null;
    var grab = null;
    if (hs) Object.keys(hs).forEach(function (k) { if (k !== 'f' && Math.hypot(hs[k].x - q.x, hs[k].y - q.y) < (e.pointerType === 'mouse' ? 10 : 22) / z) grab = k; });
    if (!grab) {
      var hit = B.hitTop(p, q.x, q.y, tol);
      if (hit) {
        if (B.sel.indexOf(hit.id) < 0 || B.selPageId !== p.id) {
          B.selPageId = p.id; B.select(e.shiftKey && B.selPageId === p.id ? B.sel.concat([hit.id]) : [hit.id]);
        }
        grab = 'move';
      }
    }
    if (grab) {
      var before = B.snap(p), f = B.frame(), orig = {};
      p.items.forEach(function (it) { if (B.sel.indexOf(it.id) >= 0) orig[it.id] = JSON.parse(JSON.stringify(it)); });
      var each = function (fn) { p.items.forEach(function (it) { if (orig[it.id]) fn(it, orig[it.id]); }); };
      var a0 = Math.atan2(q.y - f.cy, q.x - f.cx), moved = false;
      return {
        move: function (s, ev) {
          moved = true;
          if (grab === 'move') each(function (it, o) { moveItem(it, o, s.x - q.x, s.y - q.y); });
          else if (grab === 'rot') {
            var a = Math.atan2(s.y - f.cy, s.x - f.cx) - a0;
            if (ev.shiftKey) a = Math.round(a / (Math.PI / 12)) * (Math.PI / 12);
            each(function (it, o) { rotateItem(it, o, f.cx, f.cy, a); });
          } else {
            // the opposite corner stays where it is
            var opp = { nw: 'se', ne: 'sw', se: 'nw', sw: 'ne' }[grab], sign = { nw: [-1, -1], ne: [1, -1], se: [1, 1], sw: [-1, 1] };
            var lp = G.rotPt(s.x, s.y, f.cx, f.cy, -f.rot), fx = f.cx + sign[opp][0] * f.w / 2, fy = f.cy + sign[opp][1] * f.h / 2;
            var nw = (lp[0] - fx) * sign[grab][0], nh = (lp[1] - fy) * sign[grab][1];
            var sx = Math.max(0.05, nw / (f.w || 1)), sy = Math.max(0.05, nh / (f.h || 1));
            var keep = ev.shiftKey || (f.single && (f.single.t === 'text' || f.single.t === 'layer' && B.layerOf(f.single) && B.layerOf(f.single).kind === 'picture'));
            if (keep) { var k = Math.max(sx, sy); sx = sy = k; }
            if (f.single) {
              var it = f.single, o = orig[it.id];
              // in the item's own frame: scale about the fixed corner, then turn back
              var w2 = o.w * sx, h2 = o.h * sy;
              if (it.t === 'text') { it.size = Math.max(8, Math.round(o.size * Math.sqrt(sx * sy) * 10) / 10); B.measure(it); w2 = it.w; h2 = it.h; }
              else { it.w = w2; it.h = h2; }
              var lcx = fx + sign[grab][0] * w2 / 2, lcy = fy + sign[grab][1] * h2 / 2, c = G.rotPt(lcx, lcy, f.cx, f.cy, f.rot);
              it.x = c[0] - w2 / 2; it.y = c[1] - h2 / 2;
            } else each(function (it, o) { scaleItem(it, o, fx, fy, sx, sy, mctx); });
          }
          B.render();
        },
        up: function () { if (moved) B.commit(p, before, grab === 'move' ? 'Move' : grab === 'rot' ? 'Turn' : 'Resize'); B.render(); B.renderLive(); },
        cancel: function () { p.items.forEach(function (it, i) { if (orig[it.id]) p.items[i] = orig[it.id]; }); B.render(); }
      };
    }
    // a box drawn on empty paper selects what is inside it
    if (!e.shiftKey) B.select([]);
    var box = { x0: q.x, y0: q.y, x1: q.x, y1: q.y };
    B.live = { pn: pn, draw: function (ctx) {
      ctx.save(); ctx.setLineDash([6 / z, 4 / z]); ctx.lineWidth = 1.5 / z; ctx.strokeStyle = '#0072B2'; ctx.fillStyle = 'rgba(0,114,178,.08)';
      var x = Math.min(box.x0, box.x1), y = Math.min(box.y0, box.y1), w = Math.abs(box.x1 - box.x0), h = Math.abs(box.y1 - box.y0);
      ctx.fillRect(x, y, w, h); ctx.strokeRect(x, y, w, h); ctx.restore();
    } };
    return {
      move: function (s) { box.x1 = s.x; box.y1 = s.y; B.renderLive(); },
      up: function () {
        B.live = null;
        var x = Math.min(box.x0, box.x1), y = Math.min(box.y0, box.y1), X = Math.max(box.x0, box.x1), Y = Math.max(box.y0, box.y1);
        if (X - x < 3 / z && Y - y < 3 / z) { B.renderLive(); return; }
        var hid = B.hiddenSet(p), ids = [];
        p.items.forEach(function (it) {
          if (B.itemHidden(p, it, hid)) return;
          if (it.t === 'stroke') { for (var i = 0; i < it.pts.length; i += 3) if (it.pts[i] >= x && it.pts[i] <= X && it.pts[i + 1] >= y && it.pts[i + 1] <= Y) { ids.push(it.id); return; } return; }
          var cs = corners(B.itemBox(it)), inside = cs.every(function (c) { return c[0] >= x && c[0] <= X && c[1] >= y && c[1] <= Y; });
          if (inside) ids.push(it.id);
        });
        B.selPageId = p.id; B.select(ids);
      },
      cancel: function () { B.live = null; B.renderLive(); }
    };
  };

  /* text: tap to type; Enter finishes, Shift+Enter starts a new line; tap a text with the Text tool to change it */
  var ed = null;
  TOOLS.text = function (pn, p, q) {
    if (ed) { B.finishText(); return null; }
    var hit = B.hitTop(p, q.x, q.y, 4 / pn.view.z, function (it) { return it.t === 'text'; });
    return { up: function () { B.startText(pn, p, hit, q); } };
  };
  B.startText = function (pn, p, item, q) {
    var o = B.opt.text, isNew = !item;
    if (isNew) item = { id: 'i' + B.uid(), t: 'text', x: q.x, y: q.y - o.size * 0.7, w: 10, h: 10, rot: 0, text: '', size: o.size, bold: o.bold, color: B.isDark(p) && o.color === BLACK ? '#ffffff' : o.color };
    else { o.size = item.size; o.bold = item.bold; o.color = item.color; }
    var ta = document.createElement('textarea');
    ta.className = 'ted'; ta.value = item.text; ta.setAttribute('aria-label', 'Type on the board'); ta.spellcheck = false;
    pn.ovl.appendChild(ta);
    ed = { pn: pn, p: p, item: item, isNew: isNew, ta: ta, before: B.snap(p) };
    B.editingId = item.id; B.render();
    ta.addEventListener('input', layoutEditor);
    ta.addEventListener('keydown', function (e) {
      e.stopPropagation();
      if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); B.finishText(); }
      else if (e.key === 'Escape') { e.preventDefault(); B.finishText(); }
    });
    ta.addEventListener('blur', function () { setTimeout(function () { if (ed && ed.ta === ta && document.activeElement !== ta && !B.keepEditor) B.finishText(); }, 120); });
    layoutEditor();
    setTimeout(function () { ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length); }, 0);
    B.hooks.change.forEach(function (f) { f(); });
  };
  function layoutEditor() {
    if (!ed) return;
    var it = ed.item, pn = ed.pn, z = pn.view.z, ta = ed.ta;
    it.text = ta.value; it.size = B.opt.text.size; it.bold = B.opt.text.bold; it.color = B.opt.text.color;
    B.measure(it);
    var s = pn.toScreen(it.x, it.y);
    ta.style.left = s.x + 'px'; ta.style.top = s.y + 'px';
    ta.style.font = (it.bold ? '700 ' : '400 ') + (it.size * z) + 'px ' + G.FONT;
    ta.style.lineHeight = '1.25'; ta.style.color = it.color;
    ta.style.width = Math.max(40, (it.w + it.size) * z) + 'px'; ta.style.height = Math.max(it.size * 1.3, it.h) * z + 'px';
    ta.style.padding = (2 * z + it.size * 0.1 * z) + 'px ' + (2 * z) + 'px 0';
    ta.style.transform = it.rot ? 'rotate(' + it.rot + 'deg)' : '';
    ta.style.transformOrigin = (it.w / 2 * z) + 'px ' + (it.h / 2 * z) + 'px';
  }
  B.textChanged = function () { if (ed) { layoutEditor(); ed.ta.focus(); } };
  B.editing = function () { return !!ed; };
  B.finishText = function () {
    if (!ed) return;
    var e = ed; ed = null; B.editingId = null;
    e.item.text = e.ta.value.replace(/\s+$/, ''); e.ta.remove();
    var p = e.p, it = e.item;
    B.measure(it);
    if (e.isNew) { if (it.text) p.items.push(it); }
    else if (!it.text) p.items = p.items.filter(function (x) { return x !== it; });
    B.commit(p, e.before, 'Text');
    B.render(); B.hooks.change.forEach(function (f) { f(); });
  };
  B.insertSymbol = function (ch) {
    if (!ed) { B.toast('Tap the page where the text should go, then choose the symbol.'); return; }
    var ta = ed.ta, a = ta.selectionStart, b = ta.selectionEnd;
    ta.value = ta.value.slice(0, a) + ch + ta.value.slice(b);
    ta.setSelectionRange(a + ch.length, a + ch.length); layoutEditor(); ta.focus();
  };
  TOOLS.pointer.press = true; TOOLS.eraser.kinds = true;   // stage 2: manip.js's stand-in wrappers step aside
  TOOLS.hand = function () { return null; };

  /* ---------- the live layer: the stroke being drawn, the selection, the laser, the eraser ---------- */
  B.drawLive = function (pn) {
    var c = pn.live, ctx = c.getContext('2d'), d = pn.dpr, v = pn.view;
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, c.width, c.height);
    ctx.setTransform(v.z * d, 0, 0, v.z * d, v.x * d, v.y * d);
    var p = pn.page(), z = v.z;
    if (B.live && B.live.pn === pn) B.live.draw(ctx);
    (B.liveExtras || []).forEach(function (f) { try { f(ctx, pn, p, z); } catch (err) { console.warn(err); } });   // stage 2: instruments
    if (B.tool === 'pointer' && p) {   // where the links are
      var dp = B.dpage(p);
      if (dp) (dp.links || []).forEach(function (L) { ctx.save(); ctx.setLineDash([5 / z, 4 / z]); ctx.strokeStyle = '#0072B2'; ctx.lineWidth = 2 / z; ctx.strokeRect(L.x, L.y, L.w, L.h); ctx.restore(); });
    }
    var hs = B.handles(pn);
    if (hs) {
      var f = hs.f;
      ctx.save(); ctx.translate(f.cx, f.cy); ctx.rotate(f.rot);
      ctx.lineWidth = 1.5 / z; ctx.strokeStyle = '#0072B2'; ctx.setLineDash([6 / z, 4 / z]);
      ctx.strokeRect(-f.w / 2, -f.h / 2, f.w, f.h); ctx.setLineDash([]);
      ctx.beginPath(); ctx.moveTo(0, -f.h / 2); ctx.lineTo(0, -f.h / 2 - 30 / z); ctx.stroke();
      ctx.restore();
      ['nw', 'ne', 'se', 'sw'].forEach(function (k) { var h = hs[k], s = 9 / z; ctx.fillStyle = '#fff'; ctx.strokeStyle = '#0072B2'; ctx.lineWidth = 2 / z; ctx.fillRect(h.x - s, h.y - s, s * 2, s * 2); ctx.strokeRect(h.x - s, h.y - s, s * 2, s * 2); });
      ctx.beginPath(); ctx.arc(hs.rot.x, hs.rot.y, 9 / z, 0, Math.PI * 2); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 2 / z; ctx.strokeStyle = '#0072B2'; ctx.stroke();
    }
    var L = B.laser;
    if (L && L.pn === pn) {
      var now = performance.now();
      if (L.mode === 'trail' && L.trail.length > 1) {
        ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        for (var i = 1; i < L.trail.length; i++) {
          var a = L.trail[i - 1], b = L.trail[i], age = (now - b.t) / 700;
          ctx.strokeStyle = 'rgba(255,40,30,' + Math.max(0, 0.9 * (1 - age)) + ')'; ctx.lineWidth = (8 * (1 - age) + 2) / z;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
      if (L.at) {
        ctx.beginPath(); ctx.arc(L.at.x, L.at.y, 11 / z, 0, Math.PI * 2); ctx.fillStyle = 'rgba(255,40,30,.28)'; ctx.fill();
        ctx.beginPath(); ctx.arc(L.at.x, L.at.y, 6 / z, 0, Math.PI * 2); ctx.fillStyle = '#ff2a1e'; ctx.fill();
        ctx.lineWidth = 1.5 / z; ctx.strokeStyle = '#fff'; ctx.stroke();
      }
    }
    var E = B.eraserAt;
    if (E && E.pn === pn && B.tool === 'eraser') {
      var r = (B.opt.eraser.mode === 'area' ? B.opt.eraser.size : 10) / z;
      ctx.beginPath(); ctx.arc(E.p.x, E.p.y, r, 0, Math.PI * 2); ctx.lineWidth = 1.5 / z; ctx.strokeStyle = '#333'; ctx.stroke();
      ctx.lineWidth = 1 / z; ctx.strokeStyle = '#fff'; ctx.beginPath(); ctx.arc(E.p.x, E.p.y, r - 1.5 / z, 0, Math.PI * 2); ctx.stroke();
    }
  };

  /* ---------- overlays that follow the page: shade, media, play buttons, selection buttons, text editor ---------- */
  B.layoutOverlays = function () {
    B.panes.forEach(function (pn) {
      var p = pn.page(); if (!p || pn.el.hidden) return;
      var tl = pn.toScreen(0, 0), z = pn.view.z;
      // the shade
      var sh = pn.ovl.querySelector('.shade');
      if (p.shade) {
        if (!sh) sh = makeShade(pn);
        var s = p.shade;
        sh.style.left = (tl.x + s.x0 * p.w * z) + 'px'; sh.style.top = (tl.y + s.y0 * p.h * z) + 'px';
        sh.style.width = Math.max(0, (s.x1 - s.x0) * p.w * z) + 'px'; sh.style.height = Math.max(0, (s.y1 - s.y0) * p.h * z) + 'px';
        sh.hidden = false;
      } else if (sh) sh.hidden = true;
      // play buttons on video and sound (Pointer tool)
      pn.ovl.querySelectorAll('.playbtn').forEach(function (b) { b.remove(); });
      var dp = B.dpage(p);
      if (dp && B.tool === 'pointer') (dp.media || []).forEach(function (m) {
        var b = document.createElement('button'); b.type = 'button'; b.className = 'playbtn';
        b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z"/></svg><span>' + (m.kind === 'audio' ? 'Play the sound' : 'Play the video') + '</span>';
        var c = pn.toScreen(m.x + m.w / 2, m.y + m.h / 2); b.style.left = c.x + 'px'; b.style.top = c.y + 'px';
        b.onclick = function () { B.playMedia(pn, m); };
        pn.ovl.appendChild(b);
      });
      if (B.media && B.media._pn === pn) {
        var m = B.media._m, a = pn.toScreen(m.x, m.y);
        B.media.style.left = a.x + 'px'; B.media.style.top = a.y + 'px'; B.media.style.width = Math.max(220, m.w * z) + 'px'; B.media.style.height = Math.max(m.kind === 'audio' ? 60 : 140, m.h * z) + 'px';
      }
      if (ed && ed.pn === pn) layoutEditor();
    });
    // the selection's own buttons, just above it
    var bar = document.getElementById('selbar');
    if (bar) {
      var f = B.frame(), pn = B.panes.filter(function (q) { return q.page() === B.selPage() && !q.el.hidden; })[0];
      if (f && pn && B.tool === 'select') {
        var top = Infinity, cx = 0;
        corners({ x: f.cx - f.w / 2, y: f.cy - f.h / 2, w: f.w, h: f.h, rot: f.rot * 180 / Math.PI }).forEach(function (c) { var s = pn.toScreen(c[0], c[1]); top = Math.min(top, s.y); cx += s.x / 4; });
        var r = pn.el.getBoundingClientRect(), y = r.top + top - 92;
        if (y < r.top + 6) { var bottom = -Infinity; corners({ x: f.cx - f.w / 2, y: f.cy - f.h / 2, w: f.w, h: f.h, rot: f.rot * 180 / Math.PI }).forEach(function (c) { bottom = Math.max(bottom, pn.toScreen(c[0], c[1]).y); }); y = Math.min(r.top + bottom + 14, r.bottom - 56); }
        bar.hidden = false;
        var bw = bar.offsetWidth;
        bar.style.left = Math.max(6, Math.min(window.innerWidth - bw - 6, r.left + cx - bw / 2)) + 'px'; bar.style.top = Math.max(6, y) + 'px';
      } else bar.hidden = true;
    }
  };
  B.on('render', B.layoutOverlays);
  B.on('change', B.layoutOverlays);

  function makeShade(pn) {
    var sh = document.createElement('div'); sh.className = 'shade';
    sh.innerHTML = '<span class="grip t" aria-hidden="true"></span><span class="grip b"><i>Drag to reveal</i></span><span class="grip l" aria-hidden="true"></span><span class="grip r" aria-hidden="true"></span>';
    sh.setAttribute('role', 'img'); sh.setAttribute('aria-label', 'Screen shade: drag its edges to reveal the page');
    pn.ovl.appendChild(sh);
    sh.addEventListener('pointerdown', function (e) {
      var p = pn.page(); if (!p || !p.shade) return;
      e.preventDefault(); e.stopPropagation();
      try { sh.setPointerCapture(e.pointerId); } catch (err) {}
      var r = sh.getBoundingClientRect(), fx = (e.clientX - r.left) / (r.width || 1), fy = (e.clientY - r.top) / (r.height || 1);
      // the edge nearest the pointer moves (a grip says which)
      var g = e.target.closest && e.target.closest('.grip'), edge;
      if (g) edge = g.classList.contains('t') ? 't' : g.classList.contains('b') ? 'b' : g.classList.contains('l') ? 'l' : 'r';
      else { var d = { t: fy * r.height, b: (1 - fy) * r.height, l: fx * r.width, r: (1 - fx) * r.width }; edge = Object.keys(d).sort(function (a, b) { return d[a] - d[b]; })[0]; }
      var before = B.snap(p), start = JSON.parse(JSON.stringify(p.shade)), q0 = pn.toPage(e.clientX, e.clientY);
      var mv = function (ev) {
        var q = pn.toPage(ev.clientX, ev.clientY), dx = (q.x - q0.x) / p.w, dy = (q.y - q0.y) / p.h, s = p.shade;
        if (edge === 't') s.y0 = clamp(start.y0 + dy, 0, s.y1);
        if (edge === 'b') s.y1 = clamp(start.y1 + dy, s.y0, 1);
        if (edge === 'l') s.x0 = clamp(start.x0 + dx, 0, s.x1);
        if (edge === 'r') s.x1 = clamp(start.x1 + dx, s.x0, 1);
        B.layoutOverlays();
      };
      var up = function () { sh.removeEventListener('pointermove', mv); sh.removeEventListener('pointerup', up); sh.removeEventListener('pointercancel', up); B.commit(p, before, 'Shade'); };
      sh.addEventListener('pointermove', mv); sh.addEventListener('pointerup', up); sh.addEventListener('pointercancel', up);
    });
    return sh;
  }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  B.toggleShade = function () {
    var p = B.page();
    B.edit(p, function () { p.shade = p.shade ? null : { x0: 0, y0: 0, x1: 1, y1: 1 }; }, 'Shade');
    B.layoutOverlays();
  };

  /* ---------- spotlight and magnifier (over the whole board) ---------- */
  B.spot = null;
  B.toggleSpot = function (shape) {
    var host = document.getElementById('spot');
    if (B.spot && !shape) { B.spot = null; host.hidden = true; B.hooks.change.forEach(function (f) { f(); }); return; }
    var r = host.parentNode.getBoundingClientRect();
    B.spot = B.spot || { x: r.width / 2, y: r.height / 2, w: Math.min(r.width, r.height) * 0.45, h: Math.min(r.width, r.height) * 0.45, shape: 'circle' };
    if (shape) B.spot.shape = shape;
    host.hidden = false; drawSpot(); B.hooks.change.forEach(function (f) { f(); });
  };
  function drawSpot() {
    var host = document.getElementById('spot'), c = host.querySelector('canvas'), S = B.spot; if (!S) return;
    var W = host.clientWidth, H = host.clientHeight, d = window.devicePixelRatio || 1;
    if (c.width !== Math.round(W * d) || c.height !== Math.round(H * d)) { c.width = Math.round(W * d); c.height = Math.round(H * d); }
    var ctx = c.getContext('2d'); ctx.setTransform(d, 0, 0, d, 0, 0); ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(8,12,10,.86)'; ctx.beginPath(); ctx.rect(0, 0, W, H);
    if (S.shape === 'circle') ctx.ellipse(S.x, S.y, S.w / 2, S.h / 2, 0, 0, Math.PI * 2, true);
    else { ctx.moveTo(S.x - S.w / 2, S.y - S.h / 2); ctx.lineTo(S.x - S.w / 2, S.y + S.h / 2); ctx.lineTo(S.x + S.w / 2, S.y + S.h / 2); ctx.lineTo(S.x + S.w / 2, S.y - S.h / 2); ctx.closePath(); }
    ctx.fill('evenodd');
    ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(224,178,62,.9)'; ctx.beginPath();
    if (S.shape === 'circle') ctx.ellipse(S.x, S.y, S.w / 2, S.h / 2, 0, 0, Math.PI * 2); else ctx.rect(S.x - S.w / 2, S.y - S.h / 2, S.w, S.h);
    ctx.stroke();
    // a resize grip at the bottom right
    var gx = S.x + (S.shape === 'circle' ? S.w / 2 * Math.SQRT1_2 : S.w / 2), gy = S.y + (S.shape === 'circle' ? S.h / 2 * Math.SQRT1_2 : S.h / 2);
    ctx.fillStyle = '#E0B23E'; ctx.beginPath(); ctx.arc(gx, gy, 12, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#1b1b1b'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(gx - 5, gy + 1); ctx.lineTo(gx + 1, gy - 5); ctx.moveTo(gx - 1, gy + 5); ctx.lineTo(gx + 5, gy - 1); ctx.stroke();
    S.gx = gx; S.gy = gy;
  }
  B.drawSpot = drawSpot;
  B.initSpot = function () {
    var host = document.getElementById('spot'), c = host.querySelector('canvas');
    c.addEventListener('pointerdown', function (e) {
      var S = B.spot; if (!S) return;
      var r = host.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, mode = null;
      if (Math.hypot(x - S.gx, y - S.gy) < 26) mode = 'size';
      else {
        var inside = S.shape === 'circle' ? Math.pow((x - S.x) / (S.w / 2), 2) + Math.pow((y - S.y) / (S.h / 2), 2) <= 1 : Math.abs(x - S.x) <= S.w / 2 && Math.abs(y - S.y) <= S.h / 2;
        mode = inside ? 'move' : 'jump';
      }
      if (mode === 'jump') { S.x = x; S.y = y; drawSpot(); mode = 'move'; }
      try { c.setPointerCapture(e.pointerId); } catch (err) {}
      var sx = x, sy = y, o = { x: S.x, y: S.y, w: S.w, h: S.h };
      var mv = function (ev) {
        var X = ev.clientX - r.left, Y = ev.clientY - r.top;
        if (mode === 'move') { S.x = o.x + X - sx; S.y = o.y + Y - sy; }
        else { var k = S.shape === 'circle' ? Math.SQRT2 : 1; S.w = Math.max(60, o.w + (X - sx) * 2 * k); S.h = Math.max(60, o.h + (Y - sy) * 2 * k); if (S.shape === 'circle' && !ev.altKey) { var m = Math.max(S.w, S.h); S.w = S.h = m; } }
        drawSpot();
      };
      var up = function () { c.removeEventListener('pointermove', mv); c.removeEventListener('pointerup', up); c.removeEventListener('pointercancel', up); };
      c.addEventListener('pointermove', mv); c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up);
    });
    window.addEventListener('resize', function () { if (B.spot) drawSpot(); });
  };

  B.lens = null;
  B.toggleLens = function () {
    var L = document.getElementById('lens');
    if (B.lens) { B.lens = null; L.hidden = true; B.hooks.change.forEach(function (f) { f(); }); return; }
    var st = document.getElementById('stage').getBoundingClientRect();
    B.lens = { x: st.left + st.width / 2, y: st.top + st.height / 2, k: 2 };
    L.hidden = false; placeLens(); drawLens(); B.hooks.change.forEach(function (f) { f(); });
  };
  function placeLens() { var L = document.getElementById('lens'), S = B.lens; L.style.left = (S.x - L.offsetWidth / 2) + 'px'; L.style.top = (S.y - L.offsetHeight / 2) + 'px'; }
  function drawLens() {
    var S = B.lens; if (!S) return;
    var L = document.getElementById('lens'), c = L.querySelector('canvas'), d = window.devicePixelRatio || 1, W = c.clientWidth, H = c.clientHeight;
    if (c.width !== Math.round(W * d)) { c.width = Math.round(W * d); c.height = Math.round(H * d); }
    var pn = null;
    B.panes.forEach(function (q) { if (q.el.hidden) return; var r = q.el.getBoundingClientRect(); if (S.x >= r.left && S.x <= r.right && S.y >= r.top && S.y <= r.bottom) pn = q; });
    var ctx = c.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#3a4640'; ctx.fillRect(0, 0, c.width, c.height);
    if (!pn) return;
    var p = pn.page(), q = pn.toPage(S.x, S.y), z = pn.view.z * S.k;
    ctx.setTransform(z * d, 0, 0, z * d, (W / 2 - q.x * z) * d, (H / 2 - q.y * z) * d);
    B.drawPage(ctx, p, z * d);
  }
  B.on('render', drawLens);
  B.initLens = function () {
    var L = document.getElementById('lens'), c = L.querySelector('canvas');
    c.addEventListener('pointerdown', function (e) {
      var S = B.lens; if (!S) return;
      try { c.setPointerCapture(e.pointerId); } catch (err) {}
      var sx = e.clientX, sy = e.clientY, ox = S.x, oy = S.y;
      var mv = function (ev) { S.x = ox + ev.clientX - sx; S.y = oy + ev.clientY - sy; placeLens(); drawLens(); };
      var up = function () { c.removeEventListener('pointermove', mv); c.removeEventListener('pointerup', up); c.removeEventListener('pointercancel', up); };
      c.addEventListener('pointermove', mv); c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up);
    });
    L.querySelector('[data-lens=more]').onclick = function () { B.lens.k = B.lens.k >= 4 ? 2 : B.lens.k + 1; this.textContent = '×' + B.lens.k; drawLens(); };
    L.querySelector('[data-lens=close]').onclick = B.toggleLens;
  };
})();
