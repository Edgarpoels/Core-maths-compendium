/* DNEP Board (stage 4, 8 Dec 2026): record the working.
 *  - "Record my working" (More tray): records the board as the teacher writes, with their voice, into a video file that
 *    is saved to this computer. The microphone is asked for only after the teacher presses Start. Each frame is drawn
 *    from the board itself (the whole page, or what is on the screen) onto a hidden canvas; MediaRecorder turns that
 *    canvas's captureStream() plus the microphone into MP4 (Safari, and Chrome/Edge with H.264) or WebM (elsewhere).
 *    While recording, a red "Recording" mark with a timer, Pause and Stop sit on the toolbar.
 *  - "Replay the working": draws the current page's ink again in the order it was written, over the page. Items have
 *    no times, so this file notes when each new item first appears (in memory only) and uses the order of p.items.
 *    The replay can itself be saved as a video, with or without a voice-over.
 * Nothing is uploaded: the video stays in this tab's memory until the teacher saves it (Downloads, or Photos/Files on
 * an iPad through the share sheet) or throws it away.
 * Uses: B.drawPage, B.render hooks, the panes' canvases, B.addMore, B.fileName, DNEPBoardStore.download. */
(function () {
  'use strict';
  var B = window.DNEPBoard, G = window.DNEPBoardGeom;
  if (!B) return;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var LS = {
    get: function (k, d) { try { var v = localStorage.getItem('dnepBoard.rec.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem('dnepBoard.rec.' + k, JSON.stringify(v)); } catch (e) {} }
  };
  var DESK = '#2E3833', SHADE = '#2b3530';
  var now = function () { return performance.now(); };
  var icon = function (n) { return B.icon ? B.icon(n) : ''; };

  // our own stylesheet (the main session may also add the <link> to index.html; this keeps it working until then)
  if (!document.querySelector('link[href$="/board/record.css"]')) {
    var lk = document.createElement('link'); lk.rel = 'stylesheet'; lk.href = '/board/record.css'; document.head.appendChild(lk);
  }

  /* ---------- what this browser can record ---------- */
  var TYPES = [
    ['video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'mp4'],
    ['video/mp4;codecs=avc1,mp4a', 'mp4'],
    ['video/webm;codecs=vp9,opus', 'webm'],
    ['video/webm;codecs=vp8,opus', 'webm'],
    ['video/webm', 'webm'],
    ['video/mp4', 'mp4']        // older Safari only says yes to the plain type
  ];
  function pickType() {
    if (!window.MediaRecorder || !HTMLCanvasElement.prototype.captureStream) return null;
    for (var i = 0; i < TYPES.length; i++) {
      try { if (MediaRecorder.isTypeSupported(TYPES[i][0])) return { mime: TYPES[i][0], ext: TYPES[i][1] }; } catch (e) {}
    }
    return null;
  }
  var TYPE = pickType();
  var hasMic = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);

  /* ---------- when each item first appeared (memory only, for the replay) ---------- */
  var born = {}, seenPage = {};
  function scan() {
    var list = [];
    B.panes.forEach(function (pn) { var p = pn.page && pn.page(); if (p && list.indexOf(p) < 0) list.push(p); });
    if (!list.length && B.page) { var cp = B.page(); if (cp) list.push(cp); }
    var t = now();
    list.forEach(function (p) {
      var first = !seenPage[p.id]; seenPage[p.id] = 1;
      p.items.forEach(function (it) { if (!(it.id in born)) born[it.id] = first ? null : t; });
    });
  }
  B.on('change', scan);
  B.on('page', scan);

  /* ---------- shared drawing: one page into a box of a canvas ---------- */
  // fit page p into the box (bx, by, bw, bh) of ctx's canvas; returns { s, ox, oy }: device px per page unit and origin
  function fitBox(p, bx, by, bw, bh, pad) {
    var s = Math.min((bw - pad * 2) / p.w, (bh - pad * 2) / p.h);
    return { s: s, ox: bx + (bw - p.w * s) / 2, oy: by + (bh - p.h * s) / 2 };
  }
  function paneScale(pn) { return Math.max(0.05, pn.view.z * (pn.dpr || 1)); }
  function drawShade(ctx, p) {
    if (!p.shade) return;
    var s = p.shade; ctx.fillStyle = SHADE;
    ctx.fillRect(s.x0 * p.w, s.y0 * p.h, (s.x1 - s.x0) * p.w, (s.y1 - s.y0) * p.h);
  }

  /* ======================================================================================================
   * The replay
   * ==================================================================================================== */
  var RP = null;   // { pn, page, el, cv, bar, steps, total, t, playing, speed, last, raf, onEnd, cache }
  var SPEEDS = [1, 2, 4];

  function strokeLen(pts) {
    var L = 0; for (var i = 3; i < pts.length; i += 3) L += Math.hypot(pts[i] - pts[i - 3], pts[i + 1] - pts[i - 2]);
    return L;
  }
  // the order and timing: document objects are there from the start; everything else comes in turn
  function buildSteps(p) {
    var base = [], steps = [], t = 0.6, prevBorn = null;
    p.items.forEach(function (it) {
      if (it.t === 'layer') { base.push(it); return; }
      var d, len = 0;
      if (it.t === 'stroke') { len = strokeLen(it.pts || []); d = Math.max(0.12, Math.min(2.2, len / 650)); }
      else d = 0.35;
      var b = born[it.id], gap = 0.18;
      if (b != null && prevBorn != null) gap = Math.max(0.06, Math.min(1.2, (b - prevBorn) / 1000 - d));
      if (b != null) prevBorn = b;
      if (steps.length) t += gap;
      steps.push({ it: it, start: t, dur: d, len: len });
      t += d;
    });
    return { base: base, steps: steps, total: t + 0.4 };
  }
  // a stroke cut off at `frac` of its length (with the last point placed exactly)
  function partStroke(it, frac, len) {
    var pts = it.pts, want = len * frac, acc = 0, out = [pts[0], pts[1], pts[2]];
    for (var i = 3; i < pts.length; i += 3) {
      var seg = Math.hypot(pts[i] - pts[i - 3], pts[i + 1] - pts[i - 2]);
      if (acc + seg >= want) {
        var k = seg ? (want - acc) / seg : 0;
        out.push(pts[i - 3] + (pts[i] - pts[i - 3]) * k, pts[i - 2] + (pts[i + 1] - pts[i - 2]) * k, pts[i + 2]);
        break;
      }
      out.push(pts[i], pts[i + 1], pts[i + 2]); acc += seg;
    }
    var c = {}; for (var key in it) c[key] = it[key];
    c.pts = out; return c;
  }
  // which steps are finished at time t, and the one in progress
  function stateAt(t) {
    var done = 0, cur = null, frac = 0;
    for (var i = 0; i < RP.plan.steps.length; i++) {
      var st = RP.plan.steps[i];
      if (t >= st.start + st.dur) { done = i + 1; continue; }
      if (t > st.start) { cur = st; frac = (t - st.start) / st.dur; }
      break;
    }
    return { done: done, cur: cur, frac: frac };
  }
  /* paints the replayed page onto ctx (a canvas of W x H device px) with page -> device transform (s, ox, oy).
   * cache: { c, key } keeps the finished part so a long page stays smooth. */
  function paintReplay(ctx, W, H, s, ox, oy, cache, ps) {
    var p = RP.page, st = stateAt(RP.t);
    var key = st.done + '|' + W + 'x' + H + '|' + s.toFixed(4) + '|' + ox.toFixed(1) + '|' + oy.toFixed(1) + '|' + RP.ver;
    if (!cache.c || cache.key !== key) {
      var c = cache.c || document.createElement('canvas');
      if (c.width !== W || c.height !== H) { c.width = W; c.height = H; }
      var x = c.getContext('2d');
      x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = DESK; x.fillRect(0, 0, W, H);
      x.setTransform(s, 0, 0, s, ox, oy);
      var fake = {}; for (var k in p) fake[k] = p[k];
      fake.items = RP.plan.base.concat(RP.plan.steps.slice(0, st.done).map(function (q) { return q.it; }));
      B.drawPage(x, fake, ps || s);
      x.lineWidth = 1 / s; x.strokeStyle = 'rgba(0,0,0,.35)'; x.strokeRect(0, 0, p.w, p.h);
      cache.c = c; cache.key = key;
    }
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.drawImage(cache.c, 0, 0);
    ctx.setTransform(s, 0, 0, s, ox, oy);
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, p.w, p.h); ctx.clip();
    if (st.cur) {
      var it = st.cur.it;
      if (it.t === 'stroke') { if (it.pts && it.pts.length) G.drawStroke(ctx, partStroke(it, st.frac, st.cur.len)); }
      else B.drawItem(ctx, it, p, { scale: ps || s, alpha: Math.max(0.05, st.frac) });
    }
    ctx.restore();
    drawShade(ctx, p);
  }
  function openReplay(opts) {
    opts = opts || {};
    closePanel();
    var pn = B.panes[0], p = pn && pn.page();
    if (!p) return false;
    scan();
    var plan = buildSteps(p);
    if (!plan.steps.length) { B.toast('There is nothing written on this page to replay yet.'); return false; }
    if (RP) closeReplay();
    if (B.finishText) B.finishText();
    var el = document.createElement('div'); el.className = 'rec-replay';
    el.innerHTML = '<canvas aria-label="Replay of the working on this page"></canvas>' +
      '<div class="rec-rbar" role="toolbar" aria-label="Replay">' +
        '<span class="rec-rtitle">Replay</span>' +
        '<button type="button" data-r="play" class="rec-rplay">Pause</button>' +
        '<button type="button" data-r="again">Start again</button>' +
        '<span class="rec-rspeed" role="group" aria-label="Speed">' + SPEEDS.map(function (v) { return '<button type="button" data-speed="' + v + '" aria-pressed="false">' + v + '×</button>'; }).join('') + '</span>' +
        (TYPE ? '<button type="button" data-r="video">Save as a video</button>' : '') +
        '<button type="button" data-r="close">Close</button>' +
        '<i class="rec-rprog"><b></b></i>' +
      '</div>';
    pn.el.appendChild(el);
    RP = { pn: pn, page: p, el: el, cv: el.querySelector('canvas'), plan: plan, t: 0, playing: true, speed: LS.get('speed', 1), last: now(), raf: 0, cache: {}, ver: p.ver || 0, onEnd: opts.onEnd || null };
    if (SPEEDS.indexOf(RP.speed) < 0) RP.speed = 1;
    // the canvas takes every pointer so nobody draws on the hidden page by accident
    RP.cv.addEventListener('pointerdown', function (e) { e.preventDefault(); togglePlay(); });
    el.querySelector('.rec-rbar').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.speed) { RP.speed = Number(b.dataset.speed); LS.set('speed', RP.speed); syncReplayBar(); return; }
      var r = b.dataset.r;
      if (r === 'play') togglePlay();
      else if (r === 'again') { RP.t = 0; RP.playing = true; RP.last = now(); syncReplayBar(); tick(); }
      else if (r === 'video') recordReplay();
      else if (r === 'close') { if (REC && REC.replay) stopRecording(); closeReplay(); }
    });
    syncReplayBar(); sizeReplay(); tick();
    return true;
  }
  function sizeReplay() {
    if (!RP) return;
    var pn = RP.pn, d = pn.dpr || 1;
    RP.cv.width = Math.max(1, Math.round(pn.W * d)); RP.cv.height = Math.max(1, Math.round(pn.H * d));
    RP.cache = {}; drawReplay();
  }
  function drawReplay() {
    if (!RP) return;
    var pn = RP.pn, d = pn.dpr || 1, v = pn.view, ctx = RP.cv.getContext('2d');
    paintReplay(ctx, RP.cv.width, RP.cv.height, v.z * d, v.x * d, v.y * d, RP.cache, paneScale(pn));
    var b = RP.el.querySelector('.rec-rprog b'); if (b) b.style.width = Math.min(100, RP.t / RP.plan.total * 100) + '%';
  }
  function tick() {
    if (!RP || RP.raf) return;
    RP.raf = requestAnimationFrame(function () {
      if (!RP) return;
      RP.raf = 0;
      var t = now();
      if (RP.playing) {
        RP.t += (t - RP.last) / 1000 * RP.speed;
        if (RP.t >= RP.plan.total) { RP.t = RP.plan.total; RP.playing = false; syncReplayBar(); if (RP.onEnd) { var f = RP.onEnd; RP.onEnd = null; f(); } }
      }
      RP.last = t;
      drawReplay();
      if (RP && RP.playing) tick();
    });
  }
  function togglePlay() {
    if (!RP) return;
    if (!RP.playing && RP.t >= RP.plan.total) RP.t = 0;
    RP.playing = !RP.playing; RP.last = now(); syncReplayBar(); tick();
  }
  function syncReplayBar() {
    if (!RP) return;
    var pb = RP.el.querySelector('[data-r="play"]');
    pb.textContent = RP.playing ? 'Pause' : (RP.t >= RP.plan.total ? 'Play again' : 'Play');
    Array.prototype.forEach.call(RP.el.querySelectorAll('[data-speed]'), function (b) { b.setAttribute('aria-pressed', String(Number(b.dataset.speed) === RP.speed)); });
    var vb = RP.el.querySelector('[data-r="video"]'); if (vb) vb.disabled = !!REC;
  }
  function closeReplay() {
    if (!RP) return;
    if (RP.raf) cancelAnimationFrame(RP.raf);
    RP.el.remove(); RP = null; B.render();
  }
  // saving the replay as a video: start from the beginning, record, and stop a moment after the end
  function recordReplay() {
    if (!RP || REC) return;
    RP.playing = false; RP.t = 0; drawReplay(); syncReplayBar();
    startRecording({ replay: true, onGo: function () {
      if (!RP) return;
      RP.t = 0; RP.playing = true; RP.last = now();
      RP.onEnd = function () { setTimeout(function () { if (REC && REC.replay) stopRecording(); }, 1500); };
      syncReplayBar(); tick();
    } });
  }
  B.on('page', function () { if (RP && RP.pn.page() !== RP.page) { if (REC && REC.replay) stopRecording(); closeReplay(); } });
  B.on('render', function () {
    if (!RP) return;
    if (RP.pn.W && RP.cv.width !== Math.round(RP.pn.W * (RP.pn.dpr || 1))) sizeReplay();
    else if (!RP.playing) drawReplay();
  });

  /* ======================================================================================================
   * The recorder
   * ==================================================================================================== */
  var REC = null;     // the recording in progress
  var LAST = null;    // { blob, ext, ms, name, url, saved } the last finished video, until saved or thrown away
  var SIZES = { std: [1280, 720, 2500000], hi: [1920, 1080, 4500000] };

  function opts() {
    return { frame: LS.get('frame', 'page'), voice: LS.get('voice', hasMic), size: LS.get('size', 'std') };
  }
  function startRecording(extra) {
    extra = extra || {};
    if (REC) return;
    if (!TYPE) { B.toast('This browser cannot make a video. Replay still works.'); return; }
    if (LAST && !LAST.saved && !window.confirm('Your last recording has not been saved. Throw it away and record again?')) return;
    dropLast();
    closePanel();
    var o = opts(), sz = SIZES[o.size] || SIZES.std;
    var cv = document.createElement('canvas'); cv.width = sz[0]; cv.height = sz[1];
    REC = { cv: cv, ctx: cv.getContext('2d'), o: o, replay: !!extra.replay, chunks: [], ms: 0, since: 0, state: 'count', caches: {}, dirty: true, mic: null, bits: sz[2] };
    drawFrame();
    showBar();
    var micP = o.voice && hasMic
      ? navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }).catch(function (err) {
          var why = err && (err.name === 'NotAllowedError' || err.name === 'SecurityError') ? 'The microphone was not allowed' : 'No microphone was found';
          B.toast(why + ', so this video has no sound.');
          return null;
        })
      : Promise.resolve(null);
    micP.then(function (mic) {
      if (!REC || REC.state === 'gone') { if (mic) mic.getTracks().forEach(function (t) { t.stop(); }); return; }
      REC.mic = mic;
      var stream = cv.captureStream(30);
      if (mic) mic.getAudioTracks().forEach(function (t) { stream.addTrack(t); });
      var mr;
      try { mr = new MediaRecorder(stream, { mimeType: TYPE.mime, videoBitsPerSecond: REC.bits, audioBitsPerSecond: 96000 }); }
      catch (e) {
        try { mr = new MediaRecorder(stream); } catch (e2) { fail('The video could not be started: ' + (e2 && e2.message || e2)); return; }
      }
      REC.mr = mr; REC.stream = stream; REC.ext = /mp4/.test(mr.mimeType || TYPE.mime) ? 'mp4' : 'webm';
      REC.mime = (mr.mimeType || TYPE.mime).split(';')[0];
      mr.ondataavailable = function (e) { if (e.data && e.data.size) REC.chunks.push(e.data); };
      mr.onstop = finish;
      mr.onerror = function (e) { console.warn('Board: recording', e); };
      if (mic) meter(mic);
      REC.timer = setInterval(drawFrame, 1000 / 30);
      countdown(REC.replay ? 0 : 3, function () {
        if (!REC || REC.state === 'gone') return;
        try { mr.start(1000); } catch (e) { fail('The video could not be started: ' + (e && e.message || e)); return; }
        REC.state = 'on'; REC.since = now(); syncBar();
        if (extra.onGo) extra.onGo();
      });
    });
  }
  function countdown(n, go) {
    if (n <= 0) { go(); return; }
    REC.count = n; syncBar();
    setTimeout(function () { if (!REC || REC.state === 'gone') return; countdown(n - 1, go); }, 1000);
  }
  function elapsed() { return REC ? REC.ms + (REC.state === 'on' ? now() - REC.since : 0) : 0; }
  function pauseResume() {
    if (!REC || !REC.mr) return;
    if (REC.state === 'on') {
      try { REC.mr.pause(); } catch (e) { return; }
      REC.ms += now() - REC.since; REC.state = 'paused';
    } else if (REC.state === 'paused') {
      try { REC.mr.resume(); } catch (e) { return; }
      REC.since = now(); REC.state = 'on';
    }
    syncBar();
  }
  function stopRecording() {
    if (!REC) return;
    if (REC.state === 'count' || !REC.mr || REC.mr.state === 'inactive') { cancel(); return; }
    if (REC.state === 'on') REC.ms += now() - REC.since;
    REC.state = 'stopping'; syncBar();
    try { REC.mr.stop(); } catch (e) { finish(); }
  }
  function release() {
    if (!REC) return;
    clearInterval(REC.timer);
    if (REC.mic) REC.mic.getTracks().forEach(function (t) { t.stop(); });   // the microphone is off as soon as we stop
    if (REC.stream) REC.stream.getTracks().forEach(function (t) { t.stop(); });
    if (REC.ac) { try { REC.ac.close(); } catch (e) {} }
    REC.cv.width = 1;
  }
  function cancel() {
    if (!REC) return;
    REC.state = 'gone';
    try { if (REC.mr && REC.mr.state !== 'inactive') { REC.mr.onstop = null; REC.mr.stop(); } } catch (e) {}
    release(); REC = null; hideBar(); syncReplayBar();
    B.toast('Recording cancelled.');
  }
  function fail(msg) { if (REC) { REC.state = 'gone'; release(); REC = null; } hideBar(); syncReplayBar(); B.toast(msg); }
  function finish() {
    if (!REC) return;
    var r = REC; r.state = 'gone';
    release(); REC = null; hideBar(); syncReplayBar();
    if (!r.chunks.length) { B.toast('The recording was empty, so there is nothing to save.'); return; }
    var blob = new Blob(r.chunks, { type: r.mime });
    var ready = r.ext === 'webm' ? fixWebmDuration(blob, r.ms).catch(function () { return blob; }) : Promise.resolve(blob);
    ready.then(function (b) {
      var d = new Date(), hm = d.getHours() + '.' + String(d.getMinutes()).padStart(2, '0');
      LAST = { blob: b, ext: r.ext, ms: r.ms, name: B.fileName(r.ext, (r.replay ? 'replay ' : 'working ') + hm), saved: false };
      showResult();
    });
  }
  function dropLast() {
    if (LAST && LAST.url) URL.revokeObjectURL(LAST.url);
    LAST = null;
  }

  /* ---------- one frame of the video ---------- */
  B.on('render', function () { if (REC) REC.dirty = true; });
  B.on('page', function () { if (REC) REC.dirty = true; });
  function visiblePanes() {
    return B.panes.filter(function (pn) { return !pn.el.hidden && pn.W; })
      .sort(function (a, b) { return a.el.getBoundingClientRect().left - b.el.getBoundingClientRect().left; });
  }
  function drawFrame() {
    if (!REC) return;
    var ctx = REC.ctx, W = REC.cv.width, H = REC.cv.height;
    if (REC.o.frame === 'screen') { screenFrame(ctx, W, H); return; }
    var list = visiblePanes(), n = list.length || 1;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    if (REC.dirty) { ctx.fillStyle = DESK; ctx.fillRect(0, 0, W, H); }
    list.forEach(function (pn, i) {
      var p = pn.page(); if (!p) return;
      var bx = Math.round(W / n * i), bw = Math.round(W / n * (i + 1)) - bx;
      var f = fitBox(p, bx, 0, bw, H, Math.round(H * 0.02));
      if (RP && RP.pn === pn) {
        var cache = REC.caches['r' + i] || (REC.caches['r' + i] = {});
        // the replay paints the whole canvas; keep it to this pane's box
        ctx.save(); ctx.beginPath(); ctx.rect(bx, 0, bw, H); ctx.clip();
        paintReplay(ctx, W, H, f.s, f.ox, f.oy, cache, paneScale(pn));
        ctx.restore(); return;
      }
      var key = 'p' + i, c = REC.caches[key];
      if (REC.dirty || !c || c.pid !== p.id) {
        c = REC.caches[key] = c || { cv: document.createElement('canvas') };
        c.cv.width = bw; c.cv.height = H; c.pid = p.id;
        var x = c.cv.getContext('2d');
        x.fillStyle = DESK; x.fillRect(0, 0, bw, H);
        x.setTransform(f.s, 0, 0, f.s, f.ox - bx, f.oy);
        // the pane's own scale picks the same cached document pictures the screen uses (no redrawing them twice)
        B.drawPage(x, p, paneScale(pn));
        drawShade(x, p);
      }
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.drawImage(c.cv, bx, 0);
      // the live layer (the stroke being drawn, the laser, instruments) mapped from the screen onto the page
      var v = pn.view, d = pn.dpr || 1, k = f.s / (v.z * d);
      ctx.save(); ctx.beginPath(); ctx.rect(f.ox, f.oy, p.w * f.s, p.h * f.s); ctx.clip();
      ctx.drawImage(pn.live, f.ox - v.x * f.s / v.z, f.oy - v.y * f.s / v.z, pn.live.width * k, pn.live.height * k);
      ctx.restore();
    });
    REC.dirty = false;
  }
  // what is on the screen: the panes as they are (zoom included), the shade and the spotlight
  function screenFrame(ctx, W, H) {
    var host = $('#panes'); if (!host) return;
    var hr = host.getBoundingClientRect(); if (!hr.width) return;
    var s = Math.min(W / hr.width, H / hr.height), ox = (W - hr.width * s) / 2, oy = (H - hr.height * s) / 2;
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = DESK; ctx.fillRect(0, 0, W, H);
    visiblePanes().forEach(function (pn) {
      var r = pn.el.getBoundingClientRect(), x = ox + (r.left - hr.left) * s, y = oy + (r.top - hr.top) * s, w = r.width * s, h = r.height * s;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      if (RP && RP.pn === pn) { ctx.drawImage(RP.cv, x, y, w, h); return; }
      ctx.drawImage(pn.bg, x, y, w, h);
      var p = pn.page();
      if (p && p.shade) { ctx.save(); ctx.setTransform(s * pn.view.z, 0, 0, s * pn.view.z, x + pn.view.x * s, y + pn.view.y * s); drawShade(ctx, p); ctx.restore(); }
      ctx.drawImage(pn.live, x, y, w, h);
    });
    var sp = $('#spot');
    if (sp && !sp.hidden) { var sc = sp.querySelector('canvas'), r2 = sp.getBoundingClientRect(); if (sc) ctx.drawImage(sc, ox + (r2.left - hr.left) * s, oy + (r2.top - hr.top) * s, r2.width * s, r2.height * s); }
  }

  /* ---------- the sound level, so the teacher can see the microphone is hearing them ---------- */
  function meter(mic) {
    try {
      var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      var ac = new AC(), src = ac.createMediaStreamSource(mic), an = ac.createAnalyser();
      an.fftSize = 512; src.connect(an); REC.ac = ac;
      var buf = new Uint8Array(an.fftSize), r = REC;
      (function loop() {
        if (REC !== r || r.state === 'gone') return;
        an.getByteTimeDomainData(buf);
        var peak = 0; for (var i = 0; i < buf.length; i++) peak = Math.max(peak, Math.abs(buf[i] - 128));
        var el = $('#rec-level b'); if (el) el.style.width = Math.min(100, peak / 64 * 100) + '%';
        setTimeout(loop, 90);
      })();
    } catch (e) { /* no meter: the recording still has the sound */ }
  }

  /* ---------- the mark on the toolbar: red "Recording", the time, Pause, Stop ---------- */
  var bar = null, barT = 0;
  function showBar() {
    var tb = $('#toolbar'); if (!tb) return;
    if (!bar) {
      bar = document.createElement('div'); bar.className = 'tg rec-tg'; bar.setAttribute('role', 'group'); bar.setAttribute('aria-label', 'Recording');
      bar.innerHTML = '<div class="rec-mark" role="status" aria-live="polite"><span class="rec-dot" aria-hidden="true"></span><span class="rec-word">Recording</span><span class="rec-time">0:00</span>' +
        '<span id="rec-level" class="rec-level" aria-hidden="true"><b></b></span></div>' +
        '<button type="button" class="tb" data-rec="pause">' + pauseIc + '<span>Pause</span></button>' +
        '<button type="button" class="tb" data-rec="stop">' + stopIc + '<span>Stop</span></button>';
      bar.addEventListener('click', function (e) {
        var b = e.target.closest('[data-rec]'); if (!b) return;
        if (b.dataset.rec === 'pause') pauseResume(); else stopRecording();
      });
    }
    var first = tb.querySelector('.tg');
    if (first && first.nextSibling) tb.insertBefore(bar, first.nextSibling); else tb.appendChild(bar);
    syncBar();
    clearInterval(barT); barT = setInterval(syncTime, 250);
  }
  var pauseIc = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M8 5v14M16 5v14"/></svg>';
  var playIc = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 5l12 7-12 7z"/></svg>';
  var stopIc = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="6" y="6" width="12" height="12" rx="1"/></svg>';
  function syncBar() {
    if (!bar || !REC) return;
    var st = REC.state, mark = bar.querySelector('.rec-mark');
    mark.className = 'rec-mark ' + (st === 'on' ? 'is-on' : st === 'paused' ? 'is-paused' : 'is-wait');
    bar.querySelector('.rec-word').textContent = st === 'count' ? 'Starting in ' + (REC.count || 1) : st === 'paused' ? 'Paused' : st === 'stopping' ? 'Finishing…' : 'Recording';
    bar.querySelector('#rec-level').hidden = !REC.mic;
    var pb = bar.querySelector('[data-rec="pause"]');
    pb.disabled = st !== 'on' && st !== 'paused';
    pb.innerHTML = (st === 'paused' ? playIc + '<span>Carry on</span>' : pauseIc + '<span>Pause</span>');
    pb.setAttribute('aria-label', st === 'paused' ? 'Carry on recording' : 'Pause the recording');
    var sb = bar.querySelector('[data-rec="stop"]');
    sb.disabled = st === 'stopping';
    sb.querySelector('span').textContent = st === 'count' ? 'Cancel' : 'Stop';
    sb.setAttribute('aria-label', st === 'count' ? 'Cancel the recording' : 'Stop and see the video');
    syncTime();
  }
  function syncTime() {
    if (!bar || !REC) return;
    var ms = elapsed();
    bar.querySelector('.rec-time').textContent = st(ms);
    // an hour is plenty for one video (and for the computer's memory)
    if (REC.state === 'on' && ms > 60 * 60000) { B.toast('An hour is the longest one video can be: the recording has stopped.'); stopRecording(); }
    else if (REC.state === 'on' && ms > 55 * 60000 && !REC.warned) { REC.warned = true; B.toast('Five minutes left before this video reaches an hour and stops.'); }
  }
  function hideBar() { clearInterval(barT); if (bar && bar.parentNode) bar.parentNode.removeChild(bar); }
  function st(ms) { var s = Math.floor(ms / 1000), m = Math.floor(s / 60); return m + ':' + String(s % 60).padStart(2, '0'); }
  function longTime(ms) {
    var s = Math.max(1, Math.round(ms / 1000)), m = Math.floor(s / 60), r = s % 60;
    return m ? m + ' min' + (r ? ' ' + r + ' s' : '') : r + ' s';
  }
  function mb(n) { return n < 1e6 ? Math.max(1, Math.round(n / 1e3)) + ' KB' : (n / 1e6).toFixed(n < 1e7 ? 1 : 0) + ' MB'; }

  /* ---------- the finished video ---------- */
  var isIpad = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  function canShare() {
    if (!LAST || !navigator.canShare || !window.File) return false;
    try { return navigator.canShare({ files: [new File([LAST.blob], LAST.name, { type: LAST.blob.type })] }); } catch (e) { return false; }
  }
  function whereNote() {
    return isIpad
      ? 'On an iPad, "Save the video" puts it in the Files app, in Downloads. "Share or save to Photos" lets you keep it in Photos instead.'
      : 'It goes to this computer\'s Downloads folder.';
  }
  function showResult() {
    if (!LAST) return;
    var dlg = $('#dialog'); if (!dlg) { saveLast(); return; }
    if (!LAST.url) LAST.url = URL.createObjectURL(LAST.blob);
    var share = canShare();
    dlg.innerHTML = '<div class="box rec-box">' +
      '<h2>Your video</h2>' +
      '<video class="rec-video" controls playsinline preload="metadata" src="' + esc(LAST.url) + '"></video>' +
      '<p class="rec-facts">' + esc(longTime(LAST.ms)) + ' · ' + esc(mb(LAST.blob.size)) + ' · ' + (LAST.ext === 'mp4' ? 'MP4' : 'WebM') + '</p>' +
      '<p>' + esc(whereNote()) + ' Nothing has been uploaded: until you save it, the video is only in this tab.</p>' +
      (LAST.ext === 'webm' ? '<p class="rec-small">WebM plays in Chrome, Edge, Firefox and VLC. To put it in PowerPoint or on an iPad, record in Safari or a Chrome or Edge that makes MP4, or convert it first.</p>' : '') +
      '<p class="rec-small">File name: ' + esc(LAST.name) + '</p>' +
      '<div class="acts"><button type="button" class="primary" data-res="save">Save the video</button>' +
        (share ? '<button type="button" class="quiet" data-res="share">Share or save to Photos</button>' : '') +
        '<button type="button" class="quiet" data-res="again">Record again</button>' +
        '<button type="button" class="quiet" data-res="drop">Throw it away</button>' +
        '<button type="button" class="quiet" data-res="close">Close</button></div>' +
      '</div>';
    dlg.hidden = false;
    dlg.onclick = function (e) {
      var b = e.target.closest('[data-res]'); if (!b) return;
      var r = b.dataset.res;
      if (r === 'save') { saveLast(); b.textContent = 'Saved: save another copy'; }
      else if (r === 'share') shareLast();
      else if (r === 'again') { closeResult(); LAST.saved = true; dropLast(); startRecording(); }
      else if (r === 'drop') { if (LAST.saved || window.confirm('Throw this video away? It has not been saved.')) { closeResult(); dropLast(); B.toast('The video has been thrown away.'); } }
      else if (r === 'close') { closeResult(); if (LAST && !LAST.saved) B.toast('The video is kept until you close the board: More › Record my working to save it.'); }
    };
    var v = dlg.querySelector('video'); if (v) v.focus();
  }
  function closeResult() {
    var dlg = $('#dialog'); if (!dlg) return;
    var v = dlg.querySelector('video.rec-video'); if (v) { v.pause(); v.removeAttribute('src'); v.load(); }
    dlg.hidden = true; dlg.onclick = null; dlg.innerHTML = '';
  }
  function saveLast() {
    if (!LAST) return;
    window.DNEPBoardStore.download(LAST.blob, LAST.name);
    LAST.saved = true;
    B.toast(isIpad ? 'Saving the video to Files › Downloads.' : 'The video is saving to your Downloads folder.');
  }
  function shareLast() {
    if (!LAST) return;
    var f = new File([LAST.blob], LAST.name, { type: LAST.blob.type });
    navigator.share({ files: [f], title: LAST.name }).then(function () { LAST.saved = true; }, function () {});
  }
  // the board's own Esc closes #dialog: stop our video playing when that happens
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (panel && !panel.hidden) { closePanel(); e.stopPropagation(); return; }
    var v = document.querySelector('#dialog video.rec-video'); if (v) v.pause();
    if (RP && !REC && document.getElementById('dialog').hidden) { closeReplay(); }
  }, true);
  window.addEventListener('beforeunload', function (e) {
    if (REC || (LAST && !LAST.saved)) { e.preventDefault(); e.returnValue = ''; return ''; }
  });

  /* ---------- WebM from Chrome has no length written in it: add it, so players show the length and can seek ---------- */
  function fixWebmDuration(blob, ms) {
    var headLen = Math.min(blob.size, 65536);
    return blob.slice(0, headLen).arrayBuffer().then(function (ab) {
      var u = new Uint8Array(ab);
      var vint = function (pos, isId) {   // returns { len, val }
        var b = u[pos], len = 1, mask = 0x80;
        while (len <= 8 && !(b & mask)) { len++; mask >>= 1; }
        if (len > 8) throw new Error('bad vint');
        var val = isId ? b : (b & (mask - 1));
        var allOnes = (b & (mask - 1)) === (mask - 1);
        for (var i = 1; i < len; i++) { val = val * 256 + u[pos + i]; if (u[pos + i] !== 255) allOnes = false; }
        return { len: len, val: val, unknown: !isId && allOnes };
      };
      var pos = 0;
      // EBML header
      var id = vint(pos, true); if (id.val !== 0x1A45DFA3) throw new Error('not webm');
      var sz = vint(pos + id.len); pos += id.len + sz.len + sz.val;
      // Segment
      id = vint(pos, true); if (id.val !== 0x18538067) throw new Error('no segment');
      var segSize = vint(pos + id.len), segSizePos = pos + id.len;
      pos += id.len + segSize.len;
      // find Info among the Segment's children
      while (pos < u.length - 8) {
        id = vint(pos, true); sz = vint(pos + id.len);
        if (id.val === 0x1549A966) break;
        if (id.val === 0x1F43B675 || sz.unknown) throw new Error('no info');   // a Cluster before Info: give up
        pos += id.len + sz.len + sz.val;
      }
      if (id.val !== 0x1549A966) throw new Error('no info');
      var infoStart = pos, infoBody = pos + id.len + sz.len, infoEnd = infoBody + sz.val;
      if (infoEnd > u.length) throw new Error('info too long');
      var scale = 1000000, p2 = infoBody;
      while (p2 < infoEnd) {
        var cid = vint(p2, true), cs = vint(p2 + cid.len);
        if (cid.val === 0x4489) return blob;   // it has a length already
        if (cid.val === 0x2AD7B1) { scale = 0; for (var k = 0; k < cs.val; k++) scale = scale * 256 + u[p2 + cid.len + cs.len + k]; }
        p2 += cid.len + cs.len + cs.val;
      }
      // Duration: id 44 89, size 8, a float64 in TimecodeScale units
      var dur = new Uint8Array(11); dur[0] = 0x44; dur[1] = 0x89; dur[2] = 0x88;
      new DataView(dur.buffer).setFloat64(3, ms * 1e6 / scale);
      var newBodyLen = sz.val + dur.length;
      var info = new Uint8Array(4 + 8 + newBodyLen);
      info.set([0x15, 0x49, 0xA9, 0x66], 0);
      info[4] = 0x01; for (var j = 0; j < 7; j++) info[5 + j] = Math.floor(newBodyLen / Math.pow(256, 6 - j)) % 256;
      info.set(u.subarray(infoBody, infoEnd), 12);
      info.set(dur, 12 + sz.val);
      var before = u.slice(0, infoStart);
      if (!segSize.unknown) {   // a Segment of known size grows by what we added
        var grow = info.length - (infoEnd - infoStart), ns = segSize.val + grow, L = segSize.len;
        if (ns >= Math.pow(2, 7 * L) - 1) throw new Error('segment size');
        for (var q = L - 1; q >= 0; q--) { before[segSizePos + q] = ns % 256; ns = Math.floor(ns / 256); }
        before[segSizePos] |= (0x80 >> (L - 1));
      }
      return new Blob([before, info, blob.slice(infoEnd)], { type: blob.type });
    });
  }

  /* ---------- the panel ---------- */
  var panel = null;
  function seg(key, cur, list) {
    return '<div class="row rec-seg" role="group">' + list.map(function (o) {
      return '<button type="button" class="opt" data-k="' + key + '" data-v="' + esc(String(o[0])) + '" aria-pressed="' + (String(o[0]) === String(cur)) + '">' + esc(o[1]) + '</button>';
    }).join('') + '</div>';
  }
  function panelHtml() {
    var o = opts(), h = '<h3>Record my working</h3>';
    if (REC) {
      h += '<p class="tray-note rec-first">' + (REC.state === 'paused' ? 'Paused at ' : 'Recording: ') + esc(st(elapsed())) + '. Use Pause and Stop on the toolbar, or here.</p>' +
        '<div class="menu"><button type="button" class="opt" data-a="pause">' + (REC.state === 'paused' ? 'Carry on recording' : 'Pause') + '</button>' +
        '<button type="button" class="opt" data-a="stop">Stop and see the video</button></div>';
    } else if (!TYPE) {
      h += '<p class="tray-note rec-first">This browser cannot make a video of the board. Chrome, Edge, Firefox and Safari 14.1 or newer (also on an iPad) can. Replay below still works here.</p>';
    } else {
      h += '<p class="tray-note rec-first">A video of this board as you write and talk.</p>' +
        '<h3>What the video shows</h3>' + seg('frame', o.frame, [['page', 'The whole page'], ['screen', 'What is on the screen']]) +
        '<p class="tray-note">' + (o.frame === 'page' ? 'The whole page, whatever you zoom to.' : 'Exactly what you see, zoom included.') + '</p>' +
        '<h3>Sound</h3>' + (hasMic ? seg('voice', o.voice ? 'yes' : 'no', [['yes', 'With my voice'], ['no', 'No sound']]) : '<p class="tray-note">This browser cannot use a microphone here, so the video has no sound.</p>') +
        '<h3>Picture</h3>' + seg('size', o.size, [['std', 'Standard (720p)'], ['hi', 'Sharper (1080p)']]) +
        '<button type="button" class="rec-go" data-a="start"><span class="rec-dot" aria-hidden="true"></span>Start recording</button>' +
        '<p class="tray-note">' + (o.voice && hasMic ? 'The microphone is used only for this video and is switched off when you stop. ' : '') +
        'Saved as ' + (TYPE.ext === 'mp4' ? 'MP4' : 'WebM') + ' to ' + (isIpad ? 'Files › Downloads (or Photos)' : 'your Downloads folder') + '. Nothing is uploaded.</p>';
      if (LAST) h += '<div class="menu"><button type="button" class="opt" data-a="last">' + icon('save') + 'The last video (' + esc(longTime(LAST.ms)) + (LAST.saved ? ', saved' : ', not saved yet') + ')</button></div>';
    }
    h += '<h3>Replay the working</h3>' +
      '<div class="menu"><button type="button" class="opt" data-a="replay">' + icon('record') + 'Replay the ink on this page</button></div>' +
      '<p class="tray-note">Writes this page again in the order it was written. ' + (TYPE ? 'It can be saved as a video too.' : '') + '</p>';
    return h;
  }
  function anchorBtn() { return document.querySelector('#toolbar [data-b="more"]'); }
  function place() {
    if (!panel) return;
    var btn = anchorBtn(), W = window.innerWidth, H = window.innerHeight, tw = panel.offsetWidth, th = panel.offsetHeight;
    var r = btn ? btn.getBoundingClientRect() : { left: W / 2 - tw / 2, right: W / 2, top: H - 60 };
    var app = document.getElementById('app'), dock = app ? app.className.replace('dock-', '') : 'bottom', x, y;
    if (dock === 'left') { x = r.right + 6; y = r.top; }
    else if (dock === 'right') { x = r.left - tw - 6; y = r.top; }
    else { x = r.left; y = r.top - th - 6; }
    panel.style.left = Math.max(8, Math.min(W - tw - 8, x)) + 'px'; panel.style.top = Math.max(8, Math.min(H - th - 8, y)) + 'px';
  }
  function openPanel() {
    if (B.closeTrays) B.closeTrays();
    if (!panel) {
      panel = document.createElement('div'); panel.className = 'rec-panel'; panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'Record my working');
      document.body.appendChild(panel);
      panel.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        if (b.dataset.k) {
          var v = b.dataset.v; if (b.dataset.k === 'voice') v = v === 'yes';
          LS.set(b.dataset.k, v); refreshPanel(); return;
        }
        var a = b.dataset.a;
        if (a === 'start') startRecording();
        else if (a === 'pause') { pauseResume(); refreshPanel(); }
        else if (a === 'stop') { closePanel(); stopRecording(); }
        else if (a === 'last') { closePanel(); showResult(); }
        else if (a === 'replay') openReplay();
      });
    }
    panel.hidden = false; panel.innerHTML = panelHtml(); place();
  }
  function refreshPanel() { if (panel && !panel.hidden) { panel.innerHTML = panelHtml(); place(); } }
  function closePanel() { if (panel) panel.hidden = true; }
  document.addEventListener('pointerdown', function (e) {
    if (!panel || panel.hidden) return;
    if (panel.contains(e.target) || (e.target.closest && e.target.closest('#tray'))) return;
    closePanel();
  }, true);
  window.addEventListener('resize', function () { if (panel && !panel.hidden) place(); if (RP) sizeReplay(); });

  B.addMore({ id: 'record', label: 'Record my working (video with your voice)', icon: 'record', run: function () { openPanel(); } });
  B.addMore({ id: 'replay', label: 'Replay the working on this page', icon: 'replay', run: function () { openReplay(); } });

  window.DNEPBoardRecord = {
    open: openPanel,
    start: startRecording, pause: pauseResume, stop: stopRecording,
    replay: openReplay, closeReplay: closeReplay,
    // for tests
    state: function () { return { recording: REC ? REC.state : null, type: TYPE, last: LAST ? { size: LAST.blob.size, ext: LAST.ext, ms: LAST.ms, name: LAST.name, type: LAST.blob.type } : null, replay: RP ? { t: RP.t, total: RP.plan.total, steps: RP.plan.steps.length, playing: RP.playing } : null }; },
    lastBlob: function () { return LAST && LAST.blob; },
    fixWebmDuration: fixWebmDuration
  };
})();
