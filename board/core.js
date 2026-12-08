/* DNEP Board (stage 1, 7 Dec 2026): the board's engine. What is on each page, undo and redo, drawing the pages, keeping
 * the board in IndexedDB, and saving pages as a picture or a PDF. tools.js handles the pen and the other tools; board.js
 * builds the toolbar and opens files.
 *
 * A page:   { id, doc?, idx?, w, h, bg, items: [], step, shade, work? }
 *   doc/idx: the document page underneath (from DNEPBoardLoaders), or none for a blank page with paper `bg`
 *   items, bottom to top:
 *     { t:'layer', doc, idx, lid, x, y, w, h, rot }      a movable object from the document (the board's copy of its place)
 *     { t:'stroke', tool:'pen'|'hl', color, size, pts }  ink; pts flat [x, y, pressure, ...]
 *     { t:'text', x, y, w, h, rot, text, size, bold, color }
 *     { t:'shape', kind, x, y, w, h, rot, stroke, fill, lw, sides }
 *     { t:'line', kind: line|arrow|darrow, pts: [x1, y1, x2, y2], stroke, lw }
 *   step: how many build steps have been shown; shade: the blind {x0, y0, x1, y1} as fractions of the page, or null
 *   work: the id of this page's working page in split view
 * Every unit is a page unit: CSS pixels at 96 dpi. */
(function () {
  'use strict';
  var G = window.DNEPBoardGeom;
  var B = window.DNEPBoard = {
    docs: {},          // id -> { id, name, kind, doc, url?, blob?, label }
    pages: [],         // the board's pages in order
    byId: {},          // every page ever made this session (undo can bring a deleted one back)
    cur: 0,
    temp: {},          // page id -> fading strokes [{ item, born }]
    fades: {},         // item id -> time it started to fade in (builds)
    panes: [],
    split: { on: false, swap: false, bg: 'squares' },
    editingId: null,   // the text item being typed into (not drawn underneath the editor)
    touched: false,
    reduced: window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    hooks: { render: [], page: [], change: [] }
  };
  var uid = B.uid = function () { return Math.random().toString(36).slice(2, 10); };
  B.on = function (k, fn) { B.hooks[k].push(fn); };
  var emit = function (k, a) { B.hooks[k].forEach(function (f) { try { f(a); } catch (e) { console.warn(e); } }); };

  /* ---------- pages ---------- */
  B.page = function () { return B.pages[B.cur]; };
  B.dpage = function (p) {
    if (!p || p.doc == null) return null;
    var d = B.docs[p.doc]; return d && d.doc && d.doc.pages[p.idx] || null;
  };
  B.isDark = function (p) { return !!(p && p.doc == null && G.PAPERS[p.bg] && G.PAPERS[p.bg].dark); };
  B.newBlank = function (w, h, bg) {
    var p = { id: 'p' + uid(), w: w || 1280, h: h || 720, bg: bg || 'white', items: [], step: 0, shade: null, ver: 0 };
    B.byId[p.id] = p; return p;
  };
  B.pagesFromDoc = function (docId) {
    var d = B.docs[docId];
    return d.doc.pages.map(function (dp, i) {
      var p = { id: 'p' + uid(), doc: docId, idx: i, w: dp.width, h: dp.height, bg: null, step: 0, shade: null, ver: 0, pptHidden: !!dp.hidden,
        items: (dp.layers || []).map(function (L) { return { id: 'i' + uid(), t: 'layer', doc: docId, idx: i, lid: L.id, x: L.x, y: L.y, w: L.w, h: L.h, rot: L.rot || 0 }; }) };
      B.byId[p.id] = p; return p;
    });
  };
  B.addDoc = function (doc, meta) {
    var id = 'd' + uid();
    B.docs[id] = { id: id, name: doc.name || (meta && meta.name) || 'Document', kind: doc.kind, doc: doc, url: meta && meta.url, blob: meta && meta.blob, label: meta && meta.label };
    return id;
  };
  B.layerOf = function (item) {
    var d = B.docs[item.doc], dp = d && d.doc && d.doc.pages[item.idx];
    if (!dp) return null;
    for (var i = 0; i < dp.layers.length; i++) if (dp.layers[i].id === item.lid) return dp.layers[i];
    return null;
  };
  // the work page beside a page in split view, made the first time it is needed
  B.workOf = function (p) {
    if (p.work && B.byId[p.work]) return B.byId[p.work];
    var w = B.newBlank(p.w >= p.h ? 1280 : 794, p.w >= p.h ? 720 : 1123, B.split.bg);
    w.isWork = true; p.work = w.id; return w;
  };

  /* builds: which document layers are hidden at the page's current step */
  B.steps = function (p) { var dp = B.dpage(p); return dp && dp.steps ? dp.steps : []; };
  B.hiddenSet = function (p, step) {
    var dp = B.dpage(p), out = {};
    if (!dp) return out;
    var s = step == null ? p.step : step;
    (dp.steps || []).forEach(function (ids, i) { if (s < i + 1) ids.forEach(function (id) { out[id] = 1; }); });
    (dp.hides || []).forEach(function (ids, i) { if (s >= i + 1) (ids || []).forEach(function (id) { out[id] = 1; }); });
    return out;
  };
  B.itemHidden = function (p, it, hid) {
    if (it.t !== 'layer') return false;
    if (it.doc !== p.doc || it.idx !== p.idx) return false;   // a copy on another page shows whatever its page does
    return !!(hid || B.hiddenSet(p))[it.lid];
  };

  /* ---------- undo ---------- */
  var undo = [], redo = [];
  var snap = function (p) { return JSON.stringify({ items: p.items, bg: p.bg, shade: p.shade }); };
  var apply = function (p, s) { var o = JSON.parse(s); p.items = o.items; p.bg = o.bg; p.shade = o.shade; p.ver = (p.ver || 0) + 1; };
  B.snap = snap;
  B.commit = function (p, before, label) {
    var after = snap(p);
    if (after === before) return false;
    p.ver = (p.ver || 0) + 1;
    push({ k: 'page', id: p.id, a: before, b: after, label: label });
    return true;
  };
  B.edit = function (p, fn, label) { var before = snap(p); fn(p); var ch = B.commit(p, before, label); B.render(); return ch; };
  var order = function () { return B.pages.map(function (p) { return p.id; }); };
  B.structure = function (fn, label) {
    var a = order(), ca = B.cur;
    fn();
    B.cur = Math.max(0, Math.min(B.cur, B.pages.length - 1));
    push({ k: 'pages', a: a, b: order(), ca: ca, cb: B.cur, label: label });
    B.pageChanged();
  };
  function push(e) {
    undo.push(e); if (undo.length > 300) undo.shift();
    redo.length = 0; B.touched = true; changed();
  }
  function changed() { emit('change'); B.autosave(); }
  function step(from, to, dir) {
    var e = from.pop(); if (!e) return;
    to.push(e);
    if (e.k === 'page') {
      var p = B.byId[e.id]; if (p) apply(p, dir < 0 ? e.a : e.b);
      // show the page that changed
      var at = B.pages.indexOf(p);
      if (at < 0) { B.pages.forEach(function (q, i) { if (q.work === e.id) at = i; }); }
      if (at >= 0 && at !== B.cur) { B.cur = at; B.pageChanged(); }
    } else {
      var ids = dir < 0 ? e.a : e.b;
      B.pages = ids.map(function (id) { return B.byId[id]; });
      B.cur = dir < 0 ? e.ca : e.cb; B.pageChanged();
    }
    B.select([]);
    B.touched = true; changed(); B.render();
  }
  B.undo = function () { step(undo, redo, -1); };
  B.redo = function () { step(redo, undo, 1); };
  B.canUndo = function () { return undo.length > 0; };
  B.canRedo = function () { return redo.length > 0; };
  B.resetHistory = function () { undo.length = 0; redo.length = 0; emit('change'); };

  /* ---------- selection (tools.js fills it) ---------- */
  B.sel = [];
  B.select = function (ids) { B.sel = ids || []; emit('change'); B.renderLive(); };

  /* ---------- page actions ---------- */
  B.go = function (i, how) {
    i = Math.max(0, Math.min(B.pages.length - 1, i));
    if (i === B.cur && !how) return;
    var p = B.pages[i];
    if (how === 'next') p.step = 0;
    else if (how === 'back') p.step = B.steps(p).length;
    B.cur = i; B.pageChanged();
  };
  B.next = function () {
    var p = B.page(), n = B.steps(p).length;
    if (p.step < n) {
      p.step++;
      var ids = (B.dpage(p).steps[p.step - 1] || []), now = performance.now();
      if (!B.reduced) p.items.forEach(function (it) { if (it.t === 'layer' && ids.indexOf(it.lid) >= 0) B.fades[it.id] = now; });
      emit('page'); B.render(); B.autosave(); return;
    }
    var n2 = B.shownFrom(B.cur + 1, 1); if (n2 >= 0) B.go(n2, 'next');
  };
  // the next page the class should see (slides hidden in PowerPoint are skipped; the page sorter still reaches them)
  B.shownFrom = function (i, dir) {
    for (; i >= 0 && i < B.pages.length; i += dir) if (!B.pages[i].pptHidden) return i;
    return -1;
  };
  B.back = function () {
    var p = B.page();
    if (p.step > 0) { p.step--; emit('page'); B.render(); B.autosave(); return; }
    var b2 = B.shownFrom(B.cur - 1, -1); if (b2 >= 0) B.go(b2, 'back');
  };
  B.addBlankAfter = function (bg) {
    var c = B.page(), blank = c && c.doc == null && !c.isWork;
    var p = B.newBlank(blank ? c.w : 1280, blank ? c.h : 720, bg || (blank ? c.bg : 'white'));
    B.structure(function () { B.pages.splice(B.cur + 1, 0, p); B.cur = B.cur + 1; }, 'Add page');
  };
  B.deletePage = function () {
    B.structure(function () {
      B.pages.splice(B.cur, 1);
      if (!B.pages.length) B.pages.push(B.newBlank());
      if (B.cur >= B.pages.length) B.cur = B.pages.length - 1;
    }, 'Delete page');
  };
  B.movePage = function (from, to) {
    if (from === to) return;
    B.structure(function () {
      var cur = B.pages[B.cur], p = B.pages.splice(from, 1)[0];
      B.pages.splice(to, 0, p); B.cur = B.pages.indexOf(cur);
    }, 'Move page');
  };
  B.pageChanged = function () {
    B.select([]);
    B.panes.forEach(function (pn) { if (pn.view.fit) pn.fit(pn.view.fit); });
    trimCaches(); emit('page'); emit('change'); B.render(); B.prefetch(); B.autosave();
  };

  /* ---------- bitmaps: document backgrounds and layers, cached near the current page ---------- */
  var bgCache = {}, lyCache = {}, MAXPX = 5000;
  var capScale = function (w, h, s) { return Math.max(0.05, Math.min(s, MAXPX / Math.max(w, h), Math.sqrt(16e6 / (w * h)))); };
  function wantRender(cache, key, w, h, s, draw) {
    s = capScale(w, h, s);
    var e = cache[key];
    if (e && (e.pending || (e.scale >= s * 0.9 && e.scale <= s * 2.6))) return e;
    if (e && e.pending) return e;
    var c = document.createElement('canvas');
    c.width = Math.max(1, Math.ceil(w * s)); c.height = Math.max(1, Math.ceil(h * s));
    var ne = { scale: s, canvas: e && e.canvas, pending: true };   // keep showing the old one until the new is ready
    cache[key] = ne;
    Promise.resolve().then(function () { return draw(c.getContext('2d'), s); }).then(function () {
      if (cache[key] !== ne) return;
      ne.canvas = c; ne.pending = false; B.render();
    }, function (err) {
      if (cache[key] !== ne) return;
      ne.pending = false; ne.failed = true; console.warn('Board: could not draw', key, err);
    });
    return ne;
  }
  var bgKey = function (p) { return p.doc + ':' + p.idx; };
  function docBg(p, s) {
    var dp = B.dpage(p); if (!dp) return null;
    return wantRender(bgCache, bgKey(p), p.w, p.h, s, function (ctx, sc) { return dp.background(ctx, sc); });
  }
  // a document page's pictures, decoded once (the loader's page.ready()); a layer is drawn after that
  var preps = {};
  B.prep = function (docId, idx) {
    var k = docId + ':' + idx;
    if (!preps[k]) {
      var d = B.docs[docId], dp = d && d.doc && d.doc.pages[idx];
      preps[k] = Promise.resolve(dp && typeof dp.ready === 'function' ? dp.ready() : null).catch(function () {});
    }
    return preps[k];
  };
  function layerBmp(it, s) {
    var L = B.layerOf(it); if (!L) return null;
    return wantRender(lyCache, it.doc + ':' + it.idx + ':' + it.lid, L.w, L.h, s, function (ctx, sc) { return B.prep(it.doc, it.idx).then(function () { return L.draw(ctx, sc); }); });
  }
  function trimCaches() {
    var keep = {};
    for (var i = B.cur - 2; i <= B.cur + 2; i++) { var p = B.pages[i]; if (p && p.doc != null) keep[bgKey(p)] = 1; }
    Object.keys(bgCache).forEach(function (k) { if (!keep[k]) { var c = bgCache[k].canvas; if (c) c.width = 0; delete bgCache[k]; } });
    Object.keys(lyCache).forEach(function (k) { var pk = k.split(':').slice(0, 2).join(':'); if (!keep[pk]) delete lyCache[k]; });
  }
  B.prefetch = function () {
    var pn = B.panes[0]; if (!pn) return;
    var go = function () {
      [1, -1, 2, -2].forEach(function (d) {
        var p = B.pages[B.cur + d]; if (!p || p.doc == null) return;
        B.prep(p.doc, p.idx);
        var s = pn.fitScale(p) * pn.dpr; docBg(p, s);
        p.items.forEach(function (it) { if (it.t === 'layer') layerBmp(it, s); });
      });
    };
    if (window.requestIdleCallback) window.requestIdleCallback(go, { timeout: 600 }); else setTimeout(go, 300);
  };
  B.forgetDoc = function (docId) {
    Object.keys(bgCache).concat(Object.keys(lyCache)).forEach(function (k) { if (k.split(':')[0] === docId) { delete bgCache[k]; delete lyCache[k]; } });
  };

  /* ---------- drawing a page ---------- */
  function boxed(ctx, it, fn) {
    ctx.save();
    ctx.translate(it.x + it.w / 2, it.y + it.h / 2);
    if (it.rot) ctx.rotate(it.rot * Math.PI / 180);
    ctx.translate(-it.w / 2, -it.h / 2);
    fn(); ctx.restore();
  }
  /* stage 2: other files add kinds of item here. B.kinds[t] = { draw(ctx, it, opt) } draws the item at its own origin,
   * (0,0)-(w,h), like a layer; the item keeps { id, t, x, y, w, h, rot } so select, move, resize and turn work unchanged.
   * opt: { scale (device px per page unit), alpha, export, page }. Optional: hit(it, lx, ly, tol) in the item's own box. */
  B.kinds = {};
  // stage 3: entries for the More tray, { id, label, icon (a board.js icon name), run(buttonEl) }; safe to call at load
  B.moreItems = [];
  B.addMore = function (m) { B.moreItems = B.moreItems.filter(function (x) { return x.id !== m.id; }).concat([m]); };
  B.drawItem = function (ctx, it, page, opt) {
    opt = opt || {};
    var K = B.kinds[it.t];
    if (K) { ctx.save(); if (opt.alpha != null) ctx.globalAlpha = opt.alpha; boxed(ctx, it, function () { K.draw(ctx, it, { scale: opt.scale || 1, alpha: opt.alpha, export: !!opt.export, page: page }); }); ctx.restore(); return; }
    if (it.t === 'stroke') { G.drawStroke(ctx, it, opt.alpha); return; }
    if (it.t === 'line') { G.drawLine(ctx, it); return; }
    if (it.t === 'shape') { boxed(ctx, it, function () { G.drawShape(ctx, it); }); return; }
    if (it.t === 'text') { if (B.editingId === it.id && !opt.export) return; boxed(ctx, it, function () { G.drawText(ctx, it); }); return; }
    if (it.t === 'layer') {
      var bmp = opt.bitmap || layerBmp(it, opt.scale || 1);
      if (!bmp || !bmp.canvas) return;
      ctx.save(); if (opt.alpha != null) ctx.globalAlpha = opt.alpha;
      boxed(ctx, it, function () { ctx.drawImage(bmp.canvas, 0, 0, it.w, it.h); });
      ctx.restore();
    }
  };
  // draws page p into ctx; ctx is already transformed so 1 unit = 1 page unit; s = device pixels per page unit
  B.drawPage = function (ctx, p, s, opt) {
    opt = opt || {};
    if (p.doc != null) {
      var e = docBg(p, s);
      ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, p.w, p.h);
      if (e && e.canvas) ctx.drawImage(e.canvas, 0, 0, p.w, p.h);
    } else G.drawPaper(ctx, p.bg, p.w, p.h, s);
    var hid = B.hiddenSet(p), now = performance.now(), anim = false;
    p.items.forEach(function (it) {
      if (B.itemHidden(p, it, hid)) return;
      var a = null;
      if (B.fades[it.id] != null) {
        a = Math.min(1, (now - B.fades[it.id]) / 320);
        if (a >= 1) delete B.fades[it.id]; else anim = true;
      }
      B.drawItem(ctx, it, p, { scale: s, alpha: a });
    });
    var tmp = B.temp[p.id];
    if (tmp && tmp.length) {
      B.temp[p.id] = tmp = tmp.filter(function (f) { return now - f.born < 10000; });
      tmp.forEach(function (f) { var age = now - f.born; G.drawStroke(ctx, f.item, age < 8500 ? 1 : 1 - (age - 8500) / 1500); });
      if (tmp.length) anim = true;
    }
    return anim;
  };

  // a page drawn completely (awaiting every bitmap) into a new canvas, for thumbnails, PNG and PDF
  B.renderFull = function (p, s, opt) {
    opt = opt || {};
    var c = document.createElement('canvas'); s = capScale(p.w, p.h, s);
    c.width = Math.max(1, Math.round(p.w * s)); c.height = Math.max(1, Math.round(p.h * s));
    var ctx = c.getContext('2d'), dp = B.dpage(p);
    var step = opt.built ? B.steps(p).length : p.step, hid = B.hiddenSet(p, step);
    var bg = dp ? (ctx.fillStyle = '#fff', ctx.fillRect(0, 0, c.width, c.height), Promise.resolve(dp.background(ctx, s))) : Promise.resolve();
    return bg.catch(function (e) { console.warn('Board: background', e); }).then(function () {
      var jobs = p.items.map(function (it) {
        if (it.t !== 'layer' || B.itemHidden(p, it, hid)) return null;
        var L = B.layerOf(it); if (!L) return null;
        var lc = document.createElement('canvas'), ls = capScale(L.w, L.h, s);
        lc.width = Math.max(1, Math.ceil(L.w * ls)); lc.height = Math.max(1, Math.ceil(L.h * ls));
        return B.prep(it.doc, it.idx).then(function () { return L.draw(lc.getContext('2d'), ls); }).then(function () { return { canvas: lc }; }, function () { return null; });
      });
      return Promise.all(jobs);
    }).then(function (bmps) {
      ctx.setTransform(s, 0, 0, s, 0, 0);
      if (!dp) G.drawPaper(ctx, p.bg, p.w, p.h, s);
      p.items.forEach(function (it, i) {
        if (B.itemHidden(p, it, hid)) return;
        if (it.t === 'layer') { if (bmps[i]) B.drawItem(ctx, it, p, { bitmap: bmps[i], export: true }); return; }
        B.drawItem(ctx, it, p, { export: true });
      });
      return c;
    });
  };

  /* ---------- panes: a page on screen with its own zoom ---------- */
  B.makePane = function (el, which) {
    var bg = el.querySelector('canvas.bgc'), live = el.querySelector('canvas.livec');
    var pn = { el: el, bg: bg, live: live, which: which, ovl: el.querySelector('.ovl'), view: { z: 1, x: 0, y: 0, fit: 'page' }, dpr: 1, W: 0, H: 0 };
    pn.page = function () {
      var p = B.page(); if (!p) return null;
      return which === 'work' ? B.workOf(p) : p;
    };
    pn.margins = function () {
      var small = pn.W < 600;
      return { t: small ? 56 : 58, r: small ? 8 : 14, b: small ? 8 : 14, l: small ? 8 : 14 };
    };
    pn.fitScale = function (p) {
      var m = pn.margins();
      return Math.max(0.05, Math.min((pn.W - m.l - m.r) / p.w, (pn.H - m.t - m.b) / p.h));
    };
    pn.fit = function (how) {
      var p = pn.page(); if (!p || !pn.W) return;
      var m = pn.margins(), v = pn.view;
      if (how === 'width') {
        v.z = Math.max(0.05, (pn.W - m.l - m.r) / p.w); v.x = (pn.W - p.w * v.z) / 2; v.y = m.t;
      } else {
        v.z = pn.fitScale(p); v.x = (pn.W - p.w * v.z) / 2; v.y = m.t + (pn.H - m.t - m.b - p.h * v.z) / 2;
      }
      v.fit = how;
    };
    pn.resize = function () {
      var r = el.getBoundingClientRect(), d = window.devicePixelRatio || 1;
      pn.W = r.width; pn.H = r.height; pn.dpr = d;
      [bg, live].forEach(function (c) { c.width = Math.max(1, Math.round(r.width * d)); c.height = Math.max(1, Math.round(r.height * d)); });
      if (pn.view.fit) pn.fit(pn.view.fit);
    };
    pn.toPage = function (cx, cy) {
      var r = el.getBoundingClientRect();
      return { x: (cx - r.left - pn.view.x) / pn.view.z, y: (cy - r.top - pn.view.y) / pn.view.z };
    };
    pn.toScreen = function (x, y) { return { x: x * pn.view.z + pn.view.x, y: y * pn.view.z + pn.view.y }; };
    pn.zoomAt = function (f, sx, sy) {
      var v = pn.view, nz = Math.max(0.1, Math.min(8, v.z * f));
      if (sx == null) { sx = pn.W / 2; sy = pn.H / 2; }
      v.x = sx - (sx - v.x) * nz / v.z; v.y = sy - (sy - v.y) * nz / v.z; v.z = nz; v.fit = null;
      B.render(); emit('change');
    };
    pn.pan = function (dx, dy) { pn.view.x += dx; pn.view.y += dy; pn.view.fit = null; B.render(); };
    B.panes.push(pn);
    return pn;
  };

  var raf = 0, liveRaf = 0;
  B.render = function () { if (!raf) raf = requestAnimationFrame(renderNow); };
  B.renderLive = function () { if (!liveRaf) liveRaf = requestAnimationFrame(function () { liveRaf = 0; B.panes.forEach(function (pn) { if (!pn.el.hidden && B.drawLive) B.drawLive(pn); }); }); };
  function renderNow() {
    raf = 0; var anim = false;
    B.panes.forEach(function (pn) {
      if (pn.el.hidden || !pn.W) return;
      var ctx = pn.bg.getContext('2d'), p = pn.page(), d = pn.dpr, v = pn.view;
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, pn.bg.width, pn.bg.height);
      if (!p) return;
      ctx.setTransform(v.z * d, 0, 0, v.z * d, v.x * d, v.y * d);
      if (B.drawPage(ctx, p, v.z * d)) anim = true;
      // a hairline round the paper
      ctx.lineWidth = 1 / (v.z * d); ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.strokeRect(0, 0, p.w, p.h);
    });
    emit('render');
    B.renderLive();
    if (anim) B.render();
  }

  /* ---------- keeping the board (IndexedDB) ---------- */
  B.address = 'blank';
  B.title = '';
  var saveT = 0, saving = false, again = false;
  B.autosave = function () {
    if (!B.ready) return;
    clearTimeout(saveT); saveT = setTimeout(B.saveNow, 1200);
  };
  B.serialise = function () {
    var docs = Object.keys(B.docs).map(function (k) { var d = B.docs[k]; return { id: d.id, name: d.name, kind: d.kind, url: d.url || null, blob: d.blob || null, label: d.label || null }; });
    var used = {}; B.pages.forEach(function (p) { if (p.doc != null) used[p.doc] = 1; p.items.forEach(function (it) { if (it.doc) used[it.doc] = 1; }); });
    var pg = function (p) { return { id: p.id, doc: p.doc == null ? null : p.doc, idx: p.idx == null ? null : p.idx, w: p.w, h: p.h, bg: p.bg, items: p.items, step: p.step, shade: p.shade, work: p.work && B.byId[p.work] ? pg(B.byId[p.work]) : null }; };
    return { v: 1, saved: Date.now(), address: B.address, title: B.title, touched: B.touched, cur: B.cur, split: B.split,
      docs: docs.filter(function (d) { return used[d.id]; }), pages: B.pages.map(pg) };
  };
  B.saveNow = function () {
    clearTimeout(saveT);
    if (saving) { again = true; return Promise.resolve(); }
    saving = true;
    var rec; try { rec = B.serialise(); } catch (e) { saving = false; return Promise.resolve(); }
    return window.DNEPBoardStore.put(B.address, rec).catch(function (e) { console.warn('Board: could not keep the board', e); })
      .then(function () { saving = false; if (again) { again = false; B.autosave(); } emit('change'); });
  };
  // rebuilds pages from a kept record once its documents are loaded again (docMap: old doc id -> new doc id or null)
  B.restorePages = function (rec, docMap) {
    var lost = 0;
    var mk = function (q) {
      var nd = q.doc != null ? docMap[q.doc] : null;
      var p = { id: q.id, w: q.w, h: q.h, bg: q.bg || 'white', step: q.step || 0, shade: q.shade || null, ver: 0, items: [] };
      if (q.doc != null && nd && B.docs[nd] && B.docs[nd].doc.pages[q.idx]) { p.doc = nd; p.idx = q.idx; p.pptHidden = !!B.docs[nd].doc.pages[q.idx].hidden; }
      else if (q.doc != null) { lost++; p.bg = 'white'; }
      p.items = (q.items || []).map(function (it) {
        if (it.t !== 'layer') return it;
        var m = docMap[it.doc]; if (!m) return null;
        it.doc = m; return it;
      }).filter(Boolean);
      B.byId[p.id] = p;
      if (q.work) { var w = mk(q.work); w.isWork = true; p.work = w.id; }
      return p;
    };
    B.pages = rec.pages.map(mk);
    if (!B.pages.length) B.pages.push(B.newBlank());
    B.cur = Math.max(0, Math.min(rec.cur || 0, B.pages.length - 1));
    if (rec.split) { B.split.bg = rec.split.bg || 'squares'; }
    B.touched = true;
    return lost;
  };

  /* ---------- saving as a picture or a PDF ---------- */
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  B.fileName = function (ext, extra) {
    var d = new Date(), parts = ['Board'];
    if (B.title) parts.push(B.title.replace(/[\/\\:*?"<>|]+/g, ' ').replace(/\s+/g, ' ').trim());
    parts.push(d.getDate() + ' ' + MON[d.getMonth()] + ' ' + d.getFullYear());
    if (extra) parts.push(extra);
    return parts.join(' – ') + '.' + ext;
  };
  B.savePNG = function () {
    var p = B.page();
    return B.renderFull(p, 2).then(function (c) {
      return new Promise(function (res) { c.toBlob(function (b) { window.DNEPBoardStore.download(b, B.fileName('png', 'page ' + (B.cur + 1))); res(b); }, 'image/png'); });
    });
  };
  B.savePDF = function (progress) {
    var out = [], i = 0, list = B.pages.filter(function (p) { return !p.pptHidden; });
    if (!list.length) list = B.pages;
    var dataToBytes = function (u) { var s = atob(u.split(',')[1]), a = new Uint8Array(s.length); for (var k = 0; k < s.length; k++) a[k] = s.charCodeAt(k); return a; };
    var one = function () {
      if (i >= list.length) return Promise.resolve();
      var p = list[i], s = Math.min(2.5, 2000 / Math.max(p.w, p.h));
      if (progress) progress(i, list.length);
      return B.renderFull(p, s, { built: true }).then(function (c) {
        var tmp = document.createElement('canvas'); tmp.width = c.width; tmp.height = c.height;
        var t = tmp.getContext('2d'); t.fillStyle = '#fff'; t.fillRect(0, 0, c.width, c.height); t.drawImage(c, 0, 0);
        out.push({ w: p.w * 0.75, h: p.h * 0.75, iw: c.width, ih: c.height, jpeg: dataToBytes(tmp.toDataURL('image/jpeg', 0.86)) });
        c.width = 0; tmp.width = 0; i++; return one();
      });
    };
    return one().then(function () {
      var blob = window.DNEPBoardStore.pdf(out, B.fileName('pdf').replace(/\.pdf$/, ''));
      window.DNEPBoardStore.download(blob, B.fileName('pdf'));
      return blob;
    });
  };
})();
