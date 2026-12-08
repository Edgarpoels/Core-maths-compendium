/* DNEP Board (stage 1, 7 Dec 2026): keeping and saving a board.
 *   - DNEPBoardStore.get/put/del: the whole board in IndexedDB (database "dnep-board"), keyed by the board's address, so
 *     reopening the same lesson can carry on where the teacher left off. Nothing leaves the computer.
 *   - DNEPBoardStore.pdf(pages): a PDF built here, one picture per page (JPEG), no library needed.
 *   - DNEPBoardStore.download(blob, name). */
(function () {
  'use strict';
  var DB = 'dnep-board', STORE = 'boards', dbp = null;
  function open() {
    if (dbp) return dbp;
    dbp = new Promise(function (res, rej) {
      var r;
      try { r = indexedDB.open(DB, 1); } catch (e) { rej(e); return; }
      r.onupgradeneeded = function () { r.result.createObjectStore(STORE); };
      r.onsuccess = function () { res(r.result); };
      r.onerror = function () { rej(r.error); };
    });
    dbp.catch(function () { dbp = null; });
    return dbp;
  }
  function tx(mode, fn) {
    return open().then(function (db) {
      return new Promise(function (res, rej) {
        var t = db.transaction(STORE, mode), st = t.objectStore(STORE), out = fn(st);
        t.oncomplete = function () { res(out && 'result' in out ? out.result : undefined); };
        t.onerror = t.onabort = function () { rej(t.error); };
      });
    });
  }
  var get = function (key) { return tx('readonly', function (s) { return s.get(key); }).catch(function () { return undefined; }); };
  var put = function (key, val) { return tx('readwrite', function (s) { s.put(val, key); }); };
  var del = function (key) { return tx('readwrite', function (s) { s.delete(key); }).catch(function () {}); };

  /* ---------- PDF ---------- */
  // pages: [{ w, h (points), jpeg: Uint8Array, iw, ih (pixels) }]
  function pdf(pages, title) {
    var enc = new TextEncoder(), parts = [], offs = [], len = 0;
    var add = function (x) { var b = typeof x === 'string' ? enc.encode(x) : x; parts.push(b); len += b.length; };
    var obj = function (n, body, stream) {
      offs[n] = len;
      add(n + ' 0 obj\n' + body + '\n');
      if (stream) { add('stream\n'); add(stream); add('\nendstream\n'); }
      add('endobj\n');
    };
    add('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');
    var n = pages.length, kids = [];
    for (var i = 0; i < n; i++) kids.push((4 + i * 3) + ' 0 R');
    obj(1, '<< /Type /Catalog /Pages 2 0 R >>');
    obj(2, '<< /Type /Pages /Kids [' + kids.join(' ') + '] /Count ' + n + ' >>');
    var t = String(title || 'Board').replace(/[^\x20-\x7E]/g, '-').replace(/[()\\]/g, '');
    obj(3, '<< /Title (' + t + ') /Producer (DNEP Board) >>');
    pages.forEach(function (p, i) {
      var po = 4 + i * 3, co = po + 1, io = po + 2, W = p.w.toFixed(2), H = p.h.toFixed(2);
      var content = enc.encode('q ' + W + ' 0 0 ' + H + ' 0 0 cm /Im0 Do Q\n');
      obj(po, '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + W + ' ' + H + '] /Resources << /XObject << /Im0 ' + io + ' 0 R >> >> /Contents ' + co + ' 0 R >>');
      obj(co, '<< /Length ' + content.length + ' >>', content);
      obj(io, '<< /Type /XObject /Subtype /Image /Width ' + p.iw + ' /Height ' + p.ih + ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + p.jpeg.length + ' >>', p.jpeg);
    });
    var total = 4 + n * 3, xref = len, s = 'xref\n0 ' + total + '\n0000000000 65535 f \n';
    for (var k = 1; k < total; k++) s += String(offs[k]).padStart(10, '0') + ' 00000 n \n';
    s += 'trailer\n<< /Size ' + total + ' /Root 1 0 R /Info 3 0 R >>\nstartxref\n' + xref + '\n%%EOF\n';
    add(s);
    return new Blob(parts, { type: 'application/pdf' });
  }

  function download(blob, name) {
    var a = document.createElement('a'), url = URL.createObjectURL(blob);
    a.href = url; a.download = name; a.rel = 'noopener';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 60000);
  }

  window.DNEPBoardStore = { get: get, put: put, del: del, pdf: pdf, download: download };
})();
