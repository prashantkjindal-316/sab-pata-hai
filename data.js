/* All words and the shape of the file. Every line is [English, Hindi]. */
(function (root) {
  var YES = [['yes', 'Yes, added', 'हाँ, जुड़ा है'], ['no', 'No nominee', 'नॉमिनी नहीं है'], ['unsure', 'Not sure', 'पक्का नहीं'], ['na', 'Does not apply', 'लागू नहीं']];
  var f = function (k, en, hi, o) { return Object.assign({ k: k, l: [en, hi] }, o || {}); };
  var NOM = function () { return f('nominee', 'Nominee', 'नॉमिनी', { opts: YES, sum: 1 }); };
  var WHERE = function () { return f('where', 'Where the papers are', 'कागज़ कहाँ रखे हैं', { ph: ['Steel cupboard, top shelf, blue file', 'अलमारी, ऊपर की शेल्फ, नीली फ़ाइल'] }); };
  var LAST = function (en, hi) { return f('last4', en || 'Last 4 digits only', hi || 'सिर्फ़ आख़िरी 4 अंक', { last4: 1 }); };
  var o = function (list) { return list.map(function (x) { return [x[0], x[0], x[1]]; }); };
  var S = [
    { id: 'people', free: 1, t: ['People to call first', 'सबसे पहले किसे फ़ोन करें'], d: ['Family, doctor, CA, a friend who helps.', 'परिवार, डॉक्टर, सीए, मदद करने वाला दोस्त।'], add: ['Add a person', 'एक व्यक्ति जोड़ें'], f: [
      f('name', 'Name', 'नाम', { main: 1 }), f('role', 'Who they are', 'क्या लगते हैं', { sum: 1, ph: ['Brother, family doctor, CA', 'भाई, डॉक्टर, सीए'] }), f('phone', 'Phone', 'फ़ोन', { tel: 1, sum: 1 }), f('why', 'Call them for', 'किस काम के लिए', { ph: ['Insurance claim help', 'बीमा क्लेम में मदद'] })] },
    { id: 'bank', free: 1, t: ['Bank accounts, FDs and lockers', 'बैंक खाते, एफ़डी और लॉकर'], d: ['One entry for each account, FD or locker.', 'हर खाते, एफ़डी या लॉकर के लिए एक एंट्री।'], add: ['Add an account', 'खाता जोड़ें'], f: [
      f('name', 'Bank or post office', 'बैंक या पोस्ट ऑफ़िस', { main: 1 }), f('type', 'Type', 'प्रकार', { opts: o([['Savings', 'बचत खाता'], ['Current', 'चालू खाता'], ['Fixed deposit', 'एफ़डी'], ['Recurring deposit', 'आरडी'], ['Locker', 'लॉकर'], ['Post office', 'पोस्ट ऑफ़िस']]), sum: 1 }), f('branch', 'Branch', 'ब्रांच'), LAST(), NOM(), f('nomname', 'Nominee name', 'नॉमिनी का नाम'), WHERE()] },
    { id: 'docs', free: 1, t: ['Identity and family papers', 'पहचान और परिवार के कागज़'], d: ['Aadhaar, PAN, passport, marriage and birth certificates.', 'आधार, पैन, पासपोर्ट, शादी और जन्म प्रमाणपत्र।'], add: ['Add a paper', 'कागज़ जोड़ें'], f: [
      f('name', 'Paper', 'कागज़', { main: 1, ph: ['PAN card', 'पैन कार्ड'] }), f('whose', 'Whose', 'किसका', { sum: 1 }), f('where', 'Where the original is', 'ओरिजिनल कहाँ है'), f('copy', 'Where a copy is', 'कॉपी कहाँ है', { ph: ['DigiLocker', 'डिजीलॉकर'] })] },
    { id: 'insurance', t: ['Insurance', 'बीमा'], d: ['Life, health, vehicle, and cover from your job.', 'जीवन, स्वास्थ्य, गाड़ी और नौकरी से मिला बीमा।'], add: ['Add a policy', 'पॉलिसी जोड़ें'], f: [
      f('name', 'Company', 'कंपनी', { main: 1 }), f('type', 'Type', 'प्रकार', { opts: o([['Life or term', 'जीवन या टर्म'], ['Health', 'स्वास्थ्य'], ['Vehicle', 'गाड़ी'], ['Home', 'घर'], ['From employer', 'नौकरी से']]), sum: 1 }), LAST('Policy number, last 4', 'पॉलिसी नंबर, आख़िरी 4'), f('cover', 'Cover amount', 'बीमा राशि'), f('due', 'Premium due', 'प्रीमियम कब', { ph: ['Every March', 'हर मार्च'] }), NOM(), f('agent', 'Agent or helpline', 'एजेंट या हेल्पलाइन'), WHERE()] },
    { id: 'invest', t: ['Investments, PF and gold', 'निवेश, पीएफ़ और सोना'], d: ['Mutual funds, shares, PPF, EPF, NPS, Sukanya, gold.', 'म्यूचुअल फ़ंड, शेयर, पीपीएफ़, ईपीएफ़, एनपीएस, सुकन्या, सोना।'], add: ['Add an investment', 'निवेश जोड़ें'], f: [
      f('name', 'What and with whom', 'क्या और किसके पास', { main: 1, ph: ['PPF, State Bank', 'पीपीएफ़, स्टेट बैंक'] }), f('type', 'Type', 'प्रकार', { opts: o([['Mutual fund', 'म्यूचुअल फ़ंड'], ['Shares (demat)', 'शेयर (डीमैट)'], ['PPF', 'पीपीएफ़'], ['EPF', 'ईपीएफ़'], ['NPS', 'एनपीएस'], ['Sukanya', 'सुकन्या'], ['Gold', 'सोना'], ['Other', 'अन्य']]), sum: 1 }), LAST('Folio or account, last 4', 'फ़ोलियो या खाता, आख़िरी 4'), NOM(), WHERE()] },
    { id: 'property', t: ['Property and vehicles', 'संपत्ति और गाड़ियाँ'], d: ['Home, land, shop, car, scooter.', 'घर, ज़मीन, दुकान, कार, स्कूटर।'], add: ['Add one', 'एक जोड़ें'], f: [
      f('name', 'What it is', 'क्या है', { main: 1 }), f('owner', 'In whose name', 'किसके नाम', { sum: 1 }), f('loan', 'Any loan on it', 'इस पर कोई लोन'), WHERE()] },
    { id: 'loans', t: ['Loans, and money owed to you', 'उधार, और जो आपको मिलना है'], d: ['Both sides, so nobody is surprised.', 'दोनों तरफ़, ताकि किसी को अचानक पता न चले।'], add: ['Add one', 'एक जोड़ें'], f: [
      f('name', 'Who', 'कौन', { main: 1 }), f('type', 'Which way', 'किस तरफ़', { opts: o([['I owe them', 'मुझे देना है'], ['They owe me', 'मुझे मिलना है']]), sum: 1 }), f('amount', 'About how much', 'लगभग कितना', { sum: 1 }), f('until', 'Until when', 'कब तक'), WHERE()] },
    { id: 'bills', t: ['Bills and auto-payments', 'बिल और ऑटो-पेमेंट'], d: ['What leaves the account each month.', 'हर महीने खाते से क्या कटता है।'], add: ['Add a bill', 'बिल जोड़ें'], f: [
      f('name', 'What', 'क्या', { main: 1, ph: ['Electricity', 'बिजली'] }), f('amount', 'About how much', 'लगभग कितना', { sum: 1 }), f('day', 'When', 'कब', { ph: ['5th of the month', 'हर महीने 5 तारीख़'] }), f('how', 'Paid from', 'कहाँ से कटता है')] },
    { id: 'health', t: ['Health', 'सेहत'], d: ['For the day someone asks in a hospital.', 'उस दिन के लिए जब अस्पताल में कोई पूछे।'], add: ['Add a person', 'एक व्यक्ति जोड़ें'], f: [
      f('name', 'Person', 'व्यक्ति', { main: 1 }), f('blood', 'Blood group', 'ब्लड ग्रुप', { sum: 1 }), f('cond', 'Conditions and allergies', 'बीमारी और एलर्जी'), f('meds', 'Daily medicines', 'रोज़ की दवाइयाँ'), f('doc', 'Doctor and hospital', 'डॉक्टर और अस्पताल')] },
    { id: 'digital', t: ['Phone, email and online', 'फ़ोन, ईमेल और ऑनलाइन'], d: ['Where the family can get help to open them. Never the password itself.', 'परिवार इन्हें कैसे खोल पाएगा। पासवर्ड कभी नहीं।'], add: ['Add one', 'एक जोड़ें'], f: [
      f('name', 'Phone number, email or app', 'फ़ोन नंबर, ईमेल या ऐप', { main: 1 }), f('use', 'Used for', 'किस काम का', { ph: ['Bank OTPs come here', 'बैंक के ओटीपी यहाँ आते हैं'] }), f('who', 'Who can open it', 'कौन खोल सकता है', { sum: 1 }), f('note', 'What to do with it', 'इसका क्या करना है', { ph: ['Keep the SIM active for a year', 'सिम एक साल चालू रखें'] })] },
    { id: 'wishes', t: ['Will and wishes', 'वसीयत और इच्छाएँ'], d: ['Where the will is, and what you would like.', 'वसीयत कहाँ है, और आप क्या चाहते हैं।'], add: ['Add a note', 'नोट जोड़ें'], f: [
      f('name', 'About', 'किस बारे में', { main: 1, ph: ['My will', 'मेरी वसीयत'] }), f('text', 'What to know', 'क्या जानना है', { long: 1 }), WHERE()] }
  ];
  var CHECK = [
    { s: 'bank', q: ['Does someone at home know every bank you have an account with?', 'क्या घर में किसी को पता है कि आपके खाते किन-किन बैंकों में हैं?'], g: ['your bank accounts and FDs', 'आपके बैंक खाते और एफ़डी'] },
    { s: 'bank', q: ['Does every account and FD have a nominee?', 'क्या हर खाते और एफ़डी में नॉमिनी है?'], g: ['which accounts have no nominee', 'किन खातों में नॉमिनी नहीं है'] },
    { s: 'insurance', q: ['Could they find your insurance papers in ten minutes?', 'क्या वे दस मिनट में बीमा के कागज़ ढूँढ लेंगे?'], g: ['your insurance papers', 'आपके बीमा के कागज़'] },
    { s: 'invest', q: ['Do they know about your PF, mutual funds, shares or gold?', 'क्या उन्हें आपके पीएफ़, म्यूचुअल फ़ंड, शेयर या सोने का पता है?'], g: ['your PF and investments', 'आपका पीएफ़ और निवेश'] },
    { s: 'property', q: ['Do they know where the property and vehicle papers are?', 'क्या उन्हें पता है कि घर और गाड़ी के कागज़ कहाँ हैं?'], g: ['property and vehicle papers', 'घर और गाड़ी के कागज़'] },
    { s: 'loans', q: ['Do they know who you owe, and who owes you?', 'क्या उन्हें पता है कि किसे देना है और किससे लेना है?'], g: ['loans, and money owed to you', 'उधार, और जो आपको मिलना है'] },
    { s: 'digital', q: ['Could someone you trust open your phone if they had to?', 'ज़रूरत पड़ने पर क्या आपका कोई अपना आपका फ़ोन खोल पाएगा?'], g: ['how to reach your phone and email', 'आपके फ़ोन और ईमेल तक कैसे पहुँचें'] },
    { s: 'wishes', q: ['Is there a will, or have you told anyone your wishes?', 'क्या वसीयत है, या आपने अपनी इच्छाएँ किसी को बताई हैं?'], g: ['your will and wishes', 'आपकी वसीयत और इच्छाएँ'] }
  ];
  var FIRST = [
    ['Get the death certificate, and ask for several copies. Almost every office will want one.', 'मृत्यु प्रमाणपत्र बनवाएँ और कई कॉपी लें। लगभग हर दफ़्तर माँगेगा।'],
    ['Call the people on the first page. You do not have to do this alone.', 'पहले पन्ने वाले लोगों को फ़ोन करें। यह अकेले नहीं करना है।'],
    ['Tell the insurance companies soon, and ask each one for its claim form.', 'बीमा कंपनियों को जल्दी बताएँ और हर एक से क्लेम फ़ॉर्म माँगें।'],
    ['Visit each bank with this file, the death certificate and the nominee\'s ID. RBI rules give a bank 15 calendar days to settle a deposit claim after it has all the papers.', 'यह फ़ाइल, मृत्यु प्रमाणपत्र और नॉमिनी की आईडी लेकर हर बैंक जाएँ। सारे कागज़ मिलने के बाद बैंक को जमा का क्लेम 15 दिन में निपटाना होता है (आरबीआई नियम)।'],
    ['A nominee receives the bank\'s payment on behalf of the legal heirs. If the family disagrees, speak to a lawyer before sharing it out.', 'नॉमिनी को बैंक से पैसा कानूनी वारिसों की ओर से मिलता है। परिवार में मतभेद हो तो बाँटने से पहले वकील से बात करें।'],
    ['Ask the employer about PF, pension, gratuity and any insurance through work.', 'नौकरी वाली जगह से पीएफ़, पेंशन, ग्रेच्युटी और कंपनी के बीमे के बारे में पूछें।'],
    ['Look for forgotten deposits on RBI\'s UDGAM website.', 'भूले हुए जमा पैसे आरबीआई की UDGAM वेबसाइट पर ढूँढें।'],
    ['Never share an OTP or PIN with a caller who offers to "speed up" a claim.', 'क्लेम "जल्दी" कराने वाले किसी कॉलर को ओटीपी या पिन कभी न दें।'],
    ['Keep the phone SIM active until every bank and insurer is done.', 'जब तक सारे बैंक और बीमा का काम न हो जाए, सिम चालू रखें।']
  ];
  root.SPH = { SECTIONS: S, CHECK: CHECK, FIRST: FIRST };
})(typeof window === 'undefined' ? globalThis : window);
