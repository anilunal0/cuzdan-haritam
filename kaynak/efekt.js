// Tema efektleri: kar ve yağmur (üst alandaki tuval), süslemeler ve su halkası.
(() => {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg', hero = document.getElementById('hero'), AZ = matchMedia('(prefers-reduced-motion: reduce)');
  const tuval = document.createElement('canvas'), c = tuval.getContext('2d'), sus = document.createElement('div');
  tuval.id = 'efk'; sus.id = 'sus'; tuval.setAttribute('aria-hidden', 'true'); sus.setAttribute('aria-hidden', 'true'); hero.prepend(sus); hero.append(tuval);
  let W = 0, H = 0, kW = 0, kH = 0, amp = [], sa = 0, p = [], cam = [], tur = 'yok', gor = true, no = 0, son = 0;
  const r = (a, b) => a + Math.random() * (b - a);
  const s = (t, o, ...k) => { const e = document.createElementNS(NS, t); for (const [a, b] of Object.entries(o)) e.setAttribute(a, b); e.append(...k); return e; };

  // ---------- Yılbaşı süsleri ----------
  function isikDizisi() {
    amp = [];
    const w = hero.clientWidth, n = Math.max(7, Math.round(w / 46)), a = w / n, R = ['#ffd15e', '#7fe0a4', '#ff8f86', '#8fd0ff', '#ffffff'], g = s('svg', {class: 'isik', width: w, height: 34, viewBox: `0 0 ${w} 34`});
    let yol = 'M0 3'; for (let i = 0; i < n; i++) yol += `Q${(i + 0.5) * a} 19 ${(i + 1) * a} 3`;
    g.append(s('path', {d: yol, fill: 'none', stroke: 'rgba(0,0,0,.45)', 'stroke-width': 2}));
    for (let i = 0; i < n; i++) { const x = (i + 0.5) * a, b = s('ellipse', {cx: x, cy: 20, rx: 4.6, ry: 6.4, fill: R[i % 5], opacity: 0.55}); amp.push([x, R[i % 5], (i % 5) * 1.25]); g.append(s('rect', {x: x - 2.5, y: 10, width: 5, height: 5, rx: 1, fill: '#3a2a1c'}), b); }
    return g;
  }
  function camlar() {
    const g = s('svg', {class: 'cam', viewBox: '0 0 150 90', width: 150, height: 90});
    for (const [x, b, y] of [[34, 1, 0], [84, 0.72, 8], [116, 0.5, 12]]) {
      const t = s('g', {transform: `translate(${x} ${90 - 82 * b + y - 6}) scale(${b})`}, s('rect', {x: -5, y: 66, width: 10, height: 16, fill: '#4a2f1d'}));
      for (const [yy, w] of [[0, 22], [18, 31], [38, 40]]) t.append(s('path', {d: `M0 ${yy}L${w} ${yy + 32}H${-w}Z`, fill: '#1f6b47'}), s('path', {d: `M0 ${yy}L${w * 0.42} ${yy + 13.500}Q${w * 0.2} ${yy + 10} 0 ${yy + 15}Q${-w * 0.2} ${yy + 10} ${-w * 0.42} ${yy + 13.500}Z`, fill: '#fff'}));
      [[-9, 24, '#ffd15e'], [10, 45, '#ff8f86'], [-16, 60, '#8fd0ff'], [18, 64, '#ffd15e']].forEach(([a, d, f]) => t.append(s('circle', {cx: a, cy: d, r: 3.4, fill: f})));
      t.append(s('path', {d: 'M0-11l3 7 7 .6-5.400 4.600 1.700 7L0 4.500-6.300 8.200l1.700-7L-10-3.400l7-.6z', fill: '#ffd15e'})); g.append(t);
    }
    return g;
  }
  // ---------- TÜRK teması: Harcama'da Boğaz ve çay, Birikim'de Anıtkabir ve ay yıldız ----------
  const yol = (d, f, o = {}) => s('path', {d, fill: f, ...o}), cizgi = (d, r_, w = 1.2, o = {}) => s('path', {d, fill: 'none', stroke: r_, 'stroke-width': w, 'stroke-linecap': 'round', ...o});
  // Hazır çizimler turk.js içindedir. Renk geçişleri ayrı ve gizlenmeyen bir svg'de durur, yoksa bazı tarayıcılar uygulamaz.
  const cizim = (sinif, kutu, ad, hiza = 'xMidYMax meet') => { const x = new DOMParser().parseFromString(`<svg xmlns="${NS}" class="${sinif}" viewBox="${kutu}" preserveAspectRatio="${hiza}" aria-hidden="true">${window.TurkCizim[ad]}</svg>`, 'image/svg+xml').documentElement; return document.importNode(x, true); };
  const tanimlar = () => cizim('tnm', '0 0 1 1', 'tanim');
  // Sayfanın sonundaki ay yıldızlı gece
  function altSahne() { const p = document.getElementById('panel'), e = p.querySelector('.ksh'); if (tur !== 'turk') { if (e) e.remove(); } else if (!e) p.append(cizim('ksh', '0 0 390 280', 'sahne', 'xMidYMid slice')); }
  function bogaz() {
    const KO = '#4d121b', KO2 = '#702029', KR = '#fdeedb', g = s('svg', {class: 'mnz hrc', viewBox: '0 0 390 150', preserveAspectRatio: 'xMidYMax slice'});
    g.append(s('circle', {cx: 205, cy: 92, r: 34, fill: '#e9b95c', opacity: 0.92}), yol('M0 96Q40 78 88 88T170 90Q230 80 280 88T390 80V112H0Z', KO2));
    // Cami
    g.append(yol('M14 104V88H20V82H26Q28 66 46 62Q64 66 66 82H72V88H78V104Z', KO), s('rect', {x: 45.2, y: 55, width: 1.6, height: 8, fill: KO}), yol('M6 104V48L8 38L10 48V104ZM82 104V48L84 38L86 48V104Z', KO), s('rect', {x: 4.6, y: 60, width: 6.800, height: 2, fill: KO}), s('rect', {x: 80.600, y: 60, width: 6.800, height: 2, fill: KO}), yol('M22 82A8 6 0 0 1 30 76V82ZM70 82A8 6 0 0 0 62 76V82Z', KO));
    for (const x of [24, 33, 42, 51, 60]) g.append(yol(`M${x} 100V94A3 3.500 0 0 1 ${x + 6} 94V100Z`, '#f6c65b', {opacity: 0.75}));
    // Boğaz köprüsü
    let ask = ''; for (let x = 132; x < 290; x += 8) { const t = (x - 124) / 172, y = (1 - t) * (1 - t) * 34 + 2 * t * (1 - t) * 118 + t * t * 34; ask += `M${x} ${y.toFixed(1)}V80`; }
    for (let i = 1; i < 6; i++) { ask += `M${124 - i * 9} ${(34 + i * 7.6).toFixed(1)}V80M${296 + i * 9} ${(34 + i * 7.6).toFixed(1)}V80`; }
    g.append(s('g', {transform: 'translate(-16 0)'}, cizgi(ask, KR, 0.7, {opacity: 0.6}), cizgi('M64 80L124 34Q210 118 296 34L356 80', KR, 2), yol('M52 79H372V83.500H52Z', KR), yol('M121 30H127V108H121ZM293 30H299V108H293Z', KR), yol('M119 28H129V32H119ZM291 28H301V32H291Z', KR)));
    // Su, Kız Kulesi, vapur, martılar
    g.append(yol('M0 104H390V150H0Z', '#64202a'), cizgi('M8 114h26M60 120h40M130 113h22M176 124h36M250 116h28M300 126h34M20 132h34M110 134h30M232 136h34M340 114h20', KR, 1.3, {opacity: 0.38}));
    g.append(yol('M196 110Q214 102 232 110V113H196Z', KO), yol('M204 106V97H224V106Z', KR), yol('M209 97V80H219V97ZM207 80H221L218 76H210Z', KR), yol('M209.500 76Q210 70 214 68Q218 70 218.500 76Z', KO), cizgi('M214 68V60', KR, 1.2), yol('M212 92V88A2 2 0 0 1 216 88V92Z', KO));
    const v = s('g', {class: 'vapur'}, yol('M0 14H52L47 22H6Z', '#2a0609'), yol('M7 14V8H44V14ZM12 8V3H36V8Z', KR), yol('M21 3V-5H28V3Z', '#f6c65b'), yol('M21-5H28V-2.500H21Z', '#2a0609'), cizgi('M11 11h28M16 5.500h16', '#b3101d', 1.5, {'stroke-dasharray': '2.500 2.500'})); g.append(v);
    for (const [x, y, b] of [[150, 22, 1], [168, 34, 0.7], [240, 20, 0.85], [330, 30, 0.7], [64, 30, 0.75]]) g.append(s('g', {class: 'marti', transform: `translate(${x} ${y}) scale(${b})`}, cizgi('M-9-3Q-4-6 0 0Q4-6 9-3', '#fff', 1.8)));
    // Pencere önünde ince belli çay
    const cy = cizim('cayb', '-2 -34 124 170', 'cay'); for (const [k, v] of Object.entries({x: 316, y: 38, width: 74, height: 102})) cy.setAttribute(k, v); g.append(cy);
    return g;
  }
  // ---------- Banknot teması: ince çizgili güvenlik deseni ----------
  // Desenin biçimi bu telefonda bir kez rastgele seçilir ve hep aynı kalır; her telefonun deseni farklıdır. Harcama ve Birikim'de renkleri değişir.
  function tohum() { let t = 0; try { t = +localStorage.getItem('cuzdan-desen'); if (!(t > 0)) { t = 1 + Math.floor(Math.random() * 1e6); localStorage.setItem('cuzdan-desen', t); } } catch { t = 4211; } let a = t; return () => { a = (a * 48271) % 2147483647; return a / 2147483647; }; }
  // Her halka, aynı dalganın eşit aralıkla kaydırılmış ince çizgilerinden örülür; çizgiler kesiştikçe banknotlardaki dantel ortaya çıkar.
  function desen(renkler, koyuluk) {
    const B = 560, o = Math.min(2, devicePixelRatio || 1), e = document.createElement('canvas'), x = e.getContext('2d'), z = tohum(); e.width = e.height = B * o; x.scale(o, o); x.translate(B / 2, B / 2); z();
    const n = 9 + Math.floor(z() * 8), gir = 4 + Math.floor(z() * 5), kat = 2 + Math.floor(z() * 2), d0 = z() * 6.28;
    const g = x.createConicGradient ? x.createConicGradient(d0, 0, 0) : x.createLinearGradient(-B / 2, 0, B / 2, 0); [...renkler, renkler[0]].forEach((r_, i) => g.addColorStop(i / renkler.length, r_)); x.strokeStyle = g; x.lineWidth = 0.7;
    // R: orta yarıçap, A: dalganın boyu, p: dalga sayısı, c: çizgi sayısı, q ve w: halkanın dış hattındaki yavaş dalga
    const halka = (R, A, p, c, q, w) => { x.globalAlpha = koyuluk; for (let k = 0; k < c; k++) { const f = k / c * 6.2832; x.beginPath(); for (let i = 0; i <= 900; i++) { const t = i / 900 * 6.2832, m = 1 + w * Math.cos(q * t), y = R * m + A * m * Math.sin(p * t + f); x[i ? 'lineTo' : 'moveTo'](y * Math.cos(t), y * Math.sin(t)); } x.closePath(); x.stroke(); } };
    halka(214, 36, n, 20, gir * 2, 0.035); halka(140, 27, n * kat, 12, gir, 0.03); halka(80, 25, n, 14, gir, 0.05); return e;
  }
  // Desenin ortası, baloncukların ya da külçelerin durduğu alanın ortasıdır; çizgiler yazı ve düğmelerin arkasına geçmeden söner.
  function yerles(k = sus.querySelector('.mhr')) { const t = document.getElementById('sahne'); if (!k || !t) return; k.style.setProperty('--sy', t.offsetTop + 'px'); k.style.setProperty('--sh', t.offsetHeight + 'px'); }
  function muhur() {
    const k = document.createElement('div'), d = document.createElement('div'), a = desen(['#0d8574', '#2b6cb8', '#8a4fc0', '#d2406e', '#d9772b'], 0.4), b = desen(['#ffd98a', '#e9a94d', '#fff0cc', '#e8b04b'], 0.5);
    k.className = 'mhr'; a.className = 'mh1'; b.className = 'mh2'; d.append(a, b); k.append(d); yerles(k); return k;
  }
  // Banknot temasında alt menü: ekleme düğmesinin çevresinde yuva açılan, içi banknot dalgalarıyla örülü bir şerit.
  // Harcama'da ön yüzün mürekkepleri ve yuvarlak hatlar, Birikim'de petrol üstüne altın yaldız ve külçe köşeleri kullanılır.
  function menu() {
    const nav = document.getElementById('nav'); nav.querySelector('.nvd')?.remove(); if (tur !== 'muhur') return;
    const w = nav.clientWidth, Y = nav.clientHeight, o = Math.min(3, devicePixelRatio || 1), m = w / 2, k = document.createElement('div'), z = tohum(); k.className = 'nvd'; k.setAttribute('aria-hidden', 'true'); z();
    const p1 = 5 + Math.floor(z() * 4), p2 = 2 + Math.floor(z() * 2), f0 = z() * 6.28;
    const yol = (x, q, r_) => { x.beginPath(); x.moveTo(r_ + q, q); x.lineTo(m - 47, q); x.bezierCurveTo(m - 38, q, m - 31 - q, q + 0.6, m - 33.6 - q, 8 + q); x.arc(m, 21, 36 + q, Math.PI + 0.369, -0.369, true); x.bezierCurveTo(m + 31 + q, q + 0.6, m + 38, q, m + 47, q); x.lineTo(w - r_ - q, q); x.arcTo(w - q, q, w - q, r_ + q, r_); x.lineTo(w - q, Y - r_ - q); x.arcTo(w - q, Y - q, w - r_ - q, Y - q, r_); x.lineTo(r_ + q, Y - q); x.arcTo(q, Y - q, q, Y - r_ - q, r_); x.lineTo(q, r_ + q); x.arcTo(q, q, r_ + q, q, r_); x.closePath(); };
    const yuz = (sinif, zemin, murek, r_, koyuluk, cer) => {
      const e = document.createElement('canvas'), x = e.getContext('2d'), gr = (l, a) => { const g = x.createLinearGradient(0, 0, w, a ? Y : 0); l.forEach((q, i) => g.addColorStop(i / (l.length - 1), q)); return g; }; e.className = sinif; e.width = w * o; e.height = Y * o; x.scale(o, o);
      x.save(); yol(x, 0, r_); x.clip(); x.fillStyle = gr(zemin, true); x.fillRect(0, 0, w, Y); // Çizgiler ayrı katmanda çizilir, yazıların geçtiği yerde söner.
      const e2 = document.createElement('canvas'), l = e2.getContext('2d'), sn = l.createLinearGradient(0, 0, 0, Y); e2.width = e.width; e2.height = e.height; l.scale(o, o); l.strokeStyle = gr(murek); l.lineWidth = 0.7; l.globalAlpha = koyuluk; [[0, 1], [0.45, 0.9], [0.56, 0.16], [0.8, 0.16], [0.95, 1]].forEach(([q, a]) => sn.addColorStop(q, `rgba(0,0,0,${a})`));
      for (const [A, a1, a2, C, s_] of [[30, p1, p2, 18, 1], [17, p1 * 2, p2 + 1, 10, -1]]) for (let i = 0; i < C; i++) { l.beginPath(); for (let t = 0; t <= w; t += 2) { const u = t / w * 6.2832, y = Y / 2 + A * (0.62 + 0.38 * Math.cos(a2 * u + f0)) * Math.sin(a1 * u * s_ + i / C * 6.2832); l[t ? 'lineTo' : 'moveTo'](t, y); } l.stroke(); }
      l.globalAlpha = 1; l.globalCompositeOperation = 'destination-in'; l.fillStyle = sn; l.fillRect(0, 0, w, Y); x.drawImage(e2, 0, 0, w, Y); x.restore(); yol(x, 1.25, r_ - 1); x.strokeStyle = cer; x.lineWidth = 1.5; x.stroke(); return e;
    };
    k.append(yuz('nv1', ['#a5dccd', '#abd0f1', '#c8b8f0', '#f0b6cb', '#f8c8a4'], ['#0d8574', '#2b6cb8', '#8a4fc0', '#d2406e', '#d9772b'], 32, 0.3, 'rgba(255,255,255,.75)'), yuz('nv2', ['#0f4a56', '#0b3a44', '#082a33'], ['#e9a94d', '#ffe2a0', '#e9a94d', '#ffe2a0', '#e9a94d'], 20, 0.24, 'rgba(244,189,85,.6)')); nav.prepend(k);
  }
  // Baloncuklara tema dokunuşu: yılbaşında top süsü, yağmurda damla parlaklığı.
  window.Efekt = {desen: (r, k) => desen(r, k), susle(ic, yr) {
    if (tur === 'yok' || yr < 16) return;
    if (tur === 'turk') { ic.append(s('circle', {r: yr * 0.92, fill: 'none', stroke: '#7a0c18', 'stroke-opacity': 0.34, 'stroke-width': Math.max(1.4, yr * 0.035), 'stroke-dasharray': `0 ${(yr * 0.92 * 2 * Math.PI / Math.max(14, Math.round(yr * 0.62))).toFixed(3)}`, 'stroke-linecap': 'round', class: 'boncuk'})); return; }
    const isilti = s('ellipse', {cx: -yr * 0.36, cy: -yr * 0.5, rx: yr * 0.26, ry: yr * 0.13, fill: '#fff', opacity: 0.62, transform: `rotate(-34 ${-yr * 0.36} ${-yr * 0.5})`});
    if (tur === 'kar') ic.prepend(s('circle', {cx: 0, cy: -yr - 5, r: 3.6, fill: 'none', stroke: '#e9c46a', 'stroke-width': 2}), s('rect', {x: -6, y: -yr - 2.5, width: 12, height: 6, rx: 1.5, fill: '#e9c46a'}));
    else ic.append(s('path', {d: `M${-yr * 0.74} ${yr * 0.42}A${yr * 0.86} ${yr * 0.86} 0 0 0 ${yr * 0.74} ${yr * 0.42}A${yr * 1.05} ${yr * 1.05} 0 0 1 ${-yr * 0.74} ${yr * 0.42}Z`, fill: '#fff', opacity: 0.3}));
    ic.append(isilti);
  }};

  // ---------- Tuval ----------
  const kar = (y) => { const b = Math.random(); return {x: r(0, W), y: y ?? r(-H, 0), b: 1 + b * 3.4, h: 14 + b * 34, f: r(0, 6.28), s: r(6, 22), a: 0.45 + b * 0.5, yld: b > 0.72, d: r(0, 6)}; };
  const damla = (y) => { const b = Math.random(); return {x: r(-30, W), y: y ?? r(-H, 0), l: 9 + b * 17, h: 420 + b * 380, a: 0.14 + b * 0.28}; };
  const tuvalli = () => tur === 'kar' || tur === 'yagmur';
  const camD = () => ({x: r(10, W - 10), y: r(20, H * 0.75), b: r(1.6, 4.6), bek: r(1, 14), h: 0, iz: []});
  function kur() {
    tur = document.documentElement.dataset.efekt; W = hero.clientWidth; H = Math.max(hero.clientHeight, W === kW ? kH : 0); kW = W; kH = H; const o = Math.min(1.5, devicePixelRatio || 1), var_ = tuvalli();
    tuval.hidden = !var_; tuval.width = var_ ? W * o : 1; tuval.height = var_ ? H * o : 1; tuval.style.height = H + 'px'; c.setTransform(o, 0, 0, o, 0, 0); c.clearRect(0, 0, W, H);
    sus.replaceChildren(...(tur === 'kar' ? [isikDizisi(), camlar()] : tur === 'turk' ? [tanimlar(), bogaz(), cizim('mnz brk', '0 0 390 250', 'anit'), cizim('mnk cyk', '-2 -34 124 170', 'cay'), cizim('mnk ayk', '0 0 268 200', 'ayy')] : tur === 'muhur' ? [muhur()] : []));
    const n = Math.min(60, Math.round(W * H / 5200)); p = tur === 'kar' ? Array.from({length: n}, () => kar(r(0, H))) : tur === 'yagmur' ? Array.from({length: n}, () => damla(r(0, H))) : []; cam = tur === 'yagmur' ? Array.from({length: 20}, camD) : [];
    altSahne(); menu();
    if (tuvalli()) { ciz(0); basla(); }
  }
  function yildiz(q) { c.save(); c.translate(q.x, q.y); c.rotate(q.d); c.strokeStyle = `rgba(255,255,255,${q.a})`; c.lineWidth = 1.1; c.beginPath(); const b = q.b * 1.75; for (let i = 0; i < 3; i++) { const a = i * Math.PI / 3, x = Math.cos(a) * b, y = Math.sin(a) * b; c.moveTo(-x, -y); c.lineTo(x, y); } c.stroke(); c.restore(); }
  function ciz(dt) {
    c.clearRect(0, 0, W, H);
    if (tur === 'kar') { sa += dt; for (const [x, f, d] of amp) { const g = 0.5 + 0.5 * Math.sin(sa * 3 + d); c.fillStyle = f; c.globalAlpha = g * 0.3; c.beginPath(); c.arc(x, 21, 9, 0, 6.29); c.fill(); c.globalAlpha = g; c.beginPath(); c.ellipse(x, 20, 4.6, 6.4, 0, 0, 6.29); c.fill(); } c.globalAlpha = 1; }
    if (tur === 'kar') for (const q of p) {
      q.y += q.h * dt; q.f += dt; q.d += dt * 0.6; q.x += Math.sin(q.f) * q.s * dt; if (q.y > H + 6) Object.assign(q, kar(-6)); if (q.yld) yildiz(q); else { c.fillStyle = `rgba(255,255,255,${q.a})`; c.beginPath(); c.arc(q.x, q.y, q.b, 0, 6.29); c.fill(); }
    } else {
      c.lineWidth = 1.3; c.lineCap = 'round';
      for (const q of p) { q.y += q.h * dt; q.x += q.h * dt * 0.12; if (q.y > H + 20) Object.assign(q, damla(-20)); c.strokeStyle = `rgba(205,232,247,${q.a})`; c.beginPath(); c.moveTo(q.x, q.y); c.lineTo(q.x - q.l * 0.12, q.y - q.l); c.stroke(); }
      // Camda duran damlalar: bekler, ağırlaşır, iz bırakarak süzülür.
      for (const q of cam) {
        q.bek -= dt; if (q.bek < 0) { q.h = Math.min(130, q.h + 90 * dt); q.y += q.h * dt; q.iz.push([q.x, q.y]); if (q.iz.length > 16) q.iz.shift(); if (q.y > H + 10) Object.assign(q, camD(), {y: r(10, H * 0.4)}); }
        if (q.iz.length > 1) { c.strokeStyle = 'rgba(225,242,250,.2)'; c.lineWidth = q.b * 1.1; c.beginPath(); c.moveTo(...q.iz[0]); q.iz.forEach((z) => c.lineTo(...z)); c.stroke(); }
        c.fillStyle = 'rgba(214,238,250,.46)'; c.beginPath(); c.moveTo(q.x, q.y - q.b * 2.1); c.quadraticCurveTo(q.x + q.b * 1.3, q.y - q.b * 0.2, q.x + q.b * 0.95, q.y + q.b * 0.45); c.arc(q.x, q.y + q.b * 0.3, q.b, 0.15, Math.PI - 0.15); c.quadraticCurveTo(q.x - q.b * 1.3, q.y - q.b * 0.2, q.x, q.y - q.b * 2.1); c.fill();
        c.fillStyle = 'rgba(255,255,255,.85)'; c.beginPath(); c.arc(q.x - q.b * 0.32, q.y, q.b * 0.24, 0, 6.29); c.fill();
      }
    }
  }
  const olur = () => tuvalli() && gor && !document.hidden && !AZ.matches && document.documentElement.dataset.hareket !== '0' && !document.documentElement.classList.contains('kilit');
  let dur = 0; addEventListener('click', () => { dur = performance.now() + 420; }, true);
  function dongu(t) { no = 0; if (!olur()) return; if (t < dur) son = t; else if (t - son > 30) { ciz(Math.min(0.06, (t - son) / 1000)); son = t; } no = requestAnimationFrame(dongu); }
  function basla() { if (!no && olur()) { son = performance.now(); no = requestAnimationFrame(dongu); } }
  new IntersectionObserver((e) => { gor = e[0].isIntersecting; basla(); }).observe(hero); document.addEventListener('visibilitychange', basla); AZ.addEventListener('change', basla);
  let eski = ''; const bak = () => { const e_ = document.documentElement.dataset.efekt, w = hero.clientWidth, hh = hero.clientHeight, y = [e_, w, e_ === 'yok' ? 0 : w === kW ? Math.max(kH, hh) : hh].join(); if (y !== eski) { eski = y; kur(); } else { yerles(); basla(); } };
  addEventListener('tema', bak); new ResizeObserver(bak).observe(hero);
  // Yağmur temasında dokunulan yerde su halkası
  document.addEventListener('pointerdown', (e) => {
    if (tur !== 'yagmur' || AZ.matches || document.documentElement.dataset.hareket === '0' || !e.target.closest('button, .b, .kl')) return;
    const x = document.createElement('i'); x.className = 'halk'; x.style.left = e.clientX + 'px'; x.style.top = e.clientY + 'px'; (document.querySelector('dialog[open]') || document.body).append(x); setTimeout(() => x.remove(), 700);
  }, {passive: true});
  addEventListener('kilit', basla); bak();
})();
