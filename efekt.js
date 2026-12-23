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
  // ---------- TÜRK teması: Harcama'da Boğaz ve çay, Birikim'de Anıtkabir ve bozkurt ----------
  const yol = (d, f, o = {}) => s('path', {d, fill: f, ...o}), cizgi = (d, r_, w = 1.2, o = {}) => s('path', {d, fill: 'none', stroke: r_, 'stroke-width': w, 'stroke-linecap': 'round', ...o});
  const yildiz5 = (x, y, r_, f) => { let q = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, b = i % 2 ? r_ * 0.382 : r_; q += `${i ? 'L' : 'M'}${(x + Math.cos(a) * b).toFixed(2)} ${(y + Math.sin(a) * b).toFixed(2)}`; } return yol(q + 'Z', f); };
  const hilal = (x, y, r_, f) => yol(`M${x + r_ * 0.62} ${y - r_ * 0.78}A${r_} ${r_} 0 1 0 ${x + r_ * 0.62} ${y + r_ * 0.78}A${r_ * 0.8} ${r_ * 0.8} 0 1 1 ${x + r_ * 0.62} ${y - r_ * 0.78}Z`, f);
  const CAY = () => s('g', {}, s('g', {class: 'bugu'}, cizgi('M15-4q-5-6 0-11t0-11M25-6q-5-6 0-11t0-11', '#fff', 2, {opacity: 0.75})), s('ellipse', {cx: 20, cy: 57, rx: 25, ry: 5.500, fill: '#fff'}), s('ellipse', {cx: 20, cy: 56, rx: 17, ry: 3.200, fill: '#e9d2b4'}), yol('M7 2H33Q33 14 28 24Q25 31 29 40Q32 49 27 54H13Q8 49 11 40Q15 31 12 24Q7 14 7 2Z', '#fff', {opacity: 0.45}), yol('M7.800 9H32.200Q31.500 16 27.500 24Q24.500 31 28.300 40Q31 48 26.500 52.500H13.500Q9 48 11.700 40Q15.500 31 12.500 24Q8.500 16 7.800 9Z', '#8e1b06'), yol('M7.800 9H32.200Q32 12 31.200 14.500H8.800Q8 12 7.800 9Z', '#d2481b'), cizgi('M7 2H33', '#f6c65b', 1.6), cizgi('M12 13Q13 21 16 25', '#fff', 1.8, {opacity: 0.7}), yol('M41 47l7-2 2 6-7 2z', '#fff'));
  function bogaz() {
    const KO = '#6d0710', KO2 = '#8d0b17', KR = '#fdeedb', g = s('svg', {class: 'mnz hrc', viewBox: '0 0 390 150', preserveAspectRatio: 'xMidYMax slice'});
    g.append(s('circle', {cx: 205, cy: 92, r: 34, fill: '#f6c65b', opacity: 0.95}), yol('M0 96Q40 78 88 88T170 90Q230 80 280 88T390 80V112H0Z', KO2));
    // Cami
    g.append(yol('M14 104V88H20V82H26Q28 66 46 62Q64 66 66 82H72V88H78V104Z', KO), s('rect', {x: 45.2, y: 55, width: 1.6, height: 8, fill: KO}), yol('M6 104V48L8 38L10 48V104ZM82 104V48L84 38L86 48V104Z', KO), s('rect', {x: 4.6, y: 60, width: 6.800, height: 2, fill: KO}), s('rect', {x: 80.600, y: 60, width: 6.800, height: 2, fill: KO}), yol('M22 82A8 6 0 0 1 30 76V82ZM70 82A8 6 0 0 0 62 76V82Z', KO));
    for (const x of [24, 33, 42, 51, 60]) g.append(yol(`M${x} 100V94A3 3.500 0 0 1 ${x + 6} 94V100Z`, '#f6c65b', {opacity: 0.75}));
    // Boğaz köprüsü
    let ask = ''; for (let x = 132; x < 290; x += 8) { const t = (x - 124) / 172, y = (1 - t) * (1 - t) * 34 + 2 * t * (1 - t) * 118 + t * t * 34; ask += `M${x} ${y.toFixed(1)}V80`; }
    for (let i = 1; i < 6; i++) { ask += `M${124 - i * 9} ${(34 + i * 7.6).toFixed(1)}V80M${296 + i * 9} ${(34 + i * 7.6).toFixed(1)}V80`; }
    g.append(s('g', {transform: 'translate(-16 0)'}, cizgi(ask, KR, 0.7, {opacity: 0.6}), cizgi('M64 80L124 34Q210 118 296 34L356 80', KR, 2), yol('M52 79H372V83.500H52Z', KR), yol('M121 30H127V108H121ZM293 30H299V108H293Z', KR), yol('M119 28H129V32H119ZM291 28H301V32H291Z', KR)));
    // Su, Kız Kulesi, vapur, martılar
    g.append(yol('M0 104H390V150H0Z', '#8a0a16'), cizgi('M8 114h26M60 120h40M130 113h22M176 124h36M250 116h28M300 126h34M20 132h34M110 134h30M232 136h34M340 114h20', KR, 1.3, {opacity: 0.38}));
    g.append(yol('M196 110Q214 102 232 110V113H196Z', KO), yol('M204 106V97H224V106Z', KR), yol('M209 97V80H219V97ZM207 80H221L218 76H210Z', KR), yol('M209.500 76Q210 70 214 68Q218 70 218.500 76Z', KO), cizgi('M214 68V60', KR, 1.2), yol('M212 92V88A2 2 0 0 1 216 88V92Z', KO));
    const v = s('g', {class: 'vapur'}, yol('M0 14H52L47 22H6Z', '#2a0609'), yol('M7 14V8H44V14ZM12 8V3H36V8Z', KR), yol('M21 3V-5H28V3Z', '#f6c65b'), yol('M21-5H28V-2.500H21Z', '#2a0609'), cizgi('M11 11h28M16 5.500h16', '#b3101d', 1.5, {'stroke-dasharray': '2.500 2.500'})); g.append(v);
    for (const [x, y, b] of [[150, 22, 1], [168, 34, 0.7], [240, 20, 0.85], [330, 30, 0.7], [64, 30, 0.75]]) g.append(s('g', {class: 'marti', transform: `translate(${x} ${y}) scale(${b})`}, cizgi('M-9-3Q-4-6 0 0Q4-6 9-3', '#fff', 1.8)));
    // Pencere önünde ince belli çay
    g.append(s('g', {transform: 'translate(334 74) scale(1.16)'}, CAY()));
    return g;
  }
  function anit() {
    const TAS = '#f8e8cf', TAS2 = '#dcc19b', KO = '#4d060d', g = s('svg', {class: 'mnz brk', viewBox: '0 0 390 150', preserveAspectRatio: 'xMidYMax slice'});
    g.append(hilal(112, 26, 15, '#fff'), yildiz5(129, 26, 6, '#fff'));
    for (const [x, y] of [[130, 16], [168, 30], [250, 14], [300, 26], [352, 12], [22, 20]]) g.append(s('circle', {class: 'yldz', cx: x, cy: y, r: 1.3, fill: '#fff', opacity: 0.8}));
    g.append(yol('M0 122Q60 96 130 112T270 110Q330 100 390 116V150H0Z', '#5f0812'));
    // Anıtkabir
    const an = s('g', {transform: 'translate(-20 0)'}); g.append(an); an.append(yol('M150 124H372V130H150ZM158 118H364V124H158ZM166 112H356V118H166Z', TAS2), yol('M174 52H348V112H174Z', '#a98a66'), yol('M170 44H352V56H170Z', TAS), yol('M178 38H344V44H178Z', TAS2), yol('M170 108H352V112H170Z', TAS));
    for (let i = 0; i < 9; i++) an.append(yol(`M${175 + i * 20.500} 56H${184 + i * 20.500}V108H${175 + i * 20.500}Z`, TAS), yol(`M${182 + i * 20.500} 56H${184 + i * 20.500}V108H${182 + i * 20.500}Z`, TAS2));
    an.append(yol('M238 130H284V150H238Z', TAS, {opacity: 0.9}), cizgi('M238 134h46M238 138.500h46M238 143h46M238 147.500h46', TAS2, 1.4));
    // Bayrak
    g.append(cizgi('M344 132V30', '#fff', 1.8), s('g', {class: 'byr'}, yol('M345 31Q355 27 365 31T385 31V55Q375 59 365 55T345 55Z', '#e30a17', {stroke: '#fff', 'stroke-width': 0.8}), hilal(359, 43, 6, '#fff'), yildiz5(367.500, 43, 2.900, '#fff')));
    // Bozkurt
    g.append(yol('M0 150V122Q34 108 74 114Q112 120 138 150Z', KO), s('g', {transform: 'translate(6 32) scale(1.02)'}, KURT()));
    return g;
  }
  const KURT = () => s('g', {}, yol('M83 4L75 14Q70 15 66 19L55 17L60 26Q50 33 44 43Q32 52 27 66Q22 78 22 88Q14 84 9 88Q3 93 1 100Q10 95 18 97L46 98Q51 97 48 92L43 90Q50 84 53 76L56 96L54 99H67Q68 95 63 93L64 72Q70 60 70 48L74 42L71 40L77 32L79 24L88 15L84 15L90 8Z', '#d5d3d6'), yol('M55 17L60 26L66 19Z', '#8d8683'), yol('M44 43Q32 52 27 66Q22 78 22 88L18 97L30 97Q28 78 36 64Q42 52 52 44Q50 38 53 32Q47 37 44 43Z', '#a39c99'), yol('M70 48L74 42L71 40L77 32L74 31Q66 42 64 52Q62 62 58 72L56 78L64 72Q70 60 70 48Z', '#fff'), yol('M72 19.500l3.600-1.400-2 2.600z', '#4d060d'), cizgi('M43 90Q38 82 42 74', '#8d8683', 1.4));

  // Baloncuklara tema dokunuşu: yılbaşında top süsü, yağmurda damla parlaklığı.
  window.Efekt = {susle(ic, yr) {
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
    sus.replaceChildren(...(tur === 'kar' ? [isikDizisi(), camlar()] : tur === 'turk' ? [bogaz(), anit(), s('svg', {class: 'mnk', viewBox: '-6 -20 60 84'}, CAY())] : []));
    const n = Math.min(60, Math.round(W * H / 5200)); p = tur === 'kar' ? Array.from({length: n}, () => kar(r(0, H))) : tur === 'yagmur' ? Array.from({length: n}, () => damla(r(0, H))) : []; cam = tur === 'yagmur' ? Array.from({length: 20}, camD) : [];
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
  let eski = ''; const bak = () => { const e_ = document.documentElement.dataset.efekt, w = hero.clientWidth, hh = hero.clientHeight, y = [e_, w, e_ === 'yok' ? 0 : w === kW ? Math.max(kH, hh) : hh].join(); if (y !== eski) { eski = y; kur(); } else basla(); };
  addEventListener('tema', bak); new ResizeObserver(bak).observe(hero);
  // Yağmur temasında dokunulan yerde su halkası
  document.addEventListener('pointerdown', (e) => {
    if (tur !== 'yagmur' || AZ.matches || document.documentElement.dataset.hareket === '0' || !e.target.closest('button, .b, .kl')) return;
    const x = document.createElement('i'); x.className = 'halk'; x.style.left = e.clientX + 'px'; x.style.top = e.clientY + 'px'; (document.querySelector('dialog[open]') || document.body).append(x); setTimeout(() => x.remove(), 700);
  }, {passive: true});
  addEventListener('kilit', basla); bak();
})();
