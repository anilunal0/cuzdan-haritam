// Öngörü sekmesi: 1, 3, 6 ay ve 1 yıl için tek bir genel görüş. Ağırlığı Türk ve yabancı kurumlarla uzmanların adıyla yazılan beklentileri taşır;
// haberler, fiyatın gidişatı (canlı) ve geçmişte benzer durumlar da katılır. Araştırma gorunum.json'dan gelir. Yatırım tavsiyesi değildir; al ya da sat önerisi üretmez.
window.Gundem = (c) => {
  'use strict';
  const {h, s, ik, tl, gunAd, bugun, yerel, pencere, B, Fiyat, ciz} = c, K = 'cuzdan-gorunum', PY = window.Piyasa({yerel, bugun, Fiyat, duyur: () => { kaydet(); ciz(); }});
  let v = null; const gecerli = (j) => j && /^\d{4}-\d\d-\d\d \d\d:\d\d$/.test(j.t || '') && j.emsal && j.grup && Object.values(j.grup).every((x) => Array.isArray(x.etken) && x.kisa && x.gorus && x.uzman && Array.isArray(x.uzman.a1));
  try { const j = JSON.parse(yerel.al(K)); if (gecerli(j)) v = j; } catch { /* önbellek yok */ }
  try { for (const x of ['cuzdan-gundem', 'cuzdan-gundem-karne', 'cuzdan-gorus', 'cuzdan-gorus-karne', 'cuzdan-gorus-vade']) localStorage.removeItem(x); } catch { /* eski sürümün kayıtları */ }
  let sonBak = 0;
  const tazele = () => { sonBak = 0; yukle(true); return PY.haberAl(true); };
  function yukle(zorla) { PY.yukle(zorla); if (Date.now() - sonBak < 20 * 60000) return; sonBak = Date.now(); fetch('gorunum.json', {cache: 'no-store'}).then((r) => r.ok ? r.json() : null).then((j) => { if (!gecerli(j)) return; const yeni = !v || j.t !== v.t || j.bak !== v.bak; v = j; if (yeni) { yerel.yaz(K, JSON.stringify(j)); kaydet(); ciz(); dispatchEvent(new Event('ongoru')); } }).catch(() => { sonBak = Date.now() - 19 * 60000; }); }
  const gun = (t) => Math.round((Date.parse(bugun()) - Date.parse(t.slice(0, 10))) / 864e5), tarih = (t) => gunAd(t.slice(0, 10)) + (t.slice(0, 4) !== bugun().slice(0, 4) ? ' ' + t.slice(0, 4) : ''), saatli = (t) => `${gun(t) <= 0 ? 'bugün' : gun(t) === 1 ? 'dün' : tarih(t)} ${t.slice(11, 16)}`;
  // Önemli gelişmeler: t olayın günü, s listeye eklendiği an, g etkilediği varlıklar, o önem (3 piyasayı oynatan, 2 bilmekte yarar olan, 1 kayıt)
  const gelisme = () => (v && Array.isArray(v.gelisme) ? v.gelisme : []).filter((x) => x && x.b && x.m && x.k && Array.isArray(x.g) && /^\d{4}-\d\d-\d\d$/.test(x.t || '') && /^\d{4}-\d\d-\d\d \d\d:\d\d$/.test(x.s || ''));
  const grupOf = (k) => B.ALTIN.has(k) || k === 'taki' ? 'altin' : ['gumus', 'usd', 'eur'].includes(k) ? k : null, ANA = {altin: 'gram', gumus: 'gumus', usd: 'usd', eur: 'eur'};
  // Süre: [düğme, veri sırası, cümle, araştırma en çok kaç gün geçerli, ay, gün]
  const VD = {a1: ['1 ay', 0, 'önümüzdeki 1 ayda', 10, 1, 30], a3: ['3 ay', 1, 'önümüzdeki 3 ayda', 15, 3, 90], a6: ['6 ay', 2, 'önümüzdeki 6 ayda', 25, 6, 182], a12: ['1 yıl', 3, 'önümüzdeki 1 yılda', 45, 12, 365]}, vdOku = yerel.al('cuzdan-gorunum-sure'); let vd = VD[vdOku] ? vdOku : 'a1';
  const YON = {1: ['Artış ağır basıyor', 'yuk_', 'M3 17l6-6 4 4 8-8M15 7h6v6', 'Artış'], '-1': ['Düşüş ağır basıyor', 'dus__', 'M3 7l6 6 4-4 8 8M15 17h6v-6', 'Düşüş'], 0: ['Yön belirsiz', 'krs', 'M4 9h13M14 6l3 3-3 3M20 15H7M10 12l-3 3 3 3', 'Belirsiz']};
  const SIM = {
    gidis: 'M7 4v3M7 15v5M5 7h4v8H5zM17 3v5M17 14v5M15 8h4v6h-4z', haber: 'M4 5h13v14H6a2 2 0 0 1-2-2zM17 9h3v8a2 2 0 0 1-2 2M7.5 9h6M7.5 12.5h6M7.5 16h3.5', uzman: 'M4 5h16v11H10l-5 4v-4H4zM8 9h8M8 12h5', gecmis: 'M3.6 12a8.4 8.4 0 1 0 2.5-6L3.6 8.4M3.6 4v4.4H8M12 7.5V12l3 2',
    faiz: 'M18 6L6 18M8 5.6a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4zM16 14a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4z', banka: 'M4 9.5L12 4l8 5.5zM6 10v7M10 10v7M14 10v7M18 10v7M4 20h16', dunya: 'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17zM3.5 12h17M12 3.5c5 5 5 12 0 17M12 3.5c-5 5-5 12 0 17', fabrika: 'M4 20V10l5 3v-3l5 3V5h4l2 15zM8 16.5h.01M12 16.5h.01M16 16.5h.01',
    para: 'M4 8h13M14 5l3 3-3 3M20 16H7M10 13l-3 3 3 3', ucret: 'M4 7h14a2 2 0 0 1 2 2v9H4zM4 7l11-3v3M15.5 13h.01', petrol: 'M12 3.5c3.6 4.3 5.5 7 5.5 10a5.5 5.5 0 0 1-11 0c0-3 1.9-5.7 5.5-10zM9.5 14a2.5 2.5 0 0 0 2.5 2.5', altin: 'M6 17l1.5-5h9l1.5 5zM9 12l1.2-4h3.6L15 12M3.5 20h17',
    denge: 'M12 4v16M7 20h10M5 7h14M5 7l-2.5 6h5zM19 7l-2.5 6h5z', takvim: 'M4 6h16v14H4zM4 11h16M8 3v4M16 3v4', pasta: 'M12 3.5a8.5 8.5 0 1 0 8.5 8.5H12zM15.5 3.5a8.5 8.5 0 0 1 5 5h-5z', dalga: 'M3 12h4l2.5-6 5 12 2.5-6h4', makas: 'M4 8h16M4 16h16M9 5L4 8l5 3M15 13l5 3-5 3', kalkan: 'M12 3l7.5 3v5.5c0 4.5-3.2 7.6-7.5 9.5-4.3-1.9-7.5-5-7.5-9.5V6zM9 12l2.2 2.2L15.2 10', ok: 'M6 9l6 6 6-6', sag: 'M9 6l6 6-6 6', kitap: 'M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11M9 8h6', grafik: 'M4 4v16h16M7 15l4-5 3 3 5-7', cuzdan: 'M4 7h15a1 1 0 0 1 1 1v11H5a1 1 0 0 1-1-1zM4 7l11-3v3M16 13h.01'};
  const oklu = (y, k) => h('i', {class: 'gyo gxo ' + YON[y][1] + (k ? ' ' + k : ''), 'aria-hidden': 'true'}, ik(YON[y][2])), sim = (k) => h('i', {class: 'gxi', 'aria-hidden': 'true'}, ik(SIM[k])), kay = (k) => [].concat(k).flatMap((x, i) => [i > 0 && ', ', h('a', {href: x.u, target: '_blank', rel: 'noopener noreferrer'}, x.ad)]);
  const ham2 = (n) => n.toLocaleString('tr-TR', {maximumFractionDigits: n < 10 ? 4 : n < 100 ? 2 : 0}), yz = (o, b = 1) => { const n = Math.round(Math.abs(o) * 100 * 10 ** b) / 10 ** b; return (n ? o > 0 ? '+' : '−\u2060' : '') + '%' + n.toLocaleString('tr-TR', {maximumFractionDigits: b}); }, fiy = (n) => (n < 1000 ? ham2(n) : ham2(Math.round(n))) + ' TL', isk = (n) => (n > 0 ? '+' : n < 0 ? '−' : '') + tl(Math.abs(n)) + ' TL';
  const sik = (n) => Math.max(-1, Math.min(1, n)), renkS = (o) => o > 0.0005 ? 'art' : o < -0.0005 ? 'aza' : '';

  // ——— Genel görüş: ağırlıklı ortalama (−1 düşüş, +1 artış). Süre uzadıkça kurumların beklentisi daha çok sayılır.
  const AG = {a1: {uzman: 0.3, haber: 0.35, gidis: 0.2, gecmis: 0.15}, a3: {uzman: 0.4, haber: 0.3, gidis: 0.15, gecmis: 0.15}, a6: {uzman: 0.5, haber: 0.25, gidis: 0.1, gecmis: 0.15}, a12: {uzman: 0.5, haber: 0.25, gidis: 0.1, gecmis: 0.15}};
  const taze = (d) => v && gun(v.t) <= VD[d][3], AD = {uzman: 'kurumların ve uzmanların beklentisi', haber: 'haberler ve gelişmeler', gidis: 'fiyatın gidişatı', gecmis: 'geçmişte benzer durumlar'};
  function gidis(g, d) {
    const r = PY.seri(g), o = r && PY.oynama(g); if (!o) return null; const z = (n, i) => sik((PY.deg(g, n) || 0) / (o * Math.sqrt(i) * 1.5));
    if (d === 'a1') return 0.6 * z(30, 21) + 0.4 * z(90, 63); if (d === 'a3') return 0.5 * z(30, 21) + 0.5 * z(90, 63); if (r.length < 200) return null;
    const uz = sik((r[r.length - 1].p / (r.slice(-200).reduce((a, x) => a + x.p, 0) / 200) - 1) / (o * 8)); return 0.5 * (d === 'a6' ? z(182, 125) : z(365, 250)) + 0.5 * uz;
  }
  function gorus(g, d) {
    const x = v.grup[g], i = VD[d][1], t = taze(d), ort = (l) => l.length ? l.reduce((a, y) => a + y, 0) / l.length : null, e = x.etken.filter((y) => y.v[i] > 0), ea = e.filter((y) => y.y), eg = ea.reduce((a, y) => a + y.v[i], 0), q = {gidis: gidis(g, d)}, u = t ? x.uzman[d] || [] : [];
    if (t) { q.uzman = ort(u.map((y) => y.y)); q.haber = eg ? ea.reduce((a, y) => a + y.y * y.v[i], 0) / eg : null; q.gecmis = ort(x.emsal.filter((y) => y.v[i]).map((y) => y.y)); }
    const l = Object.keys(AG[d]).filter((k) => q[k] != null), top = l.reduce((a, k) => a + AG[d][k], 0), p = top ? l.reduce((a, k) => a + AG[d][k] * q[k], 0) / top : 0, yon = p >= 0.2 ? 1 : p <= -0.2 ? -1 : 0;
    const say = [1, 0, -1].map((y) => u.filter((w) => w.y === y).length), pay = u.length && yon ? say[yon > 0 ? 0 : 2] / u.length : 0, ters = l.some((k) => q[k] * yon <= -0.15);
    // Güven: kurumların ne kadarı aynı yönde, diğer göstergeler ters düşüyor mu? Çok oynak olan altın ve gümüşte "yüksek" verilmez.
    return {p, yon, q, u, say, gv: u.length < 4 ? 0 : pay >= 0.8 && !ters && !x.oynak ? 2 : pay >= 0.65 ? 1 : 0, tam: t, etken: e, emsal: x.emsal.filter((y) => y.v[i])};
  }

  // ——— Karne: her araştırmadaki yön saklanır, süresi dolunca kayıtlardaki fiyatla karşılaştırılır.
  const KA = 'cuzdan-gorunum-karne', kayit = () => { try { const l = JSON.parse(yerel.al(KA)); return Array.isArray(l) ? l : []; } catch { return []; } };
  function kaydet() { if (!v || gun(v.t) > 3 || !PY.seri('altin')) return; const t = v.t.slice(0, 10), hep = kayit(); if (hep.some((x) => x.t === t && (x.s || v.t) === v.t)) return; const l = hep.filter((x) => x.t !== t); const q = {}; for (const g of Object.keys(v.grup)) q[g] = Object.keys(VD).map((d) => gorus(g, d).yon); yerel.yaz(KA, JSON.stringify([...l, {t, q, s: v.t}].slice(-400))); }
  function karne(d) { let n = 0, t = 0; for (const x of kayit()) { const b = PY.ekle(x.t, VD[d][5]); if (b >= bugun()) continue; for (const [g, y] of Object.entries(x.q)) { const s_ = PY.seri(g), a = s_ && PY.once(s_, x.t), z = s_ && PY.once(s_, b), yy = y[VD[d][1]]; if (!a || !z || !yy) continue; t++; if (Math.sign(z.p - a.p) === yy) n++; } } return {n, t}; }
  // Son araştırmada bir aylık görüşü değişen, elde bulunan varlıklar (bildirim için)
  function degisen(p) { if (!v || !taze('a1')) return []; const l = kayit(), b = l[l.length - 1], a = l[l.length - 2]; if (!a || !b) return []; return elde(p).filter((g) => p.acik.length && a.q[g] && b.q[g] && a.q[g][0] !== b.q[g][0]).map((g) => ({g, t: b.t, ad: v.grup[g].ad, yon: b.q[g][0], ozet: v.grup[g].kisa.a1})); }
  // Bildirim için: dünden beri eklenen ve bilinmesi gereken gelişmeler, eklendikleri ana göre bir arada
  function yeniler(p) {
    if (!v || !p.acik.length) return []; const e = elde(p), m = new Map(); for (const x of gelisme()) if (x.o >= 2 && gun(x.s) <= 1 && x.g.some((g) => e.includes(g))) m.set(x.s, [...(m.get(x.s) || []), x]);
    return [...m].map(([s_, l]) => { l.sort((a, b) => b.o - a.o); const g = l[0].g.find((a) => e.includes(a)); return {s: s_, g, o: l[0].o, b: l.length > 1 ? `Piyasada ${l.length} yeni gelişme` : `${v.grup[g].ad} için yeni gelişme`, m: l.length > 1 ? l.map((x) => x.b).join('. ') + '.' : `${l[0].b}. ${l[0].m}`}; });
  }
  // Ay özeti için: dönemdeki fiyat değişimi, önemli gelişmeler ve bir aylık öngörülerin sonucu
  function donem(bas, bit, p) {
    if (!v || !PY.seri('altin')) return null; const son = bit < bugun() ? bit : bugun(), e = p.acik.length ? elde(p) : [], sira = (g) => e.includes(g) ? e.indexOf(g) : 9;
    const l = Object.keys(v.grup).map((g) => { const r = PY.seri(g), a = r && PY.once(r, PY.ekle(bas, -1)), z = r && PY.once(r, son); return a && z && z.t > a.t ? {g, ad: v.grup[g].birim, o: z.p / a.p - 1, var: e.includes(g)} : null; }).filter(Boolean).sort((a, b) => sira(a.g) - sira(b.g));
    const hr = hareket(p).l.filter((x) => x.t >= bas && x.t <= son), gl = gelisme().filter((x) => x.t >= bas && x.t <= son).sort((a, b) => b.o - a.o || (a.t < b.t ? 1 : -1)).slice(0, 4).sort((a, b) => a.t < b.t ? -1 : 1);
    const biten = new Map(), suren = new Map(); let n = 0, top = 0, ilk = null;
    for (const x of kayit()) {
      const b = PY.ekle(x.t, 30); if (!ilk || b < ilk) ilk = b; const bitti = b < bugun() && b >= bas && b <= son, surer = !bitti && x.t >= bas && x.t < son && b > son; if (!bitti && !surer) continue;
      for (const [g, y] of Object.entries(x.q)) { if (!y[0]) continue; const r = PY.seri(g), a = r && PY.once(r, x.t), z = r && PY.once(r, bitti ? b : son); if (!a || !z || z.t <= a.t) continue; const o = z.p / a.p - 1, tut = Math.sign(o) === y[0]; if (bitti) { top++; if (tut) n++; } const m = bitti ? biten : suren; if (!m.has(g)) m.set(g, {g, ad: v.grup[g].birim, y: y[0], o, tut, t: x.t, b}); }
    }
    return {l, kz: hr.length ? hr.reduce((a, x) => a + x.d, 0) : null, gl, biten: [...biten.values()], suren: [...suren.values()].filter((x) => !biten.has(x.g)), n, top, ilk, saat: saatli(v.t)};
  }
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
  const sureAd = (ms) => { const s_ = ms / 36e5; return s_ < 1 ? `${Math.max(1, Math.round(ms / 6e4))} dakika` : s_ < 36 ? `${Math.round(s_)} saat` : `${Math.round(s_ / 24)} gün`; };

  // ——— Siz yokken
  let yk = null;
  function yokken(p) { const y = PY.yokken(); if (!y) return null; if (!yk || yk.t !== y.t) yk = {t: y.t, sure: sureAd(Date.now() - y.t), l: elde(p).filter((g) => y.f[g] && Fiyat.al(ANA[g])).map((g) => [g, Fiyat.al(ANA[g]).al / y.f[g] - 1]), d: p.acik.length && y.d > 0 ? p.deger - y.d : null}; return {...yk, haber: y.haber, gun: y.gun}; }
  function yokB(p) { const y = yokken(p); return y && y.l.length ? h('div', {class: 'gxy'}, h('b', {}, `Son girişinizden beri (${y.sure})`), h('div', {}, y.l.map(([g, o]) => h('span', {}, v.grup[g].birim + ' ', h('b', {class: renkS(o)}, yz(o)))), y.d != null && h('span', {}, 'Birikiminiz ', h('b', {class: y.d > 0 ? 'art' : y.d < 0 ? 'aza' : ''}, isk(y.d))), y.haber > 0 && h('span', {}, `${y.haber} yeni haber`))) : null; }

  let girT = 0; function giris(p) { if (!Fiyat.yeni() || Date.now() - girT < 6e4) return; girT = Date.now(); if (PY.yokken()) yokken(p); PY.girisYaz(p.deger); }

  // ——— Portföy ekranı: kazanç ve kayıp, birikimin gelişimi
  const pzt = (t) => PY.ekle(t, -((new Date(t + 'T12:00:00Z').getUTCDay() + 6) % 7)), gt = (t, o) => new Date(t + 'T12:00:00').toLocaleDateString('tr-TR', o), rn = (n) => n > 0 ? 'art' : n < 0 ? 'aza' : '';
  const secici = (l, k, f) => h('div', {class: 'gxv', st: {'--n': l.length}, role: 'group'}, l.map(([a, b]) => h('button', {type: 'button', 'aria-pressed': String(a === k), onclick: () => f(a)}, b)));
  // Üstünde tutarı, altında tarihi yazan çubuklar. k: [[tarih, tutar]], alt: tarih yazısı, sec: dokunulan çubuk
  function cubuklar(k, alt, sec, isr) {
    const W = 340, g = W / Math.max(k.length, 5), art = Math.max(0, ...k.map((x) => x[1])), eks = Math.min(0, ...k.map((x) => x[1])), H = 92, bo = H / (art - eks || 1), y0 = 18 + art * bo, dip = y0 - eks * bo + (eks < 0 ? 18 : 4), im = [];
    const kis = (n) => (n < 0 ? '−' : isr ? '+' : '') + (Math.abs(n) >= 9999.5 ? tl(Math.abs(n) / 1000) + ' bin' : tl(Math.abs(n))), yaz = (i) => { im.forEach((e, j) => e.classList.toggle('s', j === i)); sec(i); };
    const svg = s('svg', {viewBox: `0 0 ${W} ${dip + 18}`, class: 'gxh_', role: 'img', 'aria-label': k.map(([t, d]) => `${alt(t)} ${tl(d)} TL`).join(', ')}, s('line', {x1: 0, x2: k.length * g, y1: y0, y2: y0, class: 'gxn'}), ...k.map(([t, d], i) => {
      const x = i * g + g / 2, b = Math.max(2, Math.abs(d) * bo), gn = Math.min(g * 0.62, 36); return im[i] = s('g', {}, s('rect', {x: x - gn / 2, width: gn, y: d >= 0 ? y0 - b : y0, height: b, rx: 4, class: !isr && d >= 0 ? 'o' : d >= 0 ? 'y' : 'd'}), s('text', {x, y: d >= 0 ? y0 - b - 6 : y0 + b + 14, class: 'gxh1'}, Math.round(d) ? kis(d) : '0'), s('text', {x, y: dip + 14, class: 'gxh2'}, alt(t)));
    }));
    const tut = (e) => { const r = svg.getBoundingClientRect(); yaz(Math.max(0, Math.min(k.length - 1, Math.floor((e.clientX - r.left) / r.width * W / g)))); }; svg.addEventListener('pointerdown', tut); svg.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' || e.buttons) tut(e); }); yaz(k.length - 1); return svg;
  }
  const ayKisa = (t) => t === bugun().slice(0, 7) ? 'Bu ay' : gt(t + '-15', {month: 'short'}), ayUzun = (t) => t === bugun().slice(0, 7) ? 'bu ay' : gt(t + '-15', {month: 'long', year: 'numeric'}) + ' ayında';
  const SK = {gun: ['Günlük', 7, (t) => t, 'günün'], hafta: ['Haftalık', 5, pzt, 'haftanın'], ay: ['Aylık', 6, (t) => t.slice(0, 7), 'ayın']}; let sk = SK[yerel.al('cuzdan-degisim')] ? yerel.al('cuzdan-degisim') : 'gun';
  function degisim(p) {
    yukle(); if (v) giris(p); if (!p.acik.length) return null; const {l} = hareket(p); if (!l.length) return null; const kap = h('section', {class: 'bol'});
    const cizD = () => {
      const [, N, an, ek] = SK[sk], bu = an(bugun()), m = new Map(); for (const x of l) m.set(an(x.t), (m.get(an(x.t)) || 0) + x.d); const k = [...m].slice(-N), top = k.reduce((a, x) => a + x[1], 0);
      const alt = (t) => sk === 'gun' ? t === bu ? 'Bugün' : gt(t, {weekday: 'short'}) : sk === 'hafta' ? t === bu ? 'Bu hafta' : gt(t, {day: 'numeric', month: 'short'}) : ayKisa(t);
      const uzun = (t) => sk === 'ay' ? ayUzun(t) : t === bu ? {gun: 'bugün', hafta: 'bu hafta'}[sk] : sk === 'gun' ? gt(t, {day: 'numeric', month: 'long', weekday: 'long'}) + ' günü' : `${gt(t, {day: 'numeric', month: 'long'})} haftasında`;
      const oku = h('p', {class: 'gxx', 'aria-live': 'polite'}), sec = (i) => { const [t, d] = k[i]; oku.replaceChildren(`Birikiminiz ${uzun(t)} `, ...(Math.round(d) ? [h('b', {class: rn(d)}, `${tl(Math.abs(d))} TL`), d > 0 ? ' değer kazandı.' : ' değer kaybetti.'] : ['değişmedi.'])); }; if (k.length < 2) sec(0);
      kap.replaceChildren(Bilgi(h('h2', {}, 'Kazanç ve kayıp'), 'Fiyatlar değiştikçe birikiminizin değerinin ne kadar arttığını ya da azaldığını gösterir. Yeni alımlarınız kazanç sayılmaz. Bir çubuğa dokunarak o günü okuyabilirsiniz.'), secici(Object.entries(SK).map(([a, x]) => [a, x[0]]), sk, (a) => { sk = a; yerel.yaz('cuzdan-degisim', a); cizD(); }), oku,
        ...(k.length > 1 ? [cubuklar(k, alt, sec, true), h('p', {class: 'gxtp'}, h('span', {}, `Son ${k.length} ${ek} toplamı`), h('b', {class: rn(top)}, isk(top)))] : [h('p', {class: 'mut kk'}, 'Grafik, birkaç gün sonra burada görünecek.')]));
    };
    cizD(); return kap;
  }
  // Her gün için: elde olanın o günkü değeri ve ona ödenen para (ortalama maliyetle)
  function buyume(p) {
    const ref = PY.seri('altin'); if (!ref) return null; const ilk = p.tum.reduce((a, x) => x.is.length && (!a || x.is[0].tarih < a) ? x.is[0].tarih : a, null), bas = PY.ekle(bugun(), -365), l = ref.filter((x) => x.t >= ilk && x.t >= bas).map((x) => ({t: x.t, d: 0, m: 0})); if (!ilk || l.length < 2) return null;
    for (const x of p.tum) { const g = grupOf(x.k), r = g && x.f ? PY.seri(g) : null, fy = r && new Map(r.map((y) => [y.t, x.f * y.p / r[r.length - 1].p])); let a = 0, mik = 0, mal = 0; for (const q of l) { while (a < x.is.length && x.is[a].tarih <= q.t) { const i = x.is[a++]; if (i.yon === 'al') { mik += i.miktar; mal += i.tutar; } else { mal -= mik > 0 ? mal / mik * i.miktar : 0; mik -= i.miktar; } } if (mik > 1e-9) { q.d += x.f ? mik * ((fy && fy.get(q.t)) || x.f) : mal; q.m += mal; } } }
    return l;
  }
  let gs = yerel.al('cuzdan-gelisim') === 'alim' ? 'alim' : 'deger';
  function gelisim(p, alim) {
    const kap = h('section', {class: 'bol'}), l = buyume(p), ay = bugun().slice(0, 7);
    const deger = () => {
      if (!l) return [h('p', {class: 'mut kk'}, 'İlk alımınızdan birkaç gün sonra grafik burada görünecek.')];
      const W = 340, H = 130, enb = Math.max(...l.map((x) => Math.max(x.d, x.m))), enk = Math.min(...l.map((x) => Math.min(x.d, x.m))) * 0.9, X = (i) => 3 + i / (l.length - 1) * (W - 6), Y = (n) => 8 + (enb - n) / (enb - enk || 1) * (H - 12), yol = (k) => l.map((x, i) => k === 'm' && i ? `H${X(i).toFixed(1)}V${Y(x.m).toFixed(1)}` : `${i ? 'L' : 'M'}${X(i).toFixed(1)} ${Y(x[k]).toFixed(1)}`).join('');
      const im = s('g', {class: 'gim'}), tr = h('p', {class: 'mut kk'}), a = h('b'), b = h('b'), c_ = h('b'), yaz = (i) => { const x = l[i], f = x.d - x.m; tr.textContent = i === l.length - 1 ? 'Bugün' : gunAd(x.t) + ' ' + x.t.slice(0, 4); a.textContent = `${tl(x.m)} TL`; b.textContent = `${tl(x.d)} TL`; c_.textContent = isk(f); c_.className = rn(f); im.replaceChildren(s('line', {x1: X(i), x2: X(i), y1: 4, y2: H}), s('circle', {cx: X(i), cy: Y(x.d), r: 4.5})); };
      const svg = s('svg', {viewBox: `0 0 ${W} ${H + 20}`, class: 'ggr', role: 'img', 'aria-label': `Birikiminizin değeri ${tl(l[0].d)} TL’den ${tl(l[l.length - 1].d)} TL’ye geldi`}, s('path', {d: `${yol('d')}V${H}H3Z`, class: 'gxal'}), s('path', {d: yol('m'), class: 'gxod'}), s('path', {d: yol('d'), class: 'gxc'}), s('text', {x: 3, y: H + 16, class: 'gtr'}, gt(l[0].t, {day: 'numeric', month: 'short', year: l[0].t.slice(0, 4) !== ay.slice(0, 4) ? 'numeric' : undefined})), s('text', {x: W - 3, y: H + 16, class: 'gtr', 'text-anchor': 'end'}, 'Bugün'), im);
      const tut = (e) => { const r = svg.getBoundingClientRect(); yaz(Math.max(0, Math.min(l.length - 1, Math.round(((e.clientX - r.left) / r.width * W - 3) / (W - 6) * (l.length - 1))))); }; svg.addEventListener('pointerdown', (e) => { try { svg.setPointerCapture(e.pointerId); } catch { /* yok */ } tut(e); }); svg.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' || e.buttons) tut(e); }); svg.addEventListener('pointerup', () => yaz(l.length - 1)); svg.addEventListener('pointerleave', () => yaz(l.length - 1)); yaz(l.length - 1);
      return [tr, h('dl', {class: 'gxbd'}, h('div', {}, h('dt', {}, h('i', {class: 'k'}), 'Ödediğiniz'), h('dd', {}, a)), h('div', {}, h('dt', {}, h('i', {class: 'd'}), 'Değeri'), h('dd', {}, b)), h('div', {}, h('dt', {}, 'Fark'), h('dd', {}, c_))), svg];
    };
    const aylik = () => { const k = alim(), oku = h('p', {class: 'gxx', 'aria-live': 'polite'}), top = k.reduce((a, x) => a + x[1], 0); return [oku, cubuklar(k, ayKisa, (i) => { const [t, d] = k[i], A = ayUzun(t); oku.replaceChildren(A[0].toLocaleUpperCase('tr') + A.slice(1) + ' ', ...(Math.round(d) ? [h('b', {}, `${tl(Math.abs(d))} TL`), d > 0 ? ' birikim yaptınız.' : ' birikim bozdurdunuz.'] : ['birikim yapmadınız.'])); }, false), h('p', {class: 'gxtp'}, h('span', {}, 'Aylık ortalama'), h('b', {}, `${tl(top / k.length)} TL`))]; };
    const cizG = () => kap.replaceChildren(Bilgi(h('h2', {}, 'Birikiminizin gelişimi'), 'Düz çizgi birikiminizin değeri, kesik çizgi ödediğiniz paradır. Düz çizgi üstteyse kârdasınız. Önceki günler için grafiğe dokunup kaydırın.'), secici([['deger', 'Toplam değer'], ['alim', 'Aylık birikim']], gs, (a) => { gs = a; yerel.yaz('cuzdan-gelisim', a); cizG(); }), ...(gs === 'deger' ? deger() : aylik())); cizG(); return kap;
  }

  // ——— Grafik: geçmiş kayıtlar ve olası aralık. Bugünkü fiyat sıfır çizgisidir.
  function oran(g, t) { // t: yıl. [alt, orta, üst]
    const x = v.grup[g], q = v.kur, o = (q.on2 / q.simdi) ** t, a = x.aralik && x.aralik[vd]; if (a) { const k = t * 12 / VD[vd][4], s_ = g === 'usd' ? q.simdi : x.beklenti.simdi, c_ = g === 'usd' ? 1 : o; return [(a.alt / s_) ** k * c_, o, (a.ust / s_) ** k * c_]; }
    if (x.oynak) { const e = Math.exp(x.oynak.v / 100 * Math.sqrt(t)); return [o / e, o, o * e]; } const b = x.beklenti; if (!b) return null; const k = g === 'usd' ? 1 : o; return [(b.alt / b.simdi) ** t * k, o, (b.ust / b.simdi) ** t * k];
  }
  function grafik(g) {
    const [ad_, , , , ay, gg] = VD[vd], T = ay / 12, pay_ = 0.5, solA = `${ad_} önce`, sagA = `${ad_} sonra`, r = PY.seri(g), x = v.grup[g]; if (!r || gun(v.t) > 45 || !oran(g, T)) return null;
    const son = r[r.length - 1], bas = PY.ekle(son.t, -gg), gec = r.filter((a) => a.t >= bas), W = 340, H = 206, SAG = 48, UST = 12, ALT = 26, G0 = 4, GN = W - SAG - G0, XB = G0 + GN * pay_, metal = !!x.oynak, N = 40, P = Array.from({length: N + 1}, (_, i) => i ? oran(g, T * i / N) : [1, 1, 1]), F = P[N];
    const q = gec.map((a) => [XB - (XB - G0) * (Date.parse(son.t) - Date.parse(a.t)) / (gg * 864e5), a.p / son.p, a]), hep = [...q.map((a) => a[1]), F[0], F[2]]; let enk = Math.min(...hep), enb = Math.max(...hep); const py = (enb - enk) * 0.08 || 0.01; enk -= py; enb += py;
    const Y = (o) => UST + (enb - o) / (enb - enk) * (H - UST - ALT), XF = (i) => XB + i / N * (W - SAG - XB), yol = (l) => l.map((a, i) => `${i ? 'L' : 'M'}${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join(''), ar = (enb - enk) * 100, ad = [0.25, 0.5, 1, 2, 5, 10, 20, 50, 100].find((a) => ar / a <= 5) || 100, iz = []; for (let n = Math.ceil((enk - 1) * 100 / ad) * ad; n <= (enb - 1) * 100 + 1e-9; n += ad) iz.push(Math.round(n * 100) / 100);
    const bant = yol(P.map((a, i) => [XF(i), Y(a[2])])) + [...P].reverse().map((a, i) => `L${XF(N - i).toFixed(1)} ${Y(a[0]).toFixed(1)}`).join('') + 'Z', im = s('g', {class: 'gim'}), okuK = h('div', {class: 'gok', 'aria-live': 'polite'}), bs = ay > 3 ? 0 : 1;
    const ku = (b, o, sn) => h('div', {class: sn}, h('span', {}, b), h('b', {}, yz(o - 1, bs)), h('small', {}, fiy(son.p * o)));
    const ileri = (i) => { const a = P[i]; okuK.replaceChildren(h('p', {class: 'mut kk'}, i === N ? sagA : tarih(PY.ekle(son.t, Math.max(1, Math.round(T * 365 * i / N))))), h('div', {class: 'gou'}, ku(metal ? 'Düşerse' : 'Düşük tahmin', a[0], a[0] < 0.9995 ? 'asa' : 'orta'), ku('Ortada', a[1], 'orta'), ku(metal ? 'Yükselirse' : 'Yüksek tahmin', a[2], a[2] > 1.0005 ? 'cik' : 'orta'))); im.replaceChildren(s('line', {x1: XF(i), x2: XF(i), y1: UST, y2: H - ALT}), ...[0, 1, 2].map((j) => s('circle', {cx: XF(i), cy: Y(a[j]), r: 4}))); };
    const geri = (a) => { okuK.replaceChildren(h('p', {class: 'mut kk'}, tarih(a[2].t)), h('div', {class: 'gou tek'}, h('div', {}, h('span', {}, 'O günkü fiyat'), h('b', {}, fiy(a[2].p)), h('small', {}, `O günden bugüne ${yz(1 / a[1] - 1)}`)))); im.replaceChildren(s('line', {x1: a[0], x2: a[0], y1: UST, y2: H - ALT}), s('circle', {cx: a[0], cy: Y(a[1]), r: 4})); };
    const svg = s('svg', {viewBox: `0 0 ${W} ${H}`, class: 'ggr', role: 'img', 'aria-label': `${x.birim}: ${solA} ile bugün arasındaki fiyat ve ${sagA.toLocaleLowerCase('tr')} için olası aralık ${yz(F[0] - 1, bs)} ile ${yz(F[2] - 1, bs)}`},
      s('defs', {}, s('clipPath', {id: 'gust'}, s('rect', {x: 0, y: 0, width: W, height: Math.max(0, Y(1))})), s('clipPath', {id: 'galt'}, s('rect', {x: 0, y: Y(1), width: W, height: Math.max(0, H - Y(1))}))),
      ...iz.map((n) => s('g', {class: n ? 'giz' : 'giz sfr'}, s('line', {x1: G0, x2: W - SAG, y1: Y(1 + n / 100), y2: Y(1 + n / 100)}), s('text', {x: W - SAG + 6, y: Y(1 + n / 100) + 4}, n ? yz(n / 100, ad < 1 ? 2 : 0) : 'Bugün'))),
      s('path', {d: bant, class: 'gyk', 'clip-path': 'url(#gust)'}), s('path', {d: bant, class: 'gas', 'clip-path': 'url(#galt)'}), s('path', {d: yol(P.map((a, i) => [XF(i), Y(a[1])])), class: 'gorta'}), s('path', {d: yol(q.map((a) => [a[0], Y(a[1])])), class: 'gxc'}), s('line', {x1: XB, x2: XB, y1: UST, y2: H - ALT, class: 'gxn'}),
      s('text', {x: G0, y: H - 6, class: 'gtr'}, solA), s('text', {x: W - SAG, y: H - 6, class: 'gtr', 'text-anchor': 'end'}, sagA), im);
    const tut = (e) => { const k = svg.getBoundingClientRect(), px = (e.clientX - k.left) / k.width * W; if (px >= XB || !q.length) ileri(Math.max(0, Math.min(N, Math.round((px - XB) / (W - SAG - XB) * N)))); else geri(q.reduce((a, b) => Math.abs(b[0] - px) < Math.abs(a[0] - px) ? b : a)); };
    svg.addEventListener('pointerdown', (e) => { try { svg.setPointerCapture(e.pointerId); } catch { /* yok */ } tut(e); }); svg.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' || e.buttons) tut(e); }); svg.addEventListener('pointerleave', () => ileri(N)); ileri(N);
    const o = yz(F[1] - 1, bs);
    return h('section', {class: 'bol ggk'}, h('p', {class: 'mut kk'}, `Bugün ${fiy(son.p)}. Günleri görmek için grafiğe dokunun.`), okuK, svg, h('div', {class: 'gbl kk'}, h('span', {}, h('i', {class: 'gxl'}), 'Geçmiş: gerçekleşen fiyat'), h('span', {}, h('i', {class: 'gly'}), 'Gelecek: olası aralık')), h('p', {}, aralikNot(g, o)));
  }
  function aralikNot(g, o) { const x = v.grup[g], a = x.aralik && x.aralik[vd]; return x.oynak ? `Dünya fiyatı aynı kalsa bile doların beklenen artışı fiyatı yaklaşık ${o.slice(1)} yukarı taşır. Kabaca üç olasılıktan ikisi renkli alanda kalır, biri dışına çıkar.` : g === 'usd' ? ['Renkli alan bankaların beklentisidir. ', a && [a.m, ' ', kay(a.k), `, ${tarih(a.t)}. `], 'Ani sıçramalar bunun dışında kalabilir.'] : 'Renkli alan, bankaların euro/dolar tahminleriyle doların beklenen artışını birleştirir.'; }

  // ——— Geçmiş örnek: gerçekleşen değişimler
  function emsal(k) {
    const e = v.emsal[k]; if (!e) return null; const enb = e.s ? Math.max(...e.s.map((x) => Math.abs(x[1])), 1) : 1, eks = e.s && e.s.some((x) => x[1] < 0), art = e.s && e.s.some((x) => x[1] > 0), sf = eks && art ? 50 : eks ? 100 : 0, bir_ = eks && art ? 50 : 100;
    return h('div', {class: 'gxm'}, h('p', {class: 'gxm_'}, sim('gecmis'), h('b', {}, e.b)), e.n && h('div', {class: 'gxn_'}, h('p', {}, h('b', {}, `${e.n[1]} ${e.n[2]} ${e.n[0]} tanesinde ${e.n[3]}`)), h('div', {class: 'gxp'}, h('i', {st: {width: e.n[0] / e.n[1] * 100 + '%'}}))),
      e.s && h('div', {class: 'gxt'}, e.s.map(([a, n]) => h('div', {}, h('span', {}, a), h('span', {class: 'gxq'}, h('i', {class: n > 0 ? 'y' : n < 0 ? 'd' : '', st: {left: (n < 0 ? sf - Math.abs(n) / enb * bir_ : sf) + '%', width: Math.max(1.5, Math.abs(n) / enb * bir_) + '%'}})), h('b', {class: n > 0 ? 'art' : n < 0 ? 'aza' : ''}, yz(n / 100))))), h('p', {}, e.m), h('p', {class: 'mut kk'}, 'Kaynak: ', kay(e.k)));
  }

  // ——— Öngörü sayfası: üstte görüş, fiyatın dünü, bugünü ve olası yarını, bilinmesi gerekenler; ayrıntılar pencerede açılır
  let sec = yerel.al('cuzdan-gorunum-varlik'); const secili = () => sec && v.grup[sec] ? sec : elde(B.portfoy())[0];
  // Neden-sonuç cümlesi: nedenlerde z, gelişmelerde metnin ilk cümlesi. Eski önbellekteki üç parçalı z gösterilmez.
  const nedenC = (e) => e.z ? (e.z.length === 1 ? e.z[0] : '') : (e.m.match(/^.*?[.](?=\s|$)/) || [''])[0];
  function neden(e) { return h('details', {class: 'get gxf'}, h('summary', {}, sim(e.i), h('span', {class: 'gmt'}, h('b', {}, e.b), h('span', {class: 'gzn'}, nedenC(e))), ik(SIM.ok)), h('p', {}, e.a), h('p', {class: 'mut kk'}, 'Kaynak: ', kay(e.k), `, ${tarih(e.t)}`), e.o && emsal(e.o)); }
  function bek(b) {
    const enb = Math.max(b.ust, b.simdi) * 1.04, enk = Math.min(b.alt, b.simdi) * 0.96, X = (n) => (n - enk) / (enb - enk) * 100;
    return h('div', {class: 'gbk'}, h('b', {}, b.b), h('div', {class: 'gba', role: 'img', 'aria-label': `Şimdi ${ham2(b.simdi)}, beklenti ${ham2(b.alt)} ile ${ham2(b.ust)} arası ${b.br}`}, h('i', {class: 'gbr', st: {left: X(b.alt) + '%', width: X(b.ust) - X(b.alt) + '%'}}), h('i', {class: 'gbs', st: {left: X(b.simdi) + '%'}})),
      h('div', {class: 'gbl kk'}, h('span', {}, h('i', {class: 'gbs'}), `Şimdi ${ham2(b.simdi)} ${b.br}`), h('span', {}, h('i', {class: 'gbr'}), `Beklenti ${ham2(b.alt)}–${ham2(b.ust)} ${b.br}`)), h('p', {class: 'mut kk'}, b.m, ' ', kay(b.k), `, ${tarih(b.t)}`));
  }
  const sayiM = (o) => [[o.say[0], 'artış'], [o.say[1], 'yatay'], [o.say[2], 'düşüş']].filter((x) => x[0]).map((x) => x.join(' ')).join(', ');
  const cubuk = (o) => h('div', {class: 'gxcb', role: 'img', 'aria-label': sayiM(o)}, ['y', 'k', 'd'].map((k, i) => o.say[i] > 0 && h('i', {class: k, st: {flex: String(o.say[i])}}, String(o.say[i]))));
  // Bir varlıkta kullanılan bütün yayınlar: ad, adres, en yeni tarih, nerede kullanıldığı
  function kaynaklar(g) {
    const m = new Map(), ek = (k, t, kim) => { const a = m.get(k.u) || {k, t, kim: new Set()}; if (t > a.t) a.t = t; if (kim) a.kim.add(kim); m.set(k.u, a); }, x = v.grup[g];
    for (const d of Object.keys(VD)) for (const u of x.uzman[d] || []) ek(u.k, u.t, u.ad); for (const e of x.etken) ek(e.k, e.t); if (x.beklenti) ek(x.beklenti.k, x.beklenti.t); return [...m.values()].sort((a, b) => a.t < b.t ? 1 : -1);
  }
  function hero(g, o) {
    const x = v.grup[g], r = PY.seri(g);
    if (!o.tam) return h('div', {class: 'kutu gxz'}, h('b', {}, `Araştırma ${gun(v.t)} gün önceye ait.`), h('p', {}, `${VD[vd][0]} için eski kaldığından görüş gösterilmiyor. Fiyatlar canlı hesaplanmaya devam ediyor.`));
    const a = r && PY.once(r, v.t.slice(0, 10)), oy = PY.oynama(g), k = a && a.t < r[r.length - 1].t ? r[r.length - 1].p / a.p - 1 : 0;
    return h('div', {class: 'kutu gxz'}, h('div', {class: 'gxj'}, ibre(o.p, o.yon), h('div', {}, h('small', {}, `${x.birim}, ${VD[vd][2]}`), h('b', {class: YON[o.yon][1]}, YON[o.yon][0]), h('span', {class: 'gxgv'}, h('span', {class: 'gxgn', 'aria-hidden': 'true'}, [0, 1, 2].map((i) => h('i', {class: i <= o.gv ? 'd' : ''}))), `Güven: ${['düşük', 'orta', 'yüksek'][o.gv]}`))),
      h('p', {class: 'gxks'}, x.kisa[vd]), serit(g),
      oy && Math.abs(k) > oy * 2 && h('p', {class: 'gkn kk'}, h('b', {}, `Fiyat araştırmadan bu yana ${yz(k)} oynadı. `), 'Bu görüş son hareketi içermiyor.'));
  }
  // Kurumların tahminleri çoğunlukla dolar cinsindendir; üstteki görüş ise TL fiyatı içindir.
  const olcu = (g) => ({altin: 'Çoğu, altının dolar cinsinden dünya fiyatı için.', gumus: 'Çoğu, gümüşün dolar cinsinden dünya fiyatı için.', eur: 'Çoğu, euronun dolar karşısındaki değeri için.'})[g];
  const kurum = (g, o) => o.tam && o.u.length > 1 && h('section', {class: 'bol'}, h('h3', {}, 'Kurumlar ne bekliyor?'), h('button', {type: 'button', class: 'kutu gxku', onclick: () => sayfa('uzman')}, cubuk(o), h('span', {class: 'gxoa'}, [['y', 'artış'], ['k', 'yatay'], ['d', 'düşüş']].map(([c_, b], i) => o.say[i] > 0 && h('span', {}, h('i', {class: c_}), `${o.say[i]} ${b}`)), ik(SIM.sag))), olcu(g) && h('p', {class: 'mut kk'}, olcu(g)));
  // Fiyat (TL): bugün → süre kadar sonra olası aralık
  function serit(g) {
    const r = PY.seri(g), F = oran(g, VD[vd][4] / 12); if (!r || !F) return null; const p = r[r.length - 1].p, ad = VD[vd][0], hc = (a, n, m, c_) => h('span', {class: c_}, h('small', {}, a), h('b', {}, n), m), f = (n) => fiy(n).replace(' TL', '');
    return h('div', {class: 'gxsc'}, hc('Bugün', fiy(p)), hc(`${ad} sonra olası aralık`, `${f(p * F[0])} – ${fiy(p * F[2])}`, null, 'son'));
  }
  function bilin(g, o) {
    const i = VD[vd][1], enb = (y) => o.etken.filter((e) => e.y === y).sort((a, b) => b.v[i] - a.v[i])[0], a = enb(1), b = enb(-1), son = PY.ekle(bugun(), Math.max(45, VD[vd][5])), l = v.olay.filter((x) => x.t >= bugun() && x.t <= son && x.e.includes(g)).slice(0, 2);
    const sat = (sol, k, b, git) => h(git ? 'button' : 'div', git ? {type: 'button', class: 'gxw', onclick: git} : {class: 'gxw'}, sol, h('div', {}, h('small', {}, k), b), git && ik(SIM.sag)), st = (y, e) => e && sat(oklu(y), y > 0 ? 'Fiyatı artırabilecek başlıca neden' : 'Fiyatı düşürebilecek başlıca neden', [h('b', {}, e.b), h('p', {}, nedenC(e))], () => sayfa('neden'));
    const yn = gelisme().filter((x) => x.g.includes(g) && x.o >= 2 && gun(x.s) <= 3).sort((p, q) => p.s === q.s ? q.o - p.o : p.s < q.s ? 1 : -1).slice(0, 2), var_ = new Set(yn.map((x) => x.b)), ne = (o.yon < 0 ? [[-1, b], [1, a]] : [[1, a], [-1, b]]).filter(([, e]) => e && !var_.has(e.b));
    return o.tam && h('section', {class: 'bol'}, h('div', {class: 'gxbb'}, h('h3', {}, 'Bilmeniz gerekenler'), h('span', {class: 'mut'}, `Güncelleme: ${saatli(v.t)}`)), h('div', {class: 'gxr gxbl'}, yn.map((x) => sat(oklu(x.y), ['Yeni gelişme, ', tarih(x.t)], [h('b', {}, x.b), h('p', {}, nedenC(x))], () => gelAc(x))), ne.map(([y, e]) => st(y, e)), l.length > 0 && sat(sim('takvim'), 'Fiyatı etkileyebilecek tarihler', l.map((x) => h('b', {}, `${gunAd(x.t)}: ${x.b}`)))),
      v.bak > v.t && h('p', {class: 'mut kk'}, `Kaynaklara son olarak ${saatli(v.bak)} itibarıyla bakıldı, yeni bir gelişme yok.`));
  }
  const gelSat = (x) => h('div', {class: 'gxw'}, oklu(x.y), h('div', {}, h('b', {}, x.b), h('p', {}, x.m), h('p', {class: 'mut kk'}, kay(x.k), `, ${tarih(x.t)}`)));
  function gelAc(x) { pencere([h('h2', {}, x.b), h('span', {}, tarih(x.t))], [h('div', {class: 'gxkap'}, h('p', {}, x.m), h('p', {}, h('b', {}, 'Etkilediği varlıklar: '), x.g.map((g) => v.grup[g] && v.grup[g].ad).filter(Boolean).join(', '), `. ${x.y ? `Fiyata etkisi: ${x.y > 0 ? 'artış' : 'düşüş'} yönünde.` : 'Fiyata belirgin bir etkisi beklenmiyor.'}`), h('p', {class: 'mut kk'}, 'Kaynak: ', kay(x.k)))]); }
  const alti = (o, y) => o.etken.filter((e) => e.y === y).length;
  // Ayrıntı sayfaları: [simge, başlık, kutucuktaki kısa bilgi, içerik]
  const SAY = {
    neden: ['haber', 'Nedenler', (g, o) => o.tam && o.etken.length ? `${alti(o, 1)} artırabilir, ${alti(o, -1)} düşürebilir` : null, (g, o) => { const i = VD[vd][1], bl = (b, y) => { const a = o.etken.filter((q) => q.y === y).sort((p, q) => q.v[i] - p.v[i]); return a.length > 0 && h('section', {class: 'bol gxu'}, h('h3', {}, b), h('div', {}, a.map(neden))); }; return [h('p', {}, v.grup[g].gorus[vd]), bl('Fiyatı artırabilecekler', 1), bl('Fiyatı düşürebilecekler', -1), bl('İki yönde de etkileyebilecekler', 0)]; }],
    gelisme: ['takvim', 'Önemli gelişmeler', (g) => { const n = gelisme().filter((x) => x.g.includes(g)).length; return n ? `Son haftalarda ${n} gelişme` : null; }, (g) => [h('div', {class: 'gxr'}, gelisme().filter((x) => x.g.includes(g)).sort((a, b) => a.t < b.t ? 1 : -1).slice(0, 20).map(gelSat))]],
    uzman: ['uzman', 'Kurumlar ve uzmanlar', (g, o) => o.u.length === 1 ? sayiM(o) : null, (g, o) => { const gr = (b, l) => l.length > 0 && h('section', {class: 'bol'}, h('h3', {}, b), h('div', {class: 'gxr gxuz'}, l.map((y) => h('div', {class: 'gxw'}, oklu(y.y, 'gxkk'), h('div', {}, h('b', {}, y.ad), h('p', {}, y.b), h('p', {class: 'mut kk'}, kay(y.k), `, ${tarih(y.t)}`)))))); return [cubuk(o), h('p', {class: 'mut kk'}, sayiM(o), olcu(g) && `. ${olcu(g)}`), vd === 'a12' && v.grup[g].beklenti && bek(v.grup[g].beklenti), gr('Türk kurum ve uzmanlar', o.u.filter((y) => y.yer === 'tr')), gr('Yabancı kurum ve uzmanlar', o.u.filter((y) => y.yer !== 'tr')), h('p', {class: 'gkn kk'}, h('b', {}, 'Çoğunluk yanılabilir. '), g === 'altin' ? 'Bankalar 2026 için de altında artış beklemişti, dünya fiyatı ise düştü.' : 'Kurumlar beklentilerini sık sık değiştirir.')]; }],
    gecmis: ['gecmis', 'Geçmişte ne oldu?', (g, o) => o.tam && o.emsal.length ? `${o.emsal.length} benzer durum` : null, (g, o) => [h('p', {class: 'mut kk'}, 'Geçmiş, geleceğin aynısı olmak zorunda değildir.'), o.emsal.map((y) => emsal(y.o))]],
    grafik: ['grafik', 'Fiyat grafiği', (g) => { const b = PY.deg(g, VD[vd][5]); return b == null ? null : `Son ${VD[vd][0]} ${yz(b)}`; }, (g) => { const r = PY.seri(g), D_ = [['Bugün', PY.bugunDeg(g)], ...[['Son 7 gün', 7], ['Son 30 gün', 30], ['Son 90 gün', 90], ['Son 6 ay', 182], ['Son 1 yıl', 365]].map(([a, n]) => [a, PY.deg(g, n)])].filter((y) => y[1] != null), sn = v.sinama[vd]; return [grafik(g), r && h('dl', {class: 'bil'}, D_.map(([a, n]) => h('div', {}, h('dt', {}, a), h('dd', {class: renkS(n)}, yz(n))))), h('p', {class: 'mut kk'}, `Yalnız geçmişe bakarak yön tahmini güvenilir değildir. Ons altında 1975'ten beri ${sn[1]} denemede son ${VD[vd][0]}ın yönü, sonraki ${VD[vd][0]}ın yönünü %${sn[0]} oranında bildi.`)]; }],
    dikkat: ['kalkan', 'Birikim yaparken', (g, o, p) => { const n = dikkat(p, g).length; return n ? `${n} önemli nokta` : null; }, (g, o, p) => [h('div', {class: 'gxr'}, dikkat(p, g).map(([i, b, m]) => h('div', {class: 'gxw'}, sim(i), h('div', {}, h('b', {}, b), h('p', {}, m)))))]],
    son: ['dunya', 'Son haberler', (g) => { const n = PY.haberler(g).length; return n ? `${n} başlık` : null; }, (g) => { const y = PY.yokken(); return [h('div', {class: 'gxr'}, PY.haberler(g).slice(0, 15).map((x) => h('a', {class: 'gxw', href: x.u, target: '_blank', rel: 'noopener noreferrer'}, sim(x.k[0]), h('div', {}, h('b', {}, x.b), h('p', {class: 'mut kk'}, `${x.ad}, ${sureAd(Math.max(6e4, Date.now() - x.t))} önce`, y && x.t > y.t && h('span', {class: 'gxyn'}, 'Yeni')))))), h('p', {class: 'mut kk'}, 'Başlıklar uygulama açıkken yenilenir. Genel görüşe katılmaz.')]; }],
    guven: ['denge', 'Nasıl hesaplanır?', () => 'Yöntem ve sonuçlar', (g) => { const k = karne(vd); return [h('p', {}, `Genel görüş dört bilginin ağırlıklı ortalamasıdır: ${Object.entries(AG[vd]).map(([a, n]) => `${AD[a]} %${Math.round(n * 100)}`).join(', ')}.`), h('p', {}, 'Güven, kurumların ne kadarının aynı yönü beklediğine göre verilir. Fiyatı çok oynayan altın ve gümüşte en fazla "orta" olur.'), h('p', {}, k.t > 0 ? `Buradaki ${VD[vd][0]}lık görüşlerden süresi dolan ${k.t} tanenin ${k.n} tanesi tuttu.` : `Buradaki ${VD[vd][0]}lık görüşlerden süresi dolan henüz yok. Doldukça kaçının tuttuğu burada yazacak.`), h('p', {}, `Fiyatlar canlıdır. Araştırma ${tarih(v.t)} saat ${v.t.slice(11).replace(':', '.')} itibarıyla yapıldı. Kaynaklar hafta içi günde üç kez gözden geçirilir, yeni bir gelişme varsa öngörüler yenilenir. Geçmiş örnekler ${tarih(PY.sonGun() || v.t)} tarihine kadarki kayıtlardan hesaplandı.`), h('p', {}, 'Beklenmedik bir savaş, faiz ya da kur kararı bütün beklentileri bir günde geçersiz kılabilir.')]; }],
    kaynak: ['kitap', 'Kaynaklar', (g) => `${kaynaklar(g).length} yayın`, (g) => { const l = kaynaklar(g), gr = (b, a) => a.length > 0 && h('section', {class: 'bol'}, h('h3', {}, `${b} (${a.length})`), h('div', {class: 'gxr'}, a.map((x) => h('a', {class: 'gxw gxka', href: x.k.u, target: '_blank', rel: 'noopener noreferrer'}, h('div', {}, h('b', {}, x.k.ad), h('p', {class: 'mut kk'}, [x.kim.size > 0 ? [...x.kim].slice(0, 5).join(', ') + (x.kim.size > 5 ? ` ve ${x.kim.size - 5} kurum daha` : '') : 'Haber ve veri', `, ${tarih(x.t)}`])), ik(SIM.sag))))); const e = new Map(); for (const y of v.grup[g].emsal) for (const k of [].concat((v.emsal[y.o] || {k: []}).k)) e.set(k.u, {k, t: v.t.slice(0, 10), kim: new Set(['Geçmiş fiyat ve faiz kayıtları'])}); return [h('p', {class: 'mut kk'}, `${v.grup[g].ad} görüşünde kullanılan yayınlar. Dokunarak aslını okuyabilirsiniz.`), gr('Türk kaynaklar', l.filter((x) => x.k.tr)), gr('Yabancı kaynaklar', l.filter((x) => !x.k.tr)), gr('Resmî kayıtlar', [...e.values()])]; }],
  };
  function dikkat(p, g) {
    const l = [], top = p.deger, w = {}; for (const x of p.acik) { const a = grupOf(x.k); if (a) w[a] = (w[a] || 0) + x.deger; } const [en, ed] = Object.entries(w).sort((a, b) => b[1] - a[1])[0] || [], f = Fiyat.al(ANA[g]), o = pfOynama(p, 21);
    if (en && top > 0 && ed / top > 0.6) l.push(['pasta', `Birikiminizin %${Math.round(ed / top * 100)} kadarı ${v.grup[en].ad.toLocaleLowerCase('tr')}`, `${v.grup[en].ad} düşerse birikiminizin neredeyse tamamı etkilenir. Tek varlıkta toplanmak kazancı da kaybı da büyütür.`]);
    if (o) l.push(['dalga', `Olağan bir ayda ${tl(o)} TL kadar oynayabilir`, 'Geçmişte üç aydan ikisinde değişim bu tutarın altında kaldı. Bu kadar düşüş tek başına olağan dışı sayılmaz.']);
    if (f && f.sat && (f.sat - f.al) / f.sat > 0.001) l.push(['makas', `${v.grup[g].birim} alım satım farkı ${yz((f.sat - f.al) / f.sat).slice(1)}`, 'Bugün alıp hemen bozduran bu kadar kaybeder. Kazanç, fiyat bu farkı aştıktan sonra başlar.']);
    if (v.enf) l.push(['ucret', `12 ayda fiyatların %${Math.round(v.enf)} artması bekleniyor`, 'Birikiminiz bundan az artarsa TL tutarı büyüse bile alım gücünüz azalır. Beklenti, Merkez Bankası anketinden.']);
    return l;
  }
  const kutular = (g, o, p) => h('section', {class: 'bol'}, h('h3', {}, 'Daha fazlası'), h('div', {class: 'gxr gxbl'}, Object.entries(SAY).map(([k, [i, b, m]]) => { const t = m && m(g, o, p); return t && h('button', {type: 'button', class: 'gxw', onclick: () => sayfa(k)}, sim(i), h('div', {}, h('b', {}, b), h('small', {}, t)), ik(SIM.sag)); })));
  function sekme() {
    yukle(); if (!v) return [h('section', {class: 'bol'}, h('h2', {}, 'Öngörü'), h('p', {class: 'mut'}, 'Öngörüler yükleniyor. İnternet bağlantınız yoksa bağlanınca burada görünecek.'))]; PY.haberAl();
    const p = B.portfoy(), g = secili(), o = gorus(g, vd), l = elde(p), hep = Object.keys(v.grup);
    return [h('section', {class: 'bol'}, Bilgi(h('h2', {}, 'Öngörü'), 'Bir varlık ve süre seçin. Kurumların ve uzmanların beklentisine göre fiyatın nereye gidebileceğini görürsünüz. Fiyatlar canlıdır, araştırma hafta içi günde üç kez gözden geçirilir.'),
      h('div', {class: 'gxas', role: 'group', 'aria-label': 'Varlık'}, [...l, ...hep.filter((a) => !l.includes(a))].map((a) => { const y = gorus(a, vd); return h('button', {type: 'button', 'aria-pressed': String(a === g), onclick: () => { sec = a; yerel.yaz('cuzdan-gorunum-varlik', a); ciz(); }}, h('span', {}, v.grup[a].ad), y.tam && h('small', {class: ['aza', '', 'art'][y.yon + 1]}, YON[y.yon][3])); })),
      secici(Object.entries(VD).map(([k, x]) => [k, x[0]]), vd, (k) => { vd = k; yerel.yaz('cuzdan-gorunum-sure', k); ciz(); }), hero(g, o)),
    bilin(g, o), kurum(g, o), kutular(g, o, p), h('p', {class: 'mut kk'}, 'Yatırım tavsiyesi değildir.')].filter(Boolean);
  }
  function sayfa(k) { const g = secili(); pencere([h('h2', {}, SAY[k][1]), h('span', {}, `${v.grup[g].birim}, ${VD[vd][0]}`)], [h('div', {class: 'gxkap'}, SAY[k][3](g, gorus(g, vd), B.portfoy()))]); }
  function ac(g) { sec = g || sec; c.git(); }
  addEventListener('fiyat', () => { if (!v) return; kaydet(); giris(B.portfoy()); });
  return {tazele, bak: () => { if (B.portfoy().acik.length) yukle(); }, yeniler, donem, sekme, degisim, gelisim, yokken: (p) => v && yokB(p), ac, degisen, veri: () => v};
};
