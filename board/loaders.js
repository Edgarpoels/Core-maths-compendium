/* DNEP board: file loaders. window.DNEPBoardLoaders.load(input, opts) -> Promise<Doc>
 *
 *   input: a File or Blob, or a same-origin URL string. opts: { name?, type? } (type = 'pdf' | 'pptx' | 'image'; sniffed if absent).
 *   Doc   = { name, kind: 'pdf'|'pptx'|'image', pages: Page[], warnings: string[] }
 *   Page  = { width, height,            CSS px at 96 dpi (A4 portrait ~794 x 1123, a 16:9 slide 1280 x 720)
 *             background(ctx, scale),   Promise; draws what cannot move: the PDF page, the picture, the slide background
 *                                       with its master/layout artwork and grey boxes for charts
 *             layers: Layer[],          movable objects (PowerPoint only; PDFs and pictures give [])
 *             steps: string[][],        layer ids revealed at click 1, 2, ...; layers named in any step start hidden
 *             hides: string[][],        layer ids hidden at that click (exit effects); same length as steps, or []
 *             notes, links: [{x,y,w,h,href?,page?}], media: [{x,y,w,h,src,kind}], source: { name, index } }
 *   Layer = { id, x, y, w, h, rot, kind, label, draw(ctx, scale) }
 *
 * How to call draw and background (both work the same way):
 *   - ctx is a 2D context whose current transform puts the object's own top-left corner at (0,0) in DEVICE pixels;
 *     scale = device pixels per CSS pixel (zoom x devicePixelRatio). The function paints (0,0)-(w*scale, h*scale)
 *     itself, so do NOT also ctx.scale() by the same amount. Everything is vector except pictures and PDF pages,
 *     which are drawn from a bitmap rendered for that scale, so the result is sharp at any zoom.
 *   - x, y, w, h are the box before rotation; rot (degrees, clockwise) turns it about its centre, as in PowerPoint.
 *     The layer's own flips are drawn inside draw().
 *   - background() returns a Promise and also decodes every picture the page's layers need, so after
 *     `await page.background(ctx, s)` every layer.draw() on that page is synchronous. If draw() is called before
 *     that, it returns a Promise and paints when its pictures are ready, using the transform ctx had at the call.
 *   - page.ready() (extra) decodes a page's pictures without drawing: use it to warm up the next slide.
 * Errors are thrown as Error objects whose message is a plain sentence that can be shown to the teacher.
 * Vendored: pdf.js 3.11.174, JSZip 3.10.1, free fonts in /vendor/fonts. No CDN. */
(function () {
  'use strict';
  var script = document.currentScript;
  var BASE = script && script.src ? script.src.replace(/[^\/?#]*([?#].*)?$/, '') : new URL('/board/', location.href).href;
  var VENDOR = new URL('../vendor/', BASE).href;
  var PDFJS = VENDOR + 'pdfjs-3.11.174/';
  var MAX_BYTES = 100 * 1024 * 1024;
  var IMAGE_LONG_SIDE = 1600;

  var scripts = {};
  function loadScript(src) {
    if (!scripts[src]) scripts[src] = new Promise(function (res, rej) {
      var s = document.createElement('script'); s.src = src; s.async = false;
      s.onload = function () { res(); };
      s.onerror = function () { delete scripts[src]; rej(new Error('Part of the board did not load. Check the internet connection and try again.')); };
      document.head.appendChild(s);
    });
    return scripts[src];
  }
  function fail(msg) { return new Error(msg); }
  function sizeText(n) { return n >= 1048576 ? Math.round(n / 1048576) + ' MB' : Math.round(n / 1024) + ' KB'; }
  function tooBig(n) { return fail('This file is ' + sizeText(n) + '. The board opens files up to 100 MB. Make it smaller (for example, compress the pictures in PowerPoint) and try again.'); }

  // ---------- getting the bytes ----------
  async function getBlob(input, opts) {
    if (typeof input === 'string') {
      var url;
      try { url = new URL(input, location.href); } catch (e) { throw fail('That link to the file is not valid.'); }
      if (url.origin !== location.origin) throw fail('The board can only open files from this site.');
      var res;
      try { res = await fetch(url.href, { credentials: 'same-origin' }); } catch (e) { throw fail('The file could not be downloaded. Check the internet connection and try again.'); }
      if (!res.ok) {
        if (res.status === 401 || res.status === 403) throw fail('The file could not be opened (error ' + res.status + '). The link may have run out: open the lesson again, or sign in again.');
        if (res.status === 404) throw fail('The file could not be found. It may have been moved or deleted.');
        throw fail('The file could not be downloaded (error ' + res.status + '). Try again in a moment.');
      }
      var len = +res.headers.get('content-length');
      if (len > MAX_BYTES) throw tooBig(len);
      var blob = await res.blob();
      if (blob.size > MAX_BYTES) throw tooBig(blob.size);
      var fromUrl = '';
      var cd = res.headers.get('content-disposition') || '';
      var m = /filename\*=UTF-8''([^;]+)|filename="?([^";]+)"?/i.exec(cd);
      if (m) { try { fromUrl = decodeURIComponent(m[1] || m[2]); } catch (e) { fromUrl = m[1] || m[2]; } }
      if (!fromUrl) { try { fromUrl = decodeURIComponent(url.pathname.split('/').pop() || ''); } catch (e) { fromUrl = url.pathname.split('/').pop() || ''; } }
      return { blob: blob, name: opts.name || fromUrl || 'File', contentType: res.headers.get('content-type') || '' };
    }
    if (input && typeof input.arrayBuffer === 'function') {
      if (input.size > MAX_BYTES) throw tooBig(input.size);
      return { blob: input, name: opts.name || input.name || 'File', contentType: input.type || '' };
    }
    throw fail('Nothing to open.');
  }

  // ---------- what kind of file is it? ----------
  function ascii(b, from, to) { var s = ''; for (var i = from; i < to && i < b.length; i++) s += String.fromCharCode(b[i]); return s; }
  function sniff(b, name, hint, contentType) {
    var ext = ((name || '').split('.').pop() || '').toLowerCase();
    var head = ascii(b, 0, 1024);
    if (head.indexOf('%PDF') >= 0) return 'pdf';
    if (b[0] === 0x50 && b[1] === 0x4B && (b[2] === 3 || b[2] === 5 || b[2] === 7)) return 'pptx';
    if (b[0] === 0x89 && ascii(b, 1, 4) === 'PNG') return 'image';
    if (b[0] === 0xFF && b[1] === 0xD8 && b[2] === 0xFF) return 'image';
    if (ascii(b, 0, 4) === 'GIF8') return 'image';
    if (ascii(b, 0, 4) === 'RIFF' && ascii(b, 8, 12) === 'WEBP') return 'image';
    if (ascii(b, 0, 2) === 'BM') return 'image';
    if (ascii(b, 4, 8) === 'ftyp') {
      var brand = ascii(b, 8, 12);
      if (/^(avif|avis)$/.test(brand)) return 'image';
      if (/^(heic|heix|hevc|hevx|heim|heis|hevm|hevs|mif1|msf1)$/.test(brand)) return 'heic';
      return 'video';
    }
    if (b[0] === 0xD0 && b[1] === 0xCF && b[2] === 0x11 && b[3] === 0xE0) return 'ole';
    var t = head.replace(/^﻿?\s+/, '').slice(0, 200).toLowerCase();
    if (t.charAt(0) === '<' && /<!doctype html|<html|<head|<body/.test(t)) return 'html';
    if (ext === 'heic' || ext === 'heif') return 'heic';
    if (hint) return hint;
    if (/pdf/.test(contentType)) return 'pdf';
    return 'unknown';
  }

  // ---------- PDF ----------
  var pdfCache = { entries: [], px: 0, budget: 64e6 };
  function remember(entry) {
    pdfCache.entries.push(entry); pdfCache.px += entry.px;
    while (pdfCache.px > pdfCache.budget && pdfCache.entries.length > 1) {
      var old = pdfCache.entries.shift(); pdfCache.px -= old.px;
      old.owner.delete(old.bucket); old.canvas.width = old.canvas.height = 0;
    }
  }
  function touch(entry) { var i = pdfCache.entries.indexOf(entry); if (i >= 0) { pdfCache.entries.splice(i, 1); pdfCache.entries.push(entry); } }
  var BUCKETS = [0.5, 0.75, 1, 1.25, 1.5, 2, 2.5, 3, 4, 5, 6, 8];
  function bucketFor(scale, w, h) {
    var cap = Math.sqrt(24e6 / Math.max(w * h, 1)), want = Math.min(scale, cap), b = BUCKETS[BUCKETS.length - 1];
    for (var i = 0; i < BUCKETS.length; i++) if (BUCKETS[i] >= want * 0.98) { b = BUCKETS[i]; break; }
    return Math.min(b, Math.max(cap, 0.25));
  }
  async function loadPdf(blob, name) {
    await loadScript(PDFJS + 'pdf.min.js');
    var lib = window.pdfjsLib;
    if (!lib) throw fail('The PDF reader did not load. Try again.');
    lib.GlobalWorkerOptions.workerSrc = PDFJS + 'pdf.worker.min.js';
    var data = new Uint8Array(await blob.arrayBuffer());
    var pdf;
    try {
      pdf = await lib.getDocument({ data: data, isEvalSupported: false, enableXfa: false }).promise;
    } catch (e) {
      if (e && e.name === 'PasswordException') throw fail('This PDF is protected with a password. Open it, save a copy without the password, and open that copy.');
      if (e && e.name === 'InvalidPDFException') throw fail('This PDF is damaged and cannot be opened. Try downloading or saving it again.');
      throw fail('This PDF could not be opened. It may be damaged; try saving it again.');
    }
    var doc = { name: name, kind: 'pdf', pages: [], warnings: [] };
    var n = pdf.numPages;
    var pages = [];
    for (var i = 1; i <= n; i++) pages.push(pdf.getPage(i));
    pages = await Promise.all(pages.map(function (p) { return p.catch(function () { return null; }); }));
    var bad = [];
    for (var k = 0; k < n; k++) {
      var page = pages[k];
      if (!page) { bad.push(k + 1); doc.pages.push(blankPage(794, 1123, name, k)); continue; }
      doc.pages.push(await pdfPage(pdf, page, name, k));
    }
    if (bad.length) doc.warnings.push('Some pages of this PDF could not be read and are blank: page ' + bad.join(', ') + '.');
    doc.close = function () { try { pdf.destroy(); } catch (e) { /* ignore */ } };
    return doc;
  }
  function blankPage(w, h, name, index) {
    return { width: w, height: h, background: function (ctx, scale) { var T = ctx.getTransform(); ctx.save(); ctx.setTransform(T); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, w * scale, h * scale); ctx.restore(); return Promise.resolve(); }, layers: [], steps: [], hides: [], notes: '', links: [], media: [], source: { name: name, index: index } };
  }
  async function pdfPage(pdf, page, name, index) {
    var vp = page.getViewport({ scale: 96 / 72 });
    var w = vp.width, h = vp.height;
    var links = [];
    try {
      var ann = await page.getAnnotations({ intent: 'display' });
      for (var i = 0; i < ann.length; i++) {
        var a = ann[i];
        if (a.subtype !== 'Link' || !a.rect) continue;
        var r = vp.convertToViewportRectangle(a.rect);
        var box = { x: Math.min(r[0], r[2]), y: Math.min(r[1], r[3]), w: Math.abs(r[2] - r[0]), h: Math.abs(r[3] - r[1]) };
        var u = a.url || a.unsafeUrl;
        if (u && /^(https?:|mailto:)/i.test(u)) { box.href = u; links.push(box); continue; }
        if (a.dest) {
          try {
            var dest = typeof a.dest === 'string' ? await pdf.getDestination(a.dest) : a.dest;
            if (dest && dest.length) {
              var ref = dest[0], pi = typeof ref === 'number' ? ref : await pdf.getPageIndex(ref);
              if (pi >= 0 && pi < pdf.numPages) { box.page = pi; links.push(box); }
            }
          } catch (e) { /* a broken link: leave it out */ }
        }
      }
    } catch (e) { /* no links */ }
    var cache = new Map(), job = null;
    function draw(ctx, T, entry, scale) { touch(entry); ctx.save(); ctx.setTransform(T); ctx.imageSmoothingQuality = 'high'; ctx.drawImage(entry.canvas, 0, 0, w * scale, h * scale); ctx.restore(); }
    return {
      width: w, height: h, layers: [], steps: [], hides: [], notes: '', links: links, media: [], source: { name: name, index: index },
      background: function (ctx, scale) {
        scale = scale || 1;
        var T = ctx.getTransform(), b = bucketFor(scale, w, h);
        var hit = cache.get(b);
        if (hit) { draw(ctx, T, hit, scale); return Promise.resolve(); }
        if (job && job.bucket !== b) { job.cancelled = true; try { job.task.cancel(); } catch (e) { /* already done */ } job = null; }
        if (!job) {
          var canvas = document.createElement('canvas');
          canvas.width = Math.max(1, Math.round(w * b)); canvas.height = Math.max(1, Math.round(h * b));
          var c2 = canvas.getContext('2d', { alpha: false });
          c2.fillStyle = '#fff'; c2.fillRect(0, 0, canvas.width, canvas.height);
          var task = page.render({ canvasContext: c2, viewport: page.getViewport({ scale: 96 / 72 * b }) });
          var mine = { bucket: b, task: task, cancelled: false };
          mine.promise = task.promise.then(function () {
            if (mine.cancelled) return null;
            var entry = { owner: cache, bucket: b, canvas: canvas, px: canvas.width * canvas.height };
            cache.set(b, entry); remember(entry);
            if (job === mine) job = null;
            return entry;
          }, function () { if (job === mine) job = null; return null; });
          job = mine;
        }
        var waiting = job;
        return waiting.promise.then(function (entry) { if (entry && !waiting.cancelled) draw(ctx, T, entry, scale); });
      },
      ready: function () { return Promise.resolve(); }
    };
  }

  // ---------- pictures ----------
  async function loadImage(blob, name) {
    var bm;
    try { bm = await createImageBitmap(blob); } catch (e) { throw fail('This picture could not be opened. The board opens PNG, JPEG, GIF and WebP pictures.'); }
    var iw = bm.width, ih = bm.height;
    if (!iw || !ih) throw fail('This picture is empty.');
    if (Math.max(iw, ih) > 4096) {
      var k0 = 4096 / Math.max(iw, ih);
      var small = await createImageBitmap(bm, { resizeWidth: Math.round(iw * k0), resizeHeight: Math.round(ih * k0), resizeQuality: 'high' });
      bm.close(); bm = small;
    }
    var k = Math.max(iw, ih) > IMAGE_LONG_SIDE ? IMAGE_LONG_SIDE / Math.max(iw, ih) : 1;
    var w = Math.round(iw * k), h = Math.round(ih * k);
    return { name: name, kind: 'image', warnings: [], pages: [{
      width: w, height: h, layers: [], steps: [], hides: [], notes: '', links: [], media: [], source: { name: name, index: 0 },
      background: function (ctx, scale) {
        scale = scale || 1;
        ctx.save(); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, w * scale, h * scale);
        ctx.imageSmoothingQuality = 'high'; ctx.drawImage(bm, 0, 0, w * scale, h * scale); ctx.restore();
        return Promise.resolve();
      },
      ready: function () { return Promise.resolve(); }
    }], close: function () { try { bm.close(); } catch (e) { /* ignore */ } } };
  }

  // ---------- PowerPoint ----------
  async function loadPptx(blob, name) {
    await Promise.all([loadScript(VENDOR + 'jszip-3.10.1/jszip.min.js'), loadScript(BASE + 'pptx-draw.js')]);
    await loadScript(BASE + 'pptx.js');
    return window.DNEPPptx.parse(await blob.arrayBuffer(), { name: name });
  }

  async function load(input, opts) {
    opts = opts || {};
    var got = await getBlob(input, opts);
    var head = new Uint8Array(await got.blob.slice(0, 1024).arrayBuffer());
    var kind = sniff(head, got.name, opts.type, got.contentType);
    var name = got.name;
    switch (kind) {
      case 'pdf': return loadPdf(got.blob, name);
      case 'pptx': return loadPptx(got.blob, name);
      case 'image': return loadImage(got.blob, name);
      case 'heic': throw fail('This is an iPhone photo in HEIC format, which the board cannot open. Save it as a JPEG (on the iPhone: Settings, Camera, Formats, Most Compatible) and try again.');
      case 'ole': throw fail('This is an old PowerPoint or Word file (.ppt or .doc), or one locked with a password. Open it in PowerPoint, save it as .pptx without a password, and try again.');
      case 'html': throw fail('A web page came back instead of the file. You may need to sign in again, or the link has run out: open the lesson again.');
      case 'video': throw fail('Videos cannot be opened on their own. Put the video in a PowerPoint slide, or play it from the lesson’s files.');
      default: throw fail('The board cannot open this kind of file. It opens PDF, PowerPoint (.pptx) and pictures (PNG, JPEG, GIF, WebP).');
    }
  }

  window.DNEPBoardLoaders = { load: load, base: BASE, vendor: VENDOR, sniff: sniff, maxBytes: MAX_BYTES };
})();
