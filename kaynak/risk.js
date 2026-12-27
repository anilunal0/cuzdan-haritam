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
    const hu = kalan.filter((x) => x.hs && x.tur === 'ucret'); if (top_(hu) >= 25) ek('kesinti', 2, `hu-${donem}-${top_(hu)}`, `Hesap ücretleri: ${tl(top_(hu), 2)} TL`, 'Bankanız havale, EFT ya da hesap işlemleri için kesinti yapmış. Ücretsiz hesap ya da paket seçeneği olup olmadığını sorabilirsiniz.', hu);
    const fz = kalan.filter((x) => !x.hs && (x.tur === 'ucret' || /BANKA FAIZ/.test(Sinif.duz(x.firma)))); if (fz.length) ek('kesinti', 2, `fz-${donem}-${top_(fz)}`, `Faiz ve vergi: ${tl(top_(fz), 2)} TL`, 'Ekstrenin tamamını son ödeme gününe kadar öderseniz alışveriş faizi işlemez.', fz);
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
  // "Bir daha uyarma" denilen işyeri ve uyarı türü çiftleri
  const susan = () => ayarlar().susan || [], suA = (x) => `${x.tur}|${x.firma}`;
  const acik = (d) => { const b = bilinen(), s = new Set(susan()); return d ? hepsi(d).filter((x) => !b.has(x.id) && !s.has(suA(x))) : []; };
  // Her ay yinelenen fatura ve aboneliklerin önceki ödemeye göre değişimi
  const faturalar = bellekli((d) => {
    const v = ayVeri(d), dl = donemler().filter((x) => x < d).slice(-3), rs = (r, a) => r.filter((x) => x.firma === a && x.tur === 'alis' && !(x.say > 1) && x.tutar > 0 && !x.sb), l = [];
    for (const g of grupla(v.r.filter((x) => x.tur === 'alis' && !(x.say > 1) && x.tutar > 0 && !x.sb && !x.birikim), (x) => x.firma)) {
      const gec = dl.map((q) => ({d: q, r: rs(ayVeri(q).r, g.ad)})).filter((q) => q.r.length); if (!gec.length || g.r.length > 2 || gec.some((q) => q.r.length > 2)) continue;
      const t = gec.map((q) => top_(q.r)), duz_ = Math.max(...t) / Math.min(...t) < 1.6, abone = g.kat === 'fatura' || ABONE.test(g.ad); if (!abone && !(gec.length > 1 && duz_ && !DEGISKEN.includes(g.kat) && !['belirsiz', 'diger'].includes(g.kat))) continue;
      const once = t[t.length - 1], f = Math.round((g.t - once) * 100) / 100; l.push({ad: g.ad, kat: g.kat, t: g.t, once, od: gec[gec.length - 1].d, f, oran: f / once, deg: Math.abs(f) >= 1 && Math.abs(f) / once >= 0.01});
    }
    return l.sort((a, b) => b.f - a.f);
  });
  const faturaOzet = (d) => { const l = faturalar(d), ar = l.filter((x) => x.deg && x.f > 0), az = l.filter((x) => x.deg && x.f < 0), f = top_(l.map((x) => ({tutar: x.f}))); return {l, ar, az, f, t: top_(l.map((x) => ({tutar: x.t})))}; };
  const isaret = bellekli((d) => { const m = new Map(), f = new Map(); for (const x of acik(d)) { x.r.forEach((y) => m.set(y.id, x)); f.set(x.firma, [...(f.get(x.firma) || []), x]); } return {m, f}; });
  const bil = (l) => { const e = ayarlar().bilgim || []; ayarYaz({bilgim: [...new Set([...e, ...l.map((x) => x.id)])].slice(-300)}); return e; };
  // Bankaya ya da işyerine gönderilebilecek kısa metin
  function dilek(x) {
    const t = `${gunAd(x.r[0].tarih)} ${x.r[0].tarih.slice(0, 4)}`, m = `${ham(x.tutar, 2)} TL`, k = /Kart ücreti/.test(x.baslik) ? `kartıma yansıtılan ${m} tutarındaki yıllık ücretin iadesini ve yıllık ücreti olmayan bir karta geçmeyi talep ediyorum.` : x.tur === 'cift' ? `${x.firma} işyerinden aynı tutar ${x.r.length} kez çekilmiştir (her biri ${ham(x.r[0].tutar, 2)} TL). Fazladan alınan tutarın incelenmesini ve iadesini talep ediyorum.` : x.tur === 'kesinti' ? `kartımdan yapılan ${m} tutarındaki kesintinin dayanağının bildirilmesini, onayım yoksa iptalini ve iadesini talep ediyorum.` : `${x.firma} adına görünen ${m} tutarındaki işlemi tanımıyorum. İşlemin incelenmesini ve bana ait değilse iadesini talep ediyorum.`;
    return `Merhaba, ${t} tarihinde ${k}`;
  }
  const itiraz = (x) => x.tur === 'cift' || x.tur === 'yeni' || x.tur === 'kesinti' && !/^Faiz|Nakit|Gecikme/.test(x.baslik);
  async function kopyala(x) { const m = dilek(x); try { await navigator.clipboard.writeText(m); tost('Metin kopyalandı. Bankanızın mesaj bölümüne yapıştırabilirsiniz.'); } catch { pencere([h('h2', {}, 'Bankaya gönderilecek metin')], h('p', {class: 'kutu', st: {'user-select': 'text', '-webkit-user-select': 'text'}}, m), null, () => ac()); } }
  // "İşlemi gör": ekstredeki satır, kartın içinde açılır. İşyerinin bütün geçmişine oradan geçilir.
  const TUR = {iade: 'İade', eski: 'Taksit', ucret: 'Faiz ve ücret', kredi: 'Kredi', sabit: 'Sabit ödeme'};
  function dokum(x, geri) {
    const f = [...new Set(x.r.map((y) => y.firma))];
    return h('div', {class: 'rsi_'}, x.r.map((y) => h('dl', {class: 'bil'}, [['Ekstredeki adı', y.ham || y.firma], ['Tarih', `${gunAd(y.tarih)} ${y.tarih.slice(0, 4)}`], ['Tutar', `${tl(y.tutar, 2)} TL`], y.say > 1 && ['Taksit', `${y.no || 1}/${y.say}`], ['Kategori', ad(y.kat)], TUR[y.tur] && ['Türü', TUR[y.tur]], y.bnk && ['Kart', y.bnk]].filter(Boolean).map(([a, b]) => h('div', {}, h('dt', {}, a), h('dd', {}, b))))),
      f.map((a) => h('button', {type: 'button', class: 'dug sa', onclick: () => firmaAc(a, geri)}, f.length > 1 ? `${a}: tüm işlemler` : 'Bu işyerinin tüm işlemleri', ik(IK.sag))));
  }
  const YAZ = {kesinti: 'Banka kesintisi', cift: 'Çift çekim', artis: 'Fiyat artışı', yuksek: 'Alışılmadık tutar', yeni: 'İlk kez görülen'};
  // Kart, "Bilgim var" denince yerinde kısalır: geri alma ve o işyeri için uyarıyı kapatma seçenekleri kalır.
  function kart(x, geri, yalin) {
    const k = h('div', {class: 'rsk' + (x.onem === 3 ? ' ony_' : '')});
    let gorulen = null; const gorB = !yalin && h('button', {type: 'button', class: 'rsg', 'aria-expanded': 'false', onclick: () => { if (gorulen) { gorulen.remove(); gorulen = null; } else { gorulen = dokum(x, geri); k.querySelector('.rsd').after(gorulen); } gorB.setAttribute('aria-expanded', String(!!gorulen)); gorB.replaceChildren(gorulen ? 'İşlemi gizle' : 'İşlemi gör', ik('M6 9l6 6 6-6')); }}, 'İşlemi gör', ik('M6 9l6 6 6-6'));
    const acikK = () => k.replaceChildren(...[h('div', {class: 'rsb'}, h('i', {class: 'rsi', 'aria-hidden': 'true'}, ik(IS)), h('span', {}, h('small', {}, YAZ[x.tur]), h('b', {}, x.baslik))), h('p', {}, x.metin),
      h('div', {class: 'rsd' + (yalin ? ' tek_' : '')}, h('button', {type: 'button', class: 'rsv', onclick: tamam}, ik(IK.tamam), 'Bilgim var'), gorB),
      itiraz(x) && h('button', {type: 'button', class: 'rsm', onclick: () => kopyala(x)}, ik('M9 9h10v11H9V9zM5 15V4h10'), 'Bankaya yazılacak metni kopyala')].filter(Boolean));
    function tamam() {
      const e = bil([x]); let sus = false; k.classList.add('bit_');
      const c_ = () => k.replaceChildren(h('div', {class: 'rsb'}, h('i', {class: 'rsi', 'aria-hidden': 'true'}, ik(IK.tamam)), h('span', {}, h('b', {}, x.firma), h('small', {}, sus ? 'Bu tür uyarılar kapatıldı' : 'Bildiğiniz bir harcama olarak işaretlendi'))),
        h('div', {class: 'rsd'}, h('button', {type: 'button', class: 'rsg', onclick: () => { ayarYaz({bilgim: e, ...(sus ? {susan: susan().filter((y) => y !== suA(x))} : {})}); k.classList.remove('bit_'); acikK(); }}, 'Geri al'), h('button', {type: 'button', class: 'rsg', 'aria-pressed': String(sus), onclick: () => { sus = !sus; ayarYaz({susan: sus ? [...new Set([...susan(), suA(x)])] : susan().filter((y) => y !== suA(x))}); c_(); }}, sus ? 'Yeniden uyar' : 'Bir daha uyarma')));
      c_();
    }
    acikK(); return k;
  }
  function faturaBolum(d) {
    const o = faturaOzet(d); if (!o.l.length) return null; const sr = [...o.ar, ...o.az, ...o.l.filter((x) => !x.deg)], isr = (n) => (n > 0 ? '+' : n < 0 ? '−' : '') + tl(Math.abs(n), Math.abs(n) < 100 ? 2 : 0);
    return h('section', {class: 'bol', id: 'ftrB'}, h('h3', {}, 'Faturalar ve abonelikler'), h('p', {class: 'mut'}, o.ar.length || o.az.length ? `${[o.ar.length && `${o.ar.length} ödeme arttı`, o.az.length && `${o.az.length} ödeme azaldı`].filter(Boolean).join(', ')}. Aylık fark ${isr(o.f)} TL.` : 'Önceki ödemelere göre değişiklik yok.'),
      h('div', {class: 'ftl'}, sr.map((x) => h('button', {type: 'button', class: 'ftr', onclick: () => firmaAc(x.ad, () => ac(d))}, fis(x.kat), h('span', {}, h('b', {}, x.ad), h('span', {class: 'mut kk'}, x.deg ? `${ayAd(x.od).split(' ')[0]} ${tl(x.once, 2)} → ${tl(x.t, 2)} TL` : `${tl(x.t, 2)} TL`)), h('b', {class: 'ftd ' + (!x.deg ? 'ayn' : x.f > 0 ? 'art_' : 'aza_')}, x.deg ? `${x.f > 0 ? '+' : '−'}${yuz(Math.abs(x.oran))}` : 'aynı')))));
  }
  function ac(d = G.ay) {
    const l = acik(d), sl = susan(), don = () => ac(d), ft = faturaBolum(d);
    pencere([h('h2', {}, 'Kontrol edilecekler'), h('span', {}, `${ayAd(d)}${l.length ? `, toplam ${tl(top_(l), 2)} TL` : ''}`)], [
      l.length ? h('p', {class: 'mut'}, 'Bilginiz dışında olabilecek kesintiler, artışlar ve çekimler.') : h('div', {class: 'bos_'}, ik(IK.tamam), h('b', {}, 'Kontrol edilecek bir harcama kalmadı'), h('p', {class: 'mut'}, 'Yeni harcamalarınız eklendikçe yeniden denetlenir.')),
      l.length > 0 && h('div', {class: 'rsl'}, l.map((x) => kart(x, don))), l.length > 1 && h('button', {class: 'dug sa', onclick: () => { const e = bil(l); ac(d); tost(`${l.length} harcama işaretlendi.`, () => { ayarYaz({bilgim: e}); ac(d); }); }}, ik(IK.tamam), 'Hepsinden bilgim var'), ft,
      sl.length > 0 && h('details', {class: 'dty'}, h('summary', {}, `Uyarısı kapatılan ${sl.length} işyeri`), h('div', {class: 'ftl'}, sl.map((a) => { const [t, f] = a.split('|'); return h('div', {class: 'lims'}, fis('diger'), h('span', {}, f, h('span', {class: 'mut kk', st: {display: 'block'}}, YAZ[t])), h('button', {type: 'button', class: 'dug sa kck', onclick: () => { ayarYaz({susan: susan().filter((y) => y !== a)}); ac(d); }}, 'Yeniden uyar')); })))]);
  }
  return {hepsi, acik, isaret, ac, kart, bil, IS, faturaOzet};
};
