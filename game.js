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
      board: this.board(), pending: Object.entries(g.pending).map(([pid, a]) => ({ name: g.players[pid]?.name, kind: a.kind, until: a.until })),
      chooser: g.chooser ? g.players[g.chooser]?.name : null };
  }
  playerView(pid) {
    const g = this.g, p = g.players[pid]; if (!p) return { t: 'gone' };
    const b = this.board(); const rank = b.findIndex(x => x.id === pid) + 1;
    return { t: 'me', code: g.code, phase: g.phase, name: p.name, grid: p.grid, ready: p.ready, crossed: g.called, last: g.last, score: p.score, bank: p.bank, jumper: p.jumper, ice: p.ice,
      rank, of: b.length, news: p.news.slice(-12), action: g.pending[pid] ? { kind: g.pending[pid].kind, until: g.pending[pid].until, targets: b.filter(x => x.id !== pid).map(x => ({ id: x.id, name: x.name })) } : null,
      choosing: g.chooser === pid && g.phase === 'play', left: REFS.filter(r => !g.called.includes(r)),
      top: g.phase === 'end' ? b.slice(0, 3).map(x => ({ name: x.name, total: x.total })) : null };
  }
  pushHost() { this.local(this.hostView()); }
  pushPlayer(pid) { for (const [ws, m] of this.socks) if (m.pid === pid) this.send(ws, this.playerView(pid)); }
  pushAll() { this.save(); this.pushHost(); for (const pid of Object.keys(this.g.players)) this.pushPlayer(pid); }
  feed(txt, kind = '') { this.g.feed.push({ txt, kind, at: Date.now() }); }
  news(pid, txt) { const p = this.g.players[pid]; if (p) p.news.push(txt); }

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
        return this.call(ref, !!m.ref);
      }
      if (m.t === 'skipwait') { for (const pid of Object.keys(g.pending)) this.autoAct(pid); if (g.chooser) { this.feed(`${g.players[g.chooser]?.name || 'A student'} ran out of time to choose`, ''); g.chooser = null; } return this.pushAll(); }
      if (m.t === 'end') { g.phase = 'end'; this.finish(); return this.pushAll(); }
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
    for (const pid of Object.keys(g.players)) this.resolve(pid, ref, false);
    if (g.called.length === 49 && !Object.keys(g.pending).length) { g.phase = 'end'; this.finish(); }
    this.pushAll();
  }
  resolve(pid, ref, quiet) {
    const g = this.g, p = g.players[pid]; if (!p || !p.grid) return; const it = p.grid[ref];
    if (it[0] === 'm') { const v = +it.slice(1); p.score += v; if (!quiet) this.news(pid, `${ref}: +${v.toLocaleString('en-GB')}`); return; }
    const say = t => { if (!quiet) { this.news(pid, `${ref}: ${t}`); } };
    switch (it) {
      case 'doves': p.score *= 2; say('🕊️ Two Turtle Doves: score doubled!'); if (!quiet) this.feed(`${p.name}: 🕊️ doubled to ${p.score.toLocaleString('en-GB')}`); break;
      case 'bomb': say('💣 Chocolate Bomb: running total wiped out!'); if (!quiet && p.score) this.feed(`${p.name}: 💣 Chocolate Bomb!`, 'bad'); p.score = 0; break;
      case 'bank': p.bank += p.score; say(`🐷 Piggy Bank: banked ${p.score.toLocaleString('en-GB')}`); p.score = 0; break;
      case 'jumper': p.jumper = 1; say('🧶 Warm Jumper: you are shielded from the next attack'); break;
      case 'ice': p.ice = 1; say('🧊 Ice: the next attack bounces back'); break;
      case 'turkey': if (quiet) break; say('🦃 Carve the Turkey: you choose the next square!'); if (!g.chooser) { g.chooser = pid; this.feed(`${p.name}: 🦃 chooses the next square`, 'big'); } break;
      default: // targeted
        if (quiet) break;
        g.pending[pid] = { kind: it, until: Date.now() + ACTION_SECONDS * 1000 };
        say({ thief: '🦹 Present Pincher: choose who to steal from', hug: '☃️ Warm Hug: choose who gets 1000 points', swap: '🎁 Gift Exchange: choose who to swap with', scrooge: "🎩 Scrooge: choose whose points to wipe out" }[it]);
        clearTimeout(this.timers[pid]); this.timers[pid] = setTimeout(() => { if (this.g.pending[pid]) { this.autoAct(pid); this.pushAll(); } }, ACTION_SECONDS * 1000 + 300);
    }
  }
  autoAct(pid) {
    const ids = Object.keys(this.g.players).filter(k => k !== pid); if (!ids.length) { delete this.g.pending[pid]; return; }
    const best = ids.sort((a, b) => this.g.players[b].score - this.g.players[a].score)[0];       // timed out: aims at the top running total
    this.news(pid, '⏰ Time ran out, so the computer chose for you'); this.applyAction(pid, best);
  }
  applyAction(pid, tid) {
    const g = this.g, a = g.players[pid], t = g.players[tid], kind = g.pending[pid].kind; delete g.pending[pid]; clearTimeout(this.timers[pid]);
    const f = n => n.toLocaleString('en-GB');
    if (kind === 'hug') { t.score += 1000; this.news(pid, `☃️ You gave ${t.name} 1000 points`); this.news(tid, `☃️ ${a.name} gave you 1000 points!`); this.feed(`☃️ ${a.name} gave ${t.name} 1000 points`); }
    else {
      let from = a, to = t;                            // attacker, victim
      if (t.jumper === 1) { t.jumper = 2; this.news(tid, `🧶 Your Warm Jumper blocked ${a.name}'s ${this.label(kind)}`); this.news(pid, `🧶 ${t.name}'s Warm Jumper blocked you`); this.feed(`🧶 ${t.name} blocked ${a.name}'s ${this.label(kind)}`, 'big'); this.checkEnd(); return; }
      if (t.ice === 1) { t.ice = 2; from = t; to = a; this.news(tid, `🧊 Your Ice sent ${a.name}'s ${this.label(kind)} straight back!`); this.news(pid, `🧊 ${t.name}'s Ice reflected it back at you!`); this.feed(`🧊 ${t.name}'s Ice reflected ${a.name}'s ${this.label(kind)}!`, 'big'); }
      if (kind === 'thief') { const v = to.score; from.score += v; to.score = 0; this.news(from === a ? pid : tid, `🦹 You took ${f(v)} from ${to.name}`); this.news(to === a ? pid : tid, `🦹 ${from.name} took your ${f(v)}!`); this.feed(`🦹 ${from.name} stole ${f(v)} from ${to.name}`, 'bad'); }
      if (kind === 'scrooge') { const v = to.score; to.score = 0; this.news(from === a ? pid : tid, `🎩 You wiped out ${to.name}'s ${f(v)}`); this.news(to === a ? pid : tid, `🎩 ${from.name} wiped out your ${f(v)}!`); this.feed(`🎩 ${from.name} wiped out ${to.name}'s points`, 'bad'); }
      if (kind === 'swap') { const x = from.score; from.score = to.score; to.score = x; this.news(pid, `🎁 Scores swapped with ${t.name}`); this.news(tid, `🎁 ${a.name} swapped scores with you`); this.feed(`🎁 ${from.name} and ${to.name} swapped scores`); }
    }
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
function overlay(top,ref,msg,ms=4000){$('#ovTop').textContent=top||'';$('#ovRef').textContent=ref||'';$('#ovMsg').textContent=msg||'';const o=$('#ov');o.classList.add('show');clearTimeout(overlay.t);overlay.t=setTimeout(()=>o.classList.remove('show'),ms);o.onclick=()=>o.classList.remove('show')}
function modal(html){$('#mdBox').innerHTML=html;$('#md').classList.add('show')}function unmodal(){$('#md').classList.remove('show')}
// ---------------------------------------------------------------- peer-to-peer link (no server, no accounts)
const QP=new URLSearchParams(location.search);const PS=QP.get('ps');   // ?ps=host:port only for testing with a private PeerJS server
const PEER_OPT=PS?{host:PS.split(':')[0],port:+PS.split(':')[1]||9000,path:'/',secure:false,debug:0}:{debug:0};
const PID=c=>'xmasgrid-'+c;let send=()=>{},peer=null,retry=0;
function connState(on){$('#conn').classList.toggle('show',!on)}
const playing=on=>document.body.classList.toggle('g-playing',on);
// this page's own address: what goes on the board, and the link the teacher shares
const HERE=location.host+location.pathname.replace(/index\.html$/,'');
const linkFor=c=>location.origin+location.pathname+'?code='+c+(PS?'&ps='+PS:'');
const spaced=c=>c.slice(0,3)+' '+c.slice(3);
// ---------------------------------------------------------------- first screen: teacher or student, then the set-up for each
const NOTES=`<p>It needs the internet. A free public connection service (PeerJS) is used only to help the devices find each other. Students' first names go only between their devices and the teacher's computer: this site stores nothing.</p>`;
function home(err,role){playing(false);unmodal();
 const qc=(new URLSearchParams(location.search).get('code')||'').replace(/\D/g,'').slice(0,6),mine=store.get('xl-host');
 role=role||(err||qc?'student':'choose');
 const back=who=>`<p class="g-where"><span class="g-kick">${who}</span><button class="g-link" id="chg">Change</button></p>`;
 if(role==='teacher'){$('#app').innerHTML=`<div class="g-narrow">${back('Teacher')}<section class="g-sheet g-red">
  <h2>Start a game for your class</h2><p>You get a six-digit game code to show on the board. Students join on their own devices, and every square is worked out for them. <b>Your computer runs the game, so keep this page open on the board.</b></p>
  <div class="g-ctrl g-left"><button class="g-btn g-btn-red g-btn-big" id="host">Start a new game</button>${mine?`<button class="g-btn g-btn-line-red g-btn-big" id="rehost">Back to my game <span class="g-mono">${esc(spaced(String(mine.code)))}</span></button>`:''}</div>
  <div class="g-notes">${NOTES}<p>Some school networks block this kind of connection. If students cannot join, they can try mobile data, or you can ask IT.</p></div></section></div>`;
  $('#host').onclick=newHost;$('#rehost')&&($('#rehost').onclick=()=>hostGame(store.get('xl-host'),false));$('#chg').onclick=()=>home('','choose');return}
 if(role==='student'){$('#app').innerHTML=`<div class="g-narrow">${back('Student')}<section class="g-sheet g-green g-join">
  <h2>Join a game</h2><label for="jc">Game code <span class="g-hint">six digits, from the board</span></label><input class="g-in g-code" id="jc" inputmode="numeric" maxlength="6" placeholder="000000" value="${esc(qc)}" autocomplete="off">
  <label for="jn">Your first name</label><input class="g-in" id="jn" maxlength="14" autocomplete="off" placeholder="e.g. Amira">
  <button class="g-btn g-btn-green g-btn-big" id="jgo">Join the game</button><div class="g-err" id="jerr" role="alert">${esc(err||'')}</div>
  <p class="g-small">No account and no login. Use your real first name: your teacher can remove made-up names.</p></section></div>`;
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
function hostGame(d,fresh){playing(true);$('#app').innerHTML='<div class="g-sheet">Starting the game… (your computer runs the game: keep this page open)</div>';
 const onView=m=>{if(m.t==='error'){toast(m.msg);return}if(m.t!=='host')return;const prev=H;H=m;if(prev&&m.last&&m.last!==prev.last)announce(m);drawHost();if(m.phase==='end'&&prev&&prev.phase!=='end'){confetti();tone(523,.2);tone(659,.2,.2);tone(784,.4,.4)}};
 if(!GAME||GAME.g.code!==d.code)GAME=new Game(d.code,onView);
 send=o=>GAME.onMsg(null,{role:'host_local'},o);
 const open=()=>{try{peer&&peer.destroy()}catch(e){}peer=new Peer(PID(d.code),PEER_OPT);
  peer.on('open',()=>{retry=0;connState(true);GAME.pushHost()});
  peer.on('connection',c=>GAME.addConn(c));
  peer.on('disconnected',()=>{connState(false);try{peer.reconnect()}catch(e){}});
  peer.on('error',e=>{if(e.type==='unavailable-id'){if(fresh&&!GAME.g.called.length&&!Object.keys(GAME.g.players).length){newHost();return}connState(false);setTimeout(open,2500);return}
   if(['network','server-error','socket-error','socket-closed'].includes(e.type)){connState(false);setTimeout(open,Math.min(8000,1000*++retry))}})};
 open();GAME.pushHost()}
function toast(t){$('#live').textContent=t;const e=$('#herr');if(e){e.textContent=t;setTimeout(()=>e.textContent='',4000)}}
function announce(m){const n=m.called.length;speak(m.last[0]+'. '+m.last.slice(1));tone(784,.12);tone(1046,.25,.12);overlay(`Square ${n} of 49${m.chosen.includes(m.last)?' · chosen':''}`,m.last,'',3500)}
function drawHost(){const m=H,joinUrl=linkFor(m.code);
 if(m.phase==='lobby'){$('#app').innerHTML=`<div class="g-lobby"><section class="g-sheet g-red g-board-code">
  <p class="g-goto">Go to <b>${esc(HERE)}</b>, choose <b>Student</b> and type the game code</p>
  <div class="g-bigcode" role="img" aria-label="Game code ${esc(m.code.split('').join(' '))}">${m.code.split('').map((d,i)=>`<span${i===3?' class="g-gap"':''}>${esc(d)}</span>`).join('')}</div>
  <p class="g-share">Or share this link, for example in Google Classroom: <b class="g-url">${esc(joinUrl)}</b> <button class="g-btn g-btn-sm" id="cp">Copy link</button></p></section>
  <section class="g-sheet"><h2>${m.board.length} student${m.board.length===1?'':'s'} joined <span class="g-count">${m.board.filter(p=>p.ready).length} grid${m.board.filter(p=>p.ready).length===1?'':'s'} ready</span></h2>
  <div class="g-names">${m.board.map(p=>`<span class="g-name ${p.on?'':'off'}"><span class="g-name-n">${esc(p.name)}</span>${p.ready?'<span class="g-ok">ready</span>':'<span class="g-fill">filling…</span>'}<button class="g-x" data-k="${p.id}" title="Remove ${esc(p.name)}" aria-label="Remove ${esc(p.name)}">×</button></span>`).join('')||'<span class="g-small">Waiting for students to join…</span>'}</div>
  <div class="g-ctrl"><button class="g-btn g-btn-red g-btn-big" id="start" ${m.board.length?'':'disabled'}>Start the game</button></div>
  <p class="g-small g-centre">Students who haven't finished their grid get a random one when you start. Late joiners get a random grid with every square called so far.</p><div class="g-err g-centre" id="herr" role="alert"></div></section></div>`;
  $('#cp').onclick=async()=>{try{await navigator.clipboard.writeText(joinUrl);$('#cp').textContent='Copied'}catch(e){prompt('Copy:',joinUrl)}};$('#start').onclick=()=>send({t:'start'});$$('.g-x').forEach(b=>b.onclick=()=>send({t:'kick',pid:b.dataset.k}));return}
 const left=REFS.filter(r=>!m.called.includes(r)),waiting=m.pending.length||m.chooser;
 $('#app').innerHTML=`<div class="g-host"><section class="g-sheet g-h-grid"><div class="g-grid" id="tg"><span class="g-lab g-corner"></span>${[...COLS].map(c=>`<span class="g-lab">${c}</span>`).join('')}${ROWS.map(r=>`<span class="g-lab">${r}</span>`+[...COLS].map(c=>{const ref=c+r,i=m.called.indexOf(ref);return `<button class="g-cell ${i>=0?'done':''} ${ref===m.last?'last':''}" data-r="${ref}" ${i>=0?'disabled':''}>${ref}${i>=0?`<span class="o">${i+1}</span>`:''}</button>`}).join('')).join('')}</div>
  <p class="g-foot"><span>Game code <b>${esc(spaced(m.code))}</b></span><span>${m.called.length} of 49 called</span><span>${esc(HERE)}</span></p></section>
  <section class="g-sheet g-red g-now">${m.phase==='end'?endHtml(m.board):`<p class="g-kick">${m.last?'Last square':'Ready'}</p><div class="g-ref">${m.last||'–'}</div>
  ${waiting?`<div class="g-wait">${m.chooser?`<div>🦃 <b>${esc(m.chooser)}</b> is choosing the next square on their device…</div>`:''}${m.pending.map(p=>`<div>⏳ ${esc(p.name)} is choosing who to ${({thief:'steal from',hug:'give 1000 to',swap:'swap with',scrooge:'wipe out'})[p.kind]} (<span data-u="${p.until}"></span>)</div>`).join('')}<button class="g-btn g-btn-sm" id="skip">Don't wait: choose for them</button></div>`:''}
  <div class="g-ctrl"><button class="g-btn g-btn-red g-btn-big" id="call" ${left.length&&!waiting?'':'disabled'}>Call next square</button><button class="g-btn g-btn-line-red g-btn-big" id="pick" aria-pressed="${pickMode}" ${left.length&&!waiting?'':'disabled'}>I'll choose</button></div>
  <div class="g-err" id="herr" role="alert"></div><button class="g-link" id="endg">End game now</button>`}</section>
  <section class="g-sheet g-h-board"><h2 class="g-h3">Leaderboard <span class="g-count">running total + bank</span></h2><ol class="g-lb">${m.board.slice(0,12).map((p,i)=>`<li><span class="g-rk">${['🥇','🥈','🥉'][i]||i+1}</span><span class="g-nm">${esc(p.name)}${p.jumper===1?' 🧶':''}${p.ice===1?' 🧊':''}</span><span class="g-sc">${f(p.total)}<span class="g-bk">🐷 ${f(p.bank)}</span></span></li>`).join('')}</ol>${m.board.length>12?`<p class="g-small">+ ${m.board.length-12} more</p>`:''}</section>
  <section class="g-sheet g-h-feed"><h2 class="g-h3">What's happening</h2><div class="g-feed">${m.feed.slice().reverse().map(e=>`<div class="k-${e.kind}">${esc(e.txt)}</div>`).join('')}</div></section></div>`;
 tick();$('#call')&&($('#call').onclick=hostCall);$('#pick')&&($('#pick').onclick=()=>{pickMode=!pickMode;drawHost()});$('#skip')&&($('#skip').onclick=()=>send({t:'skipwait'}));
 $('#endg')&&($('#endg').onclick=()=>{if(confirm('End the game now and show the winners?'))send({t:'end'})});
 if(pickMode)$$('#tg .g-cell:not(.done)').forEach(b=>b.classList.add('pick'));$$('#tg .g-cell').forEach(b=>b.onclick=()=>{if(!pickMode)return;pickMode=false;send({t:'call',ref:b.dataset.r})})}
function hostCall(){if(anim)return;const left=$$('#tg .g-cell:not(.done)');if(calm()||!left.length){send({t:'call'});return}anim=true;let n=0,prev;(function hop(){if(prev)prev.classList.remove('flash');if(n>=12){anim=false;send({t:'call'});return}prev=left[Math.random()*left.length|0];prev.classList.add('flash');tone(500+n*30,.05,0,'square',.1);n++;setTimeout(hop,40+n*9)})()}
function tick(){$$('[data-u]').forEach(s=>s.textContent=Math.max(0,Math.ceil((+s.dataset.u-Date.now())/1000))+'s')}setInterval(tick,1000);
// the podium is a small bar chart: second, first, third
function podium(b,key){return `<div class="g-podium">${[1,0,2].map(i=>b[i]?`<div class="p${i+1}"><span class="g-pn">${esc(b[i].name)}</span><span class="g-pt">${f(b[i][key])}</span><i>${['🥇','🥈','🥉'][i]}</i></div>`:'').join('')}</div>`}
function endHtml(b){return `<p class="g-kick">Final scores</p><h2 class="g-over">Game over!</h2>${podium(b,'total')}`}
// ---------------------------------------------------------------- STUDENT
let ME=null,code=null,sel=null,draft={},seenNews=0;
function join(){const c=$('#jc').value.replace(/\D/g,''),n=$('#jn').value.trim();if(c.length!==6){$('#jerr').textContent='The game code has 6 digits.';return}if(n.length<2){$('#jerr').textContent='Type your first name.';return}
 code=c;try{history.replaceState(null,'','?code='+c+(PS?'&ps='+PS:''))}catch(e){}playing(true);$('#app').innerHTML='<div class="g-sheet">Joining…</div>';
 const handler=m=>{
  if(m.t==='error'){if(!ME){stop();home(m.msg)}else{$('#live').textContent=m.msg}return}
  if(m.t==='joined'){const all=store.get('xl-tok')||{};all[c]=m.token;store.set('xl-tok',all);return}
  if(m.t==='gone'){stop();const all=store.get('xl-tok')||{};delete all[c];store.set('xl-tok',all);home('You were removed from the game. Join again with your real first name.');return}
  if(m.t==='me'){const prev=ME;ME=m;if(prev&&m.last&&m.last!==prev.last)pupilAnnounce(m);if(prev&&m.news.length>prev.news.length&&!(m.last!==prev.last))newsPop(m);drawPupil();if(m.phase==='end'&&prev&&prev.phase!=='end')confetti()}};
 let conn=null,stopped=false,tries=0;const stop=()=>{stopped=true;try{conn&&conn.close()}catch(e){}try{peer&&peer.destroy()}catch(e){}};
 const hello=()=>{const t=(store.get('xl-tok')||{})[c];return t?{t:'join',token:t}:{t:'join',name:n}};
 const dial=()=>{if(stopped)return;conn=peer.connect(PID(c),{reliable:true});send=o=>{try{conn&&conn.open&&conn.send(o)}catch(e){}};
  conn.on('open',()=>{tries=0;connState(true);conn.send(hello())});conn.on('data',handler);
  conn.on('close',()=>{if(stopped)return;connState(false);setTimeout(dial,Math.min(6000,800*++tries))})};
 peer=new Peer(PEER_OPT);peer.on('open',dial);peer.on('disconnected',()=>{try{peer.reconnect()}catch(e){}});
 peer.on('error',e=>{if(e.type==='peer-unavailable'){if(!ME){stop();home('No game with that code is running. Check the code on the board.')}else{connState(false);setTimeout(dial,2500)}}
  else if(['network','server-error','socket-error','socket-closed'].includes(e.type)&&!ME){stop();home('Could not connect. Check the internet connection and try again.')}})}
const face=id=>id[0]==='m'?`<span class="v">${id.slice(1)}</span>`:`<span class="e">${IT[id][0]}</span>`;
function pupilAnnounce(m){const it=m.grid&&m.grid[m.last];const msg=it?(it[0]==='m'?`+${f(it.slice(1))} points`:`${IT[it][0]} ${IT[it][1]}`):'';tone(it&&it[0]==='m'?880:600,.15);overlay('Square called',m.last,msg,m.action||m.choosing?1800:2600)}
function newsPop(m){const t=m.news[m.news.length-1];if(/took your|wiped out your|reflected it back at you|blocked|gave you|swapped scores with you/.test(t)){tone(300,.2);overlay('',t.split(' ')[0],t.slice(t.indexOf(' ')+1),3500)}}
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
 $('#app').innerHTML=`<div class="g-me">${m.phase==='end'?`<section class="g-sheet g-red g-m-end"><p class="g-kick">Final scores</p><h2 class="g-over">Game over!</h2><p class="g-came">You came <b>${m.rank}${['th','st','nd','rd'][(m.rank%100>10&&m.rank%100<14)?0:Math.min(m.rank%10,4)%4]||'th'}</b> of ${m.of} with <b>${f(m.score+m.bank)}</b>.</p>${podium(m.top,'total')}</section>`:''}
 <div class="g-score"><div><span>Running total</span><b>${f(m.score)}</b></div><div><span>🐷 Bank</span><b>${f(m.bank)}</b></div><div><span>Position</span><b>${m.rank}<small>/${m.of}</small></b></div></div>
 <section class="g-sheet g-m-grid">${m.choosing?'<div class="g-wait">🦃 <b>Carve the Turkey!</b> Tap the square you want the teacher to call next.</div>':''}${gridHtml(m.grid,m.crossed,m.last,false,m.choosing)}</section>
 <section class="g-sheet g-m-side"><div class="g-held"><div class="h ${m.jumper===1?'has':''} ${m.jumper===2?'used':''}">🧶 Warm Jumper<br><span class="g-small">${['not found','ready: blocks the next attack','used'][m.jumper]}</span></div><div class="h ${m.ice===1?'has':''} ${m.ice===2?'used':''}">🧊 Ice<br><span class="g-small">${['not found','ready: reflects the next attack','used'][m.ice]}</span></div></div>
 <div class="g-feed">${m.news.slice().reverse().map(t=>`<div>${esc(t)}</div>`).join('')||'<div class="g-small">Squares appear here as the teacher calls them. You don\'t need to tap anything.</div>'}</div></section></div>`;
 if(m.choosing)$$('#pg .g-cell:not(.crossed)').forEach(b=>{b.classList.add('pick');b.onclick=()=>send({t:'choose',ref:b.dataset.r})});
 if(m.action)actionModal(m.action);else unmodal()}
function gridHtml(grid,crossed,last,edit,choosing){return `<div class="g-grid g-pgrid" id="pg"><span class="g-lab g-corner"></span>${[...COLS].map(c=>`<span class="g-lab">${c}</span>`).join('')}${ROWS.map(r=>`<span class="g-lab">${r}</span>`+[...COLS].map(c=>{const ref=c+r,id=grid&&grid[ref],x=crossed.includes(ref);
 return `<button class="g-cell pc ${id?'is-'+id:''} ${x?'crossed':''} ${ref===last?'lastme':''}" data-r="${ref}" aria-label="${ref}${id?': '+(id[0]==='m'?id.slice(1)+' points':IT[id][1]):''}${x?', called':''}" ${!edit&&!choosing?'tabindex="-1"':''}>${id?face(id):''}</button>`}).join('')).join('')}</div>`}
function keyHtml(){return `<p class="g-kick">What the specials do</p><ul class="g-key">${Object.values(IT).map(i=>`<li><span aria-hidden="true">${i[0]}</span> <b>${i[1]}</b> ${i[2]}</li>`).join('')}</ul>`}
let actKey='';function actionModal(a){const k=a.kind+a.until;if(actKey===k&&$('#md').classList.contains('show'))return;actKey=k;const [ic,nm,does]=IT[a.kind];
 modal(`<div class="g-md-ic" aria-hidden="true">${ic}</div><h2 id="mdT">${nm}</h2><p><b>${does}.</b> Who?</p><div class="g-targets">${a.targets.map(t=>`<button data-t="${t.id}">${esc(t.name)}</button>`).join('')}</div><div class="g-timer"><i id="abar" style="width:100%"></i></div><p class="g-small">If time runs out, the computer chooses the player with the biggest running total.</p>`);
 $$('#mdBox [data-t]').forEach(b=>b.onclick=()=>{send({t:'act',target:b.dataset.t});unmodal()});const tot=a.until-Date.now();requestAnimationFrame(()=>{const bar=$('#abar');if(bar){bar.style.transition=`width ${Math.max(0,tot)/1000}s linear`;bar.style.width='0%'}})}
// ---------------------------------------------------------------- start
const P=new URLSearchParams(location.search);const savedTok=store.get('xl-tok')||{};
if(P.get('code')&&savedTok[P.get('code')]){code=P.get('code');home('','student');$('#jn').value='(rejoining)';join()}else home();
}
