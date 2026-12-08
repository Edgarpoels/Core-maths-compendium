/* DNEP Board (stage 1, 7 Dec 2026): the toolbar, the trays of settings, the page sorter, keys, and opening the board's
 * files (a lesson's, the ones named in the address, or the teacher's own). core.js and tools.js do the drawing.
 * Uses the agreed parts when they are on the page: DNEPBoardLoaders (opens PDF, PowerPoint, pictures), DNEPNamesWheel,
 * DNEPBoardWidgets (timer), DNEPBoardData (a lesson's files, a class's pupils). Each button says so when its part is missing. */
(function () {
  'use strict';
  var B = window.DNEPBoard, G = window.DNEPBoardGeom, S = window.DNEPBoardStore;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var LS = {
    get: function (k, d) { try { var v = localStorage.getItem('dnepBoard.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem('dnepBoard.' + k, JSON.stringify(v)); } catch (e) {} }
  };

  /* ---------- icons (24 x 24 line drawings, DNEP's icon style) ---------- */
  var IC = {
    undo: '<path d="M9 14L4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',
    redo: '<path d="M15 14l5-5-5-5"/><path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"/>',
    pointer: '<path d="M6 3l12 8.5-5.2 1.2 3 6.1-2.6 1.3-3-6.1L6 18z"/>',
    select: '<path d="M3 7V3h4M17 3h4v4M21 17v4h-4M7 21H3v-4"/><path d="M9 8l8 5-3.5 1 2 4-1.8.9-2-4L9 17z"/>',
    pen: '<path d="M4 20l1.2-4.4L16.5 4.3a2.1 2.1 0 0 1 3 3L8.2 18.6z"/><path d="M14.5 6.3l3 3"/>',
    hl: '<path d="M9 15l-3 3v2h5l2-2"/><path d="M9 15l8.5-8.5a2.1 2.1 0 0 1 3 3L12 18z"/><path d="M3 21h8" />',
    eraser: '<path d="M8.5 20H20"/><path d="M4.6 15.4l9.9-9.9a2 2 0 0 1 2.8 0l2.2 2.2a2 2 0 0 1 0 2.8L11 19H7.8z"/><path d="M9 10.9l4.6 4.6"/>',
    text: '<path d="M5 6V4h14v2M12 4v16M9 20h6"/>',
    shape: '<rect x="3" y="11" width="9" height="9" rx="1"/><circle cx="16.5" cy="7.5" r="4.5"/>',
    laser: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
    hand: '<path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V12M11 11.5v-8a1.5 1.5 0 0 1 3 0v8M14 11.5V5a1.5 1.5 0 0 1 3 0v7.5M17 9.5a1.5 1.5 0 0 1 3 0V15a7 7 0 0 1-7 7h-1.2a6 6 0 0 1-4.6-2.2L4 16a1.6 1.6 0 0 1 2.4-2L8 15.5"/>',
    shade: '<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M4 12h16"/><path d="M4 7.5h16" stroke-dasharray="2 2"/><path d="M10 14.5h4"/>',
    spot: '<circle cx="12" cy="12" r="5"/><path d="M3 3h18v18H3z" stroke-dasharray="2 2.4"/>',
    lens: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21M10.5 7.5v6M7.5 10.5h6"/>',
    split: '<rect x="3" y="4" width="18" height="16" rx="1"/><path d="M12 4v16"/>',
    wheel: '<circle cx="12" cy="12" r="9"/><path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4"/><circle cx="12" cy="12" r="2" fill="currentColor"/>',
    instr: '<path d="M3 17L17 3l4 4L7 21z"/><path d="M7 13l2 2M10 10l2 2M13 7l2 2"/>',
    maths: '<path d="M4 6h6M7 3v6M14 6h6M4 17h6M14 15l6 6M20 15l-6 6"/>',
    classroom: '<path d="M3 5h18v11H3z"/><path d="M8 21l4-5 4 5M7 9h6M7 12h10"/>',
    replay: '<path d="M4 12a8 8 0 1 0 2.3-5.7"/><path d="M4 4v4h4"/><path d="M10 9l5 3-5 3z"/>',
    record: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5" fill="currentColor"/>',
    showme: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M10 18h4M9.5 9l2 2 3.5-4"/>',
    cloud: '<path d="M7 18a5 5 0 1 1 1-9.9A6 6 0 0 1 19 10a4 4 0 0 1-1 8z"/>',
    send: '<path d="M3 11l18-8-8 18-2-8z"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M2 20h20"/>',
    drive: '<path d="M8 3h8l6 10-4 7H6l-4-7z"/><path d="M8 3l6 10H2M16 3L10 13M14 13l4 7"/>',
    crop: '<path d="M6 2v16h16M2 6h16v16"/>',
    timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M10 2h4M19 6l1.5-1.5"/>',
    addpage: '<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5M12 11v6M9 14h6"/>',
    more: '<circle cx="5" cy="12" r="1.6" fill="currentColor"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/><circle cx="19" cy="12" r="1.6" fill="currentColor"/>',
    back: '<path d="M15 5l-7 7 7 7"/>',
    next: '<path d="M9 5l7 7-7 7"/>',
    sorter: '<rect x="3" y="4" width="7" height="6" rx="1"/><rect x="14" y="4" width="7" height="6" rx="1"/><rect x="3" y="14" width="7" height="6" rx="1"/><rect x="14" y="14" width="7" height="6" rx="1"/>',
    full: '<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>',
    save: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    open: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v1H3z"/><path d="M3 10h18l-2 9H5z"/>',
    zin: '<path d="M12 5v14M5 12h14"/>',
    zout: '<path d="M5 12h14"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="1"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
    trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
    fwd: '<rect x="8" y="3" width="13" height="13" rx="1" fill="currentColor" fill-opacity=".25"/><path d="M3 8v12a1 1 0 0 0 1 1h12"/>',
    bwd: '<rect x="3" y="8" width="13" height="13" rx="1"/><path d="M8 8V4a1 1 0 0 1 1-1h11a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1h-4"/>',
    swap: '<path d="M7 7h13l-4-4M17 17H4l4 4"/>',
    keys: '<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>',
    dock: '<rect x="3" y="4" width="18" height="16" rx="1"/><path d="M3 15h18"/>'
  };
  var icon = function (n) { return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + (IC[n] || '') + '</svg>'; };
  var SHAPE_IC = {
    line: '<path d="M4 20L20 4"/>', arrow: '<path d="M4 20L19 5M11 5h8v8"/>', darrow: '<path d="M5 19L19 5M13 5h6v6M11 19H5v-6"/>',
    rect: '<rect x="4" y="6" width="16" height="12"/>', ellipse: '<ellipse cx="12" cy="12" rx="9" ry="7"/>',
    triangle: '<path d="M12 4l9 16H3z"/>', rtriangle: '<path d="M4 4v16h16z"/><path d="M4 16h4v4"/>', para: '<path d="M8 6h13l-5 12H3z"/>',
    polygon: '<path d="M12 3l8.5 6.2-3.2 10H6.7l-3.2-10z"/>', star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>'
  };
  var SHAPE_NAMES = { line: 'Line', arrow: 'Arrow', darrow: 'Double arrow', rect: 'Rectangle', ellipse: 'Circle', triangle: 'Triangle', rtriangle: 'Right-angled', para: 'Parallelogram', polygon: 'Polygon', star: 'Star' };

  /* ---------- colours ---------- */
  var PEN = [['#000000', 'Black'], ['#0072B2', 'Blue'], ['#D55E00', 'Vermilion (red-orange)'], ['#009E73', 'Bluish green'], ['#E69F00', 'Orange'], ['#CC79A7', 'Reddish purple'], ['#FFFFFF', 'White']];
  var HL = [['#FFE14D', 'Yellow'], ['#9BE38A', 'Green'], ['#F9A8D4', 'Pink'], ['#8FD3FF', 'Blue'], ['#FFC27A', 'Orange']];
  var SYMS = ['²', '³', '√', 'π', '≤', '≥', '≠', '÷', '×', '±', '°', '½', '⅓', '¼', 'θ', '∠'];
  var colourName = function (hex, list) { for (var i = 0; i < list.length; i++) if (list[i][0].toLowerCase() === String(hex).toLowerCase()) return list[i][1]; return 'Your own colour'; };

  /* ---------- the toast and messages ---------- */
  var toastT = 0;
  B.toast = function (t) { var el = $('#toast'); el.textContent = t; el.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(function () { el.classList.remove('on'); }, 3200); };

  /* ---------- the toolbar ---------- */
  var TOOLS = [['pointer', 'Pointer', 'pointer'], ['select', 'Select', 'select'], ['pen', 'Pen', 'pen'], ['hl', 'Highlighter', 'hl'], ['eraser', 'Eraser', 'eraser'], ['text', 'Text', 'text'], ['shape', 'Shapes', 'shape'], ['laser', 'Laser', 'laser'], ['hand', 'Hand', 'hand']];
  function buildToolbar() {
    var tb = $('#toolbar'), h = '';
    // narrow screens show a shorter word under some buttons (the full name stays as the button's label)
    var SHORT = { 'tool-hl': 'Highlight', wheel: 'Names', instr: 'Measure', class: 'Class' };
    var btn = function (id, ic, label, cls, extra) { var sh = SHORT[id]; return '<button type="button" class="tb ' + (cls || '') + (id === 'tool-hand' ? ' hide-narrow' : '') + '" data-b="' + id + '" aria-label="' + esc(label) + '" title="' + esc(label) + '"' + (extra || '') + '>' + icon(ic) + (sh ? '<span class="lg">' + esc(label) + '</span><span class="sh">' + esc(sh) + '</span>' : '<span>' + esc(label) + '</span>') + '</button>'; };
    h += '<div class="tg">' + btn('undo', 'undo', 'Undo', 'big') + btn('redo', 'redo', 'Redo') + '</div>';
    h += '<div class="tg">' + TOOLS.map(function (t) { return btn('tool-' + t[0], t[2], t[1], 'tool', ' aria-pressed="false"'); }).join('') + '</div>';
    h += '<div class="tg narrow-only">' + btn('reveal', 'shade', 'Reveal') + '</div>';   // narrow screens: the four below in one tray
    h += '<div class="tg wide-only">' + btn('shade', 'shade', 'Shade', '', ' aria-pressed="false"') + btn('spot', 'spot', 'Spotlight', '', ' aria-pressed="false"') + btn('lens', 'lens', 'Magnifier', '', ' aria-pressed="false"') + btn('split', 'split', 'Split', '', ' aria-pressed="false"') + '</div>';
    h += '<div class="tg">' + btn('instr', 'instr', 'Instruments', '', ' aria-pressed="false"') + btn('maths', 'maths', 'Maths') + '</div>';
    h += '<div class="tg">' + btn('wheel', 'wheel', 'Wheel of names') + btn('timer', 'timer', 'Timer') + btn('class', 'classroom', 'Classroom') + '</div>';
    h += '<div class="tg">' + btn('page', 'addpage', 'Page') + btn('more', 'more', 'More') + '</div>';
    h += '<div class="tg grow">' + btn('back', 'back', 'Back') + '<button type="button" class="tb next" data-b="next" aria-label="Next">' + icon('next') + '<span class="stepl">Next</span></button></div>';
    tb.innerHTML = h;
    tb.addEventListener('click', function (e) {
      var b = e.target.closest('[data-b]'); if (!b) return;
      var id = b.dataset.b;
      if (id.indexOf('tool-') === 0) {
        var t = id.slice(5);
        if (B.tool === t && TRAY[t]) toggleTray(t, b); else { B.setTool(t); closeTray(); }
        return;
      }
      ACT[id] && ACT[id](b);
    });
  }
  var ACT = {
    undo: function () { B.finishText(); B.undo(); },
    redo: function () { B.redo(); },
    shade: function () { B.toggleShade(); syncBar(); },
    spot: function () { B.toggleSpot(); syncBar(); },
    lens: function () { B.toggleLens(); syncBar(); },
    split: function (b) { if (!B.split.on) setSplit(true); toggleTray('split', b); },
    // stage 2: instruments.js and maths.js open their own panels from these buttons
    reveal: function (b) { toggleTray('reveal', b); },
    instr: function (b) { if (window.DNEPBoardInstruments) window.DNEPBoardInstruments.toggle(b); else B.toast('The instruments are not loaded.'); },
    maths: function (b) { if (window.DNEPBoardMaths) window.DNEPBoardMaths.toggle(b); else B.toast('The maths objects are not loaded.'); },
    class: function (b) { if (window.DNEPBoardClassroom) window.DNEPBoardClassroom.toggle(b); else B.toast('The classroom tools are not loaded.'); },
    wheel: function () { openWheel(); },
    timer: function () { openTimer(); },
    page: function (b) { toggleTray('page', b); },
    more: function (b) { toggleTray('more', b); },
    back: function () { B.finishText(); B.back(); },
    next: function () { B.finishText(); B.next(); }
  };
  function syncBar() {
    $$('#toolbar [data-b^="tool-"]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.b === 'tool-' + B.tool)); });
    var p = B.page();
    var set = function (id, on) { var b = $('#toolbar [data-b="' + id + '"]'); if (b) b.setAttribute('aria-pressed', String(!!on)); };
    set('shade', p && p.shade); set('spot', B.spot); set('lens', B.lens); set('split', B.split.on);
    set('reveal', (p && p.shade) || B.spot || B.lens || B.split.on);
    $('#toolbar [data-b="undo"]').disabled = !B.canUndo();
    $('#toolbar [data-b="redo"]').disabled = !B.canRedo();
    // the pen's colour shows on its button; a fading pen says so
    var pb = $('#toolbar [data-b="tool-pen"]');
    if (pb) {
      var d = pb.querySelector('.dot') || pb.appendChild(document.createElement('i')); d.className = 'dot'; d.style.background = B.opt.pen.color;
      var fm = pb.querySelector('.fade-mark');
      if (B.opt.pen.fading && !fm) { fm = document.createElement('b'); fm.className = 'fade-mark'; fm.textContent = 'FADE'; pb.appendChild(fm); }
      if (!B.opt.pen.fading && fm) fm.remove();
    }
    var hb = $('#toolbar [data-b="tool-hl"]');
    if (hb) { var hd = hb.querySelector('.dot') || hb.appendChild(document.createElement('i')); hd.className = 'dot'; hd.style.background = B.opt.hl.color; }
    // pages and steps
    var n = B.pages.length, steps = p ? B.steps(p).length : 0;
    $('#pgnum').textContent = 'Page ' + (B.cur + 1) + ' of ' + n;
    var nl = $('#toolbar .stepl'), nb = $('#toolbar [data-b="next"]');
    if (steps) { nl.textContent = 'Step ' + p.step + ' of ' + steps; nl.className = 'stepl stepm'; nb.setAttribute('aria-label', 'Next (step ' + p.step + ' of ' + steps + ')'); }
    else { nl.textContent = 'Next'; nl.className = 'stepl'; nb.setAttribute('aria-label', 'Next page'); }
    $('#toolbar [data-b="back"]').disabled = B.shownFrom(B.cur - 1, -1) < 0 && !(p && p.step > 0);
    nb.disabled = B.shownFrom(B.cur + 1, 1) < 0 && !(p && p.step < steps);
    var pn = B.panes[0]; if (pn) $('#zoombar .zpct').textContent = Math.round(pn.view.z * 100) + '%';
    $('[data-top="full"]').setAttribute('aria-pressed', String(!!document.fullscreenElement));
    $('#panes').classList.toggle('swap', !!B.split.swap);
  }

  /* ---------- trays ---------- */
  var trayFor = null;
  function closeTray() { $('#tray').hidden = true; trayFor = null; B.keepEditor = false; }
  B.closeTrays = function () { if (trayFor && trayFor !== 'text') closeTray(); };
  function toggleTray(kind, anchor) {
    if (trayFor === kind) { closeTray(); return; }
    trayFor = kind; B.trayAnchor = anchor; renderTray(); placeTray(anchor);
  }
  function placeTray(anchor) {
    var t = $('#tray'); t.hidden = false;
    var r = anchor.getBoundingClientRect(), W = window.innerWidth, H = window.innerHeight, tw = t.offsetWidth, th = t.offsetHeight;
    var dock = $('#app').className.replace('dock-', '');
    var x, y;
    if (anchor.closest('#topbar')) { x = r.right - tw; y = r.bottom + 6; }
    else if (dock === 'bottom') { x = r.left; y = r.top - th - 6; }
    else if (dock === 'left') { x = r.right + 6; y = r.top; }
    else { x = r.left - tw - 6; y = r.top; }
    x = Math.max(8, Math.min(W - tw - 8, x)); y = Math.max(8, Math.min(H - th - 8, y));
    t.style.left = x + 'px'; t.style.top = y + 'px';
  }
  function rerenderTray() { if (trayFor) { renderTray(); placeTray(B.trayAnchor); } }

  var swatches = function (list, cur, key) {
    var h = list.map(function (c) { return '<button type="button" class="sw" style="background:' + c[0] + ';color:' + (c[0] === '#000000' || c[0] === '#0072B2' || c[0] === '#D55E00' || c[0] === '#009E73' || c[0] === '#CC79A7' ? '#fff' : '#000') + '" data-set="' + key + '" data-v="' + c[0] + '" aria-label="' + esc(c[1]) + '" aria-pressed="' + (c[0].toLowerCase() === String(cur).toLowerCase()) + '"></button>'; }).join('');
    return h + '<label class="sw" title="Choose your own colour" aria-label="Choose your own colour"><input type="color" data-set="' + key + '" value="' + esc(/^#[0-9a-f]{6}$/i.test(cur) ? cur : '#000000') + '"></label>';
  };
  var seg = function (key, cur, opts) { return opts.map(function (o) { return '<button type="button" class="opt" data-set="' + key + '" data-v="' + esc(o[0]) + '" aria-pressed="' + (String(o[0]) === String(cur)) + '">' + (o[2] || '') + esc(o[1]) + '</button>'; }).join(''); };
  var sizeOpts = function (key, cur, sizes, names, max) {
    return '<div class="row">' + sizes.map(function (s, i) { return '<button type="button" class="opt size" data-set="' + key + '" data-v="' + s + '" aria-pressed="' + (s === cur) + '" aria-label="' + names[i] + '"><i style="height:' + Math.max(2, Math.min(18, s * (key === 'hl.size' ? 0.5 : 1))) + 'px"></i>' + names[i] + '</button>'; }).join('') + '</div>' +
      '<div class="range"><span>Your own</span><input type="range" min="1" max="' + max + '" step="1" value="' + cur + '" data-set="' + key + '" aria-label="Your own thickness"><b>' + cur + '</b></div>';
  };
  var TRAY = {
    pen: function () {
      var o = B.opt.pen, favs = LS.get('favs', [{ color: '#000000', size: 4 }, { color: '#0072B2', size: 4 }, { color: '#D55E00', size: 8 }]);
      return '<h3>Pen</h3><div class="row">' + seg('pen.fading', o.fading, [[false, 'Pen'], [true, 'Fading pen (goes after 10 seconds)']]) + '</div>' +
        '<h3>Colour: ' + esc(colourName(o.color, PEN)) + '</h3><div class="row">' + swatches(PEN, o.color, 'pen.color') + '</div>' +
        '<h3>Thickness</h3>' + sizeOpts('pen.size', o.size, [2, 4, 8], ['Thin', 'Medium', 'Thick'], 30) +
        '<h3>Favourite pens</h3><div class="row">' + favs.map(function (f, i) {
          return '<div class="fav"><button type="button" class="opt" data-fav="' + i + '" aria-label="Favourite pen ' + (i + 1) + ': ' + esc(colourName(f.color, PEN)) + ', ' + f.size + '"><svg viewBox="0 0 60 20" width="60" height="20" aria-hidden="true"><path d="M4 14C16 2 28 18 40 8s14 2 16 0" fill="none" stroke="' + esc(f.color) + '" stroke-width="' + Math.min(10, f.size) + '" stroke-linecap="round"/></svg></button><button type="button" class="link" data-keepfav="' + i + '">Keep this pen here</button></div>';
        }).join('') + '</div>';
    },
    hl: function () {
      var o = B.opt.hl;
      return '<h3>Highlighter: ' + esc(colourName(o.color, HL)) + '</h3><div class="row">' + swatches(HL, o.color, 'hl.color') + '</div>' +
        '<h3>Thickness</h3>' + sizeOpts('hl.size', o.size, [14, 22, 34], ['Thin', 'Medium', 'Thick'], 60) +
        '<p class="tray-note">Drawn roughly straight across, it straightens itself.</p>';
    },
    eraser: function () {
      var o = B.opt.eraser;
      return '<h3>Eraser</h3><div class="menu">' + seg('eraser.mode', o.mode, [['stroke', 'Rub out whole strokes it touches'], ['area', 'Rub out only where it touches']]) + '</div>' +
        (o.mode === 'area' ? '<h3>Size</h3><div class="row">' + seg('eraser.size', o.size, [[14, 'Small'], [28, 'Medium'], [52, 'Large']]) + '</div>' : '') +
        '<h3>This page</h3><button type="button" class="opt wide" data-do="clearink">' + icon('trash') + 'Clear my ink on this page</button><p class="tray-note">The document underneath stays. Undo brings the ink back.</p>';
    },
    text: function () {
      var o = B.opt.text;
      return '<h3>Text size</h3><div class="row">' + seg('text.size', o.size, [[24, 'Small'], [36, 'Medium'], [54, 'Large'], [80, 'Huge']]) + '<input class="num" type="number" min="8" max="300" value="' + o.size + '" data-set="text.size" aria-label="Your own text size"></div>' +
        '<h3>Style</h3><div class="row">' + seg('text.bold', o.bold, [[false, 'Normal'], [true, 'Bold']]) + '</div>' +
        '<h3>Colour: ' + esc(colourName(o.color, PEN)) + '</h3><div class="row">' + swatches(PEN, o.color, 'text.color') + '</div>' +
        '<h3>Maths symbols</h3><div class="syms">' + SYMS.map(function (s) { return '<button type="button" data-sym="' + s + '" aria-label="Type ' + s + '">' + s + '</button>'; }).join('') + '</div>' +
        '<p class="tray-note">Tap the page and type. Enter finishes; Shift+Enter starts a new line. Tap a text with this tool to change it.</p>';
    },
    shape: function () {
      var o = B.opt.shape;
      return '<h3>Shape</h3><div class="shapes">' + Object.keys(SHAPE_NAMES).map(function (k) { return '<button type="button" class="opt" data-set="shape.kind" data-v="' + k + '" aria-pressed="' + (o.kind === k) + '"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true">' + SHAPE_IC[k] + '</svg>' + SHAPE_NAMES[k] + '</button>'; }).join('') + '</div>' +
        (o.kind === 'polygon' || o.kind === 'star' ? '<h3>' + (o.kind === 'star' ? 'Points' : 'Sides') + '</h3><div class="row"><button type="button" class="opt" data-sides="-1" aria-label="Fewer">−</button><b style="min-width:30px;text-align:center;font-size:18px">' + o.sides + '</b><button type="button" class="opt" data-sides="1" aria-label="More">+</button></div>' : '') +
        '<h3>Outline colour: ' + esc(colourName(o.color, PEN)) + '</h3><div class="row">' + swatches(PEN, o.color, 'shape.color') + '</div>' +
        '<h3>Outline thickness</h3><div class="row">' + seg('shape.lw', o.lw, [[2, 'Thin'], [4, 'Medium'], [8, 'Thick']]) + '</div>' +
        '<h3>Fill</h3><div class="row">' + seg('shape.fill', o.fill, [['none', 'No fill'], ['light', 'Light fill'], ['solid', 'Solid']]) + '</div>' +
        '<p class="tray-note">Drag on the page. Hold Shift for a square, a circle or a line at 45°. Tap for a shape of a set size.</p>';
    },
    laser: function () {
      return '<h3>Laser pointer</h3><div class="row">' + seg('laser.mode', B.opt.laser.mode, [['dot', 'Dot'], ['trail', 'Dot with a short trail']]) + '</div><p class="tray-note">Nothing is drawn: it only points.</p>';
    },
    page: function () {
      var p = B.page(), blank = p.doc == null;
      return '<h3>Pages</h3><div class="menu"><button type="button" class="opt" data-do="addpage">' + icon('addpage') + 'Add a blank page after this one</button>' +
        '<button type="button" class="opt" data-do="delpage">' + icon('trash') + 'Delete this page</button>' +
        '<button type="button" class="opt" data-do="sorter">' + icon('sorter') + 'See all pages and reorder</button></div>' +
        '<h3>' + (blank ? 'Paper for this page' : 'Paper for new blank pages') + '</h3><div class="papers">' + paperOpts(blank ? p.bg : LS.get('paper', 'white'), 'paper') + '</div>' +
        (blank ? '' : '<p class="tray-note">Pages from a document keep their own background.</p>');
    },
    split: function () {
      return '<h3>Split view</h3><p class="tray-note" style="margin-top:0">This page on one side, a working page on the other. Each has its own ink.</p>' +
        '<h3>Paper for the working page</h3><div class="papers">' + paperOpts(B.workOf(B.page()).bg, 'workpaper') + '</div>' +
        '<div class="menu" style="margin-top:10px"><button type="button" class="opt" data-do="swap">' + icon('swap') + 'Swap sides</button><button type="button" class="opt" data-do="unsplit">' + icon('close') + 'Close split view</button></div>';
    },
    reveal: function () {
      var on = function (k) { var p = B.page(); return k === 'shade' ? !!(p && p.shade) : k === 'spot' ? !!B.spot : k === 'lens' ? !!B.lens : !!B.split.on; };
      return '<div class="menu">' + [['shade', 'shade', 'Screen shade: reveal the page line by line'], ['spot', 'spot', 'Spotlight: light one part of the page'], ['lens', 'lens', 'Magnifier'], ['split', 'split', 'Split view: a working page beside this one']].map(function (o) {
        return '<button type="button" class="opt" data-do="rv-' + o[0] + '" aria-pressed="' + on(o[0]) + '">' + icon(o[1]) + esc(o[2]) + '</button>'; }).join('') +
        (window.innerWidth <= 1180 ? '<button type="button" class="opt" data-do="rv-hand" aria-pressed="' + (B.tool === 'hand') + '">' + icon('hand') + 'Hand: move the page around</button>' : '') + '</div>';
    },
    more: function () {
      var dock = $('#app').className.replace('dock-', '');
      return '<div class="menu"><button type="button" class="opt" data-do="open">' + icon('open') + 'Open a file from this computer (PDF, PowerPoint, picture)</button>' +
        (window.DNEPBoardDrive ? '<button type="button" class="opt" data-do="drive">' + icon('drive') + 'Open from Google Drive (Slides, Docs, Word, PowerPoint)</button>' : '') +
        (window.DNEPBoardCrop ? '<button type="button" class="opt" data-do="crop">' + icon('crop') + 'Crop a question onto a clean page</button>' : '') +
        (B.moreItems || []).map(function (m) { return '<button type="button" class="opt" data-do="x-' + esc(m.id) + '">' + icon(m.icon) + esc(m.label) + '</button>'; }).join('') +
        '<button type="button" class="opt" data-do="clearink">' + icon('trash') + 'Clear my ink on this page</button>' +
        '<button type="button" class="opt" data-do="keys">' + icon('keys') + 'Keyboard shortcuts</button></div>' +
        '<h3>Toolbar</h3><div class="row">' + seg('dock', dock, [['bottom', 'At the bottom'], ['left', 'On the left'], ['right', 'On the right']]) + '</div>';
    },
    save: function () {
      return '<div class="menu"><button type="button" class="opt" data-do="png">' + icon('save') + 'This page as a picture (PNG)</button><button type="button" class="opt" data-do="pdf">' + icon('save') + 'All pages as a PDF</button></div><p class="tray-note">Saved to your Downloads, with your ink on the pages.</p>';
    }
  };
  function paperOpts(cur, key) {
    return Object.keys(G.PAPERS).map(function (k) { return '<button type="button" class="opt" data-set="' + key + '" data-v="' + k + '" aria-pressed="' + (k === cur) + '"><canvas data-paper="' + k + '" width="160" height="90" aria-hidden="true"></canvas>' + esc(G.PAPERS[k].label) + '</button>'; }).join('');
  }
  function renderTray() {
    var t = $('#tray'); t.innerHTML = TRAY[trayFor] ? TRAY[trayFor]() : '';
    t.setAttribute('aria-label', { pen: 'Pen settings', hl: 'Highlighter settings', eraser: 'Eraser settings', text: 'Text settings', shape: 'Shape settings', laser: 'Laser settings', page: 'Pages', split: 'Split view', reveal: 'Reveal', more: 'More', save: 'Save' }[trayFor] || 'Settings');
    $$('canvas[data-paper]', t).forEach(function (c) { var x = c.getContext('2d'); x.scale(160 / 400, 90 / 225); G.drawPaper(x, c.dataset.paper, 400, 225, 0.4); });
    B.keepEditor = trayFor === 'text';
  }
  function setOpt(key, v) {
    if (key === 'paper') { var p = B.page(); if (p.doc == null) B.edit(p, function () { p.bg = v; }, 'Paper'); LS.set('paper', v); afterPaper(); return; }
    if (key === 'workpaper') { var w = B.workOf(B.page()); B.split.bg = v; B.edit(w, function () { w.bg = v; }, 'Paper'); return; }
    if (key === 'dock') { setDock(v); return; }
    var k = key.split('.'), o = B.opt[k[0]];
    if (v === 'true') v = true; else if (v === 'false') v = false; else if (/^-?\d+(\.\d+)?$/.test(v)) v = Number(v);
    o[k[1]] = v;
    if (k[0] === 'text') B.textChanged();
    LS.set('opt', B.opt);
  }
  function afterPaper() {
    var p = B.page(), o = B.opt.pen;
    if (B.isDark(p) && o.color === '#000000') o.color = '#FFFFFF';
    else if (!B.isDark(p) && o.color === '#FFFFFF') o.color = '#000000';
    syncBar();
  }
  function wireTray() {
    var t = $('#tray');
    t.addEventListener('pointerdown', function (e) { if (e.target.closest('[data-sym], [data-set^="text."]') && e.target.tagName !== 'INPUT') e.preventDefault(); });   // the text being typed keeps the focus
    t.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.sym) { B.insertSymbol(b.dataset.sym); return; }
      if (b.dataset.set && b.dataset.v != null) { setOpt(b.dataset.set, b.dataset.v); rerenderTray(); syncBar(); return; }
      if (b.dataset.sides) { var o = B.opt.shape; o.sides = Math.max(3, Math.min(12, o.sides + Number(b.dataset.sides))); rerenderTray(); return; }
      if (b.dataset.fav != null) { var f = LS.get('favs', [{ color: '#000000', size: 4 }, { color: '#0072B2', size: 4 }, { color: '#D55E00', size: 8 }])[b.dataset.fav]; B.opt.pen.color = f.color; B.opt.pen.size = f.size; B.opt.pen.fading = false; B.setTool('pen'); rerenderTray(); syncBar(); return; }
      if (b.dataset.keepfav != null) { var fs = LS.get('favs', [{ color: '#000000', size: 4 }, { color: '#0072B2', size: 4 }, { color: '#D55E00', size: 8 }]); fs[b.dataset.keepfav] = { color: B.opt.pen.color, size: B.opt.pen.size }; LS.set('favs', fs); rerenderTray(); B.toast('Kept as favourite pen ' + (Number(b.dataset.keepfav) + 1) + '.'); return; }
      var d = b.dataset.do; if (!d) return;
      if (d !== 'swap') closeTray();
      if (d.indexOf('x-') === 0) {   // stage 3: an entry another file added with B.addMore
        var mi = (B.moreItems || []).filter(function (m) { return m.id === d.slice(2); })[0];
        if (mi) { closeTray(); mi.run(b); } return;
      }
      DO[d] && DO[d]();
    });
    t.addEventListener('input', function (e) {
      var i = e.target; if (!i.dataset.set) return;
      if (i.type === 'range') { setOpt(i.dataset.set, i.value); var b = i.parentNode.querySelector('b'); if (b) b.textContent = i.value; $$('.size', t).forEach(function (s) { s.setAttribute('aria-pressed', String(s.dataset.v === i.value)); }); }
      else if (i.type === 'color') { setOpt(i.dataset.set, i.value); syncBar(); }
      else if (i.type === 'number') { var n = Math.max(8, Math.min(300, Number(i.value) || 36)); setOpt(i.dataset.set, String(n)); }
    });
    t.addEventListener('change', function (e) { if (e.target.type === 'color') rerenderTray(); });
  }
  var DO = {
    'rv-hand': function () { closeTray(); B.setTool('hand'); syncBar(); },
    'rv-shade': function () { closeTray(); ACT.shade(); },
    'rv-spot': function () { closeTray(); ACT.spot(); },
    'rv-lens': function () { closeTray(); ACT.lens(); },
    'rv-split': function () { closeTray(); var b = $('#toolbar [data-b="reveal"]'); if (!B.split.on) setSplit(true); toggleTray('split', b); },
    drive: function () { closeTray(); window.DNEPBoardDrive && window.DNEPBoardDrive.open(); },
    crop: function () { closeTray(); window.DNEPBoardCrop && window.DNEPBoardCrop.start(); },
    clearink: function () { B.clearInk(); B.toast('Your ink on this page is cleared. Undo brings it back.'); },
    addpage: function () { B.addBlankAfter(LS.get('paper', null) || undefined); afterPaper(); },
    delpage: function () { B.deletePage(); B.toast('Page deleted. Undo brings it back.'); },
    sorter: function () { openSorter(); },
    swap: function () { B.split.swap = !B.split.swap; syncBar(); B.panes.forEach(function (pn) { pn.resize(); }); B.render(); },
    unsplit: function () { setSplit(false); },
    open: function () { $('#file').click(); },
    keys: function () { showKeys(); },
    png: function () { B.toast('Saving this page…'); B.savePNG().catch(function (e) { B.toast('The page could not be saved: ' + (e && e.message || e)); }); },
    pdf: function () {
      showLoading('Making the PDF…', 0);
      B.savePDF(function (i, n) { showLoading('Making the PDF: page ' + (i + 1) + ' of ' + n, i / n); })
        .then(function () { hideLoading(); B.toast('PDF saved to your Downloads.'); }, function (e) { hideLoading(); B.toast('The PDF could not be made: ' + (e && e.message || e)); });
    }
  };
  function setDock(v) {
    $('#app').className = 'dock-' + v; LS.set('dock', v);
    requestAnimationFrame(function () { B.panes.forEach(function (pn) { pn.resize(); }); B.render(); });
  }
  function setSplit(on) {
    B.split.on = on; $('#pane-work').hidden = !on;
    B.panes.forEach(function (pn) { pn.view.fit = 'page'; pn.resize(); });
    syncBar(); B.render(); B.autosave();
  }

  /* ---------- the page sorter ---------- */
  var thumbs = {};
  function openSorter() {
    var el = $('#sorter'); el.hidden = false;
    el.innerHTML = '<header><h2>All pages</h2><button type="button" class="opt" data-so="add">' + icon('addpage') + 'Add a blank page</button><button type="button" class="opt" data-so="del">' + icon('trash') + 'Delete this page</button><button type="button" class="opt" data-so="close">' + icon('close') + 'Close</button></header>' +
      '<p class="hint">Tap a page to go to it. Drag a page to move it.</p><div class="grid" role="list"></div>';
    fillSorter();
    el.querySelector('header').onclick = function (e) {
      var b = e.target.closest('[data-so]'); if (!b) return;
      if (b.dataset.so === 'close') closeSorter();
      if (b.dataset.so === 'add') { B.addBlankAfter(); fillSorter(); }
      if (b.dataset.so === 'del') { B.deletePage(); fillSorter(); B.toast('Page deleted. Undo brings it back.'); }
    };
    var c = el.querySelector('.th.cur'); if (c) c.scrollIntoView({ block: 'nearest' });
  }
  function closeSorter() { $('#sorter').hidden = true; if (io) io.disconnect(); }
  var io = null;
  function fillSorter() {
    var grid = $('#sorter .grid'); if (!grid) return;
    if (io) io.disconnect();
    grid.innerHTML = B.pages.map(function (p, i) {
      var steps = B.steps(p).length, src = p.doc != null && B.docs[p.doc] ? B.docs[p.doc].name : 'Blank page';
      return '<div class="th' + (i === B.cur ? ' cur' : '') + (p.pptHidden ? ' hid' : '') + '" role="listitem" tabindex="0" data-i="' + i + '" aria-label="Page ' + (i + 1) + ': ' + esc(src) + (p.pptHidden ? ', hidden in PowerPoint' : '') + '"><canvas width="160" height="90"></canvas><div class="n"><span>' + (i + 1) + '</span><span>' + esc(src.length > 22 ? src.slice(0, 21) + '…' : src) + (steps ? ' · ' + steps + ' steps' : '') + '</span></div>' + (p.pptHidden ? '<div class="hidmark">Hidden in PowerPoint: Next skips it</div>' : '') + '</div>';
    }).join('');
    io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); drawThumb(e.target); } });
    }, { root: grid, rootMargin: '200px' });
    $$('.th', grid).forEach(function (t) { io.observe(t); wireThumb(t); });
  }
  function drawThumb(th) {
    var p = B.pages[Number(th.dataset.i)], c = th.querySelector('canvas'); if (!p) return;
    var put = function (src) { c.width = src.width; c.height = src.height; c.getContext('2d').drawImage(src, 0, 0); };
    var key = p.id, t = thumbs[key];
    if (t && t.ver === p.ver) { put(t.canvas); return; }
    B.renderFull(p, 320 / Math.max(p.w, p.h), { built: true }).then(function (cv) { thumbs[key] = { ver: p.ver, canvas: cv }; put(cv); }, function () {});
  }
  function wireThumb(th) {
    var drag = null;
    th.addEventListener('pointerdown', function (e) {
      if (e.button) return;
      drag = { x: e.clientX, y: e.clientY, from: Number(th.dataset.i), on: false };
      try { th.setPointerCapture(e.pointerId); } catch (err) {}
    });
    th.addEventListener('pointermove', function (e) {
      if (!drag) return;
      var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!drag.on && Math.hypot(dx, dy) > 8) { drag.on = true; th.classList.add('drag'); }
      if (!drag.on) return;
      th.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
      $$('#sorter .th').forEach(function (o) { o.classList.remove('before', 'after'); });
      var tgt = target(e); if (tgt) tgt.el.classList.add(tgt.after ? 'after' : 'before');
      var grid = $('#sorter .grid'), gr = grid.getBoundingClientRect();
      if (e.clientY < gr.top + 40) grid.scrollTop -= 12; else if (e.clientY > gr.bottom - 40) grid.scrollTop += 12;
    });
    var end = function (e, ok) {
      if (!drag) return;
      var d = drag; drag = null;
      th.classList.remove('drag'); th.style.transform = '';
      $$('#sorter .th').forEach(function (o) { o.classList.remove('before', 'after'); });
      if (!ok) return;
      if (!d.on) { B.go(d.from); closeSorter(); return; }
      var tgt = target(e); if (!tgt) return;
      var to = Number(tgt.el.dataset.i) + (tgt.after ? 1 : 0); if (to > d.from) to--;
      if (to !== d.from) { B.movePage(d.from, to); fillSorter(); }
    };
    th.addEventListener('pointerup', function (e) { end(e, true); });
    th.addEventListener('pointercancel', function (e) { end(e, false); });
    th.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); B.go(Number(th.dataset.i)); closeSorter(); } });
    function target(e) {
      var best = null;
      $$('#sorter .th').forEach(function (o) {
        if (o === th) return;
        var r = o.getBoundingClientRect();
        if (e.clientY >= r.top - 8 && e.clientY <= r.bottom + 8 && e.clientX >= r.left - 8 && e.clientX <= r.right + 8) best = { el: o, after: e.clientX > r.left + r.width / 2 };
      });
      return best;
    }
  }

  /* ---------- notes ---------- */
  function syncNotes() {
    var p = B.page(), dp = B.dpage(p), n = dp && dp.notes ? String(dp.notes).trim() : '', el = $('#notes');
    var was = !el.hidden;
    el.hidden = !n;
    if (n) {
      var open = LS.get('notesOpen', false);
      $('#notes-b').textContent = n; $('#notes-b').hidden = !open;
      $('#notes-t').setAttribute('aria-expanded', String(open));
      $('.nt-s').textContent = open ? 'for you, not the class: tap to hide' : 'for you, not the class: tap to show';
    }
    if (was !== !el.hidden) B.panes.forEach(function (pn) { pn.resize(); });
  }

  /* ---------- the names wheel and the timer ---------- */
  var Q = new URLSearchParams(location.search);
  var CLS = Q.get('cls') || Q.get('lesson') || '', CLASSID = Q.get('classId') || '';
  function openWheel() {
    if (!window.DNEPNamesWheel || typeof window.DNEPNamesWheel.open !== 'function') { B.toast('The wheel of names is not loaded, so it cannot open here.'); return; }
    var spin = function (pupils, key, title) {
      try { window.DNEPNamesWheel.open({ title: title, pupils: pupils, classKey: key, onPick: function () {} }); }
      catch (e) { B.toast('The wheel of names could not open.'); console.warn(e); }
    };
    var typed = function (why) {
      var saved = ''; try { saved = sessionStorage.getItem('dnepBoard.names') || ''; } catch (e) {}
      dialog('<h2>Wheel of names</h2><p>' + esc(why) + ' Type the names, one on each line.</p><textarea id="dl-names" aria-label="Names, one on each line">' + esc(saved) + '</textarea>' +
        '<div class="acts"><button type="button" class="primary" data-dl="go">Spin with these names</button><button type="button" class="quiet" data-dl="x">Cancel</button></div>', function (k) {
        if (k !== 'go') return true;
        var lines = $('#dl-names').value.split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
        if (lines.length < 2) { B.toast('Type at least two names.'); return false; }
        try { sessionStorage.setItem('dnepBoard.names', lines.join('\n')); } catch (e) {}
        var pupils = lines.map(function (l, i) { var parts = l.split(/\s+/); return { id: 'typed-' + i, first: parts[0], last: parts.slice(1).join(' ') }; });
        spin(pupils, 'typed', 'Wheel of names');
        return true;
      });
      setTimeout(function () { var t = $('#dl-names'); if (t) t.focus(); }, 30);
    };
    if ((CLS || CLASSID) && window.DNEPBoardData && typeof window.DNEPBoardData.classPupils === 'function') {
      window.DNEPBoardData.classPupils({ cls: CLS || undefined, classId: CLASSID || undefined }).then(function (list) {
        if (list && list.length) spin(list, CLS || CLASSID, 'Wheel of names – ' + (CLS || 'this class'));
        else typed('The class list could not be found.');
      }, function () { typed('The class list could not be loaded.'); });
    } else typed(CLS || CLASSID ? 'The class list is not available here.' : 'No class is linked to this board.');
  }
  function openTimer() {
    if (!window.DNEPBoardWidgets || typeof window.DNEPBoardWidgets.timer !== 'function') { B.toast('The timer is not loaded, so it cannot open here.'); return; }
    // the timer sits on the board's stage (agent C's widget places and closes itself)
    try { window.DNEPBoardWidgets.timer($('#stage')); } catch (e) { B.toast('The timer could not open.'); console.warn(e); }
  }

  /* ---------- dialogs ---------- */
  function dialog(html, onAct) {
    var d = $('#dialog'); d.innerHTML = '<div class="box">' + html + '</div>'; d.hidden = false;
    var prev = document.activeElement;
    d.onclick = function (e) {
      var b = e.target.closest('[data-dl]');
      if (!b && e.target === d) { close(); return; }
      if (!b) return;
      if (onAct(b.dataset.dl) !== false) close();
    };
    function close() { d.hidden = true; d.innerHTML = ''; d.onclick = null; if (prev && prev.focus) prev.focus(); }
    var f = d.querySelector('[data-dl]'); if (f) setTimeout(function () { f.focus(); }, 20);
    return close;
  }
  B.dialogOpen = function () { return !$('#dialog').hidden; };
  function showKeys() {
    var rows = [['P', 'Pen'], ['H', 'Highlighter'], ['E', 'Eraser'], ['T', 'Text'], ['L', 'Laser pointer'], ['S', 'Select'], ['Ctrl+Z', 'Undo'], ['Ctrl+Y', 'Redo'],
      ['→ or Space', 'Next step or page'], ['←', 'Back'], ['F', 'Full screen'], ['+ / −', 'Zoom in / out'], ['0', 'Fit the page'], ['Delete', 'Delete what is selected'],
      ['Ctrl+D', 'Duplicate what is selected'], ['Arrow keys', 'Nudge what is selected'], ['Shift (drawing)', 'Straight line; shapes keep their proportions'], ['Esc', 'Close a panel'], ['?', 'This card']];
    dialog('<h2>Keyboard shortcuts</h2><table>' + rows.map(function (r) { return '<tr><td><kbd>' + esc(r[0]) + '</kbd></td><td>' + esc(r[1]) + '</td></tr>'; }).join('') + '</table><div class="acts"><button type="button" class="primary" data-dl="x">Close</button></div>', function () { return true; });
  }

  /* ---------- loading files ---------- */
  function showLoading(t, frac) { $('#loading').hidden = false; $('#loading-t').textContent = t; $('#loading b').style.width = Math.round(10 + 90 * (frac || 0)) + '%'; }
  function hideLoading() { $('#loading').hidden = true; }
  var warnings = [];
  function showNotice() {
    var el = $('#notice');
    if (!warnings.length) { el.hidden = true; return; }
    el.hidden = false;
    el.innerHTML = '<span>' + (warnings.length === 1 ? 'One thing' : warnings.length + ' things') + ' could not be shown exactly.</span> <button type="button" data-n="more">Show</button><button type="button" data-n="x">Hide</button>';
    el.onclick = function (e) {
      var b = e.target.closest('[data-n]'); if (!b) return;
      if (b.dataset.n === 'x') { el.hidden = true; return; }
      if (el.querySelector('ul')) { el.querySelector('ul').remove(); b.textContent = 'Show'; return; }
      var ul = document.createElement('ul'); warnings.forEach(function (w) { var li = document.createElement('li'); li.textContent = w; ul.appendChild(li); }); el.appendChild(ul); b.textContent = 'Less';
    };
  }
  function message(html) { var m = $('#msg'); m.innerHTML = '<button type="button" class="x">Close</button>' + html; m.hidden = false; m.querySelector('.x').onclick = function () { m.hidden = true; }; }
  function haveLoaders() { return window.DNEPBoardLoaders && typeof window.DNEPBoardLoaders.load === 'function'; }
  // items: [{ input: File|Blob|url, name, type?, url?, blob?, label? }] -> [docId] (null for a file that failed)
  function loadAll(items, label) {
    if (!haveLoaders()) { B.toast('The part of the board that opens files is not loaded.'); return Promise.resolve(items.map(function () { return null; })); }
    var out = [], i = 0, failed = [];
    var one = function () {
      if (i >= items.length) return Promise.resolve();
      var it = items[i];
      showLoading((label || 'Opening') + (items.length > 1 ? ' ' + (i + 1) + ' of ' + items.length : '') + ': ' + (it.name || 'file'), i / items.length);
      // a library file's link is made only now (it lasts five minutes)
      var input = it.file && !it.input && window.DNEPBoardData && window.DNEPBoardData.resolve ? window.DNEPBoardData.resolve(it.file) : Promise.resolve(it.input);
      return input.then(function (inp) {
        if (!inp) throw new Error('DNEP could not give the board a link to this file.');
        if (typeof inp === 'string' && !it.url) it.url = inp;
        return window.DNEPBoardLoaders.load(inp, { name: it.name, type: it.type });
      }).then(function (doc) {
        if (!doc || !doc.pages || !doc.pages.length) throw new Error('it has no pages');
        (doc.warnings || []).forEach(function (w) { warnings.push((doc.name || it.name) + ': ' + w); });
        out.push(B.addDoc(doc, { url: it.url, blob: it.blob, name: it.name, label: it.label }));
      }).catch(function (e) {
        console.warn('Board: could not open', it.name, e);
        failed.push((it.name || 'A file') + ': ' + (e && e.message ? e.message : 'it could not be opened.')); out.push(null);
      }).then(function () { i++; return one(); });
    };
    return one().then(function () {
      hideLoading(); showNotice();
      if (failed.length) message('<p><b>' + (failed.length === 1 ? 'This file could not be opened:' : 'These files could not be opened:') + '</b></p><p>' + failed.map(esc).join('<br>') + '</p>');
      return out;
    });
  }
  function boardIsEmpty() { return B.pages.length === 1 && B.pages[0].doc == null && !B.pages[0].items.length && !B.canUndo(); }
  // the teacher's own files: dropped on the board or chosen with Open a file
  function openLocal(files) {
    files = Array.prototype.filter.call(files, function (f) { return /\.(pdf|pptx|png|jpe?g|gif|webp|bmp|svg)$/i.test(f.name) || /^image\//.test(f.type) || f.type === 'application/pdf'; });
    if (!files.length) { B.toast('The board opens PDF files, PowerPoint files (.pptx) and pictures.'); return; }
    var items = files.map(function (f) { return { input: f, name: f.name, blob: f.size < 80e6 ? f : null }; });
    loadAll(items).then(insertDocs);
  }
  // put the pages of newly loaded documents after the current page (or in place of an empty board)
  function insertDocs(ids) {
      ids = (ids || []).filter(Boolean); if (!ids.length) return;
      var empty = boardIsEmpty(), newPages = [];
      ids.forEach(function (id) { newPages = newPages.concat(B.pagesFromDoc(id)); });
      B.structure(function () {
        var first = 0; while (first < newPages.length - 1 && newPages[first].pptHidden) first++;
        if (empty) { B.pages = newPages; B.cur = first; }
        else { B.pages.splice.apply(B.pages, [B.cur + 1, 0].concat(newPages)); B.cur = B.cur + 1 + first; }
      }, 'Open a file');
      if (!B.title) B.title = (B.docs[ids[0]].name || '').replace(/\.[a-z0-9]+$/i, '');
      B.saveNow();
  }
  // stage 2: for drive.js, crop.js, maths.js and instruments.js
  // stage 3: other files add entries to the More tray: B.addMore({ id, label, icon, run(buttonEl) })
  B.loadAll = loadAll; B.insertDocs = insertDocs; B.message = message; B.icon = icon; B.esc = esc; B.closeTrays = B.closeTrays || closeTray;

  /* ---------- keys ---------- */
  function onKey(e) {
    var t = e.target, typing = t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable);
    if (e.key === 'Escape') {
      if (!$('#dialog').hidden) { $('#dialog').hidden = true; return; }
      if (trayFor) { closeTray(); return; }
      if (!$('#sorter').hidden) { closeSorter(); return; }
      if (B.spot) { B.toggleSpot(); syncBar(); return; }
      if (B.lens) { B.toggleLens(); syncBar(); return; }
      if (B.media) { B.stopMedia(); return; }
      if (B.sel.length) { B.select([]); return; }
      return;
    }
    if (typing || !$('#dialog').hidden) return;
    var ctrl = e.ctrlKey || e.metaKey, k = e.key;
    if (ctrl && (k === 'z' || k === 'Z')) { e.preventDefault(); if (e.shiftKey) B.redo(); else B.undo(); return; }
    if (ctrl && (k === 'y' || k === 'Y')) { e.preventDefault(); B.redo(); return; }
    if (ctrl && (k === 'c' || k === 'C')) { if (B.sel.length) { e.preventDefault(); B.copySel(); } return; }
    if (ctrl && (k === 'v' || k === 'V')) { e.preventDefault(); B.paste(); return; }
    if (ctrl && (k === 'd' || k === 'D')) { e.preventDefault(); B.selAction('duplicate'); return; }
    if (ctrl && (k === 's' || k === 'S')) { e.preventDefault(); B.saveNow(); B.toast('The board is kept on this computer. Use Save for a PDF.'); return; }
    if (ctrl || e.altKey) return;
    if (B.sel.length && B.tool === 'select' && /^Arrow/.test(k)) {
      e.preventDefault(); var n = e.shiftKey ? 10 : 1;
      B.nudge(k === 'ArrowLeft' ? -n : k === 'ArrowRight' ? n : 0, k === 'ArrowUp' ? -n : k === 'ArrowDown' ? n : 0); return;
    }
    if ((k === 'Delete' || k === 'Backspace') && B.sel.length) { e.preventDefault(); B.selAction('delete'); return; }
    if (k === 'ArrowRight' || k === 'PageDown' || k === ' ' || k === 'ArrowDown' && !B.sel.length) { e.preventDefault(); B.next(); return; }
    if (k === 'ArrowLeft' || k === 'PageUp' || k === 'ArrowUp' && !B.sel.length) { e.preventDefault(); B.back(); return; }
    var map = { p: 'pen', h: 'hl', e: 'eraser', t: 'text', l: 'laser', s: 'select' };
    if (map[k.toLowerCase()] && !e.shiftKey) { B.setTool(map[k.toLowerCase()]); closeTray(); return; }
    if (k === 'f' || k === 'F') { toggleFull(); return; }
    if (k === '?') { showKeys(); return; }
    if (k === '+' || k === '=') { B.panes[0].zoomAt(1.2); return; }
    if (k === '-' || k === '_') { B.panes[0].zoomAt(1 / 1.2); return; }
    if (k === '0') { B.panes.forEach(function (pn) { pn.fit('page'); }); B.render(); syncBar(); }
  }
  function toggleFull() {
    if (document.fullscreenElement) document.exitFullscreen().catch(function () {});
    else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(function () { B.toast('This browser would not go full screen.'); });
  }

  /* ---------- the selection bar ---------- */
  function buildSelbar() {
    var bar = $('#selbar');
    bar.innerHTML = [['duplicate', 'copy', 'Duplicate'], ['delete', 'trash', 'Delete'], ['forward', 'fwd', 'Forward'], ['backward', 'bwd', 'Back']].map(function (a) {
      return '<button type="button" data-sa="' + a[0] + '" aria-label="' + (a[0] === 'forward' ? 'Bring forward' : a[0] === 'backward' ? 'Send back' : a[2]) + '">' + icon(a[1]) + a[2] + '</button>';
    }).join('');
    bar.onclick = function (e) { var b = e.target.closest('[data-sa]'); if (b) { B.selAction(b.dataset.sa); B.layoutOverlays(); } };
  }

  /* ---------- starting: what the address asks for ---------- */
  var srcs = Q.getAll('src').filter(function (u) { try { return new URL(u, location.href).origin === location.origin; } catch (e) { return false; } });
  var names = Q.getAll('name');
  var LESSON = Q.get('lesson'), KEY = Q.get('key');
  if (LESSON && KEY) B.address = 'lesson:' + LESSON + '|' + KEY;
  else if (srcs.length) B.address = 'files:' + srcs.join('|');
  else B.address = 'blank';
  B.title = (LESSON || CLS || '').trim();
  if (Q.getAll('src').length > srcs.length) setTimeout(function () { message('<p>A file in the address is on another website, so the board cannot open it.</p>'); }, 0);

  function signedIn() {
    return fetch('/api/me', { credentials: 'same-origin', headers: { accept: 'application/json' } }).then(function (r) { return r.ok; }, function () { return false; });
  }
  function signInMessage() {
    message('<p><b>Sign in to DNEP to open this lesson’s files.</b></p><p><a href="/app/" target="_blank" rel="noopener">Sign in to DNEP</a>, then reload this page. You can still draw on the board, or open a file from this computer (More, then Open a file).</p>');
  }
  function lessonList() {
    if (!window.DNEPBoardData || typeof window.DNEPBoardData.lessonFiles !== 'function') { message('<p>The part of the board that finds a lesson’s files is not loaded.</p>'); return Promise.resolve(null); }
    return window.DNEPBoardData.lessonFiles(LESSON, KEY).catch(function (e) { message('<p>This lesson’s files could not be found' + (e && e.message ? ': ' + esc(e.message) : '') + '.</p>'); return null; });
  }
  function freshStart() {
    B.pages = [B.newBlank(1280, 720, LS.get('paper', 'white'))]; B.cur = 0; B.touched = false;
    var job;
    if (LESSON && KEY) {
      job = signedIn().then(function (ok) {
        if (!ok) { signInMessage(); return null; }
        return lessonList().then(function (list) {
          if (!list) return null;
          if (!list.length) { message('<p>This lesson has no files the board can open (PDF, PowerPoint or pictures). The board is ready for you to draw on.</p>'); return null; }
          return loadAll(list.map(function (f) { return { input: f.url || null, file: f, name: f.name || f.label, type: f.type, url: f.url || null, label: f.label }; }), 'Opening the lesson');
        });
      });
    } else if (srcs.length) {
      job = loadAll(srcs.map(function (u, i) { return { input: u, name: names[i] || decodeURIComponent(u.split('/').pop().split('?')[0]) || 'File', url: u }; }));
    } else job = Promise.resolve(null);
    return job.then(function (ids) {
      ids = (ids || []).filter(Boolean);
      if (ids.length) {
        var pages = []; ids.forEach(function (id) { pages = pages.concat(B.pagesFromDoc(id)); });
        B.pages = pages; B.cur = Math.max(0, B.shownFrom(0, 1));
        if (!B.title) B.title = (B.docs[ids[0]].name || '').replace(/\.[a-z0-9]+$/i, '');
      }
    });
  }
  function restore(rec) {
    var docMap = {}, list = null;
    var needLesson = LESSON && KEY && rec.docs.some(function (d) { return !d.blob; });
    var pre = needLesson ? signedIn().then(function (ok) { if (!ok) { signInMessage(); return null; } return lessonList(); }) : Promise.resolve(null);
    return pre.then(function (l) {
      list = l;
      var items = rec.docs.map(function (d) {
        var fresh = list && list.filter(function (f) { return (f.name || f.label) === d.name || f.label === d.label; })[0];
        var url = fresh ? fresh.url : (d.url && !/\/files\//.test(d.url) ? d.url : '');   // a library file's old link has expired
        return { input: d.blob || url || null, file: fresh && !fresh.url ? fresh : null, name: d.name, type: d.kind, url: url, blob: d.blob, label: d.label, _old: d.id, _skip: !d.blob && !url && !(fresh && !fresh.url) };
      });
      var todo = items.filter(function (x) { return !x._skip; });
      return (todo.length ? loadAll(todo, 'Opening again') : Promise.resolve([])).then(function (ids) {
        todo.forEach(function (x, i) { docMap[x._old] = ids[i] || null; });
        var lost = B.restorePages(rec, docMap);
        if (rec.title) B.title = rec.title;
        if (lost) message('<p>' + lost + (lost === 1 ? ' page' : ' pages') + ' from a document could not be opened again, so ' + (lost === 1 ? 'it shows' : 'they show') + ' your ink on blank paper.</p>');
      });
    });
  }
  function ask(rec) {
    return new Promise(function (res) {
      var d = new Date(rec.saved), today = new Date().toDateString() === d.toDateString();
      var when = (today ? 'today' : d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })) + ' at ' + d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
      var pages = rec.pages.length;
      dialog('<h2>Carry on where you left off?</h2><p>This board was last used ' + esc(when) + ' (' + pages + (pages === 1 ? ' page' : ' pages') + '). Your ink, extra pages and page order are kept on this computer.</p>' +
        '<div class="acts"><button type="button" class="primary" data-dl="carry">Carry on where you left off</button><button type="button" class="quiet" data-dl="fresh">Start fresh</button></div>', function (k) { res(k === 'carry'); return true; });
    });
  }

  /* ---------- wiring ---------- */
  function init() {
    buildToolbar(); buildSelbar(); wireTray();
    var saved = LS.get('opt', null);
    if (saved) Object.keys(saved).forEach(function (k) { if (B.opt[k]) Object.keys(saved[k]).forEach(function (j) { if (j !== 'fading') B.opt[k][j] = saved[k][j]; }); });
    var dock = LS.get('dock', 'bottom'); if (['bottom', 'left', 'right'].indexOf(dock) >= 0) $('#app').className = 'dock-' + dock;
    var main = B.makePane($('#pane-main'), 'main'), work = B.makePane($('#pane-work'), 'work');
    B.attach(main); B.attach(work);
    B.initSpot(); B.initLens();
    // zoom and top strips
    $('[data-z="out"]').innerHTML = icon('zout'); $('[data-z="in"]').innerHTML = icon('zin');
    $('#zoombar').onclick = function (e) {
      var b = e.target.closest('[data-z]'); if (!b) return;
      var z = b.dataset.z;
      B.panes.forEach(function (pn) {
        if (pn.el.hidden) return;
        if (z === 'in') pn.zoomAt(1.25); else if (z === 'out') pn.zoomAt(0.8); else pn.fit(z === 'width' ? 'width' : 'page');
      });
      B.render(); syncBar();
    };
    [['sorter', 'sorter'], ['full', 'full'], ['save', 'save'], ['close', 'close']].forEach(function (a) { $('[data-top="' + a[0] + '"]').innerHTML = icon(a[1]); });
    $('#topbar').onclick = function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.id === 'pgnum' || b.dataset.top === 'sorter') { if ($('#sorter').hidden) openSorter(); else closeSorter(); return; }
      if (b.dataset.top === 'full') toggleFull();
      if (b.dataset.top === 'save') toggleTray('save', b);
      if (b.dataset.top === 'close') { B.saveNow().then(function () { window.close(); setTimeout(function () { location.href = window.DNEP_BOARD_HOME || '/app/'; }, 300); }); }
    };
    $('.spotbar').onclick = function (e) { var b = e.target.closest('[data-spot]'); if (!b) return; if (b.dataset.spot === 'close') B.toggleSpot(); else B.toggleSpot(b.dataset.spot); syncBar(); };
    $('#notes-t').onclick = function () { LS.set('notesOpen', !LS.get('notesOpen', false)); syncNotes(); B.panes.forEach(function (pn) { pn.resize(); }); B.render(); };
    // files
    $('#file').onchange = function () { openLocal(this.files); this.value = ''; };
    var dragN = 0;
    window.addEventListener('dragenter', function (e) { if (e.dataTransfer && Array.prototype.indexOf.call(e.dataTransfer.types || [], 'Files') >= 0) { dragN++; $('#drop').hidden = false; } });
    window.addEventListener('dragleave', function () { dragN = Math.max(0, dragN - 1); if (!dragN) $('#drop').hidden = true; });
    window.addEventListener('dragover', function (e) { e.preventDefault(); });
    window.addEventListener('drop', function (e) { e.preventDefault(); dragN = 0; $('#drop').hidden = true; if (e.dataTransfer && e.dataTransfer.files.length) openLocal(e.dataTransfer.files); });
    // keys, size, outside taps
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', function (e) {
      if (trayFor && !e.target.closest('#tray') && !e.target.closest('#toolbar') && !e.target.closest('#topbar') && !e.target.closest('textarea.ted')) closeTray();
    }, true);
    var resize = function () { B.panes.forEach(function (pn) { pn.resize(); }); B.render(); if (trayFor) placeTray(B.trayAnchor); syncBar(); };
    window.addEventListener('resize', resize);
    document.addEventListener('fullscreenchange', function () { setTimeout(resize, 50); });
    window.addEventListener('pagehide', function () { if (B.ready) B.saveNow(); });
    document.addEventListener('visibilitychange', function () { if (document.hidden && B.ready) B.saveNow(); });
    B.on('change', syncBar);
    B.on('page', function () { syncBar(); syncNotes(); afterPaper(); if (!$('#sorter').hidden) fillSorter(); });
    B.setTool('pen');
    main.resize();

    // what to show: a kept board, or the address's files
    B.pages = [B.newBlank()]; B.render();
    S.get(B.address).then(function (rec) {
      if (rec && rec.touched && rec.pages && rec.pages.length) return ask(rec).then(function (carry) { return carry ? restore(rec) : freshStart(); });
      return freshStart();
    }).catch(function (e) { console.warn('Board: start', e); if (!B.pages.length) B.pages = [B.newBlank()]; }).then(function () {
      B.resetHistory(); B.ready = true;
      B.panes.forEach(function (pn) { pn.resize(); pn.fit('page'); });
      B.pageChanged();
      document.body.dataset.ready = '1';
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
