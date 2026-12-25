// Harcama bölümünün orta alanı: kutular, takvim, akış, şehir ve kavanoz görünümleri ile kısa bilgi kartları.
// Baloncuk ve halka app.js içindedir. Her görünüm {W, H} alanına çizilen tek bir SVG döndürür.
window.Gorunum = (c) => {
  'use strict';
  const {h, s, ik, AZ, tl, kisa, yuz, gunAd, gunK, ayAd, ekleGun, bugun, boy, top_, grupla, sim, renk} = c;
  // id: [ad, simge, ayarlardaki açıklama, görünümün altındaki ipucu]
  const TUR = {
    balon: ['Baloncuk', 'M9 13a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM17 21a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM7 20h.01', 'Büyük top, büyük harcama', 'Sürükleyin ya da ayrıntı için dokunun.'],
    halka: ['Halka', 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z', 'Toplam içindeki paylar', 'Tutarı görmek için dilime dokunun.'],
    kutu: ['Kutular', 'M4 4h9v16H4V4zM13 4h7v7h-7M20 11v9h-7M13 15h7', 'Hepsi adı ve tutarıyla', 'Kutu büyüdükçe harcama artar.'],
    takvim: ['Takvim', 'M4 6h16v14H4V6zM4 11h16M8 3v4M16 3v4M8 15h.01M12 15h.01M16 15h.01', 'Hangi gün ne harcandı', 'İşlemleri görmek için güne dokunun.'],
    akis: ['Akış', 'M3 17l5-6 4 3 8-9M3 21h18', 'Gün gün artış ve önceki dönem', 'Parmağınızı grafikte kaydırın.'],
    sehir: ['Şehir', 'M3 21h18M5 21V10h5v11M10 21V4h5v17M15 21v-8h4v8M12.5 8h.01M12.5 12h.01M7.500 14h.01', 'Binalar tutar, pencereler işlem', 'Yanan pencereler işlem sayısıdır.'],
    kavanoz: ['Kavanoz', 'M8 3h8M9 3v3M15 3v3M7 6h10a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2zM5 13h14', 'Gelirden geriye kalan', 'Boş kısım gelirinizden kalandır.'],
  };
  // Görünüm simgeleri: dolu, iki tonlu. Açık ton aynı rengin saydamıdır, böylece her temada uyumlu kalır.
  const yari = {fill: 'currentColor', opacity: 0.45}, tam = {fill: 'currentColor'}, k4 = (x, y, w, h_, r, o = tam) => ['rect', {x, y, width: w, height: h_, rx: r, ...o}], yv = (cx, cy, r, o = tam) => ['circle', {cx, cy, r, ...o}], cz = (d, w, o = {}) => ['path', {d, fill: 'none', stroke: 'currentColor', 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...o}];
  const SIMGE = {
    balon: [yv(9.200, 9.200, 6.700), yv(17.700, 16.700, 4.300, yari), yv(8, 19.600, 2.400, yari)],
    halka: [cz('M12 5a7 7 0 1 1-6.060 10.500', 4.600, {opacity: 0.45, 'stroke-linecap': 'butt'}), cz('M4.990 12.600A7 7 0 0 1 10.200 5.230', 4.600, {'stroke-linecap': 'butt'})],
    kutu: [k4(2.500, 3, 10.500, 18, 3), k4(15, 3, 6.500, 10, 2.500, yari), k4(15, 15, 6.500, 6, 2.500, yari)],
    takvim: [k4(3, 4.500, 18, 17, 4.500, yari), ['path', {d: 'M7.500 4.500h9A4.500 4.500 0 0 1 21 9v.5H3V9a4.500 4.500 0 0 1 4.500-4.500z', ...tam}], cz('M8 2.600v3M16 2.600v3', 2.200), k4(12.800, 13.200, 4.700, 4.700, 1.500)],
    akis: [['path', {d: 'M3 16.500L8.500 11l4 3L21 5.500V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z', ...yari}], cz('M3 15.500L8.500 10l4 3L21 4.500', 2.600)],
    sehir: [k4(2.500, 11, 6, 10.500, 1.600, yari), k4(9.500, 2.500, 6, 19, 1.600), k4(16.500, 8, 5.500, 13.500, 1.600, yari)],
    kavanoz: [k4(6.500, 2, 11, 3.400, 1.500), k4(4, 7, 16, 15, 4.500, yari), ['path', {d: 'M4 14.500q4-2.200 8 0t8 0v3a4.500 4.500 0 0 1-4.500 4.500h-7A4.500 4.500 0 0 1 4 17.500z', ...tam}]],
  };
  const gorSimge = (g) => s('svg', {class: 'gik', viewBox: '0 0 24 24', 'aria-hidden': 'true'}, ...SIMGE[g].map(([t, o]) => s(t, o)));
  const SIRA = Object.keys(TUR);
  let no = 0; // clipPath adları tekrar etmesin
  const yazi = (z) => Tema.yeter(Tema.oku(z, Tema.s.koyu), z);
  const sigdir = (m, px, f) => { const n = Math.max(2, Math.floor(px / (f * 0.54))); return m.length > n ? m.slice(0, n - 1).trim() + '…' : m; };
  const kisaAd = (o, px, f) => { const m = o.kisa || o.ad, w = m.length * f * 0.56; return w > px && o.simge && m.includes(' ') ? m.split(' ')[0] : sigdir(m, px * 0.97, f); };
  const metin = (x, y, f, m, o = {}) => s('text', {x, y, 'font-size': f, 'font-weight': o.k || 700, fill: o.r, 'text-anchor': o.a || 'start', opacity: o.o}, m);
  const simge = (o, x, y, b, r) => { const i = o.simge ? sim(o.kat) : ik('M5 12h.01M12 12h.01M19 12h.01'); i.setAttribute('x', x); i.setAttribute('y', y); i.setAttribute('width', b); i.setAttribute('height', b); i.style.cssText = `color:${r};width:${b}px;height:${b}px`; return i; };
  const dokun = (g, ad_, f) => { g.setAttribute('class', (g.getAttribute('class') || '') + ' gz'); g.setAttribute('tabindex', 0); g.setAttribute('role', 'button'); g.setAttribute('aria-label', ad_); g.addEventListener('click', f); g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } }); return g; };
  const tuval = (ad_, ...k) => s('svg', {class: 'sv', role: 'group', 'aria-label': ad_}, ...k);
  // Küçük kalemler tek öğede toplanır; dokununca listesi açılır.
  function birlestir(l, enCok, esik) {
    const T = top_(l.map((x) => ({tutar: x.t}))) || 1; let n = l.findIndex((x, i) => i >= enCok - 1 || x.t / T < esik); if (n < 0 || l.length - n < 2) n = l.length;
    if (n === l.length) return l; const k = l.slice(n), a = `${k.length} ${k[0].simge ? 'kategori' : 'işyeri'}`;
    return [...l.slice(0, n), {ad: `Diğer ${a}`, kisa: '+' + a, t: k.reduce((x, y) => x + y.t, 0), k: k.reduce((x, y) => x + y.k, 0), kalan: k, renk: null}];
  }
  const dolgu = (o, d, i) => o.renk ? (d.kat ? Tema.kar(o.renk, d.zemin, (i % 4) * 0.07) : o.renk) : Tema.kar(d.zemin, d.on, 0.26);
  const git = (o, d) => () => o.kalan ? d.kalanAc(o) : d.tikla(o, null);
  const etiket = (o) => `${o.ad}, ${tl(o.t)} TL`;
  // Yılbaşı temasında çatılara ve kutuların üstüne kar birikir.
  const karli = () => Tema.s.efekt === 'kar';
  function karUstu(x, y, w, b = 5) { const n = Math.max(2, Math.round(w / 13)), a = w / n; let p = `M${x} ${y + 1}q0 ${-b} ${b} ${-b}H${x + w - b}q${b} 0 ${b} ${b}`; for (let i = 0; i < n; i++) p += `q${-a / 2} ${[7, 3, 9, 5][i % 4]} ${-a} 0`; return s('path', {d: p + 'z', fill: '#fff', 'pointer-events': 'none'}); }

  // ---------- Kutular ----------
  function dose(l, x, y, w, he) { // kareye yakın döşeme
    const T = l.reduce((a, o) => a + o.t, 0) || 1, al = l.map((o) => [o, o.t / T * w * he]), cik = []; let i = 0;
    while (i < al.length) {
      const kisaK = Math.min(w, he); let sat = [], top = 0, en = Infinity;
      for (let j = i; j < al.length; j++) { const t = top + al[j][1], k = [...sat, al[j]], kal = t / kisaK, o = Math.max(...k.map((q) => { const u = q[1] / kal; return Math.max(u / kal, kal / u); })); if (o > en) break; en = o; sat = k; top = t; }
      const kal = top / kisaK; let p = 0; for (const [o, a] of sat) { const u = a / kal; cik.push(w >= he ? {o, x, y: y + p, w: kal, h: u} : {o, x: x + p, y, w: u, h: kal}); p += u; }
      if (w >= he) { x += kal; w -= kal; } else { y += kal; he -= kal; } i += sat.length;
    }
    return cik;
  }
  function kutu(d) {
    const {W, H} = boy(), svg = tuval('Harcama kutuları');
    dose(birlestir(d.og, W > 460 ? 12 : 9, 0.028), 8, 8, W - 16, H - 12).forEach((k, i) => {
      const o = k.o, x = k.x + 1.5, y = k.y + 1.5, w = Math.max(2, k.w - 3), b = Math.max(2, k.h - 3), z = dolgu(o, d, i), r = yazi(z), f = Math.min(17, Math.max(13, w / 8)), g = s('g', {class: 'gzk', st: {'--n': i}}, s('rect', {x, y, width: w, height: b, rx: Tugla.acik() ? 3 : Math.min(10, w / 3, b / 3), fill: z}));
      if (Tugla.acik()) g.append(Tugla.ust(x, y, w, b, 23, 0.55), s('path', {d: `M${x + 1} ${y + b - 2}H${x + w - 1}`, stroke: '#000', 'stroke-width': 4, opacity: 0.16}));
      const ust = karli() && w > 34 && b > 34 ? 4 : 0; if (ust) g.append(karUstu(x + 5, y + 1, w - 10));
      if (w > 54 && b > 40) {
        const si = w > 92 && b > 92, ya = b < 56 ? y + b / 2 - 4 : y + 21 + ust; if (si && o.simge) g.append(simge(o, x + 11, y + 12 + ust, 24, r));
        g.append(metin(x + 11, si ? y + b - 32 : ya, f, sigdir(si && !o.kalan && o.ad.length * f * 0.54 < w - 18 ? o.ad : o.kisa || o.ad, w - 18, f), {r, k: 700}), metin(x + 11, si ? y + b - 13 : ya + f + 3, f + 1, w > 84 ? `${tl(o.t)} TL` : kisa(o.t), {r, k: 800}));
        if (si && w > 120) g.append(metin(x + w - 11, y + 30 + ust, 14, yuz(o.t / (d.t || 1)), {r, a: 'end', k: 800}));
      } else if (w > 24 && b > 24) g.append(o.simge ? simge(o, x + w / 2 - 10, y + b / 2 - 10 + ust / 2, 20, r) : metin(x + w / 2, y + b / 2 + 5, 13, o.kalan ? '+' + o.kalan.length : sigdir(o.kisa || o.ad, w - 6, 13), {r, a: 'middle'}));
      svg.append(dokun(g, etiket(o), git(o, d)));
    });
    return svg;
  }

  // ---------- Takvim ----------
  function gunler(v) { const l = []; for (let t = v.bas; t <= v.gunSon && l.length < 98; t = ekleGun(t, 1)) l.push(t); return l; }
  function takvim(d) {
    const {W, H} = boy(), gl = gunler(d.v), m = new Map(grupla(d.r, (x) => x.tarih).map((x) => [x.ad, x])), bos = (new Date(gl[0] + 'T00:00:00Z').getUTCDay() + 6) % 7, sat = Math.ceil((bos + gl.length) / 7);
    const cw = Math.min(74, (W - 16) / 7), ch = Math.min(60, (H - 26) / sat), x0 = (W - cw * 7) / 2, y0 = Math.max(22, (H - ch * sat) / 2 + 8), enb = Math.max(1, ...gl.map((t) => m.has(t) ? m.get(t).t : 0)), svg = tuval('Harcama takvimi');
    'Pt Sa Ça Pe Cu Ct Pz'.split(' ').forEach((a, i) => svg.append(metin(x0 + (i + 0.5) * cw, y0 - 8, 13, a, {r: d.on, a: 'middle', o: 0.8})));
    gl.forEach((t, i) => {
      const n = bos + i, x = x0 + n % 7 * cw + 1.5, y = y0 + Math.floor(n / 7) * ch + 1.5, w = cw - 3, b = ch - 3, q = m.get(t), p = q && q.t > 0 ? Math.sqrt(q.t / enb) : 0, z = Tema.kar(d.zemin, p ? d.act : d.on, p ? 0.2 + p * 0.8 : 0.08), r = Tema.oku(z, '#0c0c12'), iki = b > 33 && q, gs = +t.slice(8) === 1 ? gunK(t) : String(+t.slice(8));
      const g = s('g', {class: 'gzk', st: {'--n': n % 7 + Math.floor(n / 7)}}, s('rect', {x, y, width: w, height: b, rx: Math.min(11, b / 3), fill: z, stroke: t === bugun() ? d.on : 'none', 'stroke-width': 2}), metin(x + w / 2, iki ? y + b / 2 - 3 : y + b / 2 + 5, iki ? 13 : 14, gs, {r, a: 'middle', k: 700}));
      if (iki) g.append(metin(x + w / 2, y + b / 2 + 13, 13, q.t >= 100000 ? kisa(q.t).replace(' bin', 'B') : kisa(q.t), {r, a: 'middle', k: 800}));
      svg.append(dokun(g, `${gunAd(t)}, ${tl(q ? q.t : 0)} TL`, () => d.gunAc(t)));
    });
    return svg;
  }

  // ---------- Akış ----------
  function seri(v, r, kes) {
    const son = r.reduce((a, x) => x.tarih > a && x.tarih <= v.gunSon ? x.tarih : a, v.bas), bit = kes && v.gunSon > bugun() ? [bugun(), son].sort().pop() : v.gunSon, gl = gunler(v).filter((t) => t <= bit), m = new Map(); let t = 0;
    for (const x of r) if (x.tarih < v.bas || x.tarih > v.gunSon) t += x.tutar; else m.set(x.tarih, (m.get(x.tarih) || 0) + x.tutar);
    return {gl, d: gl.map((g) => (t += m.get(g) || 0))};
  }
  const adimB = (m) => { const a = 10 ** Math.floor(Math.log10(m)), k = m / a; return (k > 5 ? 2 : k > 2 ? 1 : 0.5) * a; };
  function akis(d) {
    const {W, H} = boy(), A = seri(d.v, d.r, true), B_ = d.once ? seri(d.once, d.onceR, false) : null, N = Math.max(2, A.gl.length, B_ ? B_.gl.length : 0), gel = d.kap && d.kap.t <= Math.max(...A.d, ...(B_ ? B_.d : [0])) * 1.8 ? d.kap : null;
    const enb = Math.max(1, ...A.d, ...(B_ ? B_.d : []), gel ? gel.t : 0) * 1.06, sol = 12, sag = W - 14, ust = B_ ? 66 : 48, alt = H - 26, X = (i) => sol + i / (N - 1) * (sag - sol), Y = (t) => alt - Math.max(0, t) / enb * (alt - ust), yol = (l) => l.map((t, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)} ${Y(t).toFixed(1)}`).join('');
    const svg = tuval('Dönem içinde birikimli harcama grafiği'), st = adimB(enb);
    for (let t = st; t < enb; t += st) if ((!gel || Math.abs(Y(t) - Y(gel.t)) > 20) && Y(t) - Y(A.d[A.d.length - 1]) > 24) svg.append(s('path', {d: `M${sol} ${Y(t)}H${sag}`, stroke: d.on, opacity: 0.16}), metin(sag, Y(t) - 5, 13, kisa(t), {r: d.on, a: 'end', o: 0.85, k: 500}));
    if (gel) svg.append(s('path', {d: `M${sol} ${Y(gel.t)}H${sag}`, stroke: d.on, 'stroke-width': 2, opacity: 0.6}), metin(sol, Y(gel.t) - 6, 13, `${gel.ad} ${tl(gel.t)}`, {r: d.on}));
    if (B_) svg.append(s('path', {d: yol(B_.d), fill: 'none', stroke: d.on, 'stroke-width': 2, 'stroke-dasharray': '4 5', 'stroke-linecap': 'round', opacity: 0.8}));
    const n = A.d.length - 1, cz = s('path', {class: 'czg', pathLength: 1, d: yol(A.d), fill: 'none', stroke: d.act, 'stroke-width': 3.5, 'stroke-linejoin': 'round', 'stroke-linecap': 'round'});
    svg.append(s('path', {d: `${yol(A.d)}L${X(n)} ${alt}L${X(0)} ${alt}Z`, fill: d.act, opacity: 0.2}), cz, s('path', {d: `M${sol} ${alt}H${sag}`, stroke: d.on, opacity: 0.4}));
    [[0, 'start'], [Math.round((N - 1) / 2), 'middle'], [N - 1, 'end']].forEach(([i, a]) => svg.append(metin(X(i), H - 8, 13, gunK(ekleGun(d.v.bas, i)), {r: d.on, a, o: 0.8, k: 500})));
    const cub = s('path', {stroke: d.on, 'stroke-width': 1.5, opacity: 0}), n1 = s('circle', {r: 6, fill: d.act, stroke: d.zemin, 'stroke-width': 2.5}), n2 = s('circle', {r: 5, fill: d.on, stroke: d.zemin, 'stroke-width': 2, opacity: 0});
    const t1 = metin(34, 24, 17, '', {r: d.on, k: 800}), t2 = metin(34, 47, 14, '', {r: d.on, k: 700, o: 0.9}), tg = metin(sag, 24, 15, '', {r: d.on, a: 'end'});
    svg.append(cub, n2, n1, s('path', {d: 'M12 19H27', stroke: d.act, 'stroke-width': 4, 'stroke-linecap': 'round'}), t1, tg); if (B_) svg.append(s('path', {d: 'M12 42H27', stroke: d.on, 'stroke-width': 2, 'stroke-dasharray': '4 5', 'stroke-linecap': 'round'}), t2);
    let sec = n; const yaz = (i, el) => {
      sec = i = Math.max(0, Math.min(N - 1, i)); const a = Math.min(i, n), b = B_ ? Math.min(i, B_.d.length - 1) : 0;
      n1.setAttribute('cx', X(a)); n1.setAttribute('cy', Y(A.d[a])); cub.setAttribute('d', `M${X(i)} ${ust - 6}V${alt}`); cub.setAttribute('opacity', el ? 0.55 : 0);
      t1.textContent = `${tl(A.d[a])} TL`; tg.textContent = el ? gunAd(ekleGun(d.v.bas, i)) : ayAd(d.v.donem);
      if (B_) { n2.setAttribute('cx', X(b)); n2.setAttribute('cy', Y(B_.d[b])); n2.setAttribute('opacity', el ? 1 : 0); t2.textContent = `${ayAd(d.once.donem)}${el ? ', aynı gün' : ''}: ${tl(B_.d[b])} TL`; }
    };
    yaz(n, false); let bas = false; const yer = (e) => { const k = svg.getBoundingClientRect(); yaz(Math.round((e.clientX - k.left - sol) / (sag - sol) * (N - 1)), true); };
    svg.addEventListener('pointerdown', (e) => { bas = true; yer(e); }); svg.addEventListener('pointermove', (e) => { if (bas || e.pointerType === 'mouse') yer(e); });
    svg.addEventListener('pointerup', () => { bas = false; }); svg.addEventListener('pointercancel', () => { bas = false; }); svg.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') yaz(n, false); });
    svg.classList.add('gez_'); svg.setAttribute('tabindex', 0); svg.setAttribute('aria-label', `Birikimli harcama. Dönem toplamı ${tl(A.d[n])} TL${B_ ? `, ${ayAd(d.once.donem)} ${tl(B_.d[B_.d.length - 1])} TL` : ''}. Ok tuşlarıyla günler arasında gezinin.`);
    svg.addEventListener('keydown', (e) => { const y = {ArrowLeft: -1, ArrowRight: 1}[e.key]; if (y) { e.preventDefault(); yaz(sec + y, true); } });
    return svg;
  }

  // ---------- Şehir ----------
  const kars = (a) => { const x = Math.sin(a * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
  function sehir(d) {
    const {W, H} = boy(), l = [...birlestir(d.og, Math.max(4, Math.floor((W - 14) / 60)), 0.004)].sort((a, b) => b.t - a.t), yer = H - 30, yuv = (W - 14) / l.length, bw = Math.min(92, yuv * 0.8), enb = l.reduce((a, o) => Math.max(a, o.t), 1), boyH = yer - 48, svg = tuval('Harcama şehri');
    // En yüksek bina ortada durur, diğerleri iki yana sıralanır. Ay, alçak kenarın üstündedir.
    const sira = []; l.forEach((o, i) => i % 2 ? sira.push([o, i]) : sira.unshift([o, i]));
    const uc = (o) => o.t / enb * boyH, sagda = uc(sira[sira.length - 1][0]) <= uc(sira[0][0]), acik = d.on !== '#ffffff', ay = [sagda ? W - 40 : 40, 34];
    if (yer - Math.min(uc(sira[0][0]), uc(sira[sira.length - 1][0])) > 96) svg.append(s('circle', {cx: ay[0], cy: ay[1], r: 17, fill: acik ? '#d7bc66' : '#f1e6c4', opacity: acik ? 0.75 : 0.9}), acik ? '' : s('circle', {cx: ay[0] - 8, cy: ay[1] - 6, r: 14.5, fill: d.zemin}));
    if (!acik) for (let i = 0; i < 14; i++) svg.append(s('circle', {class: 'yld_', cx: (sagda ? 12 : 78) + kars(i) * (W - 90), cy: 8 + kars(i + 40) * 74, r: 1 + kars(i + 9), fill: '#fff', st: {'--n': i % 5}}));
    for (let i = 0, x = -6; x < W; i++) { const w = 24 + kars(i + 70) * 26; const b = 34 + kars(i + 20) * 74; svg.append(s('rect', {x, y: yer - b, width: Math.min(w, W + 6 - x), height: b, fill: d.on, opacity: 0.07})); x += w + 3; } // uzaktaki binalar
    sira.forEach(([o, i], n) => {
      const x = 7 + n * yuv + (yuv - bw) / 2, b = Math.max(34, o.t / enb * boyH), y = yer - b, z = d.kat && o.renk ? o.renk : dolgu(o, d, i), r = yazi(z), koyuB = Tema.kont('#ffffff', z) > 4.5, isikR = Tema.kont('#f6e7b4', z) >= 1.35 ? '#f6e7b4' : '#a8741a', g = s('g', {class: 'bna', st: {'--n': n}});
      const tg = Tugla.acik(), cati = tg ? 3 : b > 60 ? i % 4 : 3;
      if (cati === 0) g.append(s('path', {d: `M${x + bw / 2} ${y - 15}V${y}`, stroke: z, 'stroke-width': 3}), s('circle', {class: 'ant', cx: x + bw / 2, cy: y - 16, r: 3, fill: z}));
      if (cati === 1) g.append(s('path', {d: `M${x} ${y + 1}L${x + bw / 2} ${y - 12}L${x + bw} ${y + 1}Z`, fill: z})); if (cati === 2) g.append(s('rect', {x: x + bw * 0.2, y: y - 9, width: bw * 0.6, height: 12, rx: 2, fill: z}));
      g.append(...(tg ? [...Tugla.yan(x, y, bw, b + 2, Math.max(2, Math.round(bw / 15)), z, {th: 5}), s('path', {d: Array.from({length: Math.max(0, Math.floor((b - 6) / 15))}, (_, q) => `M${x} ${y + 11.5 + q * 15}h${bw}`).join(''), stroke: '#000', 'stroke-width': 1, opacity: 0.13})] : [s('rect', {x, y, width: bw, height: b + 2, rx: 4, fill: z})])); if (karli()) g.append(cati === 2 ? karUstu(x + bw * 0.2, y - 9, bw * 0.6, 3) : cati === 1 ? s('path', {d: `M${x - 2} ${y + 3}L${x + bw / 2} ${y - 14}L${x + bw + 2} ${y + 3}l-7 1-6-5-6 2-${bw / 2 - 19} -7-${bw / 2 - 19} 7-6-2-6 5z`, fill: '#fff'}) : karUstu(x, y, bw));
      const sut = Math.max(2, Math.floor((bw - 8) / 12)), py = y + 14, sat = Math.max(0, Math.floor((yer - 36 - py) / 15)), pen = sut * sat, bos = (bw - sut * 12 + 4) / 2, yan = Math.min(o.k, pen), dizi = Array.from({length: pen}, (_, q) => q).sort((a, q) => kars(a + i * 31) - kars(q + i * 31)), acikP = new Set(dizi.slice(0, yan));
      for (let q = 0; q < pen; q++) { const isik = acikP.has(q); g.append(s('rect', {class: isik ? 'pnc' : null, x: x + bos + q % sut * 12, y: py + Math.floor(q / sut) * 15, width: 8, height: 10, rx: 1.5, fill: isik ? isikR : koyuB ? '#ffffff' : '#14141c', opacity: isik ? 1 : koyuB ? 0.16 : 0.24, st: {'--n': q % 9}})); }
      g.append(o.simge ? simge(o, x + bw / 2 - 11, yer - 28, 22, r) : metin(x + bw / 2, yer - 11, 14, o.kalan ? '···' : o.ad.slice(0, 1), {r, a: 'middle', k: 800}));
      const e = s('g', {class: 'bne', st: {'--n': n}}, metin(x + bw / 2, y - (tg ? 13 : cati === 0 ? 24 : cati === 3 ? 9 : 17), 14, yuv > 74 ? tl(o.t) : kisa(o.t), {r: d.on, a: 'middle', k: 800}));
      const t = s('g', {}, s('rect', {x: 7 + n * yuv, y: y - 34, width: yuv, height: H - y + 34, fill: 'transparent'}), g, e, metin(x + bw / 2, H - 10, 12.5, o.kalan ? `+${o.kalan.length} diğer` : kisaAd(o, yuv - (o.simge ? 0 : 5), 12.5), {r: d.on, a: 'middle'}));
      svg.append(dokun(t, `${etiket(o)}, ${o.k} işlem`, git(o, d)));
    });
    svg.append(s('path', {d: `M4 ${yer + 1.5}H${W - 4}`, stroke: d.on, 'stroke-width': 3, 'stroke-linecap': 'round', opacity: 0.55, 'pointer-events': 'none'}));
    return svg;
  }

  // ---------- Kavanoz ----------
  function kavanoz(d) {
    const {W, H} = boy(), l = birlestir(d.og, 6, 0.02), T = l.reduce((a, o) => a + o.t, 0) || 1, kap = Math.max(d.kap ? d.kap.t : 0, T), fark = d.kap ? d.kap.t - d.t : 0, svg = tuval('Harcama kavanozu'), id = 'kvz' + ++no;
    const Hk = Math.min(H, 420), y00 = (H - Hk) / 2, w = Math.min(210, W * 0.4), x = 12, y = y00 + 34, b = y00 + Hk - 8, r = 26, sek = `M${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${b - r}Q${x + w} ${b} ${x + w - r} ${b}H${x + r}Q${x} ${b} ${x} ${b - r}V${y + r}Q${x} ${y} ${x + r} ${y}Z`;
    svg.append(s('defs', {}, s('clipPath', {id}, s('path', {d: sek}))), s('path', {d: sek, fill: d.on, opacity: 0.1}));
    const ic = s('g', {'clip-path': `url(#${id})`}), ih = b - y - 6, renkler = l.map((o, i) => dolgu(o, d, i)); let yy = b;
    l.forEach((o, i) => { const kh = o.t / kap * ih; yy -= kh; const son = i === l.length - 1, g = s('g', {class: 'svi', st: {'--n': i}}); if (son && fark > 0) { let p = `M${x - 80} ${yy}`; for (let q = 0; q < 12; q++) p += `q10 ${q % 2 ? 7 : -7} 20 0`; g.append(s('g', {class: 'dlg'}, s('path', {d: `${p}V${yy + kh + 1}H${x - 80}Z`, fill: renkler[i]}))); } else g.append(s('rect', {x, y: yy, width: w, height: kh + 0.6, fill: renkler[i]})); g.append(s('path', {d: `M${x} ${yy + kh}H${x + w}`, stroke: d.zemin, 'stroke-width': 1.5, opacity: 0.55})); if (kh > 26) g.append(o.simge ? simge(o, x + w / 2 - 11, yy + kh / 2 - 9, 22, yazi(renkler[i])) : ''); ic.append(dokun(g, etiket(o), git(o, d))); });
    svg.append(ic, s('path', {d: `M${x + 14} ${y + 30}V${b - 44}`, stroke: '#fff', 'stroke-width': 7, 'stroke-linecap': 'round', opacity: 0.32, 'pointer-events': 'none'}), s('path', {d: sek, fill: 'none', stroke: d.on, 'stroke-width': 3, opacity: 0.85, 'pointer-events': 'none'}), s('rect', {x: x + 14, y: y - 21, width: w - 28, height: 16, rx: 6, fill: d.act}), s('path', {d: `M${x + 22} ${y - 4}H${x + w - 22}`, stroke: d.on, 'stroke-width': 3, opacity: 0.85}));
    if (karli()) svg.append(karUstu(x + 14, y - 20, w - 28, 6));
    if (d.kap && fark < 0) { const gy = b - d.kap.t / kap * ih; svg.append(s('path', {d: `M${x - 6} ${gy}H${x + w + 6}`, stroke: d.on, 'stroke-width': 3, 'stroke-dasharray': '6 5'})); }
    const sx = x + w + 18, sg = W - 10, gen = sg - sx, bs = d.kap ? (fark < 0 ? d.kap.asim : d.kap.kalan) : 'Dönem toplamı', dg = `${tl(d.kap ? Math.abs(fark) : d.t)} TL`;
    svg.append(metin(sx, y00 + 24, 14, bs, {r: d.on, o: 0.9}), metin(sx, y00 + 52, Math.min(28, gen / (dg.length * 0.56)), dg, {r: d.on, k: 800}));
    if (d.kap) svg.append(metin(sx, y00 + 71, 13, `${d.kap.ad} ${tl(d.kap.t)} TL`, {r: d.on, o: 0.85, k: 500})); else if (d.gelirAc) { const g = s('g', {}, s('rect', {x: sx - 6, y: y00 + 56, width: gen, height: 30, fill: 'transparent'}), s('text', {x: sx, y: y00 + 75, 'font-size': 14, 'font-weight': 700, fill: d.on, 'text-decoration': 'underline'}, 'Aylık gelirinizi ekleyin')); svg.append(dokun(g, 'Aylık gelirinizi ekleyin', d.gelirAc)); }
    const ly = y00 + 88, lh = Math.min(38, (Hk - 94) / l.length);
    l.forEach((o, i) => { const cy = ly + (i + 0.5) * lh, tu = gen > 146 ? tl(o.t) : kisa(o.t), g = s('g', {}, s('rect', {x: sx - 6, y: cy - lh / 2, width: gen + 10, height: lh, fill: 'transparent'}), s('rect', {x: sx, y: cy - 7, width: 14, height: 14, rx: 4, fill: renkler[i]}), metin(sx + 21, cy + 5, 14, o.kalan ? `+${o.kalan.length} diğer` : kisaAd(o, gen - 34 - tu.length * 8.4, 14), {r: d.on}), metin(sg, cy + 5, 14, tu, {r: d.on, a: 'end', k: 800})); svg.append(dokun(g, etiket(o), git(o, d))); });
    return svg;
  }

  // ---------- Ayarlardaki küçük önizlemeler ----------
  const K_ = ['alisveris', 'yeme', 'market', 'yakit', 'fatura', 'ev'];
  function onizle(t) {
    const on = Tema.s.on, z = Tema.s.v['--hero'], act = Tema.s.v['--olc'], R = K_.map(renk), o = (...k) => s('svg', {viewBox: '0 0 140 84', 'aria-hidden': 'true'}, ...k), q = (x, y, w, b, f, r = 4, p = 1) => s('rect', {x, y, width: w, height: b, rx: r, fill: f, opacity: p});
    if (t === 'balon') return o([[46, 42, 25], [88, 30, 18], [96, 64, 14], [22, 18, 10], [120, 48, 9]].map(([x, y, r], i) => s('circle', {cx: x, cy: y, r, fill: R[i]})));
    if (t === 'halka') { let a = 0; return o([0.36, 0.26, 0.18, 0.12, 0.08].map((p, i) => { const e = s('circle', {cx: 70, cy: 42, r: 25, fill: 'none', stroke: R[i], 'stroke-width': 13, pathLength: 100, 'stroke-dasharray': `${p * 100 - 2} 100`, 'stroke-dashoffset': -a, transform: 'rotate(-90 70 42)'}); a += p * 100; return e; })); }
    if (t === 'kutu') return o(q(12, 10, 52, 64, R[0], 7), q(67, 10, 61, 33, R[1], 7), q(67, 46, 28, 28, R[2], 7), q(98, 46, 30, 15, R[3], 5), q(98, 64, 30, 10, R[4], 4));
    if (t === 'takvim') return o(Array.from({length: 28}, (_, i) => q(16 + i % 7 * 15.6, 11 + Math.floor(i / 7) * 16, 13.5, 13.5, Tema.kar(z, act, [0.12, 0.3, 0.12, 0.75, 0.2, 0.5, 1, 0.12, 0.2, 0.6][i * 7 % 10]), 4)));
    if (t === 'akis') return o(s('path', {d: 'M12 70L40 60 62 50 92 34 128 26', fill: 'none', stroke: on, 'stroke-width': 2, 'stroke-dasharray': '4 4', opacity: 0.7}), s('path', {d: 'M12 72L30 66 46 46 70 42 90 24 112 16V72Z', fill: act, opacity: 0.25}), s('path', {d: 'M12 72L30 66 46 46 70 42 90 24 112 16', fill: 'none', stroke: act, 'stroke-width': 4, 'stroke-linejoin': 'round', 'stroke-linecap': 'round'}));
    if (t === 'sehir') return o(s('circle', {cx: 120, cy: 16, r: 7, fill: on, opacity: 0.8}), [[14, 34], [38, 50], [62, 62], [86, 42], [110, 26]].map(([x, b], i) => [q(x, 74 - b, 20, b, R[(i + 3) % 6], 2), Array.from({length: Math.floor(b / 11) * 2}, (_, n) => q(x + 4 + n % 2 * 7, 79 - b + Math.floor(n / 2) * 10, 4.5, 5.5, n % 3 ? '#f6e7b4' : '#14141c', 1, n % 3 ? 1 : 0.25))]), s('path', {d: 'M8 75H134', stroke: on, 'stroke-width': 2.5, opacity: 0.6}));
    return o(q(26, 6, 34, 7, act, 3), q(20, 16, 46, 62, on, 11, 0.14), q(22, 58, 42, 18, R[0], 8), q(22, 48, 42, 16, R[1], 0), q(22, 40, 42, 9, R[2], 0), s('rect', {x: 20, y: 16, width: 46, height: 62, rx: 11, fill: 'none', stroke: on, 'stroke-width': 2.5}), [0, 1, 2].map((i) => [q(78, 26 + i * 16, 8, 8, R[i], 2), q(90, 27 + i * 16, 36 - i * 8, 6, on, 3, 0.7)]));
  }
  return {gorSimge, TUR, SIRA, cizer: {kutu, takvim, akis, sehir, kavanoz}, onizle, seri};
};
