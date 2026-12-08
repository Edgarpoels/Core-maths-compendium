/* DNEP Board (stages 3 and 4, 8 Dec 2026): the classroom tools, behind the toolbar's Classroom button.
 *   window.DNEPBoardClassroom.toggle(buttonEl)   opens or closes the Classroom panel (Esc closes it)
 * The panel puts tools on the board as floating boxes over the page (they are NOT page items: they are not saved, printed
 * or undone, and they stay put when the page changes). Each box can be dragged by its title bar, resized from its
 * bottom-right corner and closed with ×; Esc closes the box that has the focus. Several can be open at once.
 *   - Signs: large signs across the board (Silence, Think, pair, share, …) and up to eight the teacher types, kept in this
 *     browser (localStorage "dnep-board-signs").
 *   - Traffic light, with the words Stop, Wait and Go so colour is never the only cue.
 *   - Work symbols (silent work, pair work, group work, ask three before me, show me), drawn here as SVG.
 *   - Noise meter: the microphone is used only after Start, only in this browser, never recorded or sent; stops on close.
 *   - Random groups from the board's class (the same class the names wheel uses), leaving out the wheel's
 *     "Not here today" pupils; or typed names; or just numbers.
 *   - Dice (1 to 6 of d4, d6, d8, d10, d12, d20, with the total) and a spinner (2 to 12 parts, labels, or unequal parts).
 *   - A scientific calculator with its own small parser (no eval).
 *   - A QR code for a link (a small encoder written here: byte mode, error correction M, versions 1 to 10).
 * Look: the board timer's (widgets.js) dark boxes, 4px corners, no shadows, 44px targets, amber for what is chosen. */
(function () {
  'use strict';
  if (window.DNEPBoardClassroom) return;
  var W = window, D = document, B = W.DNEPBoard || {};
  var calm = function () { return !!(W.matchMedia && W.matchMedia('(prefers-reduced-motion: reduce)').matches); };
  var LS = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* not kept */ } }
  };
  var SS = {
    get: function (k) { try { return sessionStorage.getItem(k) || ''; } catch (e) { return ''; } },
    set: function (k, v) { try { sessionStorage.setItem(k, v); } catch (e) { /* not kept */ } }
  };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var toast = function (t) { if (B.toast) B.toast(t); };
  // a fair random whole number 0..n-1 (crypto where there is one)
  function rnd(n) {
    if (W.crypto && W.crypto.getRandomValues) {
      var a = new Uint32Array(1), lim = Math.floor(4294967296 / n) * n;
      do { W.crypto.getRandomValues(a); } while (a[0] >= lim);
      return a[0] % n;
    }
    return Math.floor(Math.random() * n);
  }
  function shuffle(list) { var a = list.slice(); for (var i = a.length - 1; i > 0; i--) { var j = rnd(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  // the board's class, read from the address exactly as board.js does for the wheel
  var Q = new URLSearchParams(location.search);
  var CLS = Q.get('cls') || Q.get('lesson') || '', CLASSID = Q.get('classId') || '';
  var COLOURWORD = { red: '#D55E00', orange: '#E69F00', yellow: '#F0E442', green: '#009E73', blue: '#0072B2', 'light blue': '#56B4E9', purple: '#CC79A7', pink: '#CC79A7', grey: '#BBBBBB', gray: '#BBBBBB', black: '#222222', white: '#FFFFFF' };
  var OKABE = ['#E69F00', '#56B4E9', '#009E73', '#F0E442', '#0072B2', '#D55E00', '#CC79A7', '#BBBBBB'];

  /* ------------------------------------------------------------------ the look */
  var CSS =
    /* the panel (like the Maths panel) */
    '#cpanel { position: fixed; z-index: 31; background: var(--chrome, #12201a); border: 1px solid var(--chrome-edge, #34503f); border-radius: 4px; width: min(430px, calc(100vw - 16px)); max-height: calc(100vh - 90px); display: flex; flex-direction: column; color: var(--chrome-ink, #EEF3E8); font-family: var(--font, system-ui, sans-serif); }' +
    '#cpanel[hidden] { display: none; }' +
    '.cp-head { display: flex; align-items: center; border-bottom: 1px solid var(--chrome-edge); flex: none; min-height: 48px; }' +
    '.cp-head h2 { flex: 1; margin: 0; padding: 0 14px; font-size: 15px; font-weight: 600; }' +
    '.cp-x { flex: none; min-width: 48px; min-height: 48px; border: 0; border-left: 1px solid var(--chrome-edge); background: transparent; color: var(--chrome-ink); font-size: 24px; line-height: 1; }' +
    '.cp-x:hover { background: var(--chrome-2); }' +
    '.cp-body { overflow: auto; padding: 12px 14px 14px; overscroll-behavior: contain; }' +
    '#cpanel h3 { font-size: 12.5px; font-weight: 600; color: var(--chrome-dim); margin: 14px 0 6px; letter-spacing: .02em; }' +
    '#cpanel h3:first-child { margin-top: 0; }' +
    '.cp-signs { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }' +
    '.cp-signs .opt { justify-content: flex-start; text-align: left; line-height: 1.2; border-left: 5px solid var(--sc, var(--chrome-edge)); }' +
    '.cp-own { display: flex; gap: 0; }' +
    '.cp-own .opt { flex: 1; border-right: 0; border-radius: 4px 0 0 4px; }' +
    '.cp-own .cp-forget { flex: none; width: 44px; border-radius: 0 4px 4px 0; border: 1px solid var(--chrome-edge); background: var(--chrome-2); color: var(--chrome-dim); font-size: 20px; }' +
    '.cp-own .cp-forget:hover { color: var(--chrome-ink); }' +
    '.cp-type { display: flex; gap: 6px; margin-top: 6px; }' +
    '.cp-in { flex: 1; min-width: 0; min-height: 44px; border: 1px solid var(--chrome-edge); background: #fff; color: #1D2B22; border-radius: 4px; padding: 0 10px; font: inherit; font-size: 16px; }' +
    '.cp-in:focus { outline: 3px solid var(--amber); outline-offset: 0; }' +
    '.cp-tools { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; }' +
    '.cp-tools .opt { flex-direction: column; justify-content: center; gap: 4px; padding: 8px 2px 6px; font-size: 12.5px; text-align: center; line-height: 1.15; }' +
    '.cp-tools svg { width: 30px; height: 30px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }' +
    '.cp-tools .opt.on { border-color: var(--chrome-dim); box-shadow: inset 0 -3px 0 var(--amber); }' +
    '@media (max-width: 420px) { .cp-tools { grid-template-columns: repeat(3, 1fr); } .cp-signs { grid-template-columns: 1fr; } }' +
    /* the floating boxes */
    '#cw-layer { position: absolute; inset: 0; z-index: 6; pointer-events: none; overflow: hidden; }' +
    '.cw { position: absolute; pointer-events: auto; display: flex; flex-direction: column; background: #17201B; border: 1px solid #2F3D35; border-radius: 4px; color: #E8EFE9; font: 16px/1.35 var(--font, system-ui, sans-serif); min-width: 200px; min-height: 140px; }' +
    '.cw *, .cw *::before, .cw *::after { box-sizing: border-box; }' +
    '.cw:focus-within { border-color: #5E7668; }' +
    '.cw-bar { flex: none; display: flex; align-items: stretch; min-height: 44px; border-bottom: 1px solid #2F3D35; cursor: grab; touch-action: none; user-select: none; -webkit-user-select: none; }' +
    '.cw.cw-drag .cw-bar { cursor: grabbing; }' +
    '.cw-t { flex: 1; min-width: 0; display: flex; align-items: center; padding: 0 12px; font-size: 13.5px; font-weight: 600; color: #A3B2A8; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }' +
    '.cw-bar button { flex: none; min-width: 44px; min-height: 44px; border: 0; border-left: 1px solid #2F3D35; background: transparent; color: #E8EFE9; font: inherit; font-size: 14px; font-weight: 600; padding: 0 12px; cursor: pointer; }' +
    '.cw-bar button:hover { background: #22302A; }' +
    '.cw-bar .cw-x { font-size: 24px; font-weight: 400; line-height: 1; padding: 0; }' +
    '.cw-body { flex: 1; min-height: 0; position: relative; overflow: hidden; display: flex; flex-direction: column; }' +
    '.cw-grip { position: absolute; right: 0; bottom: 0; width: 30px; height: 30px; cursor: nwse-resize; touch-action: none; background: linear-gradient(135deg, transparent 52%, #5E7668 52%, #5E7668 58%, transparent 58%, transparent 70%, #5E7668 70%, #5E7668 76%, transparent 76%); }' +
    '.cw button:focus-visible, .cw input:focus-visible, .cw textarea:focus-visible { outline: 3px solid #E0B23E; outline-offset: 2px; }' +
    '.cw-btn { font: inherit; font-weight: 600; min-height: 44px; min-width: 44px; padding: 0 14px; border-radius: 4px; border: 1px solid rgba(232,239,233,.45); background: transparent; color: #E8EFE9; cursor: pointer; touch-action: manipulation; }' +
    '.cw-btn:hover { border-color: #E8EFE9; }' +
    '.cw-btn[aria-pressed="true"] { background: rgba(224,178,62,.18); border-color: #E0B23E; }' +
    '.cw-btn:disabled { opacity: .45; cursor: default; }' +
    '.cw-go { background: #E0B23E; border-color: #E0B23E; color: #2B2000; }' +
    '.cw-go:hover { border-color: #fff; }' +
    '.cw-row { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }' +
    '.cw-lab { font-size: 14px; color: #A3B2A8; }' +
    '.cw-num { display: inline-flex; align-items: center; gap: 0; }' +
    '.cw-num .cw-btn { padding: 0; width: 44px; }' +
    '.cw-num b { min-width: 44px; text-align: center; font-size: 20px; font-variant-numeric: tabular-nums; }' +
    '.cw-note { font-size: 13.5px; color: #A3B2A8; margin: 0; line-height: 1.4; }' +
    '.cw-ta { width: 100%; min-height: 110px; border: 1px solid #2F3D35; border-radius: 4px; background: #fff; color: #1D2B22; padding: 8px 10px; font: inherit; font-size: 16px; resize: vertical; }' +
    '.cw-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }' +
    /* signs and work symbols: printed cards */
    '.cw-card { flex: 1; min-height: 0; background: #FBF5E1; color: #1D2B22; display: flex; align-items: center; justify-content: center; gap: 4%; padding: 2% 4%; border-left: 14px solid var(--sc, #E0B23E); overflow: hidden; }' +
    '.cw-sign-t { font-weight: 700; line-height: 1.05; text-align: center; overflow-wrap: normal; word-break: keep-all; letter-spacing: -.01em; }' +
    '.cw-sign-ic { flex: none; height: 70%; max-height: 100%; aspect-ratio: 1; }' +
    '.cw-sign-ic svg { width: 100%; height: 100%; fill: none; stroke: currentColor; stroke-width: 5; stroke-linecap: round; stroke-linejoin: round; display: block; }' +
    /* traffic light */
    '.tl-wrap { flex: 1; min-height: 0; display: flex; align-items: center; justify-content: center; padding: 10px; }' +
    '.tl-box { background: #0D1410; border: 2px solid #3A4A41; border-radius: 4px; padding: 10px; display: flex; flex-direction: column; align-items: center; gap: 10px; }' +
    '.tl-lamp { width: var(--d, 120px); height: var(--d, 120px); border-radius: 50%; border: 3px solid #3A4A41; background: #26302B; color: #8E9C93; font: 700 calc(var(--d, 120px) * .24)/1 var(--font, system-ui, sans-serif); cursor: pointer; padding: 0; touch-action: manipulation; }' +
    '.tl-lamp[aria-pressed="true"] { border-color: #fff; color: #000; }' +
    '.tl-lamp.r[aria-pressed="true"] { background: #D55E00; color: #fff; }' +
    '.tl-lamp.a[aria-pressed="true"] { background: #E69F00; }' +
    '.tl-lamp.g[aria-pressed="true"] { background: #009E73; color: #fff; }' +
    /* work symbols */
    '.ws-pick { flex: none; display: grid; grid-template-columns: repeat(5, 1fr); gap: 4px; padding: 6px; border-top: 1px solid #2F3D35; }' +
    '.ws-pick .cw-btn { padding: 4px 2px; font-size: 12px; line-height: 1.15; display: flex; flex-direction: column; align-items: center; gap: 2px; }' +
    '.ws-pick svg { width: 30px; height: 30px; fill: none; stroke: currentColor; stroke-width: 5; stroke-linecap: round; stroke-linejoin: round; }' +
    '.cw-symbols .cw-card { flex-direction: column; gap: 2%; border-left-width: 0; border-top: 10px solid var(--sc, #0072B2); }' +
    '.cw-symbols .cw-sign-ic { height: auto; width: auto; flex: 1; min-height: 0; aspect-ratio: auto; }' +
    /* noise meter */
    '.nm { flex: 1; min-height: 0; display: flex; flex-direction: column; gap: 10px; padding: 12px 14px 16px; overflow: auto; }' +
    '.nm-word { font-weight: 700; font-size: clamp(28px, 7vh, 72px); line-height: 1; text-align: center; min-height: 1em; }' +
    '.nm-bar { position: relative; height: clamp(40px, 12vh, 110px); background: #0D1410; border: 2px solid #3A4A41; border-radius: 4px; overflow: hidden; flex: none; }' +
    '.nm-fill { position: absolute; left: 0; top: 0; bottom: 0; width: 0; background: #009E73; }' +
    '.nm-loud .nm-fill { background: #D55E00; }' +
    '.nm-limit { position: absolute; top: -2px; bottom: -2px; width: 6px; margin-left: -3px; background: #fff; }' +
    '.nm-limit::after { content: "Limit"; position: absolute; top: 2px; left: 9px; font-size: 13px; color: #fff; font-weight: 600; }' +
    '.nm input[type=range] { flex: 1; accent-color: #E0B23E; min-height: 44px; }' +
    '.cw-noise.nm-alert { border-color: #D55E00; box-shadow: inset 0 0 0 4px #D55E00; }' +
    '.cw-noise.nm-alert:not(.nm-calm) { animation: nm-pulse 1.6s ease-in-out infinite; }' +
    '@keyframes nm-pulse { 50% { box-shadow: inset 0 0 0 10px rgba(213,94,0,.55); } }' +
    /* groups */
    '.gr { flex: 1; min-height: 0; display: flex; flex-direction: column; }' +
    '.gr-set { flex: none; padding: 10px 14px; display: flex; flex-direction: column; gap: 8px; border-bottom: 1px solid #2F3D35; max-height: 70%; overflow: auto; }' +
    '.gr-out { flex: 1; min-height: 0; overflow: auto; padding: 10px; display: grid; grid-template-columns: repeat(auto-fill, minmax(var(--gw, 170px), 1fr)); gap: 8px; align-content: start; font-size: var(--gf, 20px); }' +
    '.gr-g { background: #FBF5E1; color: #1D2B22; border-radius: 4px; border-top: 6px solid var(--sc, #E0B23E); padding: .35em .6em .5em; }' +
    '.gr-g h4 { margin: 0 0 .2em; font-size: .72em; font-weight: 700; letter-spacing: .02em; color: #4B5A50; }' +
    '.gr-g ol { margin: 0; padding: 0; list-style: none; line-height: 1.25; font-weight: 600; }' +
    /* dice */
    '.dc { flex: 1; min-height: 0; display: flex; flex-direction: column; }' +
    '.dc-set { flex: none; padding: 8px 12px; display: flex; flex-wrap: wrap; gap: 6px 14px; align-items: center; border-bottom: 1px solid #2F3D35; }' +
    '.dc-area { flex: 1; min-height: 0; display: flex; flex-wrap: wrap; align-content: center; justify-content: center; gap: calc(var(--ds, 90px) * .18); padding: 10px; cursor: pointer; }' +
    '.dc-die { width: var(--ds, 90px); height: var(--ds, 90px); flex: none; }' +
    '.dc-die svg { width: 100%; height: 100%; display: block; overflow: visible; }' +
    '.dc-foot { flex: none; display: flex; align-items: center; gap: 12px; padding: 8px 12px 12px; }' +
    '.dc-total { flex: 1; font-size: clamp(20px, 5vh, 44px); font-weight: 700; font-variant-numeric: tabular-nums; }' +
    /* spinner */
    '.sp { flex: 1; min-height: 0; display: flex; flex-direction: column; }' +
    '.sp-set { flex: none; padding: 10px 14px; display: flex; flex-direction: column; gap: 8px; border-bottom: 1px solid #2F3D35; max-height: 65%; overflow: auto; }' +
    '.sp-cv { flex: 1; min-height: 0; position: relative; }' +
    '.sp-cv canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: pointer; touch-action: manipulation; }' +
    '.sp-foot { flex: none; display: flex; align-items: center; gap: 12px; padding: 8px 12px 12px; }' +
    '.sp-res { flex: 1; min-width: 0; font-size: clamp(18px, 4.5vh, 40px); font-weight: 700; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }' +
    /* calculator */
    '.ca { flex: 1; min-height: 0; display: flex; flex-direction: column; padding: 10px; gap: 8px; }' +
    '.ca-disp { flex: none; background: #F4F1E4; color: #1D2B22; border-radius: 4px; padding: 6px 12px 8px; text-align: right; font-family: "IBM Plex Mono", ui-monospace, Menlo, Consolas, monospace; }' +
    '.ca-ex { font-size: var(--cx, 20px); min-height: 1.3em; white-space: nowrap; overflow-x: auto; overflow-y: hidden; scrollbar-width: none; }' +
    '.ca-ex .ca-caret { display: inline-block; width: 2px; height: 1em; background: #1D2B22; vertical-align: -0.15em; margin-left: 1px; }' +
    '.ca-ans { font-size: var(--cr, 34px); font-weight: 700; min-height: 1.2em; white-space: nowrap; overflow-x: auto; overflow-y: hidden; scrollbar-width: none; font-variant-numeric: tabular-nums; }' +
    '.ca-err .ca-ans { color: #A13A00; font-family: var(--font, system-ui, sans-serif); font-size: calc(var(--cr, 34px) * .55); font-weight: 600; white-space: normal; }' +
    '.ca-mode { font: 600 12px var(--font, system-ui, sans-serif); color: #4B5A50; text-align: left; min-height: 1em; }' +
    '.ca-keys { flex: 1; min-height: 0; display: grid; grid-template-columns: repeat(5, 1fr); grid-auto-rows: 1fr; gap: 5px; }' +
    '.ca-keys button { min-height: 40px; min-width: 0; padding: 0 2px; border-radius: 4px; border: 1px solid #3A4A41; background: #22302A; color: #E8EFE9; font: 600 var(--ck, 18px)/1 var(--font, system-ui, sans-serif); cursor: pointer; touch-action: manipulation; }' +
    '.ca-keys button:hover { border-color: #A3B2A8; }' +
    '.ca-keys button:active { background: #2E3F36; }' +
    '.ca-keys .n { background: #34473D; font-size: calc(var(--ck, 18px) * 1.15); }' +
    '.ca-keys .op { background: #1A2620; color: #F3D27A; font-size: calc(var(--ck, 18px) * 1.2); }' +
    '.ca-keys .eq { background: #E0B23E; border-color: #E0B23E; color: #2B2000; grid-row: span 2; font-size: calc(var(--ck, 18px) * 1.4); }' +
    '.ca-keys .z { grid-column: span 2; }' +
    '.ca-keys [aria-pressed="true"] { border-color: #E0B23E; box-shadow: inset 0 0 0 2px #E0B23E; }' +
    /* QR code */
    '.qr { flex: 1; min-height: 0; display: flex; flex-direction: column; }' +
    '.qr-set { flex: none; display: flex; gap: 6px; padding: 10px 12px; border-bottom: 1px solid #2F3D35; }' +
    '.qr-set input { flex: 1; min-width: 0; min-height: 44px; border: 1px solid #2F3D35; border-radius: 4px; background: #fff; color: #1D2B22; padding: 0 10px; font: inherit; font-size: 16px; }' +
    '.qr-show { flex: 1; min-height: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; padding: 12px; }' +
    '.qr-show svg { flex: 1; min-height: 0; width: 100%; height: 100%; max-width: 100%; display: block; }' +
    '.qr-link { flex: none; font-size: 15px; color: #E8EFE9; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-family: "IBM Plex Mono", ui-monospace, Menlo, Consolas, monospace; }' +
    '.qr-msg { color: #FFC2A1; text-align: center; max-width: 30em; }' +
    '@media print { #cw-layer, #cpanel { display: none !important; } }' +
    '@media (prefers-reduced-motion: reduce) { .cw, .cw * { animation: none !important; transition: none !important; } }';
  function ensureCss() {
    if (D.getElementById('dnep-classroom-css')) return;
    var s = D.createElement('style'); s.id = 'dnep-classroom-css'; s.textContent = CSS; (D.head || D.documentElement).appendChild(s);
  }

  /* ------------------------------------------------------------------ pictures, drawn here (viewBox 0 0 120 120) */
  function person(x, y, s) {
    s = s || 1;
    return '<circle cx="' + x + '" cy="' + y + '" r="' + (9 * s) + '"/>' +
      '<path d="M' + (x - 17 * s) + ' ' + (y + 38 * s) + 'v' + (-8 * s) + 'a' + (17 * s) + ' ' + (17 * s) + ' 0 0 1 ' + (34 * s) + ' 0v' + (8 * s) + '"/>';
  }
  var PIC = {
    silent: person(46, 52, 1.3) + '<path d="M70 18h36a6 6 0 0 1 6 6v16a6 6 0 0 1-6 6H84l-10 9v-9h-4a6 6 0 0 1-6-6V24a6 6 0 0 1 6-6z"/><path d="M68 56L112 14"/><path d="M14 110h92"/>',
    pair: person(38, 44, 1.2) + person(82, 44, 1.2) + '<path d="M14 104h92"/><path d="M50 22c6-6 14-6 20 0"/>',
    group: person(28, 48, .95) + person(60, 38, .95) + person(92, 48, .95) + '<rect x="16" y="88" width="88" height="14" rx="2"/><path d="M26 102v12M94 102v12"/>',
    ask3: person(22, 70, .75) + person(60, 70, .75) + person(98, 70, .75) +
      '<rect x="10" y="20" width="24" height="24" rx="3"/><rect x="48" y="20" width="24" height="24" rx="3"/><rect x="86" y="20" width="24" height="24" rx="3"/>' +
      '<path d="M19 27l3-2v13" stroke-width="4"/><path d="M55 28c1-3 9-4 9 1s-9 7-9 10h10" stroke-width="4"/><path d="M93 26c3-2 10-1 9 3s-5 3-5 3c3 0 7 1 6 5s-8 4-10 1" stroke-width="4"/>',
    showme: '<circle cx="60" cy="78" r="11"/><path d="M38 116v-8a22 22 0 0 1 44 0v8"/><path d="M42 98L32 58M78 98l10-40"/><rect x="18" y="8" width="84" height="50" rx="3"/><path d="M42 34l10 10 24-22"/>',
    // classroom signs
    silence: '<circle cx="60" cy="60" r="44"/><path d="M38 52c6-6 14-6 20 0M62 52c6-6 14-6 20 0"/><path d="M48 82h24"/><path d="M28 28l64 64"/>',
    tps: person(30, 56, 1.05) + person(90, 56, 1.05) + '<path d="M42 12h36a5 5 0 0 1 5 5v16a5 5 0 0 1-5 5H66l-6 7-6-7H42a5 5 0 0 1-5-5V17a5 5 0 0 1 5-5z"/><path d="M50 25h0M60 25h0M70 25h0" stroke-width="7"/><path d="M12 112h96"/>',
    hands: '<path d="M44 110V58a8 8 0 0 1 16 0V20a8 8 0 0 1 16 0v38M76 30a8 8 0 0 1 16 0v40c0 22-12 40-34 40H52"/><path d="M44 74l-10-12a8 8 0 0 0-12 10l20 26"/>',
    pens: '<path d="M20 100L82 38l14 14-62 62H20z"/><path d="M74 46l14 14"/><path d="M14 20l92 0" stroke-dasharray="10 10"/>',
    eyes: '<path d="M8 60c26-36 78-36 104 0-26 36-78 36-104 0z"/><circle cx="60" cy="60" r="16"/><circle cx="60" cy="60" r="5" fill="currentColor"/>',
    well: '<path d="M60 10l14 30 32 4-24 22 6 32-28-16-28 16 6-32-24-22 32-4z"/>',
    five: '<circle cx="60" cy="64" r="44"/><path d="M60 64V36M60 64l18 10"/><path d="M48 12h24"/>',
    tidy: '<path d="M24 50h72l-8 60H32z"/><path d="M14 50h92M46 50V30a14 14 0 0 1 28 0v20"/>',
    own: '<path d="M18 30h84v50H52l-20 18V80H18z"/>'
  };
  var pic = function (k, cls) { return '<svg class="' + (cls || '') + '" viewBox="0 0 120 120" aria-hidden="true" focusable="false">' + (PIC[k] || '') + '</svg>'; };
  var SIGNS = [
    { k: 'silence', t: 'Silence', c: '#D55E00' }, { k: 'tps', t: 'Think, pair, share', c: '#0072B2' }, { k: 'hands', t: 'Hands up', c: '#E69F00' },
    { k: 'pens', t: 'Pens down', c: '#CC79A7' }, { k: 'eyes', t: 'Eyes on me', c: '#0072B2' }, { k: 'well', t: 'Well done', c: '#009E73' },
    { k: 'five', t: 'Five minutes left', c: '#E69F00' }, { k: 'tidy', t: 'Tidy up', c: '#009E73' }
  ];
  var SYMBOLS = [
    { k: 'silent', t: 'Silent work', s: 'Silent', c: '#D55E00' }, { k: 'pair', t: 'Pair work', s: 'Pairs', c: '#0072B2' },
    { k: 'group', t: 'Group work', s: 'Groups', c: '#009E73' }, { k: 'ask3', t: 'Ask three before me', s: 'Ask 3', c: '#E69F00' },
    { k: 'showme', t: 'Show me', s: 'Show me', c: '#CC79A7' }
  ];
  // the panel's tool icons (24-unit, stroked like the toolbar)
  var TOOLIC = {
    traffic: '<rect x="7" y="2" width="10" height="20" rx="2"/><circle cx="12" cy="7" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="17" r="2"/>',
    symbols: '<circle cx="8" cy="7" r="2.5"/><path d="M3.5 17v-2a4.5 4.5 0 0 1 9 0v2"/><circle cx="16.5" cy="7" r="2.5"/><path d="M12 17v-2a4.5 4.5 0 0 1 9 0v2"/><path d="M2 21h20"/>',
    noise: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4M8 22h8"/>',
    groups: '<circle cx="6" cy="6" r="2"/><circle cx="12" cy="6" r="2"/><circle cx="6" cy="16" r="2"/><circle cx="12" cy="16" r="2"/><circle cx="18" cy="16" r="2"/><path d="M2 11h20"/>',
    dice: '<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8" cy="8" r="1.2" fill="currentColor"/><circle cx="16" cy="16" r="1.2" fill="currentColor"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/>',
    spinner: '<circle cx="12" cy="13" r="9"/><path d="M12 13V4M12 13l7.8 4.5M12 13l-7.8 4.5"/><path d="M10 1h4l-2 3z" fill="currentColor"/>',
    calc: '<rect x="4" y="2" width="16" height="20" rx="2"/><rect x="7" y="5" width="10" height="4"/><path d="M8 13h0M12 13h0M16 13h0M8 17h0M12 17h0M16 17h0" stroke-width="2.6"/>',
    qr: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM18 18h3v3h-3zM14 20v1M20 14v1"/>'
  };
  var TOOLS = [['traffic', 'Traffic light'], ['symbols', 'Work symbols'], ['noise', 'Noise meter'], ['groups', 'Random groups'],
    ['dice', 'Dice'], ['spinner', 'Spinner'], ['calc', 'Calculator'], ['qr', 'QR code']];

  /* ------------------------------------------------------------------ a floating box */
  var boxes = {};   // kind → box (one of each; opening again brings it to the front)
  function layer() {
    var l = D.getElementById('cw-layer');
    if (!l) { l = D.createElement('div'); l.id = 'cw-layer'; (D.getElementById('stage') || D.body).appendChild(l); }
    return l;
  }
  function frame(o) {
    ensureCss();
    var host = layer(), hb = host.getBoundingClientRect();
    var f = D.createElement('section');
    f.className = 'cw cw-' + o.kind + (calm() ? ' nm-calm' : '');
    f.setAttribute('aria-label', o.title); f.tabIndex = -1;
    f.innerHTML = '<header class="cw-bar"><span class="cw-t">' + esc(o.title) + '</span>' + (o.acts || '') +
      '<button type="button" class="cw-x" data-cw="x" aria-label="Close the ' + esc(o.title.toLowerCase()) + '">×</button></header>' +
      '<div class="cw-body"></div>' + (o.noResize ? '' : '<div class="cw-grip" aria-hidden="true"></div>');
    host.appendChild(f);
    var bw = hb.width || W.innerWidth, bh = hb.height || W.innerHeight;
    var w = Math.min(o.w, bw - 16), h = Math.min(o.h, bh - 16);
    var n = Object.keys(boxes).length;
    var x = o.x != null ? o.x : (bw - w) / 2 + (n % 5) * 28 - 56, y = o.y != null ? o.y : (bh - h) / 2 + (n % 5) * 28 - 56;
    var box = { el: f, body: f.querySelector('.cw-body'), kind: o.kind, closed: false };
    function place(nx, ny, nw, nh) {
      var b = host.getBoundingClientRect();
      nw = Math.max(o.minW || 200, Math.min(b.width, nw)); nh = Math.max(o.minH || 140, Math.min(b.height, nh));
      nx = Math.max(Math.min(0, b.width - nw), Math.min(b.width - Math.min(nw, 120), nx));
      ny = Math.max(0, Math.min(b.height - 44, ny));
      box.x = nx; box.y = ny; box.w = nw; box.h = nh;
      f.style.left = Math.round(nx) + 'px'; f.style.top = Math.round(ny) + 'px'; f.style.width = Math.round(nw) + 'px'; f.style.height = Math.round(nh) + 'px';
    }
    place(x, y, w, h);
    box.place = place;
    // bring to the front, drag by the bar, resize from the grip
    f.addEventListener('pointerdown', function () { if (f !== host.lastElementChild) host.appendChild(f); }, true);
    var drag = null;
    f.addEventListener('pointerdown', function (e) {
      var bar = e.target.closest('.cw-bar'), grip = e.target.closest('.cw-grip');
      if ((!bar && !grip) || e.target.closest('button')) return;
      drag = { id: e.pointerId, sx: e.clientX, sy: e.clientY, x: box.x, y: box.y, w: box.w, h: box.h, grip: !!grip };
      try { (grip || bar).setPointerCapture(e.pointerId); } catch (err) { /* */ }
      f.classList.add('cw-drag'); e.preventDefault();
    });
    f.addEventListener('pointermove', function (e) {
      if (!drag || e.pointerId !== drag.id) return;
      var dx = e.clientX - drag.sx, dy = e.clientY - drag.sy;
      if (drag.grip) place(drag.x, drag.y, drag.w + dx, drag.h + dy); else place(drag.x + dx, drag.y + dy, drag.w, drag.h);
    });
    var end = function (e) { if (!drag || e.pointerId !== drag.id) return; drag = null; f.classList.remove('cw-drag'); };
    f.addEventListener('pointerup', end); f.addEventListener('pointercancel', end);
    // keys inside a box belong to the box, not to the board (Space is "next page" on the board)
    f.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); box.close(); return; }
      if (o.onKey && o.onKey(e) === true) { e.preventDefault(); }
      if (!(e.ctrlKey || e.metaKey) || /^(INPUT|TEXTAREA)$/.test(e.target.tagName)) e.stopPropagation();
    });
    f.addEventListener('click', function (e) { var b = e.target.closest('[data-cw="x"]'); if (b) box.close(); });
    var ro = W.ResizeObserver ? new W.ResizeObserver(function () { if (!box.closed && o.onResize) o.onResize(box); }) : null;
    if (ro) ro.observe(box.body);
    box.close = function () {
      if (box.closed) return; box.closed = true;
      if (ro) ro.disconnect();
      try { if (o.onClose) o.onClose(box); } catch (err) { console.warn('[classroom] close', err); }
      f.remove(); if (boxes[o.kind] === box) delete boxes[o.kind];
      syncPanel();
    };
    box.front = function () { host.appendChild(f); try { f.focus({ preventScroll: true }); } catch (err) { f.focus(); } };
    boxes[o.kind] = box;
    syncPanel();
    return box;
  }
  W.addEventListener('resize', function () { Object.keys(boxes).forEach(function (k) { var b = boxes[k]; b.place(b.x, b.y, b.w, b.h); }); });
  function existing(kind) { var b = boxes[kind]; if (b) { b.front(); return b; } return null; }

  // the largest font size (px) at which el's text fits inside its box
  function fitText(el, box, max, min) {
    var lo = min || 12, hi = max, cw = box.clientWidth, ch = box.clientHeight;
    if (!cw || !ch) return;
    for (var i = 0; i < 9; i++) {
      var mid = (lo + hi) / 2; el.style.fontSize = mid + 'px';
      if (el.scrollWidth <= cw && el.offsetHeight <= ch) lo = mid; else hi = mid;
    }
    el.style.fontSize = Math.floor(lo) + 'px';
  }

  /* ------------------------------------------------------------------ signs */
  function showSign(s) {
    var stage = layer().getBoundingClientRect();
    var b = boxes.sign;
    if (!b) {
      b = frame({ kind: 'sign', title: 'Sign', w: Math.max(320, (stage.width || 1200) - 48), h: Math.max(160, Math.min(320, (stage.height || 700) * 0.36)),
        x: 24, y: Math.max(8, (stage.height || 700) * 0.18), minW: 260, minH: 120,
        onResize: function (bx) { fitSign(bx); } });
      b.body.innerHTML = '<div class="cw-card"><div class="cw-sign-ic"></div><div class="cw-sign-t" role="status"></div></div>';
    } else b.front();
    var card = b.body.querySelector('.cw-card');
    card.style.setProperty('--sc', s.c || '#E0B23E');
    b.body.querySelector('.cw-sign-ic').innerHTML = pic(s.k || 'own');
    b.body.querySelector('.cw-sign-t').textContent = s.t;
    b.el.setAttribute('aria-label', 'Sign: ' + s.t);
    fitSign(b);
  }
  function fitSign(b) {
    var card = b.body.querySelector('.cw-card'), t = b.body.querySelector('.cw-sign-t'), ic = b.body.querySelector('.cw-sign-ic');
    if (!card || !t) return;
    // the picture only when there is room beside the words
    ic.hidden = card.clientWidth < card.clientHeight * 2.4;
    var tb = { clientWidth: card.clientWidth * 0.92 - (ic.hidden ? 0 : ic.offsetWidth + card.clientWidth * 0.04) - 14, clientHeight: card.clientHeight * 0.9 };
    t.style.maxWidth = Math.max(40, tb.clientWidth) + 'px';
    fitText(t, tb, Math.min(320, card.clientHeight * 0.8), 14);
  }
  function ownSigns() { var a = LS.get('dnep-board-signs', []); return Array.isArray(a) ? a.filter(function (x) { return typeof x === 'string' && x.trim(); }).slice(0, 8) : []; }
  function keepSign(t) { var a = ownSigns().filter(function (x) { return x !== t; }); a.unshift(t); LS.set('dnep-board-signs', a.slice(0, 8)); }
  function forgetSign(t) { LS.set('dnep-board-signs', ownSigns().filter(function (x) { return x !== t; })); }

  /* ------------------------------------------------------------------ traffic light */
  function openTraffic() {
    if (existing('traffic')) return;
    var b = frame({ kind: 'traffic', title: 'Traffic light', w: 230, h: 470, minW: 150, minH: 260,
      onResize: function (bx) {
        var wrap = bx.body.querySelector('.tl-wrap'), d = Math.max(50, Math.min(wrap.clientWidth - 48, (wrap.clientHeight - 64) / 3));
        bx.body.querySelector('.tl-box').style.setProperty('--d', Math.floor(d) + 'px');
      } });
    b.body.innerHTML = '<div class="tl-wrap"><div class="tl-box" role="group" aria-label="Traffic light">' +
      '<button type="button" class="tl-lamp r" data-l="r" aria-pressed="false">Stop</button>' +
      '<button type="button" class="tl-lamp a" data-l="a" aria-pressed="false">Wait</button>' +
      '<button type="button" class="tl-lamp g" data-l="g" aria-pressed="false">Go</button></div></div>';
    b.body.addEventListener('click', function (e) {
      var l = e.target.closest('[data-l]'); if (!l) return;
      var on = l.getAttribute('aria-pressed') !== 'true';
      b.body.querySelectorAll('[data-l]').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
      l.setAttribute('aria-pressed', String(on));
      b.el.setAttribute('aria-label', 'Traffic light: ' + (on ? l.textContent : 'off'));
    });
  }

  /* ------------------------------------------------------------------ work symbols */
  function openSymbols(k) {
    var b = existing('symbols');
    if (!b) {
      b = frame({ kind: 'symbols', title: 'Work symbols', w: 440, h: 440, minW: 300, minH: 280,
        onResize: function (bx) { var t = bx.body.querySelector('.cw-sign-t'), c = bx.body.querySelector('.cw-card'); fitText(t, { clientWidth: c.clientWidth * 0.9, clientHeight: c.clientHeight * 0.3 }, 90, 14); } });
      b.body.innerHTML = '<div class="cw-card"><div class="cw-sign-ic"></div><div class="cw-sign-t" role="status"></div></div>' +
        '<div class="ws-pick" role="group" aria-label="Choose a symbol">' + SYMBOLS.map(function (s) { return '<button type="button" class="cw-btn" data-ws="' + s.k + '" aria-pressed="false" aria-label="' + esc(s.t) + '">' + pic(s.k) + '<span>' + esc(s.s) + '</span></button>'; }).join('') + '</div>';
      b.body.addEventListener('click', function (e) { var x = e.target.closest('[data-ws]'); if (x) setSym(b, x.dataset.ws); });
    }
    setSym(b, k || LS.get('dnep-board-symbol', 'silent'));
  }
  function setSym(b, k) {
    var s = SYMBOLS.filter(function (x) { return x.k === k; })[0] || SYMBOLS[0];
    LS.set('dnep-board-symbol', s.k);
    b.body.querySelector('.cw-card').style.setProperty('--sc', s.c);
    b.body.querySelector('.cw-sign-ic').innerHTML = pic(s.k);
    b.body.querySelector('.cw-sign-t').textContent = s.t;
    b.body.querySelectorAll('[data-ws]').forEach(function (x) { x.setAttribute('aria-pressed', String(x.dataset.ws === s.k)); });
    var t = b.body.querySelector('.cw-sign-t'), c = b.body.querySelector('.cw-card');
    fitText(t, { clientWidth: c.clientWidth * 0.9, clientHeight: c.clientHeight * 0.3 }, 90, 14);
  }

  /* ------------------------------------------------------------------ noise meter */
  function openNoise() {
    if (existing('noise')) return;
    var st = { on: false, stream: null, ac: null, an: null, buf: null, raf: 0, level: 0, over: 0, last: 0, beepAt: 0 };
    var limit = LS.get('dnep-board-noise-limit', 65), soft = LS.get('dnep-board-noise-sound', false);
    var b = frame({ kind: 'noise', title: 'Noise meter', w: 560, h: 380, minW: 300, minH: 260, onClose: stop });
    b.body.innerHTML = '<div class="nm">' +
      '<p class="cw-note"><b>Your microphone is used only in this browser to measure how loud the room is. Nothing is recorded, kept or sent.</b> It is on only between Start and Stop.</p>' +
      '<div class="nm-word" role="status" aria-live="polite">Press Start</div>' +
      '<div class="nm-bar" aria-hidden="true"><div class="nm-fill"></div><div class="nm-limit"></div></div>' +
      '<div class="cw-row"><label class="cw-lab" for="nm-lim">Limit</label><input type="range" id="nm-lim" min="20" max="95" step="1" value="' + limit + '" aria-label="Loudness limit"></div>' +
      '<div class="cw-row"><button type="button" class="cw-btn cw-go" data-nm="go">Start</button>' +
      '<button type="button" class="cw-btn" data-nm="soft" aria-pressed="' + soft + '">Soft sound when too loud</button></div></div>';
    var word = b.body.querySelector('.nm-word'), fill = b.body.querySelector('.nm-fill'), lim = b.body.querySelector('.nm-limit'), bar = b.body.querySelector('.nm-bar');
    var go = b.body.querySelector('[data-nm="go"]');
    lim.style.left = limit + '%';
    b.body.querySelector('#nm-lim').addEventListener('input', function (e) { limit = +e.target.value; lim.style.left = limit + '%'; LS.set('dnep-board-noise-limit', limit); });
    b.body.addEventListener('click', function (e) {
      var x = e.target.closest('[data-nm]'); if (!x) return;
      if (x.dataset.nm === 'go') { if (st.on) stop(); else start(); }
      else { soft = !soft; LS.set('dnep-board-noise-sound', soft); x.setAttribute('aria-pressed', String(soft)); }
    });
    function start() {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { word.textContent = 'No microphone here'; return; }
      word.textContent = 'Asking for the microphone…';
      navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } }).then(function (s) {
        if (b.closed) { s.getTracks().forEach(function (t) { t.stop(); }); return; }
        var A = W.AudioContext || W.webkitAudioContext;
        st.stream = s; st.ac = new A(); st.an = st.ac.createAnalyser(); st.an.fftSize = 1024;
        st.ac.createMediaStreamSource(s).connect(st.an);
        st.buf = new Float32Array(st.an.fftSize); st.on = true; st.level = 0; st.over = 0; st.last = performance.now();
        go.textContent = 'Stop'; go.classList.remove('cw-go'); loop();
      }, function () {
        word.textContent = 'The microphone is not allowed';
        toast('The browser did not allow the microphone. You can allow it in the address bar and press Start again.');
      });
    }
    function stop() {
      st.on = false; cancelAnimationFrame(st.raf);
      if (st.stream) st.stream.getTracks().forEach(function (t) { t.stop(); });
      if (st.ac) { try { st.ac.close(); } catch (e) { /* */ } }
      st.stream = st.ac = st.an = null;
      if (!b.closed) { go.textContent = 'Start'; go.classList.add('cw-go'); word.textContent = 'Stopped'; fill.style.width = '0'; b.el.classList.remove('nm-alert'); bar.classList.remove('nm-loud'); }
    }
    function loop() {
      if (!st.on) return;
      var t = performance.now(), dt = Math.min(200, t - st.last); st.last = t;
      if (st.an.getFloatTimeDomainData) st.an.getFloatTimeDomainData(st.buf);
      else { var u = new Uint8Array(st.buf.length); st.an.getByteTimeDomainData(u); for (var j = 0; j < u.length; j++) st.buf[j] = (u[j] - 128) / 128; }
      var sum = 0; for (var i = 0; i < st.buf.length; i++) sum += st.buf[i] * st.buf[i];
      var db = 20 * Math.log10(Math.sqrt(sum / st.buf.length) + 1e-9), now = Math.max(0, Math.min(100, (db + 62) / 52 * 100));
      st.level += (now - st.level) * (now > st.level ? 0.25 : 0.06);   // rises quickly, falls slowly
      fill.style.width = st.level.toFixed(1) + '%';
      st.over = st.level > limit ? st.over + dt : Math.max(0, st.over - dt * 2);
      var loud = st.over > 900;
      bar.classList.toggle('nm-loud', st.level > limit);
      b.el.classList.toggle('nm-alert', loud);
      var w = loud ? 'Too loud' : st.level > limit * 0.8 ? 'Getting loud' : st.level > limit * 0.45 ? 'Fine' : 'Quiet';
      if (word.textContent !== w) word.textContent = w;
      if (loud && soft && t - st.beepAt > 8000) { st.beepAt = t; softTone(st.ac); }
      st.raf = requestAnimationFrame(loop);
    }
  }
  function softTone(ac) {
    if (!ac) return;
    var t = ac.currentTime + 0.02;
    [[523, 0], [392, 0.35]].forEach(function (n) {
      var o = ac.createOscillator(), g = ac.createGain();
      o.type = 'sine'; o.frequency.value = n[0];
      g.gain.setValueAtTime(0.0001, t + n[1]); g.gain.exponentialRampToValueAtTime(0.12, t + n[1] + 0.05); g.gain.exponentialRampToValueAtTime(0.0001, t + n[1] + 0.6);
      o.connect(g); g.connect(ac.destination); o.start(t + n[1]); o.stop(t + n[1] + 0.65);
    });
  }

  /* ------------------------------------------------------------------ random groups */
  function todayKey() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  // the names wheel's "Not here today" (shared/names-wheel.js keeps pupil ids in "dnep-wheel-away:<class>:<date>")
  function awayIds(classKey) {
    var o = {};
    if (W.DNEPNamesWheel && typeof W.DNEPNamesWheel.away === 'function') { try { (W.DNEPNamesWheel.away(classKey) || []).forEach(function (id) { o[String(id)] = 1; }); return o; } catch (e) { /* fall back */ } }
    try { var a = JSON.parse(localStorage.getItem('dnep-wheel-away:' + classKey + ':' + todayKey()) || '[]'); (Array.isArray(a) ? a : []).forEach(function (id) { o[String(id)] = 1; }); } catch (e) { /* none */ }
    return o;
  }
  function shortNames(list) {
    if (W.DNEPNamesWheel && typeof W.DNEPNamesWheel.shortNames === 'function') return W.DNEPNamesWheel.shortNames(list);
    return list.map(function (p) { return p.first || p.last || '?'; });
  }
  /** Split items into groups: "size" = no group bigger than n (sizes differ by at most one), "count" = n groups. */
  function makeGroups(items, mode, n) {
    var a = shuffle(items), k = mode === 'count' ? Math.min(n, a.length) : Math.ceil(a.length / n);
    k = Math.max(1, k);
    var out = []; for (var i = 0; i < k; i++) out.push([]);
    a.forEach(function (x, i) { out[i % k].push(x); });
    return out;
  }
  function openGroups() {
    if (existing('groups')) return;
    var g = { mode: LS.get('dnep-board-groups-mode', 'size'), n: LS.get('dnep-board-groups-n', 4), src: 'class', pupils: null, msg: '', out: null, showSet: true, numbers: 30 };
    var hasClass = !!(CLS || CLASSID) && W.DNEPBoardData && typeof W.DNEPBoardData.classPupils === 'function';
    if (!hasClass) g.src = SS.get('dnepBoard.names') ? 'typed' : 'numbers';
    var b = frame({ kind: 'groups', title: 'Random groups', w: 760, h: 520, minW: 320, minH: 260, onResize: function () { fitOut(); } });
    b.body.innerHTML = '<div class="gr"><div class="gr-set"></div><div class="gr-out" aria-live="polite"></div></div>';
    var set = b.body.querySelector('.gr-set'), out = b.body.querySelector('.gr-out');
    function present() {
      var away = awayIds(CLS || CLASSID), list = (g.pupils || []).filter(function (p) { return !away[String(p.id)]; });
      return { list: list, away: (g.pupils || []).length - list.length };
    }
    function drawSet() {
      if (!g.showSet) {
        set.innerHTML = '<div class="cw-row"><button type="button" class="cw-btn cw-go" data-g="make">Mix again</button><button type="button" class="cw-btn" data-g="change">Change</button>' +
          '<span class="cw-lab">' + esc(sumLine()) + '</span></div>';
        return;
      }
      var h = '';
      var srcs = (hasClass ? [['class', 'The class']] : []).concat([['typed', 'Type names'], ['numbers', 'Just numbers']]);
      h += '<div class="cw-row" role="group" aria-label="Who is in the groups">' + srcs.map(function (s) { return '<button type="button" class="cw-btn" data-src="' + s[0] + '" aria-pressed="' + (g.src === s[0]) + '">' + s[1] + '</button>'; }).join('') + '</div>';
      if (g.src === 'class') {
        if (!g.pupils) h += '<p class="cw-note">' + esc(g.msg || 'Getting the class list…') + '</p>';
        else { var p = present(); h += '<p class="cw-note">' + esc((CLS || 'This class') + ': ' + p.list.length + (p.list.length === 1 ? ' pupil' : ' pupils') + (p.away ? ' (' + p.away + ' marked “Not here today” on the wheel of names are left out)' : '') + '.') + '</p>'; }
      } else if (g.src === 'typed') {
        h += '<textarea class="cw-ta" data-g="names" aria-label="Names, one on each line" placeholder="One name on each line">' + esc(SS.get('dnepBoard.names')) + '</textarea>';
      } else {
        h += '<div class="cw-row"><span class="cw-lab">Numbers 1 to</span><span class="cw-num"><button type="button" class="cw-btn" data-g="nn-">−</button><b>' + g.numbers + '</b><button type="button" class="cw-btn" data-g="nn+">+</button></span></div>';
      }
      h += '<div class="cw-row"><span class="cw-row" role="group" aria-label="How to split"><button type="button" class="cw-btn" data-mode="size" aria-pressed="' + (g.mode === 'size') + '">Groups of</button>' +
        '<button type="button" class="cw-btn" data-mode="count" aria-pressed="' + (g.mode === 'count') + '">Number of groups</button></span>' +
        '<span class="cw-num"><button type="button" class="cw-btn" data-g="n-" aria-label="Fewer">−</button><b aria-live="polite">' + g.n + '</b><button type="button" class="cw-btn" data-g="n+" aria-label="More">+</button></span>' +
        '<button type="button" class="cw-btn cw-go" data-g="make">Make groups</button></div>';
      if (g.out) h += '<div class="cw-row"><button type="button" class="cw-btn" data-g="hide">Hide these settings</button></div>';
      set.innerHTML = h;
    }
    function sumLine() { return g.out ? g.out.length + ' groups' + (g.mode === 'size' ? ', no more than ' + g.n + ' in a group' : '') : ''; }
    function items() {
      if (g.src === 'class') { var l = present().list, names = shortNames(l); return names; }
      if (g.src === 'typed') { var ta = set.querySelector('[data-g="names"]'), v = ta ? ta.value : SS.get('dnepBoard.names'); return v.split('\n').map(function (s) { return s.trim(); }).filter(Boolean); }
      var a = []; for (var i = 1; i <= g.numbers; i++) a.push(String(i)); return a;
    }
    function make() {
      if (g.src === 'typed') { var ta = set.querySelector('[data-g="names"]'); if (ta) SS.set('dnepBoard.names', ta.value); }
      var it = items();
      if (it.length < 2) { toast(g.src === 'class' ? 'There are not enough pupils here to make groups.' : 'Type at least two names.'); return; }
      g.out = makeGroups(it, g.mode, g.n); g.showSet = false;
      drawSet(); drawOut();
    }
    function drawOut() {
      if (!g.out) { out.innerHTML = ''; return; }
      out.innerHTML = g.out.map(function (grp, i) {
        return '<div class="gr-g" style="--sc:' + OKABE[i % 7] + '"><h4>Group ' + (i + 1) + '</h4><ol>' + grp.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol></div>';
      }).join('');
      fitOut();
    }
    function fitOut() {
      if (!g.out || !out.clientHeight) return;
      // the biggest names that still fit without scrolling (down to 14px, then it scrolls)
      var lo = 14, hi = 54;
      for (var i = 0; i < 8; i++) {
        var mid = (lo + hi) / 2; out.style.setProperty('--gf', mid + 'px'); out.style.setProperty('--gw', Math.round(mid * 7.5) + 'px');
        if (out.scrollHeight <= out.clientHeight + 1) lo = mid; else hi = mid;
      }
      out.style.setProperty('--gf', Math.floor(lo) + 'px'); out.style.setProperty('--gw', Math.round(lo * 7.5) + 'px');
    }
    b.body.addEventListener('click', function (e) {
      var x = e.target.closest('button'); if (!x || !set.contains(x)) return;
      if (x.dataset.src) { if (g.src === 'typed') { var ta = set.querySelector('[data-g="names"]'); if (ta) SS.set('dnepBoard.names', ta.value); } g.src = x.dataset.src; drawSet(); return; }
      if (x.dataset.mode) { g.mode = x.dataset.mode; LS.set('dnep-board-groups-mode', g.mode); drawSet(); return; }
      var a = x.dataset.g;
      if (a === 'n-' || a === 'n+') { g.n = Math.max(2, Math.min(15, g.n + (a === 'n+' ? 1 : -1))); LS.set('dnep-board-groups-n', g.n); set.querySelector('.cw-num b[aria-live]').textContent = g.n; }
      else if (a === 'nn-' || a === 'nn+') { g.numbers = Math.max(2, Math.min(60, g.numbers + (a === 'nn+' ? 1 : -1))); drawSet(); }
      else if (a === 'make') make();
      else if (a === 'change') { g.showSet = true; drawSet(); }
      else if (a === 'hide') { g.showSet = false; drawSet(); }
      fitOut();
    });
    drawSet();
    if (hasClass) {
      W.DNEPBoardData.classPupils({ cls: CLS || undefined, classId: CLASSID || undefined }).then(function (list) {
        if (list && list.length) g.pupils = list;
        else { g.src = 'typed'; toast('The class list could not be found. Type the names instead.'); }
        if (!b.closed) drawSet();
      }, function () { g.msg = 'The class list could not be loaded.'; g.src = 'typed'; if (!b.closed) drawSet(); });
    }
  }

  /* ------------------------------------------------------------------ dice */
  var PIPS = { 1: [[50, 50]], 2: [[27, 27], [73, 73]], 3: [[27, 27], [50, 50], [73, 73]], 4: [[27, 27], [73, 27], [27, 73], [73, 73]],
    5: [[27, 27], [73, 27], [50, 50], [27, 73], [73, 73]], 6: [[27, 25], [73, 25], [27, 50], [73, 50], [27, 75], [73, 75]] };
  var DSHAPE = { 4: '50,6 95,88 5,88', 8: '50,3 97,50 50,97 3,50', 10: '50,3 95,40 50,97 5,40', 12: '50,3 97,37 79,94 21,94 3,37', 20: '50,3 93,27 93,73 50,97 7,73 7,27' };
  var DTEXT = { 4: 68, 8: 52, 10: 50, 12: 58, 20: 52 };
  function dieSvg(sides, v, rot) {
    var t = rot ? ' style="transform: rotate(' + rot + 'deg)"' : '';
    if (sides === 6) return '<svg viewBox="0 0 100 100"' + t + ' aria-hidden="true"><rect x="3" y="3" width="94" height="94" rx="14" fill="#FBF5E1" stroke="#1D2B22" stroke-width="3"/>' +
      PIPS[v].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="9" fill="#1D2B22"/>'; }).join('') + '</svg>';
    return '<svg viewBox="0 0 100 100"' + t + ' aria-hidden="true"><polygon points="' + DSHAPE[sides] + '" fill="#FBF5E1" stroke="#1D2B22" stroke-width="3" stroke-linejoin="round"/>' +
      '<text x="50" y="' + DTEXT[sides] + '" text-anchor="middle" dominant-baseline="middle" font-family="IBM Plex Sans, Segoe UI, sans-serif" font-weight="700" font-size="' + (sides === 4 ? 30 : 36) + '" fill="#1D2B22">' + v + '</text>' +
      ((v === 6 || v === 9) && sides > 8 ? '<path d="M38 ' + (DTEXT[sides] + 20) + 'h24" stroke="#1D2B22" stroke-width="3"/>' : '') + '</svg>';
  }
  function openDice() {
    if (existing('dice')) return;
    var d = { n: LS.get('dnep-board-dice-n', 2), s: LS.get('dnep-board-dice-s', 6), v: [], timer: 0 };
    var b = frame({ kind: 'dice', title: 'Dice', w: 600, h: 400, minW: 300, minH: 260, onResize: size, onClose: function () { clearInterval(d.timer); },
      onKey: function (e) { if ((e.key === ' ' || e.key === 'Enter') && !e.target.closest('button')) { roll(); return true; } } });
    b.body.innerHTML = '<div class="dc"><div class="dc-set"></div><div class="dc-area" title="Tap to roll"></div>' +
      '<div class="dc-foot"><div class="dc-total" role="status" aria-live="polite"></div><button type="button" class="cw-btn cw-go" data-d="roll">Roll</button></div></div>';
    var set = b.body.querySelector('.dc-set'), area = b.body.querySelector('.dc-area'), total = b.body.querySelector('.dc-total');
    function drawSet() {
      set.innerHTML = '<span class="cw-row"><span class="cw-lab">Dice</span><span class="cw-num"><button type="button" class="cw-btn" data-d="n-" aria-label="Fewer dice">−</button><b>' + d.n + '</b><button type="button" class="cw-btn" data-d="n+" aria-label="More dice">+</button></span></span>' +
        '<span class="cw-row" role="group" aria-label="Kind of dice">' + [4, 6, 8, 10, 12, 20].map(function (s) { return '<button type="button" class="cw-btn" data-s="' + s + '" aria-pressed="' + (d.s === s) + '" aria-label="' + s + '-sided">d' + s + '</button>'; }).join('') + '</span>';
    }
    function draw(rot) {
      area.innerHTML = d.v.map(function (v, i) { return '<div class="dc-die">' + dieSvg(d.s, v, rot ? rot[i] : 0) + '</div>'; }).join('');
    }
    function size() {
      var w = area.clientWidth - 20, h = area.clientHeight - 20, n = d.n, best = 40;
      for (var rows = 1; rows <= n; rows++) { var cols = Math.ceil(n / rows), s = Math.min(w / (cols * 1.18), h / (rows * 1.18)); if (s > best) best = s; }
      area.style.setProperty('--ds', Math.floor(Math.min(best, 260)) + 'px');
    }
    function blank() { d.v = []; for (var i = 0; i < d.n; i++) d.v.push(d.s === 6 ? 6 : d.s); draw(); total.textContent = 'Press Roll'; size(); }
    function roll() {
      clearInterval(d.timer);
      var fin = []; for (var i = 0; i < d.n; i++) fin.push(rnd(d.s) + 1);
      var done = function () {
        d.v = fin; draw();
        var sum = fin.reduce(function (a, x) { return a + x; }, 0);
        total.textContent = d.n > 1 ? fin.join(' + ') + ' = ' + sum : 'You rolled ' + sum;
      };
      if (calm()) { done(); return; }
      var k = 0; total.textContent = 'Rolling…';
      d.timer = setInterval(function () {
        if (++k > 9) { clearInterval(d.timer); done(); return; }
        d.v = fin.map(function () { return rnd(d.s) + 1; });
        draw(fin.map(function () { return rnd(50) - 25; }));
      }, 65);
    }
    b.body.addEventListener('click', function (e) {
      if (e.target.closest('.dc-area')) { roll(); return; }
      var x = e.target.closest('button'); if (!x) return;
      if (x.dataset.s) { d.s = +x.dataset.s; LS.set('dnep-board-dice-s', d.s); drawSet(); blank(); return; }
      var a = x.dataset.d;
      if (a === 'roll') roll();
      else if (a === 'n-' || a === 'n+') { d.n = Math.max(1, Math.min(6, d.n + (a === 'n+' ? 1 : -1))); LS.set('dnep-board-dice-n', d.n); drawSet(); blank(); }
    });
    drawSet(); blank();
  }

  /* ------------------------------------------------------------------ spinner */
  /** "Red: 3" lines → [{label, w}]; empty → n equal numbered parts. */
  function spinnerParts(text, n) {
    var lines = String(text || '').split(/\n|,/).map(function (s) { return s.trim(); }).filter(Boolean).slice(0, 12);
    if (lines.length < 2) { var a = []; for (var i = 1; i <= n; i++) a.push({ label: String(i), w: 1 }); return a; }
    return lines.map(function (l) {
      var m = /^(.*?)\s*:\s*(\d+(?:\.\d+)?)\s*$/.exec(l);
      return m && m[1] ? { label: m[1], w: Math.max(0.01, Math.min(100, +m[2])) } : { label: l, w: 1 };
    });
  }
  function openSpinner() {
    if (existing('spinner')) return;
    var sp = { n: LS.get('dnep-board-spin-n', 6), text: LS.get('dnep-board-spin-text', ''), rot: 0, busy: false, raf: 0, showSet: false, res: '' };
    var b = frame({ kind: 'spinner', title: 'Spinner', w: 520, h: 560, minW: 280, minH: 320, onResize: draw, onClose: function () { cancelAnimationFrame(sp.raf); },
      acts: '<button type="button" data-sp="set" aria-expanded="false">Change</button>',
      onKey: function (e) { if ((e.key === ' ' || e.key === 'Enter') && !e.target.closest('button, textarea')) { spin(); return true; } } });
    b.body.innerHTML = '<div class="sp"><div class="sp-set" hidden></div><div class="sp-cv"><canvas role="img" aria-label="Spinner"></canvas></div>' +
      '<div class="sp-foot"><div class="sp-res" role="status" aria-live="polite">Press Spin</div><button type="button" class="cw-btn cw-go" data-sp="spin">Spin</button></div></div>';
    var set = b.body.querySelector('.sp-set'), cv = b.body.querySelector('canvas'), res = b.body.querySelector('.sp-res'), setBtn = b.el.querySelector('[data-sp="set"]');
    var parts = spinnerParts(sp.text, sp.n);
    function drawSet() {
      set.innerHTML = '<div class="cw-row"><span class="cw-lab">Equal parts</span><span class="cw-num"><button type="button" class="cw-btn" data-sp="n-" aria-label="Fewer parts">−</button><b>' + sp.n + '</b><button type="button" class="cw-btn" data-sp="n+" aria-label="More parts">+</button></span></div>' +
        '<label class="cw-lab" for="sp-ta">Or type the labels, one on each line. To make a part bigger, add a colon and a number: “Red: 3” is three times the size of “Blue: 1”.</label>' +
        '<textarea class="cw-ta" id="sp-ta" placeholder="Leave empty for numbers 1, 2, 3 …">' + esc(sp.text) + '</textarea>' +
        '<div class="cw-row"><button type="button" class="cw-btn cw-go" data-sp="use">Use these</button><button type="button" class="cw-btn" data-sp="clear">Numbers only</button></div>';
    }
    function draw() {
      var r = cv.getBoundingClientRect(), dpr = W.devicePixelRatio || 1;
      if (!r.width || !r.height) return;
      cv.width = Math.round(r.width * dpr); cv.height = Math.round(r.height * dpr);
      var ctx = cv.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, r.width, r.height);
      var R = Math.max(20, Math.min(r.width, r.height) / 2 - 22), cx = r.width / 2, cy = r.height / 2 + 10;
      var tot = parts.reduce(function (a, p) { return a + p.w; }, 0), a0 = 0;
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(sp.rot);
      parts.forEach(function (p, i) {
        var a1 = a0 + p.w / tot * Math.PI * 2, col = OKABE[i % OKABE.length];
        if (i > 0 && i === parts.length - 1 && i % OKABE.length === 0) col = OKABE[2];   // the last part never matches the first
        var named = COLOURWORD[p.label.trim().toLowerCase()]; if (named) col = named;   // a part called "Red" is red
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, R, a0 - Math.PI / 2, a1 - Math.PI / 2); ctx.closePath();
        ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = '#17201B'; ctx.stroke();
        // the label, along the middle of the part
        var mid = (a0 + a1) / 2 - Math.PI / 2, span = a1 - a0, fs = Math.max(11, Math.min(R * 0.2, R * span * 0.36, 54));
        ctx.save(); ctx.rotate(-sp.rot); ctx.translate(Math.cos(mid + sp.rot) * R * 0.62, Math.sin(mid + sp.rot) * R * 0.62);   // labels stay upright
        var dark = ['#0072B2', '#D55E00', '#009E73', '#CC79A7', '#222222'].indexOf(col) >= 0;
        ctx.fillStyle = dark ? '#fff' : '#111'; ctx.font = '700 ' + fs + 'px "IBM Plex Sans", "Segoe UI", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        var lab = p.label, maxw = Math.max(R * 0.3, Math.min(R * 0.7, R * 0.6 * span)); while (fs > 13 && ctx.measureText(lab).width > maxw) { fs = Math.max(13, fs * 0.9); ctx.font = '700 ' + fs + 'px "IBM Plex Sans", "Segoe UI", sans-serif'; }
        while (lab.length > 1 && ctx.measureText(lab).width > maxw) lab = lab.slice(0, -2) + '…';
        ctx.fillText(lab, 0, 0); ctx.restore();
        a0 = a1;
      });
      ctx.restore();
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.lineWidth = 4; ctx.strokeStyle = '#E8EFE9'; ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, cy, Math.max(8, R * 0.07), 0, Math.PI * 2); ctx.fillStyle = '#E8EFE9'; ctx.fill();
      // the pointer, at the top
      ctx.beginPath(); ctx.moveTo(cx - 16, cy - R - 18); ctx.lineTo(cx + 16, cy - R - 18); ctx.lineTo(cx, cy - R + 14); ctx.closePath();
      ctx.fillStyle = '#E0B23E'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = '#17201B'; ctx.stroke();
    }
    function landed(rot) {
      var tot = parts.reduce(function (a, p) { return a + p.w; }, 0), u = ((-rot % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2), a0 = 0;
      for (var i = 0; i < parts.length; i++) { var a1 = a0 + parts[i].w / tot * Math.PI * 2; if (u < a1) return parts[i]; a0 = a1; }
      return parts[parts.length - 1];
    }
    function spin() {
      if (sp.busy) return;
      var u = Math.random() * Math.PI * 2;   // where the pointer will stop, uniform round the circle: bigger parts win more often
      if (W.crypto && W.crypto.getRandomValues) u = rnd(3600000) / 3600000 * Math.PI * 2;
      var target = -u, from = sp.rot, base = ((target - from) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2), to = from + base + Math.PI * 2 * 5;
      var finish = function () { sp.rot = to % (Math.PI * 2); sp.busy = false; draw(); var p = landed(sp.rot); res.textContent = 'It landed on ' + p.label; cv.setAttribute('aria-label', 'Spinner: it landed on ' + p.label); };
      if (calm()) { sp.rot = to; finish(); return; }
      sp.busy = true; res.textContent = 'Spinning…';
      var t0 = performance.now(), dur = 3600;
      var step = function (t) {
        var k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 4);
        sp.rot = from + (to - from) * e; draw();
        if (k < 1 && !b.closed) sp.raf = requestAnimationFrame(step); else finish();
      };
      sp.raf = requestAnimationFrame(step);
    }
    function toggleSet(on) { sp.showSet = on; set.hidden = !on; setBtn.setAttribute('aria-expanded', String(on)); setBtn.textContent = on ? 'Done' : 'Change'; if (on) drawSet(); draw(); }
    b.el.addEventListener('click', function (e) {
      if (e.target === cv) { spin(); return; }
      var x = e.target.closest('[data-sp]'); if (!x) return;
      var a = x.dataset.sp;
      if (a === 'spin') spin();
      else if (a === 'set') toggleSet(!sp.showSet);
      else if (a === 'n-' || a === 'n+') { sp.n = Math.max(2, Math.min(12, sp.n + (a === 'n+' ? 1 : -1))); sp.text = ''; LS.set('dnep-board-spin-n', sp.n); LS.set('dnep-board-spin-text', ''); parts = spinnerParts('', sp.n); drawSet(); draw(); }
      else if (a === 'use') { sp.text = set.querySelector('textarea').value; LS.set('dnep-board-spin-text', sp.text); parts = spinnerParts(sp.text, sp.n); toggleSet(false); res.textContent = 'Press Spin'; }
      else if (a === 'clear') { sp.text = ''; LS.set('dnep-board-spin-text', ''); parts = spinnerParts('', sp.n); drawSet(); draw(); }
    });
    draw();
  }

  /* ------------------------------------------------------------------ calculator: a small parser, no eval */
  var CALC = (function () {
    var FUN = { 'sin': 1, 'cos': 1, 'tan': 1, 'sin⁻¹': 1, 'cos⁻¹': 1, 'tan⁻¹': 1, 'asin': 1, 'acos': 1, 'atan': 1, 'log': 1, 'ln': 1, 'sqrt': 1, '√': 1, '∛': 1, 'abs': 1 };
    var NAMES = ['sin⁻¹', 'cos⁻¹', 'tan⁻¹', 'asin', 'acos', 'atan', 'sqrt', 'sin', 'cos', 'tan', 'log', 'abs', 'Ans', 'ans', 'pi', 'ln'];
    function lex(s) {
      var out = [], i = 0;
      s = s.replace(/×10\^/g, '×10^');
      while (i < s.length) {
        var c = s[i];
        if (/\s/.test(c)) { i++; continue; }
        if (/[0-9.]/.test(c)) {
          var m = /^(\d+\.?\d*|\.\d+)/.exec(s.slice(i));
          if (!m) throw new Error('A number is not written right');
          if (s[i + m[0].length] === '.') throw new Error('A number has two decimal points');
          out.push({ t: 'n', v: parseFloat(m[0]) }); i += m[0].length; continue;
        }
        var hit = null;
        for (var k = 0; k < NAMES.length; k++) if (s.substr(i, NAMES[k].length) === NAMES[k]) { hit = NAMES[k]; break; }
        if (hit) {
          i += hit.length;
          if (hit === 'Ans' || hit === 'ans') out.push({ t: 'ans' });
          else if (hit === 'pi') out.push({ t: 'n', v: Math.PI });
          else out.push({ t: 'f', v: hit });
          continue;
        }
        if (c === 'π') { out.push({ t: 'n', v: Math.PI }); i++; continue; }
        if (c === 'e' && !/[a-z]/i.test(s[i + 1] || '')) { out.push({ t: 'n', v: Math.E }); i++; continue; }
        if (c === '√' || c === '∛') { out.push({ t: 'f', v: c }); i++; continue; }
        var op = { '+': '+', '-': '-', '−': '-', '–': '-', '*': '*', '×': '*', 'x': '*', '/': '/', '÷': '/', '^': '^', '(': '(', ')': ')', '²': '²', '³': '³', '!': '!', '%': '%' }[c];
        if (op) { out.push({ t: op }); i++; continue; }
        throw new Error('“' + c + '” is not something the calculator knows');
      }
      return out;
    }
    function evaluate(src, o) {
      o = o || {};
      var deg = o.deg !== false, ans = o.ans || 0, tk = lex(src), p = 0;
      if (!tk.length) throw new Error('Type a calculation');
      var peek = function () { return tk[p]; }, take = function () { return tk[p++]; };
      var starts = function (t) { return t && (t.t === 'n' || t.t === 'ans' || t.t === 'f' || t.t === '('); };
      function expr() {
        var v = term();
        while (peek() && (peek().t === '+' || peek().t === '-')) { var op = take().t, r = term(); v = op === '+' ? v + r : v - r; }
        return v;
      }
      function term() {
        var v = unary();
        for (;;) {
          var t = peek();
          if (t && (t.t === '*' || t.t === '/')) { take(); var r = unary(); if (t.t === '/') { if (r === 0) throw new Error('You cannot divide by zero'); v = v / r; } else v = v * r; }
          else if (starts(t)) v = v * unary();   // 2π, 3(4 + 1), 2sin 30
          else return v;
        }
      }
      function unary() {
        var t = peek();
        if (t && t.t === '-') { take(); return -unary(); }
        if (t && t.t === '+') { take(); return unary(); }
        return power();
      }
      function power() {
        var v = postfix();
        if (peek() && peek().t === '^') { take(); if (!peek()) throw new Error('Something is missing after ^'); var e = unary(); v = pow(v, e); }
        return v;
      }
      function pow(a, b) {
        if (a < 0 && Math.round(b) !== b) {
          // a negative number to a fraction: only odd roots are real (−8 ^ (1/3) = −2)
          var q = 1 / b, qi = Math.round(q);
          if (Math.abs(q - qi) < 1e-9 && qi % 2) return -Math.pow(-a, b);
          throw new Error('That is not a real number');
        }
        return Math.pow(a, b);
      }
      function postfix() {
        var v = primary();
        for (;;) {
          var t = peek();
          if (t && t.t === '²') { take(); v = v * v; }
          else if (t && t.t === '³') { take(); v = v * v * v; }
          else if (t && t.t === '!') { take(); v = fact(v); }
          else if (t && t.t === '%') { take(); v = v / 100; }
          else return v;
        }
      }
      function fact(n) { if (n < 0 || Math.round(n) !== n) throw new Error('! needs a whole number, 0 or more'); if (n > 170) throw new Error('That number is too big'); var r = 1; for (var i = 2; i <= n; i++) r *= i; return r; }
      function group() {   // after "(": the closing bracket may be left off at the very end
        var v = expr();
        if (peek() && peek().t === ')') take();
        else if (peek()) throw new Error('A bracket is missing');
        return v;
      }
      function primary() {
        var t = take();
        if (!t) throw new Error('Something is missing at the end');
        if (t.t === 'n') return t.v;
        if (t.t === 'ans') return ans;
        if (t.t === '(') return group();
        if (t.t === 'f') {
          var x;
          if (peek() && peek().t === '(') { take(); x = group(); } else x = unary();
          return fn(t.v, x);
        }
        if (t.t === ')') throw new Error('There is a closing bracket with no opening one');
        throw new Error('Something is missing before ' + ({ '*': '×', '/': '÷', '^': '^', '²': '²', '³': '³', '!': '!', '%': '%' }[t.t] || t.t));
      }
      var R = Math.PI / 180;
      function snap(v) { return Math.abs(v) < 1e-12 ? 0 : v; }
      function fn(f, x) {
        switch (f) {
          case 'sin': return snap(deg && x % 180 === 0 ? 0 : Math.sin(deg ? x * R : x));
          case 'cos': return snap(deg && (x - 90) % 180 === 0 ? 0 : Math.cos(deg ? x * R : x));
          case 'tan':
            if (deg && (x - 90) % 180 === 0) throw new Error('tan ' + fmt(x) + '° is not defined');
            return snap(deg && x % 180 === 0 ? 0 : Math.tan(deg ? x * R : x));
          case 'sin⁻¹': case 'asin': if (x < -1 || x > 1) throw new Error('sin⁻¹ needs a number from −1 to 1'); return Math.asin(x) / (deg ? R : 1);
          case 'cos⁻¹': case 'acos': if (x < -1 || x > 1) throw new Error('cos⁻¹ needs a number from −1 to 1'); return Math.acos(x) / (deg ? R : 1);
          case 'tan⁻¹': case 'atan': return Math.atan(x) / (deg ? R : 1);
          case '√': case 'sqrt': if (x < 0) throw new Error('A negative number has no square root here'); return Math.sqrt(x);
          case '∛': return Math.cbrt ? Math.cbrt(x) : (x < 0 ? -Math.pow(-x, 1 / 3) : Math.pow(x, 1 / 3));
          case 'log': if (x <= 0) throw new Error('log needs a number bigger than 0'); return Math.log(x) / Math.LN10;
          case 'ln': if (x <= 0) throw new Error('ln needs a number bigger than 0'); return Math.log(x);
          case 'abs': return Math.abs(x);
        }
        throw new Error('Unknown function');
      }
      var v = expr();
      if (p < tk.length) throw new Error(tk[p].t === ')' ? 'There is a closing bracket with no opening one' : 'Something does not fit after the number');
      if (!isFinite(v)) throw new Error('That number is too big');
      return v;
    }
    function fmt(v) {
      if (v === 0) return '0';
      var a = Math.abs(v);
      if (a >= 1e10 || a < 1e-6) {
        var s = v.toExponential(9).split('e'), m = String(parseFloat(s[0])), e = parseInt(s[1], 10);
        return m.replace('-', '−') + ' × 10' + String(e).replace('-', '⁻').replace(/\d/g, function (d) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]; });
      }
      return String(parseFloat(v.toPrecision(10))).replace('-', '−');
    }
    return { evaluate: evaluate, fmt: fmt };
  })();

  function openCalc() {
    if (existing('calc')) return;
    var c = { tk: [], ans: 0, deg: LS.get('dnep-board-calc-deg', true), inv: false, done: false, err: '' };
    var KEYS = [
      ['deg', 'Deg', 'Angles in degrees: tap for radians'], ['inv', 'Inv', 'Inverse: sin⁻¹, cos⁻¹, tan⁻¹'], ['(', '('], [')', ')'], ['ac', 'AC', 'Clear all'],
      ['sin', 'sin'], ['cos', 'cos'], ['tan', 'tan'], ['π', 'π'], ['√(', '√', 'Square root'],
      ['²', 'x²', 'Squared'], ['³', 'x³', 'Cubed'], ['^(', 'xʸ', 'To the power of'], ['∛(', '∛', 'Cube root'], ['×10^(', '×10ˣ', 'Times ten to the power of'],
      ['7', '7', '', 'n'], ['8', '8', '', 'n'], ['9', '9', '', 'n'], ['÷', '÷', 'Divide', 'op'], ['del', '⌫', 'Delete'],
      ['4', '4', '', 'n'], ['5', '5', '', 'n'], ['6', '6', '', 'n'], ['×', '×', 'Times', 'op'], ['Ans', 'Ans', 'The last answer'],
      ['1', '1', '', 'n'], ['2', '2', '', 'n'], ['3', '3', '', 'n'], ['−', '−', 'Minus', 'op'], ['=', '=', 'Equals', 'eq'],
      ['0', '0', '', 'n z'], ['.', '.', 'Decimal point', 'n'], ['+', '+', 'Plus', 'op']
    ];
    var b = frame({ kind: 'calc', title: 'Calculator', w: 400, h: 560, minW: 280, minH: 420, onResize: size,
      onKey: function (e) {
        if (e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA)$/.test(e.target.tagName)) return;
        var k = e.key, map = { '*': '×', 'x': '×', '/': '÷', '-': '−', '^': '^(', 'p': 'π' };
        if (/^[0-9.+()]$/.test(k)) press(k);
        else if (map[k]) press(map[k]);
        else if (k === 'Enter' || k === '=') press('=');
        else if (k === 'Backspace') press('del');
        else if (k === 'Delete') press('ac');
        else if (k === 's') press('sin'); else if (k === 'c') press('cos'); else if (k === 't') press('tan');
        else return;
        return true;
      } });
    b.body.innerHTML = '<div class="ca"><div class="ca-disp" aria-live="polite"><div class="ca-mode"></div><div class="ca-ex"></div><div class="ca-ans"></div></div>' +
      '<div class="ca-keys">' + KEYS.map(function (k) { return '<button type="button" data-k="' + esc(k[0]) + '" class="' + (k[3] || '') + '"' + (k[2] ? ' aria-label="' + esc(k[2]) + '"' : '') + (k[0] === 'deg' || k[0] === 'inv' ? ' aria-pressed="false"' : '') + '>' + esc(k[1]) + '</button>'; }).join('') + '</div></div>';
    var disp = b.body.querySelector('.ca-disp'), ex = b.body.querySelector('.ca-ex'), out = b.body.querySelector('.ca-ans'), mode = b.body.querySelector('.ca-mode');
    function show() {
      ex.innerHTML = esc(c.tk.join('')) + (c.done ? '' : '<span class="ca-caret"></span>');
      ex.scrollLeft = ex.scrollWidth;
      disp.classList.toggle('ca-err', !!c.err);
      out.textContent = c.err || (c.done ? CALC.fmt(c.ans) : '');
      mode.textContent = (c.deg ? 'Degrees' : 'Radians') + (c.inv ? ' · Inv' : '');
      var dk = b.body.querySelector('[data-k="deg"]'); dk.textContent = c.deg ? 'Deg' : 'Rad'; dk.setAttribute('aria-pressed', String(!c.deg));
      dk.setAttribute('aria-label', c.deg ? 'Angles are in degrees: tap for radians' : 'Angles are in radians: tap for degrees');
      var ik = b.body.querySelector('[data-k="inv"]'); ik.setAttribute('aria-pressed', String(c.inv));
      ['sin', 'cos', 'tan'].forEach(function (f) { b.body.querySelector('[data-k="' + f + '"]').textContent = c.inv ? f + '⁻¹' : f; });
    }
    function press(k) {
      if (k === 'deg') { c.deg = !c.deg; LS.set('dnep-board-calc-deg', c.deg); if (c.done) { c.done = false; press('='); return; } show(); return; }
      if (k === 'inv') { c.inv = !c.inv; show(); return; }
      if (k === 'ac') { c.tk = []; c.done = false; c.err = ''; show(); return; }
      if (k === 'del') { if (c.done) { c.done = false; c.err = ''; } else c.tk.pop(); c.err = ''; show(); return; }
      if (k === '=') {
        if (!c.tk.length) return;
        try { c.ans = CALC.evaluate(c.tk.join(''), { deg: c.deg, ans: c.ans }); c.err = ''; c.done = true; }
        catch (e) { c.err = e.message; c.done = false; }
        show(); return;
      }
      var t = k;
      if (k === 'sin' || k === 'cos' || k === 'tan') { t = k + (c.inv ? '⁻¹' : '') + '('; c.inv = false; }
      if (c.done) {
        // after an answer: an operator carries on from it, anything else starts afresh
        c.tk = /^(\+|−|×|÷|\^\(|²|³|×10\^\()$/.test(t) ? ['Ans'] : [];
        c.done = false;
      }
      c.err = ''; c.tk.push(t); show();
    }
    function size() {
      var w = b.body.clientWidth, h = b.body.clientHeight, u = Math.min(w / 5.2, h / 9.5);
      b.body.querySelector('.ca').style.cssText = '--ck:' + Math.max(14, Math.min(34, u * 0.36)) + 'px;--cx:' + Math.max(15, Math.min(36, u * 0.36)) + 'px;--cr:' + Math.max(24, Math.min(64, u * 0.6)) + 'px';
    }
    b.body.addEventListener('click', function (e) { var x = e.target.closest('[data-k]'); if (x) press(x.dataset.k); });
    b.body.addEventListener('pointerdown', function (e) { if (e.target.closest('[data-k]')) { e.preventDefault(); b.el.focus({ preventScroll: true }); } });   // the box keeps the keys
    show(); size();
    var grab = function () { try { b.el.focus({ preventScroll: true }); } catch (e) { /* */ } };
    grab(); setTimeout(grab, 0);   // the keyboard types into the calculator at once
  }

  /* ------------------------------------------------------------------ QR code: byte mode, error correction M, versions 1–10 */
  var QR = (function () {
    var EXP = [], LOG = [];
    (function () { var x = 1; for (var i = 0; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 0x100) x ^= 0x11D; } for (i = 255; i < 512; i++) EXP[i] = EXP[i - 255]; })();
    var mul = function (a, b) { return a && b ? EXP[LOG[a] + LOG[b]] : 0; };
    function gen(n) { var g = [1]; for (var i = 0; i < n; i++) { var ng = []; for (var j = 0; j <= g.length; j++) ng.push(0); for (j = 0; j < g.length; j++) { ng[j] ^= g[j]; ng[j + 1] ^= mul(g[j], EXP[i]); } g = ng; } return g; }
    function ecc(data, n) { var g = gen(n), r = []; for (var i = 0; i < n; i++) r.push(0); data.forEach(function (d) { var f = d ^ r.shift(); r.push(0); for (var j = 0; j < n; j++) r[j] ^= mul(g[j + 1], f); }); return r; }
    // per version, level M: error correction codewords per block, and [blocks, data codewords] groups
    var M = { 1: [10, [[1, 16]]], 2: [16, [[1, 28]]], 3: [26, [[1, 44]]], 4: [18, [[2, 32]]], 5: [24, [[2, 43]]], 6: [16, [[4, 27]]], 7: [18, [[4, 31]]],
      8: [22, [[2, 38], [2, 39]]], 9: [22, [[3, 36], [2, 37]]], 10: [26, [[4, 43], [1, 44]]] };
    var ALIGN = { 1: [], 2: [6, 18], 3: [6, 22], 4: [6, 26], 5: [6, 30], 6: [6, 34], 7: [6, 22, 38], 8: [6, 24, 42], 9: [6, 26, 46], 10: [6, 28, 50] };
    function utf8(s) {
      if (W.TextEncoder) return Array.prototype.slice.call(new TextEncoder().encode(s));
      var u = unescape(encodeURIComponent(s)), a = []; for (var i = 0; i < u.length; i++) a.push(u.charCodeAt(i)); return a;
    }
    function encode(text) {
      var bytes = utf8(text), v, cap;
      for (v = 1; v <= 10; v++) {
        cap = M[v][1].reduce(function (a, g) { return a + g[0] * g[1]; }, 0);
        if (4 + (v < 10 ? 8 : 16) + 8 * bytes.length <= cap * 8) break;
      }
      if (v > 10) return null;   // too long for version 10
      var bits = [], put = function (val, len) { for (var i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1); };
      put(4, 4); put(bytes.length, v < 10 ? 8 : 16); bytes.forEach(function (x) { put(x, 8); });
      put(0, Math.min(4, cap * 8 - bits.length));
      while (bits.length % 8) bits.push(0);
      var data = []; for (var i = 0; i < bits.length; i += 8) { var by = 0; for (var j = 0; j < 8; j++) by = (by << 1) | bits[i + j]; data.push(by); }
      for (var pad = 0xEC; data.length < cap; pad ^= 0xEC ^ 0x11) data.push(pad);
      // blocks, their error correction, interleaved
      var blocks = [], at = 0, ne = M[v][0];
      M[v][1].forEach(function (g) { for (var k = 0; k < g[0]; k++) { var d = data.slice(at, at + g[1]); at += g[1]; blocks.push({ d: d, e: ecc(d, ne) }); } });
      var cw = [], maxd = Math.max.apply(null, blocks.map(function (b) { return b.d.length; }));
      for (i = 0; i < maxd; i++) blocks.forEach(function (b) { if (i < b.d.length) cw.push(b.d[i]); });
      for (i = 0; i < ne; i++) blocks.forEach(function (b) { cw.push(b.e[i]); });
      // the matrix
      var n = 17 + 4 * v, mod = [], fun = [];
      for (i = 0; i < n; i++) { mod.push([]); fun.push([]); for (j = 0; j < n; j++) { mod[i].push(false); fun[i].push(false); } }
      var setF = function (x, y, dark) { mod[y][x] = dark; fun[y][x] = true; };
      for (i = 0; i < n; i++) { setF(6, i, i % 2 === 0); setF(i, 6, i % 2 === 0); }
      [[3, 3], [n - 4, 3], [3, n - 4]].forEach(function (c) {
        for (var dy = -4; dy <= 4; dy++) for (var dx = -4; dx <= 4; dx++) {
          var x = c[0] + dx, y = c[1] + dy, dist = Math.max(Math.abs(dx), Math.abs(dy));
          if (x >= 0 && x < n && y >= 0 && y < n) setF(x, y, dist !== 2 && dist !== 4);
        }
      });
      var al = ALIGN[v], last = al.length - 1;
      al.forEach(function (ay, ai) {
        al.forEach(function (ax, aj) {
          if ((ai === 0 && aj === 0) || (ai === 0 && aj === last) || (ai === last && aj === 0)) return;
          for (var dy = -2; dy <= 2; dy++) for (var dx = -2; dx <= 2; dx++) setF(ax + dx, ay + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
        });
      });
      formatBits(0);   // reserve
      if (v >= 7) {
        var rem = v; for (i = 0; i < 12; i++) rem = (rem << 1) ^ ((rem >>> 11) * 0x1F25);
        var vb = (v << 12) | rem;
        for (i = 0; i < 18; i++) { var bt = ((vb >>> i) & 1) === 1, a = n - 11 + (i % 3), bb = Math.floor(i / 3); setF(a, bb, bt); setF(bb, a, bt); }
      }
      function formatBits(mask) {
        var d = (0 << 3) | mask, r = d;   // level M = 00
        for (var q = 0; q < 10; q++) r = (r << 1) ^ ((r >>> 9) * 0x537);
        var fb = ((d << 10) | r) ^ 0x5412, bit = function (k) { return ((fb >>> k) & 1) === 1; };
        for (q = 0; q <= 5; q++) setF(8, q, bit(q));
        setF(8, 7, bit(6)); setF(8, 8, bit(7)); setF(7, 8, bit(8));
        for (q = 9; q < 15; q++) setF(14 - q, 8, bit(q));
        for (q = 0; q < 8; q++) setF(n - 1 - q, 8, bit(q));
        for (q = 8; q < 15; q++) setF(8, n - 15 + q, bit(q));
        setF(8, n - 8, true);
      }
      // the codewords, in the zigzag
      var bi = 0, total = cw.length * 8;
      for (var right = n - 1; right >= 1; right -= 2) {
        if (right === 6) right = 5;
        for (var vert = 0; vert < n; vert++) for (j = 0; j < 2; j++) {
          var x = right - j, up = ((right + 1) & 2) === 0, y = up ? n - 1 - vert : vert;
          if (!fun[y][x] && bi < total) { mod[y][x] = ((cw[bi >>> 3] >>> (7 - (bi & 7))) & 1) === 1; bi++; }
        }
      }
      var MASK = [
        function (x, y) { return (x + y) % 2 === 0; }, function (x, y) { return y % 2 === 0; }, function (x) { return x % 3 === 0; },
        function (x, y) { return (x + y) % 3 === 0; }, function (x, y) { return (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0; },
        function (x, y) { return x * y % 2 + x * y % 3 === 0; }, function (x, y) { return (x * y % 2 + x * y % 3) % 2 === 0; },
        function (x, y) { return ((x + y) % 2 + x * y % 3) % 2 === 0; }];
      var apply = function (m) { for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) if (!fun[y][x] && MASK[m](x, y)) mod[y][x] = !mod[y][x]; };
      var best = 0, bestScore = Infinity;
      for (var m = 0; m < 8; m++) { apply(m); formatBits(m); var sc = penalty(mod, n); if (sc < bestScore) { bestScore = sc; best = m; } apply(m); }
      apply(best); formatBits(best);
      return { size: n, version: v, mask: best, modules: mod };
    }
    function penalty(mod, n) {
      var s = 0, x, y, dark = 0;
      var line = function (get) {
        var run = 1, sc = 0, seq = [];
        for (var i = 0; i < n; i++) seq.push(get(i));
        for (i = 1; i <= n; i++) {
          if (i < n && seq[i] === seq[i - 1]) run++;
          else { if (run >= 5) sc += 3 + run - 5; run = 1; }
        }
        // finder-like 1:1:3:1:1 with four light on one side (light beyond the edge counts)
        var at = function (i) { return i >= 0 && i < n ? seq[i] : false; };
        for (i = -4; i < n; i++) {
          if (at(i + 4) && !at(i + 5) && at(i + 6) && at(i + 7) && at(i + 8) && !at(i + 9) && at(i + 10)) {
            if (!at(i) && !at(i + 1) && !at(i + 2) && !at(i + 3)) sc += 40;
            if (!at(i + 11) && !at(i + 12) && !at(i + 13) && !at(i + 14)) sc += 40;
          }
        }
        return sc;
      };
      for (y = 0; y < n; y++) s += line(function (i) { return mod[y][i]; });
      for (x = 0; x < n; x++) s += line(function (i) { return mod[i][x]; });
      for (y = 0; y < n - 1; y++) for (x = 0; x < n - 1; x++) { var c = mod[y][x]; if (c === mod[y][x + 1] && c === mod[y + 1][x] && c === mod[y + 1][x + 1]) s += 3; }
      for (y = 0; y < n; y++) for (x = 0; x < n; x++) if (mod[y][x]) dark++;
      s += Math.floor(Math.abs(dark * 20 - n * n * 10) / (n * n)) * 10;
      return s;
    }
    function svg(q, quiet) {
      quiet = quiet == null ? 4 : quiet;
      var d = '', N = q.size + quiet * 2;
      for (var y = 0; y < q.size; y++) for (var x = 0; x < q.size; x++) if (q.modules[y][x]) d += 'M' + (x + quiet) + ' ' + (y + quiet) + 'h1v1h-1z';
      return '<svg viewBox="0 0 ' + N + ' ' + N + '" shape-rendering="crispEdges" role="img" aria-label="QR code"><rect width="' + N + '" height="' + N + '" fill="#fff"/><path d="' + d + '" fill="#000"/></svg>';
    }
    return { encode: encode, svg: svg };
  })();

  function defaultLink() {
    // the board's own address when it was opened with a lesson or files (pupils can open the same files), else nothing
    return (Q.get('lesson') || Q.get('src')) ? location.href : '';
  }
  function openQr() {
    if (existing('qr')) return;
    var b = frame({ kind: 'qr', title: 'QR code', w: 480, h: 580, minW: 260, minH: 300 });
    var start = LS.get('dnep-board-qr-last', '') || defaultLink();
    b.body.innerHTML = '<div class="qr"><form class="qr-set"><input type="text" inputmode="url" autocomplete="off" spellcheck="false" aria-label="Link for the QR code" placeholder="Type or paste a link" value="' + esc(start) + '">' +
      '<button type="submit" class="cw-btn cw-go">Show</button></form><div class="qr-show"></div></div>';
    var inp = b.body.querySelector('input'), showEl = b.body.querySelector('.qr-show');
    function render() {
      var t = inp.value.trim();
      if (!t) { showEl.innerHTML = '<p class="cw-note">Type or paste a link above, then press Show. Pupils scan the code with a phone or tablet camera.</p>'; return; }
      var q = QR.encode(t);
      if (!q) { showEl.innerHTML = '<p class="qr-msg">That link is too long for a QR code here (up to about 200 letters). Try a shorter link.</p>'; return; }
      LS.set('dnep-board-qr-last', t);
      showEl.innerHTML = QR.svg(q) + '<div class="qr-link" title="' + esc(t) + '">' + esc(t) + '</div>';
    }
    b.body.querySelector('form').addEventListener('submit', function (e) { e.preventDefault(); render(); });
    render();
    if (!start) setTimeout(function () { inp.focus(); }, 0);
  }

  /* ------------------------------------------------------------------ the panel */
  var panel = null, anchor = null;
  var OPEN = { traffic: openTraffic, symbols: function () { openSymbols(); }, noise: openNoise, groups: openGroups, dice: openDice, spinner: openSpinner, calc: openCalc, qr: openQr };
  function panelHtml() {
    var own = ownSigns(), openN = Object.keys(boxes).length;
    return '<div class="cp-head"><h2>Classroom</h2><button type="button" class="cp-x" data-cp="close" aria-label="Close the classroom panel">×</button></div><div class="cp-body">' +
      '<h3>Signs</h3><div class="cp-signs">' + SIGNS.map(function (s, i) { return '<button type="button" class="opt" data-sign="' + i + '" style="--sc:' + s.c + '">' + esc(s.t) + '</button>'; }).join('') +
      own.map(function (t, i) { return '<div class="cp-own"><button type="button" class="opt" data-own="' + i + '">' + esc(t) + '</button><button type="button" class="cp-forget" data-forget="' + i + '" aria-label="Forget the sign ' + esc(t) + '">×</button></div>'; }).join('') + '</div>' +
      '<form class="cp-type"><input class="cp-in" maxlength="60" aria-label="Your own sign" placeholder="Type your own sign"><button type="submit" class="opt">Show</button></form>' +
      '<h3>On the board</h3><div class="cp-tools">' + TOOLS.map(function (t) {
        return '<button type="button" class="opt' + (boxes[t[0]] ? ' on' : '') + '" data-tool="' + t[0] + '"><svg viewBox="0 0 24 24" aria-hidden="true">' + TOOLIC[t[0]] + '</svg>' + esc(t[1]) + '</button>';
      }).join('') + '</div>' +
      '<p class="tray-note">These float over the page: drag the title bar to move one, its corner to resize it. They are not saved with the board.' +
      (openN ? ' <button type="button" class="textlink" data-cp="closeall">Close all ' + openN + '</button>' : '') + '</p></div>';
  }
  function syncPanel() { if (panel && !panel.hidden && !panel.contains(D.activeElement)) { panel.innerHTML = panelHtml(); place(); } }
  function place() {
    if (!panel || panel.hidden) return;
    var Wd = W.innerWidth, H = W.innerHeight, tw = panel.offsetWidth, th = panel.offsetHeight, x, y;
    var app = D.getElementById('app'), dock = app ? app.className.replace(/.*dock-(\w+).*/, '$1') : 'bottom';
    var r = anchor && anchor.getBoundingClientRect ? anchor.getBoundingClientRect() : { left: 8, right: 8, top: H - 60, bottom: H, width: 0 };
    if (dock === 'left') { x = r.right + 6; y = r.top - th / 2; }
    else if (dock === 'right') { x = r.left - tw - 6; y = r.top - th / 2; }
    else { x = r.left + r.width / 2 - tw / 2; y = r.top - th - 6; }
    x = Math.max(8, Math.min(Wd - tw - 8, x)); y = Math.max(8, Math.min(H - th - 8, y));
    panel.style.left = Math.round(x) + 'px'; panel.style.top = Math.round(y) + 'px';
  }
  function build() {
    ensureCss();
    panel = D.createElement('div'); panel.id = 'cpanel'; panel.hidden = true;
    panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'Classroom tools');
    D.body.appendChild(panel);
    panel.addEventListener('click', function (e) {
      var x = e.target.closest('button'); if (!x) return;
      if (x.dataset.cp === 'close') { close(); if (anchor) anchor.focus(); return; }
      if (x.dataset.cp === 'closeall') { Object.keys(boxes).forEach(function (k) { boxes[k].close(); }); panel.innerHTML = panelHtml(); place(); return; }
      if (x.dataset.sign != null) { close(); showSign(SIGNS[+x.dataset.sign]); return; }
      if (x.dataset.own != null) { var t = ownSigns()[+x.dataset.own]; if (t) { keepSign(t); close(); showSign({ t: t, k: 'own', c: '#E0B23E' }); } return; }
      if (x.dataset.forget != null) { forgetSign(ownSigns()[+x.dataset.forget]); panel.innerHTML = panelHtml(); place(); return; }
      if (x.dataset.tool) { close(); OPEN[x.dataset.tool](); }
    });
    panel.addEventListener('submit', function (e) {
      e.preventDefault();
      var inp = panel.querySelector('.cp-in'), t = inp.value.trim().replace(/\s+/g, ' ');
      if (!t) { inp.focus(); return; }
      keepSign(t); close(); showSign({ t: t, k: 'own', c: '#E0B23E' });
    });
    panel.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); if (anchor) anchor.focus(); return; }
      e.stopPropagation();   // typing a sign must not pick board tools
    });
    // close on a tap anywhere else (the toolbar's other buttons included), but not on our own button
    D.addEventListener('pointerdown', function (e) {
      if (!panel || panel.hidden || panel.contains(e.target)) return;
      if (e.target.closest && e.target.closest('#toolbar [data-b="class"]')) return;
      close();
    }, true);
    W.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && panel && !panel.hidden) { close(); e.stopImmediatePropagation(); e.preventDefault(); if (anchor && anchor.focus) anchor.focus(); }
    }, true);
    W.addEventListener('resize', place);
  }
  function open(btn) {
    if (!panel) build();
    anchor = btn || anchor || D.querySelector('#toolbar [data-b="class"]');
    if (B.closeTrays) B.closeTrays();
    ['DNEPBoardMaths', 'DNEPBoardInstruments'].forEach(function (m) { var o = W[m]; if (o && typeof o.close === 'function') { try { o.close(); } catch (e) { /* their panel */ } } });
    panel.innerHTML = panelHtml(); panel.hidden = false; place();
    if (anchor && anchor.setAttribute) anchor.setAttribute('aria-pressed', 'true');
    var f = panel.querySelector('[data-sign]'); if (f) f.focus({ preventScroll: true });
  }
  function close() {
    if (!panel || panel.hidden) return;
    if (D.activeElement && panel.contains(D.activeElement)) D.activeElement.blur();
    panel.hidden = true;
    if (anchor && anchor.setAttribute) anchor.setAttribute('aria-pressed', 'false');
  }

  W.DNEPBoardClassroom = {
    toggle: function (btn) { if (panel && !panel.hidden) close(); else open(btn); },
    open: open, close: close,
    // the tools, for other files (e.g. "Show me" can use the QR encoder) and for tests
    sign: function (text) { showSign({ t: text, k: 'own', c: '#E0B23E' }); },
    tool: function (k) { if (OPEN[k]) OPEN[k](); },
    closeAll: function () { Object.keys(boxes).forEach(function (k) { boxes[k].close(); }); },
    qr: QR, calc: CALC, groups: makeGroups, spinnerParts: spinnerParts
  };
})();
