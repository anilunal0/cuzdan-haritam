// Dönem çözümlemeleri: son üç ay ortalamasıyla karşılaştırma, düzenli ödemeler ve ay özeti.
window.Analiz = (c) => {
  'use strict';
  const {h, ik, IK, $, G, AZ, tl, kisa, yuz, ad, renk, sim, fis, gunAd, gunK, ayAd, AYLAR, GUNLER, ekleGun, ekleAy, bugun, top_, grupla, kez, donemler, ayVeri, bellekli, satir, pencere, kapat, firmaAc, katAc, ekleAc, kilit, B, Tema} = c;
  const kisaAy = (d) => AYLAR[+d.slice(5) - 1];
  const artiEksi = (n) => (n > 0 ? '+' : n < 0 ? '−' : '') + tl(Math.abs(n));

  // ---------- Son üç ay ortalaması ----------
  // Dönem sürüyorsa önceki aylar da aynı güne kadar sayılır; yarım ay, tam aylarla karşılaştırılmaz.
  const kiyas = bellekli((anahtar) => {
    const [donem, al] = anahtar.split('|'), v = ayVeri(donem), var_ = donemler(), ds = [-3, -2, -1].map((n) => ekleAy(donem, n)).filter((d) => var_.includes(d)), suruyor = !v.e && v.gunSon > bugun() && bugun() >= v.bas;
    const gun = suruyor ? Math.round((Date.parse(bugun()) - Date.parse(v.bas)) / 864e5) : null, sec = (x) => { const son = suruyor ? ekleGun(x.bas, gun) : null; return son ? x.r.filter((y) => y.tarih <= son) : x.r; };
    const f = al === 'firma' ? (x) => x.firma : (x) => x.kat, simdi = sec(v), es = ds.map((d) => { const x = ayVeri(d), r = sec(x); return {d, r, t: top_(r), m: new Map(grupla(r, f).map((g) => [g.ad, g.t]))}; });
    const y = new Map(grupla(simdi, f).map((g) => [g.ad, g])), adlar = new Set([...y.keys(), ...es.flatMap((e) => [...e.m.keys()])]), n = es.length || 1, banka = (d) => ayVeri(d).bnkS;
    const katOf = (a) => { if (al !== 'firma') return a; for (const r of [simdi, ...es.map((e) => e.r)]) { const x = r.find((q) => q.firma === a); if (x) return x.kat; } return 'diger'; };
    const l = [...adlar].map((a) => { const s = y.get(a), t = s ? s.t : 0, o = es.reduce((q, e) => q + (e.m.get(a) || 0), 0) / n; return {ad: a, kat: katOf(a), t, o, f: t - o, n, k: s ? s.k : 0, aylar: es.map((e) => e.m.get(a) || 0)}; }).sort((a, b) => Math.abs(b.f) - Math.abs(a.f));
    return {donem, n: es.length, es, toplam: top_(simdi), ort: es.reduce((a, e) => a + e.t, 0) / n, l, suruyor, farkliBanka: ds.some((d) => banka(d) !== banka(donem))};
  });
  const onemli = (x) => Math.abs(x.f) >= 50 && Math.abs(x.f) >= 0.05 * Math.max(x.o, x.t);
  const donemYazi = (k) => k.n === 1 ? kisaAy(k.es[0].d) + ' ayında' : `Son ${k.n} ayda ortalama`;
  // "Yeme içmeye ortalama 5.000 TL harcarken bu dönem 6.000 TL harcadınız."
  const ortS = (n) => n === 1 ? 'Önceki ay' : 'Ortalama';
  const cumle = (x) => x.o < 0.5 ? `${x.n === 1 ? 'Önceki ay' : 'Önceki aylarda'} harcama yoktu, bu dönem ${tl(x.t)} TL.` : x.t < 0.5 ? `${ortS(x.n)} ${tl(x.o)} TL harcarken bu dönem hiç harcamadınız.` : `${ortS(x.n)} ${tl(x.o)} TL harcarken bu dönem ${tl(x.t)} TL harcadınız.`;
  const farkli = (n) => h('span', {class: 'frk ' + (n > 0 ? 'cok' : 'az')}, h('b', {}, tl(Math.abs(n))), h('small', {}, n > 0 ? 'TL fazla' : 'TL az'));
  function sutunlar(k) {
    const l = [...k.es.map((e) => [kisaAy(e.d), e.t]), [kisaAy(k.donem), k.toplam]], enb = Math.max(...l.map((x) => x[1]), k.ort, 1) * 1.04, B_ = 116;
    return h('div', {class: 'kst', role: 'img', 'aria-label': `${l.map(([a, t]) => `${a} ${tl(t)} TL`).join(', ')}. Ortalama ${tl(k.ort)} TL.`}, h('div', {class: 'kso', st: {'--y': k.ort / enb * B_ + 'px'}}),
      l.map(([a, t], i) => h('div', {class: i === l.length - 1 ? 'bu' : ''}, h('b', {}, kisa(t)), h('i', {st: {'--h': Math.max(4, t / enb * B_) + 'px', '--n': i}}), h('span', {}, a))));
  }
  const notlar = (k) => [k.suruyor && 'Dönem sürüyor; önceki aylar da aynı güne kadar sayıldı.', k.farkliBanka && 'Karşılaştırılan ayların bazılarında farklı bankaların harcamaları kayıtlı. Eksik kayıtlar farkı etkileyebilir.'].filter(Boolean);
  function bolum(v) {
    const k = kiyas(v.donem + '|kat'); if (!k.n) return h('section', {class: 'kutu'}, h('b', {}, 'Ortalamanıza göre'), h('p', {class: 'mut kk'}, `Karşılaştırma için ${ayAd(ekleAy(v.donem, -1))} ve öncesini de ekleyin. Eski hareketlerin ekran görüntüsü yeterlidir.`), h('button', {class: 'dug sa', onclick: () => ekleAc()}, ik(IK.arti), 'Önceki ayları ekle'));
    // Ana ekranda yalnızca sonuç ve en önemli iki değişim görünür; grafik ve ay ay döküm ayrıntıdadır.
    const f = k.toplam - k.ort, onm = k.l.filter(onemli), cok = onm.filter((x) => x.f > 0 && x.kat !== 'belirsiz').slice(0, 2), l = cok.length ? cok : onm.slice(0, 1), ayni_ = Math.abs(f) < 1;
    return h('section', {class: 'bol', id: 'ortB'}, h('h2', {}, 'Ortalamanıza göre'), h('div', {class: 'kutu kyk'}, h('strong', {class: 'kyb ' + (ayni_ ? '' : f > 0 ? 'cok' : 'az')}, ayni_ ? 'Ortalamanızla aynı' : `${tl(Math.abs(f))} TL ${f > 0 ? 'fazla' : 'az'}`, k.ort > 0 && !ayni_ && h('small', {}, yuz(Math.abs(f) / k.ort))),
      h('p', {class: 'mut kk'}, `${donemYazi(k)} ${tl(k.ort)} TL, bu dönem ${tl(k.toplam)} TL.`),
      l.length > 0 && h('div', {class: 'kyo'}, l.map((x) => h('button', {type: 'button', onclick: () => katAc(x.kat)}, fis(x.kat), h('span', {}, h('b', {}, `${ad(x.kat)}: ${tl(Math.abs(x.f))} TL ${x.f > 0 ? 'fazla' : 'az'}`), h('span', {class: 'mut kk'}, cumle(x)))))),
      h('button', {class: 'dug sa', onclick: () => tumu(v.donem)}, 'Ayrıntıları gör')));
  }
  // Ayrıntı satırı: kapalıyken yalnızca fark, açılınca her ayın tutarı ayrı bölmede
  function kiyasAc(x, k, firma) {
    const l = [...k.es.map((e, i) => [kisaAy(e.d), x.aylar[i]]), [kisaAy(k.donem), x.t]], enb = Math.max(1, ...l.map((y) => y[1]));
    return h('details', {class: 'kya'}, h('summary', {}, fis(x.kat), h('b', {}, firma ? x.ad : ad(x.kat)), farkli(x.f), ik('M6 9l6 6 6-6')), h('div', {class: 'kyi'}, h('p', {}, cumle(x)), h('div', {class: 'ayb', st: {'--k': renk(x.kat)}}, l.map(([a, t], i) => h('div', {class: i === l.length - 1 ? 'bu' : ''}, h('span', {}, a), h('i', {'aria-hidden': 'true'}, h('u', {st: {width: Math.max(0, t) / enb * 100 + '%'}})), h('b', {}, `${tl(t)} TL`)))),
      h('button', {type: 'button', class: 'dug sa', onclick: () => { if (firma) firmaAc(x.ad); else { kapat(); katAc(x.kat); } }}, 'İşlemleri gör')));
  }
  function tumu(donem, al = 'kat') {
    const k = kiyas(donem + '|' + al), l = k.l.filter(onemli), cok = l.filter((x) => x.f > 0).slice(0, 25), az = l.filter((x) => x.f < 0).slice(0, 25), f = k.toplam - k.ort, blk = (b, y) => y.length > 0 && h('section', {class: 'bol'}, h('h3', {}, `${b}: ${tl(Math.abs(top_(y.map((x) => ({tutar: x.f})))))} TL`), h('div', {}, y.map((x) => kiyasAc(x, k, al === 'firma'))));
    pencere([h('h2', {}, 'Ortalamanıza göre'), h('span', {}, `${ayAd(donem)}, ${k.es.map((e) => kisaAy(e.d)).join(', ')} ortalamasıyla`)], [
      sutunlar(k), h('span', {class: 'ksl mut'}, h('i'), `${k.n > 1 ? `Son ${k.n} ayın ortalaması` : `${kisaAy(k.es[0].d)} toplamı`}, ${tl(k.ort)} TL`),
      h('p', {}, h('b', {}, Math.abs(f) < 1 ? 'Toplam harcamanız ortalamanızla aynı.' : `Toplamda ${tl(Math.abs(f))} TL ${f > 0 ? 'fazla' : 'az'} harcadınız.`), ` Ortalama ${tl(k.ort)} TL, bu dönem ${tl(k.toplam)} TL.`),
      h('div', {class: 'hap duz'}, [['kat', 'Kategoriler'], ['firma', 'İşyerleri']].map(([x, a]) => h('button', {type: 'button', 'aria-pressed': String(x === al), onclick: () => tumu(donem, x)}, a))),
      blk('Daha fazla harcadıklarınız', cok), blk('Daha az harcadıklarınız', az), !l.length && h('p', {class: 'mut'}, 'Ortalamanızdan belirgin bir sapma yok.'), notlar(k).map((m) => h('p', {class: 'mut kk'}, m)), h('p', {class: 'mut kk'}, 'Ay ay tutarlar için satıra dokunun. 50 TL’nin ya da %5’in altındaki farklar listelenmez.')]);
  }

  // ---------- Düzenli ödemeler ----------
  // Son dört dönemin en az üçünde, ayda bir ya da iki kez, birbirine yakın tutarla yinelenen işlemler
  const DEGISKEN = ['market', 'yeme', 'yakit', 'ulasim', 'alisveris', 'kuyum'];
  const duzenli = bellekli(() => {
    const dl = donemler().slice(-4); if (dl.length < 3) return []; const m = new Map();
    dl.forEach((d, i) => { for (const g of grupla(ayVeri(d).r.filter((x) => x.tur === 'alis' && !(x.say > 1) && x.tutar > 0 && !x.birikim), (x) => x.firma)) { if (!m.has(g.ad)) m.set(g.ad, []); m.get(g.ad).push({i, d, g}); } });
    return [...m].map(([a, l]) => {
      if (l.length < 3 || l[l.length - 1].i < dl.length - 1 && !(l[l.length - 1].i === dl.length - 2 && dl.length > 3) || l.some((x) => x.g.r.length > 2)) return null;
      const t = l.map((x) => x.g.t), s = [...t].sort((x, y) => x - y), orta = s[Math.floor(s.length / 2)], sapma = Math.max(...t.map((x) => Math.abs(x - orta) / orta)), son = l[l.length - 1], once = l[l.length - 2], kat = son.g.kat;
      if (sapma > (DEGISKEN.includes(kat) ? 0.02 : 0.6) || kat === 'diger' && sapma > 0.3) return null;
      const tarih = son.g.r.map((x) => x.tarih).sort().pop(), y = ekleAy(tarih.slice(0, 7), 1), sg = new Date(Date.UTC(+y.slice(0, 4), +y.slice(5), 0)).getUTCDate(); let sonraki = `${y}-${String(Math.min(+tarih.slice(8), sg)).padStart(2, '0')}`;
      return {ad: a, kat, t: son.g.t, once: once.g.t, f: son.g.t - once.g.t, donem: son.d, tarih, sonraki: sonraki < bugun() ? null : sonraki, gun: +tarih.slice(8)};
    }).filter(Boolean).sort((a, b) => b.t - a.t);
  });
  function duzenliBolum() {
    const l = duzenli(); if (!l.length) return null; const t = top_(l.map((x) => ({tutar: x.t})));
    return h('section', {class: 'bol', id: 'dznB'}, h('p', {class: 'mut'}, `Her ay yinelenen ${l.length} ödeme, ayda ${tl(t)} TL, yılda yaklaşık ${tl(t * 12)} TL.`), h('div', {}, l.slice(0, 12).map((x) => satir({kat: x.kat, ad: x.ad, alt: x.sonraki ? `Sıradaki ${gunAd(x.sonraki)} dolayında` : `Ayın ${x.gun}. günü dolayında`, t: x.t, yan: Math.abs(x.f) >= 1 && Math.abs(x.f) / x.once >= 0.02 ? `${artiEksi(x.f)} TL` : 'aynı', git: () => firmaAc(x.ad)}))));
  }

  const katCumle = (v, kat) => { const k = kiyas(v.donem + '|kat'); if (!k.n) return null; const x = k.l.find((y) => y.ad === kat); if (!x) return null; const f = x.f; return h('p', {}, h('b', {}, Math.abs(f) < 1 ? 'Ortalamanızla aynı.' : `Ortalamanızdan ${tl(Math.abs(f))} TL ${f > 0 ? 'fazla' : 'az'}.`), ` ${k.n > 1 ? `Son ${k.n} ayda ` : ''}${k.n > 1 ? cumle(x).replace(/^Ortalama/, 'ortalama').replace(/^Önceki aylarda/, 'bu kategoride') : cumle(x)}`); };
  return {kiyas, onemli, cumle, bolum, tumu, duzenli, duzenliBolum, sutunlar, katCumle, donemYazi};
};
