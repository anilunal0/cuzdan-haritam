// Görünüm: gün, ay ve yıl için tek bir genel görüş. Dört göstergeden hesaplanır: fiyatın gidişatı (canlı), haberler, yorumcular ve
// kurumlar, geçmişte benzer durumlar. Haber ve yorumlar gundem.json'dan gelir. Yatırım tavsiyesi değildir; al ya da sat önerisi üretmez.
window.Gundem = (c) => {
  'use strict';
  const {h, s, ik, tl, gunAd, bugun, yerel, pencere, B, Fiyat, ciz} = c, K = 'cuzdan-gorus', PY = window.Piyasa({yerel, bugun, Fiyat, duyur: () => { kaydet(); ciz(); tazele(); }});
  let v = null; const gecerli = (j) => j && /^\d{4}-\d\d-\d\d \d\d:\d\d$/.test(j.t || '') && j.emsal && j.grup && Object.values(j.grup).every((x) => Array.isArray(x.etken) && x.gorus && x.uzman);
  try { const j = JSON.parse(yerel.al(K)); if (gecerli(j)) v = j; } catch { /* önbellek yok */ }
  try { for (const x of ['cuzdan-gundem', 'cuzdan-gundem-karne']) localStorage.removeItem(x); } catch { /* eski sürümün kayıtları */ }
  let sonBak = 0;
  function yukle() { PY.yukle(); if (Date.now() - sonBak < 30 * 60000) return; sonBak = Date.now(); fetch('gundem.json', {cache: 'no-store'}).then((r) => r.ok ? r.json() : null).then((j) => { if (!gecerli(j)) return; const yeni = !v || j.t !== v.t; v = j; if (yeni) { yerel.yaz(K, JSON.stringify(j)); kaydet(); ciz(); tazele(); } }).catch(() => {}); }
  const gun = (t) => Math.round((Date.parse(bugun()) - Date.parse(t.slice(0, 10))) / 864e5), tarih = (t) => gunAd(t.slice(0, 10)) + (t.slice(0, 4) !== bugun().slice(0, 4) ? ' ' + t.slice(0, 4) : '');
  const grupOf = (k) => B.ALTIN.has(k) || k === 'taki' ? 'altin' : ['gumus', 'usd', 'eur'].includes(k) ? k : null, ANA = {altin: 'gram', gumus: 'gumus', usd: 'usd', eur: 'eur'};
  const VD = {gun: ['Gün', 0, 'yarına kadar', 3], ay: ['Ay', 1, 'önümüzdeki bir ayda', 10], yil: ['Yıl', 2, 'önümüzdeki bir yılda', 45]}, vdOku = yerel.al('cuzdan-gorus-vade'); let vd = VD[vdOku] ? vdOku : 'ay';
  const YON = {1: ['Artış ağır basıyor', 'yuk_', 'M3 17l6-6 4 4 8-8M15 7h6v6', 'Artış'], '-1': ['Düşüş ağır basıyor', 'dus__', 'M3 7l6 6 4-4 8 8M15 17h6v-6', 'Düşüş'], 0: ['Yön belirsiz', 'krs', 'M4 9h13M14 6l3 3-3 3M20 15H7M10 12l-3 3 3 3', 'Belirsiz']};
  const SIM = {
    gidis: 'M7 4v3M7 15v5M5 7h4v8H5zM17 3v5M17 14v5M15 8h4v6h-4z', haber: 'M4 5h13v14H6a2 2 0 0 1-2-2zM17 9h3v8a2 2 0 0 1-2 2M7.5 9h6M7.5 12.5h6M7.5 16h3.5', uzman: 'M4 5h16v11H10l-5 4v-4H4zM8 9h8M8 12h5', gecmis: 'M3.6 12a8.4 8.4 0 1 0 2.5-6L3.6 8.4M3.6 4v4.4H8M12 7.5V12l3 2',
    faiz: 'M18 6L6 18M8 5.6a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4zM16 14a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4z', banka: 'M4 9.5L12 4l8 5.5zM6 10v7M10 10v7M14 10v7M18 10v7M4 20h16', dunya: 'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17zM3.5 12h17M12 3.5c5 5 5 12 0 17M12 3.5c-5 5-5 12 0 17', fabrika: 'M4 20V10l5 3v-3l5 3V5h4l2 15zM8 16.5h.01M12 16.5h.01M16 16.5h.01',
    para: 'M4 8h13M14 5l3 3-3 3M20 16H7M10 13l-3 3 3 3', ucret: 'M4 7h14a2 2 0 0 1 2 2v9H4zM4 7l11-3v3M15.5 13h.01', petrol: 'M12 3.5c3.6 4.3 5.5 7 5.5 10a5.5 5.5 0 0 1-11 0c0-3 1.9-5.7 5.5-10zM9.5 14a2.5 2.5 0 0 0 2.5 2.5', altin: 'M6 17l1.5-5h9l1.5 5zM9 12l1.2-4h3.6L15 12M3.5 20h17',
    denge: 'M12 4v16M7 20h10M5 7h14M5 7l-2.5 6h5zM19 7l-2.5 6h5z', takvim: 'M4 6h16v14H4zM4 11h16M8 3v4M16 3v4', pasta: 'M12 3.5a8.5 8.5 0 1 0 8.5 8.5H12zM15.5 3.5a8.5 8.5 0 0 1 5 5h-5z', dalga: 'M3 12h4l2.5-6 5 12 2.5-6h4', makas: 'M4 8h16M4 16h16M9 5L4 8l5 3M15 13l5 3-5 3', kalkan: 'M12 3l7.5 3v5.5c0 4.5-3.2 7.6-7.5 9.5-4.3-1.9-7.5-5-7.5-9.5V6zM9 12l2.2 2.2L15.2 10', ok: 'M6 9l6 6 6-6'};
  const oklu = (y, k) => h('i', {class: 'gyo gxo ' + YON[y][1] + (k ? ' ' + k : ''), 'aria-hidden': 'true'}, ik(YON[y][2])), sim = (k) => h('i', {class: 'gxi', 'aria-hidden': 'true'}, ik(SIM[k])), kay = (k) => [].concat(k).flatMap((x, i) => [i > 0 && ', ', h('a', {href: x.u, target: '_blank', rel: 'noopener noreferrer'}, x.ad)]);
  const ARMA = {altin: 'Au', gumus: 'Ag', usd: '$', eur: '€'}, arma = (g) => h('i', {class: 'gxa a-' + g, 'aria-hidden': 'true'}, ARMA[g]), etiket = (y) => h('span', {class: 'gxe ' + YON[y][1]}, ik(YON[y][2]), YON[y][3]);
  const ham2 = (n) => n.toLocaleString('tr-TR', {maximumFractionDigits: n < 10 ? 4 : n < 100 ? 2 : 0}), yz = (o, b = 1) => { const n = Math.round(Math.abs(o) * 100 * 10 ** b) / 10 ** b; return (n ? o > 0 ? '+' : '−\u2060' : '') + '%' + n.toLocaleString('tr-TR', {maximumFractionDigits: b}); }, fiy = (n) => (n < 1000 ? ham2(n) : ham2(Math.round(n))) + ' TL', isk = (n) => (n > 0 ? '+' : n < 0 ? '−' : '') + tl(Math.abs(n)) + ' TL';
  const sik = (n) => Math.max(-1, Math.min(1, n)), renkS = (o) => o > 0.0005 ? 'art' : o < -0.0005 ? 'aza' : '';

  // ——— Genel görüş: dört göstergenin ağırlıklı ortalaması (−1 düşüş, +1 artış)
  const AG = {gun: {gidis: 0.25, haber: 0.45, uzman: 0.3}, ay: {gidis: 0.2, haber: 0.35, uzman: 0.25, gecmis: 0.2}, yil: {gidis: 0.1, haber: 0.35, uzman: 0.35, gecmis: 0.2}};
  const taze = (d) => v && gun(v.t) <= VD[d][3], AD = {gidis: 'Fiyatın gidişatı', haber: 'Haberler ve gelişmeler', uzman: 'Yorumcular ve kurumlar', gecmis: 'Geçmişte benzer durumlar'};
  function gidis(g, d) {
    const r = PY.seri(g); if (!r) return null; const o = PY.oynama(g), son = r[r.length - 1].p, ort = (n) => { const l = r.slice(-n); return l.reduce((a, x) => a + x.p, 0) / l.length; }, z = (n, i) => sik((PY.deg(g, n) || 0) / (o * Math.sqrt(i) * 1.5)); if (!o) return null;
    if (d === 'gun') return sik(0.6 * z(7, 5) + 0.4 * sik((PY.bugunDeg(g) || 0) / (o * 1.5)));
    return d === 'ay' ? 0.6 * z(30, 21) + 0.4 * z(90, 63) : r.length > 200 ? 0.5 * z(365, 250) + 0.5 * sik((son / ort(200) - 1) / (o * 8)) : null;
  }
  function gorus(g, d) {
    const x = v.grup[g], i = VD[d][1], t = taze(d), ort = (l) => l.length ? l.reduce((a, y) => a + y, 0) / l.length : null, e = x.etken.filter((y) => y.v[i] > 0), ea = e.filter((y) => y.y), eg = ea.reduce((a, y) => a + y.v[i], 0), q = {gidis: gidis(g, d)};
    if (t) { q.haber = eg ? ea.reduce((a, y) => a + y.y * y.v[i], 0) / eg : null; q.uzman = ort((x.uzman[d] || []).map((y) => y.y)); q.gecmis = AG[d].gecmis ? ort(x.emsal.filter((y) => y.v[i]).map((y) => y.y)) : null; }
    const l = Object.keys(AG[d]).filter((k) => q[k] != null), top = l.reduce((a, k) => a + AG[d][k], 0), p = top ? l.reduce((a, k) => a + AG[d][k] * q[k], 0) / top : 0, yon = p >= 0.2 ? 1 : p <= -0.2 ? -1 : 0;
    const yn = (n) => n >= 0.15 ? 1 : n <= -0.15 ? -1 : 0, ayni = l.filter((k) => yn(q[k]) === yon).length, ters = l.filter((k) => yn(q[k]) * yon < 0).length;
    const gv = d === 'gun' || !yon ? 0 : !ters && Math.abs(p) >= 0.6 && !x.oynak ? 2 : !ters || Math.abs(p) >= 0.45 ? 1 : 0;
    return {p, yon, q, l, ayni, ters, gv, tam: t, yn, etken: e};
  }
  const yonu = (g) => gorus(g, 'ay').yon, kaynak = (g) => new Set([...v.grup[g].etken.map((e) => e.k.u), ...Object.values(v.grup[g].uzman).flat().map((u) => u.k.u)]).size;

  // ——— Karne: her araştırmadaki yön saklanır, süresi dolunca kayıtlardaki fiyatla karşılaştırılır.
  const KA = 'cuzdan-gorus-karne', kayit = () => { try { const l = JSON.parse(yerel.al(KA)); return Array.isArray(l) ? l : []; } catch { return []; } };
  function kaydet() { if (!v || !taze('gun') || !PY.seri('altin')) return; const l = kayit(), t = v.t.slice(0, 10); if (l.some((x) => x.t === t)) return; const q = {}; for (const g of Object.keys(v.grup)) q[g] = Object.keys(VD).map((d) => gorus(g, d).yon); yerel.yaz(KA, JSON.stringify([...l, {t, q}].slice(-400))); }
  function karne(d) { let n = 0, t = 0; const gn = {gun: 1, ay: 30, yil: 365}[d]; for (const x of kayit()) { let b = PY.ekle(x.t, gn); if (d === 'gun') while (PY.haftaSonu(b)) b = PY.ekle(b, 1); if (b >= bugun()) continue; for (const [g, y] of Object.entries(x.q)) { const s_ = PY.seri(g), a = s_ && PY.once(s_, x.t), z = s_ && PY.once(s_, b), yy = y[VD[d][1]]; if (!a || !z || !yy) continue; t++; if (Math.sign(z.p - a.p) === yy) n++; } } return {n, t}; }
  // Son araştırmada bir aylık görüşü değişen, elde bulunan varlıklar (bildirim için)
  function degisen(p) { if (!v || !taze('ay')) return []; const l = kayit(), b = l[l.length - 1], a = l[l.length - 2]; if (!a || !b) return []; return elde(p).filter((g) => p.acik.length && a.q[g] && b.q[g] && a.q[g][1] !== b.q[g][1]).map((g) => ({g, t: b.t, ad: v.grup[g].ad, yon: b.q[g][1], ozet: v.grup[g].gorus.ay})); }
  const elde = (p) => { const l = [...new Set(p.acik.map((x) => grupOf(x.k)).filter((g) => g && v.grup[g]))]; return l.length ? l : Object.keys(v.grup); };

  // ——— Birikimin kendi hareketi: her gün elde olan miktarın fiyat değişiminden gelen kazancı ya da kaybı (alım satım tutarı girmez)
  function hareket(p) {
    const m = new Map(); let ilk = null;
    for (const x of p.tum) { const g = grupOf(x.k), r = g && x.f ? PY.seri(g) : null; if (!r) continue; const is = x.is, k = x.f / r[r.length - 1].p; let a = 0, mik = 0; if (is.length && (!ilk || is[0].tarih < ilk)) ilk = is[0].tarih; for (let i = 1; i < r.length; i++) { while (a < is.length && is[a].tarih <= r[i - 1].t) { mik += is[a].yon === 'al' ? is[a].miktar : -is[a].miktar; a++; } if (mik > 1e-9) m.set(r[i].t, (m.get(r[i].t) || 0) + mik * k * (r[i].p - r[i - 1].p)); } }
    return {l: [...m].map(([t, d]) => ({t, d})).sort((a, b) => a.t < b.t ? -1 : 1), ilk};
  }
  function pfOynama(p, n) { const w = {}; let top = 0; for (const x of p.acik) { const g = grupOf(x.k); top += x.deger; if (g && x.f) w[g] = (w[g] || 0) + x.deger; } const l = Object.entries(w).map(([g, d]) => [PY.seri(g), d]).filter((x) => x[0]); if (!l.length) return null; const N = l[0][0].length, a = []; for (let i = Math.max(n, N - 60 - (n > 1 ? 180 : 0)); i < N; i++) a.push(Math.abs(l.reduce((t, [r, d]) => t + d * (r[i].p / r[i - n].p - 1), 0))); a.sort((x, y) => x - y); return a.length > 10 ? a[Math.floor(a.length * 0.68)] : null; }

  // ——— Küçük çizimler
  function ibre(p, y) {
    const R = 54, X = (a, r) => (70 + r * Math.cos(a * Math.PI / 180)).toFixed(1), Y = (a, r) => (66 - r * Math.sin(a * Math.PI / 180)).toFixed(1), yay = (a, b, k) => s('path', {d: `M${X(a, R)} ${Y(a, R)}A${R} ${R} 0 0 1 ${X(b, R)} ${Y(b, R)}`, class: k}), a = 90 - sik(p) * 84;
    return s('svg', {viewBox: '0 0 140 76', class: 'gxg', role: 'img', 'aria-label': `Gösterge: ${YON[y][0]}`}, yay(180, 110, 'd' + (y < 0 ? ' s' : '')), yay(106, 74, 'k' + (y ? '' : ' s')), yay(70, 0, 'y' + (y > 0 ? ' s' : '')), s('path', {d: `M${X(a + 90, 4)} ${Y(a + 90, 4)}L${X(a, 42)} ${Y(a, 42)}L${X(a - 90, 4)} ${Y(a - 90, 4)}Z`, class: 'i'}), s('circle', {cx: 70, cy: 66, r: 5.5, class: 'i'}));
  }
  function kivilcim(g, d) {
    const r = PY.seri(g); if (!r) return h('i'); const l = d === 'gun' ? r.slice(-8) : d === 'ay' ? r.slice(-23) : r.slice(-252).filter((x, i, a) => i % 6 === 0 || i === a.length - 1), p = l.map((x) => x.p), a = Math.min(...p), b = Math.max(...p), X = (i) => 2 + i / (l.length - 1) * 60, Y = (n) => 22 - (n - a) / (b - a || 1) * 18, son = p[p.length - 1];
    return s('svg', {viewBox: '0 0 68 26', class: 'gxk ' + (renkS(son / p[0] - 1) || 'duz'), 'aria-hidden': 'true'}, s('path', {d: p.map((n, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)} ${Y(n).toFixed(1)}`).join('')}), s('circle', {cx: X(l.length - 1), cy: Y(son), r: 2.6}));
  }
  const vadeSec = (f) => h('div', {class: 'gxv', role: 'group', 'aria-label': 'Süre'}, Object.entries(VD).map(([k, x]) => h('button', {type: 'button', 'aria-pressed': String(k === vd), onclick: () => { if (k === vd) return; vd = k; yerel.yaz('cuzdan-gorus-vade', k); f(); }}, x[0])));
  const sureAd = (ms) => { const s_ = ms / 36e5; return s_ < 1 ? `${Math.max(1, Math.round(ms / 6e4))} dakika` : s_ < 36 ? `${Math.round(s_)} saat` : `${Math.round(s_ / 24)} gün`; };

  // ——— Siz yokken
  let yk = null;
  function yokken(p) { const y = PY.yokken(); if (!y) return null; if (!yk || yk.t !== y.t) yk = {t: y.t, sure: sureAd(Date.now() - y.t), l: elde(p).filter((g) => y.f[g] && Fiyat.al(ANA[g])).map((g) => [g, Fiyat.al(ANA[g]).al / y.f[g] - 1]), d: p.acik.length && y.d > 0 ? p.deger - y.d : null}; return {...yk, haber: y.haber, gun: y.gun}; }
  function yokB(p) { const y = yokken(p); return y && y.l.length ? h('div', {class: 'gxy'}, h('b', {}, `Son girişinizden beri (${y.sure})`), h('div', {}, y.l.map(([g, o]) => h('span', {}, v.grup[g].birim + ' ', h('b', {class: renkS(o)}, yz(o)))), y.d != null && h('span', {}, 'Birikiminiz ', h('b', {class: y.d > 0 ? 'art' : y.d < 0 ? 'aza' : ''}, isk(y.d))), y.haber > 0 && h('span', {}, `${y.haber} yeni haber`))) : null; }

  let girT = 0; function giris(p) { if (!Fiyat.yeni() || Date.now() - girT < 6e4) return; girT = Date.now(); if (PY.yokken()) yokken(p); PY.girisYaz(p.deger); }

  // ——— Birikim ekranındaki kart
  function kart(p) {
    yukle(); if (!v) return null; PY.haberAl(); giris(p); const l = elde(p), kap = h('section', {class: 'bol'});
    const cizK = () => kap.replaceChildren(h('div', {class: 'gxb'}, h('h2', {}, 'Görünüm'), vadeSec(cizK)), h('div', {class: 'kutu gnd'}, ...[yokB(p)].filter(Boolean),
      ...l.map((g) => { const o = gorus(g, vd), b = PY.deg(g, vd === 'yil' ? 365 : vd === 'ay' ? 30 : 1); return h('button', {type: 'button', class: 'gxs', onclick: () => ac(g)}, arma(g), h('span', {}, h('b', {}, v.grup[g].birim), h('small', {}, b == null ? '' : [vd === 'yil' ? 'Son yıl ' : vd === 'ay' ? 'Son ay ' : 'Bugün ', h('b', {class: renkS(vd === 'gun' ? PY.bugunDeg(g) : b)}, yz(vd === 'gun' ? PY.bugunDeg(g) : b))])), kivilcim(g, vd), o.tam ? etiket(o.yon) : h('span', {class: 'gxe krs'}, 'Eski veri')); }),
      h('button', {type: 'button', class: 'gna kk', onclick: () => ac()}, h('span', {class: 'mut'}, `Fiyatlar canlı, araştırma ${tarih(v.t)}`), h('b', {}, 'Nedenleri gör'))));
    cizK(); return kap;
  }

  // ——— Grafik: geçmiş kayıtlar ve olası aralık. Bugünkü fiyat sıfır çizgisidir.
  function oran(g, t) { // t: yıl, 1/252 bir iş günüdür. [alt, orta, üst]
    const x = v.grup[g], q = v.kur; if (t === 1 / 252) { const o = PY.oynama(g); return o ? [1 - o, 1, 1 + o] : null; } const o = (q.on2 / q.simdi) ** t;
    if (x.oynak) { const e = Math.exp(x.oynak.v / 100 * Math.sqrt(t)); return [o / e, o, o * e]; } const b = x.beklenti; if (!b) return null; const k = g === 'usd' ? 1 : o; return [(b.alt / b.simdi) ** t * k, o, (b.ust / b.simdi) ** t * k];
  }
  const GECMIS = {gun: [14, 1 / 252, 0.78, '2 hafta önce', 'Yarın'], ay: [30, 1 / 12, 0.5, '1 ay önce', '1 ay sonra'], yil: [365, 1, 0.5, '1 yıl önce', '1 yıl sonra']};
  function grafik(g) {
    const [gg, T, pay_, solA, sagA] = GECMIS[vd], r = PY.seri(g), x = v.grup[g]; if (!r || gun(v.t) > 45 || !oran(g, T)) return null;
    const son = r[r.length - 1], bas = PY.ekle(son.t, -gg), gec = r.filter((a) => a.t >= bas), W = 340, H = 206, SAG = 48, UST = 12, ALT = 26, G0 = 4, GN = W - SAG - G0, XB = G0 + GN * pay_, metal = !!x.oynak, N = 40, P = Array.from({length: N + 1}, (_, i) => vd === 'gun' ? oran(g, T).map((o) => 1 + (o - 1) * i / N) : i ? oran(g, T * i / N) : [1, 1, 1]), F = P[N];
    const q = gec.map((a) => [XB - (XB - G0) * (Date.parse(son.t) - Date.parse(a.t)) / (gg * 864e5), a.p / son.p, a]), hep = [...q.map((a) => a[1]), F[0], F[2]]; let enk = Math.min(...hep), enb = Math.max(...hep); const py = (enb - enk) * 0.08 || 0.01; enk -= py; enb += py;
    const Y = (o) => UST + (enb - o) / (enb - enk) * (H - UST - ALT), XF = (i) => XB + i / N * (W - SAG - XB), yol = (l) => l.map((a, i) => `${i ? 'L' : 'M'}${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join(''), ar = (enb - enk) * 100, ad = [0.25, 0.5, 1, 2, 5, 10, 20, 50, 100].find((a) => ar / a <= 5) || 100, iz = []; for (let n = Math.ceil((enk - 1) * 100 / ad) * ad; n <= (enb - 1) * 100 + 1e-9; n += ad) iz.push(Math.round(n * 100) / 100);
    const bant = yol(P.map((a, i) => [XF(i), Y(a[2])])) + [...P].reverse().map((a, i) => `L${XF(N - i).toFixed(1)} ${Y(a[0]).toFixed(1)}`).join('') + 'Z', im = s('g', {class: 'gim'}), okuK = h('div', {class: 'gok', 'aria-live': 'polite'}), bs = vd === 'yil' ? 0 : 1;
    const ku = (b, o, sn) => h('div', {class: sn}, h('span', {}, b), h('b', {}, yz(o - 1, bs)), h('small', {}, fiy(son.p * o)));
    const ileri = (i) => { const a = P[i]; okuK.replaceChildren(h('p', {class: 'mut kk'}, i === N ? sagA : tarih(PY.ekle(son.t, Math.max(1, Math.round(T * 365 * i / N))))), h('div', {class: 'gou'}, ku(metal || vd === 'gun' ? 'Düşerse' : 'Düşük tahmin', a[0], a[0] < 0.9995 ? 'asa' : 'orta'), ku('Ortada', a[1], 'orta'), ku(metal || vd === 'gun' ? 'Yükselirse' : 'Yüksek tahmin', a[2], a[2] > 1.0005 ? 'cik' : 'orta'))); im.replaceChildren(s('line', {x1: XF(i), x2: XF(i), y1: UST, y2: H - ALT}), ...[0, 1, 2].map((j) => s('circle', {cx: XF(i), cy: Y(a[j]), r: 4}))); };
    const geri = (a) => { okuK.replaceChildren(h('p', {class: 'mut kk'}, tarih(a[2].t)), h('div', {class: 'gou tek'}, h('div', {}, h('span', {}, 'O günkü fiyat'), h('b', {}, fiy(a[2].p)), h('small', {}, `O günden bugüne ${yz(1 / a[1] - 1)}`)))); im.replaceChildren(s('line', {x1: a[0], x2: a[0], y1: UST, y2: H - ALT}), s('circle', {cx: a[0], cy: Y(a[1]), r: 4})); };
    const svg = s('svg', {viewBox: `0 0 ${W} ${H}`, class: 'ggr', role: 'img', 'aria-label': `${x.birim}: ${solA} ile bugün arasındaki fiyat ve ${sagA.toLocaleLowerCase('tr')} için olası aralık ${yz(F[0] - 1, bs)} ile ${yz(F[2] - 1, bs)}`},
      s('defs', {}, s('clipPath', {id: 'gust'}, s('rect', {x: 0, y: 0, width: W, height: Math.max(0, Y(1))})), s('clipPath', {id: 'galt'}, s('rect', {x: 0, y: Y(1), width: W, height: Math.max(0, H - Y(1))}))),
      ...iz.map((n) => s('g', {class: n ? 'giz' : 'giz sfr'}, s('line', {x1: G0, x2: W - SAG, y1: Y(1 + n / 100), y2: Y(1 + n / 100)}), s('text', {x: W - SAG + 6, y: Y(1 + n / 100) + 4}, n ? yz(n / 100, ad < 1 ? 2 : 0) : 'Bugün'))),
      s('path', {d: bant, class: 'gyk', 'clip-path': 'url(#gust)'}), s('path', {d: bant, class: 'gas', 'clip-path': 'url(#galt)'}), s('path', {d: yol(P.map((a, i) => [XF(i), Y(a[1])])), class: 'gorta'}), s('path', {d: yol(q.map((a) => [a[0], Y(a[1])])), class: 'gxc'}), s('line', {x1: XB, x2: XB, y1: UST, y2: H - ALT, class: 'gxn'}),
      s('text', {x: G0, y: H - 6, class: 'gtr'}, solA), s('text', {x: W - SAG, y: H - 6, class: 'gtr', 'text-anchor': 'end'}, sagA), im);
    const tut = (e) => { const k = svg.getBoundingClientRect(), px = (e.clientX - k.left) / k.width * W; if (px >= XB || !q.length) ileri(Math.max(0, Math.min(N, Math.round((px - XB) / (W - SAG - XB) * N)))); else geri(q.reduce((a, b) => Math.abs(b[0] - px) < Math.abs(a[0] - px) ? b : a)); };
    svg.addEventListener('pointerdown', (e) => { try { svg.setPointerCapture(e.pointerId); } catch { /* yok */ } tut(e); }); svg.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' || e.buttons) tut(e); }); svg.addEventListener('pointerleave', () => ileri(N)); ileri(N);
    const o = yz(F[1] - 1, bs);
    return h('section', {class: 'bol ggk'}, h('h3', {}, `${x.birim} ${VD[vd][2]} ne kadar oynayabilir?`), h('p', {class: 'mut kk'}, `Bugün ${fiy(son.p)}. Grafiğe dokunup kaydırarak günleri görebilirsiniz.`), okuK, svg, h('div', {class: 'gbl kk'}, h('span', {}, h('i', {class: 'gxl'}), 'Gerçekleşen fiyat'), h('span', {}, h('i', {class: 'gly'}), 'Olası aralık')),
      h('p', {}, vd === 'gun' ? `Son 60 iş gününde üç günden ikisinde fiyat ${yz(oran(g, T)[2] - 1).slice(1)} ya da daha az oynadı.` : metal ? `Dünya fiyatı aynı kalsa bile doların beklenen artışı fiyatı yaklaşık ${o.slice(1)} yukarı taşır. Kabaca üç olasılıktan ikisi renkli alanda kalır, biri dışına çıkar.` : g === 'usd' ? 'Renkli alan bankaların, orta çizgi Merkez Bankası anketinin beklentisidir. Ani sıçramalar bunun dışında kalabilir.' : 'Renkli alan bankaların euro/dolar tahminleriyle doların beklenen artışını birleştirir.'));
  }

  // ——— Geçmiş örnek: gerçekleşen değişimler
  function emsal(k) {
    const e = v.emsal[k]; if (!e) return null; const enb = e.s ? Math.max(...e.s.map((x) => Math.abs(x[1])), 1) : 1, eks = e.s && e.s.some((x) => x[1] < 0), art = e.s && e.s.some((x) => x[1] > 0), sf = eks && art ? 50 : eks ? 100 : 0, bir_ = eks && art ? 50 : 100;
    return h('div', {class: 'gxm'}, h('p', {class: 'gxm_'}, sim('gecmis'), h('b', {}, e.b)), e.n && h('div', {class: 'gxn_'}, h('p', {}, h('b', {}, `${e.n[1]} ${e.n[2]} ${e.n[0]} tanesinde ${e.n[3]}`)), h('div', {class: 'gxp'}, h('i', {st: {width: e.n[0] / e.n[1] * 100 + '%'}}))),
      e.s && h('div', {class: 'gxt'}, e.s.map(([a, n]) => h('div', {}, h('span', {}, a), h('span', {class: 'gxq'}, h('i', {class: n > 0 ? 'y' : n < 0 ? 'd' : '', st: {left: (n < 0 ? sf - Math.abs(n) / enb * bir_ : sf) + '%', width: Math.max(1.5, Math.abs(n) / enb * bir_) + '%'}})), h('b', {class: n > 0 ? 'art' : n < 0 ? 'aza' : ''}, yz(n / 100))))), h('p', {}, e.m), h('p', {class: 'mut kk'}, 'Kaynak: ', kay(e.k)));
  }

  // ——— Pencere
  let acik = null; const acS = new Set();
  const satir = (k, i, b, m, y, ic) => h('details', {class: 'gxd', open: acS.has(k), ontoggle: (e) => { if (e.target.open) acS.add(k); else acS.delete(k); }}, h('summary', {}, sim(i), h('span', {}, h('b', {}, b), h('small', {}, m)), y == null ? h('i') : oklu(y, 'gxkk'), ik(SIM.ok)), h('div', {class: 'gxu'}, ic));
  function neden(e) { return h('details', {class: 'get gxf'}, h('summary', {}, sim(e.i), h('span', {class: 'gmt'}, h('b', {}, e.b), h('span', {class: 'gzn'}, e.z.map((n, k) => h('span', {}, k > 0 && h('i', {'aria-hidden': 'true'}, '→ '), n)))), ik(SIM.ok)), h('p', {}, e.a), h('p', {class: 'mut kk'}, 'Kaynak: ', kay(e.k), `, ${tarih(e.t)}`), e.o && emsal(e.o)); }
  function dayanak(g, o) {
    const x = v.grup[g], i = VD[vd][1], l = [], u = x.uzman[vd] || [], em = x.emsal.filter((y) => y.v[i]), r = PY.seri(g), say = (a, y) => a.filter((q) => q.y === y).length, gr = (n) => PY.deg(g, n);
    if (r && o.q.gidis != null) {
      const ort = r.slice(-200).reduce((a, y) => a + y.p, 0) / Math.min(200, r.length), D_ = [['Bugün', PY.bugunDeg(g)], ['Son 7 gün', gr(7)], ['Son 30 gün', gr(30)], ['Son 90 gün', gr(90)], ['Son 1 yıl', gr(365)], ['Son 200 iş gününün ortalamasına göre', r[r.length - 1].p / ort - 1]].filter((y) => y[1] != null), oz = vd === 'gun' ? D_.slice(0, 2) : vd === 'ay' ? D_.slice(2, 4) : [D_[4], D_[3]].filter(Boolean), sn = v.sinama[vd];
      l.push(satir('gidis', 'gidis', AD.gidis, oz.map(([a, n]) => `${a} ${yz(n)}`).join(', '), o.yn(o.q.gidis), [h('dl', {class: 'bil'}, D_.map(([a, n]) => h('div', {}, h('dt', {}, a), h('dd', {class: renkS(n)}, yz(n))))), h('p', {class: 'mut kk'}, vd === 'gun' ? `Bu gösterge tek başına güvenilir değil. Son ${sn[1]} iş gününde ertesi günün yönünü yalnız %${sn[0]} oranında bildi, yani yazı tura kadar.` : `Bu gösterge tek başına güvenilir değil. Ons altında 1975'ten beri ${sn[1]} aylık denemede ${vd === 'ay' ? 'ertesi ayın' : 'sonraki 12 ayın'} yönünü %${sn[0]} oranında bildi. Hep artar denseydi oran %${sn[2]} olurdu.`)]));
    }
    if (o.tam) {
      const bl = (b, y) => { const a = o.etken.filter((q) => q.y === y).sort((p, q) => q.v[i] - p.v[i]); return a.length > 0 && h('div', {}, h('h4', {class: 'gxh'}, b), a.map(neden)); };
      if (o.etken.length) l.push(satir('haber', 'haber', AD.haber, `Yukarı iten ${say(o.etken, 1)}, aşağı iten ${say(o.etken, -1)}${say(o.etken, 0) ? `, iki yönlü ${say(o.etken, 0)}` : ''} neden`, o.yn(o.q.haber || 0), [bl('Fiyatı yukarı itenler', 1), bl('Fiyatı aşağı itenler', -1), bl('İki yöne de itebilir', 0)]));
      if (u.length || (vd === 'yil' && x.beklenti)) l.push(satir('uzman', 'uzman', AD.uzman, `Artış bekleyen ${say(u, 1)}, düşüş bekleyen ${say(u, -1)}${say(u, 0) ? `, kararsız ${say(u, 0)}` : ''}`, o.yn(o.q.uzman || 0), [vd === 'yil' && x.beklenti && bek(x.beklenti), u.map((y) => h('div', {class: 'gxw'}, oklu(y.y, 'gxkk'), h('div', {}, h('b', {}, y.ad), h('p', {}, y.b), h('p', {class: 'mut kk'}, kay(y.k), `, ${tarih(y.t)}`)))), vd === 'yil' && x.karne && h('p', {class: 'kk gkn'}, x.karne)]));
      if (em.length) l.push(satir('gecmis', 'gecmis', AD.gecmis, `Artış görülen ${say(em, 1)}, düşüş görülen ${say(em, -1)}${say(em, 0) ? `, karışık ${say(em, 0)}` : ''} örnek`, o.q.gecmis == null ? null : o.yn(o.q.gecmis), em.map((y) => emsal(y.o))));
    }
    return h('section', {class: 'bol'}, h('h3', {}, 'Bu görüş neye dayanıyor?'), h('div', {class: 'gxr'}, l));
  }
  function bek(b) {
    const enb = Math.max(b.ust, b.simdi) * 1.04, enk = Math.min(b.alt, b.simdi) * 0.96, X = (n) => (n - enk) / (enb - enk) * 100;
    return h('div', {class: 'gbk'}, h('b', {}, b.b), h('div', {class: 'gba', role: 'img', 'aria-label': `Şimdi ${ham2(b.simdi)}, beklenti ${ham2(b.alt)} ile ${ham2(b.ust)} arası ${b.br}`}, h('i', {class: 'gbr', st: {left: X(b.alt) + '%', width: X(b.ust) - X(b.alt) + '%'}}), h('i', {class: 'gbs', st: {left: X(b.simdi) + '%'}})),
      h('div', {class: 'gbl kk'}, h('span', {}, h('i', {class: 'gbs'}), `Şimdi ${ham2(b.simdi)} ${b.br}`), h('span', {}, h('i', {class: 'gbr'}), `Beklenti ${ham2(b.alt)}–${ham2(b.ust)} ${b.br}`)), h('p', {class: 'mut kk'}, b.m, ' ', kay(b.k), `, ${tarih(b.t)}`));
  }
  function genel(g, o) {
    const x = v.grup[g], n = o.l.length, sv = v.t.slice(0, 10), r = PY.seri(g), a = r && PY.once(r, sv), oy = PY.oynama(g), k = a && a.t < r[r.length - 1].t ? r[r.length - 1].p / a.p - 1 : 0;
    if (!o.tam) return h('div', {class: 'kutu gxz'}, h('b', {}, `Haber ve yorum araştırması ${gun(v.t)} gün önceye ait.`), h('p', {}, `${VD[vd][0]} seçimi için eski kaldığından yön gösterilmiyor. Fiyatlar ve gidişat canlı hesaplanmaya devam ediyor.`));
    return h('div', {class: 'kutu gxz'}, h('div', {class: 'gxj'}, ibre(o.p, o.yon), h('div', {}, h('small', {}, `${x.birim}, ${VD[vd][2]}`), h('b', {class: YON[o.yon][1]}, YON[o.yon][0]), h('span', {class: 'gxgv'}, h('span', {class: 'gxgn', 'aria-hidden': 'true'}, [0, 1, 2].map((i) => h('i', {class: i <= o.gv ? 'd' : ''}))), `Güven ${['düşük', 'orta', 'yüksek'][o.gv]}`))),
      h('p', {}, x.gorus[vd]), h('p', {class: 'mut kk'}, (o.yon ? `${n} göstergeden ${o.ayni} tanesi bu yönde.` : 'Göstergeler birbirini dengeliyor.') + (vd === 'gun' ? ' Günlük yön tahminleri genelde yazı tura kadar tutar.' : '')),
      oy && Math.abs(k) > oy * 2 && h('p', {class: 'gkn kk'}, h('b', {}, `Fiyat araştırmadan bu yana ${yz(k)} oynadı. `), 'Yukarıdaki açıklama bu hareketi içermiyor.'));
  }
  function birikimB(p) {
    if (!p.acik.length) return null; const {l, ilk} = hareket(p); if (!l.length) return null; const pzt = (t) => PY.ekle(t, -((new Date(t + 'T12:00:00Z').getUTCDay() + 6) % 7)), an = {gun: (t) => t, ay: pzt, yil: (t) => t.slice(0, 7)}[vd], N = {gun: 15, ay: 12, yil: 12}[vd], m = new Map(); for (const x of l) m.set(an(x.t), (m.get(an(x.t)) || 0) + x.d);
    const k = [...m].slice(-N), enb = Math.max(...k.map((x) => Math.abs(x[1])), 1), eks = Math.min(0, ...k.map((x) => x[1])), art = Math.max(0, ...k.map((x) => x[1])), H = 96, bo = H / (art - eks || 1), y0 = 6 + art * bo, W = 340, g = W / Math.max(k.length, 6), oku = h('p', {class: 'gxx', 'aria-live': 'polite'}), im = k.map(() => null);
    const ad = (t) => vd === 'gun' ? tarih(t) : vd === 'ay' ? `${gunAd(t)} haftası` : new Date(t + '-15').toLocaleDateString('tr-TR', {month: 'long', year: 'numeric'}), yaz = (i) => { oku.replaceChildren(ad(k[i][0]) + ' ', h('b', {class: k[i][1] > 0 ? 'art' : k[i][1] < 0 ? 'aza' : ''}, isk(k[i][1]))); im.forEach((e, j) => e.classList.toggle('s', j === i)); };
    const svg = s('svg', {viewBox: `0 0 ${W} 108`, class: 'gxh_', role: 'img', 'aria-label': 'Birikiminizin dönemlere göre artışı ve azalışı'}, s('line', {x1: 0, x2: W, y1: y0, y2: y0, class: 'gxn'}), ...k.map(([, d], i) => im[i] = s('rect', {x: i * g + g * 0.14, width: Math.min(g * 0.72, 28), y: d >= 0 ? y0 - Math.max(1.5, d * bo) : y0, height: Math.max(1.5, Math.abs(d) * bo), rx: 3, class: d >= 0 ? 'y' : 'd'})));
    const tut = (e) => { const r = svg.getBoundingClientRect(); yaz(Math.max(0, Math.min(k.length - 1, Math.floor((e.clientX - r.left) / r.width * W / g)))); }; svg.addEventListener('pointerdown', tut); svg.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' || e.buttons) tut(e); }); yaz(k.length - 1);
    const arti = k.filter((x) => x[1] > 0).length, top = k.reduce((a, x) => a + x[1], 0), bi = {gun: 'gün', ay: 'hafta', yil: 'ay'}[vd];
    return h('section', {class: 'bol'}, h('h3', {}, `Birikiminizin ${{gun: 'günlük', ay: 'haftalık', yil: 'aylık'}[vd]} artışı ve azalışı`), oku, svg, h('p', {}, k.length > 1 ? `Son ${k.length} ${bi} içinde ${arti} ${bi} arttı, ${k.length - arti} ${bi} azaldı. Toplam etki `: 'Toplam etki ', h('b', {class: top > 0 ? 'art' : top < 0 ? 'aza' : ''}, isk(top)), '.'), h('p', {class: 'mut kk'}, `Yalnız fiyat değişimini gösterir, yeni alımlarınız dahil değildir.${ilk ? ` İlk alımınız ${tarih(ilk)}.` : ''}`));
  }
  function dikkat(p, g) {
    const l = [], top = p.deger, w = {}; for (const x of p.acik) { const a = grupOf(x.k); if (a) w[a] = (w[a] || 0) + x.deger; } const [en, ed] = Object.entries(w).sort((a, b) => b[1] - a[1])[0] || [], f = Fiyat.al(ANA[g]), o = pfOynama(p, {gun: 1, ay: 21, yil: 21}[vd]), son = PY.ekle(bugun(), {gun: 3, ay: 45, yil: 120}[vd]), olay = (v.olay || []).filter((x) => x.t >= bugun() && x.t <= son && x.e.includes(g)).slice(0, 3);
    if (en && top > 0 && ed / top > 0.6) l.push(['pasta', `Birikiminizin %${Math.round(ed / top * 100)} kadarı ${v.grup[en].ad.toLocaleLowerCase('tr')}`, `${v.grup[en].ad} fiyatı düşerse birikiminizin neredeyse tamamı etkilenir. Tek varlıkta toplanmak kazancı da kaybı da büyütür.`]);
    if (o) l.push(['dalga', `Olağan bir ${vd === 'gun' ? 'günde' : 'ayda'} ${tl(o)} TL kadar oynayabilir`, `Geçmiş fiyatlara göre üç ${vd === 'gun' ? 'günden' : 'aydan'} ikisinde değişim bu tutarın altında kaldı. Bu kadar düşüş tek başına olağan dışı sayılmaz.`]);
    if (f && f.sat && (f.sat - f.al) / f.sat > 0.001) l.push(['makas', `${v.grup[g].birim} alım satım farkı ${yz((f.sat - f.al) / f.sat).slice(1)}`, `Bugün alıp hemen bozduran bu kadar kaybeder. Kazanç, fiyat bu farkı aştıktan sonra başlar${vd === 'gun' ? '; kısa süreli alım satımda bu yüzden zarar olasılığı yüksektir' : ''}.`]);
    if (vd === 'yil' && v.enf) l.push(['ucret', `12 ayda fiyatların %${Math.round(v.enf)} artması bekleniyor`, 'Birikiminiz bundan az artarsa TL tutarı büyüse bile alım gücünüz azalır. Beklenti, Merkez Bankası anketinden.']);
    if (olay.length) l.push(['takvim', 'Yaklaşan tarihler', olay.map((x) => `${tarih(x.t)}: ${x.b}`).join('. ') + '. Bu günlerde fiyatlar daha sert oynayabilir.']);
    return l.length > 0 && h('section', {class: 'bol'}, h('h3', {}, 'Birikim yaparken göz önünde bulundurun'), h('div', {class: 'gxr'}, l.map(([i, b, m]) => h('div', {class: 'gxw'}, sim(i), h('div', {}, h('b', {}, b), h('p', {}, m))))));
  }
  function haberB(g) {
    const l = PY.haberler(g).slice(0, 8); if (!l.length) return PY.habOlmadi() ? h('p', {class: 'mut kk'}, 'Haber akışına şu an ulaşılamıyor.') : null; const y = PY.yokken();
    return h('section', {class: 'bol'}, h('h3', {}, 'Son haberler'), h('div', {class: 'gxr'}, l.slice(0, acS.has('hepsi') ? 8 : 3).map((x) => h('a', {class: 'gxw', href: x.u, target: '_blank', rel: 'noopener noreferrer'}, sim(x.k[0]), h('div', {}, h('b', {}, x.b), h('p', {class: 'mut kk'}, `${x.ad}, ${sureAd(Math.max(6e4, Date.now() - x.t))} önce`, y && x.t > y.t && h('span', {class: 'gxyn'}, 'Yeni'))))), l.length > 3 && !acS.has('hepsi') && h('button', {type: 'button', class: 'dug sa', onclick: () => { acS.add('hepsi'); tazele(); }}, 'Diğer haberler')), h('p', {class: 'mut kk'}, 'Başlıklar uygulama açıkken yenilenir. Genel görüşe katılmaz.'));
  }
  function guvenB(g) {
    const k = karne(vd), sn = v.sinama[vd];
    return h('details', {class: 'gdt'}, h('summary', {}, h('b', {}, 'Bu alana ne kadar güvenebilirsiniz?'), ik(SIM.ok)), h('div', {class: 'gxu'},
      h('p', {}, k.t > 0 ? `Buradaki ${vd === 'gun' ? 'günlük' : vd === 'ay' ? 'aylık' : 'yıllık'} görüşlerin süresi dolan ${k.t} tanesinden ${k.n} tanesi tuttu.` : `Buradaki ${vd === 'gun' ? 'günlük' : vd === 'ay' ? 'aylık' : 'yıllık'} görüşlerden süresi dolan henüz yok. Doldukça kaçının tuttuğu burada yazacak.`),
      h('p', {}, `Genel görüş dört göstergenin ağırlıklı ortalamasıdır: ${Object.entries(AG[vd]).map(([a, n]) => `${AD[a].toLocaleLowerCase('tr')} %${Math.round(n * 100)}`).join(', ')}.`), h('p', {}, `Fiyatlar canlıdır. ${v.grup[g].ad} için ${kaynak(g)} haber ve kurum kaynağı ${tarih(v.t)} saat ${v.t.slice(11).replace(':', '.')} itibarıyla okunup sadeleştirildi. Geçmiş örnekler ${tarih(PY.sonGun() || v.t)} tarihine kadarki kayıtlardan hesaplandı.`),
      h('p', {}, sn && vd === 'yil' ? 'Bankalar 2026 için de artış beklemişti, ama ons altın kasım sonuna kadar düştü. Uzun vadeli tahminler sık yanılır.' : 'Beklenmedik bir savaş, faiz ya da kur kararı bütün göstergeleri bir günde geçersiz kılabilir.')));
  }
  function ic() {
    const p = B.portfoy(), {g} = acik, o = gorus(g, vd), l = elde(p), hep = Object.keys(v.grup);
    return [vadeSec(() => tazele(true)), h('div', {class: 'gxas', role: 'group', 'aria-label': 'Varlık'}, [...l, ...hep.filter((a) => !l.includes(a))].map((a) => h('button', {type: 'button', 'aria-pressed': String(a === g), onclick: () => { acik.g = a; tazele(true); }}, arma(a), h('span', {}, v.grup[a].ad)))),
      genel(g, o), yokB(p), dayanak(g, o), grafik(g), birikimB(p), dikkat(p, g), haberB(g), guvenB(g), h('p', {class: 'mut kk'}, 'Yatırım tavsiyesi değildir.')].filter(Boolean);
  }
  function tazele(yeni) { if (!acik || !acik.kap.isConnected || (!yeni && acik.kap.querySelector('.gxf[open]'))) return; const d = acik.kap.closest('.dg'), y = d && d.scrollTop; acik.kap.replaceChildren(...ic()); if (d && !yeni) d.scrollTop = y; }
  function ac(sec) { if (!v) return; const g = sec && v.grup[sec] ? sec : elde(B.portfoy())[0]; acS.delete('hepsi'); acik = {g, kap: h('div', {class: 'gxkap'})}; acik.kap.append(...ic()); pencere([h('h2', {}, 'Görünüm'), h('span', {}, `Fiyatlar canlı, araştırma ${tarih(v.t)}`)], [acik.kap]); }
  addEventListener('fiyat', () => { if (!v) return; kaydet(); giris(B.portfoy()); tazele(); });
  return {kart, ac, yukle, degisen, veri: () => v};
};
