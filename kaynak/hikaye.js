// Ay özeti: denetimin (denetim.js) o ay için bulduklarını ekran ekran anlatır. Yeni ekstrede ana ekranda durur; okunup birkaç gün geçince Ayrıntılar'a taşınır.
window.Hikaye = (c) => {
  'use strict';
  const {h, ik, IK, $, AZ, tl, yuz, ad, renk, sim, gunAd, ayAd, AYLAR, GUNLER, bugun, grupla, kez, kilit, yerel, ciz, AN, DN, Tema, sutunlar, piyasa} = c;
  const K = 'cuzdan-ozet', oku = () => { try { return JSON.parse(yerel.al(K)) || {}; } catch { return {}; } }, yazK = (o) => yerel.yaz(K, JSON.stringify(o));
  const ayS = (d) => AYLAR[+d.slice(5) - 1], gunSay = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);
  // Özet ana ekranda mı görünsün?
  function onde(v) {
    if (!kez(v.r) || !(v.e || v.bitis < bugun())) return false; const o = oku(), x = o[v.donem] || (o[v.donem] = {ilk: bugun()}); if (!oku()[v.donem]) yazK(o); const g = gunSay(x.ilk, bugun());
    return g < 3 || (!x.okundu && g < 30);
  }
  // Tek renk zemin üzerinde okunur yazı: koyu kategori renginde beyaz, açıkta koyu.
  const zemin = (r) => { const y = Tema.oku(r, Tema.s.koyu), b = y === '#ffffff'; return {'--hero': r, '--on': y, '--onmut': Tema.yeter(Tema.kar(y, r, 0.16), r), '--cam': b ? 'rgba(255,255,255,.16)' : 'rgba(0,0,0,.12)', '--hz': b ? 'rgba(255,255,255,.09)' : 'rgba(255,255,255,.3)'}; }, ana = () => ({...Tema.s.v, '--hz': 'rgba(255,255,255,.09)'});
  const buyukS = (m) => h('strong', {class: 'hkb'}, m), sembol = (x, k_) => h('i', {class: 'hks' + (k_ ? ' kc_' : ''), 'aria-hidden': 'true'}, sim(x));
  // Sayının sıfırdan yükselmesi
  function sayi(n, ek = ' TL') { const e = buyukS(`${tl(n)}${ek}`); if (AZ || tl(1) !== '1') return e; const t0 = performance.now(), a = (t) => { if (t0 + 40 > t && !e.isConnected) { requestAnimationFrame(a); return; } if (!e.isConnected) return; const p = Math.min(1, (t - t0) / 900), y = 1 - (1 - p) ** 3; e.textContent = `${tl(n * y)}${ek}`; if (p < 1) requestAnimationFrame(a); }; requestAnimationFrame(a); return e; }
  const liste = (l) => { const enb = Math.max(1, ...l.map((x) => x.o)); return h('ol', {class: 'hkl'}, l.map((x, i) => h('li', {st: {'--n': i}}, h('b', {class: 'hkn'}, i + 1), h('span', {}, h('b', {}, x.a), h('i', {'aria-hidden': 'true', st: {'--w': Math.max(3, x.o / enb * 100) + '%'}})), h('span', {class: 'hkt'}, x.d)))); };

  const hafta = (hf) => { const enb = Math.max(1, ...hf.map((g) => g.o)), e = hf.reduce((a, g) => g.o > a.o ? g : a); return h('div', {class: 'hkh', role: 'img', 'aria-label': hf.map((g) => `${GUNLER[g.n]} ortalama ${tl(g.o)} TL`).join(', ')}, hf.map((g, n) => h('div', {class: g === e ? 'bu' : ''}, h('i', {st: {'--h': Math.max(4, g.o / enb * 120) + 'px', '--n': n}}), ['Pz', 'Pt', 'Sa', 'Ça', 'Pe', 'Cu', 'Ct'][g.n]))); };
  // Bir bulgunun ekranı
  const bulgu = (x, o) => [x.b, () => x.ana ? ana() : zemin(renk(x.kat)), () => [x.im ? h('i', {class: 'hks', 'aria-hidden': 'true'}, ik(IK[x.im])) : x.sim && sembol(x.sim), buyukS(x.buyuk()), x.m().filter(Boolean).map((m) => h('p', {}, m)), x.kutu && x.kutu().map((m) => h('p', {class: 'hku'}, m)), x.liste && liste(x.liste()), x.k && sutunlar(x.k), x.hf && hafta(x.hf), x.izgara && h('div', {class: 'hkg_', 'aria-hidden': 'true'}, o.gl.map((t, n) => h('i', {class: o.bosG.includes(t) ? 'bo' : '', st: {'--n': n}})))]];

  // Piyasa ekranları: fiyatlar, önemli gelişmeler ve öngörülerin sonucu
  const yzd = (o) => `${Math.abs(o) < 0.0005 ? '' : o > 0 ? '+' : '−'}%${Math.abs(o * 100).toLocaleString('tr-TR', {maximumFractionDigits: 1})}`;
  function piyasaE(q) {
    if (!q || !q.l.length) return []; const a = q.l[0], yon = (o) => o > 0 ? 'yükseldi' : 'düştü', sat = (l) => h('div', {class: 'hkk'}, l.map(([x, y], n) => h('div', {st: {'--n': n}}, h('span', {}, x), h('b', {}, y)))), ong = [...q.biten.map((x) => [x, x.tut ? 'Tuttu' : 'Tutmadı']), ...q.suren.map((x) => [x, x.tut ? 'Doğru yönde' : 'Ters yönde'])];
    const bek = !ong.length && q.ilk && q.ilk >= bugun() ? `Bir aylık öngörülerimizin ilk sonuçları ${gunAd(q.ilk)} günü belli olacak. Tutanları ve tutmayanları özetinizde göreceksiniz.` : null;
    return [
      ['Piyasada bu dönem', () => zemin(renk('kuyum')), () => [buyukS(Math.abs(a.o) < 0.0005 ? `${a.ad} değişmedi` : `${a.ad} ${yzd(Math.abs(a.o)).slice(1)} ${yon(a.o)}`), q.l.length > 1 && sat(q.l.slice(1).map((x) => [x.ad, yzd(x.o)])), q.kz != null && Math.abs(q.kz) >= 1 && h('p', {}, `Fiyat değişimleri birikiminize ${tl(Math.abs(q.kz))} TL ${q.kz > 0 ? 'kazandırdı' : 'kaybettirdi'}. Yeni alımlarınız buna dahil değildir.`), bek && h('p', {class: 'hkbk'}, bek)]],
      q.gl.length > 0 && ['Önemli gelişmeler', ana, () => [h('div', {class: 'hkn_ hkgl'}, q.gl.slice(0, innerHeight < 700 ? 3 : 4).map((x, n) => h('div', {st: {'--n': n}}, h('i', {'aria-hidden': 'true'}, ik(x.y > 0 ? 'M3 17l6-6 4 4 8-8M15 7h6v6' : x.y < 0 ? 'M3 7l6 6 4-4 8 8M15 17h6v-6' : 'M4 9h13M14 6l3 3-3 3M20 15H7M10 12l-3 3 3 3')), h('p', {}, h('b', {}, x.b), `${gunAd(x.t)}. ${x.m}`)))), h('p', {class: 'mut_ hksa'}, `Son güncelleme: ${q.saat}`)]],
      ong.length > 0 && ['Öngörülerimiz tuttu mu?', () => zemin(renk('fatura')), () => [buyukS(q.biten.length ? `${q.biten.length} öngörüden ${q.biten.filter((x) => x.tut).length || 'hiçbiri'} ${q.biten.some((x) => x.tut) ? 'tuttu' : 'tutmadı'}` : 'Sonuç bekleniyor'), sat(ong.map(([x, s_]) => [[x.ad, h('small', {}, `${x.y > 0 ? 'Artış' : 'Düşüş'} bekledik, ${yzd(x.o)}`)], s_])), h('p', {}, q.top ? `Bir aylık öngörülerimiz, süresi dolunca gerçekleşen fiyatla karşılaştırılır.${q.top > q.biten.length ? ` Dönem boyunca her gün verilen ${q.top} görüşün ${q.n} tanesi tuttu.` : ''}` : `Bir aylık öngörülerimiz sürüyor, ilk sonuçlar ${gunAd(q.suren[0].b)} günü belli olacak. Yukarıda dönem sonundaki durumu görüyorsunuz.`), h('p', {class: 'mut_ hksa'}, `Son güncelleme: ${q.saat}`)]],
    ].filter(Boolean);
  }

  function ac(donem) {
    const o = DN.olcu(donem), {v, al, kt} = o, d = $('#ogr'); if (!al.length) return; let i = 0;
    const ay = ayS(donem), k = AN.kiyas(donem + '|kat'), f = k.n ? k.toplam - k.ort : 0, sc = DN.secim(donem), nt = DN.notlar(donem), sr = DN.sonrakiAy(donem), tb = DN.tablo(donem), tip = DN.tip(donem), y = DN.yuk(donem), odeme = v.r.filter((x) => ['kredi', 'sabit'].includes(x.tur) || x.say > 1).length;
    const pay = [['Zorunlu ödemeler', tb.zor, 'var(--on)', 1], ['Günlük harcamalar', tb.gunluk, 'var(--on)', 0.5], tb.kalan > 0 && ['Geriye kalan', tb.kalan, 'var(--on)', 0.18]].filter((x) => x && x[1] > 0);
    const S_ = [
      ['', ana, () => [h('div', {class: 'hka', 'aria-hidden': 'true'}, kt.slice(0, 6).map((q, n) => h('i', {class: 'ob', st: {background: renk(q.ad), color: Tema.oku(renk(q.ad), Tema.s.koyu), '--n': n, width: [118, 92, 80, 66, 58, 48][n] + 'px', height: [118, 92, 80, 66, 58, 48][n] + 'px', left: [84, 6, 190, 18, 206, 136][n] + 'px', top: [48, 12, 0, 122, 104, 172][n] + 'px'}}, sim(q.ad)))), buyukS(`${ay} özetiniz`), h('p', {class: 'hkc_'}, DN.cumle(donem)), h('p', {class: 'mut_'}, `${gunAd(v.bas)} ile ${gunAd(v.bitis)} arasındaki ${kez(v.r)} işlem, ${o.yer.length} işyeri${odeme ? ` ve ${odeme} düzenli ödeme` : ''} incelendi.`)]],
      ['Bu dönem toplam', () => zemin(renk((kt[1] || kt[0]).ad)), () => [sayi(v.toplam), h('p', {}, v.maas ? tb.kalan >= 0 ? `Gelirinizin ${yuz(v.toplam / v.maas)} kadarını harcadınız, ${tl(tb.kalan)} TL kaldı.` : `Geliriniz ${tl(v.maas)} TL, harcamanız bunu ${tl(-tb.kalan)} TL aştı.` : `Günde ortalama ${tl(v.toplam / (o.gl.length || 1))} TL.`),
        h('div', {class: 'hkc', 'aria-hidden': 'true'}, pay.map((q, n) => h('i', {st: {background: q[2], opacity: q[3], flex: `${q[1]} 0 0`, '--n': n}}))), h('div', {class: 'hkj'}, pay.map((q) => h('div', {}, h('i', {'aria-hidden': 'true', st: {opacity: q[3]}}), h('span', {}, q[0]), h('b', {}, `${tl(q[1])} TL`)))), h('p', {}, `En büyük alan ${ad(kt[0].ad)}, ${tl(kt[0].t)} TL.`)]],
      k.n && !sc.some((x) => x.k) && ['Ortalamanıza göre', ana, () => [h('p', {}, k.n > 1 ? `Son ${k.n} ayda ortalama ${tl(k.ort)} TL harcadınız. Bu dönem` : `${ayS(k.es[0].d)} ayında ${tl(k.ort)} TL harcadınız. Bu dönem`), buyukS(Math.abs(f) < 1 ? 'aynı düzeyde' : `${tl(Math.abs(f))} TL ${f > 0 ? 'fazla' : 'az'}`), sutunlar(k)]],
      ...sc.map((x) => bulgu(x, o)),
      ...piyasaE(piyasa(v.bas, v.bitis)),
      nt.length > 0 && ['Bilmeniz gerekenler', ana, () => [h('div', {class: 'hkn_'}, nt.map((x, n) => h('div', {st: {'--n': n}}, h('i', {'aria-hidden': 'true'}, ik(IK[x.im])), h('p', {}, h('b', {}, x.b), x.m)))), h('p', {class: 'mut_ hksa'}, `Son güncelleme: bugün ${new Date().toLocaleTimeString('tr-TR', {hour: '2-digit', minute: '2-digit'})}`)]],
      sr && [`${sr.ay} ayına hazırlık`, () => zemin(renk('ulasim')), () => [sayi(sr.t), h('p', {}, sr.l.length ? `${sr.ay} ayında şimdiden belli olan ödemeleriniz.${Math.abs(sr.f) >= 1 ? ` Kredi, taksit ve sabit ödemeler bu aya göre ${tl(Math.abs(sr.f))} TL ${sr.f > 0 ? 'fazla' : 'az'}.` : ''}` : `${sr.ay} ayı için bekleyen bir ödemeniz yok.`), sr.l.length > 0 && h('div', {class: 'hkk'}, sr.l.map(([a, b], n) => h('div', {st: {'--n': n}}, h('span', {}, a), h('b', {}, `${tl(b)} TL`)))),
        sr.kalan != null && h('p', {}, sr.kalan > 0 ? `Gelirinizden bunlar çıkınca ${tl(sr.kalan)} TL kalıyor, günde yaklaşık ${tl(sr.gunluk)} TL.` : 'Belli olan ödemeler gelirinizin üzerinde.')]],
      ['Bu ayın karakteri', () => zemin(renk(tip[3])), () => [tip[4] ? h('i', {class: 'hks', 'aria-hidden': 'true'}, ik(IK[tip[4]])) : sembol(tip[3]), buyukS(tip[1]), h('p', {}, tip[2]())]],
      [`${ayAd(donem)}`, ana, () => { const kl = tb.kalan, bt = y.biten.reduce((a, x) => a + x.t, 0); return [h('div', {class: 'hkk'}, [['Toplam', `${tl(v.toplam)} TL`], k.n && Math.abs(f) >= 1 && ['Ortalamaya göre', `${tl(Math.abs(f))} TL ${f > 0 ? 'fazla' : 'az'}`], kl != null && [kl >= 0 ? 'Geriye kalan' : 'Gelir aşımı', `${tl(Math.abs(kl))} TL`], ['En büyük alan', ad(kt[0].ad)], bt > 0 && ['Bütçenizde kalacak', `ayda ${tl(bt)} TL`], ['Harcamasız gün', String(o.bosG.length)], ['Karakteri', tip[1]]].filter(Boolean).map(([a, b], n) => h('div', {st: {'--n': n}}, h('span', {}, a), h('b', {}, b)))), h('p', {}, v.maas ? kl >= 0 ? `Gelirinizin ${yuz(kl / v.maas)} kadarı harcanmadı.` : 'Harcamanız gelirinizi aştı.' : 'Aylık gelirinizi Ayarlar’dan eklerseniz geriye ne kaldığını da görürsünüz.')]; }],
    ].filter(Boolean);
    const bit = () => { d.close(); d.classList.remove('hky'); for (const k of ['--hz', '--hero', '--on', '--onmut', '--cam']) d.style.removeProperty(k); d.setAttribute('aria-label', 'Öğretici'); kilit(); ciz(); }, git = (n) => { const y = i + n; if (y >= S_.length) { bit(); return; } if (y >= 0) { i = y; yaz(); } };
    function yaz() {
      const [b, z, f] = S_[i]; for (const [a, y] of Object.entries({...Tema.s.v, ...z()})) d.style.setProperty(a, y);
      // Yarısını geçen kullanıcı özeti okumuş sayılır.
      if (i >= Math.floor(S_.length / 2)) { const o = oku(); if (o[donem] && !o[donem].okundu || !o[donem]) { o[donem] = {ilk: bugun(), ...o[donem], okundu: bugun()}; yazK(o); } }
      d.replaceChildren(h('div', {class: 'hkz s' + i % 4, 'aria-hidden': 'true'}, h('i'), h('i'), h('i')), h('div', {class: 'ous'}, h('div', {class: 'hkp', role: 'img', 'aria-label': `${i + 1} / ${S_.length}`}, S_.map((_, n) => h('i', {class: n <= i ? 'ac' : ''}))), h('button', {type: 'button', class: 'yu', 'aria-label': 'Özeti kapat', onclick: bit}, ik(IK.kapa))),
        h('div', {class: 'ogv hkv', onclick: (e) => git(e.clientX < innerWidth * 0.3 ? -1 : 1)}, b && h('h2', {}, b), f()),
        h('div', {class: 'oal'}, h('div', {class: 'cift iki'}, i > 0 ? h('button', {type: 'button', class: 'dug osa', onclick: () => git(-1)}, 'Geri') : null, h('button', {type: 'button', class: 'dug hkf', onclick: () => git(1)}, i === S_.length - 1 ? 'Bitir' : i ? 'Devam' : 'Başla'))));
    }
    let x0 = null; d.onpointerdown = (e) => { x0 = [e.clientX, e.clientY]; }; d.onpointerup = (e) => { if (x0 && Math.abs(e.clientX - x0[0]) > 55 && Math.abs(e.clientX - x0[0]) > 1.5 * Math.abs(e.clientY - x0[1])) { git(e.clientX < x0[0] ? 1 : -1); const dur = (q) => { q.stopPropagation(); q.preventDefault(); }; d.addEventListener('click', dur, {capture: true, once: true}); setTimeout(() => d.removeEventListener('click', dur, true), 60); } x0 = null; };
    d.oncancel = (e) => { e.preventDefault(); bit(); }; d.onclose = () => kilit(); d.classList.add('hky'); d.setAttribute('aria-label', 'Ay özeti'); d.onkeydown = (e) => { const y = {ArrowLeft: -1, ArrowRight: 1}[e.key]; if (y && d.classList.contains('hky')) git(y); };
    yaz(); if (!d.open) { kilit(true); d.tabIndex = -1; d.showModal(); d.focus(); }
  }
  // Ana ekrandaki giriş. Baloncuklar her dönem için bir kez canlanır; panel yeniden çizilince (görünüm, fiyat, kayıt) yerlerinde durur.
  const canlandi = new Set();
  const giris = (v) => {
    const kt = grupla(v.r.filter((x) => x.tutar > 0), (x) => x.kat).slice(0, 4), s_ = DN.secim(v.donem), ilk = !canlandi.has(v.donem); if (ilk && !document.documentElement.classList.contains('ac')) canlandi.add(v.donem);
    return h('button', {type: 'button', class: 'hgr' + (ilk ? '' : ' dur'), onclick: () => ac(v.donem)}, h('span', {}, h('b', {}, `${ayS(v.donem)} özetiniz hazır`), h('span', {}, s_.length ? DN.bas_(s_[0].kisa) + (s_.length > 1 ? `, ${s_.length - 1} konu daha` : '') : 'Ayın öne çıkanlarını izleyin')), h('span', {class: 'hgb', 'aria-hidden': 'true'}, kt.map((x, n) => h('i', {st: {background: renk(x.ad), color: Tema.s.koyu, '--n': n}}, sim(x.ad)))));
  };
  return {ac, giris, onde};
};
