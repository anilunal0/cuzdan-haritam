// Görünüm: birikimdeki varlıkları etkileyen gelişmeler, kurumların yayımladığı beklentiler ve fiyatın olası oynama aralığı.
// Veri gundem.json dosyasından gelir. Yatırım tavsiyesi değildir; al ya da sat önerisi üretmez.
window.Gundem = (c) => {
  'use strict';
  const {h, s, ik, IK, D, tl, yuz, gunAd, bugun, yerel, pencere, B, Fiyat, ciz, Tema} = c, K = 'cuzdan-gundem', ESKI = 8;
  let v = null; const gecerli = (j) => j && /^\d{4}-\d\d-\d\d \d\d:\d\d$/.test(j.t || '') && j.grup && Object.values(j.grup).every((x) => Array.isArray(x.etken));
  try { const j = JSON.parse(yerel.al(K)); if (gecerli(j)) v = j; } catch { /* önbellek yok */ }
  let sonBak = 0;
  function yukle() { if (Date.now() - sonBak < 30 * 60000) return; sonBak = Date.now(); fetch('gundem.json', {cache: 'no-store'}).then((r) => r.ok ? r.json() : null).then((j) => { if (!gecerli(j)) return; const yeni = !v || j.t !== v.t; v = j; if (yeni) { yerel.yaz(K, JSON.stringify(j)); kaydet(); ciz(); } }).catch(() => {}); }
  const gun = (t) => Math.round((Date.parse(bugun()) - Date.parse(t.slice(0, 10))) / 864e5), eski = () => !v || gun(v.t) > ESKI, tarih = (t) => gunAd(t.slice(0, 10)) + (t.slice(0, 4) !== bugun().slice(0, 4) ? ' ' + t.slice(0, 4) : '');
  const grupOf = (k) => B.ALTIN.has(k) || k === 'taki' ? 'altin' : ['gumus', 'usd', 'eur'].includes(k) ? k : null, ANA = {altin: 'gram', gumus: 'gumus', usd: 'usd', eur: 'eur'};
  // Etkenlerin ağırlıklı toplamı: küçük farklar "karışık" sayılır.
  const puan = (g) => v.grup[g].etken.reduce((a, x) => a + x.y * x.g, 0), yon = (g) => { const p = puan(g); return p >= 2 ? 1 : p <= -2 ? -1 : 0; };
  const YON = {1: ['şu an yukarı yönlü destek görüyor', 'yuk_', 'M6 15l6-6 6 6'], '-1': ['şu an aşağı yönlü baskı altında', 'dus__', 'M6 9l6 6 6-6'], 0: ['için nedenler dengede, yön belirsiz', 'krs', 'M5 12h14']};
  const KISA = {1: 'Yukarı destek', '-1': 'Aşağı baskı', 0: 'Belirsiz'};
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
  // Bugünkü fiyat 1 kabul edilir: [alt, orta, üst]. Altın ve gümüşte bant piyasanın kendi oynaklık göstergesinden,
  // euroda banka tahminlerinden gelir. Orta çizgi: dünya fiyatı aynı kalır, dolar/TL ankette beklendiği gibi artar.
  function oran(g, ay) {
    const x = v.grup[g], q = v.kur; if (!q || !(q.simdi > 0) || !(q.on2 > 0)) return null; const t = ay / 12, o = (q.on2 / q.simdi) ** t;
    if (x.oynak) { const e = Math.exp(x.oynak.v / 100 * Math.sqrt(t)); return [o / e, o, o * e]; }
    if (g === 'usd') return [o, o, o];
    const b = x.beklenti; return b ? [(b.alt / b.simdi) ** t * o, o, (b.ust / b.simdi) ** t * o] : null;
  }
  const isa = (o) => { const n = Math.round((o - 1) * 100); return n ? (n > 0 ? '+' : '−') + '%' + Math.abs(n) : '%0'; };
  const VADE = [[1, '1 ay'], [3, '3 ay'], [12, '1 yıl']]; let vade = 12;
  function grafik(g) {
    if (gun(v.t) > 45 || !oran(g, 12)) return null;
    const x = v.grup[g], f = Fiyat.al(ANA[g]), taban = f && f.al, tek = g === 'usd', metal = !!x.oynak, W = 340, H = 214, SAG = 46, UST = 14, ALT = 26, kap = h('section', {class: 'bol ggk'});
    const fiy = (o) => taban ? (taban * o < 1000 ? ham2(taban * o) : tl(taban * o)) + ' TL' : '';
    const cizG = () => {
      const N = 60, P = Array.from({length: N + 1}, (_, i) => oran(g, vade * i / N)), son = P[N], bk = metal && vade === 12 && x.beklenti ? [x.beklenti.alt, x.beklenti.ust].map((n) => n / x.beklenti.simdi * son[1]) : null;
      let enk = Math.min(1, ...P.map((a) => a[0])), enb = Math.max(1, ...P.map((a) => a[2]), ...(bk || [])); const pay = (enb - enk) * 0.09 || 0.01; enk -= pay; enb += pay;
      const X = (i) => 6 + i / N * (W - SAG - 6), Y = (o) => UST + (enb - o) / (enb - enk) * (H - UST - ALT), yol = (j) => P.map((a, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)} ${Y(a[j]).toFixed(1)}`).join(''), bant = yol(2) + [...P].reverse().map((a, i) => `L${X(N - i).toFixed(1)} ${Y(a[0]).toFixed(1)}`).join('') + 'Z';
      const y0 = Y(1), aralik_ = (enb - enk) * 100, adim = [1, 2, 5, 10, 20, 50, 100].find((a) => aralik_ / a <= 5) || 100, izg = []; for (let n = Math.ceil((enk - 1) * 100 / adim) * adim; n <= (enb - 1) * 100; n += adim) izg.push(n);
      const im = s('g', {class: 'gim'}), oku = h('div', {class: 'gok', 'aria-live': 'polite'});
      const yaz = (i) => {
        const a = P[i], t = new Date(Date.parse(bugun()) + vade * 30.4375 * i / N * 864e5).toISOString().slice(0, 10), k = (b, o, sn) => h('div', {class: sn}, h('span', {}, b), h('b', {}, isa(o)), taban && h('small', {}, fiy(o)));
        oku.replaceChildren(h('p', {class: 'mut kk'}, i === N ? `${VADE.find((y) => y[0] === vade)[1]} sonra` : tarih(t)), tek ? h('div', {class: 'gou tek'}, k('Ankette beklenen', a[1], 'orta')) : h('div', {class: 'gou'}, k(metal ? 'Düşerse' : 'Düşük tahmin', a[0], a[0] < 0.995 ? 'asa' : 'orta'), k('Ortada', a[1], 'orta'), k(metal ? 'Yükselirse' : 'Yüksek tahmin', a[2], a[2] > 1.005 ? 'cik' : 'orta')));
        im.replaceChildren(s('line', {x1: X(i), x2: X(i), y1: UST, y2: H - ALT}), ...(tek ? [1] : [0, 1, 2]).map((j) => s('circle', {cx: X(i), cy: Y(a[j]), r: 4.5})));
      };
      const svg = s('svg', {viewBox: `0 0 ${W} ${H}`, class: 'ggr', role: 'img', 'aria-label': `${x.birim} bugüne göre ${tek ? isa(son[1]) : `${isa(son[0])} ile ${isa(son[2])} arasında`} olabilir`},
        s('defs', {}, s('clipPath', {id: 'gust'}, s('rect', {x: 0, y: 0, width: W, height: Math.max(0, y0)})), s('clipPath', {id: 'galt'}, s('rect', {x: 0, y: y0, width: W, height: Math.max(0, H - y0)}))),
        ...izg.map((n) => s('g', {class: n ? 'giz' : 'giz sfr'}, s('line', {x1: 6, x2: W - SAG, y1: Y(1 + n / 100), y2: Y(1 + n / 100)}), s('text', {x: W - SAG + 8, y: Y(1 + n / 100) + 4}, n ? isa(1 + n / 100) : 'Bugün'))),
        !tek && s('path', {d: bant, class: 'gyk', 'clip-path': 'url(#gust)'}), !tek && s('path', {d: bant, class: 'gas', 'clip-path': 'url(#galt)'}), s('path', {d: yol(1), class: tek ? 'gorta kalin' : 'gorta'}),
        bk && s('line', {x1: X(N) - 4, x2: X(N) - 4, y1: Y(bk[0]), y2: Y(bk[1]), class: 'gbn'}),
        s('text', {x: 6, y: H - 6, class: 'gtr'}, 'Bugün'), s('text', {x: W - SAG, y: H - 6, class: 'gtr', 'text-anchor': 'end'}, VADE.find((y) => y[0] === vade)[1] + ' sonra'), im);
      const tut = (e) => { const r = svg.getBoundingClientRect(), i = Math.round(((e.clientX - r.left) / r.width * W - 6) / (W - SAG - 6) * N); yaz(Math.max(0, Math.min(N, i))); };
      svg.addEventListener('pointerdown', (e) => { try { svg.setPointerCapture(e.pointerId); } catch { /* yok */ } tut(e); }); svg.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' || e.buttons) tut(e); }); svg.addEventListener('pointerleave', () => yaz(N)); yaz(N);
      const art = Math.round((son[1] - 1) * 100);
      kap.replaceChildren(h('h3', {}, `${x.birim} ne kadar değişebilir?`), h('div', {class: 'hap duz'}, VADE.map(([n, b]) => h('button', {type: 'button', 'aria-pressed': String(n === vade), onclick: () => { vade = n; cizG(); }}, b))),
        taban ? h('p', {class: 'mut kk'}, `Bugünkü fiyat ${fiy(1)}. Sıfır çizgisi bugünü gösterir.`) : h('p', {class: 'mut kk'}, 'Sıfır çizgisi bugünkü fiyatı gösterir.'), oku, svg,
        h('div', {class: 'gbl kk'}, !tek && h('span', {}, h('i', {class: 'gly'}), 'Olası aralık'), h('span', {}, h('i', {class: 'glo'}), tek ? 'Ankette beklenen' : 'Dünya fiyatı aynı kalırsa'), bk && h('span', {}, h('i', {class: 'gbr'}), `Bankaların tahmini ${isa(bk[0])} ile ${isa(bk[1])}`)),
        h('p', {}, metal ? `Dünya fiyatı hiç değişmese bile, doların TL karşısında beklenen artışı ${x.birim.toLocaleLowerCase('tr')} fiyatını yaklaşık %${art} yükseltir. Asıl belirsizlik dünya fiyatında: kabaca üç olasılıktan ikisi renkli alanda kalır, biri daha fazla düşer ya da yükselir.` : tek ? `Uzmanların ortak beklentisi doların ${VADE.find((y) => y[0] === vade)[1]} içinde yaklaşık %${art} artması. Gerçekleşen bundan az ya da çok olabilir.` : 'Renkli alan, bankaların euro/dolar tahminleri ile doların TL karşısında beklenen artışını birleştirir. Gerçekleşen bunun dışında kalabilir.'));
    };
    cizG(); return kap;
  }
  function terazi(x) {
    const a = x.etken.reduce((t, e) => t + (e.y < 0 ? e.g : 0), 0), u = x.etken.reduce((t, e) => t + (e.y > 0 ? e.g : 0), 0), o = a + u ? Math.max(8, Math.min(92, a / (a + u) * 100)) : 50;
    return h('div', {class: 'gtz', role: 'img', 'aria-label': `Aşağı çeken nedenlerin payı yüzde ${Math.round(o)}`}, h('div', {class: 'gtb'}, h('span', {}, 'Aşağı çekenler'), h('span', {}, 'Yukarı itenler')), h('div', {class: 'gtc'}, h('i', {class: 'dus__', st: {width: o + '%'}}), h('i', {class: 'yuk_'})));
  }
  function bek(b) {
    const enb = Math.max(b.ust, b.simdi) * 1.04, enk = Math.min(b.alt, b.simdi) * 0.96, X = (n) => (n - enk) / (enb - enk) * 100, tek = b.alt === b.ust;
    return h('div', {class: 'gbk'}, h('b', {}, b.b), h('div', {class: 'gba', role: 'img', 'aria-label': `Şimdi ${ham2(b.simdi)}, beklenti ${ham2(b.alt)}${tek ? '' : ` ile ${ham2(b.ust)} arası`} ${b.br}`}, h('i', {class: 'gbr', st: {left: X(b.alt) + '%', width: tek ? '10px' : X(b.ust) - X(b.alt) + '%'}}), h('i', {class: 'gbs', st: {left: X(b.simdi) + '%'}})),
      h('div', {class: 'gbl kk'}, h('span', {}, h('i', {class: 'gbs'}), `Şimdi ${ham2(b.simdi)} ${b.br}`), h('span', {}, h('i', {class: 'gbr'}), `Beklenti ${ham2(b.alt)}${tek ? '' : '–' + ham2(b.ust)} ${b.br}`)), h('p', {class: 'mut kk'}, b.m, ' ', kay(b.k), `, ${tarih(b.t)}`));
  }
  function ac(sec) {
    const p = B.portfoy(), l = elde(p), hep = Object.keys(v.grup), g = sec && v.grup[sec] ? sec : l[0], x = v.grup[g], es = eski(), y = yon(g), ar = aralik(p), sira = [...x.etken].sort((a, b) => b.g - a.g);
    const blk = (b, z) => z.length > 0 && h('section', {class: 'bol gnd_'}, h('h3', {}, b), z.map((e) => h('details', {class: 'get'}, h('summary', {}, ok(e.y), h('span', {class: 'gmt'}, h('b', {}, e.b), e.z && h('span', {class: 'gzn'}, e.z.map((n, k) => h('span', {}, k > 0 && h('i', {'aria-hidden': 'true'}, '→ '), n)))), ik('M6 9l6 6 6-6')), h('p', {}, e.a), h('p', {class: 'mut kk'}, 'Kaynak: ', kay(e.k), `, ${tarih(e.t)}`))));
    const ol = olgun(), olay = (v.olay || []).filter((o) => o.t >= bugun() && o.e.includes(g)).slice(0, 3);
    pencere([h('h2', {}, 'Görünüm'), h('span', {}, `Güncelleme ${tarih(v.t)}`)], [
      h('div', {class: 'hap duz'}, [...l, ...hep.filter((a) => !l.includes(a))].map((a) => h('button', {type: 'button', 'aria-pressed': String(a === g), onclick: () => ac(a)}, v.grup[a].ad))),
      h('div', {class: 'kutu'}, es ? h('b', {}, `Bu bilgiler ${gun(v.t)} gün önceye ait, yön gösterilmiyor.`) : h('div', {class: 'gbs_'}, ok(y), h('b', {}, `${x.ad} ${YON[y][0]}`)), h('p', {}, x.ozet), !es && terazi(x)),
      grafik(g),
      blk('Neden düşebilir?', sira.filter((e) => e.y < 0)), blk('Neden artabilir?', sira.filter((e) => e.y > 0)), blk('İki yöne de itebilir', sira.filter((e) => !e.y)),
      h('details', {class: 'gdt'}, h('summary', {}, h('b', {}, 'Ayrıntılar'), ik('M6 9l6 6 6-6')),
        x.beklenti && h('section', {class: 'bol'}, h('h3', {}, 'Kurumların beklentisi'), bek(x.beklenti), x.karne && h('p', {class: 'kk gkn'}, h('b', {}, 'Tahminler tutmayabilir. '), x.karne.m, ' ', kay(x.karne.k))),
        ar && h('section', {class: 'bol'}, h('h3', {}, 'Birikiminiz bir ayda ne kadar oynayabilir?'), h('div', {class: 'kutu'}, h('div', {class: 'gra', role: 'img', 'aria-label': `Olası aralık ${tl(ar.de - ar.s)} ile ${tl(ar.de + ar.s)} TL`}, h('span', {}, h('b', {}, tl(ar.de - ar.s)), h('small', {}, 'TL')), h('span', {class: 'gro'}, h('b', {}, tl(ar.de)), h('small', {}, 'bugün')), h('span', {}, h('b', {}, tl(ar.de + ar.s)), h('small', {}, 'TL')), h('i', {'aria-hidden': 'true'})), h('p', {class: 'mut kk'}, `Kabaca üç olasılıktan ikisi bu aralıkta kalır. Yalnız altın ve gümüş oynaklığına dayanır${ar.kap < 0.99 ? ', dövizdeki oynamayı içermez' : ''}.`))),
        olay.length > 0 && h('section', {class: 'bol'}, h('h3', {}, 'Yaklaşan tarihler'), h('dl', {class: 'bil'}, olay.map((o) => h('div', {}, h('dt', {}, o.b), h('dd', {}, tarih(o.t)))))),
        ol.t > 0 && h('section', {class: 'bol'}, h('h3', {}, 'Bu bölümün karnesi'), h('p', {}, `Yön etiketlerinin ${ol.t} denemeden ${ol.n} tanesi 30 gün sonra tuttu.`)),
        h('section', {class: 'bol'}, h('h3', {}, 'Grafik nasıl hesaplanır?'), h('p', {class: 'mut kk'}, x.oynak ? ['Renkli alan, piyasanın kendi oynaklık göstergesinden gelir (', kay(x.oynak.k), `, yıllık %${ham2(x.oynak.v)}). Orta çizgi TCMB anketindeki dolar beklentisini kullanır. Kurdaki ani sıçramalar hesaba girmez.`] : 'TCMB anketindeki 12 ay sonrası dolar beklentisi aylara eşit oranda dağıtılır. Kurdaki ani sıçramalar hesaba girmez.'))),
      h('p', {class: 'mut kk'}, 'Yatırım tavsiyesi değildir. Grafik kesin tahmin değil, olası aralıktır; beklenmedik bir gelişme hepsini değiştirebilir.')]);
  }
  addEventListener('fiyat', () => { if (v) { kaydet(); } });
  return {kart, ac, yukle, degisen, veri: () => v};
};
