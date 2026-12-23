/* Prime Crush leaderboard: when a game ends the player picks three letters, arcade style, and the score goes on a board
 * shared by everyone (apps/api/src/game-scores.ts). It is also kept on this device, so it still works with no internet.
 * The game itself (prime-crush.js) is a built file; it calls the three functions at the bottom.
 * This same file is used by the Core Maths compendium's copy: keep the two the same. */
(() => {
  const KEY = 'dnep_prime_epoch_leaderboard_v1', MINE = 'dnep_prime_crush_letters';
  const API = (location.hostname === 'edgarpoels.github.io' ? 'https://dnep.co.uk' : '') + '/game-scores/prime-crush';
  const TIER = { support: 'Support', core: 'Core', stretch: 'Stretch' };
  const read = (k, or) => { try { return JSON.parse(localStorage.getItem(k)) ?? or; } catch { return or; } };
  const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage is off: the shared board still works */ } };
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const button = (cls, text, onclick) => { const b = el('button', cls, text); b.type = 'button'; b.onclick = onclick; return b; };
  // scores saved before 23 Dec 2026 could hold a longer name: only its first three letters are ever shown
  const three = (s) => (String(s ?? '').toUpperCase().replace(/[^A-Z]/g, '') + '---').slice(0, 3);
  const newId = () => crypto.randomUUID ? crypto.randomUUID()
    : [...crypto.getRandomValues(new Uint8Array(16))].map((b) => b.toString(16).padStart(2, '0')).join('').replace(/^(.{8})(.{4})(.{4})(.{4})/, '$1-$2-$3-$4-');

  let letters = read(MINE, 'AAA'); if (!/^[A-Z]{3}$/.test(letters)) letters = 'AAA';
  let run = null;               // the finished game on screen: { id, game, stars, saved, rank, note }
  let shown = null, tab = 'week';

  async function call(init) {
    const stop = new AbortController(), t = setTimeout(() => stop.abort(), 8000);
    try {
      const r = await fetch(API, { ...init, signal: stop.signal }), data = await r.json().catch(() => null);
      if (r.ok && data && Array.isArray(data.all)) return data;
      const e = new Error(data?.error || 'offline'); e.said = r.status >= 400 && r.status < 500 && r.status !== 404 && !!data?.error; throw e;
    } finally { clearTimeout(t); }
  }

  const deviceRows = () => read(KEY, []).map((x) => ({
    id: x.id, initials: three(x.name), score: +x.score || 0, stars: Math.min(3, +x.stars || 0),
    level: +(String(x.level).match(/\d+/) || [1])[0], tier: x.tier
  }));
  function keepHere(r) {
    const rows = read(KEY, []).filter((x) => x.id !== r.id);
    rows.push({ id: r.id, name: letters, level: `L${r.game.level.id} ${r.game.level.name}`, tier: r.game.difficultyId, score: r.game.score, stars: r.stars, combo: Math.max(1, r.game.bestCombo) });
    write(KEY, rows.sort((a, b) => b.score - a.score).slice(0, 10));
  }

  function table(rows, mineId) {
    const t = el('table', 'lb-table lb-arcade'), head = t.createTHead().insertRow(), body = t.createTBody();
    for (const h of ['', 'Player', 'Score', 'Level', 'Stars']) head.append(el('th', '', h));
    rows.forEach((r, i) => {
      const tr = body.insertRow(); if (r.id && r.id === mineId) tr.className = 'lb-me';
      tr.append(el('td', 'lb-rank', i + 1), el('td', 'lb-letters', r.initials), el('td', 'lb-score', r.score.toLocaleString('en-GB')),
        el('td', '', r.level + (TIER[r.tier] ? ' · ' + TIER[r.tier] : '')), el('td', 'lb-stars', '★'.repeat(r.stars) + '☆'.repeat(3 - r.stars)));
    });
    return t;
  }

  /* The three letters: tap the arrows, or type them on a keyboard. */
  function entry(box) {
    const wrap = el('div', 'lb-entry'), row = el('div', 'lb-reels'), say = el('p', 'lb-say'), reels = [];
    say.setAttribute('role', 'status');
    let l = [...letters];
    const save = button('cta-btn lb-save', 'Save my score', send);
    const set = (i, ch) => {
      l[i] = ch; reels[i].textContent = ch; reels[i].setAttribute('aria-valuetext', ch); reels[i].setAttribute('aria-valuenow', ch.charCodeAt(0) - 64);
    };
    const step = (i, by) => set(i, String.fromCharCode(65 + (l[i].charCodeAt(0) - 65 + by + 26) % 26));
    for (let i = 0; i < 3; i++) {
      const col = el('div', 'lb-reel'), face = el('div', 'lb-letter');
      const up = button('lb-arrow', '▲', () => step(i, -1)), down = button('lb-arrow', '▼', () => step(i, 1));
      up.setAttribute('aria-label', `Letter ${i + 1}: previous`); down.setAttribute('aria-label', `Letter ${i + 1}: next`);
      face.tabIndex = 0; face.setAttribute('role', 'spinbutton'); face.setAttribute('aria-label', `Letter ${i + 1} of 3`);
      face.setAttribute('aria-valuemin', 1); face.setAttribute('aria-valuemax', 26);
      reels.push(face); set(i, l[i]);
      col.append(up, face, down); row.append(col);
    }
    wrap.addEventListener('keydown', (e) => {
      e.stopPropagation();                                              // or A, D, P and the arrows would drive the game too
      const i = reels.indexOf(e.target); if (i < 0 || e.ctrlKey || e.metaKey || e.altKey) return;
      if (/^[a-z]$/i.test(e.key)) { set(i, e.key.toUpperCase()); (reels[i + 1] || save).focus(); }
      else if (e.key === 'ArrowUp') step(i, -1); else if (e.key === 'ArrowDown') step(i, 1);
      else if (e.key === 'ArrowLeft' || e.key === 'Backspace') (reels[i - 1] || reels[0]).focus();
      else if (e.key === 'ArrowRight') (reels[i + 1] || save).focus();
      else if (e.key === 'Enter') send(); else return;
      e.preventDefault();
    });
    async function send() {
      const r = run; if (!r || save.disabled) return;
      letters = l.join(''); write(MINE, letters);
      save.disabled = true; save.textContent = 'Saving…'; say.textContent = '';
      try {
        const got = await call({ method: 'POST', headers: { 'Content-Type': 'application/json', 'X-DNEP': '1' },
          body: JSON.stringify({ id: r.id, initials: letters, score: r.game.score, level: r.game.level.id, tier: r.game.difficultyId, stars: r.stars }) });
        shown = got; r.rank = got.rank;
      } catch (e) {
        if (e.said) { save.disabled = false; save.textContent = 'Save my score'; say.textContent = e.message; return; }
        r.note = 'No connection to the shared board, so this score is saved on this device only.';
      }
      r.saved = true; keepHere(r);
      if (run === r && box.isConnected) result(box);
    }
    wrap.append(el('p', 'lb-ask', 'Pick your three letters'), row, save, say);
    return wrap;
  }

  function result(box) {
    box.replaceChildren();
    if (!run) return;
    if (!run.saved) { box.append(entry(box)); return; }
    const said = el('p', 'lb-done', run.rank ? `${letters}, you are number ${run.rank.week.toLocaleString('en-GB')} this week.` : run.note);
    said.setAttribute('role', 'status'); box.append(said);
    const rows = run.rank ? shown.week : deviceRows();
    if (rows.length) box.append(table(rows.slice(0, 5), run.id));
  }

  window.PrimeBoard = {
    /** A new game has started. */
    playing() { run = null; },
    /** The game is over, won or lost: put the letters, or the result once saved, into the box. */
    finished(box, game, stars) {
      if (!box || !(game.score > 0)) return;
      run ??= { id: newId(), game, stars, saved: false };
      result(box);
    },
    /** The Leaderboard button's window. */
    open(root, back) {
      const card = el('div', 'modal-card'), tabs = el('div', 'lb-tabs'), body = el('div', 'lb-body');
      let failed = false;
      const draw = () => {
        for (const b of tabs.children) b.setAttribute('aria-pressed', b.dataset.tab === tab);
        const rows = tab === 'device' ? deviceRows() : shown?.[tab];
        if (rows?.length) body.replaceChildren(table(rows, run?.id));
        else body.replaceChildren(el('p', 'lb-empty', rows ? 'No scores yet. Finish a game to be the first.'
          : failed ? 'The shared board can’t be reached just now. “This device” still works.' : 'Loading scores…'));
      };
      for (const [id, text] of [['week', 'This week'], ['all', 'All time'], ['device', 'This device']]) {
        const b = button('lb-tab', text, () => { tab = id; draw(); }); b.dataset.tab = id; tabs.append(b);
      }
      card.append(el('h2', 'modal-title', '🏆 Leaderboard'), el('p', 'modal-sub', 'The ten best scores from everyone who plays.'), tabs, body, button('cta-btn', 'Back', back));
      root.replaceChildren(card); draw();
      call().then((d) => { shown = d; }, () => { failed = true; }).then(() => { if (card.isConnected) draw(); });
    }
  };
})();
