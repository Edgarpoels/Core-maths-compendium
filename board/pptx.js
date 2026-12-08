/* DNEP board: PowerPoint (.pptx) reader. Turns a deck into board pages (see the contract in board/loaders.js):
 * a background (slide fill, master and layout artwork, grey boxes for charts) and movable layers (text boxes,
 * pictures, shapes, groups, tables), the on-click builds as steps, speaker notes, links and embedded media.
 * Needs JSZip (vendor/jszip-3.10.1) and board/pptx-draw.js. Exposes window.DNEPPptx.parse(arrayBuffer, opts). */
(function () {
  'use strict';
  var D = window.DNEPPptxDraw;
  var kids = D.kids, kid = D.kid, desc = D.desc, firstDesc = D.firstDesc, path = D.path, num = D.num, at = D.at, EMU = D.EMU;
  var NS_R = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
  var docCounter = 0;

  // ---------- package ----------
  function Pkg(zip) {
    this.zip = zip; this.xml = new Map(); this.rels = new Map(); this.lower = null;
  }
  Pkg.prototype.file = function (p) {
    var f = this.zip.file(p); if (f) return f;
    if (!this.lower) { var m = this.lower = new Map(); this.zip.forEach(function (n, e) { m.set(n.toLowerCase(), e); }); }
    return this.lower.get(p.toLowerCase()) || null;
  };
  Pkg.prototype.xmlOf = function (p) {
    if (!p) return Promise.resolve(null);
    if (!this.xml.has(p)) {
      var f = this.file(p);
      this.xml.set(p, f ? f.async('string').then(parseXml) : Promise.resolve(null));
    }
    return this.xml.get(p);
  };
  Pkg.prototype.relsOf = function (p) {
    if (!this.rels.has(p)) {
      var i = p.lastIndexOf('/'), rp = p.slice(0, i) + '/_rels/' + p.slice(i + 1) + '.rels';
      this.rels.set(p, this.xmlOf(rp).then(function (x) {
        var map = {};
        if (x) kids(x.documentElement, 'Relationship').forEach(function (r) {
          var ext = at(r, 'TargetMode') === 'External', t = at(r, 'Target') || '';
          map[at(r, 'Id')] = { type: (at(r, 'Type') || '').split('/').pop(), external: ext, target: ext ? t : resolvePart(p, t) };
        });
        return map;
      }));
    }
    return this.rels.get(p);
  };
  function parseXml(t) {
    var x = new DOMParser().parseFromString(t, 'application/xml');
    if (x.getElementsByTagName('parsererror').length) return null;
    return x;
  }
  function resolvePart(base, target) {
    if (target.charAt(0) === '/') return target.slice(1);
    var parts = base.split('/'); parts.pop();
    target.split('/').forEach(function (s) { if (s === '..') parts.pop(); else if (s !== '.' && s) parts.push(s); });
    return parts.join('/');
  }
  function relOfType(rels, type) { for (var k in rels) if (rels[k].type === type) return rels[k]; return null; }

  // ---------- theme ----------
  function parseTheme(x) {
    var t = { colours: {}, major: 'Calibri Light', minor: 'Calibri', fills: [], lines: [], bgFills: [] };
    if (!x) return t;
    var cs = firstDesc(x, 'clrScheme');
    if (cs) for (var c = cs.firstElementChild; c; c = c.nextElementSibling) {
      var v = c.firstElementChild; if (!v) continue;
      t.colours[c.localName] = v.localName === 'srgbClr' ? at(v, 'val') : (at(v, 'lastClr') || ({ windowText: '000000', window: 'FFFFFF' })[at(v, 'val')] || '000000');
    }
    var mj = path(firstDesc(x, 'fontScheme'), 'majorFont', 'latin'), mn = path(firstDesc(x, 'fontScheme'), 'minorFont', 'latin');
    if (mj && at(mj, 'typeface')) t.major = at(mj, 'typeface');
    if (mn && at(mn, 'typeface')) t.minor = at(mn, 'typeface');
    var fs = firstDesc(x, 'fmtScheme');
    t.fills = kids(kid(fs, 'fillStyleLst'), '*').length ? [] : [];
    function list(el) { var o = []; for (var c2 = el && el.firstElementChild; c2; c2 = c2.nextElementSibling) o.push(c2); return o; }
    t.fills = list(kid(fs, 'fillStyleLst')); t.lines = list(kid(fs, 'lnStyleLst')); t.bgFills = list(kid(fs, 'bgFillStyleLst'));
    return t;
  }
  function fillOfEl(el, cx) { return el ? D.fill({ firstElementChild: el }, cx) : undefined; }

  // ---------- small helpers ----------
  function xfrmOf(x) {
    if (!x) return null;
    var off = kid(x, 'off'), ext = kid(x, 'ext');
    if (!off || !ext) return null;
    var chOff = kid(x, 'chOff'), chExt = kid(x, 'chExt');
    return {
      x: num(at(off, 'x')) / EMU, y: num(at(off, 'y')) / EMU, w: num(at(ext, 'cx')) / EMU, h: num(at(ext, 'cy')) / EMU,
      rot: num(at(x, 'rot')) / 60000, flipH: at(x, 'flipH') === '1' || at(x, 'flipH') === 'true', flipV: at(x, 'flipV') === '1' || at(x, 'flipV') === 'true',
      chOff: chOff ? { x: num(at(chOff, 'x')) / EMU, y: num(at(chOff, 'y')) / EMU } : null,
      chExt: chExt ? { w: num(at(chExt, 'cx')) / EMU, h: num(at(chExt, 'cy')) / EMU } : null
    };
  }
  function nvOf(el) { return kid(el, 'nvSpPr') || kid(el, 'nvCxnSpPr') || kid(el, 'nvPicPr') || kid(el, 'nvGraphicFramePr') || kid(el, 'nvGrpSpPr') || kid(el, 'nvContentPartPr'); }
  function phOf(el) { var nv = nvOf(el); return path(nv, 'nvPr', 'ph'); }
  function normType(t) { return t === 'ctrTitle' ? 'title' : (!t || t === 'subTitle' || t === 'obj' || t === 'body') ? 'body' : t; }
  function indexPhs(tree) {
    var out = [];
    if (!tree) return out;
    (function walk(t) {
      for (var c = t.firstElementChild; c; c = c.nextElementSibling) {
        if (c.localName === 'grpSp') { walk(c); continue; }
        var ph = phOf(c); if (ph) out.push({ type: at(ph, 'type'), idx: at(ph, 'idx'), el: c });
      }
    })(tree);
    return out;
  }
  function findPh(info, ph, byTypeOnly) {
    if (!info || !ph) return null;
    var type = at(ph, 'type'), idx = at(ph, 'idx'), nt = normType(type), i;
    if (!byTypeOnly && idx != null) for (i = 0; i < info.phs.length; i++) if (info.phs[i].idx === idx) return info.phs[i].el;
    for (i = 0; i < info.phs.length; i++) if ((info.phs[i].type || null) === (type || null) && type) return info.phs[i].el;
    for (i = 0; i < info.phs.length; i++) if (normType(info.phs[i].type) === nt) return info.phs[i].el;
    return null;
  }
  function textOf(txBody) { return desc(txBody, 't').map(function (t) { return t.textContent; }).join(''); }
  function uniq(a) { return Array.from(new Set(a)); }
  function listSlides(nums) {
    nums = Array.from(nums).sort(function (a, b) { return a - b; });
    var parts = [], i = 0;
    while (i < nums.length) { var j = i; while (j + 1 < nums.length && nums[j + 1] === nums[j] + 1) j++; parts.push(j - i >= 2 ? nums[i] + '–' + nums[j] : j > i ? nums[i] + ', ' + nums[j] : String(nums[i])); i = j + 1; }
    var s = parts.length > 1 ? parts.slice(0, -1).join(', ') + ' and ' + parts[parts.length - 1] : parts[0];
    return (nums.length > 1 ? 'slides ' : 'slide ') + s;
  }
  function safeHref(u) { return /^(https?:|mailto:)/i.test((u || '').trim()) ? u.trim() : null; }

  // ---------- text styles ----------
  function applyRPr(r, el, cx, isRun) {
    if (!el) return r;
    var a;
    if ((a = at(el, 'sz')) != null) r.sz = num(a, 1800) / 100;
    if ((a = at(el, 'b')) != null) r.b = a === '1' || a === 'true';
    if ((a = at(el, 'i')) != null) r.i = a === '1' || a === 'true';
    if ((a = at(el, 'u')) != null) r.u = a !== 'none';
    if ((a = at(el, 'strike')) != null) r.strike = a !== 'noStrike';
    if ((a = at(el, 'baseline')) != null) r.baseline = num(a) / 100000;
    if ((a = at(el, 'cap')) != null) r.cap = a;
    if ((a = at(el, 'spc')) != null) r.spc = num(a) / 100;
    for (var c = el.firstElementChild; c; c = c.nextElementSibling) {
      switch (c.localName) {
        case 'solidFill': r.c = D.colour(c, cx) || r.c; break;
        case 'gradFill': r.c = D.firstColourOfFill(D.gradFill(c, cx)) || r.c; break;
        case 'noFill': r.c = [0, 0, 0, 0]; break;
        case 'latin': if (at(c, 'typeface')) r.font = at(c, 'typeface'); break;
        case 'highlight': r.hl = D.colour(c, cx); break;
        case 'hlinkClick': if (isRun) r.link = linkOf(c, cx); break;
      }
    }
    return r;
  }
  function applyPPr(o, el, cx) {
    if (!el) return o;
    var a;
    if ((a = at(el, 'algn')) != null) o.algn = a;
    if ((a = at(el, 'marL')) != null) o.marL = num(a) / EMU;
    if ((a = at(el, 'indent')) != null) o.indent = num(a) / EMU;
    if ((a = at(el, 'defTabSz')) != null) o.defTab = num(a) / EMU;
    function spc(e) { var p = kid(e, 'spcPct'), t = kid(e, 'spcPts'); return t ? { pts: num(at(t, 'val')) / 100 } : p ? { pct: num(at(p, 'val'), 100000) / 100000 } : null; }
    for (var c = el.firstElementChild; c; c = c.nextElementSibling) {
      switch (c.localName) {
        case 'lnSpc': o.lnSpc = spc(c); break;
        case 'spcBef': o.spcBef = spc(c); break;
        case 'spcAft': o.spcAft = spc(c); break;
        case 'buClrTx': o.buClr = null; break;
        case 'buClr': o.buClr = D.colour(c, cx); break;
        case 'buSzTx': o.buSzPct = null; o.buSzPts = null; break;
        case 'buSzPct': o.buSzPct = num(at(c, 'val'), 100000) / 100000; o.buSzPts = null; break;
        case 'buSzPts': o.buSzPts = num(at(c, 'val')) / 100; o.buSzPct = null; break;
        case 'buFontTx': o.buFont = null; break;
        case 'buFont': o.buFont = at(c, 'typeface'); break;
        case 'buNone': o.bu = { kind: 'none' }; break;
        case 'buAutoNum': o.bu = { kind: 'num', scheme: at(c, 'type'), startAt: num(at(c, 'startAt'), 1) }; break;
        case 'buChar': o.bu = { kind: 'char', char: at(c, 'char') || '•' }; break;
        case 'buBlip': o.bu = { kind: 'char', char: '•' }; break;
        case 'tabLst': o.tabs = kids(c, 'tab').map(function (t) { return num(at(t, 'pos')) / EMU; }).sort(function (x, y) { return x - y; }); break;
        case 'defRPr': applyRPr(o.r, c, cx, false); break;
      }
    }
    return o;
  }
  function linkOf(h, cx) {
    var id = h.getAttributeNS(NS_R, 'id') || at(h, 'r:id'), action = at(h, 'action') || '';
    var rel = id && cx.rels ? cx.rels[id] : null;
    if (/jump=nextslide/.test(action)) return { action: 'next' };
    if (/jump=previousslide/.test(action)) return { action: 'prev' };
    if (/jump=firstslide/.test(action)) return { action: 'first' };
    if (/jump=lastslide/.test(action)) return { action: 'last' };
    if (rel && rel.type === 'slide') return { slide: rel.target };
    if (rel && rel.external) { var u = safeHref(rel.target); return u ? { href: u } : null; }
    return null;
  }
  // chain: list of { lst: <lstStyle-like> } or { r: {...} } from weakest to strongest
  function levelProps(chain, lvl, cx) {
    var o = { r: {} };
    for (var i = 0; i < chain.length; i++) {
      var c = chain[i];
      if (c.lst) applyPPr(o, kid(c.lst, 'lvl' + (lvl + 1) + 'pPr'), cx);
      else if (c.r) Object.assign(o.r, c.r);
    }
    return o;
  }
  function resolveFont(f, theme) {
    if (!f) return theme.minor;
    if (f.charAt(0) === '+') return /^\+mj/.test(f) ? theme.major : theme.minor;
    return f;
  }
  // build the text model used by DNEPPptxDraw.layoutText
  function textBody(txBody, bodyChain, styleChain, sc, cx) {
    if (!txBody) return null;
    var hasText = false;
    var bp = { l: 91440, t: 45720, r: 91440, b: 45720, anchor: 't', anchorCtr: false, wrap: true, vert: null, autofit: null };
    bodyChain.concat([kid(txBody, 'bodyPr')]).forEach(function (b) {
      if (!b) return;
      ['l', 't', 'r', 'b'].forEach(function (k) { var a = at(b, k + 'Ins'); if (a != null) bp[k] = num(a); });
      if (at(b, 'anchor')) bp.anchor = at(b, 'anchor');
      if (at(b, 'anchorCtr')) bp.anchorCtr = at(b, 'anchorCtr') === '1';
      if (at(b, 'wrap')) bp.wrap = at(b, 'wrap') !== 'none';
      if (at(b, 'vert')) bp.vert = at(b, 'vert') === 'horz' ? null : at(b, 'vert');
      var na = kid(b, 'normAutofit'), sa = kid(b, 'spAutoFit'), no = kid(b, 'noAutofit');
      if (na) bp.autofit = { type: 'norm', fontScale: num(at(na, 'fontScale'), 100000) / 100000, lnRed: num(at(na, 'lnSpcReduction')) / 100000 };
      else if (sa) bp.autofit = { type: 'sp' }; else if (no) bp.autofit = null;
    });
    var own = kid(txBody, 'lstStyle');
    var chain = own ? styleChain.concat([{ lst: own }]) : styleChain;
    var theme = sc.theme, paras = [];
    kids(txBody, 'p').forEach(function (p) {
      var pPr = kid(p, 'pPr'), lvl = num(at(pPr, 'lvl'));
      var o = levelProps(chain, lvl, cx); applyPPr(o, pPr, cx);
      var base = Object.assign({ sz: 18, c: [0, 0, 0, 1] }, o.r);
      var runs = [];
      function addRun(r) {
        if (r.localName === 'br') { runs.push({ br: true, s: finish(applyRPr(Object.assign({}, base), kid(r, 'rPr'), cx, false)) }); return; }
        if (r.localName !== 'r' && r.localName !== 'fld') return;
        var s = finish(applyRPr(Object.assign({}, base), kid(r, 'rPr'), cx, true));
        var t = kid(r, 't') ? kid(r, 't').textContent : '';
        if (r.localName === 'fld' && at(r, 'type') === 'slidenum') t = String(sc.index + 1);
        if (s.link) { s.u = true; if (!kid(kid(r, 'rPr'), 'solidFill') && theme.colours.hlink) s.c = D.colour({ localName: 'srgbClr', getAttribute: function () { return theme.colours.hlink; }, firstElementChild: null }, cx); }
        if (t) hasText = true;
        runs.push({ t: t, s: s });
      }
      function finish(s) { s.font = resolveFont(s.font, theme); sc.fonts.add(s.font); return s; }
      for (var c = p.firstElementChild; c; c = c.nextElementSibling) {
        if (c.localName === 'AlternateContent') { var fb = kid(c, 'Fallback') || kid(c, 'Choice'); for (var c2 = fb && fb.firstElementChild; c2; c2 = c2.nextElementSibling) addRun(c2); }
        else addRun(c);
      }
      var endS = finish(applyRPr(Object.assign({}, base), kid(p, 'endParaRPr'), cx, false));
      var bullet = null;
      if (o.bu && o.bu.kind !== 'none') {
        bullet = Object.assign({}, o.bu, { font: o.buFont ? resolveFont(o.buFont, theme) : null, c: o.buClr || null, szPct: o.buSzPct, szPts: o.buSzPts });
      }
      paras.push({ algn: o.algn, marL: o.marL || 0, indent: o.indent || 0, lnSpc: o.lnSpc, spcBef: o.spcBef, spcAft: o.spcAft, bullet: bullet, lvl: lvl, tabs: o.tabs, defTab: o.defTab, runs: runs, endS: endS });
    });
    if (!hasText) return null;
    return { ins: { l: bp.l / EMU, t: bp.t / EMU, r: bp.r / EMU, b: bp.b / EMU }, anchor: bp.anchor, anchorCtr: bp.anchorCtr, wrap: bp.wrap, vert: bp.vert, autofit: bp.autofit, paras: paras, text: paras.map(function (p) { return p.runs.map(function (r) { return r.t || ''; }).join(''); }).join(' ') };
  }

  // ---------- shapes ----------
  function geomOf(spPr) {
    var pg = kid(spPr, 'prstGeom'), cg = kid(spPr, 'custGeom');
    if (cg) return { cust: cg };
    if (pg) {
      var adj = {};
      desc(kid(pg, 'avLst'), 'gd').forEach(function (gd) { var m = /val\s+(-?[\d.]+)/.exec(at(gd, 'fmla') || ''); if (m) adj[at(gd, 'name')] = +m[1]; });
      return { prst: at(pg, 'prst') || 'rect', adj: adj };
    }
    return null;
  }
  function blipInfo(blipFill, rels, sc) {
    var blip = kid(blipFill, 'blip'); if (!blip) return null;
    var rid = blip.getAttributeNS(NS_R, 'embed'), link = blip.getAttributeNS(NS_R, 'link');
    var rel = rid && rels[rid];
    if (!rel) { if (link) sc.warn('linkedpic'); return null; }
    var p = rel.target, ext = (p.split('.').pop() || '').toLowerCase();
    var info = { path: p, ext: ext };
    desc(blip, 'svgBlip').forEach(function (s) { var r2 = rels[s.getAttributeNS(NS_R, 'embed')]; if (r2) info.svg = r2.target; });
    if ((ext === 'emf' || ext === 'wmf' || ext === 'tif' || ext === 'tiff' || ext === 'wdp') && !info.svg) { info.unsupported = ext.toUpperCase(); sc.warn(ext === 'tif' || ext === 'tiff' || ext === 'wdp' ? 'tiff' : 'emf'); }
    var sr = kid(blipFill, 'srcRect');
    if (sr) info.crop = { l: num(at(sr, 'l')) / 1e5, t: num(at(sr, 't')) / 1e5, r: num(at(sr, 'r')) / 1e5, b: num(at(sr, 'b')) / 1e5 };
    var am = kid(blip, 'alphaModFix'); if (am) info.alpha = num(at(am, 'amt'), 100000) / 100000;
    if (kid(blip, 'grayscl')) info.gray = true;
    if (kid(blipFill, 'tile')) info.tile = true;
    return info;
  }
  function fillWithBlip(f, sc, rels) {
    if (f && f.t === 'blip') { var bi = blipInfo(f.el, rels, sc); return bi ? { t: 'blip', img: bi } : null; }
    return f;
  }
  function baseItem(el, xf, sc) {
    var nv = nvOf(el), cNvPr = kid(nv, 'cNvPr');
    return {
      spid: at(cNvPr, 'id'), name: at(cNvPr, 'name') || '', descr: at(cNvPr, 'descr') || '',
      x: xf.x, y: xf.y, w: xf.w, h: xf.h, rot: xf.rot || 0, flipH: xf.flipH, flipV: xf.flipV, images: [], slide: sc.index,
      link: (kid(cNvPr, 'hlinkClick') && linkOf(kid(cNvPr, 'hlinkClick'), sc.cx)) || null
    };
  }
  function styleChainFor(ph, sc, masPh, layPh) {
    if (ph) {
      var t = normType(at(ph, 'type')), ts = sc.master && sc.master.txStyles;
      var first = ts ? (t === 'title' ? ts.title : (t === 'dt' || t === 'ftr' || t === 'sldNum' || t === 'hdr') ? ts.other : ts.body) : null;
      var chain = [];
      if (first) chain.push({ lst: first });
      var ml = kid(kid(masPh, 'txBody'), 'lstStyle'); if (ml) chain.push({ lst: ml });
      var ll = kid(kid(layPh, 'txBody'), 'lstStyle'); if (ll) chain.push({ lst: ll });
      return chain;
    }
    return sc.deck.defaultTextStyle ? [{ lst: sc.deck.defaultTextStyle }] : [];
  }
  function buildSp(el, sc, part, rels) {
    var ph = phOf(el);
    if (ph && part !== 'slide') return null; // placeholders on layouts and masters are prompts, not content
    var spPr = kid(el, 'spPr');
    var lay = ph ? findPh(sc.layout, ph) : null, mas = ph ? findPh(sc.master, ph, true) : null;
    var xf = xfrmOf(kid(spPr, 'xfrm')) || (lay && xfrmOf(path(lay, 'spPr', 'xfrm'))) || (mas && xfrmOf(path(mas, 'spPr', 'xfrm')));
    if (!xf) return null;
    var cx = Object.assign({}, sc.cx, { rels: rels });
    var it = baseItem(el, xf, Object.assign({}, sc, { cx: cx }));
    it.type = 'sp';
    var style = kid(el, 'style');
    // fill
    var f = D.fill(spPr, cx);
    if (f === undefined && lay) f = D.fill(kid(lay, 'spPr'), cx);
    if (f === undefined && mas) f = D.fill(kid(mas, 'spPr'), cx);
    if (f === undefined && style && kid(style, 'fillRef')) {
      var fr = kid(style, 'fillRef'), idx = num(at(fr, 'idx')), phc = D.colour(fr, cx);
      var fcx = Object.assign({}, cx, { phClr: phc || [0, 0, 0, 1] });
      f = idx === 0 ? null : idx >= 1001 ? fillOfEl(sc.theme.bgFills[idx - 1001], fcx) : fillOfEl(sc.theme.fills[idx - 1], fcx);
    }
    if (at(el, 'useBgFill') === '1' && sc.bgColour) f = { t: 'solid', c: sc.bgColour };
    it.fill = fillWithBlip(f, sc, rels) || null;
    if (it.fill && it.fill.t === 'blip' && it.fill.img && !it.fill.img.unsupported) it.images.push(it.fill.img.path);
    // outline
    var lnEl = kid(spPr, 'ln') || (lay && path(lay, 'spPr', 'ln')) || (mas && path(mas, 'spPr', 'ln'));
    var baseLn = null, baseCx = null;
    if (style && kid(style, 'lnRef')) {
      var lr = kid(style, 'lnRef'), li = num(at(lr, 'idx'));
      if (li > 0) { baseLn = sc.theme.lines[li - 1] || null; baseCx = Object.assign({}, cx, { phClr: D.colour(lr, cx) || [0, 0, 0, 1] }); }
    }
    it.line = D.line(lnEl, cx, baseLn, baseCx);
    // geometry
    it.geom = geomOf(spPr) || (lay && geomOf(kid(lay, 'spPr'))) || (mas && geomOf(kid(mas, 'spPr'))) || { prst: 'rect', adj: {} };
    if (it.geom.prst && !D.preset(it.geom.prst, 10, 10, {})) { sc.warn('geom', it.geom.prst); it.geom = { prst: 'rect', adj: {} }; }
    // text
    var styleChain = styleChainFor(ph, sc, mas, lay);
    if (style && kid(style, 'fontRef')) {
      var fo = kid(style, 'fontRef'), r = {};
      var fc = D.colour(fo, cx); if (fc) r.c = fc;
      if (at(fo, 'idx') === 'major') r.font = '+mj-lt'; else if (at(fo, 'idx') === 'minor') r.font = '+mn-lt';
      styleChain = styleChain.concat([{ r: r }]);
    }
    var bodyChain = [];
    if (mas) bodyChain.push(path(mas, 'txBody', 'bodyPr'));
    if (lay) bodyChain.push(path(lay, 'txBody', 'bodyPr'));
    it.body = textBody(kid(el, 'txBody'), bodyChain, styleChain, sc, cx);
    var txX = xfrmOf(kid(el, 'txXfrm'));
    if (txX) it.txRect = [txX.x - it.x, txX.y - it.y, txX.x - it.x + txX.w, txX.y - it.y + txX.h];
    var visible = (it.fill && it.fill.t !== 'grp') || it.line;
    it.kind = it.body && !visible ? 'text' : 'shape';
    if (!it.body && !visible && !it.link) return null;
    return it;
  }
  function buildPic(el, sc, part, rels) {
    var ph = phOf(el);
    var spPr = kid(el, 'spPr');
    var lay = ph ? findPh(sc.layout, ph) : null, mas = ph ? findPh(sc.master, ph, true) : null;
    var xf = xfrmOf(kid(spPr, 'xfrm')) || (lay && xfrmOf(path(lay, 'spPr', 'xfrm'))) || (mas && xfrmOf(path(mas, 'spPr', 'xfrm')));
    if (!xf) return null;
    var cx = Object.assign({}, sc.cx, { rels: rels });
    var it = baseItem(el, xf, Object.assign({}, sc, { cx: cx }));
    it.type = 'pic'; it.kind = 'picture';
    it.img = blipInfo(kid(el, 'blipFill'), rels, sc);
    if (it.img && !it.img.unsupported) it.images.push(it.img.svg || it.img.path);
    it.geom = geomOf(spPr);
    it.line = D.line(kid(spPr, 'ln'), cx, null, null);
    var style = kid(el, 'style');
    if (!kid(spPr, 'ln') && style && kid(style, 'lnRef') && num(at(kid(style, 'lnRef'), 'idx')) > 0) it.line = D.line(null, cx, sc.theme.lines[num(at(kid(style, 'lnRef'), 'idx')) - 1], Object.assign({}, cx, { phClr: D.colour(kid(style, 'lnRef'), cx) }));
    // embedded video / audio
    var nvPr = path(el, 'nvPicPr', 'nvPr');
    var vf = kid(nvPr, 'videoFile'), af = kid(nvPr, 'audioFile'), p14 = firstDesc(nvPr, 'media');
    if (vf || af || p14) {
      var mrel = (p14 && rels[p14.getAttributeNS(NS_R, 'embed')]) || ((vf || af) && rels[(vf || af).getAttributeNS(NS_R, 'link')]);
      it.media = { kind: vf || (!af && p14 && /video|mp4|mov|m4v|wmv|avi|webm/i.test(mrel ? mrel.target : '')) ? 'video' : 'audio', rel: mrel || null };
      if (!vf && !af && mrel && /\.(mp3|wav|m4a|wma|aac|ogg)$/i.test(mrel.target)) it.media.kind = 'audio';
    }
    if (!it.img && !it.media) return null;
    return it;
  }
  async function buildGroup(el, sc, part, rels) {
    var xf = xfrmOf(path(el, 'grpSpPr', 'xfrm'));
    if (!xf) return null;
    var it = baseItem(el, xf, sc);
    it.type = 'grp'; it.kind = 'group';
    it.chOff = xf.chOff || { x: xf.x, y: xf.y }; it.chExt = xf.chExt && xf.chExt.w ? xf.chExt : { w: xf.w || 1, h: xf.h || 1 };
    if (!it.chExt.h) it.chExt.h = xf.h || 1;
    it.children = await buildTree(el, sc, part, rels);
    if (!it.children.length) return null;
    // a flipped group mirrors where its children sit; it does not mirror their text
    if (it.flipH || it.flipV) { it.children.forEach(function (c) { mirror(c, it.flipH, it.flipV, it.chOff, it.chExt); }); it.flipH = it.flipV = false; }
    it.children.forEach(function (c) { it.images.push.apply(it.images, c.images); });
    return it;
  }
  function mirror(c, H, V, off, ext) {
    if (H) { c.x = 2 * off.x + ext.w - c.x - c.w; c.rot = -c.rot; if (c.type === 'grp') c.children.forEach(function (k) { mirror(k, true, false, c.chOff, c.chExt); }); else c.flipH = !c.flipH; }
    if (V) { c.y = 2 * off.y + ext.h - c.y - c.h; c.rot = -c.rot; if (c.type === 'grp') c.children.forEach(function (k) { mirror(k, false, true, c.chOff, c.chExt); }); else c.flipV = !c.flipV; }
  }
  async function buildFrame(el, sc, part, rels) {
    var xf = xfrmOf(kid(el, 'xfrm'));
    if (!xf) return null;
    var gd = firstDesc(el, 'graphicData'), uri = at(gd, 'uri') || '';
    var cx = Object.assign({}, sc.cx, { rels: rels });
    if (/table$/.test(uri)) return buildTable(el, sc, xf, cx);
    var it = baseItem(el, xf, sc);
    if (/diagram$/.test(uri)) {
      var g = await buildDiagram(el, sc, xf, rels).catch(function () { return null; });
      if (g) return g;
      it.type = 'ph'; it.label = 'SmartArt'; sc.warn('smartart'); return it;
    }
    if (/chart/.test(uri)) { it.type = 'ph'; it.label = 'Chart'; sc.warn('chart'); return it; }
    var pic = firstDesc(gd, 'pic');
    if (pic) { var pi = buildPic(pic, sc, part, rels); if (pi) { pi.x = xf.x; pi.y = xf.y; pi.w = xf.w; pi.h = xf.h; pi.spid = it.spid; return pi; } }
    it.type = 'ph'; it.label = /ole/.test(uri) ? 'Embedded object' : 'Object'; sc.warn('ole'); return it;
  }
  async function buildDiagram(el, sc, xf, rels) {
    var relIds = firstDesc(el, 'relIds'); if (!relIds) return null;
    var dm = rels[relIds.getAttributeNS(NS_R, 'dm')]; if (!dm) return null;
    var dataXml = await sc.pkg.xmlOf(dm.target);
    var ext = firstDesc(dataXml, 'dataModelExt'), drawing = ext && rels[at(ext, 'relId')];
    var dpath = drawing ? drawing.target : dm.target.replace(/data(\d*)\.xml$/, 'drawing$1.xml');
    var dx = await sc.pkg.xmlOf(dpath); if (!dx) return null;
    var tree = firstDesc(dx, 'spTree'); if (!tree) return null;
    var drels = await sc.pkg.relsOf(dpath);
    var children = await buildTree(tree, sc, 'slide', drels);
    if (!children.length) return null;
    var minX = Math.min.apply(null, children.map(function (c) { return c.x; })), minY = Math.min.apply(null, children.map(function (c) { return c.y; }));
    var absolute = minX >= xf.x - 2 && minY >= xf.y - 2 && (xf.x > 2 || xf.y > 2);
    var it = baseItem(el, xf, sc);
    it.type = 'grp'; it.kind = 'group'; it.smartArt = true; it.children = children;
    it.chOff = absolute ? { x: xf.x, y: xf.y } : { x: 0, y: 0 }; it.chExt = { w: xf.w || 1, h: xf.h || 1 };
    children.forEach(function (c) { it.images.push.apply(it.images, c.images); });
    return it;
  }
  async function buildTree(tree, sc, part, rels) {
    var out = [];
    for (var c = tree.firstElementChild; c; c = c.nextElementSibling) {
      var el = c;
      if (el.localName === 'AlternateContent') {
        var fb = kid(el, 'Fallback'); if (!fb || !fb.firstElementChild) fb = kid(el, 'Choice');
        for (var k = fb && fb.firstElementChild; k; k = k.nextElementSibling) { var r = await buildOne(k, sc, part, rels); if (r) out.push(r); }
        continue;
      }
      var it = await buildOne(el, sc, part, rels);
      if (it) out.push(it);
    }
    return out;
  }
  async function buildOne(el, sc, part, rels) {
    try {
      switch (el.localName) {
        case 'sp': case 'cxnSp': return buildSp(el, sc, part, rels);
        case 'pic': return buildPic(el, sc, part, rels);
        case 'grpSp': return await buildGroup(el, sc, part, rels);
        case 'graphicFrame': return await buildFrame(el, sc, part, rels);
        case 'contentPart': sc.warn('ink'); return null;
        default: return null;
      }
    } catch (e) { sc.warn('broken'); if (window.console) console.warn('DNEP board: could not read a shape', e); return null; }
  }

  // ---------- tables ----------
  var TS_PARTS = ['wholeTbl', 'band1H', 'band2H', 'band1V', 'band2V', 'firstCol', 'lastCol', 'firstRow', 'lastRow', 'seCell', 'swCell', 'neCell', 'nwCell'];
  function parseTableStyle(st, cx, theme) {
    var out = {};
    TS_PARTS.forEach(function (n) {
      var p = kid(st, n); if (!p) return;
      var o = { borders: {} };
      var tx = kid(p, 'tcTxStyle');
      if (tx) {
        if (at(tx, 'b')) o.b = at(tx, 'b') === 'on';
        if (at(tx, 'i')) o.i = at(tx, 'i') === 'on';
        var c = D.colour(tx, cx) || D.colour(kid(tx, 'fontRef'), cx); if (c) o.c = c;
      }
      var ts = kid(p, 'tcStyle');
      if (ts) {
        var bd = kid(ts, 'tcBdr');
        ['left', 'right', 'top', 'bottom', 'insideH', 'insideV'].forEach(function (s) {
          var e = kid(bd, s); if (!e) return;
          var ln = kid(e, 'ln'), lr = kid(e, 'lnRef');
          if (ln) o.borders[s] = D.line(ln, cx, null, null);
          else if (lr) o.borders[s] = D.line(null, cx, theme.lines[num(at(lr, 'idx')) - 1] || null, Object.assign({}, cx, { phClr: D.colour(lr, cx) }));
        });
        var f = D.fill(ts, cx);
        if (f === undefined && kid(ts, 'fillRef')) { var fr = kid(ts, 'fillRef'); f = fillOfEl(theme.fills[num(at(fr, 'idx')) - 1], Object.assign({}, cx, { phClr: D.colour(fr, cx) })); }
        if (f !== undefined) o.fill = f;
      }
      out[n] = o;
    });
    return out;
  }
  function builtinTableStyle(id, cx) {
    // PowerPoint's default "Medium Style 2 - Accent 1" (and its accent variants), used when the deck does not carry it
    var accents = { '{5C22544A-7EE6-4342-B048-85BDC9FD1C3A}': 'accent1', '{21E4AEA4-8DFA-4A89-87EB-49C32662AFE8}': 'accent2', '{F5AB1C69-6EDB-4FF4-983F-18BD219EF322}': 'accent3', '{00A15C55-8517-42AA-B614-E9B94910E393}': 'accent4', '{7DF18680-E054-41AD-8BC1-D1AEF772440D}': 'accent5', '{93296810-A885-4BE3-A3E7-6D5BEEA58F35}': 'accent6', '{073A0DAA-6AF3-43AB-8588-CEC1D06C72B9}': 'dk1' };
    var a = accents[id]; if (!a) return null;
    function sch(v, mods) { var el = { localName: 'schemeClr', getAttribute: function () { return v; }, firstElementChild: null }; var c = D.colour(el, cx); if (mods && mods.tint != null) c = c.map(function (x, i) { return i < 3 ? x + (255 - x) * (1 - mods.tint) : x; }); return c; }
    var white = sch('lt1'), acc = sch(a);
    var thin = { c: white, w: 1, dash: null, cap: 'butt', join: 'miter' }, thick = { c: white, w: 3, dash: null, cap: 'butt', join: 'miter' };
    return {
      wholeTbl: { c: sch('dk1'), fill: { t: 'solid', c: sch(a, { tint: 0.2 }) }, borders: { left: thin, right: thin, top: thin, bottom: thin, insideH: thin, insideV: thin } },
      band1H: { fill: { t: 'solid', c: sch(a, { tint: 0.4 }) }, borders: {} }, band1V: { fill: { t: 'solid', c: sch(a, { tint: 0.4 }) }, borders: {} },
      firstCol: { b: true, c: white, fill: { t: 'solid', c: acc }, borders: {} }, lastCol: { b: true, c: white, fill: { t: 'solid', c: acc }, borders: {} },
      lastRow: { b: true, c: white, fill: { t: 'solid', c: acc }, borders: { top: thick } }, firstRow: { b: true, c: white, fill: { t: 'solid', c: acc }, borders: { bottom: thick } }
    };
  }
  function buildTable(gf, sc, xf, cx) {
    var tbl = firstDesc(gf, 'tbl'); if (!tbl) return null;
    var it = baseItem(gf, xf, sc);
    it.type = 'tbl'; it.kind = 'table';
    var tblPr = kid(tbl, 'tblPr'), flag = function (n) { var v = at(tblPr, n); return v === '1' || v === 'true'; };
    var sid = kid(tblPr, 'tableStyleId') ? kid(tblPr, 'tableStyleId').textContent.trim() : null;
    var style = null;
    if (sid && sc.deck.tableStyles[sid]) style = parseTableStyle(sc.deck.tableStyles[sid], cx, sc.theme);
    else if (sid) style = builtinTableStyle(sid, cx);
    else if (kid(tblPr, 'tableStyle')) style = parseTableStyle(kid(tblPr, 'tableStyle'), cx, sc.theme);
    it.cols = kids(kid(tbl, 'tblGrid'), 'gridCol').map(function (g) { return num(at(g, 'w')) / EMU; });
    var rowsEl = kids(tbl, 'tr'), nR = rowsEl.length, nC = it.cols.length;
    it.rows = [];
    rowsEl.forEach(function (tr, r) {
      var row = { h: num(at(tr, 'h')) / EMU, cells: [] };
      kids(tr, 'tc').forEach(function (tc, c) {
        var tcPr = kid(tc, 'tcPr');
        var cell = { r: r, c: c, span: num(at(tc, 'gridSpan'), 1), rspan: num(at(tc, 'rowSpan'), 1), hidden: at(tc, 'hMerge') === '1' || at(tc, 'vMerge') === '1' || at(tc, 'hMerge') === 'true' || at(tc, 'vMerge') === 'true' };
        // the table style parts that apply to this cell, weakest first
        var parts = [];
        if (style) {
          parts.push(style.wholeTbl);
          if (flag('bandRow')) { var br = r - (flag('firstRow') ? 1 : 0); if (br >= 0 && !(flag('lastRow') && r === nR - 1)) parts.push(br % 2 === 0 ? style.band1H : style.band2H); }
          if (flag('bandCol')) { var bc = c - (flag('firstCol') ? 1 : 0); if (bc >= 0 && !(flag('lastCol') && c === nC - 1)) parts.push(bc % 2 === 0 ? style.band1V : style.band2V); }
          if (flag('firstCol') && c === 0) parts.push(style.firstCol);
          if (flag('lastCol') && c === nC - 1) parts.push(style.lastCol);
          if (flag('lastRow') && r === nR - 1) parts.push(style.lastRow);
          if (flag('firstRow') && r === 0) parts.push(style.firstRow);
          parts = parts.filter(Boolean);
        }
        var sFill, sTx = {}, sB = {};
        parts.forEach(function (p) {
          if (p.fill !== undefined) sFill = p.fill;
          if (p.b != null) sTx.b = p.b; if (p.i != null) sTx.i = p.i; if (p.c) sTx.c = p.c;
          var lastC = c + cell.span - 1;
          if (p.borders.left !== undefined && c === 0) sB.left = p.borders.left;
          if (p.borders.insideV !== undefined && c > 0) sB.left = p.borders.insideV;
          if (p.borders.right !== undefined && lastC === nC - 1) sB.right = p.borders.right;
          if (p.borders.insideV !== undefined && lastC < nC - 1) sB.right = p.borders.insideV;
          if (p.borders.top !== undefined && r === 0) sB.top = p.borders.top;
          if (p.borders.insideH !== undefined && r > 0) sB.top = p.borders.insideH;
          if (p.borders.bottom !== undefined && r + cell.rspan - 1 === nR - 1) sB.bottom = p.borders.bottom;
          if (p.borders.insideH !== undefined && r + cell.rspan - 1 < nR - 1) sB.bottom = p.borders.insideH;
          // part-specific outer edges (e.g. firstRow bottom) also apply inside the table
          if (p !== style.wholeTbl) { if (p.borders.bottom !== undefined) sB.bottom = p.borders.bottom; if (p.borders.top !== undefined) sB.top = p.borders.top; if (p.borders.left !== undefined) sB.left = p.borders.left; if (p.borders.right !== undefined) sB.right = p.borders.right; }
        });
        var f = D.fill(tcPr, cx);
        cell.fill = f !== undefined ? f : sFill || null;
        cell.borders = {};
        [['lnL', 'left'], ['lnR', 'right'], ['lnT', 'top'], ['lnB', 'bottom']].forEach(function (p2) {
          var e = kid(tcPr, p2[0]);
          cell.borders[p2[1]] = e ? D.line(e, cx, null, null) : (sB[p2[1]] || null);
        });
        cell.mar = { l: num(at(tcPr, 'marL'), 91440) / EMU, r: num(at(tcPr, 'marR'), 91440) / EMU, t: num(at(tcPr, 'marT'), 45720) / EMU, b: num(at(tcPr, 'marB'), 45720) / EMU };
        var chain = (sc.deck.defaultTextStyle ? [{ lst: sc.deck.defaultTextStyle }] : []).concat([{ r: sTx }]);
        var txb = kid(tc, 'txBody');
        cell.body = txb ? textBody(txb, [], chain, sc, cx) : null;
        if (cell.body) { cell.body.ins = { l: cell.mar.l, r: cell.mar.r, t: cell.mar.t, b: cell.mar.b }; cell.body.anchor = at(tcPr, 'anchor') || 't'; cell.body.autofit = null; cell.body.wrap = true; if (at(tcPr, 'vert') && at(tcPr, 'vert') !== 'horz') cell.body.vert = at(tcPr, 'vert'); }
        row.cells.push(cell);
      });
      it.rows.push(row);
    });
    return it;
  }
  // row heights grow to fit their text (needs fonts loaded)
  function layoutTable(it) {
    if (it._tl) return it._tl;
    var colX = [0]; it.cols.forEach(function (w, i) { colX.push(colX[i] + w); });
    var heights = it.rows.map(function (r) { return r.h; });
    it.rows.forEach(function (row, r) {
      row.cells.forEach(function (cell) {
        if (cell.hidden || !cell.body) return;
        var cw = colX[Math.min(cell.c + cell.span, it.cols.length)] - colX[cell.c];
        cell.L = D.layoutText(cell.body, cw, 1e6);
        if (cell.rspan === 1) heights[r] = Math.max(heights[r], cell.L.height + cell.mar.t + cell.mar.b);
      });
    });
    var rowY = [0]; heights.forEach(function (h, i) { rowY.push(rowY[i] + h); });
    it.rows.forEach(function (row) {
      row.cells.forEach(function (cell) {
        if (cell.hidden || !cell.body) return;
        var cw = colX[Math.min(cell.c + cell.span, it.cols.length)] - colX[cell.c], ch = rowY[Math.min(cell.r + cell.rspan, heights.length)] - rowY[cell.r];
        cell.L = D.layoutText(cell.body, cw, ch);
      });
    });
    return (it._tl = { colX: colX, rowY: rowY, w: colX[colX.length - 1], h: rowY[rowY.length - 1] });
  }

  // ---------- pictures in memory ----------
  function Images(pkg, warn) { this.pkg = pkg; this.map = new Map(); this.px = 0; this.budget = 96e6; this.tick = 0; this.warn = warn; }
  Images.prototype.get = function (p) { var e = this.map.get(p); if (e && e.state === 'ready') { e.used = ++this.tick; return e; } return e && e.state === 'error' ? e : null; };
  Images.prototype.ensure = function (paths) {
    var self = this, waits = [];
    for (var i = 0; i < paths.length; i++) {
      var e = this.map.get(paths[i]);
      if (e && e.state === 'ready') { e.used = ++this.tick; continue; }
      if (e && e.state === 'error') continue;
      waits.push(e ? e.promise : this.load(paths[i]));
    }
    return waits.length ? Promise.all(waits).then(function () { self.trim(); }) : null;
  };
  Images.prototype.load = function (p) {
    var self = this, e = { state: 'loading', used: ++this.tick };
    var f = this.pkg.file(p);
    e.promise = (f ? f.async('uint8array') : Promise.reject(new Error('missing'))).then(function (bytes) {
      var ext = (p.split('.').pop() || '').toLowerCase();
      var type = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', jpe: 'image/jpeg', gif: 'image/gif', bmp: 'image/bmp', svg: 'image/svg+xml', webp: 'image/webp' }[ext] || 'application/octet-stream';
      var blob = new Blob([bytes], { type: type });
      if (ext === 'svg') {
        return new Promise(function (res, rej) {
          var img = new Image(), url = URL.createObjectURL(blob);
          img.onload = function () { res({ img: img, w: img.naturalWidth || 300, h: img.naturalHeight || 150, url: url }); };
          img.onerror = function () { URL.revokeObjectURL(url); rej(new Error('svg')); };
          img.src = url;
        });
      }
      return createImageBitmap(blob).then(function (bm) {
        var w = bm.width, h = bm.height, MAX = 4096;
        if (Math.max(w, h) > MAX) {
          var k = MAX / Math.max(w, h);
          return createImageBitmap(bm, { resizeWidth: Math.round(w * k), resizeHeight: Math.round(h * k), resizeQuality: 'high' }).then(function (b2) { bm.close(); return { img: b2, w: w, h: h }; });
        }
        return { img: bm, w: w, h: h };
      });
    }).then(function (r) {
      e.img = r.img; e.w = r.w; e.h = r.h; e.url = r.url; e.state = 'ready';
      e.px = (r.img.width || r.w) * (r.img.height || r.h); self.px += e.px;
    }, function () { e.state = 'error'; if (self.warn) self.warn(p); });
    this.map.set(p, e);
    return e.promise;
  };
  Images.prototype.trim = function () {
    if (this.px <= this.budget) return;
    var list = []; this.map.forEach(function (e, p) { if (e.state === 'ready') list.push([p, e]); });
    list.sort(function (a, b) { return a[1].used - b[1].used; });
    for (var i = 0; i < list.length && this.px > this.budget * 0.75; i++) {
      var e = list[i][1]; if (this.tick - e.used < 40) break; // keep what was just drawn
      if (e.img && e.img.close) e.img.close(); if (e.url) URL.revokeObjectURL(e.url);
      this.px -= e.px; this.map.delete(list[i][0]);
    }
  };

  // ---------- painting items (all in slide CSS px; the caller has scaled ctx) ----------
  function geometry(it) {
    if (it._g) return it._g;
    var g = it.geom && it.geom.cust ? D.custom(it.geom.cust, it.w, it.h) : D.preset((it.geom && it.geom.prst) || 'rect', it.w, it.h, (it.geom && it.geom.adj) || {});
    if (!g) g = D.preset('rect', it.w, it.h, {});
    g.path = g.rec.toPath();
    g.evenodd = !!(it.geom && (it.geom.cust || it.geom.prst === 'frame' || it.geom.prst === 'donut' || it.geom.prst === 'blockArc'));
    return (it._g = g);
  }
  function textBox(it) {
    if (it.txRect) return it.txRect;
    var g = it.geom || {};
    return g.prst ? D.textRect(g.prst, it.w, it.h, g.adj) : [0, 0, it.w, it.h];
  }
  function layoutOf(it) {
    if (!it._L) { var tr = textBox(it); it._L = D.layoutText(it.body, Math.max(tr[2] - tr[0], 1), Math.max(tr[3] - tr[1], 1)); }
    return it._L;
  }
  function paintImage(ctx, info, w, h, rt, clip) {
    var e = rt.images.get(info.svg || info.path) || (info.svg ? rt.images.get(info.path) : null);
    if (!e || e.state === 'error') { paintMissing(ctx, w, h, info.unsupported ? info.unsupported + ' picture' : 'Picture not shown'); return; }
    ctx.save();
    if (clip) ctx.clip(clip); else { ctx.beginPath(); ctx.rect(0, 0, w, h); ctx.clip(); }
    if (info.alpha != null) ctx.globalAlpha *= info.alpha;
    if (info.gray) ctx.filter = 'grayscale(1)';
    var cr = info.crop || { l: 0, t: 0, r: 0, b: 0 };
    var sw = 1 - cr.l - cr.r, sh = 1 - cr.t - cr.b;
    if (sw <= 0 || sh <= 0) { ctx.restore(); return; }
    var kx = w / sw, ky = h / sh; // size of the whole picture in px
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(e.img, -cr.l * kx, -cr.t * ky, kx, ky);
    ctx.restore();
  }
  function paintMissing(ctx, w, h, label) {
    ctx.save();
    ctx.fillStyle = 'rgba(240,240,236,0.9)'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#8a8a80'; ctx.lineWidth = 1; ctx.setLineDash([6, 4]); ctx.strokeRect(0.5, 0.5, Math.max(w - 1, 0), Math.max(h - 1, 0));
    if (w > 40 && h > 16) {
      ctx.setLineDash([]); ctx.fillStyle = '#4a4a44'; var px = Math.max(10, Math.min(18, h / 4, w / 12));
      ctx.font = px + 'px "Liberation Sans", Arial, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(label, w / 2, h / 2, w - 8);
    }
    ctx.restore();
  }
  function paintSp(ctx, it, rt, opts) {
    var w = it.w, h = it.h;
    if (!opts || !opts.textOnly) {
      var g = geometry(it);
      ctx.save();
      if (it.flipH || it.flipV) { ctx.translate(it.flipH ? w : 0, it.flipV ? h : 0); ctx.scale(it.flipH ? -1 : 1, it.flipV ? -1 : 1); }
      var f = it.fill;
      if (f && !g.open && f.t !== 'grp') {
        if (f.t === 'blip') paintImage(ctx, f.img, w, h, rt, g.path);
        else { var st = D.paintStyle(ctx, f, w, h); if (st) { ctx.fillStyle = st; ctx.fill(g.path, g.evenodd ? 'evenodd' : 'nonzero'); if (g.fillOnly) g.fillOnly.forEach(function (r) { ctx.fill(r.toPath()); }); } }
      }
      if (it.line) {
        D.applyLine(ctx, it.line);
        var ends = (it.line.head || it.line.tail) ? g.rec.ends() : null;
        if (ends && it.geom && (it.geom.prst === 'line' || it.geom.prst === 'straightConnector1') && g.rec.c.length === 2) {
          // pull the ends back so the line does not poke through the arrow heads
          var s = ends.start, e = ends.end, L = Math.hypot(e.x - s.x, e.y - s.y) || 1, ux = (e.x - s.x) / L, uy = (e.y - s.y) / L;
          var a = D.arrowInset(it.line, it.line.head), b = D.arrowInset(it.line, it.line.tail);
          ctx.beginPath(); ctx.moveTo(s.x + ux * a, s.y + uy * a); ctx.lineTo(e.x - ux * b, e.y - uy * b); ctx.stroke();
        } else ctx.stroke(g.path);
        if (g.extra) (Array.isArray(g.extra) ? g.extra : [g.extra]).forEach(function (r) { ctx.stroke(r.toPath()); });
        if (ends) {
          if (it.line.head) D.drawArrowHead(ctx, it.line, it.line.head, ends.start.x, ends.start.y, ends.start.fx, ends.start.fy);
          if (it.line.tail) D.drawArrowHead(ctx, it.line, it.line.tail, ends.end.x, ends.end.y, ends.end.fx, ends.end.fy);
        }
      }
      ctx.restore();
    }
    if (it.body && !(opts && opts.noText)) {
      var tr = textBox(it), Lt = layoutOf(it);
      ctx.save();
      if (it.flipV) { ctx.translate(w, h); ctx.rotate(Math.PI); }
      ctx.translate(tr[0], tr[1]);
      D.drawText(ctx, Lt, opts && opts.only ? opts.only : null);
      ctx.restore();
    }
  }
  function paintPic(ctx, it, rt) {
    ctx.save();
    if (it.flipH || it.flipV) { ctx.translate(it.flipH ? it.w : 0, it.flipV ? it.h : 0); ctx.scale(it.flipH ? -1 : 1, it.flipV ? -1 : 1); }
    var clip = it.geom && (it.geom.cust || (it.geom.prst && it.geom.prst !== 'rect')) ? geometry(it).path : null;
    if (it.img) paintImage(ctx, it.img, it.w, it.h, rt, clip);
    else if (it.media) { ctx.fillStyle = '#1d1d1b'; ctx.fillRect(0, 0, it.w, it.h); }
    if (it.line) { D.applyLine(ctx, it.line); if (clip) ctx.stroke(clip); else ctx.strokeRect(0, 0, it.w, it.h); }
    ctx.restore();
  }
  function paintGroup(ctx, it, rt) {
    ctx.save();
    var sx = it.chExt.w ? it.w / it.chExt.w : 1, sy = it.chExt.h ? it.h / it.chExt.h : 1;
    ctx.scale(sx || 1, sy || 1); ctx.translate(-it.chOff.x, -it.chOff.y);
    it.children.forEach(function (c) { placeAndPaint(ctx, c, rt); });
    ctx.restore();
  }
  function paintTable(ctx, it) {
    var tl = layoutTable(it);
    it.rows.forEach(function (row) {
      row.cells.forEach(function (cell) {
        if (cell.hidden) return;
        var x = tl.colX[cell.c], y = tl.rowY[cell.r], w = tl.colX[Math.min(cell.c + cell.span, it.cols.length)] - x, h = tl.rowY[Math.min(cell.r + cell.rspan, it.rows.length)] - y;
        if (cell.fill) { var st = D.paintStyle(ctx, cell.fill, w, h); if (st) { ctx.save(); ctx.translate(x, y); ctx.fillStyle = st; ctx.fillRect(0, 0, w, h); ctx.restore(); } }
        if (cell.L) { ctx.save(); ctx.translate(x, y); D.drawText(ctx, cell.L, null); ctx.restore(); }
      });
    });
    it.rows.forEach(function (row) {
      row.cells.forEach(function (cell) {
        if (cell.hidden) return;
        var x = tl.colX[cell.c], y = tl.rowY[cell.r], x2 = tl.colX[Math.min(cell.c + cell.span, it.cols.length)], y2 = tl.rowY[Math.min(cell.r + cell.rspan, it.rows.length)];
        var b = cell.borders;
        [['top', x, y, x2, y], ['bottom', x, y2, x2, y2], ['left', x, y, x, y2], ['right', x2, y, x2, y2]].forEach(function (s) {
          var ln = b[s[0]]; if (!ln) return;
          ctx.save(); D.applyLine(ctx, ln); ctx.lineCap = 'square'; ctx.beginPath(); ctx.moveTo(s[1], s[2]); ctx.lineTo(s[3], s[4]); ctx.stroke(); ctx.restore();
        });
      });
    });
  }
  function paintItem(ctx, it, rt, opts) {
    switch (it.type) {
      case 'sp': paintSp(ctx, it, rt, opts); break;
      case 'pic': paintPic(ctx, it, rt); break;
      case 'grp': paintGroup(ctx, it, rt); break;
      case 'tbl': paintTable(ctx, it); break;
      case 'ph': paintMissing(ctx, it.w, it.h, it.label + ' (open the PowerPoint to see it)'); break;
    }
  }
  function placeAndPaint(ctx, it, rt) {
    ctx.save(); ctx.translate(it.x, it.y);
    if (it.rot) { ctx.translate(it.w / 2, it.h / 2); ctx.rotate(it.rot * Math.PI / 180); ctx.translate(-it.w / 2, -it.h / 2); }
    paintItem(ctx, it, rt);
    ctx.restore();
  }
  function paintBg(ctx, bg, W, H, rt) {
    ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, W, H);
    if (!bg) return;
    if (bg.t === 'blip') { if (bg.img.tile) { var e = rt.images.get(bg.img.path); if (e && e.state === 'ready') { ctx.fillStyle = ctx.createPattern(e.img, 'repeat'); ctx.fillRect(0, 0, W, H); } } else paintImage(ctx, bg.img, W, H, rt, null); return; }
    var st = D.paintStyle(ctx, bg, W, H); if (st) { ctx.fillStyle = st; ctx.fillRect(0, 0, W, H); }
  }

  // ---------- slides ----------
  async function partInfo(pkg, p, kind, theme) {
    var xml = await pkg.xmlOf(p), rels = await pkg.relsOf(p);
    var info = { path: p, xml: xml, rels: rels, tree: firstDesc(xml, 'spTree'), kind: kind };
    info.phs = indexPhs(info.tree);
    if (kind === 'master') {
      var tx = firstDesc(xml, 'txStyles');
      info.txStyles = tx ? { title: kid(tx, 'titleStyle'), body: kid(tx, 'bodyStyle'), other: kid(tx, 'otherStyle') } : null;
      info.clrMap = {}; var cm = xml && kid(xml.documentElement, 'clrMap');
      if (cm) for (var i = 0; i < cm.attributes.length; i++) info.clrMap[cm.attributes[i].name] = cm.attributes[i].value;
      var tr = relOfType(rels, 'theme'); info.theme = parseTheme(tr ? await pkg.xmlOf(tr.target) : null);
    }
    var ov = xml && path(xml.documentElement, 'clrMapOvr', 'overrideClrMapping');
    if (ov) { info.clrMapOvr = {}; for (var j = 0; j < ov.attributes.length; j++) info.clrMapOvr[ov.attributes[j].name] = ov.attributes[j].value; }
    info.showMasterSp = !(xml && at(xml.documentElement, 'showMasterSp') === '0');
    void theme;
    return info;
  }
  function bgOf(info, sc, rels) {
    var bg = info && info.xml && path(info.xml.documentElement, 'cSld', 'bg'); if (!bg) return undefined;
    var cx = Object.assign({}, sc.cx, { rels: rels });
    var bgPr = kid(bg, 'bgPr');
    if (bgPr) { var f = D.fill(bgPr, cx); return fillWithBlip(f === undefined ? null : f, sc, rels); }
    var ref = kid(bg, 'bgRef');
    if (ref) {
      var idx = num(at(ref, 'idx')), fcx = Object.assign({}, cx, { phClr: D.colour(ref, cx) || [255, 255, 255, 1] });
      var el = idx >= 1001 ? sc.theme.bgFills[idx - 1001] : idx > 0 ? sc.theme.fills[idx - 1] : null;
      var f2 = el ? fillOfEl(el, fcx) : { t: 'solid', c: fcx.phClr };
      return fillWithBlip(f2 === undefined ? { t: 'solid', c: fcx.phClr } : f2, sc, rels);
    }
    return undefined;
  }
  function notesOf(nx) {
    if (!nx) return '';
    var out = '';
    desc(nx, 'sp').forEach(function (s) {
      var ph = phOf(s); if (!ph || at(ph, 'type') !== 'body') return;
      out = kids(kid(s, 'txBody'), 'p').map(function (p) { return desc(p, 't').map(function (t) { return t.textContent; }).join(''); }).join('\n').trim();
    });
    return out;
  }

  // ---------- animations ----------
  function timingOf(xml) {
    var res = { auto: [], steps: [], triggered: 0 };
    var tm = xml && kid(xml.documentElement, 'timing'); if (!tm) return res;
    function keysOf(ctn) {
      var out = [];
      desc(ctn, 'spTgt').forEach(function (t) {
        var id = at(t, 'spid'), tx = kid(t, 'txEl'), pr = tx && kid(tx, 'pRg');
        if (pr) { for (var i = num(at(pr, 'st')); i <= num(at(pr, 'end')); i++) out.push(id + ':p' + i); }
        else if (kid(t, 'bg')) out.push(id + ':bg');
        else out.push(id);
      });
      return uniq(out);
    }
    function effectsOf(par) { return desc(par, 'cTn').filter(function (c) { return at(c, 'presetClass'); }).map(function (c) { return { cls: at(c, 'presetClass'), node: at(c, 'nodeType'), keys: keysOf(c) }; }); }
    function stepOf(effs) { var s = { show: [], hide: [] }; effs.forEach(function (e) { if (e.cls === 'entr') s.show.push.apply(s.show, e.keys); else if (e.cls === 'exit') s.hide.push.apply(s.hide, e.keys); }); return s; }
    var all = desc(tm, 'cTn'), main = null;
    for (var i = 0; i < all.length; i++) if (at(all[i], 'nodeType') === 'mainSeq') { main = all[i]; break; }
    if (main) kids(kid(main, 'childTnLst'), 'par').forEach(function (par) {
      var effs = effectsOf(par), first = effs[0];
      var delay = at(path(par, 'cTn', 'stCondLst', 'cond'), 'delay');
      var click = first ? first.node === 'clickEffect' : delay === 'indefinite';
      var st = stepOf(effs);
      if (click) res.steps.push(st);
      else if (res.steps.length) { var last = res.steps[res.steps.length - 1]; last.show.push.apply(last.show, st.show); last.hide.push.apply(last.hide, st.hide); }
      else res.auto.push(st);
    });
    all.forEach(function (c) {
      if (at(c, 'nodeType') !== 'interactiveSeq') return;
      kids(kid(c, 'childTnLst'), 'par').forEach(function (par) { res.steps.push(stepOf(effectsOf(par))); res.triggered++; });
    });
    return res;
  }

  // ---------- turning items into board layers ----------
  function itemLabel(it) {
    var snip = function (s) { s = (s || '').replace(/\s+/g, ' ').trim(); return s.length > 40 ? s.slice(0, 39) + '…' : s; };
    switch (it.type) {
      case 'pic': return it.media ? (it.media.kind === 'video' ? 'Video' : 'Sound') : it.descr ? 'Picture: ' + snip(it.descr) : 'Picture';
      case 'grp': return it.smartArt ? 'SmartArt' : 'Group of ' + it.children.length + ' objects';
      case 'tbl': return 'Table (' + it.rows.length + ' by ' + it.cols.length + ')';
      default: return it.body ? (it.kind === 'text' ? 'Text: ' : 'Shape: ') + snip(it.body.text) : 'Shape';
    }
  }
  function makeLayer(id, it, box, rt, opts, shift) {
    var kind = it.type === 'pic' ? 'picture' : it.type === 'grp' ? 'group' : it.type === 'tbl' ? 'table' : it.kind || 'shape';
    var images = it.images || [];
    function paint(ctx, scale) {
      ctx.save(); ctx.scale(scale, scale);
      if (shift) ctx.translate(-shift[0], -shift[1]);
      paintItem(ctx, it, rt, opts);
      ctx.restore();
    }
    return {
      id: id, x: box.x, y: box.y, w: box.w, h: box.h, rot: box.rot || 0, kind: kind, label: opts && opts.label || itemLabel(it),
      draw: function (ctx, scale) {
        scale = scale || 1;
        var wait = images.length ? rt.images.ensure(images) : null;
        if (!wait) { paint(ctx, scale); return; }
        var T = ctx.getTransform();
        return wait.then(function () { ctx.save(); ctx.setTransform(T); paint(ctx, scale); ctx.restore(); });
      }
    };
  }
  // where a box that sits at (lx,ly,lw,lh) inside an item ends up on the page (item rotated about its centre)
  function placeInside(it, lx, ly, lw, lh) {
    var cx = it.x + it.w / 2, cy = it.y + it.h / 2, a = (it.rot || 0) * Math.PI / 180;
    var dx = lx + lw / 2 - it.w / 2, dy = ly + lh / 2 - it.h / 2;
    var px = cx + dx * Math.cos(a) - dy * Math.sin(a), py = cy + dx * Math.sin(a) + dy * Math.cos(a);
    return { x: px - lw / 2, y: py - lh / 2, w: lw, h: lh, rot: it.rot || 0 };
  }
  // children of a group as page-level items (used when an animation targets something inside a group)
  function flatten(g) {
    var sx = g.chExt.w ? g.w / g.chExt.w : 1, sy = g.chExt.h ? g.h / g.chExt.h : 1;
    return g.children.map(function (c) {
      var lx = (c.x - g.chOff.x) * sx, ly = (c.y - g.chOff.y) * sy, lw = c.w * sx, lh = c.h * sy;
      var box = placeInside(g, lx, ly, lw, lh);
      var o = Object.create(c);
      o.x = box.x; o.y = box.y; o.rot = (c.rot || 0) + (g.rot || 0);
      if (Math.abs(sx - 1) > 1e-3 || Math.abs(sy - 1) > 1e-3) {
        // wrap so the child still draws at its own size, scaled like the group
        o = { type: 'grp', kind: c.type === 'pic' ? 'picture' : c.kind, x: box.x, y: box.y, w: lw, h: lh, rot: o.rot, spid: c.spid, images: c.images, children: [Object.assign(Object.create(c), { x: 0, y: 0, rot: 0 })], chOff: { x: 0, y: 0 }, chExt: { w: c.w, h: c.h }, link: c.link, body: c.body, _wrapped: c };
      } else { o.w = c.w; o.h = c.h; }
      return o;
    });
  }
  function containsSpid(it, set) { if (it.type !== 'grp') return false; return it.children.some(function (c) { return set.has(c.spid) || containsSpid(c, set); }); }

  // ---------- the deck ----------
  async function parse(buf, opts) {
    opts = opts || {};
    var t0 = performance.now();
    var name = opts.name || 'Presentation';
    var zip;
    try { zip = await window.JSZip.loadAsync(buf); } catch (e) { throw new Error('This PowerPoint file is damaged and cannot be opened. Try saving it again in PowerPoint.'); }
    var pkg = new Pkg(zip);
    var pres = await pkg.xmlOf('ppt/presentation.xml');
    if (!pres) {
      if (pkg.file('word/document.xml')) throw new Error('This is a Word document. The board opens PowerPoint, PDF and pictures: save it as a PDF and open that.');
      if (pkg.file('xl/workbook.xml')) throw new Error('This is an Excel spreadsheet. The board opens PowerPoint, PDF and pictures: save it as a PDF and open that.');
      throw new Error('This file is not a PowerPoint presentation the board can read.');
    }
    var presRels = await pkg.relsOf('ppt/presentation.xml');
    var sz = firstDesc(pres, 'sldSz');
    var W = num(at(sz, 'cx'), 12192000) / EMU, H = num(at(sz, 'cy'), 6858000) / EMU;
    var slidePaths = desc(pres, 'sldId').map(function (s) { var r = presRels[s.getAttributeNS(NS_R, 'id') || at(s, 'r:id')]; return r && r.target; }).filter(Boolean);
    if (!slidePaths.length) throw new Error('This PowerPoint has no slides.');
    var docId = ++docCounter;
    var warnMap = new Map(), warnDetail = new Map();
    function warnFor(index) { return function (code, detail) { if (!warnMap.has(code)) warnMap.set(code, new Set()); warnMap.get(code).add(index + 1); if (detail) { if (!warnDetail.has(code)) warnDetail.set(code, new Set()); warnDetail.get(code).add(detail); } }; }
    var tsXml = await pkg.xmlOf('ppt/tableStyles.xml'), tableStyles = {};
    desc(tsXml, 'tblStyle').forEach(function (s) { tableStyles[at(s, 'styleId')] = s; });
    var deck = { defaultTextStyle: kid(pres.documentElement, 'defaultTextStyle'), tableStyles: tableStyles };
    var fonts = new Set();
    var doc = { name: name, kind: 'pptx', pages: [], warnings: [] };
    var rt = { images: new Images(pkg, function (p) { var k = 'Picture ' + p.split('/').pop() + ' could not be shown.'; if (doc.warnings.indexOf(k) < 0) doc.warnings.push(k); }) };
    var parts = new Map();
    function part(p, kind) { if (!parts.has(p)) parts.set(p, partInfo(pkg, p, kind)); return parts.get(p); }

    // phase 1: read every slide into items (no text measuring yet)
    var slides = await Promise.all(slidePaths.map(async function (sp, index) {
      var warn = warnFor(index);
      try {
        var xml = await pkg.xmlOf(sp), rels = await pkg.relsOf(sp);
        if (!xml) throw new Error('unreadable');
        var lr = relOfType(rels, 'slideLayout'), layout = lr ? await part(lr.target, 'layout') : null;
        var mr = layout && relOfType(layout.rels, 'slideMaster'), master = mr ? await part(mr.target, 'master') : null;
        var theme = master ? master.theme : parseTheme(null);
        var clrMap = Object.assign({}, master ? master.clrMap : { bg1: 'lt1', tx1: 'dk1', bg2: 'lt2', tx2: 'dk2', accent1: 'accent1', accent2: 'accent2', accent3: 'accent3', accent4: 'accent4', accent5: 'accent5', accent6: 'accent6', hlink: 'hlink', folHlink: 'folHlink' });
        if (layout && layout.clrMapOvr) Object.assign(clrMap, layout.clrMapOvr);
        var me = { xml: xml };
        var ov = path(xml.documentElement, 'clrMapOvr', 'overrideClrMapping');
        if (ov) for (var i = 0; i < ov.attributes.length; i++) clrMap[ov.attributes[i].name] = ov.attributes[i].value;
        var sc = { deck: deck, pkg: pkg, index: index, rels: rels, layout: layout, master: master, theme: theme, warn: warn, fonts: fonts, cx: { theme: theme, clrMap: clrMap, rels: rels } };
        // background: slide, else layout, else master
        var bg = bgOf(me, sc, rels);
        if (bg === undefined && layout) bg = bgOf(layout, sc, layout.rels);
        if (bg === undefined && master) bg = bgOf(master, sc, master.rels);
        sc.bgColour = bg && bg.t === 'solid' ? bg.c : [255, 255, 255, 1];
        var bgItems = [];
        var showMaster = at(xml.documentElement, 'showMasterSp') !== '0' && (!layout || layout.showMasterSp);
        if (master && master.tree && showMaster) bgItems = bgItems.concat(await buildTree(master.tree, sc, 'master', master.rels));
        if (layout && layout.tree) bgItems = bgItems.concat(await buildTree(layout.tree, sc, 'layout', layout.rels));
        var items = await buildTree(firstDesc(xml, 'spTree'), sc, 'slide', rels);
        // charts and other things we cannot draw go into the background
        var phs = items.filter(function (it) { return it.type === 'ph'; });
        items = items.filter(function (it) { return it.type !== 'ph'; });
        bgItems = bgItems.concat(phs);
        var nr = relOfType(rels, 'notesSlide');
        var notes = nr ? notesOf(await pkg.xmlOf(nr.target)) : '';
        var timing = timingOf(xml);
        if (timing.triggered) warn('trigger');
        var hidden = at(xml.documentElement, 'show') === '0';
        if (hidden) warn('hidden');
        return { index: index, path: sp, items: items, bgItems: bgItems, bg: bg, notes: notes, timing: timing, hidden: hidden, rels: rels };
      } catch (e) {
        if (window.console) console.warn('DNEP board: could not read slide ' + (index + 1), e);
        warn('badslide');
        return { index: index, path: sp, items: [], bgItems: [], bg: null, notes: '', timing: { auto: [], steps: [] }, hidden: false, broken: true };
      }
    }));

    // fonts must be ready before any text is measured
    await loadFonts(fonts, function () { doc.warnings.push('The board’s fonts did not load in time, so some text may wrap a little differently from PowerPoint.'); });

    // phase 2: layers, builds, links, media
    for (var s = 0; s < slides.length; s++) doc.pages.push(await buildPage(slides[s], slides, W, H, docId, rt, name, pkg, warnFor(s)));

    // warnings in plain English
    var MSG = {
      chart: function (sl) { return 'Charts are shown as grey boxes (the board cannot draw charts yet): ' + sl + '.'; },
      smartart: function (sl) { return 'SmartArt could not be drawn and is shown as a grey box: ' + sl + '.'; },
      ole: function (sl) { return 'Embedded objects (such as Excel sheets) are shown as grey boxes: ' + sl + '.'; },
      emf: function (sl) { return 'Some pictures are in an old Windows format (EMF or WMF) the board cannot show: ' + sl + '. In PowerPoint, save them as PNG pictures.'; },
      tiff: function (sl) { return 'Some pictures are TIFF files, which browsers cannot show: ' + sl + '. In PowerPoint, save them as PNG or JPEG pictures.'; },
      linkedpic: function (sl) { return 'Some pictures are linked to files outside the PowerPoint and are missing: ' + sl + '.'; },
      geom: function (sl, d) { return 'Some shapes (' + Array.from(d || []).join(', ') + ') are drawn as plain rectangles: ' + sl + '.'; },
      trigger: function (sl) { return 'Some animations start when you click a particular shape; on the board they play as extra clicks at the end: ' + sl + '.'; },
      ink: function (sl) { return 'Ink drawn in PowerPoint is not shown: ' + sl + '.'; },
      hidden: function (sl) { return 'Hidden in PowerPoint but shown on the board: ' + sl + '.'; },
      badslide: function (sl) { return 'Could not read ' + sl + ', shown blank.'; },
      broken: function (sl) { return 'Some objects could not be read and are left out: ' + sl + '.'; },
      media: function (sl) { return 'A video or sound is linked to a file outside the PowerPoint and cannot be played: ' + sl + '.'; },
      reenter: function (sl) { return 'An object that leaves and comes back again starts visible on the board: ' + sl + '.'; }
    };
    warnMap.forEach(function (set, code) { var m = MSG[code]; if (m) doc.warnings.unshift(m(listSlides(set), warnDetail.get(code))); });
    doc.loadMs = Math.round(performance.now() - t0);
    return doc;
  }

  async function buildPage(sl, slides, W, H, docId, rt, name, pkg, warn) {
    var idBase = 'd' + docId + 's' + (sl.index + 1) + '-';
    var timing = sl.timing;
    // which shapes the builds talk about
    var keys = [];
    timing.auto.concat(timing.steps).forEach(function (st) { keys.push.apply(keys, st.show, st.hide); keys.push.apply(keys, st.hide); });
    var spids = new Set(keys.map(function (k) { return k.split(':')[0]; }));
    // animations aimed inside a group: lift that group's children onto the page
    var items = sl.items, guard = 0, changed = true;
    while (changed && guard++ < 6) {
      changed = false;
      var next = [];
      items.forEach(function (it) { if (it.type === 'grp' && !spids.has(it.spid) && containsSpid(it, spids)) { next.push.apply(next, flatten(it)); changed = true; } else next.push(it); });
      items = next;
    }
    var paraKeys = {};
    keys.forEach(function (k) { var m = /^(.+):p(\d+)$/.exec(k); if (m) (paraKeys[m[1]] = paraKeys[m[1]] || new Set()).add(+m[2]); });
    var layers = [], bySpid = {}, paraLayer = {}, bodyLayer = {}, links = [], media = [];
    var used = new Set(), splitDone = new Set();
    items.forEach(function (it, n) {
      var base = idBase + (it.spid || 'x' + n);
      while (used.has(base)) base += '_'; used.add(base);
      var ids = [];
      var target = it._wrapped || it;
      var split = target.type === 'sp' && target.body && paraKeys[target.spid] && !target.body.vert;
      if (split) {
        var L = layoutOf(target), tr = textBox(target), set = paraKeys[target.spid];
        splitDone.add(target.spid);
        var rest = new Set(); target.body.paras.forEach(function (p, i) { if (!set.has(i)) rest.add(i); });
        // the shape itself (fill, outline, paragraphs that are not built one by one); left out when it would draw nothing
        if (rest.size || (target.fill && target.fill.t !== 'grp') || target.line) {
          layers.push(makeLayer(base, it, { x: it.x, y: it.y, w: it.w, h: it.h, rot: it.rot }, rt, { only: rest }));
          ids.push(base); bodyLayer[target.spid] = base;
        }
        set.forEach(function (pi) {
          var pb = L.paras[pi]; if (!pb || !pb.lines.length) return;
          var lx = tr[0] + (L.shift || 0) + pb.x0 - 2, ly = tr[1] + L.top + pb.y0 - 2, lw = Math.max(pb.x1 - pb.x0, 1) + 4, lh = Math.max(pb.y1 - pb.y0, 1) + 4;
          if (target.flipV) { lx = it.w - lx - lw; ly = it.h - ly - lh; }
          var box = placeInside(it, lx, ly, lw, lh);
          var id = base + 'p' + pi;
          var snip = (target.body.paras[pi].runs.map(function (r) { return r.t || ''; }).join('') || '').trim();
          layers.push(makeLayer(id, it, box, rt, { textOnly: true, only: new Set([pi]), label: 'Text: ' + (snip.length > 40 ? snip.slice(0, 39) + '…' : snip) }, [lx, ly]));
          ids.push(id); paraLayer[target.spid + ':p' + pi] = id;
        });
      } else {
        layers.push(makeLayer(base, it, { x: it.x, y: it.y, w: it.w, h: it.h, rot: it.rot }, rt, null));
        ids.push(base); bodyLayer[it.spid] = base;
      }
      bySpid[it.spid] = (bySpid[it.spid] || []).concat(ids);
      // links on the whole object
      if (it.link) links.push(Object.assign({ x: it.x, y: it.y, w: it.w, h: it.h }, it.link));
      // links on words
      if (target.type === 'sp' && target.body && target.body.paras.some(function (p) { return p.runs.some(function (r) { return r.s && r.s.link; }); })) {
        var tr2 = textBox(target);
        D.linkRects(layoutOf(target)).forEach(function (r) {
          var b = placeInside(it, tr2[0] + r.x, tr2[1] + r.y, r.w, r.h), a = (it.rot || 0) * Math.PI / 180;
          var bw = Math.abs(b.w * Math.cos(a)) + Math.abs(b.h * Math.sin(a)), bh = Math.abs(b.w * Math.sin(a)) + Math.abs(b.h * Math.cos(a));
          links.push(Object.assign({ x: b.x + b.w / 2 - bw / 2, y: b.y + b.h / 2 - bh / 2, w: bw, h: bh }, r.link));
        });
      }
      // media
      collectMedia(it, media);
    });
    // turn link targets into page numbers
    var outLinks = [];
    links.forEach(function (l) {
      var o = { x: l.x, y: l.y, w: l.w, h: l.h };
      if (l.href) o.href = l.href;
      else if (l.slide) { var pi = slides.findIndex(function (s2) { return s2.path === l.slide; }); if (pi < 0) return; o.page = pi; }
      else if (l.action) { var p = l.action === 'next' ? sl.index + 1 : l.action === 'prev' ? sl.index - 1 : l.action === 'first' ? 0 : slides.length - 1; if (p < 0 || p >= slides.length) return; o.page = p; }
      else return;
      outLinks.push(o);
    });
    // media sources
    var outMedia = [];
    for (var m = 0; m < media.length; m++) {
      var md = media[m], rel = md.rel;
      if (!rel) continue;
      var src = null;
      if (rel.external) { src = safeHref(rel.target); if (!src) { warn('media'); continue; } }
      else { var f = pkg.file(rel.target); if (!f) continue; var bytes = await f.async('uint8array'); var ext = (rel.target.split('.').pop() || '').toLowerCase(); src = URL.createObjectURL(new Blob([bytes], { type: ({ mp4: 'video/mp4', m4v: 'video/mp4', mov: 'video/quicktime', webm: 'video/webm', mp3: 'audio/mpeg', wav: 'audio/wav', m4a: 'audio/mp4', ogg: 'audio/ogg', wmv: 'video/x-ms-wmv', avi: 'video/x-msvideo', wma: 'audio/x-ms-wma' })[ext] || (md.kind === 'video' ? 'video/mp4' : 'audio/mpeg') })); }
      outMedia.push({ x: md.x, y: md.y, w: md.w, h: md.h, src: src, kind: md.kind });
    }
    // builds
    function idsFor(k) {
      if (paraLayer[k]) return [paraLayer[k]];
      var m2 = /^(.+):(p\d+|bg)$/.exec(k);
      if (m2 && m2[2] === 'bg') return bodyLayer[m2[1]] ? [bodyLayer[m2[1]]] : splitDone.has(m2[1]) ? [] : (bySpid[m2[1]] || []);
      if (m2) return splitDone.has(m2[1]) ? [] : (bySpid[m2[1]] || []);
      return bySpid[k] || [];
    }
    var seen = new Set(), startHidden = new Set(), removed = new Set();
    timing.auto.forEach(function (st) {
      st.show.forEach(function (k) { idsFor(k).forEach(function (id) { seen.add(id); }); });
      st.hide.forEach(function (k) { idsFor(k).forEach(function (id) { if (!seen.has(id)) removed.add(id); seen.add(id); }); });
    });
    var reenter = false;
    timing.steps.forEach(function (st) {
      st.show.forEach(function (k) { idsFor(k).forEach(function (id) { if (!seen.has(id)) startHidden.add(id); seen.add(id); }); });
      st.hide.forEach(function (k) { idsFor(k).forEach(function (id) { seen.add(id); }); });
    });
    var steps = timing.steps.map(function (st) {
      var out = [];
      st.show.forEach(function (k) { idsFor(k).forEach(function (id) { if (startHidden.has(id)) { if (out.indexOf(id) < 0) out.push(id); } else if (!removed.has(id)) reenter = true; }); });
      return out;
    });
    if (reenter) warn('reenter');
    var anyHide = false;
    var hides = timing.steps.map(function (st) { var out = []; st.hide.forEach(function (k) { idsFor(k).forEach(function (id) { if (out.indexOf(id) < 0) out.push(id); anyHide = true; }); }); return out; });
    if (removed.size) layers = layers.filter(function (l) { return !removed.has(l.id); });

    // everything this page needs decoded before it is drawn
    var pageImages = [];
    sl.bgItems.forEach(function (it) { pageImages.push.apply(pageImages, it.images || []); });
    if (sl.bg && sl.bg.t === 'blip' && !sl.bg.img.unsupported) pageImages.push(sl.bg.img.path);
    var allImages = uniq(pageImages.concat.apply(pageImages, items.map(function (it) { return it.images || []; })));
    var bgItems = sl.bgItems, bg = sl.bg;
    function ready() { return rt.images.ensure(allImages) || Promise.resolve(); }
    return {
      width: W, height: H,
      background: function (ctx, scale) {
        scale = scale || 1;
        var T = ctx.getTransform();
        return ready().then(function () {
          ctx.save(); ctx.setTransform(T); ctx.scale(scale, scale);
          ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip();
          paintBg(ctx, bg, W, H, rt);
          bgItems.forEach(function (it) { placeAndPaint(ctx, it, rt); });
          ctx.restore();
        });
      },
      ready: ready,
      layers: layers, steps: steps, hides: anyHide ? hides : [], notes: sl.notes, links: outLinks, media: outMedia,
      source: { name: name, index: sl.index }, hidden: !!sl.hidden
    };
  }
  function collectMedia(it, out, g) {
    if (it.type === 'pic' && it.media) out.push({ x: it.x, y: it.y, w: it.w, h: it.h, kind: it.media.kind, rel: it.media.rel });
    else if (it.type === 'grp') {
      var sx = it.chExt.w ? it.w / it.chExt.w : 1, sy = it.chExt.h ? it.h / it.chExt.h : 1;
      it.children.forEach(function (c) {
        var tmp = []; collectMedia(c, tmp, true);
        tmp.forEach(function (m) { out.push(Object.assign(m, { x: it.x + (m.x - it.chOff.x) * sx, y: it.y + (m.y - it.chOff.y) * sy, w: m.w * sx, h: m.h * sy })); });
      });
    }
    void g;
  }

  // ---------- fonts ----------
  var fontCssPromise = null;
  function fontCss() {
    if (fontCssPromise) return fontCssPromise;
    var base = (window.DNEPBoardLoaders && window.DNEPBoardLoaders.base) || '/board/';
    fontCssPromise = new Promise(function (res) {
      if (document.querySelector('link[data-dnep-board-fonts]')) return res();
      var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = base + 'fonts.css'; l.setAttribute('data-dnep-board-fonts', '');
      l.onload = function () { res(); }; l.onerror = function () { res(); };
      document.head.appendChild(l);
    });
    return fontCssPromise;
  }
  async function loadFonts(names, onFail) {
    await fontCss();
    var fams = new Set();
    names.forEach(function (n) { fams.add(D.substitute(n)); });
    fams.add('Liberation Sans');
    var loads = [];
    fams.forEach(function (f) { ['', 'bold ', 'italic ', 'italic bold '].forEach(function (s) { loads.push(document.fonts.load(s + '16px "' + f + '"', 'Aa')); }); });
    var ok = await Promise.race([Promise.all(loads).then(function () { return true; }, function () { return false; }), new Promise(function (r) { setTimeout(function () { r(false); }, 6000); })]);
    if (!ok && onFail) onFail();
  }

  window.DNEPPptx = { parse: parse, _timingOf: timingOf };
})();
