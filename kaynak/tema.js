// Tema motoru: hazır temalar, kullanıcı temaları ve bunlardan türeyen tüm renkler.
// Sayfa çizilmeden önce çalışır; seçim cihazda "cuzdan-tema" altında tutulur.
window.Tema = (() => {
  'use strict';
  const K = 'cuzdan-tema', kok = document.documentElement, mq = matchMedia('(prefers-color-scheme: dark)');
  // hero/act: Harcama, hero2/act2: Birikim bölümünün rengi. mod: oto | acik | koyu, duzen: cok (kategori renkleri) | uyum (ana rengin tonları) | gri | yilbasi | kilim, efekt: yok | kar | yagmur | turk | tugla
  const HAZIR = [
    // Uygulamanın kendi teması. Harcama banknotun açık ön yüzü, Birikim mürekkep ve altın yaldızlı arka yüzüdür.
    {id: 'banknot', ad: 'Banknot', grup: 'Marka', mod: 'acik', hero: '#dcebe8', hero2: '#0b3a44', act: '#d93a62', act2: '#f4bd55', olc: '#17616f', koyu: '#0a303a', duzen: 'banknot', efekt: 'muhur'},
    {id: 'renkli', ad: 'Renkli', grup: 'Temel', mod: 'oto', hero: '#141b45', hero2: '#0f3f3b', act: '#ff8552', act2: '#ffc93c', olc: '#d9916f', duzen: 'cok'},
    {id: 'siyah', ad: 'Siyah ve gri', grup: 'Temel', mod: 'koyu', hero: '#1d1d20', hero2: '#46464d', act: '#e8e8ec', act2: '#c9c9d1', duzen: 'gri'},
    {id: 'beyaz', ad: 'Beyaz, gri, siyah', grup: 'Temel', mod: 'acik', hero: '#e7e7ea', hero2: '#b6b6bf', act: '#1b1b1e', act2: '#3d3d44', duzen: 'gri'},
    {id: 'okyanus', ad: 'Okyanus', grup: 'Renkler', mod: 'oto', hero: '#0b3760', hero2: '#07524f', act: '#58c4ff', act2: '#6be3c4', duzen: 'uyum'},
    {id: 'orman', ad: 'Orman', grup: 'Renkler', mod: 'oto', hero: '#17422d', hero2: '#474a14', act: '#a2d86b', act2: '#ecd860', duzen: 'uyum'},
    {id: 'lavanta', ad: 'Lavanta', grup: 'Renkler', mod: 'oto', hero: '#38265f', hero2: '#612359', act: '#c8a8ff', act2: '#ffa9e2', duzen: 'uyum'},
    {id: 'gul', ad: 'Gül', grup: 'Renkler', mod: 'oto', hero: '#611d3d', hero2: '#7a3324', act: '#ffa3c0', act2: '#ffb795', duzen: 'uyum'},
    {id: 'gunbatimi', ad: 'Gün batımı', grup: 'Renkler', mod: 'oto', hero: '#642612', hero2: '#571b4a', act: '#ffb057', act2: '#ff9fc6', duzen: 'uyum'},
    {id: 'kahve', ad: 'Kahve', grup: 'Renkler', mod: 'oto', hero: '#3f2c22', hero2: '#2c4130', act: '#e6b987', act2: '#bcd39b', duzen: 'uyum'},
    {id: 'yilbasi', ad: 'Yılbaşı', grup: 'Özel', mod: 'oto', hero: '#7a1322', hero2: '#10412f', act: '#ffd15e', act2: '#ff8f84', duzen: 'yilbasi', efekt: 'kar'},
    {id: 'yagmur', ad: 'Yağmur', grup: 'Özel', mod: 'oto', hero: '#213c50', hero2: '#3b3868', act: '#86d3f2', act2: '#bdb6ff', duzen: 'uyum', efekt: 'yagmur'},
    {id: 'turk', ad: 'TÜRK', grup: 'Özel', mod: 'oto', hero: '#8a2530', hero2: '#5c1622', act: '#efc164', act2: '#5fcfc8', duzen: 'kilim', efekt: 'turk'},
    {id: 'tugla', ad: 'Tuğla', grup: 'Özel', mod: 'oto', hero: '#2b63a3', hero2: '#2c7551', act: '#f6c544', act2: '#f58a5b', duzen: 'tugla', efekt: 'tugla'},
  ];

  // ---------- Renk yardımcıları ----------
  const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const hex = (a) => '#' + a.map((x) => Math.round(Math.max(0, Math.min(255, x))).toString(16).padStart(2, '0')).join('');
  function hsl(h) {
    const [r, g, b] = rgb(h).map((x) => x / 255), M = Math.max(r, g, b), m = Math.min(r, g, b), d = M - m, l = (M + m) / 2;
    const t = !d ? 0 : M === r ? ((g - b) / d + 6) % 6 : M === g ? (b - r) / d + 2 : (r - g) / d + 4;
    return [t * 60, d ? d / (1 - Math.abs(2 * l - 1)) * 100 : 0, l * 100];
  }
  function den(h, s, l) {
    h = ((h % 360) + 360) % 360; s = Math.max(0, Math.min(100, s)) / 100; l = Math.max(0, Math.min(100, l)) / 100;
    const f = (n) => { const k = (n + h / 30) % 12; return (l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1))) * 255; }; return hex([f(0), f(8), f(4)]);
  }
  // Parlak rengi matlaştırır: doygunluğu düşürür, tonu korur.
  const mat = (r) => { const [a, b, l] = hsl(r); return den(a, b * 0.62, Math.min(l, 78) * 0.93); };
  const kar = (a, b, o) => { const x = rgb(a), y = rgb(b); return hex(x.map((v, i) => v + (y[i] - v) * o)); };
  const par = (h) => { const [r, g, b] = rgb(h).map((x) => { x /= 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  const kont = (a, b) => { const x = par(a), y = par(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  const oku = (z, koyu) => kont(z, '#ffffff') >= kont(z, koyu) ? '#ffffff' : koyu;
  // Metin zemine göre en az 4,5 kontrasta ulaşana dek koyulaşır ya da açılır.
  const yeter = (m, z, hedef = 4.5) => { const y = kont('#000000', z) > kont('#ffffff', z) ? '#000000' : '#ffffff'; let r = m; for (let i = 0; i < 12 && kont(r, z) < hedef; i++) r = kar(r, y, 0.12); return r; };

  // ---------- Türetme ----------
  const PAR = [80, 66, 87, 59, 75, 92, 63, 84, 70, 57, 89, 73, 61, 78, 68, 86, 64]; // komşu kategoriler ayrışsın
  const NOEL = ['#ffd15e', '#ff8a80', '#8fd6a0', '#f4f1e6', '#7cc3a6', '#ffb35c', '#ffc4bd', '#cfe8b5', '#e7c27d', '#9adbd2', '#f7a08f', '#dfe9e4', '#b9dc8c', '#ffe3a3', '#f2b8c0', '#a9d0bf', '#e9d9c0'];
  // Kilim ve çini boyaları: altın sarısı, turkuaz, krem, kiremit, çini mavisi, zeytin.
  const KILIM = ['#f6c65b', '#ffb3a7', '#6fd0ca', '#fbeedb', '#f0a35e', '#9cc8f0', '#ff9b8e', '#c4d88a', '#e8cfa6', '#8fd9c0', '#ffd9a0', '#d8e6f2', '#f4b6c0', '#b9cfa0', '#efd9b8', '#a9d6e5', '#f7d488', '#d998d9'];
  // Mat baskı mürekkepleri. Sıra KAT ile aynıdır: her kategorinin rengi sabittir, ton ve açıklık farkıyla renk körlüğünde de ayrışır.
  const BANKNOT = ['#995425', '#6a1d2d', '#d7bc66', '#482b6c', '#597e62', '#4c6fb0', '#025f6d', '#6aa9b8', '#e18a79', '#8a5a8f', '#8a6d45', '#828dd7', '#2f7d6b', '#cba3a8', '#6f7433', '#c3b8a4', '#a1adb5', '#8c9a62'];
  // Mat oyuncak plastiği renkleri; sıra KAT ile aynıdır.
  const TUGLA = ['#e58a3c', '#e79ab8', '#f0c143', '#b7a0dc', '#93c25a', '#95cbee', '#c23d33', '#45b3ae', '#f2eee3', '#a54b86', '#d9bf8a', '#c5cbd1', '#a2dcc2', '#dca680', '#b0ad5c', '#9a6545', '#9fa8b1', '#3f8c3f'];
  // Birikim rengi verilmemişse ana renge yakın ama belirgin biçimde farklı bir renk seçilir.
  function ikinciRenk(t) { const [a, b, l] = hsl(t.hero); if (t.duzen === 'gri' || b < 12) return den(a, b, l > 45 ? l - 20 : l + 15); const y = (a + 42) % 360; return den(y > 46 && y < 82 ? a - 42 : y, b * 0.95, l); }
  const birikimi = (t) => { const x = t.hero2 || ikinciRenk(t); return {...t, hero: x, hero2: x, act: t.act2 || t.act, ikinci: true}; };
  function coz(t) {
    const [hh, hs, hl] = hsl(t.hero), gri = t.duzen === 'gri', ns = gri ? 0 : Math.min(hs, 26), acikHero = par(t.hero) > 0.4;
    const koyu = t.koyu ? t.koyu : t.id === 'renkli' && !t.ikinci ? '#141b45' : gri ? '#17171a' : den(hh, Math.min(hs, 55), 13), hero2 = t.hero2 || ikinciRenk(t);
    const on = oku(t.hero, koyu), karan = t.mod === 'koyu' || (t.mod === 'oto' && mq.matches), bg = karan ? den(hh, ns, 7.5) : '#ffffff', soft = karan ? den(hh, ns, 14) : den(hh, ns * 1.2, 96), vurgu = t.duzen === 'cok' ? '#ffc93c' : gri ? (karan ? '#d2d2d7' : '#d6d6db') : kar(t.act, '#ffffff', 0.28);
    const nav = t.koyu ? '#0b3a44' : gri ? (karan ? '#2a2a2e' : '#17171a') : karan ? den(hh, Math.min(hs, 48), 19) : den(hh, Math.min(hs, 60), 15);
    const acik2 = oku(hero2, koyu) !== '#ffffff', kz_ = t.duzen === 'tugla' ? kar(hero2, '#000000', 0.17) : kar(hero2, oku(hero2, koyu), acik2 ? 0.09 : 0.15);
    const v = {'--kar': yeter(acik2 ? '#0b6e3d' : '#7fe3a6', kz_), '--zarar': yeter(acik2 ? '#a3211a' : '#ffb0a6', kz_), '--kzm': yeter(kar(oku(hero2, koyu), kz_, 0.2), kz_), '--on2': oku(hero2, koyu), '--hero': t.hero, '--hero2': hero2, '--on': on, '--onmut': yeter(kar(on, t.hero, 0.24), t.hero), '--onmut2': yeter(kar(oku(hero2, koyu), hero2, 0.24), hero2), '--cam': on === '#ffffff' ? 'rgba(255,255,255,.15)' : 'rgba(0,0,0,.09)', '--act': t.act, '--olc': t.ikinci ? t.act : t.olc || t.act, '--actk': oku(t.act, koyu), '--navy': koyu, '--nav': nav, '--navm': kar('#ffffff', nav, 0.3), '--vurgu': vurgu, '--vurk': oku(vurgu, koyu)};
    if (t.koyu && on !== '#ffffff') v['--cam'] = 'rgba(11,58,68,.09)';
    if (t.id !== 'renkli' || t.ikinci) Object.assign(v, {'--bg': bg, '--soft': soft, '--ink': karan ? den(hh, ns, 95) : koyu, '--mut': yeter(den(hh, ns * 0.6, karan ? 70 : 42), soft), '--line': karan ? den(hh, ns, 22) : den(hh, ns, 89)});
    const dus = acikHero ? 13 : 0, isi = Math.max(38, Math.min(78, hs + 8));
    const ton = (i) => { const p = PAR[i % PAR.length] - dus; return t.duzen === 'yilbasi' ? NOEL[i % NOEL.length] : t.duzen === 'kilim' ? KILIM[i % KILIM.length] : t.duzen === 'banknot' ? BANKNOT[i % BANKNOT.length] : t.duzen === 'tugla' ? TUGLA[i % TUGLA.length] : yeter(gri ? den(240, 3, p) : den(hh + [0, 16, -14, 26, -24, 8][i % 6], isi, p), koyu, 5); };
    return {...t, v, koyu, karan, on, kat: (i, ozgun) => t.duzen === 'cok' ? ozgun : ton(i), varlik: (i, ozgun) => gri ? ton(i + 3) : t.duzen === 'banknot' || t.duzen === 'cok' ? mat(ozgun) : ozgun, grafik: t.duzen === 'cok' ? '#3ccab8' : t.duzen === 'yilbasi' ? '#6fbf94' : t.duzen === 'kilim' ? '#4fb8b2' : t.duzen === 'banknot' ? '#3fb59a' : t.duzen === 'tugla' ? '#5aa457' : gri ? '#8e8e95' : den(hh, isi, 62)};
  }

  // ---------- Uygulama ----------
  // Kullanıcı tema seçmediyse ("oto") görünüm tarihe göre belirlenir: 15 Aralık - 6 Ocak arası Yılbaşı, diğer günler uygulamanın kendi teması Banknot.
  const mevsim = () => { const d = new Date(), g = (d.getMonth() + 1) * 100 + d.getDate(); return g >= 1215 || g <= 106 ? 'yilbasi' : 'banknot'; };
  let secim = {id: 'oto', hareket: true}, cift = null, bolum = 'harcama', simdi = null, konan = [];
  const oku_ = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
  try { secim = {...secim, ...JSON.parse(oku_(K))}; } catch { /* ilk açılış */ }
  bolum = (['harcama', 'birikim'].includes(oku_('acilis')) ? oku_('acilis') : oku_('mod')) === 'birikim' ? 'birikim' : 'harcama';
  const bul = (id, ozel) => HAZIR.find((t) => t.id === (id === 'oto' ? mevsim() : id)) || (ozel && ozel.id === id ? ozel : null) || HAZIR[0];
  function boya() {
    simdi = cift[bolum]; const yeni = Object.keys(simdi.v); konan.forEach((x) => { if (!(x in simdi.v)) kok.style.removeProperty(x); }); konan = yeni; konan.forEach((x) => kok.style.setProperty(x, simdi.v[x]));
    const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = simdi.hero;
  }
  function uygula(s, sakla = true) {
    secim = {id: s.id, hareket: s.hareket !== false, ...(s.ozel ? {ozel: s.ozel} : {})}; const t = bul(secim.id, secim.ozel); cift = {harcama: coz(t), birikim: coz(birikimi(t))}; boya();
    if (simdi.id === 'renkli') kok.removeAttribute('data-theme'); else kok.dataset.theme = simdi.karan ? 'dark' : 'light';
    kok.dataset.efekt = simdi.efekt || 'yok'; kok.dataset.hareket = secim.hareket ? '1' : '0';
    if (sakla) { try { localStorage.setItem(K, JSON.stringify(secim)); } catch { /* yalnız bu oturumda */ } }
    dispatchEvent(new Event('tema'));
  }
  // Bölüm değişince renkler de değişir; hangi bölümde olunduğu bir bakışta anlaşılır.
  function bolumSec(b) { if (b !== bolum) { bolum = b; boya(); } }
  document.addEventListener('visibilitychange', () => { if (!document.hidden && secim.id === 'oto' && simdi.id !== mevsim()) uygula(secim, false); });
  mq.addEventListener('change', () => { if (simdi.mod === 'oto') uygula(secim, false); });
  uygula(secim, false);
  return {HAZIR, kar, kont, oku, yeter, coz, birikimi, bolumSec, mevsim, uygula, secim: () => secim, get s() { return simdi; }};
})();
