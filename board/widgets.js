/* The board's timer (7 Dec 2026, DNEP Board stage 1). One panel with three ways to time: a countdown (quick 30 s, 1, 2,
 * 3, 5, 10 and 15 minutes, and − / + to change it, even while it runs), a sand timer (an hourglass that drains over the
 * same time, for pupils who read a picture better than digits) and a stopwatch. While teaching it folds to a small box
 * in a corner that can be dragged anywhere. At the end the digits say "Time’s up" and a short chime plays (WebAudio,
 * no file), unless the sound is off; the choice is remembered in this browser. Digits are big enough for the back row.
 *   <script src="widgets.js"></script>
 *   const t = DNEPBoardWidgets.timer(hostElement)   // host: the board's stage (default: the page)
 *   t.close(); t.small(true|false); t.start(seconds)
 * Keys while the big panel is open: Space starts or pauses, R resets, Esc closes the panel (a running timer keeps going
 * in the corner). In the corner box the same keys work when it has the focus. Pointer Events, so touch, pen and mouse.
 * Nothing is sent anywhere. */
(function () {
  'use strict';
  if (window.DNEPBoardWidgets) return;
  var W = window, D = document;
  var calm = function () { return !!(W.matchMedia && W.matchMedia('(prefers-reduced-motion: reduce)').matches); };
  var MUTE_KEY = 'dnep-board-timer-muted', MODE_KEY = 'dnep-board-timer-mode';
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) { /* not kept */ } }
  };

  var CSS =
    '.dbt { position: fixed; z-index: 2147482000; color: #E8EFE9; font: 16px/1.35 "IBM Plex Sans", "Fira Sans", "Segoe UI", system-ui, sans-serif; }' +
    '.dbt.dbt-in { position: absolute; }' +
    '.dbt *, .dbt *::before, .dbt *::after { box-sizing: border-box; }' +
    '.dbt button { font: inherit; font-weight: 600; min-height: 44px; min-width: 44px; padding: 0 14px; border-radius: 4px; border: 1px solid rgba(232,239,233,.45); background: transparent; color: #E8EFE9; cursor: pointer; touch-action: manipulation; }' +
    '.dbt button:hover { border-color: #E8EFE9; }' +
    '.dbt button:focus-visible { outline: 3px solid #E0B23E; outline-offset: 2px; }' +
    '.dbt button:disabled { opacity: .45; cursor: default; }' +
    '.dbt button.dbt-go { background: #E0B23E; border-color: #E0B23E; color: #2B2000; min-width: 120px; }' +
    '.dbt .dbt-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }' +
    /* the big panel */
    '.dbt-big { left: 50%; top: 50%; transform: translate(-50%, -50%); width: min(94vw, 1100px); max-height: 96vh; overflow: auto; background: #17201B; border: 1px solid #2F3D35; border-radius: 4px; padding: clamp(12px, 2vw, 28px); display: flex; flex-direction: column; gap: clamp(10px, 1.6vh, 20px); }' +
    '.dbt-in.dbt-big { width: min(94%, 1100px); max-height: 96%; }' +
    '.dbt-head { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }' +
    '.dbt-tabs { display: flex; gap: 4px; flex-wrap: wrap; margin-right: auto; }' +
    '.dbt-tabs button { border-color: transparent; border-bottom: 3px solid transparent; border-radius: 0; }' +
    '.dbt-tabs button[aria-selected="true"] { border-bottom-color: #E0B23E; color: #fff; }' +
    '.dbt-face { display: flex; align-items: center; justify-content: center; gap: clamp(12px, 3vw, 48px); min-height: 0; }' +
    '.dbt-digits { font: 700 clamp(72px, min(22vh, 17vw), 360px)/1 "IBM Plex Mono", "Fira Mono", ui-monospace, Menlo, Consolas, monospace; font-variant-numeric: tabular-nums; letter-spacing: -.02em; color: #fff; text-align: center; white-space: nowrap; }' +
    '.dbt-sand .dbt-digits { font-size: clamp(48px, min(12vh, 9vw), 200px); }' +
    '.dbt-glass { display: none; height: clamp(180px, 46vh, 760px); width: auto; flex: none; }' +
    '.dbt-sand .dbt-glass { display: block; }' +
    '.dbt-end .dbt-digits { color: #E0B23E; }' +
    '.dbt-end:not(.dbt-calm) .dbt-digits { animation: dbt-flash 1s steps(2, start) 4; }' +
    '@keyframes dbt-flash { to { visibility: hidden; } }' +
    '.dbt-quick, .dbt-adj, .dbt-ctl { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; }' +
    '.dbt-quick button[aria-pressed="true"] { background: rgba(224,178,62,.18); border-color: #E0B23E; }' +
    '.dbt-sw .dbt-quick, .dbt-sw .dbt-adj { display: none; }' +
    '.dbt-ctl button { min-height: 56px; font-size: 18px; }' +
    '.dbt-note { text-align: center; color: #A3B2A8; font-size: 14px; margin: 0; }' +
    /* the corner box */
    '.dbt-mini { right: 16px; top: 16px; background: #17201B; border: 1px solid #2F3D35; border-radius: 4px; padding: 6px 6px 6px 12px; display: flex; align-items: center; gap: 6px; touch-action: none; cursor: grab; user-select: none; -webkit-user-select: none; }' +
    '.dbt-mini.dbt-drag { cursor: grabbing; }' +
    '.dbt-mini .dbt-head, .dbt-mini .dbt-quick, .dbt-mini .dbt-adj, .dbt-mini .dbt-note, .dbt-mini .dbt-ctl [data-reset] { display: none; }' +
    '.dbt-mini .dbt-face { gap: 8px; }' +
    '.dbt-mini .dbt-digits, .dbt-mini.dbt-sand .dbt-digits { font-size: clamp(30px, 4.2vw, 72px); }' +
    '.dbt-mini .dbt-glass { height: clamp(44px, 6vw, 96px); }' +
    '.dbt-mini .dbt-ctl { flex-wrap: nowrap; gap: 4px; }' +
    '.dbt-mini .dbt-ctl button { min-height: 44px; font-size: 15px; min-width: 44px; padding: 0 10px; }' +
    '.dbt-mini .dbt-ctl .dbt-go { min-width: 0; }' +
    '.dbt-mini-only { display: none !important; } .dbt-mini .dbt-mini-only { display: inline-block !important; }' +
    '@media (max-width: 560px) { .dbt-big { padding: 12px; } .dbt-glass { height: 28vh; } }' +
    '@media print { .dbt { display: none !important; } }';
  function style() {
    if (D.getElementById('dnep-board-widgets-css')) return;
    var s = D.createElement('style'); s.id = 'dnep-board-widgets-css'; s.textContent = CSS; (D.head || D.documentElement).appendChild(s);
  }

  /* ------------------------------------------------------------------ the chime: three short notes, made here */
  var AC = null;
  function audio() {
    if (AC) return AC;
    var A = W.AudioContext || W.webkitAudioContext; if (!A) return null;
    try { AC = new A(); } catch (e) { AC = null; }
    return AC;
  }
  function chime() {
    var ac = audio(); if (!ac) return;
    try { if (ac.state === 'suspended') ac.resume(); } catch (e) { /* */ }
    var t = ac.currentTime + 0.05;
    [[880, 0], [1175, 0.32], [1568, 0.64], [880, 1.4], [1175, 1.72], [1568, 2.04]].forEach(function (n) {
      var o = ac.createOscillator(), g = ac.createGain();
      o.type = 'sine'; o.frequency.value = n[0];
      g.gain.setValueAtTime(0.0001, t + n[1]); g.gain.exponentialRampToValueAtTime(0.35, t + n[1] + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + n[1] + 0.6);
      o.connect(g); g.connect(ac.destination); o.start(t + n[1]); o.stop(t + n[1] + 0.65);
    });
  }

  /* ------------------------------------------------------------------ the hourglass */
  var GLASS = '<svg class="dbt-glass" viewBox="0 0 120 200" aria-hidden="true" focusable="false">' +
    '<defs><clipPath id="dbt-top"><path d="M16 16H104V30C104 58 67 80 63 100H57C53 80 16 58 16 30Z"/></clipPath>' +
    '<clipPath id="dbt-bot"><path d="M57 100H63C67 120 104 142 104 170V184H16V170C16 142 53 120 57 100Z"/></clipPath></defs>' +
    '<rect class="dbt-st" x="10" y="16" width="100" height="84" fill="#E0B23E" clip-path="url(#dbt-top)"/>' +
    '<rect class="dbt-sb" x="10" y="184" width="100" height="0" fill="#E0B23E" clip-path="url(#dbt-bot)"/>' +
    '<line class="dbt-stream" x1="60" y1="100" x2="60" y2="184" stroke="#E0B23E" stroke-width="2.5" stroke-dasharray="4 3"/>' +
    '<path d="M16 16H104V30C104 58 67 80 63 100C67 120 104 142 104 170V184H16V170C16 142 53 120 57 100C53 80 16 58 16 30Z" fill="none" stroke="#E8EFE9" stroke-width="3" stroke-linejoin="round"/>' +
    '<rect x="6" y="6" width="108" height="10" rx="2" fill="#E8EFE9"/><rect x="6" y="184" width="108" height="10" rx="2" fill="#E8EFE9"/></svg>';

  var QUICK = [[30, '30 s'], [60, '1 min'], [120, '2 min'], [180, '3 min'], [300, '5 min'], [600, '10 min'], [900, '15 min']];
  var current = null;

  function fmt(ms, tenths) {
    var neg = ms < 0; ms = Math.abs(ms);
    var s = tenths ? Math.floor(ms / 100) / 10 : Math.ceil(ms / 1000), h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = s % 60;
    var sec = tenths ? (r < 10 ? '0' : '') + r.toFixed(1) : ('0' + Math.floor(r)).slice(-2);
    return (neg ? '−' : '') + (h ? h + ':' + ('0' + m).slice(-2) : String(m)) + ':' + sec;
  }
  function spoken(ms) { var s = Math.ceil(ms / 1000), m = Math.floor(s / 60), r = s % 60; return (m ? m + (m === 1 ? ' minute' : ' minutes') : '') + (m && r ? ' ' : '') + (r || !m ? r + (r === 1 ? ' second' : ' seconds') : ''); }

  function timer(host, opts) {
    opts = opts || {}; style();
    if (current) { current.close(); }
    var inside = host && host.nodeType === 1 ? host : null;
    var el = D.createElement('div');
    el.className = 'dbt dbt-big' + (inside ? ' dbt-in' : '') + (calm() ? ' dbt-calm' : '');
    el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Timer');
    el.innerHTML =
      '<div class="dbt-head"><div class="dbt-tabs" role="tablist" aria-label="Kind of timer">' +
        '<button type="button" role="tab" data-mode="count">Countdown</button><button type="button" role="tab" data-mode="sand">Sand timer</button><button type="button" role="tab" data-mode="sw">Stopwatch</button></div>' +
        '<button type="button" data-mute aria-pressed="false">Sound on</button><button type="button" data-small title="Keep the timer small in a corner while you teach">Make small</button><button type="button" data-x>Close</button></div>' +
      '<div class="dbt-face">' + GLASS + '<div class="dbt-digits" role="timer" aria-label="Time left">5:00</div></div>' +
      '<div class="dbt-quick" role="group" aria-label="Quick times">' + QUICK.map(function (x) { return '<button type="button" data-q="' + x[0] + '" aria-pressed="false">' + x[1] + '</button>'; }).join('') + '</div>' +
      '<div class="dbt-adj" role="group" aria-label="Change the time"><button type="button" data-adj="-60">− 1 min</button><button type="button" data-adj="-10">− 10 s</button><button type="button" data-adj="10">+ 10 s</button><button type="button" data-adj="60">+ 1 min</button></div>' +
      '<div class="dbt-ctl"><button type="button" class="dbt-go" data-go>Start</button><button type="button" data-reset>Reset</button>' +
        '<button type="button" class="dbt-mini-only" data-big title="Make the timer big again">Big<span class="dbt-sr"> timer</span></button><button type="button" class="dbt-mini-only" data-x2 aria-label="Close the timer">×</button></div>' +
      '<p class="dbt-note">Space starts or pauses · R resets · Esc closes</p>' +
      '<div class="dbt-sr" role="status" aria-live="assertive"></div>';
    (inside || D.body).appendChild(el);
    var q = function (s) { return el.querySelector(s); }, qa = function (s) { return Array.prototype.slice.call(el.querySelectorAll(s)); };
    var digits = q('.dbt-digits'), goB = q('[data-go]'), live = q('[role=status]'), muteB = q('[data-mute]');
    var st = q('.dbt-st'), sb = q('.dbt-sb'), stream = q('.dbt-stream');
    var back = D.activeElement;

    // countdown and sand share one time; the stopwatch has its own
    var mode = ['count', 'sand', 'sw'].indexOf(store.get(MODE_KEY)) >= 0 ? store.get(MODE_KEY) : 'count';
    var total = 300000, left = 300000, endAt = 0, running = false, ended = false;
    var swBase = 0, swStart = 0, swRun = false;
    var muted = store.get(MUTE_KEY) === '1', small = false, closed = false, raf = 0, tick = 0, chosen = 300;

    function now() { return Date.now(); }
    function remaining() { return running ? endAt - now() : left; }
    function swTime() { return swBase + (swRun ? now() - swStart : 0); }
    function paint() {
      if (closed) return;
      if (mode === 'sw') { digits.textContent = fmt(swTime(), true); digits.setAttribute('aria-label', 'Stopwatch'); }
      else {
        var r = Math.max(0, remaining()); digits.textContent = ended ? 'Time’s up' : fmt(r);
        digits.setAttribute('aria-label', 'Time left');
        var f = total > 0 ? Math.max(0, Math.min(1, r / total)) : 0, topH = 84 * f, botH = 66 * (1 - f);
        st.setAttribute('y', String(100 - topH)); st.setAttribute('height', String(topH));
        sb.setAttribute('y', String(184 - botH)); sb.setAttribute('height', String(botH));
        stream.style.display = running && f > 0 ? '' : 'none';
        if (!calm()) stream.setAttribute('stroke-dashoffset', String(-(now() / 40) % 7));
      }
      var on = mode === 'sw' ? swRun : running;
      goB.textContent = on ? 'Pause' : (mode === 'sw' ? (swTime() ? 'Carry on' : 'Start') : (left < total && left > 0 && !ended ? 'Carry on' : 'Start'));
      goB.setAttribute('aria-label', goB.textContent + (mode === 'sw' ? ' the stopwatch' : ' the timer'));
    }
    function loop() {
      cancelAnimationFrame(raf); clearInterval(tick);
      if (!(running || swRun) || closed) { paint(); return; }
      // the frame loop draws smoothly; the interval keeps time when the tab is hidden and frames stop
      var step = function () { check(); paint(); if (running || swRun) raf = requestAnimationFrame(step); };
      raf = requestAnimationFrame(step); tick = setInterval(check, 250);
    }
    function check() {
      if (running && endAt - now() <= 0) {
        running = false; left = 0; ended = true; el.classList.add('dbt-end');
        live.textContent = 'Time’s up.';
        if (!muted) chime();
        loop();
      }
    }
    function setTime(sec) {
      ended = false; el.classList.remove('dbt-end');
      total = left = Math.max(1000, Math.min(99 * 60000, sec * 1000)); chosen = sec;
      if (running) endAt = now() + left;
      qa('[data-q]').forEach(function (b) { b.setAttribute('aria-pressed', String(+b.dataset.q === sec)); });
      paint();
    }
    function start() {
      if (mode === 'sw') { if (swRun) { swBase = swTime(); swRun = false; live.textContent = 'Stopwatch paused at ' + spoken(swBase); } else { swStart = now(); swRun = true; } audio(); loop(); return; }
      if (running) { left = Math.max(0, endAt - now()); running = false; live.textContent = 'Paused, ' + spoken(left) + ' left'; loop(); return; }
      if (ended || left <= 0) { ended = false; el.classList.remove('dbt-end'); left = total; }
      audio();   // a sound may only start after a tap: the chime's player is made now
      endAt = now() + left; running = true; live.textContent = ''; loop();
    }
    function reset() {
      if (mode === 'sw') { swRun = false; swBase = 0; loop(); return; }
      running = false; ended = false; el.classList.remove('dbt-end'); left = total; live.textContent = ''; loop();
    }
    function adjust(sec) {
      if (mode === 'sw') return;
      if (running) { endAt = Math.max(now() + 1000, endAt + sec * 1000); total = Math.max(total + sec * 1000, endAt - now()); }
      else {   // stopped or paused: the new time starts a fresh sand timer
        var v = ended ? 0 : left; ended = false; el.classList.remove('dbt-end');
        total = left = Math.max(1000, Math.min(99 * 60000, v + sec * 1000));
      }
      qa('[data-q]').forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
      paint();
    }
    function setMode(m) {
      mode = m; store.set(MODE_KEY, m);
      el.classList.toggle('dbt-sand', m === 'sand'); el.classList.toggle('dbt-sw', m === 'sw');
      el.classList.toggle('dbt-end', ended && m !== 'sw');   // "Time’s up" belongs to the countdown, not the stopwatch
      qa('[role=tab]').forEach(function (b) { var on = b.dataset.mode === m; b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; });
      loop();
    }
    function setMute(m) { muted = m; store.set(MUTE_KEY, m ? '1' : '0'); muteB.textContent = m ? 'Sound off' : 'Sound on'; muteB.setAttribute('aria-pressed', String(m)); muteB.setAttribute('aria-label', m ? 'Sound is off. Turn the end sound on' : 'Sound is on. Turn the end sound off'); }

    /* ---- small in a corner, and dragged */
    var pos = null;
    function setSmall(on) {
      small = !!on;
      el.classList.toggle('dbt-mini', small); el.classList.toggle('dbt-big', !small);
      el.setAttribute('aria-label', small ? 'Timer, small' : 'Timer');
      if (small) { el.tabIndex = 0; if (pos) place(pos.x, pos.y); }
      else { el.removeAttribute('tabindex'); el.style.left = el.style.top = el.style.right = el.style.bottom = ''; }
      var f = small ? q('[data-big]') : q('[data-small]'); if (f) f.focus();
    }
    function bounds() { return inside ? inside.getBoundingClientRect() : { left: 0, top: 0, width: W.innerWidth, height: W.innerHeight }; }
    function place(x, y) {
      var b = bounds(), r = el.getBoundingClientRect();
      x = Math.max(0, Math.min(b.width - r.width, x)); y = Math.max(0, Math.min(b.height - r.height, y));
      pos = { x: x, y: y }; el.style.right = 'auto'; el.style.bottom = 'auto'; el.style.left = x + 'px'; el.style.top = y + 'px';
    }
    var drag = null;
    el.addEventListener('pointerdown', function (e) {
      if (!small || e.target.closest('button')) return;
      var b = bounds(), r = el.getBoundingClientRect();
      drag = { id: e.pointerId, dx: e.clientX - r.left, dy: e.clientY - r.top, bl: b.left, bt: b.top, moved: false };
      try { el.setPointerCapture(e.pointerId); } catch (err) { /* */ }
      el.classList.add('dbt-drag'); e.preventDefault();
    });
    el.addEventListener('pointermove', function (e) {
      if (!drag || e.pointerId !== drag.id) return;
      drag.moved = true; place(e.clientX - drag.bl - drag.dx, e.clientY - drag.bt - drag.dy);
    });
    var endDrag = function (e) { if (!drag || e.pointerId !== drag.id) return; el.classList.remove('dbt-drag'); drag = null; };
    el.addEventListener('pointerup', endDrag); el.addEventListener('pointercancel', endDrag);
    el.addEventListener('dblclick', function (e) { if (small && !e.target.closest('button')) setSmall(false); });

    /* ---- keys */
    function typing(t) { return t && (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable); }
    function key(e) {
      if (closed || e.ctrlKey || e.metaKey || e.altKey || typing(e.target)) return;
      if (small && !el.contains(D.activeElement)) return;           // in the corner, the board's own keys win
      var k = e.key;
      if (k === ' ' || k === 'Spacebar') { /* Space is always start or pause, even on another button of the timer (Enter presses that button) */ e.preventDefault(); e.stopPropagation(); start(); }
      else if (k === 'r' || k === 'R') { e.preventDefault(); e.stopPropagation(); reset(); }
      else if (k === 'Escape') { e.preventDefault(); e.stopPropagation(); if (small) { el.blur(); return; } if (running || swRun) setSmall(true); else close(); }
      else if ((k === 'ArrowLeft' || k === 'ArrowRight') && e.target.getAttribute && e.target.getAttribute('role') === 'tab') {
        var tabs = qa('[role=tab]'), i = tabs.indexOf(e.target), n = tabs[(i + (k === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
        e.preventDefault(); e.stopPropagation(); n.click(); n.focus();
      }
    }
    function close() {
      if (closed) return; closed = true; cancelAnimationFrame(raf); clearInterval(tick);
      D.removeEventListener('keydown', key, true); el.remove(); if (current && current.el === el) current = null;
      try { if (back && back.focus && D.contains(back)) back.focus(); } catch (e) { /* */ }
      if (opts.onClose) { try { opts.onClose(); } catch (err) { console.warn('[board timer] onClose', err); } }
    }

    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !el.contains(b)) return;
      if (b.dataset.mode) setMode(b.dataset.mode);
      else if (b.dataset.q) { setTime(+b.dataset.q); if (!running) start(); }
      else if (b.dataset.adj) adjust(+b.dataset.adj);
      else if (b.hasAttribute('data-go')) start();
      else if (b.hasAttribute('data-reset')) reset();
      else if (b.hasAttribute('data-mute')) setMute(!muted);
      else if (b.hasAttribute('data-small')) setSmall(true);
      else if (b.hasAttribute('data-big')) setSmall(false);
      else if (b.hasAttribute('data-x') || b.hasAttribute('data-x2')) close();
    });
    D.addEventListener('keydown', key, true);
    setMute(muted); setMode(mode); setTime(chosen); running = false; left = total; paint();
    if (opts.small) setSmall(true); else goB.focus();
    current = {
      el: el, close: close, small: setSmall,
      start: function (sec) { if (mode === 'sw') setMode('count'); setTime(sec || chosen); running = false; left = total; start(); },
      get running() { return running || swRun; }
    };
    return current;
  }

  W.DNEPBoardWidgets = { timer: timer, close: function () { if (current) current.close(); } };
})();
