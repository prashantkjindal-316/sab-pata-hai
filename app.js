(function () {
  'use strict';
  var P = window.SPH, C = P.CONFIG, $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var T = {
    skip: ['Skip to the page', 'सीधे पेज पर जाएँ'], open: ['My file', 'मेरी फ़ाइल'],
    h1: ['Would your family know where everything is?', 'क्या आपके परिवार को पता है, सब कुछ कहाँ है?'],
    lead: ['Eight questions, two minutes. Then make one printed file with every account, policy and paper they would need.', 'आठ सवाल, दो मिनट। फिर एक छपी हुई फ़ाइल बनाइए, जिसमें हर खाता, पॉलिसी और कागज़ लिखा हो।'],
    private: ['No sign-up. Your answers stay in this browser and are never sent to us.', 'कोई साइन-अप नहीं। आपके जवाब इसी ब्राउज़र में रहते हैं, हमें कभी नहीं भेजे जाते।'],
    why: ['₹86,917 crore is sitting unclaimed.', '₹86,917 करोड़ बैंकों में बिना दावे के पड़े हैं।'],
    whyP: ['That is only bank deposits moved to the RBI\'s fund, as of 30 June 2026. Money goes unclaimed for many reasons. One you can fix this evening is that nobody else at home knew the account existed.', 'यह सिर्फ़ बैंकों का वह पैसा है जो 30 जून 2026 तक आरबीआई के फ़ंड में गया। इसकी कई वजहें होती हैं। एक वजह आप आज शाम ही दूर कर सकते हैं: घर में किसी और को खाते का पता ही नहीं था।'],
    src: ['Source: KNN India, citing the government', 'स्रोत: केएनएन इंडिया, सरकार के हवाले से'],
    in: ['One file. Eleven sections.', 'एक फ़ाइल। ग्यारह हिस्से।'],
    inP: ['Fill it on your phone, a little at a time. Print it, and keep it where your family can reach it.', 'फ़ोन पर थोड़ा-थोड़ा भरिए। छापिए, और ऐसी जगह रखिए जहाँ परिवार पहुँच सके।'],
    pr: ['Start free. Pay once if you want all of it.', 'मुफ़्त शुरू करें। पूरी चाहिए तो एक बार पैसे दें।'],
    freeT: ['Start', 'शुरुआत'], freeA: ['Free', 'मुफ़्त'], freeB: ['Start my file', 'मेरी फ़ाइल शुरू करें'],
    fullT: ['The whole file', 'पूरी फ़ाइल'], fullA: [C.price + ' once', C.price + ' एक बार'], fullB: ['Get the whole file', 'पूरी फ़ाइल लें'],
    fq: ['Fair questions', 'आपके सवाल'],
    myfile: ['My family file', 'मेरी पारिवारिक फ़ाइल'], print: ['Print the file', 'फ़ाइल छापें'], backup: ['Save a locked copy', 'लॉक की हुई कॉपी रखें'],
    stored: ['Saved only in this browser. Clearing the browser deletes it, so print it or save a locked copy.', 'सिर्फ़ इसी ब्राउज़र में सेव है। ब्राउज़र साफ़ करने पर मिट जाएगी, इसलिए छाप लें या लॉक की हुई कॉपी रख लें।'],
    restore: ['Open a locked copy', 'लॉक की हुई कॉपी खोलें'], erase: ['Erase from this device', 'इस फ़ोन से मिटाएँ'],
    foot: ['Sab Pata Hai helps you keep a record. It is not a will and not legal advice. For a will or a dispute, speak to a lawyer.', '"सब पता है" परिवार का रिकॉर्ड रखने में मदद करता है। यह वसीयत या कानूनी सलाह नहीं है। वसीयत या विवाद के लिए वकील से बात करें।']
  };
  var LST = {
    freeL: [['The 2-minute check', 'दो मिनट की जाँच'], ['People to call, bank accounts, family papers', 'फ़ोन करने वाले लोग, बैंक खाते, परिवार के कागज़'], ['Print those pages as often as you like', 'ये पन्ने जितनी बार चाहें छापें']],
    fullL: [['All 11 sections, printed', 'सभी 11 हिस्से, छपे हुए'], ['A printed list of what still needs a nominee', 'किन चीज़ों में नॉमिनी बाक़ी है, उसकी छपी सूची'], ['A "first days" page for your family', 'परिवार के लिए "पहले कुछ दिन" वाला पन्ना'], ['Update and print again any time', 'कभी भी बदलें और फिर छापें']]
  };
  var FAQ = [
    [['Is it safe to write this down?', 'क्या यह सब लिखना सुरक्षित है?'], ['We ask for the last 4 digits only, and never a password, PIN or OTP. The page warns you about most of them, but please check too. Keep the printed file where you keep property papers.', 'हम सिर्फ़ आख़िरी 4 अंक पूछते हैं। पासवर्ड, पिन या ओटीपी कभी नहीं। ज़्यादातर मामलों में पेज चेतावनी देगा, पर आप भी देख लें। छपी फ़ाइल वहीं रखें जहाँ घर के कागज़ रखते हैं।']],
    [['Can you see my information?', 'क्या आप मेरी जानकारी देख सकते हैं?'], ['No. There is no account and no server holding it. It stays in your browser until you print it, save it or erase it.', 'नहीं। न कोई अकाउंट है, न कोई सर्वर। जब तक आप छापें, सेव करें या मिटाएँ नहीं, यह आपके ब्राउज़र में ही रहती है।']],
    [['Is this a will?', 'क्या यह वसीयत है?'], ['No. It tells your family where things are. It does not decide who gets them. A nominee receives a bank\'s payment on behalf of the legal heirs, so a will still matters.', 'नहीं। यह बताती है कि चीज़ें कहाँ हैं, किसे मिलेंगी यह नहीं। नॉमिनी को बैंक से पैसा कानूनी वारिसों की ओर से मिलता है, इसलिए वसीयत ज़रूरी रहती है।']],
    [['My parents do not use computers.', 'मेरे माता-पिता कंप्यूटर नहीं चलाते।'], ['Sit with them for an evening and fill it on your phone, in Hindi or English. They get paper.', 'एक शाम उनके साथ बैठिए और अपने फ़ोन पर हिन्दी या अंग्रेज़ी में भरिए। उन्हें कागज़ मिलेगा।']],
    [['There are free tools for this. Why pay?', 'मुफ़्त टूल भी हैं। पैसे क्यों दें?'], ['If a notebook works for you, use a notebook. You pay here for the full Hindi and English pages, the nominee list and the page that tells your family what to do first.', 'अगर कॉपी से काम चलता है तो कॉपी में लिखिए। यहाँ आप हिन्दी और अंग्रेज़ी के पूरे पन्नों, नॉमिनी की सूची और "सबसे पहले क्या करें" पन्ने के पैसे देते हैं।']]
  ];
  var KEY = 'sph.file', lang = 'en', cur = 'people', ans = [], at = -1, D = { items: {}, none: {} }, paid = false;
  try { lang = localStorage.getItem('sph.lang') || (/^hi/.test(navigator.language) ? 'hi' : 'en'); D = JSON.parse(localStorage.getItem(KEY)) || D; paid = localStorage.getItem('sph.paid') === '1'; } catch (e) {}
  var qp = /[?&]lang=(en|hi)/.exec(location.search); if (qp) lang = qp[1];
  if (!D.items) D.items = {}; if (!D.none) D.none = {};
  var t = function (x) { return x[lang === 'hi' ? 1 : 0]; }, tr = function (en, hi) { return lang === 'hi' ? hi : en; };
  var draft = {}; /* flagged text: shown on screen, never saved */
  var store = function () { var ok = true; try { localStorage.setItem(KEY, JSON.stringify(D)); } catch (e) { ok = false; } $('#nosave').hidden = ok; };
  addEventListener('storage', function (e) { if (e.key !== KEY && e.key !== 'sph.paid' && e.key !== null) return; try { D = JSON.parse(localStorage.getItem(KEY)) || { items: {}, none: {} }; paid = localStorage.getItem('sph.paid') === '1'; } catch (x) { return; } draw(); });
  var WARN = function (b) { return b === 'number' ? tr('That looks like a full account or card number. Write the last 4 digits only. This box is not saved.', 'यह पूरा खाता या कार्ड नंबर लगता है। सिर्फ़ आख़िरी 4 अंक लिखें। यह सेव नहीं हुआ।') : tr('Please do not write a PIN, OTP or password here. This box is not saved.', 'यहाँ पिन, ओटीपी या पासवर्ड न लिखें। यह सेव नहीं हुआ।'); };
  var num = function (n) { return n; };

  /* ---------- The check ---------- */
  function drawCheck() {
    var box = $('#check'), n = P.CHECK.length;
    if (at < n) {
      var i = Math.max(0, at), c = P.CHECK[i];
      box.innerHTML = '<p class="count">' + tr('Question ' + (i + 1) + ' of ' + n, 'सवाल ' + (i + 1) + ' / ' + n) + '</p><p class="q" id="q" tabindex="-1">' + esc(t(c.q)) + '</p><div class="ans">' +
        [['yes', 'Yes', 'हाँ'], ['unsure', 'Not sure', 'पक्का नहीं'], ['no', 'No', 'नहीं']].map(function (a) { return '<button type="button" data-a="' + a[0] + '">' + tr(a[1], a[2]) + '</button>'; }).join('') + '</div>' +
        '<div class="ticks" aria-hidden="true">' + P.CHECK.map(function (x, k) { return '<i class="' + (ans[k] || '') + (k === i ? ' now' : '') + '"></i>'; }).join('') + '</div>' + (i ? '<button type="button" class="back" data-back>' + tr('Back', 'पीछे') + '</button>' : '');
      return;
    }
    var s = P.score(ans), g = P.checkGaps(ans);
    box.innerHTML = '<p class="count">' + tr('Your result', 'आपका नतीजा') + '</p><p class="q" id="q" tabindex="-1">' + (g.length ? tr('They would know ' + s + ' of ' + n + '.', 'उन्हें ' + n + ' में से ' + s + (s === 1 ? ' बात पता होगी।' : ' बातें पता होंगी।')) : tr('All ' + n + '. Your family is lucky.', 'सभी ' + n + '। आपका परिवार ख़ुशकिस्मत है।')) + '</p>' +
      (g.length ? '<p class="miss">' + tr('They would have to search for:', 'उन्हें ये ढूँढना पड़ेगा:') + '</p><ul class="gaps">' + g.map(function (c) { return '<li>' + esc(t(c.g)) + '</li>'; }).join('') + '</ul>' : '<p>' + tr('Put it on paper so it stays that way.', 'इसे कागज़ पर लिख दीजिए ताकि ऐसा ही रहे।') + '</p>') +
      '<div class="ans"><a class="b" href="#file" data-start>' + tr('Start my file, free', 'मुफ़्त में फ़ाइल शुरू करें') + '</a><button type="button" class="back" data-again>' + tr('Check again', 'फिर से जाँचें') + '</button></div>' +
      '<p class="share"><a target="_blank" rel="noopener" href="https://wa.me/?text=' + encodeURIComponent(tr('I took this 2-minute check: would my family know where everything is? I got ' + s + ' of ' + n + '. Try it: ', 'मैंने यह दो मिनट की जाँच की: क्या मेरे परिवार को पता है कि सब कुछ कहाँ है? मेरे ' + n + ' में से ' + s + ' आए। आप भी देखिए: ') + location.href.split(/[?#]/)[0]) + '">' + tr('Send the check to family on WhatsApp', 'यह जाँच परिवार को WhatsApp पर भेजें') + '</a></p>';
  }
  $('#check').addEventListener('click', function (e) {
    var a = e.target.closest('[data-a]');
    if (a) { at = Math.max(0, at); ans[at] = a.dataset.a; at++; } else if (e.target.closest('[data-back]')) at--; else if (e.target.closest('[data-again]')) { ans = []; at = 0; } else return;
    drawCheck(); $('#q').focus({ preventScroll: true });
  });

  /* ---------- The file ---------- */
  function locked(s) { return !s.free && !paid; }
  function drawTabs() {
    $('#tabs').innerHTML = P.SECTIONS.map(function (s) { var n = P.entries(D, s.id).length;
      return '<button type="button" data-s="' + s.id + '"' + (s.id === cur ? ' aria-current="true"' : '') + '><span>' + esc(t(s.t)) + '</span><em>' + (D.none[s.id] ? tr('none', 'नहीं है') : n || '') + '</em></button>'; }).join('');
    var p = P.progress(D), n = P.SECTIONS.length; $('#prog').textContent = tr(p + ' of ' + n + ' sections started', n + ' में से ' + p + ' हिस्से शुरू हुए');
  }
  function field(s, i, x, v) {
    var id = s.id + '-' + i + '-' + x.k, dv = draft[id]; if (dv) v = dv;
    var w = '<p class="warn" role="alert"' + (dv ? '>' + WARN(P.unsafe(dv)) : ' hidden>') + '</p>', inv = dv ? ' aria-invalid="true"' : '';
    var lab = '<label for="' + id + '">' + esc(t(x.l)) + '</label>', at2 = ' id="' + id + '" data-i="' + i + '" data-k="' + x.k + '"', ph = x.ph ? ' placeholder="' + esc(t(x.ph)) + '"' : '';
    if (x.opts) return '<div class="f">' + lab + '<select' + at2 + '><option value="">' + tr('Choose', 'चुनें') + '</option>' + x.opts.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (v === o[0] ? ' selected' : '') + '>' + esc(tr(o[1], o[2])) + '</option>'; }).join('') + '</select></div>';
    if (x.long) return '<div class="f wide">' + lab + '<textarea rows="4" maxlength="1500"' + at2 + ph + inv + '>' + esc(v) + '</textarea>' + w + '</div>';
    return '<div class="f' + (x.main || x.k === 'where' ? ' wide' : '') + '">' + lab + '<input autocomplete="off" maxlength="' + (x.last4 ? 24 : 160) + '"' + (x.tel ? ' type="tel"' : '') + at2 + ph + inv + ' value="' + esc(v) + '">' + w + '</div>';
  }
  function drawPanel() {
    var s = P.section(cur), list = D.items[cur] || (D.items[cur] = [{}]); if (!list.length) list.push({});
    var ix = P.SECTIONS.indexOf(s), nx = P.SECTIONS[ix + 1];
    $('#panel').innerHTML = '<h2 class="h3" id="ph" tabindex="-1">' + esc(t(s.t)) + '</h2><p class="d">' + esc(t(s.d)) + '</p>' + (locked(s) ? '<p class="lockn">' + tr('You can fill this now. It prints with the whole file.', 'इसे अभी भर सकते हैं। यह पूरी फ़ाइल के साथ छपेगा।') + ' <button type="button" data-buy>' + tr('Get the whole file', 'पूरी फ़ाइल लें') + '</button></p>' : '') +
      (D.none[cur] ? '' : list.map(function (e, i) { return '<fieldset><legend>' + (esc(e.name) || '<span>' + (i + 1) + '</span>') + '</legend><div class="fs">' + s.f.map(function (x) { return field(s, i, x, e[x.k] || ''); }).join('') + '</div>' + (list.length > 1 || P.filled(e) ? '<button type="button" class="rm" data-rm="' + i + '">' + tr('Remove', 'हटाएँ') + '</button>' : '') + '</fieldset>'; }).join('') +
        '<button type="button" class="b line" id="add">' + esc(t(s.add)) + '</button>') +
      '<div class="pn"><label class="none"><input type="checkbox" id="none"' + (D.none[cur] ? ' checked' : '') + (list.some(P.filled) ? ' disabled' : '') + '> ' + tr('We have none of these', 'हमारे पास ऐसा कुछ नहीं है') + '</label>' + (nx ? '<button type="button" class="b" data-s="' + nx.id + '">' + tr('Next: ', 'आगे: ') + esc(t(nx.t)) + '</button>' : '<button type="button" class="b" data-print>' + t(T.print) + '</button>') + '</div>';
  }
  function kind(x) { return x.kind === 'where' ? tr('write where the papers are', 'लिखें कि कागज़ कहाँ हैं') : x.kind === 'nominee-no' ? tr('add a nominee', 'नॉमिनी जोड़ें') : tr('check if there is a nominee', 'देखें कि नॉमिनी है या नहीं'); }
  function drawTodo() {
    var l = P.todo(D), b = $('#todo'); b.hidden = !l.length;
    b.innerHTML = l.length ? '<h2 class="h3">' + tr('Still to do', 'अभी बाक़ी है') + '</h2><ul>' + l.map(function (x) { return '<li><button type="button" data-s="' + x.s + '"><b>' + (esc(x.name) || esc(t(P.section(x.s).t))) + '</b> ' + kind(x) + '</button></li>'; }).join('') + '</ul>' : '';
  }
  function go(s) { cur = s; drawTabs(); drawPanel(); var tb = $('#tabs [aria-current]'), bx = $('#tabs'); bx.scrollLeft = tb.offsetLeft - bx.offsetLeft - 16; var h = $('#ph'); h.focus({ preventScroll: true }); $('#panel').scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }
  $('#panel').addEventListener('input', function (e) {
    var el = e.target, k = el.dataset.k; if (!k) return;
    var it = D.items[cur][+el.dataset.i], x = P.section(cur).f.filter(function (z) { return z.k === k; })[0], w = $('.warn', el.parentNode), bad = x.last4 || x.opts ? '' : P.unsafe(el.value);
    if (bad) { draft[el.id] = el.value; w.hidden = false; w.textContent = WARN(bad); el.setAttribute('aria-invalid', 'true'); it[k] = ''; }
    else { delete draft[el.id]; if (w) w.hidden = true; el.removeAttribute('aria-invalid'); it[k] = x.last4 ? P.last4(el.value) : el.value; }
    if (x.main) $('legend', el.closest('fieldset')).textContent = el.value || (+el.dataset.i + 1);
    var nn = $('#none'); if (nn) nn.disabled = D.items[cur].some(P.filled);
    store(); drawTabs(); drawTodo();
  });
  $('#panel').addEventListener('change', function (e) {
    var el = e.target; if (el.id === 'none') { D.none[cur] = el.checked; store(); drawTabs(); drawPanel(); return; }
    var x = el.dataset.k && P.section(cur).f.filter(function (z) { return z.k === el.dataset.k; })[0]; if (x && x.last4) el.value = P.last4(el.value);
  });
  document.addEventListener('click', function (e) {
    var b = e.target.closest('button, a'); if (!b) return;
    if (b.classList.contains('skip')) { e.preventDefault(); $('#main').focus(); }
    else if (b.hasAttribute('data-start')) { var g0 = P.checkGaps(ans)[0]; if (g0) { cur = g0.s; drawTabs(); drawPanel(); } }
    else if (b.hasAttribute('data-freeprint')) { $('#dlg').close(); doPrint(true); }
    else if (b.dataset.lang) { lang = b.dataset.lang; history.replaceState(null, '', location.pathname + location.hash); try { localStorage.setItem('sph.lang', lang); } catch (x) {} draw(); }
    else if (b.dataset.s) go(b.dataset.s);
    else if (b.id === 'add') { D.items[cur].push({}); drawPanel(); var f = $$('#panel fieldset'); $('input', f[f.length - 1]).focus(); }
    else if (b.dataset.rm) { var i = +b.dataset.rm, e2 = D.items[cur][i]; if (P.filled(e2) && !confirm(tr('Remove ', 'हटाएँ: ') + (e2.name || i + 1) + '?')) return; D.items[cur].splice(i, 1); draft = {}; store(); drawTabs(); drawPanel(); drawTodo(); $('#ph').focus({ preventScroll: true }); }
    else if (b.hasAttribute('data-buy')) buy();
    else if (b.id === 'print' || b.hasAttribute('data-print')) doPrint(false);
    else if (b.id === 'save') ask(tr('Choose a password for the locked copy', 'लॉक की हुई कॉपी के लिए पासवर्ड चुनें'), tr('You will need it to open the copy. We cannot recover it.', 'कॉपी खोलने के लिए यही लगेगा। हम इसे वापस नहीं ला सकते।'), tr('Save the copy', 'कॉपी सेव करें'), 8, function (pw) { return P.lock(D, pw).then(function (x) { var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([x], { type: 'application/json' })); a.download = 'sab-pata-hai-locked.json'; a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000); }); });
    else if (b.id === 'restore') $('#rf').click();
    else if (b.id === 'erase') { if (confirm(tr('Erase your whole file from this device? This cannot be undone.', 'इस फ़ोन से पूरी फ़ाइल मिटा दें? यह वापस नहीं आएगी।'))) { D = { items: {}, none: {} }; draft = {}; $('#paper').innerHTML = ''; try { localStorage.removeItem(KEY); } catch (x) {} cur = 'people'; draw(); } }
    else if (b.hasAttribute('data-x')) $('#dlg').close();
  });
  $('#rf').addEventListener('change', function () {
    var f = this.files[0]; this.value = ''; if (!f) return;
    f.text().then(function (x) { ask(tr('Password for this copy', 'इस कॉपी का पासवर्ड'), tr('Opening it replaces what is on this device.', 'इसे खोलने पर इस फ़ोन की मौजूदा फ़ाइल बदल जाएगी।'), tr('Open the copy', 'कॉपी खोलें'), 1, function (pw) { return P.unlock(x, pw).then(function (d) { D = { items: d.items || {}, none: d.none || {} }; draft = {}; store(); draw(); }, function () { throw new Error(tr('That password or file did not work.', 'यह पासवर्ड या फ़ाइल सही नहीं है।')); }); }); });
  });

  /* ---------- Dialogs ---------- */
  function sheet(h) { var d = $('#dlg'); d.setAttribute('aria-labelledby', 'dt'); h = h.replace('<h2 ', '<h2 id="dt" '); d.innerHTML = '<button type="button" class="x" data-x aria-label="' + tr('Close', 'बंद करें') + '">×</button>' + h; if (!d.open) d.showModal(); return d; }
  function ask(title, note, btn, min, fn) {
    var d = sheet('<h2 class="h3">' + title + '</h2><p>' + note + '</p><form><label for="pw">' + tr('Password', 'पासवर्ड') + '</label><input id="pw" type="password" autocomplete="new-password"><p class="warn" role="alert" hidden></p><button class="b">' + btn + '</button></form>');
    $('form', d).addEventListener('submit', function (e) { e.preventDefault(); var w = $('.warn', d), v = $('#pw').value; if (v.length < min) { w.hidden = false; w.textContent = tr('Use at least ' + min + ' characters.', 'कम से कम ' + min + ' अक्षर रखें।'); return; } fn(v).then(function () { d.close(); }, function (x) { w.hidden = false; w.textContent = x.message; }); });
  }
  function buy() {
    var url = C.payLink || 'https://wa.me/' + C.whatsapp + '?text=' + encodeURIComponent(tr('Hi, I want the whole Sab Pata Hai family file (' + C.price + '). Please send the payment details.', 'नमस्ते, मुझे "सब पता है" वाली पूरी फ़ाइल चाहिए (' + C.price + ')। भुगतान की जानकारी भेजें।'));
    var d = sheet('<h2 class="h3">' + t(T.fullT) + ', ' + t(T.fullA) + '</h2><ol class="how"><li>' + tr('Message us on WhatsApp. We send the payment details.', 'WhatsApp पर मैसेज करें। हम भुगतान की जानकारी भेजेंगे।') + '</li><li>' + tr('After payment you get a code.', 'भुगतान के बाद आपको एक कोड मिलेगा।') + '</li><li>' + tr('Type it here. All 11 sections print.', 'उसे यहाँ लिखें। सभी 11 हिस्से छपेंगे।') + '</li></ol><p class="quiet">' + tr('Your family details are not in the message.', 'मैसेज में आपके परिवार की कोई जानकारी नहीं जाती।') + '</p>' + (C.seller ? '<p>' + tr('Sold by ', 'विक्रेता: ') + esc(C.seller) + '</p>' : '') + (C.refund ? '<p>' + esc(t(C.refund)) + '</p>' : '') + '<a class="b" target="_blank" rel="noopener" href="' + esc(url) + '">' + tr('Message us on WhatsApp', 'WhatsApp पर मैसेज करें') + '</a><form><label for="code">' + tr('Already have a code?', 'कोड है?') + '</label><input id="code" autocomplete="off" autocapitalize="characters" placeholder="SPH-XXXX-XXXX"><p class="warn" role="alert" hidden></p><button class="b line">' + tr('Unlock', 'खोलें') + '</button></form>');
    $('form', d).addEventListener('submit', function (e) { e.preventDefault(); P.codeHash($('#code').value).then(function (h) { if (P.CODES.indexOf(h) < 0) { var w = $('.warn', d); w.hidden = false; w.textContent = tr('That code did not work. Check it, or ask us on WhatsApp.', 'यह कोड सही नहीं है। दोबारा देखें या WhatsApp पर पूछें।'); return; } paid = true; try { localStorage.setItem('sph.paid', '1'); } catch (x) {} d.close(); draw(); }); });
  }

  /* ---------- Paper ---------- */
  /* Labelled blanks, so the file can be completed by hand */
  function blank(s, n) {
    var one = '<div class="en by"><h3>' + esc(t(s.f.filter(function (x) { return x.main; })[0].l)) + ' <i></i></h3><dl>' + s.f.filter(function (x) { return !x.main; }).map(function (x) { return '<div><dt>' + esc(t(x.l)) + '</dt><dd><i></i></dd></div>'; }).join('') + '</dl></div>';
    return '<p class="nil">' + tr('Add by hand:', 'हाथ से लिखें:') + '</p>' + new Array(n + 1).join(one);
  }
  function page(s, d, hand) {
    var L = P.entries(d, s.id);
    return '<section class="pg"><h2>' + esc(t(s.t)) + '</h2>' + (L.length ? L.map(function (e) {
      return '<div class="en"><h3>' + (esc(e.name) || '—') + '</h3><dl>' + s.f.filter(function (x) { return !x.main && String(e[x.k] || '').trim(); }).map(function (x) { var v = e[x.k]; if (x.opts) { var o = x.opts.filter(function (z) { return z[0] === v; })[0]; v = o ? tr(o[1], o[2]) : v; } return '<div' + (x.k === 'nominee' && (e[x.k] === 'no' || e[x.k] === 'unsure') ? ' class="fix"' : '') + '><dt>' + esc(t(x.l)) + '</dt><dd>' + esc(v).replace(/\n/g, '<br>') + '</dd></div>'; }).join('') + '</dl></div>'; }).join('') : '<p class="nil">' + (d.none[s.id] ? tr('We have none of these.', 'हमारे पास ऐसा कुछ नहीं है।') : tr('Not filled yet.', 'अभी नहीं भरा।')) + '</p>') + (hand && !d.none[s.id] ? blank(s, L.length ? 1 : 2) : '') + '</section>';
  }
  function doPrint(sure) {
    var left = P.SECTIONS.filter(function (s) { return locked(s) && P.entries(D, s.id).length; });
    if (left.length && !sure) return sheet('<h2 class="h3">' + tr('These pages will not print yet', 'ये पन्ने अभी नहीं छपेंगे') + '</h2><ul class="how">' + left.map(function (s) { return '<li>' + esc(t(s.t)) + '</li>'; }).join('') + '</ul><p>' + tr('They are saved. They print with the whole file.', 'ये सेव हैं। पूरी फ़ाइल के साथ छपेंगे।') + '</p><button type="button" class="b" data-buy>' + t(T.fullB) + '</button><button type="button" class="b line" data-freeprint>' + tr('Print the free pages', 'मुफ़्त पन्ने छापें') + '</button>');
    var day = new Date().toLocaleDateString(lang === 'hi' ? 'hi-IN' : 'en-IN', { day: 'numeric', month: 'long', year: 'numeric' }), S = P.SECTIONS.filter(function (s) { return !locked(s); }), td = P.todo(D);
    $('#paper').innerHTML = '<section class="pg cov"><h1>' + tr('For my family', 'मेरे परिवार के लिए') + '</h1><p>' + tr('This file tells you who to call and where things are. Start with the first page.', 'इस फ़ाइल में लिखा है कि किसे फ़ोन करना है और क्या कहाँ रखा है। पहले पन्ने से शुरू करें।') + '</p><p class="when">' + tr('Printed on ', 'छापने की तारीख़: ') + day + '</p><ol>' + S.map(function (s) { return '<li>' + esc(t(s.t)) + (D.none[s.id] ? ' <em>(' + tr('we have none', 'हमारे पास नहीं है') + ')</em>' : '') + '</li>'; }).join('') + (paid ? '<li>' + tr('The first days: what to do', 'पहले कुछ दिन: क्या करें') + '</li>' : '') + '</ol><p class="cp">' + tr('A copy is also with:', 'एक कॉपी इनके पास भी है:') + ' ______________________________</p></section>' +
      S.filter(function (s) { return !D.none[s.id]; }).map(function (s) { return page(s, D, true); }).join('') +
      (paid ? '<section class="pg"><h2>' + tr('The first days: what to do', 'पहले कुछ दिन: क्या करें') + '</h2><ol class="fd">' + P.FIRST.map(function (x) { return '<li>' + esc(t(x)) + '</li>'; }).join('') + '</ol><p class="nil">' + t(T.foot) + '</p></section>' + (td.length ? '<section class="pg"><h2>' + tr('Still to do', 'अभी बाक़ी है') + '</h2><ul class="fd">' + td.map(function (x) { return '<li><b>' + (esc(x.name) || esc(t(P.section(x.s).t))) + '</b>: ' + kind(x) + '</li>'; }).join('') + '</ul></section>' : '') : '');
    window.print();
  }
  P.preview = function (go) { var p = window.print; window.print = function () {}; doPrint(true); window.print = p; };

  /* ---------- Draw everything ---------- */
  function draw() {
    document.documentElement.lang = lang; document.title = tr('Sab Pata Hai: the family file for Indian homes', 'सब पता है: भारतीय परिवारों की फ़ाइल'); $('#tabs').setAttribute('aria-label', tr('Sections', 'हिस्से')); $('#nosave').textContent = tr('This browser is not saving your file. Open the page in Chrome or Safari before you go on.', 'यह ब्राउज़र आपकी फ़ाइल सेव नहीं कर रहा। आगे बढ़ने से पहले पेज को Chrome या Safari में खोलें।');
    $$('[data-t]').forEach(function (e) { e.textContent = t(T[e.dataset.t]); });
    $$('[data-l]').forEach(function (e) { e.innerHTML = LST[e.dataset.l].map(function (x) { return '<li>' + esc(t(x)) + '</li>'; }).join(''); });
    $$('.lang button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.lang === lang); });
    $('#toc').innerHTML = P.SECTIONS.map(function (s) { return '<li>' + esc(t(s.t)) + '</li>'; }).join('');
    $('#faq').innerHTML = FAQ.map(function (x) { return '<details><summary>' + esc(t(x[0])) + '</summary><p>' + esc(t(x[1])) + '</p></details>'; }).join('');
    $('#sample').innerHTML = '<b class="tagl">' + tr('Example page', 'नमूना पन्ना') + '</b>' + page(P.section('bank'), { none: {}, items: { bank: [
      { name: tr('State Bank, savings', 'स्टेट बैंक, बचत'), branch: tr('Baner, Pune', 'बाणेर, पुणे'), last4: '4821', nominee: 'yes', nomname: tr('Sunita', 'सुनीता'), where: tr('Steel cupboard, blue file', 'अलमारी, नीली फ़ाइल') },
      { name: tr('Post office, fixed deposit', 'पोस्ट ऑफ़िस, एफ़डी'), last4: '0937', nominee: 'no', where: tr('Locker, second envelope', 'लॉकर, दूसरा लिफ़ाफ़ा') }] } });
    $$('[data-buy]').forEach(function (b) { b.hidden = paid; });
    drawCheck(); drawTabs(); drawPanel(); drawTodo();
  }
  function route() { var f = location.hash === '#file'; $('#home').hidden = f; $('#file').hidden = !f; if (f || !location.hash || location.hash === '#home') scrollTo(0, 0); }
  addEventListener('hashchange', route); draw(); route();
})();
