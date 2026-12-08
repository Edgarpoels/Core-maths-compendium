/* DNEP Board stage 2 (8 Dec 2026): crop a question onto a clean page, and the picture item it makes.
 *   window.DNEPBoardCrop.start()   (More, then "Crop a question onto a clean page") the teacher drags a box over the page;
 *     a new blank page is added after it with that part of the page (the document and any ink on it) as a picture,
 *     scaled up to sit at the top (or on the left, for a tall question) with room to write. Esc or Cancel stops.
 *   Item kind 'image': { id, t: 'image', x, y, w, h, rot, src: 'data:image/png|jpeg;base64,…' }. Drawn scaled to its box,
 *     decoded once per picture and kept; select, move, resize, turn, copy, undo and saving work as for any item. The
 *     picture is kept small enough for autosave (under about 1.5 MB: PNG, or JPEG when PNG would be bigger). */
(function () {
  'use strict';
  var B = window.DNEPBoard;
  if (!B || window.DNEPBoardCrop) return;

  // the panel's look (drive.css), added here unless index.html already links it
  if (!document.querySelector('link[href$="/board/drive.css"]')) { var css = document.createElement('link'); css.rel = 'stylesheet'; css.href = '/board/drive.css'; document.head.appendChild(css); }
  /* ---------------------------------------------------------------- the picture item */
  var SAFE = /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/;
  var pics = new Map();   // src → { img, ok, bad }: decoded once, shared by copies of the same picture
  function pic(src) {
    var e = pics.get(src);
    if (!e) {
      e = { img: new Image(), ok: false, bad: false };
      e.img.onload = function () { e.ok = true; B.render(); };
      e.img.onerror = function () { e.bad = true; B.render(); };
      e.img.src = src;
      pics.set(src, e);
      if (pics.size > 80) { var first = pics.keys().next().value; if (first !== src) pics.delete(first); }
    }
    return e;
  }
  B.kinds.image = {
    label: 'Picture',
    draw: function (ctx, it, opt) {
      var w = it.w, h = it.h, hair = 1 / (opt.scale || 1);
      var e = typeof it.src === 'string' && SAFE.test(it.src.slice(0, 64) + 'A') && it.src.length < 4e6 ? pic(it.src) : null;
      if (e && e.ok) { ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(e.img, 0, 0, w, h); return; }
      ctx.fillStyle = '#F4F1E6'; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#C9C3AD'; ctx.lineWidth = hair; ctx.strokeRect(hair / 2, hair / 2, w - hair, h - hair);
      if (!e || e.bad) { ctx.fillStyle = '#6B6A60'; ctx.font = '14px "IBM Plex Sans", system-ui, sans-serif'; ctx.textBaseline = 'middle'; ctx.fillText('Picture could not be shown', 10, h / 2); }
    }
  };
  // decode the pictures of every page early, so "Save as PDF" and thumbnails find them ready
  function warm() { (B.pages || []).forEach(function (p) { (p.items || []).forEach(function (it) { if (it.t === 'image' && typeof it.src === 'string' && SAFE.test(it.src.slice(0, 64) + 'A')) pic(it.src); }); }); }
  if (B.on) { B.on('change', warm); B.on('page', warm); }

  /* ---------------------------------------------------------------- cropping */
  var bar = null, before = null, active = false;
  var MIN = 12;                        // page units: a smaller box is a slip of the pen
  var BUDGET = 1.5e6;                  // bytes of picture, roughly (base64 is a third bigger)
  var PAGE_W = 1280, PAGE_H = 720, M = 48;

  B.TOOLS.crop = function (pn, page, pt) {
    var z = pn.view.z || 1;
    var clamp = function (q) { return { x: Math.max(0, Math.min(page.w, q.x)), y: Math.max(0, Math.min(page.h, q.y)) }; };
    var a = clamp(pt), b = a;
    var rect = function () { return { x: Math.min(a.x, b.x), y: Math.min(a.y, b.y), w: Math.abs(b.x - a.x), h: Math.abs(b.y - a.y) }; };
    B.live = { pn: pn, draw: function (ctx) {
      var r = rect();
      ctx.save();
      ctx.beginPath(); ctx.rect(0, 0, page.w, page.h); ctx.rect(r.x, r.y, r.w, r.h);
      ctx.fillStyle = 'rgba(18,32,26,.42)'; ctx.fill('evenodd');
      ctx.lineWidth = 2.5 / z; ctx.strokeStyle = '#0072B2'; ctx.strokeRect(r.x, r.y, r.w, r.h);
      ctx.lineWidth = 1 / z; ctx.strokeStyle = '#ffffff'; ctx.setLineDash([6 / z, 5 / z]); ctx.strokeRect(r.x, r.y, r.w, r.h);
      ctx.setLineDash([]);
      var c = 14 / z; ctx.fillStyle = '#0072B2';
      [[r.x, r.y], [r.x + r.w, r.y], [r.x, r.y + r.h], [r.x + r.w, r.y + r.h]].forEach(function (k) { ctx.fillRect(k[0] - c / 4, k[1] - c / 4, c / 2, c / 2); });
      ctx.restore();
    } };
    B.renderLive();
    return {
      move: function (q) { b = clamp(q); B.renderLive(); },
      up: function (q) {
        b = clamp(q); B.live = null; B.renderLive();
        var r = rect();
        if (r.w < MIN || r.h < MIN) { B.toast('Drag a box over the whole question.'); return; }
        crop(page, r);
      },
      cancel: function () { B.live = null; B.renderLive(); }
    };
  };

  /** Where the picture goes on the clean page: wide questions across the top, tall ones down the left. */
  function layout(r) {
    var tall = r.h > r.w * 0.9;
    var maxW = tall ? PAGE_W * 0.5 - M : PAGE_W - 2 * M, maxH = tall ? PAGE_H - 2 * M : PAGE_H * 0.5 - M;
    var k = Math.min(maxW / r.w, maxH / r.h, 4);
    var w = r.w * k, h = r.h * k;
    return { x: tall ? M : (PAGE_W - w) / 2, y: M, w: w, h: h };
  }
  function encode(c) {
    var png = c.toDataURL('image/png');
    if (png.length * 0.75 <= BUDGET) return png;
    var jpg = c.toDataURL('image/jpeg', 0.88);
    return jpg.length * 0.75 <= BUDGET ? jpg : null;
  }
  function crop(page, r) {
    var spot = layout(r);
    // twice the size it will show at, so it stays sharp when zoomed, within the board's own limits
    var want = Math.min(4, Math.max(1, 2 * spot.w / r.w));
    B.toast('Cropping…');
    B.renderFull(page, want).then(function (full) {
      var se = full.width / page.w;
      var sx = Math.floor(r.x * se), sy = Math.floor(r.y * se), sw = Math.max(1, Math.round(r.w * se)), sh = Math.max(1, Math.round(r.h * se));
      var scale = Math.min(1, 2400 / Math.max(sw, sh)), src = null;
      for (var tries = 0; tries < 6 && !src; tries++) {
        var c = document.createElement('canvas');
        c.width = Math.max(1, Math.round(sw * scale)); c.height = Math.max(1, Math.round(sh * scale));
        var ctx = c.getContext('2d'); ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, c.width, c.height);
        ctx.imageSmoothingQuality = 'high'; ctx.drawImage(full, sx, sy, sw, sh, 0, 0, c.width, c.height);
        src = encode(c); c.width = 0;
        scale *= 0.75;
      }
      full.width = 0;
      if (!src) { B.toast('That part of the page is too detailed to crop. Try a smaller box.'); return; }
      var np = B.newBlank(PAGE_W, PAGE_H, 'white');
      var item = { id: 'i' + B.uid(), t: 'image', x: spot.x, y: spot.y, w: spot.w, h: spot.h, rot: 0, src: src };
      np.items.push(item);
      pic(src);
      var at = B.pages.indexOf(page); if (at < 0) at = B.cur;
      B.structure(function () { B.pages.splice(at + 1, 0, np); B.cur = at + 1; }, 'Crop a question');
      stop();
      B.toast('The question is on a new page, with room to write underneath.');
    }, function (e) { console.warn('Board: crop', e); B.toast('That page could not be cropped.'); });
  }

  function showBar() {
    var stage = document.getElementById('stage'); if (!stage) return;
    if (!bar) {
      bar = document.createElement('div'); bar.className = 'dnep-crop-bar'; bar.setAttribute('role', 'status');
      bar.innerHTML = '<span>Drag a box over the question to put it on a clean page.</span><button type="button" data-crop="x">Cancel</button>';
      bar.onclick = function (e) { if (e.target.closest('[data-crop="x"]')) stop(); };
      stage.appendChild(bar);
    }
    bar.hidden = false;
  }
  function onKey(e) { if (active && e.key === 'Escape') { e.stopPropagation(); e.preventDefault(); stop(); } }
  function start() {
    if (!B.page()) return;
    if (B.closeTrays) B.closeTrays();
    if (!active) before = B.tool;
    active = true;
    B.setTool('crop'); showBar();
    document.addEventListener('keydown', onKey, true);
  }
  function stop() {
    if (!active) return;
    active = false;
    document.removeEventListener('keydown', onKey, true);
    if (bar) bar.hidden = true;
    B.live = null;
    B.setTool(before && before !== 'crop' ? before : 'pen');
  }
  // another tool chosen from the toolbar ends cropping
  if (B.on) B.on('change', function () { if (active && B.tool !== 'crop') { active = false; document.removeEventListener('keydown', onKey, true); if (bar) bar.hidden = true; } });

  window.DNEPBoardCrop = { start: start, stop: stop };
})();
