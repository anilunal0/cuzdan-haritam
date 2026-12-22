// Tema motoru: hazır temalar, kullanıcı temaları ve bunlardan türeyen tüm renkler.
// Sayfa çizilmeden önce çalışır; seçim cihazda "cuzdan-tema" altında tutulur.
window.Tema = (() => {
  'use strict';
  const K = 'cuzdan-tema', kok = document.documentElement, mq = matchMedia('(prefers-color-scheme: dark)');
  // mod: oto | acik | koyu, duzen: cok (kategori renkleri) | uyum (ana rengin tonları) | gri | yilbasi, efekt: yok | kar | yagmur
  const HAZIR = [
    {id: 'renkli', ad: 'Renkli', grup: 'Temel', mod: 'oto', hero: '#141b45', hero2: '#0f3f3b', act: '#ff8552', duzen: 'cok'},
    {id: 'siyah', ad: 'Siyah ve gri', grup: 'Temel', mod: 'koyu', hero: '#1d1d20', act: '#e8e8ec', duzen: 'gri'},
    {id: 'beyaz', ad: 'Beyaz, gri, siyah', grup: 'Temel', mod: 'acik', hero: '#e7e7ea', act: '#1b1b1e', duzen: 'gri'},
    {id: 'okyanus', ad: 'Okyanus', grup: 'Renkler', mod: 'oto', hero: '#0b3760', act: '#58c4ff', duzen: 'uyum'},
    {id: 'orman', ad: 'Orman', grup: 'Renkler', mod: 'oto', hero: '#17422d', act: '#a2d86b', duzen: 'uyum'},
    {id: 'lavanta', ad: 'Lavanta', grup: 'Renkler', mod: 'oto', hero: '#38265f', act: '#c8a8ff', duzen: 'uyum'},
    {id: 'gul', ad: 'Gül', grup: 'Renkler', mod: 'oto', hero: '#611d3d', act: '#ffa3c0', duzen: 'uyum'},
    {id: 'gunbatimi', ad: 'Gün batımı', grup: 'Renkler', mod: 'oto', hero: '#642612', act: '#ffb057', duzen: 'uyum'},
    {id: 'kahve', ad: 'Kahve', grup: 'Renkler', mod: 'oto', hero: '#3f2c22', act: '#e6b987', duzen: 'uyum'},
    {id: 'yilbasi', ad: 'Yılbaşı', grup: 'Özel', mod: 'oto', hero: '#7a1322', hero2: '#10412f', act: '#ffd15e', duzen: 'yilbasi', efekt: 'kar'},
    {id: 'yagmur', ad: 'Yağmur', grup: 'Özel', mod: 'oto', hero: '#213c50', hero2: '#1d4448', act: '#86d3f2', duzen: 'uyum', efekt: 'yagmur'},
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
  const kar = (a, b, o) => { const x = rgb(a), y = rgb(b); return hex(x.map((v, i) => v + (y[i] - v) * o)); };
  const par = (h) => { const [r, g, b] = rgb(h).map((x) => { x /= 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  const kont = (a, b) => { const x = par(a), y = par(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  const oku = (z, koyu) => kont(z, '#ffffff') >= kont(z, koyu) ? '#ffffff' : koyu;
  // Metin zemine göre en az 4,5 kontrasta ulaşana dek koyulaşır ya da açılır.
  const yeter = (m, z, hedef = 4.5) => { const y = par(z) > 0.35 ? '#000000' : '#ffffff'; let r = m; for (let i = 0; i < 12 && kont(r, z) < hedef; i++) r = kar(r, y, 0.12); return r; };

  // ---------- Türetme ----------
  const PAR = [80, 66, 87, 59, 75, 92, 63, 84, 70, 57, 89, 73, 61, 78, 68, 86, 64]; // komşu kategoriler ayrışsın
  const NOEL = ['#ffd15e', '#ff8a80', '#8fd6a0', '#f4f1e6', '#7cc3a6', '#ffb35c', '#ffc4bd', '#cfe8b5', '#e7c27d', '#9adbd2', '#f7a08f', '#dfe9e4', '#b9dc8c', '#ffe3a3', '#f2b8c0', '#a9d0bf', '#e9d9c0'];
  function coz(t) {
    const [hh, hs, hl] = hsl(t.hero), gri = t.duzen === 'gri', ns = gri ? 0 : Math.min(hs, 26), acikHero = par(t.hero) > 0.4;
    const koyu = t.id === 'renkli' ? '#141b45' : gri ? '#17171a' : den(hh, Math.min(hs, 55), 13), hero2 = t.hero2 || (gri ? den(0, 0, acikHero ? hl - 7 : hl + 6) : den(hh + (hh > 20 && hh < 75 ? -14 : 14), hs * 0.9, hl * 0.86));
    const on = oku(t.hero, koyu), karan = t.mod === 'koyu' || (t.mod === 'oto' && mq.matches), bg = karan ? den(hh, ns, 7.5) : '#ffffff', soft = karan ? den(hh, ns, 14) : den(hh, ns * 1.2, 96), vurgu = t.duzen === 'cok' ? '#ffc93c' : gri ? (karan ? '#d2d2d7' : '#d6d6db') : kar(t.act, '#ffffff', 0.28);
    const nav = gri ? (karan ? '#2a2a2e' : '#17171a') : karan ? den(hh, Math.min(hs, 48), 19) : den(hh, Math.min(hs, 60), 15);
    const kz_ = kar(hero2, oku(hero2, koyu), 0.15), acik2 = par(hero2) > 0.35;
    const v = {'--kar': yeter(acik2 ? '#0b6e3d' : '#7fe3a6', kz_), '--zarar': yeter(acik2 ? '#a3211a' : '#ffb0a6', kz_), '--kzm': yeter(kar(oku(hero2, koyu), kz_, 0.2), kz_), '--on2': oku(hero2, koyu), '--hero': t.hero, '--hero2': hero2, '--on': on, '--onmut': yeter(kar(on, t.hero, 0.24), t.hero), '--onmut2': yeter(kar(oku(hero2, koyu), hero2, 0.24), hero2), '--cam': on === '#ffffff' ? 'rgba(255,255,255,.15)' : 'rgba(0,0,0,.09)', '--act': t.act, '--actk': oku(t.act, koyu), '--navy': koyu, '--nav': nav, '--navm': kar('#ffffff', nav, 0.3), '--vurgu': vurgu, '--vurk': oku(vurgu, koyu)};
    if (t.id !== 'renkli') Object.assign(v, {'--bg': bg, '--soft': soft, '--ink': karan ? den(hh, ns, 95) : koyu, '--mut': yeter(den(hh, ns * 0.6, karan ? 70 : 42), soft), '--line': karan ? den(hh, ns, 22) : den(hh, ns, 89)});
    const dus = acikHero ? 13 : 0, isi = Math.max(38, Math.min(78, hs + 8));
    const ton = (i) => { const p = PAR[i % PAR.length] - dus; return t.duzen === 'yilbasi' ? NOEL[i % NOEL.length] : yeter(gri ? den(240, 3, p) : den(hh + [0, 16, -14, 26, -24, 8][i % 6], isi, p), koyu, 5); };
    return {...t, v, koyu, karan, on, kat: (i, ozgun) => t.duzen === 'cok' ? ozgun : ton(i), varlik: (i, ozgun) => gri ? ton(i + 3) : ozgun, grafik: t.duzen === 'cok' ? '#3ccab8' : t.duzen === 'yilbasi' ? '#6fbf94' : gri ? '#8e8e95' : den(hh, isi, 62)};
  }

  // ---------- Uygulama ----------
  let secim = {id: 'renkli', hareket: true}, simdi = null, konan = [];
  try { secim = {...secim, ...JSON.parse(localStorage.getItem(K))}; } catch { /* ilk açılış */ }
  const bul = (id, ozel) => HAZIR.find((t) => t.id === id) || (ozel && ozel.id === id ? ozel : null) || HAZIR[0];
  function uygula(s, sakla = true) {
    secim = {id: s.id, hareket: s.hareket !== false, ...(s.ozel ? {ozel: s.ozel} : {})}; simdi = coz(bul(secim.id, secim.ozel));
    konan.forEach((x) => kok.style.removeProperty(x)); konan = Object.keys(simdi.v); konan.forEach((x) => kok.style.setProperty(x, simdi.v[x]));
    if (simdi.id === 'renkli') kok.removeAttribute('data-theme'); else kok.dataset.theme = simdi.karan ? 'dark' : 'light';
    kok.dataset.efekt = simdi.efekt || 'yok'; kok.dataset.hareket = secim.hareket ? '1' : '0';
    const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = simdi.hero;
    if (sakla) { try { localStorage.setItem(K, JSON.stringify(secim)); } catch { /* yalnız bu oturumda */ } }
    dispatchEvent(new Event('tema'));
  }
  mq.addEventListener('change', () => { if (simdi.mod === 'oto') uygula(secim, false); });
  uygula(secim, false);
  return {HAZIR, coz, uygula, secim: () => secim, get s() { return simdi; }};
})();
