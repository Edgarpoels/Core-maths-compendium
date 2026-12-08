/* DNEP wheel of names (7 Dec 2026): one wheel for the Seating Plan and the board. Moved here from the Seating Plan's
 * redesign (tools/demo-apps/runtime/seating-redesign-dnep.js, openWheel), with nothing lost: a drawn wheel that spins
 * and lands on a pupil, the name shown large, "No repeats" with "Everyone back on", first names with a surname initial
 * where two share a first name, DNEP's dark board colours, a short spin for reduced motion, Esc closes.
 * New: "Not here today", a list of the class where the teacher taps a pupil to take them off the wheel for today only.
 * Only the pupils' ids are kept, in this browser (localStorage "dnep-wheel-away:<class>:<YYYY-MM-DD>"), and any day
 * before today is cleared when the wheel opens. Tap again to put them back on.
 *   <script src="/shared/names-wheel.js"></script>
 *   DNEPNamesWheel.open({ title, pupils: [{ id, first, last }], classKey, onPick, container })
 *     title      the heading, e.g. "10X/Ma2 · wheel of names" (default "Wheel of names")
 *     pupils     the pupils who may be picked (a Seating Plan passes only those it has not marked absent)
 *     classKey   the class's code, for "Not here today" (nothing is kept without one)
 *     onPick(p)  called with the picked pupil's object as it was passed in
 *     container  an element to draw the wheel inside (default: over the whole page)
 *     onClose()  called when the wheel closes
 *   returns { close } */
(function () {
  'use strict';
  if (window.DNEPNamesWheel) return;
  var W = window, D = document;
  var calm = function () { return !!(W.matchMedia && W.matchMedia('(prefers-reduced-motion: reduce)').matches); };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  /* ------------------------------------------------------------------ the look: DNEP's dark greens and gold */
  var CSS =
    '.dnw { position: fixed; inset: 0; z-index: 2147483000; background: rgba(10,15,12,.985); color: #E8EFE9; display: flex; flex-direction: column; align-items: center; justify-content: center; justify-content: safe center; gap: 12px; padding: 16px; box-sizing: border-box; overflow: auto; font: 16px/1.4 "IBM Plex Sans", "Fira Sans", "Segoe UI", system-ui, sans-serif; }' +
    '.dnw.dnw-in { position: absolute; }' +
    '.dnw *, .dnw *::before, .dnw *::after { box-sizing: border-box; }' +
    '.dnw h2 { font: 700 clamp(22px, 3vw, 40px)/1.15 var(--font-display, "IBM Plex Sans", "Fira Sans", sans-serif); margin: 0; color: #E8EFE9; text-align: center; }' +
    '.dnw .dnw-body { display: flex; gap: 24px; align-items: center; justify-content: center; max-width: 100%; }' +
    '.dnw .dnw-wbox { position: relative; width: min(66vh, 86vw, 900px); aspect-ratio: 1; flex: none; }' +
    '.dnw.dnw-away .dnw-wbox { width: min(60vh, 56vw, 860px); }' +
    '.dnw canvas { width: 100%; height: 100%; display: block; cursor: pointer; border-radius: 50%; }' +
    '.dnw .dnw-ptr { position: absolute; left: 50%; top: -6px; transform: translateX(-50%); width: 0; height: 0; border-left: 16px solid transparent; border-right: 16px solid transparent; border-top: 30px solid #E0B23E; }' +
    '.dnw .dnw-won { min-height: 1.3em; font: 700 clamp(30px, 6vw, 96px)/1.1 var(--font-display, "IBM Plex Sans", "Fira Sans", sans-serif); color: #E0B23E; text-align: center; }' +
    '.dnw .dnw-row { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; justify-content: center; font-size: 15px; }' +
    '.dnw button { font: 600 clamp(16px, .5vw + 10px, 22px)/1.2 inherit; font-family: inherit; min-height: 44px; padding: 0 18px; border-radius: 4px; border: 1px solid rgba(232,239,233,.5); background: transparent; color: #E8EFE9; cursor: pointer; }' +
    '.dnw button.dnw-gold { background: #E0B23E; border-color: #E0B23E; color: #2B2000; }' +
    '.dnw button:disabled, .dnw button[aria-disabled="true"] { opacity: .5; cursor: default; }' +
    '.dnw button:focus-visible, .dnw input:focus-visible { outline: 3px solid #fff; outline-offset: 2px; }' +
    '.dnw button[aria-expanded="true"] { background: rgba(232,239,233,.12); }' +
    '.dnw label { display: inline-flex; align-items: center; gap: 6px; color: #C3D0C7; min-height: 44px; }' +
    '.dnw input[type=checkbox] { width: 20px; height: 20px; accent-color: #E0B23E; }' +
    '.dnw .dnw-panel { width: min(340px, 90vw); max-height: min(66vh, 900px); overflow: auto; border: 1px solid rgba(232,239,233,.3); border-radius: 4px; padding: 12px; background: #0F1512; }' +
    '.dnw .dnw-panel[hidden] { display: none; }' +
    '.dnw .dnw-panel h3 { font: 600 17px/1.3 inherit; font-family: inherit; margin: 0 0 4px; color: #E8EFE9; }' +
    '.dnw .dnw-panel p { margin: 0 0 10px; font-size: 14px; color: #A3B2A8; }' +
    '.dnw .dnw-list { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 6px; }' +
    '.dnw .dnw-list button { width: 100%; text-align: left; padding: 0 12px; font-weight: 500; display: flex; align-items: center; gap: 8px; }' +
    '.dnw .dnw-list button::before { content: ""; flex: none; width: 14px; height: 14px; border: 2px solid currentColor; border-radius: 2px; }' +
    /* away: struck through and dimmed, with a cross in the box, so it never rests on colour alone */
    '.dnw .dnw-list button[aria-pressed="true"] { color: #A3B2A8; text-decoration: line-through; border-style: dashed; }' +
    '.dnw .dnw-list button[aria-pressed="true"]::before { content: "×"; line-height: 9px; font-size: 16px; text-align: center; text-decoration: none; }' +
    '.dnw .dnw-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }' +
    '@media (max-width: 760px) { .dnw .dnw-body { flex-direction: column; } .dnw.dnw-away .dnw-wbox { width: min(50vh, 86vw); } .dnw .dnw-panel { max-height: none; } }' +
    '@media print { .dnw { display: none !important; } }';
  function style() {
    if (D.getElementById('dnep-names-wheel-css')) return;
    var s = D.createElement('style'); s.id = 'dnep-names-wheel-css'; s.textContent = CSS; (D.head || D.documentElement).appendChild(s);
  }

  /* ------------------------------------------------------------------ names */
  var first = function (p) { return String(p.first || '').trim() || String(p.last || '').trim() || '?'; };
  var sur = function (p) { return String(p.last || '').trim(); };
  /** First names, with the surname's initial where two in the list share a first name ("Sam K.", "Sam L."), and the
   *  whole surname where the initial is shared too ("Aisha Hassan", "Aisha Hussain"). */
  function shortNames(list) {
    var count = function (labels) { var n = {}; labels.forEach(function (k) { k = k.toLowerCase(); n[k] = (n[k] || 0) + 1; }); return n; };
    var firsts = list.map(first), n1 = count(firsts);
    var withInitial = list.map(function (p, i) { return n1[firsts[i].toLowerCase()] > 1 && sur(p) ? firsts[i] + ' ' + sur(p)[0] + '.' : firsts[i]; }), n2 = count(withInitial);
    return list.map(function (p, i) { return n2[withInitial[i].toLowerCase()] > 1 && sur(p) && withInitial[i] !== firsts[i] ? firsts[i] + ' ' + sur(p) : withInitial[i]; });
  }
  var fullName = function (p) { return (first(p) + ' ' + sur(p)).trim(); };

  /* ------------------------------------------------------------------ "Not here today": this browser, today only */
  var PREFIX = 'dnep-wheel-away:';
  function today() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function awayKey(classKey) { return PREFIX + classKey + ':' + today(); }
  /** Any day before today goes, for every class. */
  function clearOld() {
    try {
      var now = today(), gone = [];
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i); if (!k || k.indexOf(PREFIX) !== 0) continue;
        var day = k.slice(k.lastIndexOf(':') + 1); if (day !== now) gone.push(k);
      }
      gone.forEach(function (k) { localStorage.removeItem(k); });
    } catch (e) { /* storage blocked: nothing was kept */ }
  }
  function readAway(classKey) {
    if (!classKey) return {};
    try { var a = JSON.parse(localStorage.getItem(awayKey(classKey)) || '[]'), o = {}; (Array.isArray(a) ? a : []).forEach(function (id) { o[String(id)] = 1; }); return o; } catch (e) { return {}; }
  }
  function saveAway(classKey, away) {
    if (!classKey) return;
    try { var ids = Object.keys(away); if (ids.length) localStorage.setItem(awayKey(classKey), JSON.stringify(ids)); else localStorage.removeItem(awayKey(classKey)); } catch (e) { /* not kept: still off for this visit */ }
  }

  /* ------------------------------------------------------------------ the wheel */
  var OFF = {};      // per class: pupils already picked, when "no repeats" is on (this visit only)
  var FILL = ['#1E4D3B', '#E0B23E', '#2F8A5F', '#F6F4EC', '#9FD27A'], INK = ['#FFFFFF', '#2B2000', '#FFFFFF', '#1D2B22', '#12301F'];
  var current = null;

  function open(o) {
    o = o || {}; style(); clearOld();
    if (current) current.close();
    var classKey = o.classKey ? String(o.classKey) : '', off = OFF[classKey] || (OFF[classKey] = {});
    var all = (o.pupils || []).filter(function (p) { return p && p.id != null; }), away = readAway(classKey);
    var back = D.activeElement, inside = o.container && o.container.nodeType === 1 ? o.container : null;
    var ov = D.createElement('div'); ov.className = 'dnw' + (inside ? ' dnw-in' : '') + (o.className ? ' ' + o.className : '');
    var hid = 'dnw-h-' + Math.random().toString(36).slice(2, 8);
    ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-labelledby', hid);
    ov.innerHTML = '<h2 id="' + hid + '">' + esc(o.title || 'Wheel of names') + '</h2>' +
      '<div class="dnw-body"><div class="dnw-wbox"><canvas role="img"></canvas><div class="dnw-ptr" aria-hidden="true"></div></div>' +
      '<section class="dnw-panel" id="' + hid + '-away" hidden aria-labelledby="' + hid + '-ah"><h3 id="' + hid + '-ah">Not here today</h3><p>Tap a name to take them off the wheel for today. Tap again to put them back.</p><ul class="dnw-list"></ul></section></div>' +
      '<div class="dnw-won" role="status" aria-live="assertive"></div>' +
      '<div class="dnw-row"><button type="button" class="dnw-gold" data-spin>Spin</button><label><input type="checkbox" data-norep checked> No repeats</label>' +
      '<button type="button" data-reset>Everyone back on</button><button type="button" data-away aria-expanded="false" aria-controls="' + hid + '-away">Not here today</button><button type="button" data-x>Close</button></div>';
    (inside || D.body).appendChild(ov);
    var q = function (s) { return ov.querySelector(s); };
    var cv = q('canvas'), won = q('.dnw-won'), spinB = q('[data-spin]'), norep = q('[data-norep]'), awayB = q('[data-away]'), panel = q('.dnw-panel'), ul = q('.dnw-list');
    var list = [], names = [], rot = 0, spinning = false, raf = 0, closed = false;
    function here() { return all.filter(function (p) { return !away[String(p.id)]; }); }
    function load() {
      var h = here(); list = h.filter(function (p) { return !norep.checked || !off[p.id]; });
      if (!list.length) { for (var k in off) delete off[k]; list = h.slice(); }
      names = shortNames(list);
      cv.setAttribute('aria-label', list.length ? 'The wheel, with ' + list.length + (list.length === 1 ? ' name: ' : ' names: ') + names.join(', ') : 'The wheel is empty');
      spinB.disabled = !list.length;
      if (!h.length) won.textContent = all.length ? 'Everyone is marked as not here today.' : 'No pupils are marked as here.';
      else if (/^(Everyone is marked|No pupils are marked)/.test(won.textContent)) won.textContent = '';
    }
    function draw() {
      if (closed) return;
      var size = Math.round(cv.clientWidth * (W.devicePixelRatio || 1)) || 600; if (cv.width !== size) { cv.width = size; cv.height = size; }
      var c = cv.getContext('2d'); if (!c) return;
      var R = size / 2, n = list.length, seg = Math.PI * 2 / Math.max(1, n);
      c.clearRect(0, 0, size, size); c.save(); c.translate(R, R); c.rotate(rot);
      if (!n) { c.beginPath(); c.arc(0, 0, R - 4, 0, Math.PI * 2); c.fillStyle = '#17201B'; c.fill(); c.strokeStyle = '#2A372F'; c.lineWidth = size / 200; c.stroke(); }
      for (var i = 0; i < n; i++) {
        var k = i % FILL.length; if (i === n - 1 && n > 1 && k === 0) k = 2;       // the last slice never matches the first
        c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, R - 4, i * seg, (i + 1) * seg); c.closePath(); c.fillStyle = FILL[k]; c.fill();
        c.strokeStyle = '#0F1512'; c.lineWidth = Math.max(1, size / 400); c.stroke();
        c.save(); c.rotate(i * seg + seg / 2); c.fillStyle = INK[k]; c.textAlign = 'right'; c.textBaseline = 'middle';
        var fs = Math.max(size / 60, Math.min(size / 17, (R * seg) * 0.62));
        c.font = '600 ' + fs + 'px "IBM Plex Sans", "Fira Sans", "Segoe UI", system-ui, sans-serif';
        var t = names[i], max = R * 0.66; while (t.length > 2 && c.measureText(t).width > max) t = t.slice(0, -2) + '…';
        c.fillText(t, R - size / 28, 0); c.restore();
      }
      c.beginPath(); c.arc(0, 0, R * 0.12, 0, Math.PI * 2); c.fillStyle = '#0F1512'; c.fill(); c.strokeStyle = '#E0B23E'; c.lineWidth = size / 150; c.stroke();
      c.restore();
    }
    function spin() {
      if (spinning || !list.length) return;
      if (list.length === 1 && norep.checked && off[list[0].id]) load();
      spinning = true; spinB.setAttribute('aria-disabled', 'true'); won.textContent = '';   // not disabled: the focus stays on it for the next spin
      var n = list.length, seg = Math.PI * 2 / n, pick = Math.floor(Math.random() * n), slow = calm();
      // the pointer is at the top (-90°): finish with the middle part of the picked slice under it
      var land = -Math.PI / 2 - (pick * seg + seg * (0.2 + Math.random() * 0.6));
      var from = rot % (Math.PI * 2), to = land; while (to < from + Math.PI * 2 * (slow ? 1 : 5)) to += Math.PI * 2;
      var t0 = performance.now(), dur = slow ? 500 : 4600;
      (function step(now) {
        if (closed) return;
        var t = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - t, 3.2);
        rot = from + (to - from) * e; draw();
        if (t < 1) { raf = requestAnimationFrame(step); return; }
        spinning = false; spinB.removeAttribute('aria-disabled'); spinB.textContent = 'Spin again';
        var p = list[pick]; won.textContent = fullName(p);
        if (norep.checked) off[p.id] = 1;
        if (o.onPick) { try { o.onPick(p); } catch (err) { console.warn('[names wheel] onPick', err); } }
      })(t0);
    }
    function listHtml() {
      var sorted = all.slice().sort(function (a, b) { return first(a).localeCompare(first(b)) || sur(a).localeCompare(sur(b)); }), nm = shortNames(sorted);
      ul.innerHTML = sorted.map(function (p, i) { var gone = !!away[String(p.id)];
        return '<li><button type="button" data-pid="' + esc(p.id) + '" aria-pressed="' + gone + '" title="' + esc(fullName(p)) + '">' + esc(nm[i]) + '<span class="dnw-sr">' + (gone ? ', not here today' : '') + '</span></button></li>'; }).join('');
    }
    function toggle(b) {
      if (spinning) return;
      var id = b.getAttribute('data-pid'), p = all.filter(function (x) { return String(x.id) === id; })[0]; if (!p) return;
      if (away[id]) delete away[id]; else away[id] = 1;
      saveAway(classKey, away);
      b.setAttribute('aria-pressed', away[id] ? 'true' : 'false'); b.querySelector('.dnw-sr').textContent = away[id] ? ', not here today' : '';
      load(); draw();
    }
    function showPanel(on) {
      panel.hidden = !on; awayB.setAttribute('aria-expanded', on ? 'true' : 'false'); ov.classList.toggle('dnw-away', on);
      if (on) { listHtml(); var f = ul.querySelector('button'); if (f) f.focus(); }
      draw();
    }
    function close() {
      if (closed) return; closed = true; cancelAnimationFrame(raf);
      D.removeEventListener('keydown', key, true); W.removeEventListener('resize', draw);
      ov.remove(); if (current && current.el === ov) current = null;
      try { if (back && back.focus && D.contains(back)) back.focus(); } catch (e) { /* */ }
      if (o.onClose) { try { o.onClose(); } catch (err) { console.warn('[names wheel] onClose', err); } }
    }
    function key(e) {
      if (e.key === 'Escape') { e.stopPropagation(); e.preventDefault(); if (!panel.hidden) { showPanel(false); awayB.focus(); } else close(); return; }
      if (e.key === 'Tab') {   // keep the keyboard inside the wheel
        var f = Array.prototype.filter.call(ov.querySelectorAll('button, input'), function (x) { return !x.disabled && x.offsetParent !== null; });
        if (!f.length) return;
        if (e.shiftKey && D.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && D.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
        else if (!ov.contains(D.activeElement)) { e.preventDefault(); f[0].focus(); }
      }
    }
    spinB.onclick = function () { if (spinning) return; if (spinB.textContent !== 'Spin') { load(); draw(); } spin(); };
    cv.onclick = function () { if (!spinB.disabled) spinB.click(); };
    norep.onchange = function () { if (!spinning) { load(); draw(); } };
    q('[data-reset]').onclick = function () { if (spinning) return; for (var k in off) delete off[k]; won.textContent = ''; load(); draw(); };
    awayB.onclick = function () { showPanel(panel.hidden); };
    ul.onclick = function (e) { var b = e.target.closest ? e.target.closest('button[data-pid]') : null; if (b) toggle(b); };
    q('[data-x]').onclick = close;
    D.addEventListener('keydown', key, true); W.addEventListener('resize', draw);
    current = { close: close, el: ov };
    load(); draw();
    (spinB.disabled ? awayB : spinB).focus();
    return current;
  }

  W.DNEPNamesWheel = { open: open, shortNames: shortNames, away: function (classKey) { return Object.keys(readAway(classKey)); }, close: function () { if (current) current.close(); } };
})();
