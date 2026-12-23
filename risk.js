// Gözden kaçabilecek harcamalar: banka kesintileri, abonelik ve fatura artışları, çift çekim, alışılmadık ya da tanınmayan işlemler.
// Kurallar kesin hüküm vermez; işaretlenen harcama "Bilgim var" denince kapanır.
window.Risk = (c) => {
  'use strict';
  const {h, ik, IK, G, D, tl, yuz, ham, ad, fis, renk, gunAd, ayAd, top_, grupla, bugun, donemler, ayVeri, bellekli, ayarlar, ayarYaz, pencere, kapat, tost, firmaAc, listeAc, Sinif, Goruntu} = c;
  const IS = 'M12 7v6M12 17h.01', orta = (l) => { const s = [...l].sort((a, b) => a - b), n = s.length; return n % 2 ? s[n >> 1] : (s[n / 2 - 1] + s[n / 2]) / 2; };
  const bilinen = () => new Set(ayarlar().bilgim || []);
  const KESINTI = [
    [/YILLIK UCRET|KART UCRET|KART AIDAT|UYELIK (UCRET|AIDAT)|YILLIK UYELIK|EK KART UCRET/, 'Kart ücreti kesildi', 'Bankalar yıllık ücretsiz bir kart türü sunmak zorundadır. Bankanızdan ücretin iadesini ya da ücretsiz karta geçişi isteyebilirsiniz.'],
    [/(KART|ODEME|KREDI|HESAP|ISSIZLIK|FERDI|GELIR).*(SIGORTA|GUVENCE|KORUMA)|(SIGORTA|GUVENCE|KORUMA) (PAKET|PLAN)/, 'Sigorta ya da güvence kesintisi', 'Bu paketi siz istemediyseniz bankanızdan iptalini ve iadesini isteyin.'],
    [/SMS.*(UCRET|PAKET)|BILGILENDIRME (UCRET|HIZMET|PAKET)|BILDIRIM (UCRET|PAKET)|HESAP ISLETIM|EKSTRE UCRET|GUVENLIK PAKET/, 'Banka hizmet ücreti', 'Banka uygulamasındaki bildirimler çoğunlukla ücretsizdir; ücretli hizmeti kapatmayı sorabilirsiniz.'],
    [/LIMIT ASIM|GECIKME/, 'Gecikme ya da limit aşımı', 'Son ödeme tarihinden önce en az asgari tutarın ödendiğini denetleyin.'],
    [/NAKIT AVANS/, 'Nakit avans kullanımı', 'Nakit avansa işlem gününden başlayarak faiz işler. Siz çekmediyseniz bankanızı hemen arayın.'],
  ];
  const ABONE = /^(Apple|Google|Netflix|YouTube|Spotify|Disney\+|Exxen|HBO Max|Gain|Microsoft|OpenAI|Anthropic|Adobe|Digiturk|Tivibu|MACFit|Amazon|Duolingo|PlayStation|Xbox)$/, DEGISKEN = ['market', 'yeme', 'yakit', 'ulasim', 'alisveris', 'kuyum', 'seyahat', 'eglence', 'saglik'];
  const yurtDisi = (x) => /\s(IE|GB|UK|NL|US|USA|DE|LU|SE|FR|IT|ES|CY|CN|HK|SG|CZ|EE|LT|IRL|GBR|NLD|LUX|SWE)$/.test(String(x.ham || '').trim());

  const hepsi = bellekli((donem) => {
    const v = ayVeri(donem), l = [], dl = donemler(), oncekiler = dl.filter((d) => d < donem).slice(-6), gecmis = oncekiler.map((d) => ({d, r: ayVeri(d).r})), dolu = gecmis.filter((x) => x.r.some((y) => y.tur === 'alis' && !y.sb)), al = v.r.filter((x) => x.tutar > 0 && ['alis', 'ucret', 'eski'].includes(x.tur)), kul = new Set();
    const ek = (tur, onem, id, baslik, metin, r) => { r.forEach((x) => kul.add(x.id)); l.push({tur, onem, id, baslik, metin, r, firma: r[0].firma, kat: r[0].kat, tutar: top_(r)}); };
    // Banka kesintileri
    // Ücretin kendisi ve vergisi (BSMV) aynı gün ayrı satırlarda gelir; tek uyarıda toplanır.
    const kalan = [], ks = new Map(); for (const x of al) { const a = Sinif.duz(`${x.ham || ''} ${x.firma}`), k = x.tur !== 'eski' && KESINTI.find(([re]) => re.test(a)); if (!k) { kalan.push(x); continue; } const an = k[1] + '|' + x.tarih + '|' + (x.bnk || ''); if (!ks.has(an)) ks.set(an, {k, r: []}); ks.get(an).r.push(x); }
    for (const {k, r} of ks.values()) { const t = top_(r); ek('kesinti', 3, `ks-${donem}-${Sinif.duz(k[1])}-${r[0].tarih}-${t}`, `${k[1]}: ${tl(t, 2)} TL`, `${gunAd(r[0].tarih)}${r.length > 1 ? `, ${r.length} satır` : ''}. ${k[2]}`, r); }
    const fz = kalan.filter((x) => x.tur === 'ucret' || /BANKA FAIZ/.test(Sinif.duz(x.firma))); if (fz.length) ek('kesinti', 2, `fz-${donem}-${top_(fz)}`, `Faiz ve vergi: ${tl(top_(fz), 2)} TL`, 'Ekstrenin tamamını son ödeme gününe kadar öderseniz alışveriş faizi işlemez.', fz);
    const is = kalan.filter((x) => x.tur === 'alis' && !fz.includes(x) && !(x.say > 1) && !x.birikim && !x.sb);
    // Aynı gün, aynı yer, aynı tutar
    grupla(is.filter((x) => x.tutar >= 50 && x.kat !== 'ulasim'), (x) => `${x.tarih}|${x.firma}|${x.tutar}|${x.bnk || ''}`).filter((g) => g.r.length > 1).forEach((g) => ek('cift', 3, `cf-${g.ad}`, `${g.r[0].firma}: aynı tutar ${g.r.length} kez`, `${gunAd(g.r[0].tarih)} günü ${tl(g.r[0].tutar, 2)} TL ${g.r.length} kez çekilmiş. Tek alışveriş yaptıysanız önce işyerine, sonra bankanıza danışın.`, g.r));
    // Düzenli ödemelerde artış, alışılmadık tutar ve ilk kez görülen işyerleri
    for (const g of grupla(is, (x) => x.firma)) {
      const es = dolu.map((q) => q.r.filter((x) => x.firma === g.ad && x.tur === 'alis' && !(x.say > 1) && x.tutar > 0)).filter((q) => q.length), tek = es.length > 0 && es.every((q) => q.length === 1) && g.r.length === 1, x = [...g.r].sort((a, b) => b.tutar - a.tutar)[0], abone = ABONE.test(g.ad) || g.kat === 'fatura';
      if (g.r.some((y) => kul.has(y.id))) continue;
      if (tek) {
        const t = es.map((q) => q[0].tutar), son = t[t.length - 1], ort = t.slice(-3).reduce((a, y) => a + y, 0) / Math.min(3, t.length), sabit = t.length > 1 ? Math.max(...t) / Math.min(...t) < 1.03 : ABONE.test(g.ad), f = x.tutar - son;
        if ((sabit || abone && t.length === 1) && (abone || t.length > 2 && !DEGISKEN.includes(g.kat)) && f >= 5 && f / son >= (sabit ? 0.03 : 0.1)) { ek('artis', f / son >= 0.25 || f >= 200 ? 3 : 2, `zm-${donem}-${g.ad}-${x.tutar}`, `${g.ad}: ${yuz(f / son)} artış`, `Önceki ödeme ${tl(son, 2)} TL, son ödeme ${tl(x.tutar, 2)} TL. Yılda ${tl(f * 12)} TL fark eder.`, [x]); continue; }
        if (!sabit && abone && t.length > 1 && x.tutar - ort >= 50 && x.tutar / ort >= 1.25) { ek('artis', x.tutar / ort >= 1.6 && x.tutar - ort >= 200 ? 3 : 2, `ft-${donem}-${g.ad}-${x.tutar}`, `${g.ad} faturası ${yuz(x.tutar / ort - 1)} yüksek`, `Son ${Math.min(3, t.length)} ödemenin ortalaması ${tl(ort, 2)} TL, bu dönem ${tl(x.tutar, 2)} TL. Tarife ya da kullanım değişikliğini denetleyin.`, [x]); continue; }
      }
      const eskiT = es.flat().map((y) => y.tutar); if (eskiT.length >= 4) { const m = orta(eskiT), en = Math.max(...eskiT); if (x.tutar >= m * 3 && x.tutar >= en * 1.5 && x.tutar - m >= 500) { ek('yuksek', 2, `yk-${donem}-${g.ad}-${x.tutar}`, `${g.ad}: alışılmadık tutar`, `Burada genellikle ${tl(m)} TL dolayında harcıyorsunuz, ${gunAd(x.tarih)} günü ${tl(x.tutar, 2)} TL çekilmiş.`, [x]); } continue; }
      if (es.length || dolu.length < 1) continue;
      const tum = dolu.flatMap((q) => q.r.filter((y) => y.tur === 'alis' && !y.sb && y.tutar > 0).map((y) => y.tutar)); if (tum.length < 15) continue; const esik = Math.max(1500, [...tum].sort((a, b) => a - b)[Math.floor(tum.length * 0.93)]);
      if (ABONE.test(g.ad) && !['Amazon'].includes(g.ad)) ek('yeni', 2, `ya-${g.ad}`, `${g.ad}: yeni abonelik olabilir`, `İlk kez görülüyor, ${tl(x.tutar, 2)} TL. Deneme süresi bitmiş bir üyelik olabilir; kullanmıyorsanız iptal edin.`, [x]);
      else if (g.kat === 'belirsiz' && x.tutar <= 15 && g.r.length === 1) ek('yeni', 2, `kd-${donem}-${g.ad}`, `${g.ad}: küçük ve tanınmayan çekim`, `${gunAd(x.tarih)}, ${tl(x.tutar, 2)} TL. Çalınan kartlar bazen küçük bir tutarla denenir. Tanımıyorsanız bankanızı arayın.`, [x]);
      else if ((g.kat === 'belirsiz' || yurtDisi(x)) && x.tutar >= esik * (yurtDisi(x) ? 0.5 : 1)) ek('yeni', 3, `ti-${donem}-${g.ad}`, `${g.ad}: ilk kez, yüksek tutar`, `${gunAd(x.tarih)}, ${tl(x.tutar, 2)} TL${yurtDisi(x) ? ', yurt dışı işlem' : ''}. Bu işyerini tanımıyorsanız bankanıza itiraz edin.`, [x]);
    }
    return l.sort((a, b) => b.onem - a.onem || b.tutar - a.tutar);
  });
  const acik = (d) => { const b = bilinen(); return d ? hepsi(d).filter((x) => !b.has(x.id)) : []; };
  const isaret = bellekli((d) => { const m = new Map(), f = new Map(); for (const x of acik(d)) { x.r.forEach((y) => m.set(y.id, x)); f.set(x.firma, [...(f.get(x.firma) || []), x]); } return {m, f}; });
  const bil = (l) => { const e = ayarlar().bilgim || []; ayarYaz({bilgim: [...new Set([...e, ...l.map((x) => x.id)])].slice(-300)}); return e; };
  const kapa = (l, sonra) => { const e = bil(l); if (sonra) sonra(); tost(l.length > 1 ? `${l.length} işaret kaldırıldı.` : 'İşaret kaldırıldı.', () => { ayarYaz({bilgim: e}); if (sonra) sonra(); }); };
  const kart = (x, sonra, yalin) => h('div', {class: 'rsk' + (x.onem === 3 ? ' ony_' : '')}, h('i', {class: 'rsi', 'aria-hidden': 'true'}, ik(IS)), h('div', {}, h('b', {}, x.baslik), h('p', {}, x.metin), h('div', {class: 'rsd'}, h('button', {type: 'button', onclick: () => kapa([x], sonra)}, 'Bilgim var'), !yalin && h('button', {type: 'button', onclick: () => x.r.length > 1 ? listeAc(x.firma, x.r) : firmaAc(x.firma)}, 'İşlemi gör'))));
  function ac(d = G.ay) {
    const l = acik(d), don = () => ac(d);
    pencere([h('h2', {}, 'Kontrol edilecekler'), h('span', {}, `${ayAd(d)}${l.length ? `, toplam ${tl(top_(l), 2)} TL` : ''}`)], l.length ? [h('p', {class: 'mut'}, 'Bilginiz dışında olabilecek kesintiler, artışlar ve çekimler. Bildiğiniz bir harcamaysa “Bilgim var”a dokunun.'), h('div', {class: 'rsl'}, l.map((x) => kart(x, don))), l.length > 1 && h('button', {class: 'dug sa', onclick: () => kapa(l, don)}, 'Hepsinden bilgim var')]
      : h('div', {class: 'bos_'}, ik(IK.tamam), h('b', {}, 'Kontrol edilecek bir harcama kalmadı'), h('p', {class: 'mut'}, 'Yeni harcamalarınız eklendikçe burada yeniden denetlenir.')));
  }
  return {hepsi, acik, isaret, ac, kart, bil, IS};
};
