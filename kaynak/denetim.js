// Ayın genel denetimi: borçlar, bütçe, kategoriler, faturalar, alışkanlıklar ve birikim taranır; her bulgu o ay için ne kadar önemliyse o kadar puan alır.
// Özet yalnızca en önemli bulguları anlatır. Alışkanlık bulguları kişinin kendi önceki aylarıyla karşılaştırılır; geçen ay anlatılan konu bu ay geri planda kalır.
window.Denetim = (c) => {
  'use strict';
  const {tl, yuz, ad, gunAd, AYLAR, ekleGun, ekleAy, bugun, top_, grupla, kez, ayVeri, donemler, bellekli, ayarlar, krediler, plan, sabitler, borcListe, borcu, bankaAd, kalanGun, AN, RS, B} = c;
  const ayS = (d) => AYLAR[+d.slice(5) - 1], hafta = (t) => new Date(t + 'T00:00:00Z').getUTCDay(), ortala = (l) => l.length ? l.reduce((a, x) => a + x, 0) / l.length : 0, bas_ = (m) => m.charAt(0).toLocaleUpperCase('tr') + m.slice(1), topla = (l) => top_(l.map((x) => ({tutar: x})));
  const ALANSIZ = ['belirsiz', 'kredi'], tamMi = (v) => !!v.e || v.bitis < bugun();

  // ---------- Ölçüler ----------
  const olcu = bellekli((d) => {
    const v = ayVeri(d), al = v.r.filter((x) => x.tur === 'alis' && x.tutar > 0), son = v.bitis < bugun() ? v.bitis : bugun(), gl = []; for (let t = v.bas; t <= son && gl.length < 70; t = ekleGun(t, 1)) gl.push(t);
    const ic = al.filter((x) => x.tarih >= v.bas && x.tarih <= son), gm = new Map(grupla(ic, (x) => x.tarih).map((g) => [g.ad, g])), bosG = gl.filter((t) => !gm.has(t)), T = top_(al) || 1, pay = (f) => top_(al.filter(f)) / T, N = al.length || 1;
    let seri = 0, en = 0; for (const t of gl) { seri = gm.has(t) ? 0 : seri + 1; en = Math.max(en, seri); }
    const yer = grupla(al, (x) => x.firma).sort((a, b) => b.k - a.k || b.t - a.t), onc = donemler().filter((q) => q < d), eskiY = new Set(onc.flatMap((q) => ayVeri(q).r.map((x) => x.firma))), yeni = onc.length ? yer.filter((x) => !eskiY.has(x.ad) && !x.r.every((y) => y.el && !y.kart)) : [], kt = grupla(v.r.filter((x) => x.tutar > 0), (x) => x.kat).filter((x) => x.t > 0);
    const hf = Array.from({length: 7}, (_, i) => { const n = (i + 1) % 7, gs = gl.filter((t) => hafta(t) === n).length || 1; return {n, o: top_(ic.filter((x) => hafta(x.tarih) === n)) / gs}; }), kucuk = al.filter((x) => x.tutar <= 250), ilk = gl[9] || v.bitis;
    return {d, v, al, ic, gl, gm, bosG, en, yer, yeni, kt, hf, kucuk, T, N, hs: pay((x) => [0, 6].includes(hafta(x.tarih))), bos: bosG.length / (gl.length || 1), yeme: pay((x) => x.kat === 'yeme'), market: pay((x) => x.kat === 'market'), yol: pay((x) => ['yakit', 'ulasim', 'seyahat'].includes(x.kat)), giyim: pay((x) => x.kat === 'alisveris'), kuc: kucuk.length / N, yeniO: yeni.length / (yer.length || 1), bagli: yer.length ? yer[0].k / N : 0, ilk10: top_(ic.filter((x) => x.tarih <= ilk)) / T, sepet: T / N};
  });
  // Son üç tam ayın ortalaması. Kayıtlı ay yoksa karşılaştırma yapılmaz.
  const gecmis = bellekli((d) => donemler().filter((x) => x < d && kez(ayVeri(x).r) > 4).slice(-3).map(olcu));

  // ---------- Bağlayıcı ödemeler ----------
  const sbAcik = (x, d) => x.bas <= d && (!x.bit || x.bit >= d);
  const yuk = bellekli((d) => {
    const v = ayVeri(d), n = ekleAy(d, 1), kart = v.r.filter((x) => x.say > 1 && x.no && x.tutar > 0), kr = v.r.filter((x) => x.tur === 'kredi'), sb = sabitler().filter((x) => sbAcik(x, d));
    const son = {kart: kart.filter((x) => x.no < x.say), kr: krediler().filter((k) => plan(k).some((t) => t.slice(0, 7) === n)), sb: sabitler().filter((x) => sbAcik(x, n))};
    const biten = [...kr.filter((x) => x.kno === x.ksay).map((x) => ({ad: x.firma, t: x.tutar, say: x.ksay, tur: 'kredi', tarih: x.tarih})), ...kart.filter((x) => x.no >= x.say).map((x) => ({ad: x.firma, t: x.tutar, say: x.say, tur: 'taksit', tarih: x.tarih})), ...sb.filter((x) => x.bit === d).map((x) => ({ad: x.ad, t: x.tutar, tur: 'sabit'}))].sort((a, b) => b.t - a.t);
    const once = donemler().some((x) => x < d), basl = [...kr.filter((x) => x.kno === 1 && x.ksay > 1).map((x) => ({ad: x.firma, t: x.tutar, say: x.ksay, tur: 'kredi'})), ...kart.filter((x) => x.no === 1).map((x) => ({ad: x.firma, t: x.tutar, say: x.say, tur: 'taksit'})), ...(once ? sb.filter((x) => x.bas === d).map((x) => ({ad: x.ad, t: x.tutar, tur: 'sabit'})) : [])].sort((a, b) => b.t - a.t);
    // Bitmesine en çok üç ay kalanlar
    const yakin = [...kr.map((x) => ({ad: x.firma, t: x.tutar, kalan: x.ksay - x.kno, tur: 'kredi'})), ...kart.map((x) => ({ad: x.firma, t: x.tutar, kalan: x.say - x.no, tur: 'taksit'}))].filter((x) => x.kalan > 0 && x.kalan <= 3).sort((a, b) => b.t - a.t);
    const gelen = krediler().filter((k) => plan(k)[0] && plan(k)[0].slice(0, 7) === n), g = {kart: top_(son.kart), kredi: top_(son.kr), sabit: top_(son.sb)};
    return {n, bu: topla([top_(kart), top_(kr), top_(sb)]), g, sonraki: topla([g.kart, g.kredi, g.sabit]), biten, basl, yakin, gelen, yari: kr.find((x) => x.ksay >= 6 && x.kno * 2 === x.ksay)};
  });

  // Bir kategorideki farkın nedeni: daha sık mı gidildi, sepet mi büyüdü, hangi işyerinden geldi?
  function neden(o, gc, x) {
    const s = (q) => q.al.filter((y) => y.kat === x.kat && !(y.say > 1)), k1 = s(o).length, t1 = top_(s(o)), k0 = ortala(gc.map((q) => s(q).length)), t0 = ortala(gc.map((q) => top_(s(q)))), l = [];
    if (k1 && k0 >= 1) { const p1 = t1 / k1, p0 = t0 / k0, f = t1 - t0, adet = (k1 - k0) * p0, sepet = k1 * (p1 - p0);
      if (f && adet / f >= 0.55 && Math.abs(k1 - k0) >= 1) l.push(`Ayda ortalama ${Math.round(k0)} işlem yaparken bu dönem ${k1} işlem yaptınız.`);
      else if (f && sepet / f >= 0.55 && Math.abs(p1 / p0 - 1) >= 0.08) l.push(`İşlem sayınız yakın, işlem başına tutar ${tl(p0)} TL’den ${tl(p1)} TL’ye ${p1 > p0 ? 'çıktı' : 'indi'}.`); }
    const fr = new Map(); for (const y of s(o)) fr.set(y.firma, (fr.get(y.firma) || 0) + y.tutar); for (const q of gc) for (const y of s(q)) fr.set(y.firma, (fr.get(y.firma) || 0) - y.tutar / gc.length);
    const e = [...fr].sort((a, b) => (b[1] - a[1]) * Math.sign(x.f))[0]; if (e && fr.size > 1 && e[1] / x.f >= 0.4) l.push(`En büyük pay: ${e[0]}, ${tl(Math.abs(e[1]))} TL ${x.f > 0 ? 'fazla' : 'az'}.`);
    return l;
  }

  // ---------- Bulgular ----------
  // Her bulgu: an (konu), p (puan), kal (her ay anlatılabilir), kat (renk), b (başlık), buyuk (öne çıkan söz), m (açıklama satırları), oz (tek satırlık hali), kisa (kapak cümlesi), g (çizim türü)
  const adaylar = bellekli((d) => {
    const o = olcu(d), v = o.v, gc = gecmis(d), k = AN.kiyas(d + '|kat'), y = yuk(d), T = v.toplam || 1, tam = tamMi(v), l = [], ek = (an, p, x) => l.push({an, p, ...x}), sn = ayS(y.n), oran = (t) => Math.min(1, t / T), n3 = gc.length;
    // Borçlar ve taksitler
    if (y.biten.length) {
      const b = y.biten, t = topla(b.map((x) => x.t)), x = b[0], bek = b.some((q) => q.tarih && q.tarih > bugun());
      ek('biten', 100, {kal: 1, kat: 'saglik', im: 'tamam', b: b.length > 1 ? `Biten ${b.length} ödemeniz` : x.tur === 'sabit' ? 'Sona eren ödemeniz' : 'Biten borcunuz', buyuk: () => `Ayda ${tl(t)} TL`, m: () => [b.length > 1 ? null : x.tur === 'sabit' ? `${x.ad} ödemeniz bu ay sona erdi.` : bek ? `${x.ad} için son taksit ${gunAd(x.tarih)} günü ödeniyor.` : `${x.ad} ${x.tur === 'kredi' ? 'tamamlandı' : 'taksitleri bitti'}. ${x.say} ayda toplam ${tl(x.t * x.say)} TL ödediniz.`, `Bu tutar ${sn} ayından itibaren bütçenizde kalır, yılda ${tl(t * 12)} TL eder.`], liste: b.length > 1 ? () => b.slice(0, 4).map((q) => ({a: q.ad, o: q.t, d: `${tl(q.t)} TL`})) : null,
        oz: () => [b.length > 1 ? `${b.length} ödemeniz bitti` : `${x.ad} bitti`, `${sn} ayından itibaren ayda ${tl(t)} TL bütçenizde kalır.`], kisa: b.length > 1 ? `${b.length} ödemeniz bitti` : x.tur === 'taksit' ? `${x.ad} taksitleri bitti` : `${x.ad} bitti`});
    }
    if (y.basl.length) {
      const b = y.basl, t = topla(b.map((x) => x.t)), x = b[0], bit = x.say ? ekleAy(d, x.say - 1) : null;
      ek('baslayan', 58 + Math.min(22, oran(t) * 150), {kal: 1, kat: 'kredi', b: b.length > 1 ? `Yeni başlayan ${b.length} ödeme` : 'Yeni başlayan ödeme', buyuk: () => `Ayda ${tl(t)} TL`, m: () => [b.length > 1 ? 'Bu ay bütçenize yeni düzenli ödemeler eklendi.' : bit ? `${x.ad} ${x.say} ay sürecek, son taksit ${ayS(bit)} ${bit.slice(0, 4)}. Toplamı ${tl(x.t * x.say)} TL.` : `${x.ad} her ay yinelenecek, yılda ${tl(x.t * 12)} TL eder.`], liste: b.length > 1 ? () => b.slice(0, 4).map((q) => ({a: q.ad, o: q.t, d: `${tl(q.t)} TL${q.say ? `, ${q.say} ay` : ''}`})) : null,
        oz: () => [b.length > 1 ? `${b.length} yeni düzenli ödeme` : `${x.ad} başladı`, `Ayda ${tl(t)} TL${bit && b.length === 1 ? `, ${ayS(bit)} ${bit.slice(0, 4)} ayına kadar` : ''}.`], kisa: b.length > 1 ? `${b.length} yeni ödeme başladı` : `${x.ad} ödemesi başladı`});
    }
    // Banka kesintileri
    const uc = v.r.filter((x) => x.tur === 'ucret' && x.tutar > 0), ucO = gc.map((q) => top_(q.v.r.filter((x) => x.tur === 'ucret' && x.tutar > 0)));
    if (uc.length) { const t = top_(uc), g = grupla(uc, (x) => x.firma); ek('ucret', 60 + Math.min(16, oran(t) * 300), {kal: 1, kat: 'saglik', b: 'Bankaya giden para', buyuk: () => `${tl(t)} TL`, m: () => ['Faiz, vergi ve kart ücreti olarak kesildi.', n3 && ortala(ucO) >= 1 ? `Önceki ayların ortalaması ${tl(ortala(ucO))} TL.` : n3 ? 'Önceki aylarda böyle bir kesinti yoktu.' : null], liste: g.length > 1 ? () => g.slice(0, 4).map((x) => ({a: x.ad, o: x.t, d: `${tl(x.t)} TL`})) : null, oz: () => ['Faiz ve kart ücreti', `Bankaya ${tl(t)} TL ödediniz.`], kisa: 'bankaya faiz ve ücret ödediniz'}); }
    else if (tam && v.e && ucO.length && ucO[ucO.length - 1] > 0) ek('ucretsiz', 48, {kat: 'saglik', im: 'tamam', b: 'Faiz ve ücret ödemediniz', buyuk: () => '0 TL', m: () => [`Önceki ay bankaya ${tl(ucO[ucO.length - 1])} TL faiz ve ücret ödemiştiniz, bu ay hiç kesinti yok.`], oz: () => ['Faiz ve ücret ödemediniz', `Önceki ay ${tl(ucO[ucO.length - 1])} TL kesilmişti.`], kisa: 'bankaya faiz ödemediniz'});
    // Kontrol edilmesi gerekenler
    const rs = RS.acik(d).filter((x) => x.tur !== 'kesinti' || !uc.length);
    if (rs.length) ek('risk', 78, {kal: 1, kat: 'yakit', b: 'Kontrol etmeniz gerekenler', buyuk: () => rs.length > 1 ? `${rs.length} harcama` : 'Bir harcama', m: () => ['Tanımadığınız ya da yanlışlıkla çekilmiş olabilir. Ayrıntıları ana ekrandaki uyarıdan açabilirsiniz.'], kutu: () => rs.slice(0, 3).map((x) => x.baslik), oz: () => [rs.length > 1 ? `${rs.length} harcamayı kontrol edin` : 'Bir harcamayı kontrol edin', rs[0].baslik + '.'], kisa: rs.length > 1 ? `kontrol etmeniz gereken ${rs.length} harcama var` : 'kontrol etmeniz gereken bir harcama var'});
    // Limitler
    const lim = (ayarlar().limitler || []).map((x) => ({...x, t: (o.kt.find((q) => q.ad === x.kat) || {t: 0}).t})).filter((x) => x.tutar > 0), as = lim.filter((x) => x.t > x.tutar).sort((a, b) => (b.t - b.tutar) - (a.t - a.tutar));
    if (as.length) ek('limit', 64, {kal: 1, kat: as[0].kat, b: 'Aşılan limitler', buyuk: () => as.length > 1 ? `${as.length} limit aşıldı` : `${tl(as[0].t - as[0].tutar)} TL aşım`, m: () => as.slice(0, 3).map((x) => `${ad(x.kat)}: limit ${tl(x.tutar)} TL, harcama ${tl(x.t)} TL.`), oz: () => [as.length > 1 ? `${as.length} kategoride limit aşıldı` : `${ad(as[0].kat)} limiti aşıldı`, as.slice(0, 2).map((x) => `${ad(x.kat)} ${tl(x.t - x.tutar)} TL fazla`).join(', ') + '.'], kisa: as.length > 1 ? `${as.length} kategoride limiti aştınız` : `${ad(as[0].kat)} limitini aştınız`});
    else if (lim.length && tam) ek('limitici', 44, {kat: 'saglik', im: 'tamam', b: 'Limitleriniz', buyuk: () => lim.length > 1 ? 'Hepsine uydunuz' : 'Limite uydunuz', m: () => lim.slice(0, 3).map((x) => `${ad(x.kat)}: ${tl(x.tutar - x.t)} TL kaldı.`), oz: () => ['Limitlerinize uydunuz', lim.slice(0, 2).map((x) => ad(x.kat)).join(' ve ') + ' sınırın altında kaldı.'], kisa: 'limitlerinize uydunuz'});
    // Faturalar ve abonelikler
    const ft = RS.faturaOzet(d);
    if (ft.ar.length) { const f = topla(ft.ar.map((x) => x.f)); if (f >= 10) ek('fatura', 50 + Math.min(24, oran(f) * 700), {kal: 1, kat: 'fatura', b: 'Artan faturalar ve abonelikler', buyuk: () => `Yılda ${tl(f * 12)} TL`, m: () => [ft.ar.length > 1 ? `${ft.ar.length} ödemeniz arttı, ayda ${tl(f)} TL fark ediyor.` : `${ft.ar[0].ad} ${tl(ft.ar[0].once)} TL’den ${tl(ft.ar[0].t)} TL’ye çıktı. Ayda ${tl(f)} TL fark ediyor.`], liste: ft.ar.length > 1 ? () => ft.ar.slice(0, 4).map((x) => ({a: x.ad, o: x.f, d: `+${tl(x.f)} TL`})) : null, oz: () => [ft.ar.length > 1 ? `${ft.ar.length} faturanız arttı` : `${ft.ar[0].ad} arttı`, `Ayda ${tl(f)} TL, yılda ${tl(f * 12)} TL fark eder.`], kisa: ft.ar.length > 1 ? `${ft.ar.length} faturanız arttı` : `${ft.ar[0].ad} ücreti arttı`}); }
    else if (ft.az.length) { const f = -topla(ft.az.map((x) => x.f)); if (f >= 20) ek('faturaaz', 46 + Math.min(14, oran(f) * 500), {kat: 'fatura', b: 'Düşen faturalar', buyuk: () => `${tl(f)} TL az`, m: () => [`${ft.az.slice(0, 3).map((x) => x.ad).join(', ')} önceki aya göre düştü.`], oz: () => ['Faturalarınız düştü', `Önceki aya göre ${tl(f)} TL az.`], kisa: 'faturalarınız düştü'}); }
    // Kategori değişimleri ve nedenleri
    if (k.n) for (const x of [k.l.filter((q) => AN.onemli(q) && q.f > 0 && !ALANSIZ.includes(q.kat))[0], k.l.filter((q) => AN.onemli(q) && q.f < 0 && !ALANSIZ.includes(q.kat))[0]].filter(Boolean)) {
      const art = x.f > 0, yok = x.o < 0.5, hic = x.t < 0.5, nd = () => { if (hic) return []; if (!yok) return neden(o, gc, x); const e = grupla(v.r.filter((q) => q.kat === x.kat && q.tutar > 0), (q) => q.firma)[0]; return e ? [`En büyük pay: ${e.ad}, ${tl(e.t)} TL.`] : []; };
      ek((art ? 'art:' : 'az:') + x.kat, 34 + Math.min(42, Math.abs(x.f) / Math.max(1, k.ort) * 260), {kat: x.kat, sim: x.kat, b: `${ad(x.kat)} harcamanız ${art ? 'arttı' : 'azaldı'}`, buyuk: () => `${tl(Math.abs(x.f))} TL ${art ? 'fazla' : 'az'}`, m: () => [AN.cumle(x), ...nd()], oz: () => [`${ad(x.kat)}: ${tl(Math.abs(x.f))} TL ${art ? 'fazla' : 'az'}`, AN.cumle(x)], kisa: `${ad(x.kat).toLocaleLowerCase('tr')} harcamanız ${art ? 'arttı' : 'azaldı'}`});
    }
    // Ayın toplamı: rekor ya da süren gidiş
    const tm = donemler().filter((x) => x <= d && tamMi(ayVeri(x)) && kez(ayVeri(x).r) > 4).map((x) => ({d: x, t: ayVeri(x).toplam})), dg = tm.map((x) => x.t);
    if (tam && dg.length > 3) {
      const enAz = v.toplam <= Math.min(...dg), enC = v.toplam >= Math.max(...dg), s3 = dg.slice(-3), dus = s3[0] > s3[1] * 1.02 && s3[1] > s3[2] * 1.02, yk = s3[0] * 1.02 < s3[1] && s3[1] * 1.02 < s3[2], es = tm.slice(-5, -1), cz = {k: {es, donem: d, toplam: v.toplam, ort: ortala(es.map((x) => x.t))}};
      if (enAz || enC) ek(enAz ? 'enaz' : 'encok', 68, {b: `${dg.length} ayın karşılaştırması`, ana: 1, buyuk: () => enAz ? 'En düşük ay' : 'En yüksek ay', m: () => [`Kayıtlı ${dg.length} ay içinde ${enAz ? 'en az' : 'en çok'} bu ay harcadınız: ${tl(v.toplam)} TL.`], ...cz, oz: () => [enAz ? 'En az harcadığınız ay' : 'En çok harcadığınız ay', `Kayıtlı ${dg.length} ay içinde.`], kisa: enAz ? `son ${dg.length} ayın en düşük harcamasını yaptınız` : `son ${dg.length} ayın en yüksek harcamasını yaptınız`});
      else if (dus || yk) ek(dus ? 'dusus' : 'yukselis', 55, {b: 'Süren gidiş', ana: 1, buyuk: () => dus ? 'Üst üste düşüş' : 'Üst üste artış', m: () => [`Toplam harcamanız iki aydır ${dus ? 'düşüyor' : 'artıyor'}: ${s3.map((x) => tl(x)).join(' → ')} TL.`], ...cz, oz: () => [`Harcamanız iki aydır ${dus ? 'düşüyor' : 'artıyor'}`, `${tl(s3[0])} TL’den ${tl(s3[2])} TL’ye.`], kisa: `harcamanız iki aydır ${dus ? 'düşüyor' : 'artıyor'}`});
    }
    // Birikim
    const br = B.portfoy().tum.flatMap((x) => x.is.filter((q) => q.tarih >= v.bas && q.tarih <= v.bitis).map((q) => ({ad: x.ad, yon: q.yon, t: q.tutar}))), ba = br.filter((x) => x.yon === 'al'), bt = topla(ba.map((x) => x.t));
    if (bt > 0) { const g = [...new Map(ba.map((x) => [x.ad, topla(ba.filter((q) => q.ad === x.ad).map((q) => q.t))]))].sort((a, b) => b[1] - a[1]); ek('birikim', 54 + Math.min(18, oran(bt) * 60), {kal: 1, kat: 'kuyum', sim: 'kuyum', b: 'Birikiminize eklediniz', buyuk: () => `${tl(bt)} TL`, m: () => [g.length > 1 ? null : `${g[0][0]} aldınız.`, v.maas >= bt ? `Gelirinizin ${yuz(bt / v.maas)} kadarını birikime ayırdınız.` : null], liste: g.length > 1 ? () => g.slice(0, 4).map(([a, t]) => ({a, o: t, d: `${tl(t)} TL`})) : null, oz: () => ['Birikiminize eklediniz', `${g.slice(0, 2).map((x) => x[0]).join(' ve ')}, ${tl(bt)} TL.`], kisa: 'birikiminize ekleme yaptınız'}); }
    // İadeler
    const ia = v.r.filter((x) => x.tur === 'iade' && x.tutar < 0), it = -top_(ia); if (it >= 100) ek('iade', 44 + Math.min(14, oran(it) * 200), {kal: 1, kat: 'saglik', b: 'Size geri dönen para', buyuk: () => `${tl(it)} TL`, m: () => [`${ia.length > 1 ? `${ia.length} iade aldınız` : 'Bir iade aldınız'}: ${[...new Set(ia.map((x) => x.firma))].slice(0, 3).join(', ')}.`], oz: () => ['Size iade yapıldı', `${tl(it)} TL geri döndü.`], kisa: `${ia.length > 1 ? 'iadeler' : 'iade'} aldınız`});
    // Tek büyük harcama: her ay yinelenen kira benzeri ödemeler sayılmaz
    const by = [...o.al].filter((x) => !(x.say > 1) && !gc.some((q) => q.al.some((z) => z.firma === x.firma && z.tutar >= x.tutar * 0.6))).sort((a, b) => b.tutar - a.tutar)[0];
    if (by && by.tutar / T >= 0.08 && by.tutar >= 500) ek('buyuk', 36 + Math.min(28, by.tutar / T * 100), {kat: by.kat, sim: by.kat, b: 'Ayın en büyük harcaması', buyuk: () => `${tl(by.tutar)} TL`, m: () => [`${by.firma}, ${gunAd(by.tarih)}.`, `Tek başına toplamın ${yuz(by.tutar / T)} kadarı.`], oz: () => [`${by.firma}: ${tl(by.tutar)} TL`, 'Ayın en büyük tek harcaması.'], kisa: `en büyük harcamanız ${by.firma} oldu`});
    // Yoğun gün
    const yg = [...o.gm.values()].sort((a, b) => b.t - a.t)[0];
    if (yg && yg.r.length > 2 && yg.t / o.T >= 0.18) ek('gun', 34 + Math.min(16, yg.t / o.T * 40), {kat: yg.kat, b: 'En yoğun gününüz', buyuk: () => gunAd(yg.ad), m: () => [`Tek günde ${yg.r.length} işlemle ${tl(yg.t)} TL harcadınız, ayın ${yuz(yg.t / o.T)} kadarı.`], liste: () => [...yg.r].sort((a, b) => b.tutar - a.tutar).slice(0, 4).map((x) => ({a: x.firma, o: x.tutar, d: `${tl(x.tutar)} TL`})), oz: () => [`En yoğun gün ${gunAd(yg.ad)}`, `${yg.r.length} işlem, ${tl(yg.t)} TL.`], kisa: `en yoğun gününüz ${gunAd(yg.ad)} oldu`});
    // Alışkanlıklar: kendi önceki aylarına göre belirgin değişim varsa
    const sik = o.yer[0];
    if (sik && sik.k >= 4) { const e = ortala(gc.map((q) => (q.yer.find((z) => z.ad === sik.ad) || {k: 0}).k)), ar = n3 && sik.k - e >= 2 && sik.k >= e * 1.4; ek('sik:' + sik.ad, ar ? 45 : 32, {kat: sik.kat, b: ar && e < 0.5 ? 'Yeni uğrak yeriniz' : ar ? 'Daha sık uğradığınız yer' : 'En sık uğradığınız yer', buyuk: () => sik.ad, m: () => [`${sik.k} kez gittiniz, toplam ${tl(sik.t)} TL harcadınız.`, ar && e >= 0.5 ? `Önceki aylarda ortalama ${Math.round(e)} kez gidiyordunuz.` : null], liste: o.yer.length > 2 ? () => o.yer.filter((q) => q.k > 1).slice(0, 4).map((q) => ({a: q.ad, o: q.k, d: `${q.k} kez`})) : null, oz: () => [`${sik.ad}: ${sik.k} kez`, ar && e >= 0.5 ? `Önceki aylarda ortalama ${Math.round(e)} kez.` : `Toplam ${tl(sik.t)} TL.`], kisa: ar ? `${sik.ad} için daha sık harcadınız` : `en çok ${sik.ad} için harcadınız`}); }
    if (tam && o.gl.length > 13 && n3) {
      const f = (a) => o[a] - ortala(gc.map((q) => q[a])), eski = (a) => ortala(gc.map((q) => q[a])), b0 = Math.round(ortala(gc.map((q) => q.bosG.length))), bf = o.bosG.length - b0;
      if (Math.abs(f('hs')) >= 0.1) ek('hafta', 36 + Math.min(16, Math.abs(f('hs')) * 70), {ana: 1, b: 'Haftanın ritmi değişti', buyuk: () => f('hs') > 0 ? 'Hafta sonu ağırlıklı' : 'Hafta içi ağırlıklı', m: () => [`Harcamalarınızın ${yuz(o.hs)} kadarı hafta sonuna denk geldi. Önceki aylarda bu pay ${yuz(eski('hs'))} idi.`], hf: o.hf, oz: () => [f('hs') > 0 ? 'Hafta sonu harcamanız arttı' : 'Hafta sonu harcamanız azaldı', `Payı ${yuz(eski('hs'))} iken ${yuz(o.hs)} oldu.`], kisa: `hafta sonu harcamanız ${f('hs') > 0 ? 'arttı' : 'azaldı'}`});
      if (Math.abs(bf) >= 3) ek('bos', 36 + Math.min(14, Math.abs(bf) * 1.6), {kat: 'saglik', b: 'Harcamasız günler', buyuk: () => `${o.bosG.length} gün`, m: () => [`Önceki aylarda ortalama ${b0} gün harcamasız geçiyordu, bu ay ${Math.abs(bf)} gün ${bf > 0 ? 'fazla' : 'az'}.`, o.en > 2 ? `En uzun aranız ${o.en} gün sürdü.` : null], izgara: 1, oz: () => [`${o.bosG.length} harcamasız gün`, `Önceki ayların ortalaması ${b0} gün.`], kisa: `${o.bosG.length} günü harcamadan geçirdiniz`});
      if (Math.abs(f('ilk10')) >= 0.14) ek('ilk10', 35 + Math.min(12, Math.abs(f('ilk10')) * 40), {kat: 'ulasim', b: 'Harcamanın zamanı', buyuk: () => f('ilk10') > 0 ? 'Dönem başında yoğun' : 'Dönem sonuna kaydı', m: () => [`Dönemin ilk 10 gününde harcamanın ${yuz(o.ilk10)} kadarını yaptınız. Önceki aylarda bu pay ${yuz(eski('ilk10'))} idi.`], oz: () => [f('ilk10') > 0 ? 'Harcama dönem başında yoğunlaştı' : 'Harcama dönem sonuna kaydı', `İlk 10 günün payı ${yuz(o.ilk10)}.`], kisa: f('ilk10') > 0 ? 'harcamanız dönem başında yoğunlaştı' : 'harcamanız dönem sonuna kaydı'});
      const sp = o.sepet / (eski('sepet') || 1) - 1; if (Math.abs(sp) >= 0.2) ek('sepet', 34 + Math.min(12, Math.abs(sp) * 20), {kat: 'alisveris', b: 'İşlem başına tutar', buyuk: () => `${tl(o.sepet)} TL`, m: () => [`Önceki aylarda her işlemde ortalama ${tl(eski('sepet'))} TL harcıyordunuz. Bu ay işlem başına tutar ${yuz(Math.abs(sp))} ${sp > 0 ? 'arttı' : 'azaldı'}.`, `Toplam ${o.al.length} işlem yaptınız, ortalamanız ${Math.round(ortala(gc.map((q) => q.al.length)))}.`], oz: () => [`İşlem başına ${tl(o.sepet)} TL`, `Önceki aylara göre ${yuz(Math.abs(sp))} ${sp > 0 ? 'fazla' : 'az'}.`], kisa: `işlem başına harcamanız ${sp > 0 ? 'arttı' : 'azaldı'}`});
      const yt = top_(o.yeni.flatMap((q) => q.r)); if (o.yeni.length > 2 && (f('yeniO') >= 0.1 || yt / T >= 0.18)) ek('yeniyer', 33 + Math.min(12, yt / T * 40), {kat: 'seyahat', b: 'İlk kez uğradıklarınız', buyuk: () => `${o.yeni.length} yeni yer`, m: () => [`Buralarda toplam ${tl(yt)} TL harcadınız.`], liste: () => [...o.yeni].sort((a, b) => b.t - a.t).slice(0, 4).map((q) => ({a: q.ad, o: q.t, d: `${tl(q.t)} TL`})), oz: () => [`${o.yeni.length} yeni yer`, `Buralarda ${tl(yt)} TL harcadınız.`], kisa: `${o.yeni.length} yeni yere uğradınız`});
      const kt = top_(o.kucuk); if (o.kucuk.length >= 8 && kt / T >= 0.05) ek('kucuk', 33 + Math.min(10, kt / T * 60), {kat: 'market', b: 'Küçük harcamalar', buyuk: () => `${o.kucuk.length} işlem`, m: () => [`250 TL ve altındaki harcamalarınız birlikte ${tl(kt)} TL etti.`], oz: () => [`${o.kucuk.length} küçük harcama`, `Birlikte ${tl(kt)} TL etti.`], kisa: 'küçük harcamalarınız birikti'});
    }
    return l.sort((a, b) => b.p - a.p);
  });
  // Geçen ay anlatılan alışkanlık bu ay ancak belirgin biçimde öne çıkıyorsa yinelenir.
  const secim = bellekli((d) => {
    const onc = donemler().filter((x) => x < d && kez(ayVeri(x).r) > 4).pop(), e = new Set(onc ? secim(onc).map((x) => x.an) : []), l = adaylar(d).map((x) => ({...x, p: x.p - (!x.kal && e.has(x.an) ? 15 : 0)})).sort((a, b) => b.p - a.p);
    const s = l.filter((x) => x.p >= 33).slice(0, 6); return s.length < 2 ? l.slice(0, 2) : s;
  });

  // ---------- Bilinmesi gerekenler ----------
  const NIK = {birikim: 'kule', limit: 'limit', limitici: 'limit', fatura: 'belge', faturaaz: 'belge', ucret: 'belge', ucretsiz: 'tamam', risk: 'goz', buyuk: 'gelir', iade: 'indir', baslayan: 'belge', gun: 'gun', hafta: 'gun', bos: 'gun', ilk10: 'gun', sik: 'firma', yeniyer: 'firma', art: 'aylar', az: 'aylar', enaz: 'aylar', encok: 'aylar', dusus: 'aylar', yukselis: 'aylar', sepet: 'halka', kucuk: 'halka'};
  // Kendi ekranı olmayan ama bilinmesi iyi olan kısa bilgiler
  function notlar(d) {
    const v = ayVeri(d), y = yuk(d), s = new Set(secim(d).map((x) => x.an)), son = d === donemler().slice(-1)[0], l = [], ek = (im, b, m) => l.push({im, b, m});
    if (son) for (const e of borcListe(d)) if (!e.odendi && e.sonOdeme && borcu(e) > 0 && kalanGun(e.sonOdeme) >= 0) { const g = kalanGun(e.sonOdeme); ek('gun', `Kart ödemesi ${g === 0 ? 'bugün' : g === 1 ? 'yarın' : `${g} gün sonra`}`, `${bankaAd(e)}, ${tl(borcu(e))} TL. Son gün ${gunAd(e.sonOdeme)}.`); }
    y.yakin.slice(0, 2).forEach((x) => { const b = ekleAy(d, x.kalan); ek('hedef', x.kalan === 1 ? `${x.ad}: son bir taksit` : `${x.ad}: ${x.kalan} taksit kaldı`, `${ayS(b)} ayında bitiyor, ardından ayda ${tl(x.t)} TL bütçenizde kalır.`); });
    if (y.yari) ek('hedef', `${y.yari.firma} yarılandı`, `${y.yari.ksay} taksidin ${y.yari.kno} tanesi ödendi, kalan ${tl(y.yari.tutar * (y.yari.ksay - y.yari.kno))} TL.`);
    y.gelen.forEach((k) => ek('belge', `${k.ad} başlıyor`, `İlk taksit ${gunAd(plan(k)[0])}, ayda ${tl(k.tutar)} TL.`));
    adaylar(d).filter((x) => !s.has(x.an) && x.p >= 40).slice(0, 3).forEach((x) => ek(NIK[x.an.split(':')[0]] || 'ozet', ...x.oz()));
    const bl = v.r.filter((x) => x.kat === 'belirsiz' && x.tutar > 0), bs = new Set(bl.map((x) => x.firma)).size; if (bs) ek('kural', bs > 1 ? `${bs} işyerinin kategorisi yok` : 'Bir işyerinin kategorisi yok', `${tl(top_(bl))} TL sınıflandırılmadı. Kategori seçerseniz özet daha doğru olur.`);
    if (l.length < 4 && son) { const z = AN.duzenli(); if (z.length) ek('yenile', `Her ay yinelenen ${z.length} ödeme`, `Ayda ${tl(topla(z.map((x) => x.t)))} TL, yılda ${tl(topla(z.map((x) => x.t)) * 12)} TL.`); }
    return l.slice(0, 5);
  }
  // Gelecek ay şimdiden belli olan ödemeler
  function sonrakiAy(d) {
    if (d !== donemler().slice(-1)[0]) return null; const y = yuk(d), v = ayVeri(d), z = topla(AN.duzenli().map((x) => x.t)), t = topla([y.sonraki, z]); if (t < 1 && y.bu < 1) return null;
    const gs = new Date(Date.UTC(+y.n.slice(0, 4), +y.n.slice(5), 0)).getUTCDate(); return {ay: ayS(y.n), t, f: topla([y.sonraki, -y.bu]), l: [['Krediler', y.g.kredi], ['Kart taksitleri', y.g.kart], ['Sabit ödemeler', y.g.sabit], ['Fatura ve abonelikler, yaklaşık', z]].filter((x) => x[1] > 0), kalan: v.maas > 0 ? v.maas - t : null, gunluk: v.maas > 0 ? (v.maas - t) / gs : null};
  }
  // Zorunlu ödemeler, günlük harcamalar ve geriye kalan
  function tablo(d) {
    const v = ayVeri(d), dz = new Set(AN.duzenli().map((x) => x.ad)), zor = top_(v.r.filter((x) => x.tutar > 0 && (['kredi', 'sabit', 'ucret'].includes(x.tur) || x.say > 1 || x.kat === 'fatura' || dz.has(x.firma) || /\b(kira|aidat)\b/i.test(x.firma))));
    return {zor, gunluk: Math.max(0, topla([v.toplam, -zor])), kalan: v.maas > 0 ? topla([v.maas, -v.toplam]) : null};
  }

  // ---------- Ayın karakteri ----------
  const tipler = bellekli((d) => {
    const o = olcu(d), gc = gecmis(d), v = o.v, k = AN.kiyas(d + '|kat'), y = yuk(d), n = gc.length, e = (a) => ortala(gc.map((q) => q[a])), f = (a) => n ? o[a] - e(a) : 0, l = [], ek = (p, ...x) => l.push([p, ...x]), pay = (a, m) => () => `${m} ${yuz(o[a])}${n ? `, önceki aylarda ${yuz(e(a))} idi` : ''}.`, r = k.n && k.ort ? (k.toplam - k.ort) / k.ort : 0;
    if (y.biten.some((x) => x.tur !== 'sabit')) ek(92, 'Borç kapatan', () => 'Bu ay bir borcunuzu geride bıraktınız.', 'kredi');
    const bt = B.portfoy().tum.flatMap((x) => x.is).filter((q) => q.yon === 'al' && q.tarih >= v.bas && q.tarih <= v.bitis).reduce((a, q) => a + q.tutar, 0); if (bt > 0 && bt >= 0.1 * (v.maas || v.toplam)) ek(84, 'Biriktiren', () => `Bu ay birikiminize ${tl(bt)} TL eklediniz.`, 'kuyum');
    if (r <= -0.1) ek(62 + Math.min(25, -r * 80), 'Tutumlu', () => `Ortalamanızdan ${yuz(-r)} az harcadınız.`, 'saglik', 'hedef'); if (r >= 0.2) ek(56 + Math.min(20, r * 30), 'Eli açık', () => `Ortalamanızın ${yuz(r)} üzerinde harcadınız.`, 'alisveris');
    if (o.bos >= 0.4 || f('bos') >= 0.1) ek(48 + f('bos') * 120, 'Sakin', () => `${o.gl.length} günün ${o.bosG.length} tanesini hiç harcamadan geçirdiniz.`, 'saglik', 'gun');
    if (o.hs >= 0.4 || f('hs') >= 0.1) ek(46 + f('hs') * 120, 'Hafta sonu insanı', pay('hs', 'Hafta sonu harcamalarının payı'), 'eglence', 'gun'); if (o.hs <= 0.16 && o.al.length > 9) ek(46 - f('hs') * 100, 'Hafta içi insanı', pay('hs', 'Hafta sonu harcamalarının payı yalnızca'), 'ulasim', 'gun');
    if (o.yeme >= 0.22) ek(42 + f('yeme') * 160 + o.yeme * 20, 'Lezzet düşkünü', pay('yeme', 'Harcamalarınız içinde yeme içmenin payı'), 'yeme'); if (n && f('market') >= 0.04 && f('yeme') <= -0.02) ek(58 + f('market') * 150, 'Evde pişiren', () => 'Market payınız arttı, dışarıda yeme içme payınız azaldı.', 'market');
    if (o.yol >= 0.2) ek(42 + f('yol') * 160 + o.yol * 15, 'Yollarda', pay('yol', 'Yakıt, ulaşım ve seyahatin payı'), 'yakit'); if (o.giyim >= 0.22) ek(41 + f('giyim') * 160 + o.giyim * 15, 'Alışverişçi', pay('giyim', 'Harcamalarınız içinde alışverişin payı'), 'alisveris');
    if (o.kuc >= 0.55) ek(40 + f('kuc') * 100, 'Küçük adımlarla harcayan', () => `${o.al.length} işlemin ${o.kucuk.length} tanesi 250 TL ve altındaydı.`, 'market', 'firma'); if (n && o.al.length <= e('N') * 0.75 && o.sepet > e('sepet') * 1.15) ek(57, 'Az ama büyük harcayan', () => `${o.al.length} işlem yaptınız, ortalamanız ${Math.round(e('N'))}. İşlem başına tutar ise yükseldi.`, 'kuyum', 'firma');
    if (n && f('yeniO') >= 0.12 && o.yeni.length > 4) ek(44 + f('yeniO') * 60, 'Yeni yerler deneyen', () => `${o.yeni.length} yere ilk kez uğradınız.`, 'seyahat', 'yildiz'); if (o.bagli >= 0.22 && o.yer[0].k > 4) ek(43 + f('bagli') * 120, 'Müdavim', () => `${o.al.length} işlemin ${o.yer[0].k} tanesi ${o.yer[0].ad} için.`, o.yer[0].kat);
    if (o.ilk10 >= 0.5 && o.gl.length > 20) ek(42 + f('ilk10') * 100, 'Erken davranan', () => `Harcamalarınızın ${yuz(o.ilk10)} kadarını dönemin ilk 10 gününde yaptınız.`, 'ulasim', 'gun'); ek(36, 'Dengeli', () => 'Harcamalarınız alanlara ve günlere dengeli dağıldı.', 'ulasim', 'ozet');
    return l.sort((a, b) => b[0] - a[0]);
  });
  const tip = bellekli((d) => { const onc = donemler().filter((x) => x < d && kez(ayVeri(x).r) > 4).pop(), e = onc && tip(onc)[1], l = tipler(d); return l.map((x) => [x[1] === e ? x[0] - 25 : x[0], x]).sort((a, b) => b[0] - a[0])[0][1]; });
  // Ayın tek cümlelik sonucu
  const cumle = (d) => { const s = secim(d).slice(0, 2).map((x) => x.kisa); return s.length ? bas_(s.join(' ve ')) + '.' : ''; };
  return {olcu, secim, adaylar, notlar, sonrakiAy, tablo, tip, cumle, yuk, bas_};
};
