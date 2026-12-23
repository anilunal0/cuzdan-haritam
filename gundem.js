// Görünüm: birikimdeki varlıkları etkileyen gelişmeler, kurumların yayımladığı beklentiler ve fiyatın olası oynama aralığı.
// Veri gundem.json dosyasından gelir. Yatırım tavsiyesi değildir; al ya da sat önerisi üretmez.
window.Gundem = (c) => {
  'use strict';
  const {h, ik, IK, D, tl, yuz, gunAd, bugun, yerel, pencere, B, Fiyat, ciz, Tema} = c, K = 'cuzdan-gundem', ESKI = 8;
  let v = null; const gecerli = (j) => j && /^\d{4}-\d\d-\d\d \d\d:\d\d$/.test(j.t || '') && j.grup && Object.values(j.grup).every((x) => Array.isArray(x.etken));
  try { const j = JSON.parse(yerel.al(K)); if (gecerli(j)) v = j; } catch { /* önbellek yok */ }
  let sonBak = 0;
  function yukle() { if (Date.now() - sonBak < 30 * 60000) return; sonBak = Date.now(); fetch('gundem.json', {cache: 'no-store'}).then((r) => r.ok ? r.json() : null).then((j) => { if (!gecerli(j)) return; const yeni = !v || j.t !== v.t; v = j; if (yeni) { yerel.yaz(K, JSON.stringify(j)); kaydet(); ciz(); } }).catch(() => {}); }
  const gun = (t) => Math.round((Date.parse(bugun()) - Date.parse(t.slice(0, 10))) / 864e5), eski = () => !v || gun(v.t) > ESKI, tarih = (t) => gunAd(t.slice(0, 10)) + (t.slice(0, 4) !== bugun().slice(0, 4) ? ' ' + t.slice(0, 4) : '');
  const grupOf = (k) => B.ALTIN.has(k) || k === 'taki' ? 'altin' : ['gumus', 'usd', 'eur'].includes(k) ? k : null, ANA = {altin: 'gram', gumus: 'gumus', usd: 'usd', eur: 'eur'};
  // Etkenlerin ağırlıklı toplamı: küçük farklar "karışık" sayılır.
  const puan = (g) => v.grup[g].etken.reduce((a, x) => a + x.y * x.g, 0), yon = (g) => { const p = puan(g); return p >= 2 ? 1 : p <= -2 ? -1 : 0; };
  const YON = {1: ['Yakın dönemde yükseltici etkenler ağır basıyor', 'yuk_', 'M6 15l6-6 6 6'], '-1': ['Yakın dönemde düşürücü etkenler ağır basıyor', 'dus__', 'M6 9l6 6 6-6'], 0: ['Yakın dönem için etkenler karışık', 'krs', 'M5 12h14']};
  const KISA = {1: 'Yükseltici baskın', '-1': 'Düşürücü baskın', 0: 'Karışık'};
  const ok = (y) => h('i', {class: 'gyo ' + YON[y][1], 'aria-hidden': 'true'}, ik(YON[y][2])), kay = (k) => h('a', {href: k.u, target: '_blank', rel: 'noopener noreferrer'}, k.ad);
  const ham2 = (n) => n.toLocaleString('tr-TR', {maximumFractionDigits: n < 10 ? 4 : n < 100 ? 2 : 0});

  // Etiketlerin karnesi: her yeni görünümdeki yön ve fiyat saklanır, 30 gün sonra gerçekleşenle karşılaştırılır.
  const KA = 'cuzdan-gundem-karne'; const kayit = () => { try { return JSON.parse(yerel.al(KA)) || []; } catch { return []; } };
  function kaydet() { if (!v || eski()) return; const l = kayit(), g = v.t.slice(0, 10); if (l.some((x) => x.t === g)) return; const f = {}; for (const [a, k] of Object.entries(ANA)) { const p = Fiyat.al(k); if (v.grup[a] && p) f[a] = [yon(a), p.al]; } if (Object.keys(f).length) yerel.yaz(KA, JSON.stringify([...l, {t: g, f}].slice(-120))); }
  function olgun() { const l = kayit(); let d = false; for (const x of l) { if (x.s || gun(x.t) < 30) continue; if (gun(x.t) > 45) { x.s = {}; d = true; continue; } const s = {}; for (const [a, [, p]] of Object.entries(x.f)) { const n = Fiyat.al(ANA[a]); if (n) s[a] = n.al / p - 1; } if (Object.keys(s).length) { x.s = s; d = true; } } if (d) yerel.yaz(KA, JSON.stringify(l)); let n = 0, t = 0; for (const x of l) for (const [a, o] of Object.entries(x.s || {})) if (x.f[a][0]) { t++; if (Math.sign(o) === x.f[a][0]) n++; } return {n, t}; }

  // Son güncellemede yönü değişen, elde bulunan varlıklar (bildirim için)
  function degisen(p) { if (!v || eski()) return []; const l = kayit(), b = l[l.length - 1], a = l[l.length - 2]; if (!a || !b) return []; return elde(p).filter((g) => p.acik.length && a.f[g] && b.f[g] && a.f[g][0] !== b.f[g][0]).map((g) => ({g, t: b.t, ad: v.grup[g].ad, yon: b.f[g][0], ozet: v.grup[g].ozet})); }
  // Bir aylık olası oynama: piyasanın kendi oynaklık göstergesinden. Yön içermez.
  function aralik(p) {
    let de = 0, s = 0, kap = 0; for (const x of p.acik) { if (!(x.deger > 0)) continue; const g = grupOf(x.k), o = g && v.grup[g] && v.grup[g].oynak; de += x.deger; if (o) { s += x.deger * o.v / 100 / Math.sqrt(12); kap += x.deger; } } return de > 0 && kap / de > 0.2 ? {de, s, kap: kap / de} : null;
  }
  const elde = (p) => { const l = [...new Set(p.acik.map((x) => grupOf(x.k)).filter((g) => g && v.grup[g]))]; return l.length ? l : Object.keys(v.grup); };

  function kart(p) {
    yukle(); if (!v) return null; const l = elde(p), es = eski();
    return h('section', {class: 'bol'}, h('h2', {}, 'Görünüm'), h('button', {type: 'button', class: 'kutu gnd', onclick: () => ac()}, es ? h('p', {class: 'mut'}, `Gündem verisi ${tarih(v.t)} tarihinden kalma. Yön bilgisi gösterilmiyor.`) : l.map((g) => h('span', {class: 'gns'}, ok(yon(g)), h('b', {}, v.grup[g].ad), h('span', {class: 'mut kk'}, KISA[yon(g)]))), h('span', {class: 'gna kk'}, h('span', {class: 'mut'}, `Güncelleme ${tarih(v.t)}`), h('b', {}, 'Nedenleri gör'))));
  }
  function bek(b) {
    const enb = Math.max(b.ust, b.simdi) * 1.04, enk = Math.min(b.alt, b.simdi) * 0.96, X = (n) => (n - enk) / (enb - enk) * 100, tek = b.alt === b.ust;
    return h('div', {class: 'gbk'}, h('b', {}, b.b), h('div', {class: 'gba', role: 'img', 'aria-label': `Şimdi ${ham2(b.simdi)}, beklenti ${ham2(b.alt)}${tek ? '' : ` ile ${ham2(b.ust)} arası`} ${b.br}`}, h('i', {class: 'gbr', st: {left: X(b.alt) + '%', width: tek ? '10px' : X(b.ust) - X(b.alt) + '%'}}), h('i', {class: 'gbs', st: {left: X(b.simdi) + '%'}})),
      h('div', {class: 'gbl kk'}, h('span', {}, h('i', {class: 'gbs'}), `Şimdi ${ham2(b.simdi)} ${b.br}`), h('span', {}, h('i', {class: 'gbr'}), `Beklenti ${ham2(b.alt)}${tek ? '' : '–' + ham2(b.ust)} ${b.br}`)), h('p', {class: 'mut kk'}, b.m, ' ', kay(b.k), `, ${tarih(b.t)}`));
  }
  function ac(sec) {
    const p = B.portfoy(), l = elde(p), hep = Object.keys(v.grup), g = sec && v.grup[sec] ? sec : l[0], x = v.grup[g], es = eski(), y = yon(g), ar = aralik(p), sira = [...x.etken].sort((a, b) => b.g - a.g), blk = (b, z) => z.length > 0 && h('div', {class: 'bol'}, h('h3', {}, b), z.map((e) => h('details', {class: 'get'}, h('summary', {}, ok(e.y), h('b', {}, e.b), h('span', {class: 'ggc', role: 'img', 'aria-label': `Etki gücü 3 üzerinden ${e.g}`}, [1, 2, 3].map((n) => h('i', {class: n <= e.g ? 'ac' : ''})))), h('p', {}, e.a), h('p', {class: 'mut kk'}, kay(e.k), `, ${tarih(e.t)}`))));
    const ol = olgun(), ek = new Set(x.etken.map((e) => e.y)), olay = (v.olay || []).filter((o) => o.t >= bugun() && o.e.includes(g)).slice(0, 3);
    pencere([h('h2', {}, 'Görünüm'), h('span', {}, `Güncelleme ${tarih(v.t)}`)], [
      h('div', {class: 'hap duz'}, [...l, ...hep.filter((a) => !l.includes(a))].map((a) => h('button', {type: 'button', 'aria-pressed': String(a === g), onclick: () => ac(a)}, v.grup[a].ad))),
      h('div', {class: 'kutu'}, es ? h('b', {}, `Bu bilgiler ${gun(v.t)} gün önceye ait, yön etiketi gösterilmiyor.`) : h('div', {class: 'gbs_'}, ok(y), h('b', {}, YON[y][0])), h('p', {}, x.ozet)),
      blk('Düşürücü etkenler', sira.filter((e) => e.y < 0)), blk('Yükseltici etkenler', sira.filter((e) => e.y > 0)), ek.has(0) && blk('İki yönlü', sira.filter((e) => !e.y)),
      x.beklenti && h('section', {class: 'bol'}, h('h3', {}, 'Kurumların beklentisi'), bek(x.beklenti), x.karne && h('p', {class: 'kk gkn'}, h('b', {}, 'Tahminler tutmayabilir. '), x.karne.m, ' ', kay(x.karne.k))),
      ar && h('section', {class: 'bol'}, h('h3', {}, 'Birikiminiz bir ayda ne kadar oynayabilir?'), h('div', {class: 'kutu'}, h('div', {class: 'gra', role: 'img', 'aria-label': `Olası aralık ${tl(ar.de - ar.s)} ile ${tl(ar.de + ar.s)} TL`}, h('span', {}, h('b', {}, tl(ar.de - ar.s)), h('small', {}, 'TL')), h('span', {class: 'gro'}, h('b', {}, tl(ar.de)), h('small', {}, 'bugün')), h('span', {}, h('b', {}, tl(ar.de + ar.s)), h('small', {}, 'TL')), h('i', {'aria-hidden': 'true'})), h('p', {class: 'mut kk'}, `Kabaca üç olasılıktan ikisi bu aralıkta kalır, biri dışına çıkar. Hesap altın ve gümüş oynaklık göstergelerine dayanır, yön söylemez${ar.kap < 0.99 ? ' ve dövizdeki oynamayı içermez' : ''}.`))),
      olay.length > 0 && h('section', {class: 'bol'}, h('h3', {}, 'Yaklaşan tarihler'), h('dl', {class: 'bil'}, olay.map((o) => h('div', {}, h('dt', {}, o.b), h('dd', {}, tarih(o.t)))))),
      ol.t > 0 && h('section', {class: 'bol'}, h('h3', {}, 'Bu bölümün karnesi'), h('p', {}, `Yön etiketlerinin ${ol.t} denemeden ${ol.n} tanesi 30 gün sonra tuttu.`)),
      h('p', {class: 'mut kk'}, 'Yatırım tavsiyesi değildir. Etiket, etkenlerin ağırlığını toplar; fiyatın ne yapacağını bilmez ve beklenmedik bir gelişme hepsini değiştirebilir.')]);
  }
  addEventListener('fiyat', () => { if (v) { kaydet(); } });
  return {kart, ac, yukle, degisen, veri: () => v};
};
