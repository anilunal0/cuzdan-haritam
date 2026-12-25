// Bildirimler: kurallar, bildirim merkezi, üstten inen kısa duyuru, simge rozeti ve takvim hatırlatıcıları.
// Hepsi cihazdaki kayıtlardan hesaplanır, dışarıya veri gönderilmez.
window.Bildirim = (c) => {
  'use strict';
  const {GN, RS, h, ik, IK, $, D, G, AZ, tl, yuz, ham, ad, renk, gunAd, ayAd, AYLAR, ekleGun, ekleAy, bugun, top_, grupla, donemler, ayVeri, ekstreler, krediler, plan, borcu, bankaAd, kalanGun, ayarlar, ayarYaz, yerel, pencere, kapat, tost, sor, para, hataP, goster, anahtarA, satirA, grup, ayarAc, bankaAc, krediAc, firmaAc, katAc, listeAc, tanit, ekleAc, modSec, sekme, yedekAl, limitAc, gelirAc, ciz, AN, B, Fiyat, onceki} = c;
  // tür: [ad, açıklama, simge]
  const TUR = {
    risk: ['Riskli harcamalar', 'Banka kesintisi, abonelik ve fatura artışı, çift çekim, tanınmayan işlem', 'uyari'],
    odeme: ['Ödeme günleri', 'Kart son ödeme ve kredi taksit tarihleri', 'takvim'],
    limit: ['Limit ve gelir', 'Kategori limiti ya da gelir dolmaya yaklaşınca', 'limit'],
    artis: ['Ortalama üstü harcama', 'Son üç ay ortalamasını belirgin aşan alanlar', 'gelis'],
    kontrol: ['Kategoriler', 'Kategorisi belirsiz kalan işyerleri', 'kategori'],
    birikim: ['Birikim ve fiyat', 'Fiyat alarmı, sert günlük değişim, öngörü ve hedef', 'piyasa'],
    hatirlat: ['Hatırlatmalar', 'Yeni ekstre, ay özeti ve yedekleme', 'zil'],
  };
  const IKN = {kategori: 'M4 5h10l6 7-6 7H4V5zM8.500 12h.01', takvim: IK.gun, limit: IK.limit || IK.gelis, gelis: 'M4 18l6-7 4 4 6-9M15 6h5v5', uyari: 'M12 4l9 16H3L12 4zM12 10v4M12 17h.01', piyasa: IK.piyasa, zil: 'M6 16V11a6 6 0 0 1 12 0v5l2 2H4l2-2zM10 21h4'};
  const ayar = () => ({kapali: [], gun: 5, saat: '20:00', tekrar: 2, ...(ayarlar().bildirim || {})}), yaz = (o) => ayarYaz({bildirim: {...ayar(), ...o}});
  let dr = {ilk: {}, oku: [], sil: [], gor: [], yap: {}, son: {}, hat: {}}; try { dr = {...dr, ...JSON.parse(yerel.al('cuzdan-bildirim') || '{}')}; } catch { /* boş başla */ }
  const sakla = () => yerel.yaz('cuzdan-bildirim', JSON.stringify(dr));
  const alarmlar = () => ayarlar().alarm || [];

  // ---------- Kurallar ----------
  // Başlık en çok 30 karakterdir, çünkü telefon uzun başlığı keser. Ne olduğu başlıkta, kimin ve ne kadar olduğu metnin ilk cümlesinde yazar.
  const kacGun = (ad_, k) => k === 0 ? `${ad_[0]} bugün` : k === 1 ? `${ad_[0]} yarın` : `${ad_[1]} ${k} gün var`, KART = ['Kart ödemesi', 'Kart ödemesine'], TAK = ['Kredi taksiti', 'Kredi taksitine'];
  const RT = {kesinti: 'Banka kesintisi var', artis: 'Fiyatı artan ödeme', cift: 'Çift çekim olabilir', yuksek: 'Alışılmadık bir harcama', yeni: 'Tanıyor musunuz?'}, tlk = (n) => `${tl(n, Math.abs(n % 1) > 0.004 ? 2 : 0)} TL`, enAz = (e) => e.asgari ? `. En az ${tlk(e.asgari)} ödemelisiniz` : '';
  // Riskli harcama: [başlık, metin]. Uzun açıklama uygulamadaki kontrol ekranında durur.
  const riskYaz = (x) => { const a = x.firma, g = gunAd(x.r[0].tarih), t = tlk(x.tutar); return x.id.startsWith('ya-') ? ['Yeni abonelik olabilir', `${a}: ${t}, ${g}. Kullanmıyorsanız iptal edin.`] : x.tur === 'yeni' ? [RT.yeni, `${a}: ${t}, ${g}. Tanımıyorsanız bankanızı arayın.`] : x.tur === 'cift' ? [RT.cift, `${a}: ${g} günü ${tlk(x.r[0].tutar)}, ${x.r.length} kez çekilmiş. Tek alışveriş yaptıysanız bankanıza danışın.`] : x.tur === 'yuksek' ? [RT.yuksek, `${a}: ${t}, ${g}. Burada genellikle daha az harcıyorsunuz.`] : x.tur === 'kesinti' && !x.id.startsWith('fz-') ? [RT.kesinti, `${x.baslik.replace(/,00 TL$/, ' TL')}, ${g}. Ne yapabileceğiniz uygulamada yazıyor.`] : [RT[x.tur] || 'Kontrol edin', `${x.baslik}. ${x.metin}`]; };
  // onem: 3 bugün ilgilenilmeli, 2 bilmekte yarar var, 1 bilgi
  function uret() {
    const l = [], b = bugun(), ek = (tur, onem, id, baslik, metin, git, dugme) => l.push({tur, onem, id, baslik, metin, git, dugme}), {gun} = ayar(), dl = donemler(), son = dl[dl.length - 1];
    const ozeteGit = (f) => () => { if (G.mod !== 'harcama') modSec('harcama'); if (G.ay !== son) { G.ay = son; G.gun = null; } sekme('ozet'); if (f) f(); };
    // Ödemeler
    const enYeni = new Map(); for (const e of ekstreler()) enYeni.set(e.banka + '|' + (e.kart || ''), e);
    for (const e of enYeni.values()) {
      if (e.sonOdeme && !e.odendi && borcu(e) > 0) {
        const k = kalanGun(e.sonOdeme), a = bankaAd(e), m = tlk(borcu(e)) + enAz(e), git = ozeteGit(() => bankaAc(e.belge));
        if (k >= 0 && k <= gun) ek('odeme', 3, `od-${e.belge}-${k <= 1 ? k : 'y'}`, kacGun(KART, k), `${a}: ${m}. Son gün ${gunAd(e.sonOdeme)}.`, git, 'Ayrıntı');
        else if (k < 0 && k >= -10) ek('odeme', 3, `od-${e.belge}-g`, 'Kartın ödeme günü geçti', `${a}: son gün ${gunAd(e.sonOdeme)} idi. Ödediyseniz “ödendi” olarak işaretleyin.`, git, 'İşaretle');
      }
    }
    for (const k of krediler()) {
      const p = plan(k), s = p.find((t) => t >= b), n = p.indexOf(s) + 1, f = s ? kalanGun(s) : 99;
      if (s && f <= Math.min(gun, 3)) ek('odeme', f <= 1 ? 3 : 2, `kr-${k.belge}-${s}`, kacGun(TAK, f), `${k.ad}: ${tl(k.tutar)} TL, ${gunAd(s)}. Taksit ${n}/${p.length}.`, () => krediAc(k.belge), 'Ayrıntı');
      const bt = p[p.length - 1]; if (bt < b && kalanGun(bt) >= -20) ek('odeme', 2, `krb-${k.belge}`, 'Kredi borcunuz bitti', `${k.ad} tamamlandı. Artık ayda ${tl(k.tutar)} TL ödemeyeceksiniz.`, () => krediAc(k.belge));
    }
    if (son) {
      const v = ayVeri(son), taze = kalanGun(v.bitis) >= -45, on = onceki(v);
      if (taze) {
        // Limit ve gelir
        for (const x of ayarlar().limitler || []) { const t = top_(v.r.filter((r) => r.kat === x.kat)), o = t / x.tutar; if (o >= 0.8) ek('limit', o > 1 ? 3 : 2, `lm-${son}-${x.kat}-${o > 1 ? 1 : 0}`, o > 1 ? 'Limitinizi aştınız' : 'Limitiniz dolmak üzere', o > 1 ? `${ad(x.kat)}: limitiniz ${tl(x.tutar)} TL, ${tl(t - x.tutar)} TL fazla harcadınız.` : `${ad(x.kat)}: limitinizin ${yuz(o)} kadarı doldu, ${tl(x.tutar - t)} TL kaldı.`, ozeteGit(() => katAc(x.kat)), 'İncele'); }
        if (v.maas) { const o = v.toplam / v.maas; if (o >= 0.8) ek('limit', o > 1 ? 3 : 2, `gl-${son}-${o > 1 ? 1 : 0}`, o > 1 ? 'Harcamanız gelirinizi aştı' : 'Gelirinizin çoğu harcandı', o > 1 ? `${ayAd(son)}: gelirinizden ${tl(v.toplam - v.maas)} TL fazla harcadınız.` : `${ayAd(son)}: gelirinizin ${yuz(o)} kadarını harcadınız, ${tl(v.maas - v.toplam)} TL kaldı.`, ozeteGit()); }
        // Ortalama üstü
        const k = AN.kiyas(son + '|kat');
        if (k.n > 1) {
          const f = k.toplam - k.ort; if (k.ort > 0 && Math.abs(f) / k.ort >= 0.1) ek('artis', 2, `or-${son}-${f > 0 ? 1 : 0}`, f > 0 ? 'Ortalamanızı aştınız' : 'Ortalamanızın altındasınız', `Bu dönem ${tl(k.toplam)} TL harcadınız. ${AN.donemYazi(k)} ${tl(k.ort)} TL idi, fark ${yuz(Math.abs(f) / k.ort)}.`, ozeteGit(() => AN.tumu(son)), 'Karşılaştır');
          k.l.filter((x) => x.f >= Math.max(500, k.ort * 0.05) && (x.o < 1 || x.f / x.o >= 0.3) && !['kredi', 'belirsiz'].includes(x.kat) && !l.some((y) => y.id === `lm-${son}-${x.kat}-1`)).slice(0, 2).forEach((x) => ek('artis', 2, `ak-${son}-${x.kat}`, `${ad(x.kat)} arttı`, `${tl(x.f)} TL fazla harcadınız. ${AN.cumle(x)}`, ozeteGit(() => katAc(x.kat)), 'İncele'));
        }
        // Riskli harcamalar
        const fo = RS.faturaOzet(son), rs = RS.acik(son).filter((x) => x.tur !== 'artis' || x.onem === 3); if (fo.ar.length || fo.az.length) ek('risk', fo.f >= 100 && fo.f >= fo.t * 0.1 ? 3 : 2, `fa-${son}-${fo.f}`, fo.ar.length ? fo.ar.length > 1 ? `${fo.ar.length} faturanız arttı` : 'Bir faturanız arttı' : 'Faturalarınız azaldı', `${[fo.ar.length && `${fo.ar.length > 1 ? 'En çok artan: ' : ''}${[...fo.ar].sort((a, b) => b.oran - a.oran)[0].ad}, ${yuz(Math.max(...fo.ar.map((x) => x.oran)))}.`, `Ayda ${tl(Math.abs(fo.f))} TL ${fo.f >= 0 ? 'fazla' : 'az'} ödüyorsunuz.`].filter(Boolean).join(' ')}`, () => RS.ac(son), 'Karşılaştır'); rs.slice(0, 4).forEach((x) => ek('risk', x.onem, 'rs-' + x.id, ...riskYaz(x), () => RS.ac(son), 'Kontrol et'));
        if (rs.length > 4) ek('risk', 2, `rs-${son}-${rs.length}`, 'Kontrol bekleyenler var', `${rs.length - 4} harcamayı daha kontrol edin. Toplamı ${tl(top_(rs.slice(4)), 2)} TL.`, () => RS.ac(son), 'Kontrol et');
        const bl = grupla(v.r.filter((x) => x.kat === 'belirsiz'), (x) => x.firma); if (bl.length) ek('kontrol', 1, `bl-${son}-${bl.length}`, 'Kategori seçmeniz gerekiyor', `${bl.length > 1 ? `${bl.length} işyerinin` : 'Bir işyerinin'} kategorisi yok. Seçerseniz karşılaştırmalar daha doğru olur.`, () => tanit(bl), 'Kategori seç');
        const bt = v.r.filter((x) => x.say > 1 && x.no === x.say && x.tutar > 0); if (bt.length) ek('odeme', 1, `tb-${son}`, bt.length > 1 ? `${bt.length} taksitiniz bitti` : 'Bir taksitiniz bitti', `Gelecek dönem ${tl(top_(bt))} TL daha az ödeyeceksiniz.`, () => listeAc('Son taksiti ödenenler', bt, (x) => `${x.no}/${x.say} taksit`), 'Listeyi gör');
        if (v.e && kalanGun(v.bitis) >= -25) ek('hatirlat', 1, `oz-${son}`, `${AYLAR[+son.slice(5) - 1]} özetiniz hazır`, on ? `${tl(v.toplam)} TL harcadınız, önceki dönemden ${tl(Math.abs(v.toplam - on.toplam))} TL ${v.toplam >= on.toplam ? 'fazla' : 'az'}.` : `Toplam ${tl(v.toplam)} TL harcadınız.`, () => AN.hikaye(son), 'Özeti aç');
      }
      // Yeni ekstre beklentisi: kesimden bir ay ve üç gün sonra hâlâ yüklenmediyse
      for (const e of enYeni.values()) { const y = ekleAy(e.bitis.slice(0, 7), 1), sg = new Date(Date.UTC(+y.slice(0, 4), +y.slice(5), 0)).getUTCDate(), t = `${y}-${String(Math.min(+e.bitis.slice(8), sg)).padStart(2, '0')}`, k = kalanGun(t); if (k <= -2 && k >= -40) ek('hatirlat', 2, `ye-${e.belge}`, 'Yeni ekstrenizi ekleyin', `${bankaAd(e)} ekstreniz ${gunAd(t)} dolayında kesildi.`, () => ekleAc('ekstre'), 'Ekstre yükle'); }
    }
    // Birikim
    const p = B.portfoy(), fy = Fiyat.durum().son;
    for (const a of alarmlar()) { const f = Fiyat.al(a.v); if (f && B.V[a.v] && (a.yon === 'ust' ? f.al >= a.f : f.al <= a.f)) ek('birikim', 3, `al-${a.id}`, `Fiyat alarmı: ${B.V[a.v][0]}`, `Alış fiyatı ${fyt(f.al)} TL oldu. Alarmınız ${fyt(a.f)} TL ${a.yon === 'ust' ? 've üstü' : 've altı'} içindi.`, () => { modSec('birikim'); sekme('firma'); }, 'Piyasayı aç'); }
    if (fy && fy.t.slice(0, 10) === b) { const g = new Map(); for (const v of p.acik) { const f = Fiyat.al(v.k); if (f && f.deg != null && Math.abs(f.deg) >= 2) g.set(B.ALTIN.has(v.k) ? 'Altın' : v.ad, f.deg); } for (const [a, dg] of g) ek('birikim', 2, `gd-${b}-${a}-${dg > 0 ? 1 : 0}`, `${a} bugün ${yuz(Math.abs(dg) / 100)} ${dg > 0 ? 'yükseldi' : 'düştü'}`, `Birikiminiz şu an ${tl(p.deger)} TL.`, () => modSec('birikim'), 'Portföyü aç'); }
    // Kartla yapılan yüksek altın alımı ve maliyetinin belirgin altına inen varlık
    if (son) { const v = ayVeri(son), t = top_(v.r.filter((x) => x.kat === 'kuyum' && x.tutar > 0)), o = v.maas ? t / v.maas : 0; if (t > 0 && kalanGun(v.bitis) >= -45 && (v.maas ? o >= 0.3 : t >= v.toplam * 0.4 && t >= 5000)) ek('birikim', o >= 0.5 ? 3 : 2, `ka-${son}-${Math.round(t)}`, 'Kartla yüksek altın alımı', `${ayAd(son)}: ${tl(t)} TL${v.maas ? `, gelirinizin ${yuz(o)} kadarı` : ''}. Ekstrenin tamamını ödemezseniz faiz işler.`, () => { if (G.mod !== 'harcama') modSec('harcama'); G.ay = son; sekme('ozet'); katAc('kuyum'); }, 'İşlemleri gör'); }
    for (const x of p.acik) if (x.oran != null && x.oran <= -0.1 && x.mal >= 1000) { const b = Math.floor(-x.oran * 10); ek('birikim', b >= 2 ? 3 : 2, `zr-${x.an}-${b}`, `${x.ad} zararda`, `Ödediğiniz ${tl(x.mal)} TL, bugünkü değeri ${tl(x.deger)} TL. Fark ${yuz(-x.oran)}.`, () => modSec('birikim'), 'Portföyü aç'); }
    for (const x of GN.yeniler(p)) ek('birikim', x.o, `og-${x.s}`, x.b, x.m, () => { modSec('birikim'); GN.ac(x.g); }, 'Öngörüyü aç');
    for (const x of GN.degisen(p)) ek('birikim', 2, `gn-${x.t}-${x.g}`, `${x.ad} öngörüsü değişti`, `Önümüzdeki 1 ay için ${x.yon > 0 ? 'artık artış bekleniyor' : x.yon < 0 ? 'artık düşüş bekleniyor' : 'yön artık belirsiz'}. ${x.ozet}`, () => { modSec('birikim'); GN.ac(x.g); }, 'Nedenleri gör');
    const hd = ayarlar().hedef; if (hd && hd.tutar > 0 && p.deger > 0) { const o = p.deger / hd.tutar, s = [1, 0.75, 0.5, 0.25].find((x) => o >= x); if (s) ek('birikim', s === 1 ? 2 : 1, `hd-${hd.tutar}-${s}`, s === 1 ? 'Hedefinize ulaştınız' : `Birikim hedefiniz: ${yuz(s)}`, `Birikiminiz ${tl(p.deger)} TL, hedefiniz ${tl(hd.tutar)} TL.`, () => modSec('birikim'), 'Portföyü aç'); }
    // Yedek
    if (D.belgeler.size > 2) { const y = ayarlar().yedek; if (!y || kalanGun(y) < -30) ek('hatirlat', 1, `yd-${b.slice(0, 7)}`, 'Yedek alma zamanı', `${y ? 'Dosyalar’daki yedeğinizin üstünden bir ay geçti.' : 'Dosyalar’da henüz yedeğiniz yok.'} Telefon değişirse kayıtlarınız bu yedekten geri gelir.`, yedekAl, 'Dosyalar’a kaydet'); }
    const kp = new Set(ayar().kapali); return l.filter((x) => !kp.has(x.tur)).sort((x, y) => y.onem - x.onem);
  }
  const fyt = (n) => ham(n, n < 1000 ? 2 : 0);

  // ---------- Durum ----------
  let liste = [], zaman = 0, sonAn = '';
  // Bilgi amaçlılar üç günde, okunmuş orta önemdekiler on günde kendiliğinden temizlenir. Önemliler durumu sürdükçe kalır.
  const an_ = () => { const t = new Date(); return `${bugun()}T${String(t.getHours()).padStart(2, '0')}:${String(t.getMinutes()).padStart(2, '0')}`; }, yas = (x) => -kalanGun(dr.ilk[x.id] || bugun()), gecti = (x) => !x.hat && (x.onem === 1 && yas(x) >= 3 || x.onem === 2 && yas(x) >= 10 && dr.oku.includes(x.id));
  const gorunen = () => liste.filter((x) => !dr.sil.includes(x.id) && !(dr.hat[x.id] && !dr.hat[x.id].geldi) && !gecti(x)), yeniler = () => gorunen().filter((x) => !dr.oku.includes(x.id));
  function tazele() { clearTimeout(zaman); zaman = setTimeout(() => { if (!D.hazir) return; hesapla(); }, 160); }
  // Fiyat alarmı ya da birikim varsa Harcama bölümündeyken de fiyatlar beş dakikada bir alınır.
  let sonIstek = 0;
  function fiyatIste(zorla) { const d = Fiyat.durum().son, t = Date.now(); if (arkada() || t - sonIstek < (zorla ? 4000 : 3e5) || (d && t - d.alindi < 3e5) || !(zorla || alarmlar().length || B.portfoy().acik.length)) return; sonIstek = t; Fiyat.yenile(); }
  function hesapla() {
    fiyatIste(); if (!arkada()) GN.bak();
    try { liste = D.belgeler.size ? uret() : []; } catch (e) { liste = []; setTimeout(() => { throw e; }); } hatirlatmalar(); yinele();
    const b = bugun(); let d = false; for (const x of liste) if (!dr.ilk[x.id]) { dr.ilk[x.id] = b; d = true; }
    // Artık üretilmeyen eski bildirimlerin izleri dört ay sonra silinir.
    const var_ = new Set(liste.map((x) => x.id)); for (const [id, t] of Object.entries(dr.ilk)) if (!var_.has(id) && kalanGun(t) < -120) { delete dr.ilk[id]; delete dr.yap[id]; delete dr.son[id]; for (const a of ['oku', 'sil', 'gor']) dr[a] = dr[a].filter((x) => x !== id); d = true; }
    if (d) sakla(); rozet(); duyur(); gunlukYaz();
  }
  // Zamanı gelen hatırlatma yeniden "yeni" olur. Bildirimin nedeni ortadan kalktıysa saklanan metniyle gösterilir, borç ödendiyse düşer.
  function hatirlatmalar() {
    let d = false; const a = an_();
    for (const [id, x] of Object.entries(dr.hat)) {
      if (!x.geldi && x.t <= a) { x.geldi = a; for (const k of ['sil', 'oku', 'gor']) dr[k] = dr[k].filter((y) => y !== id); d = true; }
      if (x.geldi && kalanGun(x.geldi.slice(0, 10)) < -5) { delete dr.hat[id]; d = true; continue; }
      if (!x.geldi) continue; const m = liste.find((y) => y.id === id); if (m) { m.hat = true; m.onem = Math.max(2, m.onem); continue; }
      const od = id.startsWith('od-') && ekstreler().find((e) => id.startsWith('od-' + e.belge)); if (od && od.odendi) { delete dr.hat[id]; d = true; continue; }
      liste.unshift({id, tur: x.tur || 'hatirlat', onem: 2, baslik: x.baslik, metin: x.metin, hat: true});
    }
    if (d) sakla();
  }
  // İşlem yapılmayan önemli bildirim, seçilen gün sayısı sonra yeniden duyurulur.
  function yinele() { const n = ayar().tekrar; if (!n) return; let d = false; for (const x of gorunen()) if (x.onem === 3 && !dr.yap[x.id] && dr.gor.includes(x.id) && dr.son[x.id] && kalanGun(dr.son[x.id]) <= -n) { dr.gor = dr.gor.filter((y) => y !== x.id); dr.oku = dr.oku.filter((y) => y !== x.id); dr.son[x.id] = bugun(); d = true; } if (d) sakla(); }
  function rozet() {
    const n = yeniler().filter((x) => x.onem > 1).length, e = $('#zil'), an = n + '|' + liste.length; if (e && an !== sonAn) { sonAn = an; e.replaceChildren(ik(IKN.zil), n ? h('em', {}, n > 9 ? '9+' : String(n)) : ''); e.setAttribute('aria-label', n ? `Bildirimler, ${n} yeni` : 'Bildirimler'); e.classList.toggle('sal', n > 0); }
    try { if (dr.cihaz && navigator.setAppBadge) (n ? navigator.setAppBadge(n) : navigator.clearAppBadge()).catch(() => {}); } catch { /* rozet desteklenmiyor */ }
  }
  // Yeni ve önemli olan, üstten kısa süre görünür. Bir bildirim yalnızca bir kez duyurulur.
  let duySure = 0, bekSure = 0; const duyKapa = () => { const e = $('#duy'); if (e) e.classList.remove('ac'); clearTimeout(duySure); };
  document.addEventListener('pointerdown', (e) => { if (!e.target.closest('#duy')) duyKapa(); }, true); addEventListener('kilit', () => { if (document.documentElement.classList.contains('kilit')) duyKapa(); });
  function duyur() {
    if (document.querySelector('dialog[open]') || $('#acilis')) { clearTimeout(bekSure); bekSure = setTimeout(() => { if (yeniler().some((x) => x.onem > 1 && !dr.gor.includes(x.id))) duyur(); }, 1500); return; }
    const l = yeniler().filter((x) => x.onem > 1 && !dr.gor.includes(x.id)); if (!l.length) return; dr.gor.push(...l.map((x) => x.id)); l.forEach((x) => { dr.son[x.id] = bugun(); }); sakla();
    cihaza(l.filter((x) => telefona(x) && !(x.id.startsWith('og-') && kayitP()))); if (!arkada()) goster_(l);
  }
  function goster_(l) {
    const x = l[0], e = $('#duy'), kap_ = duyKapa; let y0 = null;
    e.replaceChildren(h('button', {type: 'button', class: 'dyb', onclick: () => { kap_(); if (l.length > 1) merkez(); else calis(x); }}, simge(x), h('span', {}, h('b', {}, x.baslik), h('span', {}, l.length > 1 ? `ve ${l.length - 1} bildirim daha` : x.metin))), h('button', {type: 'button', class: 'yu', 'aria-label': 'Duyuruyu kapat', onclick: kap_}, ik(IK.kapa)));
    e.onpointerdown = (o) => { y0 = o.clientY; }; e.onpointermove = (o) => { if (y0 != null && o.clientY - y0 < -18) kap_(); }; e.onpointerup = e.onpointercancel = () => { y0 = null; };
    void e.offsetWidth; e.classList.add('ac'); clearTimeout(duySure); duySure = setTimeout(kap_, 6000);
  }
  // Seçilen önemdeki bildirimler telefonun bildirim paneline de düşer. Uygulama tamamen kapalıyken gönderim için sunucu gerekir.
  const telefona = (x) => ayar().telefon === 'hepsi' || x.onem === 3 || x.hat || /^(og|gn)-/.test(x.id);
  async function cihaza(l) {
    if (!dr.cihaz || !('Notification' in window) || Notification.permission !== 'granted' || !navigator.serviceWorker) return;
    try { const r = await navigator.serviceWorker.ready; for (const x of l.slice(0, 5)) await r.showNotification(x.baslik, {body: (x.hat ? 'Hatırlatma. ' : '') + x.metin, tag: x.id, renotify: true, icon: 'ikon-192.png', lang: 'tr'}); return l.length > 0; } catch { return false; /* izin geri alınmış olabilir */ }
  }
  const simge = (x) => h('i', {class: 'bsm', st: {'--k': renk(['saglik', 'yeme', 'alisveris', 'yakit', 'ulasim', 'fatura', 'kuyum'][Object.keys(TUR).indexOf(x.tur)])}, 'aria-hidden': 'true'}, ik(IKN[TUR[x.tur][2]]));
  function calis(x) { if (!dr.oku.includes(x.id)) dr.oku.push(x.id); dr.yap[x.id] = bugun(); delete dr.hat[x.id]; sakla(); rozet(); if (!x.git) return; const ac = $('#dlg').open; if (ac) kapat(); setTimeout(x.git, ac ? 260 : 0); }
  const nezaman = (x) => { const k = -kalanGun(dr.ilk[x.id] || bugun()); return k <= 0 ? 'bugün' : k === 1 ? 'dün' : k < 30 ? `${k} gün önce` : gunAd(dr.ilk[x.id]); };

  // ---------- Hatırlat ----------
  const SAAT = 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 8v4l3 2', hz = (t) => t.replace(':', '.'), hatYazi = (t) => { const g = kalanGun(t.slice(0, 10)); return `${g === 0 ? 'Bugün' : g === 1 ? 'Yarın' : gunAd(t.slice(0, 10))} ${hz(t.slice(11, 16))}`; };
  function hatKur(x, t) {
    dr.hat[x.id] = {t, baslik: x.baslik, metin: x.metin, tur: x.tur}; sakla(); rozet(); merkez(true);
    tost(`${hatYazi(t)} için kuruldu.`, () => { icsIndir([{id: 'ht-' + x.id, t: t.slice(0, 10), s: t.slice(11, 16), b: x.baslik, a: [0]}]); }, 'Takvime de ekle');
  }
  function hatSec(x, dg) {
    const k = dg.closest('.bdk'), v = k.querySelector('.hts'); if (v) { v.remove(); dg.setAttribute('aria-expanded', 'false'); return; } dg.setAttribute('aria-expanded', 'true'); let st = ayar().saat; const g = h('input', {type: 'time', value: st, 'aria-label': 'Hatırlatma saati', onchange: () => { if (!g.value) return; st = g.value; yaz({saat: st}); c_(); }}), l = h('div', {class: 'htl'});
    const c_ = () => l.replaceChildren(...[[0, 'Bugün'], [1, 'Yarın'], [3, '3 gün sonra'], [7, 'Haftaya']].filter(([n]) => n || `${bugun()}T${st}` > an_()).map(([n, a]) => h('button', {type: 'button', class: 'rsg', onclick: () => hatKur(x, `${ekleGun(bugun(), n)}T${st}`)}, a))); c_();
    k.append(h('div', {class: 'hts'}, h('label', {}, 'Saat', g), l));
  }

  // ---------- Bildirim merkezi ----------
  let digerAc = false, yeniK = null; // pencere açıkken "yeni" ayrımı korunur
  function merkez(sakin) {
    if (!sakin) { hesapla0(); yeniK = new Set(yeniler().map((x) => x.id)); } duyKapa(); const l = gorunen(), eskiK = sakin && $('#dlg .dg') ? $('#dlg .dg').scrollTop : 0;
    const kart = (x) => h('div', {class: 'bdk' + (yeniK.has(x.id) ? ' yeni' : '') + (x.onem === 3 ? ' acl' : '')}, simge(x), h('div', {}, h('b', {}, x.baslik), h('p', {}, x.metin), h('span', {class: 'mut bdz'}, `${TUR[x.tur][0]}, ${x.hat ? 'hatırlatma' : nezaman(x)}${x.onem === 3 && !dr.yap[x.id] && yas(x) >= ayar().tekrar && ayar().tekrar ? ', bekliyor' : ''}`)), h('div', {class: 'bda2'}, x.git && h('button', {type: 'button', class: 'rsv', onclick: () => calis(x)}, x.dugme || 'Aç'), h('button', {type: 'button', class: 'rsg', 'aria-expanded': 'false', onclick: (e) => hatSec(x, e.currentTarget)}, ik(SAAT), 'Hatırlat')), h('button', {type: 'button', class: 'yu', 'aria-label': `Bildirimi kaldır: ${x.baslik}`, onclick: () => { dr.sil.push(x.id); delete dr.hat[x.id]; sakla(); rozet(); merkez(true); tost('Bildirim kaldırıldı.', () => { dr.sil = dr.sil.filter((y) => y !== x.id); sakla(); rozet(); if ($('#dlg').open) merkez(true); }); }}, ik(IK.kapa)));
    const bekl = Object.entries(dr.hat).filter(([, x]) => !x.geldi).sort((a, b) => a[1].t < b[1].t ? -1 : 1), n_ = l.filter((x) => yeniK.has(x.id)).length, y = l.filter((x) => x.onem === 3), e = l.filter((x) => x.onem !== 3), blk = (b, z) => z.length > 0 && h('section', {class: 'bol'}, h('h3', {}, b), h('div', {class: 'bdl'}, z.map(kart)));
    pencere([h('h2', {}, 'Bildirimler'), h('span', {}, l.length ? n_ ? `${n_} yeni, toplam ${l.length}` : `${l.length} bildirim` : 'Yeni bildirim yok')], [
      !l.length && h('div', {class: 'bos_'}, ik(IKN.zil), h('b', {}, 'Şu an ilgilenmeniz gereken bir şey yok'), h('p', {class: 'mut'}, 'Ödeme günü yaklaştığında, limit dolduğunda ya da harcamanız ortalamanızı aştığında burada görürsünüz.')),
      blk('Önemli', y), y.length && e.length > 2 ? h('details', {class: 'dty bdt', open: digerAc, ontoggle: (o) => { digerAc = o.target.open; }}, h('summary', {}, `Diğer ${e.length} bildirim`), h('div', {class: 'bdl'}, e.map(kart))) : blk(y.length ? 'Diğer' : 'Bildirimler', e),
      bekl.length > 0 && h('section', {class: 'bol'}, Bilgi(h('h3', {}, 'Hatırlatılacaklar'), kayitP() ? 'Uygulama kapalıysa hatırlatma, 20.00 dolayındaki günlük bildirimle gelir. Tam saatinde uyarılmak için “Takvime de ekle”yi kullanın.' : 'Hatırlatma, uygulama açıkken o saatte; kapalıysa uygulamayı açtığınızda görünür. Kapalıyken de uyarılmak için “Takvime de ekle”yi kullanın.'), h('div', {}, bekl.map(([id, x]) => h('div', {class: 'lims alr'}, h('span', {class: 'bsm', st: {'--k': 'var(--act)'}}, ik(SAAT)), h('span', {}, x.baslik, h('small', {}, hatYazi(x.t))), h('button', {type: 'button', class: 'yu', 'aria-label': `Hatırlatmayı iptal et: ${x.baslik}`, onclick: () => { delete dr.hat[id]; sakla(); merkez(true); tost('Hatırlatma iptal edildi.'); }}, ik(IK.kapa)))))),
      !dr.cihaz && 'Notification' in window && Notification.permission !== 'denied' && h('div', {class: 'kutu'}, h('b', {}, 'Önemli olanlar telefonunuzda da görünsün'), h('p', {class: 'mut kk'}, 'Banka kesintisi ya da ödeme günü gibi uyarılar bildirim panelinize düşer.'), h('button', {class: 'dug', type: 'button', onclick: () => cihazIzni(true, () => merkez(true))}, 'Telefon bildirimini aç')),
      h('div', {class: 'cift'}, h('button', {class: 'dug sa', onclick: takvimAc}, ik(IK.gun), 'Takvim'), h('button', {class: 'dug sa', onclick: () => ayarlari(merkez)}, ik(IK.ayar), 'Ayarlar')), l.length > 1 && h('button', {class: 'dug teh', onclick: () => { const once = [...dr.sil]; dr.sil.push(...l.map((x) => x.id)); sakla(); rozet(); merkez(true); tost('Bildirimler temizlendi.', () => { dr.sil = once; sakla(); rozet(); if ($('#dlg').open) merkez(true); }); }}, 'Tümünü temizle')]);
    $('#dlg .dg').scrollTop = eskiK; dr.oku = [...new Set([...dr.oku, ...l.map((x) => x.id)])]; dr.gor = [...new Set([...dr.gor, ...l.map((x) => x.id)])]; l.forEach((x) => { dr.son[x.id] ||= bugun(); }); sakla(); rozet();
  }
  const hesapla0 = () => { try { liste = D.belgeler.size ? uret() : []; const b = bugun(); for (const x of liste) dr.ilk[x.id] ||= b; hatirlatmalar(); } catch { liste = []; } };

  // ---------- Ayarlar ----------
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1), evde = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  function ayarlari(geri = ayarAc) {
    const a = ayar(), eski = $('#dlg .bay') ? $('#dlg .dg').scrollTop : 0, yeni = () => { ayarlari(geri); tazele(); };
    const tel = !!dr.cihaz && 'Notification' in window && Notification.permission === 'granted', sw_ = anahtarA('zil', 'Telefonda göster', 'Bildirim paneline düşer, simgede sayı görünür', tel, (x) => cihazIzni(x, yeni)); sw_.id = 'telB';
    pencere([Bilgi(h('h2', {}, 'Bildirim ayarları'), 'Bildirimler, uygulamayı açtığınızda ve harcama eklediğinizde hesaplanır. Kapalıyken haber almak için aşağıdaki günlük bildirimi ya da takvim hatırlatıcısını açın.')], h('div', {class: 'gkw bay'},
      grup('Telefon bildirimi', sw_, tel && h('div', {class: 'tls'}, h('div', {class: 'hap duz iki gnk'}, [['onemli', 'Yalnızca önemli'], ['hepsi', 'Tümü']].map(([k, b]) => h('button', {type: 'button', 'aria-pressed': String((a.telefon || 'onemli') === k), onclick: () => { yaz({telefon: k}); yeni(); }}, b))), Bilgi(h('span', {class: 'kk'}, 'Hangileri önemli?'), 'Ödeme günü, banka kesintisi, çift çekim, tanınmayan yüksek tutar, büyük artış, aşılan limit, fiyat alarmı, öngörüdeki değişim ve önemli piyasa gelişmeleri.'), h('button', {type: 'button', class: 'dug sa', onclick: deneme}, 'Deneme bildirimi gönder'))),
      grup('Ne zaman haber verilsin?', ...Object.entries(TUR).map(([k, [b, m, i]]) => { const e = anahtarA('zil', b, m, !a.kapali.includes(k), (x) => { yaz({kapali: x ? ayar().kapali.filter((y) => y !== k) : [...ayar().kapali, k]}); tazele(); }); e.querySelector('.ai').replaceChildren(ik(IKN[i])); return e; })),
      h('section', {class: 'grp'}, h('h3', {}, 'Ödeme gününden kaç gün önce?'), h('div', {class: 'hap duz bes gnk'}, [1, 3, 5, 7, 10].map((n) => h('button', {type: 'button', 'aria-pressed': String(a.gun === n), onclick: () => { yaz({gun: n}); yeni(); }}, `${n} gün`)))),
      h('section', {class: 'grp'}, h('h3', {}, 'Hatırlatma saatiniz'), h('div', {class: 'hta'}, h('span', {}, h('b', {}, 'Günün saati'), h('span', {class: 'mut kk'}, '“Hatırlat” dediğiniz bildirimler bu saatte gelir')), h('input', {type: 'time', id: 'hSaat', value: a.saat, 'aria-label': 'Günlük hatırlatma saati', onchange: (e) => { if (e.target.value) yaz({saat: e.target.value}); }}))),
      h('section', {class: 'grp'}, Bilgi(h('h3', {}, 'İşlem yapılmayan önemli bildirimi yinele'), 'Önemli olmayan bildirimler üç gün sonra kendiliğinden silinir.'), h('div', {class: 'hap duz dort gnk'}, [[1, '1 gün'], [2, '2 gün'], [4, '4 gün'], [0, 'Kapalı']].map(([n, b]) => h('button', {type: 'button', 'aria-pressed': String(a.tekrar === n), onclick: () => { yaz({tekrar: n}); yeni(); }}, b)))),
      h('section', {class: 'grp'}, h('h3', {}, 'Fiyat alarmları'), h('div', {}, alarmlar().map((x) => h('div', {class: 'lims alr'}, h('span', {class: 'fis vs', st: {'--k': B.V[x.v][3]}}, h('b', {}, B.V[x.v][2])), h('span', {}, B.V[x.v][0], h('small', {}, `Alış ${fyt(x.f)} TL ${x.yon === 'ust' ? 've üstü' : 've altı'}`)), h('button', {type: 'button', class: 'yu', 'aria-label': `${B.V[x.v][0]} alarmını sil`, onclick: () => { ayarYaz({alarm: alarmlar().filter((y) => y.id !== x.id)}); yeni(); tost('Alarm silindi.', () => { ayarYaz({alarm: [...alarmlar(), x]}); if ($('#dlg .bay')) yeni(); }); }}, ik(IK.cop)))), satirA('piyasa', 'Fiyat alarmı ekle', '', () => alarmAc(geri)))),
      grup('Uygulama kapalıyken', satirA('zil', 'Günlük bildirim', kayitP() ? kayitP().bozuk ? 'Yenilenmeli' : 'Kayıtlı' : 'Kapalı', () => gunlukAc(() => ayarlari(geri))), satirA('gun', 'Takvim hatırlatıcısı oluştur', '', () => takvimAc(() => ayarlari(geri))))), null, geri === merkez ? () => merkez() : geri);
    $('#dlg .dg').scrollTop = eski;
  }
  async function deneme() { tost(await cihaza([{baslik: 'Deneme bildirimi', metin: 'Bildirimler çalışıyor. Önemli uyarılar burada görünecek.', id: 'deneme-' + Date.now()}]) ? 'Gönderildi. Bildirim panelinize bakın.' : 'Gönderilemedi. Cihaz ayarlarından bildirim iznini denetleyin.'); }
  async function cihazIzni(ac, sonra = () => {}) {
    const don = (m) => { dr.cihaz = false; sakla(); try { if (navigator.clearAppBadge) navigator.clearAppBadge().catch(() => {}); } catch { /* yok */ } const b = $('#telB'); if (b) b.setAttribute('aria-checked', 'false'); if (m) tost(m); };
    if (!ac) { don(); sonra(); return; }
    if (!('Notification' in window)) { don(ios && !evde() ? 'Önce Ayarlar’daki “Telefonunuza ekleyin” adımlarını izleyin.' : 'Bu tarayıcı bildirimleri desteklemiyor.'); return; }
    const s = await Notification.requestPermission().catch(() => 'denied'); if (s !== 'granted') { don('Bildirim izni verilmedi. Cihaz ayarlarından açabilirsiniz.'); return; }
    dr.cihaz = true; sakla(); sonAn = ''; rozet(); sonra(); tost('Önemli bildirimler telefonunuzda da görünecek.');
  }
  function alarmAc(geri) {
    if (!Fiyat.al('gram')) { fiyatIste(true); addEventListener('fiyat', () => { if ($('#dlg .fbk')) alarmAc(geri); }, {once: true}); }
    let v = 'gram', yon = 'ust'; const uy = hataP(), f = h('input', {class: 'byk', id: 'aFiyat', inputmode: 'decimal', autocomplete: 'off', placeholder: '0'}), sc = h('select', {id: 'aVar', onchange: () => { v = sc.value; yaz_(); }}, Object.keys(B.V).filter((k) => Fiyat.al(k)).map((k) => h('option', {value: k, selected: k === v}, B.V[k][0]))), simdi = h('p', {class: 'mut kk', role: 'status'}), yn = h('div', {class: 'hap duz iki'});
    const yaz_ = () => { const x = Fiyat.al(v); simdi.textContent = x ? `Güncel alış fiyatı ${fyt(x.al)} TL` : 'Güncel fiyat alınamadı.'; yn.replaceChildren(...[['ust', 'Üstüne çıkınca'], ['alt', 'Altına inince']].map(([k, a]) => h('button', {type: 'button', 'aria-pressed': String(yon === k), onclick: () => { yon = k; yaz_(); }}, a))); }; yaz_();
    pencere([h('h2', {}, 'Fiyat alarmı')], sc.options.length ? h('form', {class: 'bol', st: {gap: '16px'}, novalidate: true, onsubmit: (e) => { e.preventDefault(); const n = para(f.value), x = Fiyat.al(v); if (goster(uy, !n ? 'Fiyat girin.' : alarmlar().length >= 10 ? 'En fazla 10 alarm kurulabilir.' : x && (yon === 'ust' ? x.al >= n : x.al <= n) ? 'Güncel fiyat zaten bu seviyede. Farklı bir fiyat girin.' : '')) return; ayarYaz({alarm: [...alarmlar(), {id: Date.now().toString(36), v, yon, f: n}]}); ayarlari(geri); tazele(); tost('Fiyat alarmı kuruldu.'); }},
      h('label', {class: 'al'}, 'Varlık', sc), simdi, h('div', {class: 'al'}, 'Koşul', yn), h('label', {class: 'al'}, 'Alış fiyatı (TL)', f), uy, h('p', {class: 'mut kk'}, 'Fiyat, uygulama açıkken denetlenir.'), h('button', {class: 'dug'}, 'Alarmı kur')) : h('p', {class: 'mut fbk'}, 'Güncel fiyatlar alınıyor. Birkaç saniye içinde gelmezse bağlantınızı denetleyin.'), null, () => ayarlari(geri));
  }

  // ---------- Günlük bildirim ----------
  // Uygulama kapalıyken gösterilecekler önceden hazırlanıp cihazda bırakılır; sinyal geldiğinde sw.js bunlardan seçer.
  const PK = 'cuzdan-push', kayitP = () => { try { return JSON.parse(yerel.al(PK)); } catch { return null; } };
  let gizliMi = () => yerel.al('gizli') === '1', sonVeri = '';
  function gunlukVeri() {
    const b = bugun(), {gun, kapali, tekrar} = ayar(), giz = gizliMi(), od = !kapali.includes('odeme'), tt = (m) => giz ? '' : m, ol = [], tar = [];
    if (od) for (const e of ekstreler()) if (e.sonOdeme && e.sonOdeme >= b && !e.odendi && borcu(e) > 0) { const a = bankaAd(e), m = tt(`: ${tlk(borcu(e))}${enAz(e)}`); tar.push({t: e.sonOdeme, b: `${a} kartı`}); for (const n of new Set([gun, 1, 0])) { const t = ekleGun(e.sonOdeme, -n); if (t >= b) ol.push({t, id: `od-${e.belge}-${n <= 1 ? n : 'y'}`, b: kacGun(KART, n), m: `${a}${m}. Son gün ${gunAd(e.sonOdeme)}.`}); } }
    if (od) for (const k of krediler()) { const p = plan(k); p.forEach((s, i) => { if (s < b || kalanGun(s) > 100) return; tar.push({t: s, b: `${k.ad} taksiti`}); for (const n of [1, 0]) { const t = ekleGun(s, -n); if (t >= b) ol.push({t, id: `kr-${k.belge}-${s}-${n}`, b: kacGun(TAK, n), m: `${k.ad}${tt(`: ${tl(k.tutar)} TL`)}. Taksit ${i + 1}/${p.length}.`}); } }); }
    if (!kapali.includes('hatirlat')) { const m = new Map(); for (const e of ekstreler()) m.set(e.banka + '|' + (e.kart || ''), e); for (const e of m.values()) { const y = ekleAy(e.bitis.slice(0, 7), 1), sg = new Date(Date.UTC(+y.slice(0, 4), +y.slice(5), 0)).getUTCDate(), t = ekleGun(`${y}-${String(Math.min(+e.bitis.slice(8), sg)).padStart(2, '0')}`, 3); if (t >= b) ol.push({t, id: `ye-${e.belge}`, b: 'Yeni ekstrenizi ekleyin', m: `${bankaAd(e)} ekstreniz kesilmiş olmalı. Ekran görüntüsü de ekleyebilirsiniz.`}); } }
    const sade = (x) => ({id: x.id, b: giz ? x.baslik.replace(/:? ?[\d.]+(,\d+)? TL/g, '') : x.baslik, m: giz ? 'Ayrıntı için uygulamayı açın.' : x.metin}), dl = donemler(), son = dl[dl.length - 1], v = son && ayVeri(son);
    return {y: b, tekrar, gl: !kapali.includes('birikim') && B.portfoy().acik.length > 0, ol, tar: tar.sort((x, y) => x.t < y.t ? -1 : 1).slice(0, 12), ac: gorunen().filter((x) => x.onem === 3 && !x.hat && !dr.yap[x.id] && !/^(od|kr)-/.test(x.id)).slice(0, 6).map(sade), hat: Object.entries(dr.hat).filter(([, x]) => !x.geldi).map(([id, x]) => ({...sade({...x, id}), t: x.t})), oz: v && !giz && kalanGun(v.bitis) >= -45 ? `${ayAd(son)} harcamanız ${tl(v.toplam)} TL.` : ''};
  }
  async function gunlukYaz() {
    if (!kayitP() || !('caches' in window)) return;
    try { const j = JSON.stringify(gunlukVeri()); if (j === sonVeri) return; sonVeri = j; await (await caches.open('bildirim-veri')).put('./veri', new Response(j)); } catch { sonVeri = ''; /* saklama alanı kapalı */ }
  }
  const b64u = (a) => btoa(String.fromCharCode(...new Uint8Array(a))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  // Uygulama açıldığında telefon kaydının hâlâ geçerli olduğu denetlenir.
  async function kayitDenetle() { const k = kayitP(); if (!k || !navigator.serviceWorker) return; try { const r = await navigator.serviceWorker.ready, a = r.pushManager && await r.pushManager.getSubscription(), g = !!a && a.endpoint === k.e; if (g !== !k.bozuk) { yerel.yaz(PK, JSON.stringify({...k, bozuk: !g})); } if (!g) tost('Günlük bildirim kaydı yenilenmeli.', () => gunlukAc(ayarAc), 'Yenile'); } catch { /* sonra yeniden bakılır */ } }
  setTimeout(kayitDenetle, 6000);
  let anahtarP = null; // izin istenirken dokunma hakkı düşmesin diye anahtar önceden üretilir
  const anahtarUret = () => anahtarP ||= crypto.subtle.generateKey({name: 'ECDSA', namedCurve: 'P-256'}, true, ['sign', 'verify']).then(async (k) => ({ham: await crypto.subtle.exportKey('raw', k.publicKey), j: await crypto.subtle.exportKey('jwk', k.privateKey)}));
  async function telefonKaydet() {
    const a = await anahtarUret(), s = await Notification.requestPermission(); if (s !== 'granted') throw new Error('Bildirim izni verilmedi. Cihaz ayarlarından açabilirsiniz.');
    const r = await navigator.serviceWorker.ready, e = await r.pushManager.getSubscription(); if (e) await e.unsubscribe();
    const y = await r.pushManager.subscribe({userVisibleOnly: true, applicationServerKey: a.ham}); yerel.yaz(PK, JSON.stringify({e: y.endpoint, x: a.j.x, y: a.j.y, d: a.j.d})); anahtarP = null; dr.cihaz = true; sakla(); sonVeri = ''; await gunlukYaz();
  }
  const DEPO = 'https://github.com/anilunal0/cuzdan-haritam/';
  function gunlukAc(geri = ayarAc) {
    const k = kayitP(), tamam = !!k && !k.bozuk, uygun = 'PushManager' in window && 'Notification' in window && 'serviceWorker' in navigator, uy = hataP(), yeni = () => gunlukAc(geri); if (uygun && !tamam) anahtarUret().catch(() => {});
    const ad_ = (n, b, m, ...d) => h('li', {}, h('i', {class: 'kra no_', 'aria-hidden': 'true'}, String(n)), h('div', {}, h('b', {}, b), h('p', {class: 'mut kk'}, m), ...d)), git = (u, b) => h('a', {class: 'dug sa', href: u, target: '_blank', rel: 'noopener noreferrer'}, b);
    pencere([h('h2', {}, 'Günlük bildirim'), h('span', {}, tamam ? 'Bu telefon kayıtlı' : 'Uygulama kapalıyken de gelir')], [
      h('p', {}, 'Her gün saat 20.00 dolayında ve önemli bir piyasa gelişmesi olduğunda telefonunuza boş bir sinyal gelir. Bildirimi telefonunuz kendi kayıtlarından hazırlar, harcama bilginiz dışarı çıkmaz.'),
      !uygun ? h('div', {class: 'kutu'}, h('b', {}, 'Önce telefonunuza ekleyin'), h('p', {class: 'mut kk'}, ios ? 'Günlük bildirim, yalnızca ana ekrana eklenen uygulamada çalışır.' : 'Bu tarayıcı günlük bildirimi desteklemiyor.')) : h('ol', {class: 'krl'},
        ad_(1, 'Bu telefonu kaydedin', tamam ? 'Kayıt tamam. Yenilerseniz anahtarı yeniden kopyalamanız gerekir.' : 'Bildirim adresi ve anahtarı bu telefonda oluşturulur.', uy, h('button', {type: 'button', class: 'dug' + (tamam ? ' sa' : ''), onclick: async (e) => { const g = e.currentTarget; g.disabled = true; goster(uy, ''); try { await telefonKaydet(); yeni(); tost('Telefon kaydedildi.'); } catch (x) { g.disabled = false; goster(uy, x.name === 'AbortError' || x.name === 'NotAllowedError' ? 'Telefon kaydedilemedi. Bağlantınızı ve bildirim iznini denetleyip yeniden deneyin.' : x.message || 'Telefon kaydedilemedi.'); } }}, tamam ? 'Kaydı yenile' : 'Telefonu kaydet')),
        tamam && ad_(2, 'Anahtarı kopyalayın', 'Bu anahtar yalnızca size bildirim göndermeye yarar. Kimseyle paylaşmayın, mesajla göndermeyin.', h('button', {type: 'button', class: 'dug', onclick: async () => { const {e, x, y, d} = kayitP(); try { await navigator.clipboard.writeText(b64u(new TextEncoder().encode(JSON.stringify({e, x, y, d})))); tost('Anahtar kopyalandı.'); } catch { tost('Kopyalanamadı. Yeniden deneyin.'); } }}, 'Anahtarı kopyala')),
        tamam && ad_(3, 'GitHub’a ekleyin', 'Açılan sayfada Name alanına TELEFON yazın, Secret alanına kopyaladığınız anahtarı yapıştırın ve Add secret düğmesine dokunun.', git(DEPO + 'settings/secrets/actions/new', 'GitHub ayarını aç')),
        tamam && ad_(4, 'Deneyin', 'Açılan sayfada Run workflow düğmesine iki kez dokunun. Bildirim bir dakika içinde gelir.', git(DEPO + 'actions/workflows/bildirim.yml', 'Deneme sayfasını aç'))),
      h('p', {class: 'mut kk'}, 'GitHub adımlarını yalnızca uygulamanın sahibi yapabilir.' + (tamam ? ' “Tutarları gizle” açıksa bildirimlerde tutar yazmaz.' : '')),
      k && h('button', {type: 'button', class: 'dug teh', onclick: async () => { try { const r = await navigator.serviceWorker.ready, a = await r.pushManager.getSubscription(); if (a) await a.unsubscribe(); await caches.delete('bildirim-veri'); } catch { /* kayıt zaten yok */ } yerel.yaz(PK, ''); sonVeri = ''; yeni(); tost('Günlük bildirim kapatıldı.'); }}, 'Bu telefonda kapat')], null, geri);
  }

  // ---------- Takvim (.ics) ----------
  const tk = {kart: true, kredi: true, duzenli: false, ekstre: true};
  function olaylar(s) {
    const l = [], b = bugun(), gun = ayar().gun;
    if (s.kart) for (const e of ekstreler()) if (e.sonOdeme && e.sonOdeme >= b && !e.odendi && borcu(e) > 0) l.push({id: 'od-' + e.belge, t: e.sonOdeme, b: `${bankaAd(e)} kartı son ödeme günü`, a: [gun, 1, 0]});
    if (s.kredi) for (const k of krediler()) { const p = plan(k); p.forEach((t, i) => { if (t >= b && i < p.length && l.length < 400) l.push({id: `kr-${k.belge}-${i}`, t, b: `${k.ad} taksiti (${i + 1}/${p.length})`, a: [1, 0]}); }); }
    if (s.duzenli) for (const x of AN.duzenli()) if (x.sonraki) l.push({id: 'dz-' + x.ad, t: x.sonraki, b: `${x.ad} ödemesi (tahmini gün)`, a: [0], ay: true});
    if (s.ekstre) { const m = new Map(); for (const e of ekstreler()) m.set(e.banka + '|' + (e.kart || ''), e); for (const e of m.values()) { let t = e.bitis; while (t < b) { const y = ekleAy(t.slice(0, 7), 1), sg = new Date(Date.UTC(+y.slice(0, 4), +y.slice(5), 0)).getUTCDate(); t = `${y}-${String(Math.min(+e.bitis.slice(8), sg)).padStart(2, '0')}`; } l.push({id: 'ek-' + e.banka + '-' + (e.kart || ''), t: ekleGun(t, 1), b: `${bankaAd(e)} ekstresini Cüzdan’a yükle`, a: [0], ay: true}); } }
    return l.sort((x, y) => x.t < y.t ? -1 : 1);
  }
  function ics(l) {
    const kac = (m) => m.replace(/\\/g, '\\\\').replace(/[;,]/g, '\\$&').replace(/\n/g, '\\n'), kat = (s) => { const o = []; let q = '', n = 0; for (const ch of s) { const b = new TextEncoder().encode(ch).length; if (n + b > 73) { o.push(q); q = ' '; n = 1; } q += ch; n += b; } o.push(q); return o.join('\r\n'); };
    const dm = new Date().toISOString().replace(/[-:]|\.\d+/g, ''), sf = (i) => { let n = 7; for (const ch of i) n = (n * 31 + ch.codePointAt(0)) >>> 0; return i.replace(/[^A-Za-z0-9-]/g, '') + '-' + n.toString(36); };
    return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Cuzdan//Hatirlatici//TR', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'X-WR-CALNAME:Cüzdan', ...l.flatMap((o) => { const g = o.t.replace(/-/g, ''); return ['BEGIN:VEVENT', `UID:${sf(o.id)}@cuzdan-haritam`, `DTSTAMP:${dm}`, `DTSTART:${g}T${o.s ? o.s.replace(':', '') + '00' : '100000'}`, o.s ? 'DURATION:PT15M' : `DTEND:${g}T101500`, `SUMMARY:${kac(o.b)}`, 'DESCRIPTION:' + kac('Cüzdan uygulamasından eklendi.'), ...(o.ay ? [+o.t.slice(8) > 28 ? 'RRULE:FREQ=MONTHLY;COUNT=12;BYMONTHDAY=-1' : 'RRULE:FREQ=MONTHLY;COUNT=12'] : []), 'TRANSP:TRANSPARENT', ...[...new Set(o.a)].flatMap((n) => ['BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${kac(o.b)}`, n ? `TRIGGER:-P${n}D` : 'TRIGGER:PT0M', 'END:VALARM']), 'END:VEVENT']; }), 'END:VCALENDAR'].map(kat).join('\r\n') + '\r\n';
  }
  function icsIndir(l) { const u = URL.createObjectURL(new Blob([ics(l)], {type: 'text/calendar;charset=utf-8'})), a = h('a', {href: u, download: 'cuzdan-hatirlatici.ics'}); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000); }
  function takvimAc(geri) {
    if (typeof geri !== 'function') geri = () => merkez(); const say = h('p', {class: 'kutu', role: 'status'}), dg = h('button', {class: 'dug', type: 'button', onclick: () => { const l = olaylar(tk); if (l.length) { icsIndir(l); tost('Takvim dosyası hazırlandı.'); } }}, ik(IK.gun), 'Takvim dosyasını oluştur');
    const y = () => { const l = olaylar(tk); dg.disabled = !l.length; say.replaceChildren(h('b', {}, l.length ? `${l.length} hatırlatıcı eklenecek` : 'Eklenecek hatırlatıcı yok'), h('span', {class: 'mut kk'}, l.length ? `İlki: ${gunAd(l[0].t)}, ${l[0].b}` : 'Seçtiğiniz türlerde yaklaşan bir tarih bulunmuyor.')); }, a = (k, i, b, m) => anahtarA(i, b, m, tk[k], (x) => { tk[k] = x; y(); }); y();
    pencere([h('h2', {}, 'Takvim hatırlatıcısı')], h('div', {class: 'gkw'}, h('p', {}, 'Tarihleri telefonunuzun takvimine ekleyin. Uygulama kapalı olsa da takviminiz o gün saat 10.00’da hatırlatır.'),
      grup('Neler eklensin?', a('kart', 'gun', 'Kart son ödeme günleri', ayar().gun > 1 ? `${ayar().gun} gün önce, bir gün önce ve o gün` : 'Bir gün önce ve o gün'), a('kredi', 'gelir', 'Kredi taksitleri', 'Bir gün önce ve o gün'), a('duzenli', 'yenile', 'Düzenli ödemeler', 'Abonelik ve faturaların tahmini günü'), a('ekstre', 'yukle', 'Ekstre yükleme', 'Hesap kesiminden bir gün sonra, her ay')), say, dg,
      h('p', {class: 'mut kk'}, ios ? 'İndirilen dosyayı açın, “Tümünü Ekle”ye dokunup bir takvim seçin. Dosya kendiliğinden açılmazsa Dosyalar uygulamasındaki İndirilenler klasöründen açın.' : 'İndirilen dosyayı açıp takviminize ekleyin.', ' Dosyada tutar yer almaz. Yeni ekstre yüklediğinizde dosyayı yeniden oluşturabilirsiniz.')), null, geri);
  }
  setInterval(() => { if (!D.hazir) return; if (!arkada()) fiyatIste(); if (Object.values(dr.hat).some((x) => !x.geldi && x.t <= an_())) hesapla(); }, 20000); setInterval(() => { if (D.hazir) hesapla(); }, 30 * 60000); document.addEventListener('visibilitychange', () => { if (!document.hidden) tazele(); }); addEventListener('fiyat', tazele); addEventListener('ongoru', tazele);
  return {gunlukAc, gunlukVeri, cihazIzni, tazele, merkez, ayarlari, takvimAc, icsIndir, olaylar, ics, sayi: () => yeniler().filter((x) => x.onem > 1).length, liste: () => gorunen(), sifirla: () => { dr = {ilk: {}, oku: [], sil: [], gor: [], yap: {}, son: {}, hat: {}}; sakla(); liste = []; sonAn = ''; rozet(); }, ios, evde};
};
