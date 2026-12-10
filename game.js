/* game.js — Christmas Grid Game (Mr Pohl's Core Maths Compendium)
 * A live class game with no account and no server of ours: the teacher's browser runs the game (class Game, saved in
 * localStorage) and students' browsers talk to it peer-to-peer through PeerJS (vendor-peerjs.min.js). The public PeerJS
 * service is used only so the devices can find each other. ?ps=host:port points at a private PeerJS server for testing.
 * First part: the game and its rules. Second part: the screens (teacher or student first, then host, lobby, play, end). */
const COLS = 'ABCDEFG', REFS = [];
for (let r = 1; r <= 7; r++) for (const c of COLS) REFS.push(c + r);
const SPECIALS = ['thief', 'hug', 'swap', 'scrooge', 'turkey', 'jumper', 'ice', 'bomb', 'doves', 'bank'];
const MONEY = [[5000, 1], [3000, 3], [1000, 10], [200, 25]];
const BAG = [...SPECIALS, ...MONEY.flatMap(([v, n]) => Array(n).fill('m' + v))];   // 49 items
const TARGETED = { thief: 1, hug: 1, swap: 1, scrooge: 1 };
const ACTION_SECONDS = 25;
const BAD = /(fuck|shit|cunt|bitch|dick|piss|wank|twat|bastard|slag|nigg|fag|porn|sex|cock|arse|tits)/i;

function validGrid(g) {
  if (!g || typeof g !== 'object') return false;
  const ks = Object.keys(g); if (ks.length !== 49 || !ks.every(k => REFS.includes(k))) return false;
  const a = Object.values(g).slice().sort(), b = BAG.slice().sort();
  return a.every((x, i) => x === b[i]);
}
function randomGrid() {
  const bag = BAG.slice();
  for (let i = bag.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [bag[i], bag[j]] = [bag[j], bag[i]]; }
  return Object.fromEntries(REFS.map((r, i) => [r, bag[i]]));
}
const rid = (n = 16) => [...crypto.getRandomValues(new Uint8Array(n))].map(b => b.toString(16).padStart(2, '0')).join('');
class Game {
  constructor(code, local) { this.socks = new Map(); this.timers = {}; this.local = local;
    let saved = null; try { saved = JSON.parse(localStorage.getItem('xg-game-' + code)); } catch (e) {}
    this.g = saved && Date.now() - saved.created < 6 * 3600e3 ? saved : { code, created: Date.now(), phase: 'lobby', players: {}, called: [], chosen: [], feed: [], pending: {}, chooser: null, last: null };
    this.g.events = this.g.events || []; this.g.rounds = this.g.rounds || []; this.g.evn = this.g.evn || 0;   // records for the scenes: older saved games have none
    for (const p of Object.values(this.g.players)) p.on = false;
    for (const pid of Object.keys(this.g.pending)) this.timers[pid] = setTimeout(() => { if (this.g.pending[pid]) { this.autoAct(pid); this.pushAll(); } }, Math.max(0, this.g.pending[pid].until - Date.now()) + 300); }
  save() { try { localStorage.setItem('xg-game-' + this.g.code, JSON.stringify(this.g)); } catch (e) {} }
  addConn(conn) { const meta = { role: 'player', pid: null }; this.socks.set(conn, meta);
    conn.on('data', m => { try { this.onMsg(conn, meta, m); } catch (e) { this.send(conn, { t: 'error', msg: 'Something went wrong' }); } });
    const bye = () => { this.socks.delete(conn); if (meta.pid && this.g.players[meta.pid]) { this.g.players[meta.pid].on = [...this.socks.values()].some(m => m.pid === meta.pid); this.pushHost(); } };
    conn.on('close', bye); conn.on('error', bye); }

  send(c, o) { if (!c) { if (o.t === 'error') this.local(o); return; } try { if (c.open) c.send(o); } catch (e) {} }
  // ------------------------------------------------------------ views sent to each side
  board() {
    const P = Object.entries(this.g.players).filter(([, p]) => !p.kicked);
    return P.map(([id, p]) => ({ id, name: p.name, score: p.score, bank: p.bank, total: p.score + p.bank, ready: p.ready, on: p.on, jumper: p.jumper, ice: p.ice }))
      .sort((a, b) => b.total - a.total || a.name.localeCompare(b.name));
  }
  hostView() {
    const g = this.g;
    return { t: 'host', code: g.code, phase: g.phase, called: g.called, chosen: g.chosen, last: g.last, feed: g.feed.slice(-14),
      board: this.board(), pending: Object.entries(g.pending).map(([pid, a]) => ({ id: pid, name: g.players[pid]?.name, kind: a.kind, until: a.until, secs: ACTION_SECONDS })),
      chooser: g.chooser ? g.players[g.chooser]?.name : null, events: g.events, rounds: g.rounds };
  }
  playerView(pid) {
    const g = this.g, p = g.players[pid]; if (!p) return { t: 'gone' };
    const b = this.board(); const rank = b.findIndex(x => x.id === pid) + 1;
    return { t: 'me', code: g.code, phase: g.phase, name: p.name, grid: p.grid, ready: p.ready, crossed: g.called, last: g.last, score: p.score, bank: p.bank, jumper: p.jumper, ice: p.ice,
      rank, of: b.length, news: p.news.slice(-12), action: g.pending[pid] ? { kind: g.pending[pid].kind, until: g.pending[pid].until, targets: b.filter(x => x.id !== pid).map(x => ({ id: x.id, name: x.name })) } : null,
      choosing: g.chooser === pid && g.phase === 'play', left: REFS.filter(r => !g.called.includes(r)),
      top: g.phase === 'end' ? b.slice(0, 3).map(x => ({ name: x.name, total: x.total })) : null,
      events: g.events.filter(e => e.actor.id === pid || (e.target && e.target.id === pid)),          // only the scenes this player is in
      waiting: [...Object.keys(g.pending), g.phase === 'play' ? g.chooser : null].filter(k => k && k !== pid && g.players[k]).map(k => g.players[k].name) };
  }
  pushHost() { this.local(this.hostView()); }
  pushPlayer(pid) { for (const [ws, m] of this.socks) if (m.pid === pid) this.send(ws, this.playerView(pid)); }
  pushAll() { this.save(); this.pushHost(); for (const pid of Object.keys(this.g.players)) this.pushPlayer(pid); }
  feed(txt, kind = '') { this.g.feed.push({ txt, kind, at: Date.now() }); }
  news(pid, txt) { const p = this.g.players[pid]; if (p) p.news.push(txt); }

  // ------------------------------------------------------------ a record of what each special did, for the scenes on screen. It decides nothing.
  snap(...ids) { const o = {}; for (const id of ids) { const p = this.g.players[id]; if (p) o[id] = { score: p.score, bank: p.bank }; } return o; }
  ev(kind, pid, o = {}) { const g = this.g, p = g.players[pid];
    const e = { id: ++g.evn, n: g.called.length, ref: g.last, kind, actor: { id: pid, name: p ? p.name : '' }, target: null, amount: 0, outcome: 'done', auto: false, ...o };
    if (o.before) e.after = this.snap(...Object.keys(o.before)); g.events.push(e); return e; }

  // ------------------------------------------------------------ messages
  onMsg(ws, meta, m) {
    const g = this.g;
    
    if (m.t === 'join') {
      if (m.token) { const id = Object.keys(g.players).find(k => g.players[k].token === m.token && !g.players[k].kicked); if (id) { meta.role = 'player'; meta.pid = id; g.players[id].on = true; this.send(ws, { t: 'joined', pid: id, token: m.token }); this.pushPlayer(id); return this.pushHost(); } }
      const name = String(m.name || '').replace(/[^\p{L}\p{N} '\-]/gu, '').trim().slice(0, 14);
      if (name.length < 2) return this.send(ws, { t: 'error', msg: 'Type your first name (at least 2 letters).' });
      if (BAD.test(name)) return this.send(ws, { t: 'error', msg: 'Please use your real first name.' });
      if (Object.values(g.players).some(p => !p.kicked && p.name.toLowerCase() === name.toLowerCase())) return this.send(ws, { t: 'error', msg: 'That name is taken: add your surname initial, e.g. ' + name + ' B.' });
      if (Object.keys(g.players).length >= 60) return this.send(ws, { t: 'error', msg: 'This game is full.' });
      if (g.phase === 'end') return this.send(ws, { t: 'error', msg: 'This game has finished.' });
      const id = rid(6), token = rid();
      g.players[id] = { name, token, grid: null, ready: false, score: 0, bank: 0, jumper: 0, ice: 0, news: [], on: true };
      if (g.phase === 'play') { g.players[id].grid = randomGrid(); g.players[id].ready = true; for (const ref of g.called) this.resolve(id, ref, true); }
      meta.role = 'player'; meta.pid = id; this.send(ws, { t: 'joined', pid: id, token }); this.feed(`${name} joined`, 'join'); return this.pushAll();
    }
    // ---- host actions
    if (meta.role === 'host_local') {
      if (m.t === 'kick' && g.players[m.pid]) { g.players[m.pid].kicked = true; for (const [s, mm] of this.socks) if (mm.pid === m.pid) { this.send(s, { t: 'gone' }); setTimeout(() => { try { s.close(); } catch (e) {} }, 300); } delete g.players[m.pid]; delete g.pending[m.pid]; return this.pushAll(); }
      if (m.t === 'start' && g.phase === 'lobby') { for (const p of Object.values(g.players)) if (!p.ready) { p.grid = randomGrid(); p.ready = true; } g.phase = 'play'; this.feed('The game has started!', 'big'); return this.pushAll(); }
      if (m.t === 'call' && g.phase === 'play') {
        if (Object.keys(g.pending).length) return this.send(ws, { t: 'error', msg: 'Waiting for students to choose their targets.' });
        if (g.chooser) return this.send(ws, { t: 'error', msg: 'A student is choosing the next square (Carve the Turkey).' });
        const left = REFS.filter(r => !g.called.includes(r)); if (!left.length) return;
        const ref = m.ref && left.includes(m.ref) ? m.ref : left[crypto.getRandomValues(new Uint32Array(1))[0] % left.length];
        return this.call(ref, !!m.ref && !m.roll);   // roll: the teacher's board rolled it (the roll lands on a square it picked), not chosen
      }
      if (m.t === 'skipwait') { for (const pid of Object.keys(g.pending)) this.autoAct(pid); if (g.chooser) { this.feed(`${g.players[g.chooser]?.name || 'A student'} ran out of time to choose`, ''); g.chooser = null; } return this.pushAll(); }
      if (m.t === 'end') { g.phase = 'end'; this.finish(); return this.pushAll(); }
      if (m.t === 'again' && g.phase === 'end') {          // same class, new grids, everything else back to the start
        for (const k of Object.keys(this.timers)) clearTimeout(this.timers[k]);
        for (const p of Object.values(g.players)) Object.assign(p, { grid: null, ready: false, score: 0, bank: 0, jumper: 0, ice: 0, news: [] });
        Object.assign(g, { phase: 'lobby', called: [], chosen: [], feed: [], pending: {}, chooser: null, last: null, events: [], rounds: [], created: Date.now() });
        this.feed('A new game with the same class', 'big'); return this.pushAll(); }
      return;
    }
    // ---- player actions
    const pid = meta.pid, p = pid && g.players[pid]; if (!p) return;
    if (m.t === 'grid' && g.phase === 'lobby') { if (m.random) p.grid = randomGrid(); else if (validGrid(m.grid)) p.grid = m.grid; else return this.send(ws, { t: 'error', msg: 'Your grid needs all 49 squares.' }); p.ready = true; return this.pushAll(); }
    if (m.t === 'unready' && g.phase === 'lobby') { p.ready = false; return this.pushAll(); }
    if (m.t === 'act' && g.pending[pid]) { const tgt = g.players[m.target]; if (!tgt || m.target === pid) return; this.applyAction(pid, m.target); return this.pushAll(); }
    if (m.t === 'choose' && g.chooser === pid) { const left = REFS.filter(r => !g.called.includes(r)); if (!left.includes(m.ref)) return; g.chooser = null; return this.call(m.ref, true, p.name); }
  }

  // ------------------------------------------------------------ game logic
  call(ref, chosen, by) {
    const g = this.g; g.called.push(ref); if (chosen) g.chosen.push(ref); g.last = ref;
    this.feed(`Square ${g.called.length}: ${ref}${by ? ' (chosen by ' + by + ')' : chosen ? ' (chosen)' : ''}`, 'call');
    g.events = g.events.filter(e => e.n > g.called.length - 3); this.money = {};
    for (const pid of Object.keys(g.players)) this.resolve(pid, ref, false);
    const got = Object.fromEntries(Object.entries(g.players).filter(([, p]) => p.grid && !p.kicked).map(([id, p]) => [id, p.grid[ref]]));   // what each student found there: the teacher's screen shows it (never sent to students)
    g.rounds = [...g.rounds, { n: g.called.length, ref, by: by || null, money: this.money, got }].slice(-3); this.money = null;
    if (g.called.length === 49 && !Object.keys(g.pending).length) { g.phase = 'end'; this.finish(); }
    this.pushAll();
  }
  resolve(pid, ref, quiet) {
    const g = this.g, p = g.players[pid]; if (!p || !p.grid) return; const it = p.grid[ref];
    if (it[0] === 'm') { const v = +it.slice(1); p.score += v; if (!quiet) { this.news(pid, `${ref}: +${v.toLocaleString('en-GB')}`); if (this.money) this.money[v] = (this.money[v] || 0) + 1; } return; }
    const say = t => { if (!quiet) { this.news(pid, `${ref}: ${t}`); } };
    const b = this.snap(pid), rec = (o = {}) => { if (!quiet) this.ev(it, pid, { before: b, ...o }); };
    switch (it) {
      case 'doves': p.score *= 2; say('🕊️ Two Turtle Doves: score doubled!'); if (!quiet) this.feed(`${p.name}: 🕊️ doubled to ${p.score.toLocaleString('en-GB')}`); rec({ amount: p.score - b[pid].score }); break;
      case 'bomb': say('💣 Chocolate Bomb: running total wiped out!'); if (!quiet && p.score) this.feed(`${p.name}: 💣 Chocolate Bomb!`, 'bad'); p.score = 0; rec({ amount: b[pid].score }); break;
      case 'bank': p.bank += p.score; say(`🐷 Piggy Bank: banked ${p.score.toLocaleString('en-GB')}`); p.score = 0; rec({ amount: b[pid].score }); break;
      case 'jumper': p.jumper = 1; say('🧶 Warm Jumper: you are shielded from the next attack'); rec(); break;
      case 'ice': p.ice = 1; say('🧊 Ice: the next attack bounces back'); rec(); break;
      case 'turkey': if (quiet) break; say('🦃 Carve the Turkey: you choose the next square!'); if (!g.chooser) { g.chooser = pid; this.feed(`${p.name}: 🦃 chooses the next square`, 'big'); rec(); } else rec({ outcome: 'taken' }); break;
      default: // targeted
        if (quiet) break;
        g.pending[pid] = { kind: it, until: Date.now() + ACTION_SECONDS * 1000, n: g.called.length, ref };
        say({ thief: '🦹 Present Pincher: choose who to steal from', hug: '☃️ Warm Hug: choose who gets 1000 points', swap: '🎁 Gift Exchange: choose who to swap with', scrooge: "🎩 Scrooge: choose whose points to wipe out" }[it]);
        clearTimeout(this.timers[pid]); this.timers[pid] = setTimeout(() => { if (this.g.pending[pid]) { this.autoAct(pid); this.pushAll(); } }, ACTION_SECONDS * 1000 + 300);
    }
  }
  autoAct(pid) {
    const ids = Object.keys(this.g.players).filter(k => k !== pid); if (!ids.length) { const a = this.g.pending[pid]; delete this.g.pending[pid]; this.ev(a.kind, pid, { n: a.n, ref: a.ref, outcome: 'nobody', auto: true }); return; }
    const best = ids.sort((a, b) => this.g.players[b].score - this.g.players[a].score)[0];       // timed out: aims at the top running total
    this.news(pid, '⏰ Time ran out, so the computer chose for you'); this.auto = true; try { this.applyAction(pid, best); } finally { this.auto = false; }
  }
  applyAction(pid, tid) {
    const g = this.g, a = g.players[pid], t = g.players[tid], pend = g.pending[pid], kind = pend.kind; delete g.pending[pid]; clearTimeout(this.timers[pid]);
    const b = this.snap(pid, tid), rec = (outcome, amount = 0) => this.ev(kind, pid, { n: pend.n === undefined ? g.called.length : pend.n, ref: pend.ref || g.last, target: { id: tid, name: t.name }, outcome, amount, auto: !!this.auto, before: b });
    let out = 'done', amt = 0;
    const f = n => n.toLocaleString('en-GB');
    if (kind === 'hug') { t.score += 1000; this.news(pid, `☃️ You gave ${t.name} 1000 points`); this.news(tid, `☃️ ${a.name} gave you 1000 points!`); this.feed(`☃️ ${a.name} gave ${t.name} 1000 points`); amt = 1000; }
    else {
      let from = a, to = t;                            // attacker, victim
      if (t.jumper === 1) { t.jumper = 2; this.news(tid, `🧶 Your Warm Jumper blocked ${a.name}'s ${this.label(kind)}`); this.news(pid, `🧶 ${t.name}'s Warm Jumper blocked you`); this.feed(`🧶 ${t.name} blocked ${a.name}'s ${this.label(kind)}`, 'big'); rec('blocked'); this.checkEnd(); return; }
      if (t.ice === 1) { t.ice = 2; from = t; to = a; out = 'reflected'; this.news(tid, `🧊 Your Ice sent ${a.name}'s ${this.label(kind)} straight back!`); this.news(pid, `🧊 ${t.name}'s Ice reflected it back at you!`); this.feed(`🧊 ${t.name}'s Ice reflected ${a.name}'s ${this.label(kind)}!`, 'big'); }
      if (kind === 'thief') { const v = to.score; amt = v; from.score += v; to.score = 0; this.news(from === a ? pid : tid, `🦹 You took ${f(v)} from ${to.name}`); this.news(to === a ? pid : tid, `🦹 ${from.name} took your ${f(v)}!`); this.feed(`🦹 ${from.name} stole ${f(v)} from ${to.name}`, 'bad'); }
      if (kind === 'scrooge') { const v = to.score; amt = v; to.score = 0; this.news(from === a ? pid : tid, `🎩 You wiped out ${to.name}'s ${f(v)}`); this.news(to === a ? pid : tid, `🎩 ${from.name} wiped out your ${f(v)}!`); this.feed(`🎩 ${from.name} wiped out ${to.name}'s points`, 'bad'); }
      if (kind === 'swap') { const x = from.score; from.score = to.score; to.score = x; this.news(pid, `🎁 Scores swapped with ${t.name}`); this.news(tid, `🎁 ${a.name} swapped scores with you`); this.feed(`🎁 ${from.name} and ${to.name} swapped scores`); }
    }
    rec(out, amt);
    this.checkEnd();
  }
  label(k) { return { thief: 'steal', scrooge: 'Scrooge', swap: 'swap', hug: 'hug' }[k]; }
  checkEnd() { if (this.g.called.length === 49 && !Object.keys(this.g.pending).length && this.g.phase === 'play') { this.g.phase = 'end'; this.finish(); } }
  finish() { const b = this.board(); this.feed(`🎄 Game over! Winner: ${b[0] ? b[0].name + ' with ' + b[0].total.toLocaleString('en-GB') : 'nobody'}`, 'big'); }
}

// ==================================================================== the screens
{
const COLS='ABCDEFG',ROWS=[1,2,3,4,5,6,7],REFS=[];for(const r of ROWS)for(const c of COLS)REFS.push(c+r);
const IT={thief:['🦹','PRESENT PINCHER',"Steal someone's points"],hug:['☃️','WARM HUG','Give someone 1000 points'],swap:['🎁','GIFT EXCHANGE','Swap scores with someone'],scrooge:['🎩','SCROOGE',"Wipe out someone's points"],turkey:['🦃','CARVE THE TURKEY','Choose the next square'],
 jumper:['🧶','WARM JUMPER','Shield yourself (once)'],ice:['🧊','ICE','Reflect an attack back (once)'],bomb:['💣','CHOCOLATE BOMB','Wipe out YOUR points!'],doves:['🕊️','TWO TURTLE DOVES','Double your score'],bank:['🐷','PIGGY BANK','Bank your current score']};
const MONEY=[[5000,1],[3000,3],[1000,10],[200,25]],ITEMS=[...Object.keys(IT).map(k=>({id:k,n:1})),...MONEY.map(([v,n])=>({id:'m'+v,n}))];
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const f=n=>Number(n).toLocaleString('en-GB');const store={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const OPT=store.get('xl-opt')||{voice:false,snd:false};
function opt(){$('#tVoice').setAttribute('aria-pressed',OPT.voice);$('#tSound').setAttribute('aria-pressed',OPT.snd);store.set('xl-opt',OPT)}opt();
$('#tVoice').onclick=()=>{OPT.voice=!OPT.voice;opt()};$('#tSound').onclick=()=>{OPT.snd=!OPT.snd;opt();tone(880,.1)};$('#tFull').onclick=()=>{try{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()}catch(e){}};
document.addEventListener('fullscreenchange',()=>$('#tFull').setAttribute('aria-pressed',!!document.fullscreenElement));
let AC;function tone(fr,d,w=0,type='triangle',v=.22){if(!OPT.snd)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.value=fr;g.gain.setValueAtTime(v*.3,AC.currentTime+w);g.gain.exponentialRampToValueAtTime(.0001,AC.currentTime+w+d);o.connect(g).connect(AC.destination);o.start(AC.currentTime+w);o.stop(AC.currentTime+w+d)}catch(e){}}
function speak(t){if(!OPT.voice||!('speechSynthesis' in window))return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='en-GB';u.rate=.85;speechSynthesis.speak(u)}catch(e){}}
const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
function confetti(){if(calm())return;const c=$('#cf'),x=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;const cols=['#A32A22','#2F8F6B','#E0B23E','#fff'];const P=Array.from({length:120},()=>({x:Math.random()*innerWidth,y:-20-Math.random()*300,vx:(Math.random()-.5)*2,vy:Math.random()*3+2,r:Math.random()*7+3,c:cols[Math.random()*4|0],a:0}));const t0=performance.now();(function q(t){const k=(t-t0)/3500;x.clearRect(0,0,c.width,c.height);if(k>1)return;P.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.a+=.1;x.save();x.globalAlpha=1-k;x.translate(p.x,p.y);x.rotate(p.a);x.fillStyle=p.c;x.fillRect(-p.r/2,-p.r/4,p.r,p.r/2);x.restore()});requestAnimationFrame(q)})(t0)}
function overlay(top,ref,msg,ms=4000){$('#ovTop').textContent=top||'';$('#ovRef').textContent=ref||'';$('#ovMsg').textContent=msg||'';const o=$('#ov'),hide=()=>{if(!o.classList.contains('show'))return;clearTimeout(overlay.t);o.classList.remove('show');pump();if(!ST.open&&REDRAW)REDRAW()};o.classList.add('show');clearTimeout(overlay.t);overlay.t=setTimeout(hide,ms);o.onclick=hide}
function modal(html){$('#mdBox').innerHTML=html;$('#md').classList.add('show')}function unmodal(){$('#md').classList.remove('show')}
// ---------------------------------------------------------------- peer-to-peer link (no server, no accounts)
const QP=new URLSearchParams(location.search);const PS=QP.get('ps');   // ?ps=host:port only for testing with a private PeerJS server
// The relay: when it answers, the game's messages go through this server over an ordinary secure web connection (wss, port 443), which school
// networks let through. It passes messages on and stores none. ?relay=http://localhost:PORT points at a local one for testing; ?relay=off = as if it were not there.
const RELAY=(QP.get('relay')||'https://dnep.co.uk').replace(/\/+$/,''),RELAY_ON=RELAY!=='off',RH=RELAY_ON?RELAY.replace(/^https?:\/\//,''):'';
const KEEP=(PS?'&ps='+PS:'')+(QP.get('relay')?'&relay='+encodeURIComponent(QP.get('relay')):'');   // testing settings carried into the join link
async function relayAsk(path,ms=3500){if(!RELAY_ON)return null;try{const ac=new AbortController(),t=setTimeout(()=>ac.abort(),ms),r=await fetch(RELAY+'/game-relay/'+path,{signal:ac.signal,cache:'no-store'});clearTimeout(t);return r.ok?await r.json():null}catch(e){return null}}
const relayWs=(code,role)=>RELAY.replace(/^http/,'ws')+'/game-relay/'+code+'/ws?role='+role;
// Helpers that let two devices find a way to each other. PeerJS drops its own list when one is passed, so its defaults are repeated here,
// with the same relays over TCP as well (many networks block UDP) and two more public STUN servers. The game's messages are encrypted end to end.
const ICE=[{urls:['stun:stun.l.google.com:19302','stun:stun1.l.google.com:19302','stun:stun.cloudflare.com:3478']},
 {urls:['turn:eu-0.turn.peerjs.com:3478','turn:us-0.turn.peerjs.com:3478','turn:eu-0.turn.peerjs.com:3478?transport=tcp','turn:us-0.turn.peerjs.com:3478?transport=tcp'],username:'peerjs',credential:'peerjsp'}];
function peerOpt(){const o=PS?{host:PS.split(':')[0],port:+PS.split(':')[1]||9000,path:'/',secure:false,debug:0}:{debug:0,config:{iceServers:ICE,sdpSemantics:'unified-plan'}};
 if(PS&&new URLSearchParams(location.search).get('ice')==='none')o.config={iceServers:[],iceTransportPolicy:'relay',sdpSemantics:'unified-plan'};return o}   // for testing with a private server only: a direct link that cannot be made
// what the teacher's page knows about its own link, shown plainly in the lobby and on the board
const HN={host:false,open:false,stuck:0,bg:0,hid:0,fold:false,reopen:null,stop:null,path:null,err:'',run:0};   // path: 'relay' (through the server) or 'direct'
const HOSTADVICE=`<ul><li>Keep this page open and in front on this computer.</li><li>Ask the student to switch from school Wi-Fi to mobile data, or the other way round.</li><li>If nobody on the school network can join, ask IT whether direct links between devices (WebRTC) are blocked.</li></ul>`;
function netHtml(lobby){const now=Date.now(),out=[];
 if(HN.err)out.push(`<p class="g-net bad" role="alert">${HN.err}</p>`);
 else if(lobby)out.push(!HN.path?'<p class="g-net" role="status">Checking how students will connect…</p>':HN.open?`<p class="g-net ok">Ready for students to join ✓ <span class="g-via">${HN.path==='relay'?'Students connect through '+esc(RH):'Students connect directly to this computer'}</span></p>`:`<p class="g-net bad" role="status">Not connected to ${HN.path==='relay'?esc(RH):'the game service'}, retrying…</p>`);
 if(lobby&&HN.path==='direct'&&HN.open)out.push('<p class="g-net">Some school networks block direct connections. If students cannot join, they can try mobile data, or you can ask IT.</p>');
 if(now-HN.bg<8500)out.push('<p class="g-net warn" role="status">This page was in the background: students may not have been able to join or play while it was. Keep it in front.</p>');
 if(now-HN.stuck<120000)out.push(`<details class="g-net warn" id="netfold"${HN.fold?' open':''}><summary>A device is trying to join but can't get through. If this keeps happening, your network is blocking direct links: see below.</summary>${HOSTADVICE}</details>`);
 return out.length?`<div class="g-nets">${out.join('')}</div>`:''}
document.addEventListener('visibilitychange',()=>{if(document.hidden){HN.hid=Date.now();return}if(!HN.host)return;
 if(HN.hid&&Date.now()-HN.hid>3000){HN.bg=Date.now();REDRAW&&REDRAW();setTimeout(()=>REDRAW&&REDRAW(),9000)}HN.hid=0;
 try{HN.reopen&&HN.reopen()}catch(e){}});   // back in front: make sure the link to the game service is still there
const PID=c=>'xmasgrid-'+c;let send=()=>{},peer=null,retry=0;
function connState(on){$('#conn').classList.toggle('show',!on)}
const playing=on=>document.body.classList.toggle('g-playing',on);
// this page's own address: what goes on the board, and the link the teacher shares
const HERE=location.host+location.pathname.replace(/index\.html$/,'');
const linkFor=c=>location.origin+location.pathname+'?code='+c+KEEP;
const spaced=c=>c.slice(0,3)+' '+c.slice(3);
// ---------------------------------------------------------------- a small QR code maker (written for this page: byte mode, error level M, versions 1 to 6, no outside service)
function qrMatrix(text){
 const bytes=[...new TextEncoder().encode(text)];
 const V=[null,[26,10,1],[44,16,1],[70,26,1],[100,18,2],[134,24,2],[172,16,4]];   // version: [codewords in all, error-correction codewords per block, blocks]
 let ver=0;for(let v=1;v<=6;v++){if(bytes.length<=V[v][0]-V[v][1]*V[v][2]-2){ver=v;break}}if(!ver)return null;
 const [total,ecLen,nb]=V[ver],dataLen=total-ecLen*nb,size=17+4*ver;
 // the data: mode 0100, length, the bytes, a terminator, then padding
 const bits=[];const put=(v,n)=>{for(let i=n-1;i>=0;i--)bits.push(v>>>i&1)};put(4,4);put(bytes.length,8);bytes.forEach(b=>put(b,8));
 put(0,Math.min(4,dataLen*8-bits.length));while(bits.length%8)bits.push(0);
 const data=[];for(let i=0;i<bits.length;i+=8)data.push(parseInt(bits.slice(i,i+8).join(''),2));for(let p=0xEC;data.length<dataLen;p^=0xEC^0x11)data.push(p);
 // Reed-Solomon error correction over GF(256)
 const mul=(x,y)=>{let z=0;for(let i=7;i>=0;i--){z=z<<1^(z>>>7)*0x11D;z^=(y>>>i&1)*x}return z};
 const gen=[];for(let i=0;i<ecLen-1;i++)gen.push(0);gen.push(1);for(let i=0,root=1;i<ecLen;i++){for(let j=0;j<ecLen;j++){gen[j]=mul(gen[j],root);if(j+1<ecLen)gen[j]^=gen[j+1]}root=mul(root,2)}
 const rs=d=>{const r=gen.map(()=>0);for(const b of d){const f=b^r.shift();r.push(0);gen.forEach((c,i)=>r[i]^=mul(c,f))}return r};
 const blocks=[],per=Math.floor(dataLen/nb);for(let b=0,k=0;b<nb;b++){const len=per+(b>=nb-dataLen%nb?1:0),d=data.slice(k,k+len);k+=len;blocks.push([d,rs(d)])}
 const all=[];for(let i=0;i<=per;i++)for(const [d] of blocks)if(i<d.length)all.push(d[i]);for(let i=0;i<ecLen;i++)for(const [,e] of blocks)all.push(e[i]);
 // the fixed patterns
 const M=Array.from({length:size},()=>Array(size).fill(0)),F=Array.from({length:size},()=>Array(size).fill(false));
 const set=(x,y,v)=>{if(x>=0&&y>=0&&x<size&&y<size){M[y][x]=v?1:0;F[y][x]=true}};
 for(let i=0;i<size;i++){set(6,i,i%2===0);set(i,6,i%2===0)}
 for(const [cx,cy] of [[3,3],[size-4,3],[3,size-4]])for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){const d=Math.max(Math.abs(dx),Math.abs(dy));set(cx+dx,cy+dy,d!==2&&d!==4)}
 if(ver>1){const c=size-7;for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)set(c+dx,c+dy,Math.max(Math.abs(dx),Math.abs(dy))!==1)}
 const format=mask=>{let rem=mask;for(let i=0;i<10;i++)rem=rem<<1^(rem>>>9)*0x537;const b=(mask<<10|rem)^0x5412,bit=i=>b>>>i&1;   // error level M is 00
  for(let i=0;i<=5;i++)set(8,i,bit(i));set(8,7,bit(6));set(8,8,bit(7));set(7,8,bit(8));for(let i=9;i<15;i++)set(14-i,8,bit(i));
  for(let i=0;i<8;i++)set(size-1-i,8,bit(i));for(let i=8;i<15;i++)set(8,size-15+i,bit(i));set(8,size-8,1)};
 format(0);
 // the data, zig-zagging up and down in pairs of columns from the right
 for(let right=size-1,i=0;right>=1;right-=2){if(right===6)right=5;for(let vert=0;vert<size;vert++)for(let j=0;j<2;j++){const x=right-j,y=(right+1&2)===0?size-1-vert:vert;if(!F[y][x]&&i<all.length*8){M[y][x]=all[i>>>3]>>>(7-(i&7))&1;i++}}}
 // try the eight masks and keep the one with the fewest runs and blocks
 const MASK=[(x,y)=>(x+y)%2,(x,y)=>y%2,(x,y)=>x%3,(x,y)=>(x+y)%3,(x,y)=>(Math.floor(x/3)+Math.floor(y/2))%2,(x,y)=>x*y%2+x*y%3,(x,y)=>(x*y%2+x*y%3)%2,(x,y)=>((x+y)%2+x*y%3)%2];
 const flip=k=>{for(let y=0;y<size;y++)for(let x=0;x<size;x++)if(!F[y][x]&&MASK[k](x,y)===0)M[y][x]^=1};
 const penalty=()=>{let p=0,dark=0;for(let y=0;y<size;y++){let rx=1,ry=1;for(let x=0;x<size;x++){dark+=M[y][x];if(x){rx=M[y][x]===M[y][x-1]?rx+1:1;if(rx===5)p+=3;else if(rx>5)p++;ry=M[x][y]===M[x-1][y]?ry+1:1;if(ry===5)p+=3;else if(ry>5)p++}
   if(x&&y&&M[y][x]===M[y][x-1]&&M[y][x]===M[y-1][x]&&M[y][x]===M[y-1][x-1])p+=3}}return p+Math.floor(Math.abs(dark*20/(size*size)-10))*10};
 let best=0,low=Infinity;for(let k=0;k<8;k++){flip(k);format(k);const p=penalty();if(p<low){low=p;best=k}flip(k)}flip(best);format(best);
 return M}
function qrSvg(text,label){const m=qrMatrix(text);if(!m)return '';const n=m.length;let d='';m.forEach((row,y)=>row.forEach((v,x)=>{if(v)d+=`M${x+4} ${y+4}h1v1h-1z`}));
 return `<svg class="g-qr" viewBox="0 0 ${n+8} ${n+8}" role="img" aria-label="${label}" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#fff"/><path d="${d}"/></svg>`}
// ---------------------------------------------------------------- scenes: what each special did, shown one at a time. They only replay what the game has already decided.
const ASK={thief:'choose who to steal from',hug:'choose who gets 1,000 points',swap:'choose who to swap scores with',scrooge:'choose whose points to wipe out'};
const nice=k=>IT[k][1].toLowerCase().replace(/(^|\s)\w/g,c=>c.toUpperCase());
const names=a=>a.length<2?a.join(''):a.length>3?a.slice(0,2).join(', ')+' and '+(a.length-2)+' others':a.slice(0,-1).join(', ')+' and '+a[a.length-1];
function sentence(e){const a=e.actor.name,t=e.target&&e.target.name,am=f(e.amount),auto=e.auto?' (time ran out, so the computer chose)':'',r=e.outcome==='reflected';
 if(e.outcome==='nobody')return `${a} had nobody to choose`;
 if(e.outcome==='blocked')return `${t}'s Warm Jumper blocked ${a}'s ${({thief:'steal',scrooge:'Scrooge',swap:'swap',hug:'hug'})[e.kind]}`+auto;
 switch(e.kind){
  case 'thief':return (r?`${t}'s Ice sent it back: ${t} takes ${am} from ${a}`:`${a} steals ${am} from ${t}`)+auto;
  case 'scrooge':return (r?`${t}'s Ice sent it back: ${a} loses ${am}`:`${a} wipes out ${t}'s ${am}`)+auto;
  case 'swap':return `${a} and ${t} swap scores`+(r?`. ${t}'s Ice is used up`:'')+auto;
  case 'hug':return `${a} gives ${t} 1,000 points`+auto;
  case 'doves':return `${a}'s score doubles to ${f(((e.after||{})[e.actor.id]||{}).score||0)}`;
  case 'bomb':return `${a}'s Chocolate Bomb wipes out ${am}`;
  case 'bank':return `${a} banks ${am}`;
  case 'jumper':return `${a} finds a Warm Jumper: safe from the next attack`;
  case 'ice':return `${a} finds Ice: the next attack bounces back`;
  case 'turkey':return e.outcome==='taken'?`${a} found the turkey too, but someone is already choosing`:`${a} chooses the next square`}
 return ''}
function sceneHtml(e){const A=e.actor.id,T=e.target&&e.target.id,b=e.before||{},a=e.after||{},[ic,nm]=IT[e.kind],r=e.outcome==='reflected',bl=e.outcome==='blocked';
 const num=(id,key)=>[(b[id]||{})[key]||0,(a[id]||b[id]||{})[key]||0];
 const card=(side,name,lab,[from,to])=>{const d=to-from;return `<div class="sc-p sc-${side} ${d>0?'gain':d<0?'lose':''}"><b class="sc-name">${name}</b><span class="sc-lab">${lab}</span><span class="sc-num" data-from="${from}" data-to="${to}">${f(from)}</span><span class="sc-delta">${d?(d>0?'+':'−')+f(Math.abs(d)):'no change'}</span>${d?`<span class="sc-was">was ${f(from)}</span>`:''}</div>`};
 let right='',chips=[];
 if(T){right=card('t',esc(e.target.name),'Running total',num(T,'score'));
  if(!bl){if(e.kind==='hug')chips=[['lr','1,000']];else if(e.kind==='thief'&&e.amount)chips=[[r?'lr':'rl',f(e.amount)]];else if(e.kind==='swap')chips=[['lr',f(num(A,'score')[0])],['rl',f(num(T,'score')[0])]]}}
 else if(e.kind==='bank'){right=card('t','🐷 Bank','Safe until the end',num(A,'bank'));if(e.amount)chips=[['lr',f(e.amount)]]}
 const left=e.kind==='jumper'||e.kind==='ice'?`<div class="sc-p sc-a"><span class="sc-fx fx-${e.kind}" aria-hidden="true">${e.kind==='jumper'?'<i>🧶</i>':'<i>❄️</i><i>❄️</i><i>❄️</i><i>❄️</i>'}</span><b class="sc-name">${esc(e.actor.name)}</b><span class="sc-lab">${e.kind==='jumper'?'is shielded from the next attack':'will send the next attack back'}</span><span class="sc-badge">${e.kind==='jumper'?'🛡️ Shielded':'↩️ Bounces back'}</span></div>`:card('a',esc(e.actor.name),'Running total',num(A,'score'));
 return `<div class="sc k-${e.kind} o-${e.outcome}${right?'':' sc-solo'}"><div class="sc-row">${left}
  <div class="sc-mid"><span class="sc-ic" aria-hidden="true">${ic}</span><span class="sc-kind">${nm}</span>${right?`<div class="sc-track"><i class="sc-arrow"></i>${chips.map(([d,t])=>`<span class="sc-chip go-${d}">${t}</span>`).join('')}${e.kind==='bank'&&e.amount?'<span class="sc-fx fx-coins" aria-hidden="true"><i>🪙</i><i>🪙</i><i>🪙</i><i>🪙</i></span>':''}${e.kind==='hug'&&!bl?'<span class="sc-fx fx-hearts" aria-hidden="true"><i>❤️</i><i>❤️</i><i>❤️</i></span>':''}${bl||r?`<span class="sc-guard" aria-hidden="true">${bl?'🧶':'🧊'}</span>`:''}</div>`:''}${e.kind==='doves'?'<span class="sc-x2">× 2</span><span class="sc-fx fx-doves" aria-hidden="true"><i>🕊️</i><i>🕊️</i></span>':''}${bl?'<span class="sc-stamp">Blocked</span>':r?'<span class="sc-stamp">Sent back</span>':''}</div>${right}</div>
  <p class="sc-line">${esc(sentence(e))}</p></div>`}
function countTo(el,from,to,ms=900){if(!el)return;if(calm()||from===to){el.textContent=f(to);return}const t0=performance.now();(function q(t){const k=Math.min(1,Math.max(0,(t-t0)/ms)),e=1-Math.pow(1-k,3);el.textContent=f(Math.round(from+(to-from)*e));if(k<1&&el.isConnected)requestAnimationFrame(q)})(t0)}
function sceneTone(e){if(e.outcome==='blocked')return tone(420,.18,0,'square',.12);if(['thief','scrooge','bomb'].includes(e.kind)){tone(330,.16);tone(247,.3,.14);return}tone(659,.12);tone(880,.25,.12)}
const ST={q:[],i:0,open:false,auto:true,timers:[],seen:0,primed:false,pupil:false};let REDRAW=null;
const later=(fn,ms)=>ST.timers.push(setTimeout(fn,ms)),stClear=()=>{ST.timers.forEach(clearTimeout);ST.timers=[]};
function playScene(root,e,done){const say=()=>{const s=sentence(e);$('#live').textContent=s;speak(s)};
 if(calm()){root.classList.add('s1','sr','s2','s3','still');root.querySelectorAll('.sc-num').forEach(n=>n.textContent=f(+n.dataset.to));say();sceneTone(e);return}      // still cards: nothing moves, Next changes the card
 const r=e.outcome==='reflected',solo=root.classList.contains('sc-solo'),t1=solo?450:750,t2=t1+(r?1500:e.outcome==='blocked'?900:750),t3=t2+1250;
 later(()=>root.classList.add('s1'),t1);                                                      // the special reaches for its target
 if(r)later(()=>root.classList.add('sr'),t1+750);                                             // the ice turns it round
 later(()=>{root.classList.add('s2');root.querySelectorAll('.sc-num').forEach(n=>countTo(n,+n.dataset.from,+n.dataset.to,1000));sceneTone(e)},t2);   // points move, totals count
 later(()=>{root.classList.add('s3');say();done()},t3)}
const busy=()=>RD.open||ST.open||ST.q.length>0||$('#ov').classList.contains('show');
function stReset(pupil){stClear();Object.assign(ST,{q:[],i:0,open:false,auto:true,seen:0,primed:false,pupil});const s=$('#stage');s.classList.remove('show');s.classList.toggle('st-pupil',pupil);LB.shown=LB.start=null;PSH.shown=PSH.drawn=null}
function stageFeed(evs){evs=evs||[];const top=evs.reduce((a,e)=>Math.max(a,e.id),0);
 if(!ST.primed){ST.primed=true;ST.seen=top;return}                                             // after a reload nothing replays by itself: the list is there to click
 const fresh=evs.filter(e=>e.id>ST.seen&&e.kind!=='turkey');ST.seen=Math.max(ST.seen,top);if(fresh.length){ST.q.push(...fresh);pump()}}
function pump(){if(RD.open||ST.open||!ST.q.length||$('#ov').classList.contains('show')||(ST.pupil&&$('#md').classList.contains('show')))return;ST.open=true;ST.i=0;ST.auto=true;$('#stage').classList.add('show');stShow();if(!ST.pupil)$('#stNext').focus()}
function stShow(){stClear();const e=ST.q[ST.i];if(!e)return stClose();
 try{$('#stKick').textContent=`Square ${e.n} · ${e.ref}`+(ST.q.length>1?` · action ${ST.i+1} of ${ST.q.length}`:'');$('#stScene').innerHTML=sceneHtml(e);
  $('#stBack').disabled=ST.i===0;$('#stNext').textContent=ST.pupil?'OK':ST.i<ST.q.length-1?'Next →':'Done';
  playScene($('#stScene .sc'),e,()=>{if(ST.auto)later(stNext,ST.pupil?2400:2000)})}catch(err){stClose()}}                     // a scene that fails never stops the game
function stNext(){ST.auto=true;ST.i++;if(ST.i>=ST.q.length)stClose();else stShow()}
function stBack(){ST.auto=false;ST.i=Math.max(0,ST.i-1);stShow()}
function stReplay(){ST.auto=false;stShow()}
function stOne(e){if(ST.open||!e)return;ST.q=[e];ST.i=0;ST.open=true;ST.auto=false;$('#stage').classList.add('show');stShow();$('#stNext').focus()}
function stClose(){stClear();const was=ST.open;ST.open=false;ST.q=[];ST.i=0;$('#stage').classList.remove('show');try{speechSynthesis.cancel()}catch(e){}if(REDRAW)REDRAW();if(was&&!ST.pupil){const c=$('#call');c&&!c.disabled&&c.focus()}}
$('#stNext').onclick=stNext;$('#stBack').onclick=stBack;$('#stRe').onclick=stReplay;$('#stSkip').onclick=stClose;
document.addEventListener('keydown',e=>{if(!ST.open||e.altKey||e.ctrlKey||e.metaKey)return;const onBtn=e.target&&e.target.tagName==='BUTTON';
 if(e.key==='Escape'){e.preventDefault();stClose()}else if(e.key==='ArrowRight'||((e.key===' '||e.key==='Enter')&&!onBtn)){e.preventDefault();stNext()}else if(e.key==='ArrowLeft'&&!ST.pupil){e.preventDefault();stBack()}});
const LB={shown:null,start:null},PSH={shown:null,drawn:null};
// ---------------------------------------------------------------- a round on the teacher's screen (9 Dec 2026): 1 the roll lands on the square, 2 every student's card
// turns over to show what they found there, 3 it waits until everyone with a special has chosen (or the teacher says don't wait),
// 4 then every special's scene plays (pump), and only then the board. It only shows what the game has already decided.
const RD={open:false,step:'',ref:null,n:0,timers:[],auto:null,shown:false};
const rdLater=(fn,ms)=>RD.timers.push(setTimeout(fn,ms)),rdClear=()=>{RD.timers.forEach(clearTimeout);RD.timers=[];clearTimeout(RD.auto)};
const GOOD=['doves','bank','jumper','ice','hug','turkey'],ATTACK=['thief','scrooge','swap'];
function rdEl(){let e=$('#rd');if(!e){e=document.createElement('div');e.id='rd';e.className='g-rd';e.setAttribute('role','dialog');e.setAttribute('aria-modal','true');e.setAttribute('aria-label','This square');document.body.appendChild(e)}return e}
function rdBoard(called,ref){return `<div class="rd-board" style="--c:${COLS.indexOf((ref||'A')[0])+2};--r:${(+(ref||'A1').slice(1))+1}"><i class="rd-hl rd-col"></i><i class="rd-hl rd-row"></i><span class="rd-lab"></span>${[...COLS].map(c=>`<span class="rd-lab">${c}</span>`).join('')}${ROWS.map(r=>`<span class="rd-lab">${r}</span>`+[...COLS].map(c=>{const x=c+r;return `<span class="rd-c${called.includes(x)?' done':''}" data-r="${x}">${x}</span>`}).join('')).join('')}</div>`}
/** The roll: a light hops across the squares still to call, slows down and lands on `ref`; then its row and column light up. */
function rdRoll(m,ref,hops,done){const el=rdEl(),called=m.called.filter(x=>x!==ref);RD.open=true;RD.step='roll';RD.ref=ref;el.classList.add('show');document.body.classList.add('g-rd-on');
 el.innerHTML=`<div class="rd-in rd-rolling"><p class="rd-kick">Square ${called.length+1} of 49</p>${rdBoard(called,ref)}<div class="rd-big" aria-live="polite"><span class="rd-l">?</span><span class="rd-n"></span></div></div>`;
 const cells=[...el.querySelectorAll('.rd-c:not(.done)')],at=el.querySelector(`.rd-c[data-r="${ref}"]`);
 const land=()=>{cells.forEach(c=>c.classList.remove('hop'));at&&at.classList.add('land');el.querySelector('.rd-board').classList.add('landed');
  const big=el.querySelector('.rd-big');big.querySelector('.rd-l').textContent=ref[0];big.querySelector('.rd-n').textContent=ref.slice(1);big.classList.add('on');
  tone(784,.12);tone(1046,.3,.12);speak(ref[0]+'. '+ref.slice(1));rdLater(done,calm()?200:1500)};
 if(calm()||!hops||cells.length<2){land();return}
 let i=0,prev=null;const N=Math.min(18,9+cells.length/4|0);
 (function hop(){if(prev)prev.classList.remove('hop');if(i>=N){land();return}
  prev=i===N-1?at:cells[Math.random()*cells.length|0];prev&&prev.classList.add('hop');tone(420+i*28,.05,0,'square',.08);i++;
  rdLater(hop,40+Math.pow(i/N,2.2)*280)})()}            // fast at first, then slower and slower, like a wheel
const itemText=it=>it[0]==='m'?'+'+f(it.slice(1)):IT[it][1].toLowerCase().replace(/(^|\s)\w/g,c=>c.toUpperCase());
const itemClass=it=>it[0]==='m'?'mo m'+it.slice(1):GOOD.includes(it)?'sp good':ATTACK.includes(it)?'sp attack':'sp bad';
/** Every student's card for this square, specials first, then the most points first. */
function rdCards(m,rd){const names=Object.fromEntries(m.board.map(p=>[p.id,p.name]));
 const list=Object.entries(rd.got||{}).filter(([id])=>names[id]).map(([id,it])=>({id,it,name:names[id]}));
 const rank=it=>it[0]==='m'?10-(+it.slice(1)/1000):SPECIALS_ORDER.indexOf(it);
 list.sort((a,b)=>rank(a.it)-rank(b.it)||a.name.localeCompare(b.name));
 const step=Math.max(25,Math.min(110,2400/Math.max(1,list.length)));
 return {list,html:`<ul class="rd-cards${list.length>24?' many':''}">${list.map((x,i)=>`<li class="rd-card ${itemClass(x.it)}" data-id="${x.id}" style="--d:${Math.round(i*step)}ms"><div class="rd-flip"><span class="rd-back" aria-hidden="true">?</span><span class="rd-front"><span class="rd-face" aria-hidden="true">${x.it[0]==='m'?'':IT[x.it][0]}</span><b class="rd-nm">${esc(x.name)}</b><span class="rd-what">${esc(itemText(x.it))}</span><span class="rd-st"></span></span></div></li>`).join('')}</ul>`,ms:list.length*step+700}}
const SPECIALS_ORDER=['thief','scrooge','swap','hug','bomb','doves','bank','jumper','ice','turkey'];
function rdSummary(list){const c={};list.forEach(x=>{const k=x.it[0]==='m'?x.it:'sp';c[k]=(c[k]||0)+1});
 return [c.sp?`${c.sp} special${c.sp===1?'':'s'}`:'',...['m5000','m3000','m1000','m200'].filter(k=>c[k]).map(k=>`${c[k]} × ${f(k.slice(1))}`)].filter(Boolean).join(' · ')}
/** After the roll: where everyone landed, then the wait for choices. */
function rdShow(m){const n=m.called.length,rd=(m.rounds||[]).find(r=>r.n===n)||{got:null,by:null},ref=m.last;
 const go=()=>{const el=rdEl();RD.step='cards';RD.n=n;RD.ref=ref;RD.shown=false;
  const C=rdCards(m,rd),by=rd.by?` · chosen by ${esc(rd.by)}`:m.chosen.includes(ref)?' · chosen':'';
  el.innerHTML=`<div class="rd-in"><p class="rd-kick">Square ${n} of 49${by}</p><div class="rd-head"><div class="rd-ref">${esc(ref)}</div><div><h2 class="rd-h">What everyone found on ${esc(ref)}</h2><p class="rd-sum">${C.list.length?esc(rdSummary(C.list)):'Nobody has a grid yet.'}</p></div></div>
   ${C.html}<div class="rd-wait" id="rdWait" aria-live="polite"></div>
   <div class="st-ctl"><button class="st-b st-main" id="rdGo" disabled>…</button><button class="st-b" id="rdSkipWait" hidden>Don't wait: choose for them</button><button class="st-b" id="rdClose">Skip to the board</button></div></div>`;
  el.querySelector('.rd-cards')&&el.querySelector('.rd-cards').classList.add(calm()?'still':'go');
  $('#rdGo').onclick=rdNext;$('#rdClose').onclick=rdClose;$('#rdSkipWait').onclick=()=>send({t:'skipwait'});
  C.list.forEach(x=>{if(x.it[0]!=='m')rdLater(()=>tone(GOOD.includes(x.it)?880:330,.12),parseInt(el.querySelector(`.rd-card[data-id="${x.id}"]`).style.getPropertyValue('--d'))+300)});
  rdLater(()=>{RD.shown=true;rdUpdate(H)},calm()?0:C.ms);rdUpdate(m)};
 if(RD.open&&RD.step==='roll'&&RD.ref===ref){rdLater(go,0);return}                          // the roll on this screen already landed on it
 rdClear();rdRoll(m,ref,false,go)}                                                            // a square chosen by the teacher or a student: it lands straight away
/** Live: who still has to choose, and each card's special settled. */
function rdUpdate(m){if(!RD.open||RD.step!=='cards'||!m)return;const el=rdEl(),w=$('#rdWait'),go=$('#rdGo');if(!w||!go)return;
 const pend=(m.pending||[]).filter(p=>(m.events||[]).every(e=>!(e.actor.id===p.id&&e.n===RD.n&&e.target)));
 const evs=(m.events||[]).filter(e=>e.n===RD.n);
 el.querySelectorAll('.rd-card.sp').forEach(card=>{const id=card.dataset.id,p=pend.find(x=>x.id===id),e=evs.filter(x=>x.actor.id===id).pop(),st=card.querySelector('.rd-st');
  st.innerHTML=p?`choosing… <span class="g-ring" data-u="${p.until}" data-secs="${p.secs||25}"></span>`:e&&e.target?(e.outcome==='blocked'?'blocked by '+esc(e.target.name):'→ '+esc(e.target.name)):'';card.classList.toggle('wait',!!p)});
 w.innerHTML=pend.length?`<p class="rd-w"><span class="rd-dots" aria-hidden="true"><i></i><i></i><i></i></span> Waiting for ${esc(names(pend.map(p=>p.name)))} to choose on ${pend.length===1?'their device':'their devices'}</p>`:'';
 $('#rdSkipWait').hidden=!pend.length;tick();
 const moves=ST.q.length;go.disabled=!RD.shown||pend.length>0;
 go.textContent=pend.length?'Waiting for choices…':!RD.shown?'Turning the cards…':moves?`Show what happened (${moves}) →`:'Back to the board';
 clearTimeout(RD.auto);if(!go.disabled){go.focus();RD.auto=setTimeout(rdNext,moves?2600:3200)}}       // moves on by itself, or press the button sooner
function rdNext(){if(!$('#rdGo')||$('#rdGo').disabled)return;rdClose()}
function rdClose(){rdClear();RD.open=false;RD.step='';const el=$('#rd');if(el){el.classList.remove('show');el.innerHTML=''}document.body.classList.remove('g-rd-on');pump();if(!ST.open&&REDRAW)REDRAW()}
document.addEventListener('keydown',e=>{if(!RD.open||ST.open||e.altKey||e.ctrlKey||e.metaKey)return;if(e.key==='Escape'){e.preventDefault();rdClose()}else if((e.key==='Enter'||e.key===' '||e.key==='ArrowRight')&&!(e.target&&e.target.tagName==='BUTTON')){e.preventDefault();rdNext()}});

// ---------------------------------------------------------------- first screen: teacher or student, then the set-up for each
const NOTES=`<p>It needs the internet. When it can, the game passes its messages, with the first names students type, through DNEP's server (dnep.co.uk) to reach the teacher's computer: they are not stored. If that server cannot be reached, the devices connect directly instead, and a free public service (PeerJS) is used only to help them find each other.</p>`;
function home(err,role){playing(false);unmodal();REDRAW=null;stReset(false);if(JOIN)JOIN.stop();if(HN.stop)HN.stop();HN.stop=null;HN.host=false;
 const qc=(new URLSearchParams(location.search).get('code')||'').replace(/\D/g,'').slice(0,6),mine=store.get('xl-host');
 role=role||(err||qc?'student':'choose');
 const back=who=>`<p class="g-where"><span class="g-kick">${who}</span><button class="g-link" id="chg">Change</button></p>`;
 if(role==='teacher'){$('#app').innerHTML=`<div class="g-narrow">${back('Teacher')}<section class="g-sheet g-red">
  <h2>Start a game for your class</h2><p>You get a six-digit game code to show on the board. Students join on their own devices, and every square is worked out for them. <b>Your computer runs the game, so keep this page open on the board.</b></p>
  <div class="g-ctrl g-left"><button class="g-btn g-btn-red g-btn-big" id="host">Start a new game</button>${mine?`<button class="g-btn g-btn-line-red g-btn-big" id="rehost">Back to my game <span class="g-mono">${esc(spaced(String(mine.code)))}</span></button>`:''}</div>
  <div class="g-notes">${NOTES}<p>Going through dnep.co.uk, the game should work wherever dnep.co.uk opens. Only the direct way can be blocked by a school network: the lobby tells you which is in use.</p></div></section></div>`;
  $('#host').onclick=newHost;$('#rehost')&&($('#rehost').onclick=()=>hostGame(store.get('xl-host'),false));$('#chg').onclick=()=>home('','choose');return}
 if(role==='student'){$('#app').innerHTML=`<div class="g-narrow">${back('Student')}<section class="g-sheet g-green g-join">
  <h2>Join a game</h2><label for="jc">Game code <span class="g-hint">six digits, from the board</span></label><input class="g-in g-code" id="jc" inputmode="numeric" maxlength="6" placeholder="000000" value="${esc(qc)}" autocomplete="off">
  <label for="jn">Your first name</label><input class="g-in" id="jn" maxlength="14" autocomplete="off" placeholder="e.g. Amira">
  <button class="g-btn g-btn-green g-btn-big" id="jgo">Join the game</button><div class="g-err" id="jerr" role="alert">${esc(err||'')}</div>
  <p class="g-small">No account and no login. Use your real first name: your teacher can remove made-up names.</p><p class="g-small">Your first name goes through DNEP's server (dnep.co.uk) to reach your teacher's computer. It is not stored. If that server cannot be reached, your device connects directly to the teacher's computer instead.</p></section></div>`;
  $('#jgo').onclick=join;$('#jn').onkeydown=$('#jc').onkeydown=e=>{if(e.key==='Enter')join()};$('#chg').onclick=()=>home('','choose');return}
 $('#app').innerHTML=`<div class="g-choices">
  <button class="g-choice g-red" id="cTeacher"><span class="g-kick">Teacher</span><span class="g-choice-h">I'm a teacher: start a game</span><span class="g-choice-p">You get a six-digit code to put on the board, and you call the squares.${mine?` <b>Your game ${esc(spaced(String(mine.code)))} is still saved.</b>`:''}</span><span class="g-go">Start a game <span aria-hidden="true">→</span></span></button>
  <button class="g-choice g-green" id="cStudent"><span class="g-kick">Student</span><span class="g-choice-h">I'm a student: join a game</span><span class="g-choice-p">Type the code from the board and your first name, then fill in your grid.</span><span class="g-go">Join a game <span aria-hidden="true">→</span></span></button></div>
  <section class="g-how"><p class="g-kick">How it works</p><ol>
   <li><b>The teacher starts a game</b> and shows the six-digit code on the board.</li>
   <li><b>Students join on a phone, tablet or laptop</b> with the code and a first name, then fill a 7 × 7 grid with points and ten Christmas specials.</li>
   <li><b>The teacher calls squares one at a time.</b> Points go up, presents get pinched, and the biggest total at the end wins.</li></ol>
  <p class="g-noacc"><b>No account or login is needed.</b> The teacher's computer runs the game, so this page must stay open on the board until the game ends.</p>
  <div class="g-notes">${NOTES}</div></section>`;
 $('#cTeacher').onclick=()=>{home('','teacher');$('#host').focus()};$('#cStudent').onclick=()=>{home('','student');$(qc?'#jn':'#jc').focus()}}
function newHost(){const code=String(100000+(crypto.getRandomValues(new Uint32Array(1))[0]%900000));const d={code};store.set('xl-host',d);hostGame(d,true)}
// ---------------------------------------------------------------- TEACHER
let H=null,pickMode=false,lastSeen=null,anim=false;
let GAME=null;
function hostGame(d,fresh){playing(true);if(JOIN)JOIN.stop();if(HN.stop)HN.stop();const run=++HN.run;Object.assign(HN,{host:true,open:false,stuck:0,bg:0,path:null,err:'',stop:null,reopen:null});stReset(false);REDRAW=()=>H&&drawHost();$('#app').innerHTML='<div class="g-sheet">Starting the game… (your computer runs the game: keep this page open)</div>';
 const onView=m=>{if(m.t==='error'){toast(m.msg);return}if(m.t!=='host')return;const prev=H;H=m;stageFeed(m.events);if(prev&&m.last&&m.last!==prev.last)announce(m);else rdUpdate(m);drawHost();if(m.phase==='end'&&prev&&prev.phase!=='end'){confetti();tone(523,.2);tone(659,.2,.2);tone(784,.4,.4)}};
 if(!GAME||GAME.g.code!==d.code)GAME=new Game(d.code,onView);
 send=o=>GAME.onMsg(null,{role:'host_local'},o);
 const empty=()=>fresh&&!GAME.g.called.length&&!Object.keys(GAME.g.players).length;
 // the direct way, as before the relay: devices find this computer through the PeerJS service and link to it themselves
 const direct=()=>{HN.path='direct';let stopped=false;
  const open=()=>{if(stopped)return;try{peer&&peer.destroy()}catch(e){}HN.open=false;peer=new Peer(PID(d.code),peerOpt());
   peer.on('open',()=>{retry=0;HN.open=true;connState(true);GAME.pushHost()});
   peer.on('connection',c=>{GAME.addConn(c);const t=setTimeout(()=>{if(!c.open){HN.stuck=Date.now();REDRAW&&REDRAW()}},12000);c.on('open',()=>clearTimeout(t))});   // a device that starts to connect but never gets through
   peer.on('disconnected',()=>{if(stopped)return;HN.open=false;connState(false);REDRAW&&REDRAW();try{peer.reconnect()}catch(e){}});
   peer.on('error',e=>{if(stopped)return;if(e.type==='unavailable-id'){HN.open=false;if(empty()){newHost();return}connState(false);setTimeout(open,2500);return}
    if(['network','server-error','socket-error','socket-closed'].includes(e.type)){HN.open=false;connState(false);REDRAW&&REDRAW();setTimeout(open,Math.min(8000,1000*++retry))}})};
  HN.reopen=()=>{try{if(peer&&peer.destroyed)open();else if(peer&&peer.disconnected)peer.reconnect()}catch(e){}};
  HN.stop=()=>{stopped=true;try{peer&&peer.destroy()}catch(e){}};open();REDRAW&&REDRAW()};
 // through the relay: one secure web connection to it; each student is an address there, and looks to the game like a direct link
 const relay=()=>{HN.path='relay';let ws=null,stopped=false,ping=null,again=null,everOk=false,fails=0;const conns=new Map();
  const mk=id=>{const h={},c={open:true,_h:h,on(e,f){h[e]=f},send(o){try{c.open&&ws&&ws.readyState===1&&ws.send(JSON.stringify({to:id,data:o}))}catch(e){}},
    close(){if(!c.open)return;c.open=false;conns.delete(id);try{ws&&ws.readyState===1&&ws.send(JSON.stringify({t:'kick',to:id}))}catch(e){}h.close&&h.close()}};conns.set(id,c);GAME.addConn(c);return c};
  const dropAll=()=>{for(const c of [...conns.values()]){c.open=false;c._h.close&&c._h.close()}conns.clear()};
  const open=()=>{if(stopped)return;clearTimeout(again);try{if(ws){ws.onclose=null;ws.close()}}catch(e){}HN.open=false;let w;try{w=ws=new WebSocket(relayWs(d.code,'host'))}catch(e){again=setTimeout(open,3000);return}
   w.onopen=()=>{try{w.send(JSON.stringify({t:'claim',key:d.key}))}catch(e){}};
   w.onmessage=e=>{if(w!==ws||e.data==='pong')return;let m;try{m=JSON.parse(e.data)}catch(x){return}
    if(m.t==='ok'){retry=0;fails=0;everOk=true;HN.open=true;HN.err='';connState(true);dropAll();(m.players||[]).forEach(mk);clearInterval(ping);ping=setInterval(()=>{try{w.readyState===1&&w.send('ping')}catch(x){}},25000);GAME.pushHost();return}
    if(m.t==='open'){conns.has(m.id)||mk(m.id);return}
    if(m.t==='close'){const c=conns.get(m.id);if(c){c.open=false;conns.delete(m.id);c._h.close&&c._h.close()}return}
    if(typeof m.from==='string'){const c=conns.get(m.from)||mk(m.from);c._h.data&&c._h.data(m.data)}};
   w.onclose=e=>{if(w!==ws||stopped)return;clearInterval(ping);HN.open=false;dropAll();
    if(e.code===4403){stopped=true;if(empty()){newHost();return}HN.err='Another computer is hosting a game with this code. Start a new game.';connState(true);REDRAW&&REDRAW();return}   // someone else has this code: a new game takes another
    if(e.code===4000){stopped=true;HN.err='This game is now open in another tab or window. Carry on there, or reload this page to bring it back here.';connState(true);REDRAW&&REDRAW();return}
    connState(false);REDRAW&&REDRAW();
    if(!everOk&&++fails>=3){stopped=true;d.via='direct';store.set('xl-host',d);direct();return}   // the relay answered but its connection will not open (or it has gone): this game goes the direct way
    again=setTimeout(open,Math.min(8000,1000*++retry))}};
  HN.reopen=()=>{if(!stopped&&(!ws||ws.readyState>1))open()};HN.stop=()=>{stopped=true;clearTimeout(again);clearInterval(ping);try{if(ws){ws.onclose=null;ws.close()}}catch(e){}};open();REDRAW&&REDRAW()};
 GAME.pushHost();
 if(d.via==='relay'&&d.key)return relay();if(d.via==='direct')return direct();
 relayAsk('health').then(r=>{if(run!==HN.run||!HN.host)return;d.via=r&&r.ok?'relay':'direct';if(d.via==='relay')d.key=rid(24);store.set('xl-host',d);d.via==='relay'?relay():direct()})}   // the relay if it answers, otherwise the direct way: decided once for a game
function toast(t){$('#live').textContent=t;const e=$('#herr');if(e){e.textContent=t;setTimeout(()=>e.textContent='',4000)}}
function announce(m){LB.start=Object.fromEntries((LB.shown||[]).map((p,i)=>[p.id,i]));rdShow(m)}
function lbHtml(b,cap){return `<ol class="g-lb${b.length>12&&cap>12?' g-lb-2':''}">${b.slice(0,cap).map((p,i)=>{const was=LB.start?LB.start[p.id]:undefined,mv=was===undefined?0:was-i;
 return `<li data-id="${p.id}" data-t="${p.total}"><span class="g-rk">${['🥇','🥈','🥉'][i]||i+1}</span><span class="g-nm">${esc(p.name)}${p.jumper===1?' 🧶':''}${p.ice===1?' 🧊':''}</span><span class="g-mv ${mv>0?'up':mv<0?'down':''}">${mv?`<span aria-hidden="true">${mv>0?'▲':'▼'}${Math.abs(mv)}</span><span class="g-sr">${mv>0?'up':'down'} ${Math.abs(mv)}</span>`:''}</span><span class="g-sc"><span class="g-tot">${f(p.total)}</span><span class="g-bk">🐷 ${f(p.bank)}</span></span></li>`}).join('')}</ol>`}
function drawHost(){const m=H,joinUrl=linkFor(m.code);
 if(m.phase==='lobby'){LB.shown=LB.start=null;const rdy=m.board.filter(p=>p.ready).length;$('#app').innerHTML=`<div class="g-lobby"><section class="g-sheet g-red g-board-code"><div class="g-code-main">
  <p class="g-goto">Go to <b>${esc(HERE)}</b>, choose <b>Student</b> and type the game code</p>
  <div class="g-bigcode" role="img" aria-label="Game code ${esc(m.code.split('').join(' '))}">${m.code.split('').map((d,i)=>`<span${i===3?' class="g-gap"':''}>${esc(d)}</span>`).join('')}</div>
  <p class="g-share">Or share this link, for example in Google Classroom: <b class="g-url">${esc(joinUrl)}</b> <button class="g-btn g-btn-sm" id="cp">Copy link</button></p></div>
  ${(q=>q?`<div class="g-qrbox">${q}<span>or scan to join</span></div>`:'')(qrSvg(joinUrl,'QR code: the link to join this game'))}</section>
  <section class="g-sheet g-roster">${netHtml(true)}<h2>${m.board.length} student${m.board.length===1?'':'s'} joined <span class="g-count">${rdy} grid${rdy===1?'':'s'} ready</span></h2>
  <div class="g-names">${m.board.map(p=>`<span class="g-name ${p.on?'':'off'} ${p.ready?'rdy':''}"><span class="g-name-n">${esc(p.name)}</span>${p.ready?'<span class="g-ok">ready</span>':'<span class="g-fill">filling…</span>'}<button class="g-x" data-k="${p.id}" title="Remove ${esc(p.name)}" aria-label="Remove ${esc(p.name)}">×</button></span>`).join('')||'<span class="g-small">Waiting for students to join…</span>'}</div>
  <div class="g-ctrl"><button class="g-btn g-btn-red g-btn-big" id="start" ${m.board.length?'':'disabled'}>Start the game</button></div>
  <p class="g-small g-centre">Students who haven't finished their grid get a random one when you start. Late joiners get a random grid with every square called so far.</p><p class="g-keep">Keep this page open and in front. Students join from their own devices, not from another tab on this one.</p><div class="g-err g-centre" id="herr" role="alert"></div></section></div>`;
  $('#netfold')&&($('#netfold').ontoggle=e=>{HN.fold=e.target.open});$('#cp').onclick=async()=>{try{await navigator.clipboard.writeText(joinUrl);$('#cp').textContent='Copied'}catch(e){prompt('Copy:',joinUrl)}};$('#start').onclick=()=>send({t:'start'});$$('.g-x').forEach(b=>b.onclick=()=>send({t:'kick',pid:b.dataset.k}));return}
 const left=REFS.filter(r=>!m.called.includes(r)),waiting=m.pending.length||m.chooser,end=m.phase==='end',hold=!end&&busy();
 if(!LB.shown||!hold)LB.shown=m.board;                                                            // the table keeps its old order until the scenes have been shown
 const old=new Map($$('.g-lb li').map(li=>[li.dataset.id,[li.getBoundingClientRect().top,+li.dataset.t]]));
 const n=m.called.length,rd=(m.rounds||[]).find(r=>r.n===n),evs=m.events||[],queued=new Set(ST.q.map(e=>e.id));
 const money=rd?Object.entries(rd.money).sort((a,b)=>a[0]-b[0]).map(([v,c],i)=>`${c} ${i?'':c===1?'student ':'students '}scored ${f(v)}`).join(' · '):'';
 const INST=['bomb','doves','bank','jumper','ice','turkey'],cur=evs.filter(e=>e.n===n),inst=cur.filter(e=>INST.includes(e.kind)&&!(e.kind==='turkey'&&e.outcome==='done')),dec=cur.filter(e=>!INST.includes(e.kind)),earlier=evs.filter(e=>e.n<n&&e.kind!=='turkey').reverse();
 const row=e=>e.kind==='turkey'?`<li class="g-act is-done"><span class="g-act-e" aria-hidden="true">🦃</span><span class="g-act-t">${esc(sentence(e))}</span></li>`:
  `<li><button class="g-act ${queued.has(e.id)?'is-q':'is-done'}" data-ev="${e.id}"><span class="g-act-e" aria-hidden="true">${IT[e.kind][0]}</span><span class="g-act-t">${queued.has(e.id)?`<b>${esc(e.actor.name)}</b> · ${nice(e.kind)}`:esc(sentence(e))}</span><span class="g-act-r">${queued.has(e.id)?'about to show':'Replay'}</span></button></li>`;
 const choosing=(m.chooser?`<li class="g-act is-ch"><span class="g-act-e" aria-hidden="true">🦃</span><span class="g-act-t"><b>${esc(m.chooser)}</b> choose the next square <small>on your own device</small></span></li>`:'')+
  m.pending.map(p=>`<li class="g-act is-ch"><span class="g-act-e" aria-hidden="true">${IT[p.kind][0]}</span><span class="g-act-t"><b>${esc(p.name)}</b> ${ASK[p.kind]} <small>${nice(p.kind)}</small></span><span class="g-ring" data-u="${p.until}" data-secs="${p.secs||25}"></span></li>`).join('');
 const callText=!left.length?'All 49 squares called':hold?'Showing what happened…':waiting?`Waiting for ${m.pending.length+(m.chooser?1:0)} to choose…`:'Call next square';
 $('#app').innerHTML=`${netHtml(false)}<div class="g-host${end?' g-ended':''}"><section class="g-sheet g-h-grid"><div class="g-grid" id="tg"><span class="g-lab g-corner"></span>${[...COLS].map(c=>`<span class="g-lab">${c}</span>`).join('')}${ROWS.map(r=>`<span class="g-lab">${r}</span>`+[...COLS].map(c=>{const ref=c+r,i=m.called.indexOf(ref);return `<button class="g-cell ${i>=0?'done':''} ${ref===m.last?'last':''}" data-r="${ref}" ${i>=0?'disabled':''}>${ref}${i>=0?`<span class="o">${i+1}</span>`:''}</button>`}).join('')).join('')}</div>
  <p class="g-foot"><span>Game code <b>${esc(spaced(m.code))}</b></span><span>${n} of 49 called</span><span>${esc(HERE)}</span></p></section>
  <section class="g-sheet g-red g-now${choosing||inst.length||dec.length?' has-acts':''}">${end?endHtml(m.board):`<div class="g-nowtop"><p class="g-kick">${m.last?`Square ${n} of 49`:'Ready to start'}</p><div class="g-ref">${m.last||'–'}</div>${money?`<p class="g-money">${money}</p>`:m.last?'':'<p class="g-money">Call the first square when everyone is looking.</p>'}</div>
  <div class="g-ctrl"><button class="g-btn g-btn-red g-btn-big" id="call" ${left.length&&!waiting&&!hold?'':'disabled'}>${callText}</button><button class="g-btn g-btn-line-red g-btn-big" id="pick" aria-pressed="${pickMode}" ${left.length&&!waiting&&!hold?'':'disabled'}>I'll choose</button></div><div class="g-err" id="herr" role="alert"></div>
  <div class="g-acts">${choosing?`<h3 class="g-acth">Needs to choose</h3><ul class="g-actl">${choosing}</ul><button class="g-btn g-btn-sm" id="skip">Don't wait: choose for them</button>`:''}
   ${inst.length?`<h3 class="g-acth">Happens straight away</h3><ul class="g-actl">${inst.map(row).join('')}</ul>`:''}${dec.length?`<h3 class="g-acth">Decided</h3><ul class="g-actl">${dec.map(row).join('')}</ul>`:''}
   ${m.last&&!choosing&&!cur.length?'<p class="g-none">No specials on this square.</p>':''}
   ${earlier.length?`<h3 class="g-acth g-acth-old">The two squares before</h3><ul class="g-actl g-actl-old">${earlier.map(row).join('')}</ul>`:''}</div>
  <button class="g-link" id="endg">End game now</button>`}</section>
  <section class="g-sheet g-h-board"><h2 class="g-h3">${end?'Final table':'Leaderboard'} <span class="g-count">running total + bank</span></h2>${lbHtml(end?m.board:LB.shown,end?60:12)}${!end&&LB.shown.length>12?`<p class="g-small">+ ${LB.shown.length-12} more</p>`:''}</section>
  <section class="g-sheet g-h-feed"><h2 class="g-h3">Game log</h2><div class="g-feed">${m.feed.slice().reverse().map(e=>`<div class="k-${e.kind}">${esc(e.txt)}</div>`).join('')}</div></section></div>`;
 tick();$('#netfold')&&($('#netfold').ontoggle=e=>{HN.fold=e.target.open});$('#call')&&($('#call').onclick=hostCall);$('#pick')&&($('#pick').onclick=()=>{pickMode=!pickMode;drawHost()});$('#skip')&&($('#skip').onclick=()=>send({t:'skipwait'}));
 $('#endg')&&($('#endg').onclick=()=>{if(confirm('End the game now and show the winners?'))send({t:'end'})});
 $('#again')&&($('#again').onclick=()=>{if(confirm('Start again with the same class? Scores go back to zero and everyone fills a new grid.')){stReset(false);ST.primed=true;send({t:'again'})}});
 $$('.g-act[data-ev]').forEach(b=>b.onclick=()=>stOne(evs.find(e=>e.id===+b.dataset.ev)));
 if(pickMode)$$('#tg .g-cell:not(.done)').forEach(b=>b.classList.add('pick'));$$('#tg .g-cell').forEach(b=>b.onclick=()=>{if(!pickMode||busy())return;pickMode=false;send({t:'call',ref:b.dataset.r})});
 if(old.size)$$('.g-lb li').forEach(li=>{const o=old.get(li.dataset.id);if(!o)return;const dy=o[0]-li.getBoundingClientRect().top;         // rows slide to their new places, totals count
  if(dy&&!calm()){li.style.transition='none';li.style.transform=`translateY(${dy}px)`;li.getBoundingClientRect();li.style.transition='transform .8s cubic-bezier(.2,.7,.2,1)';li.style.transform=''}
  if(o[1]!==+li.dataset.t)countTo(li.querySelector('.g-tot'),o[1],+li.dataset.t,800)})}
function hostCall(){if(anim||busy())return;const left=REFS.filter(r=>!H.called.includes(r));if(!left.length){send({t:'call'});return}
 anim=true;const ref=left[crypto.getRandomValues(new Uint32Array(1))[0]%left.length];rdClear();rdRoll(H,ref,true,()=>{anim=false;send({t:'call',ref,roll:true})})}   // the roll picks the square, lands on it, then calls it
function tick(){$$('[data-u]').forEach(s=>{const left=Math.max(0,(+s.dataset.u-Date.now())/1000),bare=s.classList.contains('g-ring')||s.classList.contains('g-md-secs');s.textContent=Math.ceil(left)+(bare?'':'s');if(s.dataset.secs)s.style.setProperty('--p',Math.min(1,left/+s.dataset.secs).toFixed(3))})}setInterval(tick,1000);
// the podium is a small bar chart: second, first, third
function podium(b,key){return `<div class="g-podium">${[1,0,2].map(i=>b[i]?`<div class="p${i+1}"><span class="g-pn">${esc(b[i].name)}</span><span class="g-pt">${f(b[i][key])}</span><i>${['🥇','🥈','🥉'][i]}</i></div>`:'').join('')}</div>`}
function endHtml(b){return `<p class="g-kick">Final scores</p><h2 class="g-over">${b[0]?esc(b[0].name)+' wins!':'Game over!'}</h2>${podium(b,'total')}<div class="g-ctrl"><button class="g-btn g-btn-big" id="again">Play again with the same class</button></div><p class="g-small g-centre">Same students, new grids, scores back to zero. Nobody needs to join again.</p>`}
// ---------------------------------------------------------------- STUDENT
let ME=null,code=null,sel=null,draft={},seenNews=0;
// getting through to the teacher's computer: through the relay when the game is there, directly otherwise. Three stages, each with a time limit, a few fresh tries, then a plain explanation. Never an endless "Joining…".
const STAGES={find:['Finding the game…',10000],dial:["Connecting to the teacher's computer…",12000],grid:['Getting your grid…',10000],away:["The teacher's page is not connected just now. Waiting for it…",45000]},TRIES=3;
const AWAY="The teacher's page is not connected. Waiting for it…";
const ADVICE=`<ol class="g-advice"><li><b>Check the code</b> on the board.</li><li>Ask your teacher to <b>keep the game page open and in front</b> on their computer.</li><li>If you are on school Wi-Fi, <b>try mobile data</b>, or the other way round: some networks block the game's connection.</li></ol>`;
let JOIN=null;
document.addEventListener('visibilitychange',()=>{const J=JOIN;if(J&&!J.stopped&&!document.hidden&&J.stage==='in'&&((J.conn&&!J.conn.open)||(J.ws&&J.ws.readyState>1)))J.fail('drop')});   // a phone coming back from sleep checks its link at once
function join(){const c=$('#jc').value.replace(/\D/g,''),n=$('#jn').value.trim();if(c.length!==6){$('#jerr').textContent='The game code has 6 digits.';return}if(n.length<2){$('#jerr').textContent='Type your first name.';return}
 code=c;try{history.replaceState(null,'','?code='+c+KEEP+(new URLSearchParams(location.search).get('ice')?'&ice=none':''))}catch(e){}
 playing(true);stReset(true);ME=null;REDRAW=()=>ME&&drawPupil();if(JOIN)JOIN.stop();
 const J=JOIN={n:0,gen:0,stage:'',timer:null,wait:null,stopped:false,conn:null,ws:null,ping:null,path:null,fell:false,unavail:0,away:false,facts:{relay:'not tried',service:'not tried',teacher:'not found yet',link:'not tried',ice:''}};
 const toks=()=>store.get('xl-tok')||{},forget=()=>{const a=toks();delete a[c];store.set('xl-tok',a)};let tokTried=false;
 const hello=()=>{const t=toks()[c];tokTried=!!t;return t?{t:'join',token:t}:{t:'join',name:n}};
 const shut=()=>{J.gen++;clearTimeout(J.timer);clearTimeout(J.wait);clearInterval(J.ping);try{J.conn&&J.conn.close()}catch(e){}try{peer&&peer.destroy()}catch(e){}try{if(J.ws){J.ws.onclose=null;J.ws.close()}}catch(e){}J.conn=J.ws=null};
 const back=msg=>{J.stop();home(msg||'','student');if(n!=='(rejoining)'&&$('#jn'))$('#jn').value=n};
 J.stop=()=>{J.stopped=true;shut();connState(true);$('#conn').textContent='Reconnecting…'};
 const order=['find','dial','grid'],max=()=>ME?TRIES+2:J.path==='relay'?2:TRIES;
 const sheet=()=>{if(J.stopped)return;
  if(ME){$('#conn').textContent=J.away?AWAY:`Reconnecting… try ${Math.max(1,J.n)} of ${max()}`;connState(false);return}        // in a game: the grid stays, a small tag says what is happening
  const at=J.stage==='away'?'dial':J.stage;
  $('#app').innerHTML=`<div class="g-narrow"><section class="g-sheet g-green g-joining" role="status"><p class="g-kick">Joining game ${esc(spaced(c))}</p>
   <ol class="g-stages">${order.map(k=>`<li class="${k===at?'now':order.indexOf(k)<order.indexOf(at)?'done':''}">${STAGES[k==='dial'&&J.stage==='away'?'away':k][0]}</li>`).join('')}</ol>
   <p class="g-small">${J.n>1?`<b>Try ${J.n} of ${max()}.</b> `:''}${J.stage==='away'?'Your teacher needs to have the game page open.':J.fell?'Trying a direct connection instead.':J.path==='relay'?`Connecting through ${esc(RH)}.`:'This usually takes a few seconds.'}</p><button class="g-link" id="jstop">Change the code or name</button></section></div>`;
  $('#jstop').onclick=()=>back()};
 const stage=s=>{J.stage=s;clearTimeout(J.timer);J.timer=setTimeout(()=>fail(s==='find'?'service':s==='dial'?'link':s==='away'?'away':'answer'),STAGES[s][1]);sheet()};
 const fail=why=>{if(J.stopped)return;const f=J.facts;try{const pc=J.conn&&J.conn.peerConnection;if(pc)f.ice=pc.iceConnectionState}catch(e){}
  if(J.path==='relay')f.relay={link:'game found, but the connection failed',answer:"connected, but no answer from the teacher's page",away:"connected, but the teacher's page is not",drop:'connected, then dropped',service:'not reached'}[why]||f.relay;
  else{if(why==='service')f.service='not reached';if(why==='link'||why==='ice'){f.link='failed';if(f.teacher!=='not found')f.teacher='found'}if(why==='answer')f.link='open, but no answer';if(why==='drop')f.link='dropped'}
  shut();J.away=false;if(ME)sheet();
  if(J.n<max())J.wait=setTimeout(attempt,ME?Math.min(5000,900*(J.n+1)):700);
  else if(J.path==='relay'&&!J.fell&&!ME){J.fell=true;J.path='direct';J.n=0;attempt()}          // the relay way failed: one go at the direct way before giving up
  else giveUp()};
 J.fail=fail;
 const giveUp=()=>{const was=!!ME,f=J.facts,tries=`${J.n} ${J.n===1?'try':'tries'}`;J.stop();unmodal();ME=null;$('#stage').classList.remove('show');
  const direct=f.service==='not tried'?'':`direct: game service: ${f.service} · teacher's computer: ${f.teacher} · direct link: ${f.link}${f.ice?' (ice: '+esc(f.ice)+')':''}`;
  const diag=[RELAY_ON?`through ${esc(RH)}: ${f.relay}`:'',direct].filter(Boolean).join(' · ')+` (${tries})`;
  $('#app').innerHTML=`<div class="g-narrow"><section class="g-sheet g-red g-cant" role="alert"><p class="g-kick">${was?'Connection lost':'Could not join'}</p><h2>${was?"We lost the link to the teacher's computer":"We could not get through to the teacher's computer"}</h2>
   ${was?"<p>Your grid and your score are safe on the teacher's computer. Try again to carry on.</p>":''}${ADVICE}
   <div class="g-ctrl g-left"><button class="g-btn g-btn-green g-btn-big" id="jretry">Try again</button><button class="g-btn" id="jback">Change the code or name</button></div>
   <p class="g-diag">For your teacher or IT: ${diag}</p></section></div>`;
  $('#jretry').onclick=()=>{home('','student');$('#jc').value=c;$('#jn').value=n;join()};$('#jback').onclick=()=>back();$('#jretry').focus()};
 const handler=m=>{
  if(m.t==='error'){
   if(tokTried){tokTried=false;forget();if(!ME&&n!=='(rejoining)'){send({t:'join',name:n});return}return back('Your place in that game was not found. Type your first name to join again.')}   // a saved place the teacher's computer no longer knows: join afresh
   if(!ME)back(m.msg);else $('#live').textContent=m.msg;return}
  if(m.t==='joined'){const all=toks();all[c]=m.token;store.set('xl-tok',all);return}
  if(m.t==='gone'){forget();back('You were removed from the game. Join again with your real first name.');return}
  if(m.t==='me'){clearTimeout(J.timer);J.stage='in';J.n=0;J.unavail=0;J.away=false;connState(true);$('#conn').textContent='Reconnecting…';
   const prev=ME;ME=m;if(prev&&m.last&&m.last!==prev.last)try{pupilAnnounce(m,prev)}catch(e){console.error(e)}   /* the big result must never stop the screen below (choosing a name) from being drawn */;if(prev&&prev.phase==='end'&&m.phase==='lobby'){draft={};sel=null;stReset(true);ST.primed=true}stageFeed(m.events);drawPupil();if(m.phase==='end'&&prev&&prev.phase!=='end')confetti()}};
 // through the relay: one ordinary secure web connection; the relay says whether the teacher's page is there
 const dialRelay=g=>{const live=()=>g===J.gen&&!J.stopped;stage('dial');let ws;try{ws=J.ws=new WebSocket(relayWs(c,'player'))}catch(e){return fail('link')}
  send=o=>{try{ws.readyState===1&&ws.send(JSON.stringify({data:o}))}catch(e){}};
  J.ping=setInterval(()=>{try{ws.readyState===1&&ws.send('ping')}catch(e){}},25000);
  ws.onmessage=e=>{if(!live()||e.data==='pong')return;let m;try{m=JSON.parse(e.data)}catch(x){return}
   if(m.t==='hello'||m.t==='host'){const on=m.t==='hello'?m.host:m.on;J.facts.relay=on?'connected':"connected, but the teacher's page is not";
    if(on){J.away=false;if(ME){$('#conn').textContent='Reconnecting…';clearTimeout(J.timer);J.timer=setTimeout(()=>fail('answer'),STAGES.grid[1])}else stage('grid');send(hello())}
    else{J.away=true;if(ME){clearTimeout(J.timer);sheet()}else stage('away')}return}
   if('data' in m)handler(m.data)};
  ws.onclose=()=>{if(live())fail(J.stage==='dial'?'link':'drop')}};
 const dial=p=>{const g=J.gen,live=()=>g===J.gen&&!J.stopped;stage('dial');const cn=J.conn=p.connect(PID(c),{reliable:true});send=o=>{try{cn.open&&cn.send(o)}catch(e){}};
  cn.on('open',()=>{if(!live())return;J.facts.link='open';J.facts.teacher='found';stage('grid');cn.send(hello())});
  cn.on('data',m=>{if(live())handler(m)});
  cn.on('close',()=>{if(live())fail(J.stage==='dial'?'link':'drop')});cn.on('error',()=>{if(live())fail(J.stage==='dial'?'link':'drop')});
  const pc=cn.peerConnection;if(pc&&pc.addEventListener){const chk=()=>{if(!live())return;J.facts.ice=pc.iceConnectionState;if(pc.iceConnectionState==='failed'||pc.connectionState==='failed')fail(J.stage==='dial'?'ice':'drop')};   // the browser says the direct link failed: no need to wait out the timer
   pc.addEventListener('iceconnectionstatechange',chk);pc.addEventListener('connectionstatechange',chk)}};
 const attempt=async()=>{if(J.stopped)return;shut();J.n++;const g=J.gen,live=()=>g===J.gen&&!J.stopped;stage('find');
  if(!J.path){const r=await relayAsk(c);if(!live())return;J.facts.relay=!RELAY_ON?'switched off':r?(r.host?'game found':'no game there'):'not reached';J.path=r&&r.host?'relay':'direct'}   // is this game on the relay? Asked once; the answer decides the way in
  if(J.path==='relay')return dialRelay(g);
  if(J.facts.service==='not tried')J.facts.service='not reached';
  let p;try{p=peer=new Peer(peerOpt())}catch(e){return fail('service')}   // a fresh Peer on every try
  p.on('open',()=>{if(!live())return;J.facts.service='reached';dial(p)});p.on('disconnected',()=>{if(live())try{p.reconnect()}catch(e){}});
  p.on('error',e=>{if(!live())return;
   if(e.type==='peer-unavailable'){J.facts.teacher='not found';if(J.fell)return fail('nobody');if(!ME&&++J.unavail>=2)return back('No game with that code is running. Check the code on the board.');   // asked twice, a moment apart, in case the teacher's page was only reloading
    shut();if(!ME)J.n--;else sheet();if(ME&&J.n>=TRIES+2)return giveUp();J.wait=setTimeout(attempt,2500);return}
   if(['network','server-error','socket-error','socket-closed','browser-incompatible','webrtc'].includes(e.type))fail(J.stage==='find'?'service':J.stage==='dial'?'link':'drop')})};
 attempt()}
const face=id=>id[0]==='m'?`<span class="v">${id.slice(1)}</span>`:`<span class="e">${IT[id][0]}</span>`;
let LAND={ref:null,until:0};
/* A student's own result, big (9 Dec 2026): points show their own sum (total before + the points = the new total, counting up); a special shows what it does. */
function pupilAnnounce(m,prev){LAND={ref:m.last,until:Date.now()+4500};const it=m.grid&&m.grid[m.last];if(!it){overlay('Square called',m.last,'',2600);return}
 const money=it[0]==='m',v=money?+it.slice(1):0,before=money?(prev&&typeof prev.score==='number'?prev.score:m.score-v):0,after=money?before+v:0;
 tone(money?880:600,.15);if(money)tone(1175,.2,.15);
 overlay('Square '+(m.crossed||[]).length+' · '+m.last,'','',money?4200:m.action||m.choosing?2400:3400);
 const o=$('#ov');o.classList.add('pr-on');setTimeout(()=>o.classList.remove('pr-on'),money?4300:3500);
 $('#ovMsg').innerHTML=money?`<div class="pr pr-money"><span class="pr-big">+${f(v)}</span><span class="pr-lab">points</span>
   <div class="pr-sum"><span class="pr-k">Your running total</span><span class="pr-eq"><b>${f(before)}</b><i>+</i><b class="pr-add">${f(v)}</b><i>=</i><b class="pr-new">${f(before)}</b></span></div></div>`
  :`<div class="pr pr-sp ${['thief','scrooge','swap','bomb'].includes(it)?'bad':'good'}"><span class="pr-ic" aria-hidden="true">${IT[it][0]}</span><span class="pr-big">${IT[it][1]}</span><span class="pr-what">${esc(IT[it][2])}</span></div>`;
 $('#live').textContent=money?`${m.last}: plus ${f(v)}. Your total is ${f(before)} plus ${f(v)}, which makes ${f(after)}.`:`${m.last}: ${IT[it][1]}. ${IT[it][2]}`;
 if(money)setTimeout(()=>countTo($('#ov .pr-new'),before,after,1100),calm()?0:900)}
function remaining(){const used={};Object.values(draft).forEach(id=>used[id]=(used[id]||0)+1);return ITEMS.map(it=>({...it,left:it.n-(used[it.id]||0)}))}
const nameOf=id=>id[0]==='m'?id.slice(1)+' points':IT[id][1];
function drawPupil(){const m=ME;
 if(m.phase==='lobby'&&!m.ready){const rem=remaining(),n=Object.keys(draft).length;$('#app').innerHTML=`<div class="g-me g-filling"><section class="g-sheet g-green g-m-pal"><h2>Hi ${esc(m.name)}! Fill your grid <span class="g-count">${n} of 49</span></h2>
  <p class="g-small">Pick a square, then tap where it goes. Tap a filled square to take it out.</p><div class="g-pal">${rem.map(it=>`<button class="g-pi" data-id="${it.id}" aria-pressed="${sel===it.id}" aria-label="${esc(nameOf(it.id))}, ${it.left} left" ${it.left?'':'disabled'}>${it.id[0]==='m'?`<b class="g-pv">${it.id.slice(1)}</b>`:`<span class="g-pe">${IT[it.id][0]}</span><span class="g-pn2">${IT[it.id][1]}</span>`}<span class="c">${it.left}</span></button>`).join('')}</div>
  <p class="g-sel" id="selinfo">${sel?(sel[0]==='m'?`Placing: <b>${sel.slice(1)} points</b>`:`Placing: ${IT[sel][0]} <b>${IT[sel][1]}</b> · ${esc(IT[sel][2])}`):'Nothing picked yet.'}</p></section>
  <section class="g-sheet g-m-grid">${gridHtml(draft,[],null,true)}
  <div class="g-ctrl g-left"><button class="g-btn" id="rnd">Fill the rest at random</button><button class="g-btn g-btn-green" id="rdy" ${n===49?'':'disabled'}>My grid is ready</button></div></section>
  <section class="g-sheet g-m-key">${keyHtml()}</section></div>`;
  $$('.g-pi').forEach(b=>b.onclick=()=>{sel=b.dataset.id;drawPupil()});$$('#pg .g-cell').forEach(b=>b.onclick=()=>{const r=b.dataset.r;if(draft[r]){delete draft[r]}else if(sel){const it=remaining().find(i=>i.id===sel);if(it&&it.left){draft[r]=sel;if(it.left===1)sel=(remaining().find(i=>i.left)||{}).id||null}}drawPupil()});
  $('#rnd').onclick=()=>{const pool=[];remaining().forEach(it=>{for(let i=0;i<it.left;i++)pool.push(it.id)});for(let i=pool.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[pool[i],pool[j]]=[pool[j],pool[i]]}REFS.filter(r=>!draft[r]).forEach((r,i)=>draft[r]=pool[i]);drawPupil()};
  $('#rdy').onclick=()=>send({t:'grid',grid:draft});return}
 if(m.phase==='lobby'){$('#app').innerHTML=`<div class="g-narrow g-ready"><section class="g-sheet g-green g-centre"><p class="g-kick">Grid ready</p><h2>Ready, ${esc(m.name)}!</h2><p>Look at the board: the game starts soon.</p><div class="g-ctrl"><button class="g-btn" id="edit">Change my grid</button></div></section><section class="g-sheet">${gridHtml(m.grid,[],null,false)}</section></div>`;$('#edit').onclick=()=>{draft={...m.grid};send({t:'unready'})};return}
 const hold=m.phase!=='end'&&busy(),real={score:m.score,bank:m.bank};if(!PSH.shown||!hold)PSH.shown=real;const d=PSH.shown,was=PSH.drawn||d;   // totals wait for the scene, then count to their new value
 const wait=m.phase==='play'&&!m.action&&!m.choosing&&m.waiting&&m.waiting.length?`<div class="g-waitline" role="status"><i aria-hidden="true"></i>Waiting for ${esc(names(m.waiting))} to choose…</div>`:'';
 $('#app').innerHTML=`<div class="g-me">${m.phase==='end'?`<section class="g-sheet g-red g-m-end"><p class="g-kick">Final scores</p><h2 class="g-over">Game over!</h2><p class="g-came">You came <b>${m.rank}${['th','st','nd','rd'][(m.rank%100>10&&m.rank%100<14)?0:Math.min(m.rank%10,4)%4]||'th'}</b> of ${m.of} with <b>${f(m.score+m.bank)}</b>.</p>${podium(m.top,'total')}</section>`:''}
 <div class="g-score"><div><span>Running total</span><b id="mySc">${f(was.score)}</b></div><div><span>🐷 Bank</span><b id="myBk">${f(was.bank)}</b></div><div><span>Position</span><b>${m.rank}<small>/${m.of}</small></b></div></div>
 <section class="g-sheet g-m-grid">${m.choosing?'<div class="g-wait">🦃 <b>Carve the Turkey!</b> Tap the square you want the teacher to call next.</div>':''}${wait}${gridHtml(m.grid,m.crossed,m.last,false,m.choosing)}</section>
 <section class="g-sheet g-m-side"><div class="g-held"><div class="h ${m.jumper===1?'has':''} ${m.jumper===2?'used':''}">🧶 Warm Jumper<br><span class="g-small">${['not found','ready: blocks the next attack','used'][m.jumper]}</span></div><div class="h ${m.ice===1?'has':''} ${m.ice===2?'used':''}">🧊 Ice<br><span class="g-small">${['not found','ready: reflects the next attack','used'][m.ice]}</span></div></div>
 <div class="g-feed">${m.news.slice().reverse().map(t=>`<div>${esc(t)}</div>`).join('')||'<div class="g-small">Squares appear here as the teacher calls them. You don\'t need to tap anything.</div>'}</div></section></div>`;
 countTo($('#mySc'),was.score,d.score,800);countTo($('#myBk'),was.bank,d.bank,800);PSH.drawn=d;
 if(m.choosing)$$('#pg .g-cell:not(.crossed)').forEach(b=>{b.classList.add('pick');b.onclick=()=>send({t:'choose',ref:b.dataset.r})});
 if(m.action&&m.phase==='play')actionModal(m.action);else unmodal();pump()}
function gridHtml(grid,crossed,last,edit,choosing){return `<div class="g-grid g-pgrid" id="pg"><span class="g-lab g-corner"></span>${[...COLS].map(c=>`<span class="g-lab">${c}</span>`).join('')}${ROWS.map(r=>`<span class="g-lab">${r}</span>`+[...COLS].map(c=>{const ref=c+r,id=grid&&grid[ref],x=crossed.includes(ref);
 return `<button class="g-cell pc ${id?'is-'+id:''} ${x?'crossed':''} ${ref===last?'lastme':''}${ref===LAND.ref&&Date.now()<LAND.until?' landing':''}" data-r="${ref}" aria-label="${ref}${id?': '+(id[0]==='m'?id.slice(1)+' points':IT[id][1]):''}${x?', called':''}" ${!edit&&!choosing?'tabindex="-1"':''}>${id?face(id):''}</button>`}).join('')).join('')}</div>`}
function keyHtml(){return `<p class="g-kick">What the specials do</p><ul class="g-key">${Object.values(IT).map(i=>`<li><span aria-hidden="true">${i[0]}</span> <b>${i[1]}</b> ${i[2]}</li>`).join('')}</ul>`}
let actKey='';function actionModal(a){const k=a.kind+a.until;if(actKey===k&&$('#md').classList.contains('show'))return;actKey=k;const [ic,nm]=IT[a.kind],tot=a.until-Date.now();
 modal(`<p class="g-md-kick">Your turn, ${esc(ME.name)}</p><div class="g-md-head"><span class="g-md-ic" aria-hidden="true">${ic}</span><h2 id="mdT">${nm}</h2><span class="g-md-secs" data-u="${a.until}" title="Seconds left"></span></div>
  <p class="g-md-ask">${ASK[a.kind][0].toUpperCase()+ASK[a.kind].slice(1)}</p><div class="g-targets">${a.targets.map(t=>`<button data-t="${t.id}">${esc(t.name)}</button>`).join('')}</div><div class="g-timer"><i id="abar" style="width:${Math.max(0,Math.min(100,tot/250)).toFixed(1)}%"></i></div><p class="g-small">If time runs out, the computer chooses the player with the biggest running total.</p>`);
 tick();try{navigator.vibrate&&navigator.vibrate(150)}catch(e){}
 $$('#mdBox [data-t]').forEach(b=>b.onclick=()=>{send({t:'act',target:b.dataset.t});unmodal()});requestAnimationFrame(()=>{const bar=$('#abar');if(bar){bar.style.transition=`width ${Math.max(0,tot)/1000}s linear`;bar.style.width='0%'}})}
// ---------------------------------------------------------------- start
const P=new URLSearchParams(location.search);const savedTok=store.get('xl-tok')||{};
if(P.get('code')&&savedTok[P.get('code')]){code=P.get('code');home('','student');$('#jn').value='(rejoining)';join()}else home();
}
