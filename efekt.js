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
  // Baloncuklara tema dokunuşu: yılbaşında top süsü, yağmurda damla parlaklığı.
  window.Efekt = {susle(ic, yr) {
    if (tur === 'yok' || yr < 16) return;
    const isilti = s('ellipse', {cx: -yr * 0.36, cy: -yr * 0.5, rx: yr * 0.26, ry: yr * 0.13, fill: '#fff', opacity: 0.62, transform: `rotate(-34 ${-yr * 0.36} ${-yr * 0.5})`});
    if (tur === 'kar') ic.prepend(s('circle', {cx: 0, cy: -yr - 5, r: 3.6, fill: 'none', stroke: '#e9c46a', 'stroke-width': 2}), s('rect', {x: -6, y: -yr - 2.5, width: 12, height: 6, rx: 1.5, fill: '#e9c46a'}));
    else ic.append(s('path', {d: `M${-yr * 0.74} ${yr * 0.42}A${yr * 0.86} ${yr * 0.86} 0 0 0 ${yr * 0.74} ${yr * 0.42}A${yr * 1.05} ${yr * 1.05} 0 0 1 ${-yr * 0.74} ${yr * 0.42}Z`, fill: '#fff', opacity: 0.3}));
    ic.append(isilti);
  }};

  // ---------- Tuval ----------
  const kar = (y) => { const b = Math.random(); return {x: r(0, W), y: y ?? r(-H, 0), b: 1 + b * 3.4, h: 14 + b * 34, f: r(0, 6.28), s: r(6, 22), a: 0.45 + b * 0.5, yld: b > 0.72, d: r(0, 6)}; };
  const damla = (y) => { const b = Math.random(); return {x: r(-30, W), y: y ?? r(-H, 0), l: 9 + b * 17, h: 420 + b * 380, a: 0.14 + b * 0.28}; };
  const camD = () => ({x: r(10, W - 10), y: r(20, H * 0.75), b: r(1.6, 4.6), bek: r(1, 14), h: 0, iz: []});
  function kur() {
    tur = document.documentElement.dataset.efekt; W = hero.clientWidth; H = Math.max(hero.clientHeight, W === kW ? kH : 0); kW = W; kH = H; const o = Math.min(1.5, devicePixelRatio || 1), var_ = tur !== 'yok';
    tuval.hidden = !var_; tuval.width = var_ ? W * o : 1; tuval.height = var_ ? H * o : 1; tuval.style.height = H + 'px'; c.setTransform(o, 0, 0, o, 0, 0); c.clearRect(0, 0, W, H);
    sus.replaceChildren(...(tur === 'kar' ? [isikDizisi(), camlar()] : []));
    const n = Math.min(60, Math.round(W * H / 5200)); p = tur === 'kar' ? Array.from({length: n}, () => kar(r(0, H))) : tur === 'yagmur' ? Array.from({length: n}, () => damla(r(0, H))) : []; cam = tur === 'yagmur' ? Array.from({length: 20}, camD) : [];
    if (tur !== 'yok') { ciz(0); basla(); }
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
  const olur = () => tur !== 'yok' && gor && !document.hidden && !AZ.matches && document.documentElement.dataset.hareket !== '0' && !document.documentElement.classList.contains('kilit');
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
