/* Pure rules: score, gaps, safety, backup. No page code, so it can be tested on its own. */
(function (root) {
  var P = root.SPH;
  P.score = function (a) { return P.CHECK.reduce(function (n, c, i) { return n + (a[i] === 'yes' ? 1 : 0); }, 0); };
  P.checkGaps = function (a) { return P.CHECK.filter(function (c, i) { return a[i] !== 'yes'; }); };
  P.section = function (id) { return P.SECTIONS.filter(function (s) { return s.id === id; })[0]; };
  P.filled = function (e) { return Object.keys(e).some(function (k) { return String(e[k] || '').trim(); }); };
  P.entries = function (d, id) { return (d.items && d.items[id] || []).filter(P.filled); };
  /* What still needs doing: no nominee, or nobody knows where the papers are */
  P.todo = function (d) {
    var out = [];
    P.SECTIONS.forEach(function (s) {
      var has = function (k) { return s.f.some(function (x) { return x.k === k; }); };
      P.entries(d, s.id).forEach(function (e) {
        var n = e.name || '';
        if (has('nominee') && (e.nominee === 'no' || e.nominee === 'unsure')) out.push({ s: s.id, kind: 'nominee-' + e.nominee, name: n });
        if (has('where') && !String(e.where || '').trim()) out.push({ s: s.id, kind: 'where', name: n });
      });
    });
    return out;
  };
  P.progress = function (d) { return P.SECTIONS.filter(function (s) { return P.entries(d, s.id).length || (d.none && d.none[s.id]); }).length; };
  /* Hindi digits count as digits everywhere */
  P.digits = function (v) { return String(v || '').replace(/[०-९]/g, function (c) { return c.charCodeAt(0) - 0x0966; }); };
  P.last4 = function (v) { return P.digits(v).replace(/[^0-9A-Za-z]/g, '').slice(-4); };
  /* Things that must never be written in a file at home. A helper, not a guarantee. */
  var PHONES = /^(?:(?:0091|91|0)?[6-9]\d{9}|0[1-8]\d{9}|18[06]0\d{6,7})+$/;
  var SECRET = '(?:cvv|otp|mpin|(?:atm|upi|card|debit|credit|phone|mobile|banking|login|screen|lock) ?pin)';
  var FINE = '(?:with|in|on|at|by|to|kept|written|known|saved|stored|the|same|not|under|inside|only|held|sealed|shared|given|changed|different|near|behind)\\b';
  var PIN = new RegExp('\\b' + SECRET + '\\b\\D{0,14}\\d{3,8}(?!\\d)|\\bpin\\b(?! ?code)\\D{0,14}\\d{4,5}(?!\\d)|\\b\\d{3,8}[ (-]{1,3}(?:is )?(?:my |the |our )?' + SECRET + '\\b|\\b\\d{4,5}[ (-]{1,3}(?:is )?(?:my |the |our )?pin\\b(?! ?code)', 'i');
  var PIN_HI = /(?:पिन|ओटीपी|सीवीवी)(?! ?कोड)\D{0,14}\d{3,5}(?!\d)|(?:एटीएम|यूपीआई) पिन\D{0,14}\d{3,8}/;
  var PASS = new RegExp('\\b(?:pass ?word|passcode|pwd)\\b(?:\\s*(?:[=:-]|\\bis\\b)\\s*(?!' + FINE + ')\\S{3,}|\\s+(?=\\S*\\d)\\S{4,})', 'i');
  var PASS_HI = /पासवर्ड(?:\s*[:=-]\s*\S{3,}|\s+(?=\S*\d)\S{4,}|\s+(?!पता|लिखा|रखा|बदला|वही)\S{3,}\s+है)/;
  P.unsafe = function (v) {
    var t = P.digits(v).replace(/\b\d{1,2}[-\/. ]\d{1,2}[-\/. ](?:19|20)\d{2}\b/g, ' '), long = false;
    t = t.replace(/\d(?:[ -]?\d)*/g, function (r) { var d = r.replace(/\D/g, ''); if (PHONES.test(d)) return ' '; if (d.length >= 9) long = true; return r; });
    if (PIN.test(t) || PIN_HI.test(t)) return 'pin';
    if (PASS.test(t) || PASS_HI.test(t)) return 'password';
    return long ? 'number' : '';
  };
  /* Password-protected backup: PBKDF2 then AES-GCM, all in the browser */
  var b64 = function (u) { var s = ''; u.forEach(function (x) { s += String.fromCharCode(x); }); return btoa(s); };
  var un = function (s) { return Uint8Array.from(atob(s), function (c) { return c.charCodeAt(0); }); };
  function key(pw, salt) {
    return crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveKey']).then(function (k) {
      return crypto.subtle.deriveKey({ name: 'PBKDF2', salt: salt, iterations: 600000, hash: 'SHA-256' }, k, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']); });
  }
  P.lock = function (d, pw) {
    var salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
    return key(pw, salt).then(function (k) { return crypto.subtle.encrypt({ name: 'AES-GCM', iv: iv }, k, new TextEncoder().encode(JSON.stringify(d))); })
      .then(function (c) { return JSON.stringify({ app: 'sab-pata-hai', v: 1, salt: b64(salt), iv: b64(iv), data: b64(new Uint8Array(c)) }); });
  };
  P.unlock = function (text, pw) {
    return Promise.resolve().then(function () { var o = JSON.parse(text); if (o.app !== 'sab-pata-hai') throw new Error('file'); return key(pw, un(o.salt)).then(function (k) { return crypto.subtle.decrypt({ name: 'AES-GCM', iv: un(o.iv) }, k, un(o.data)); }); })
      .then(function (b) { return JSON.parse(new TextDecoder().decode(b)); });
  };
  P.codeHash = function (code) {
    var n = String(code || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
    return crypto.subtle.digest('SHA-256', new TextEncoder().encode('sabpatahai-2026|' + n)).then(function (b) { return Array.from(new Uint8Array(b)).map(function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''); });
  };
})(typeof window === 'undefined' ? globalThis : window);
