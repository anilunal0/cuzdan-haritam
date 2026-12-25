// Tuğla temasının çizimleri: üstten ve yandan görünen oyuncak tuğlalar, sayfa sonundaki mahalle. Bu uygulama için çizildi.
window.Tugla = (() => {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg';
  const s = (t, o, ...k) => { const e = document.createElementNS(NS, t); for (const [a, b] of Object.entries(o)) if (b != null) e.setAttribute(a, b); e.append(...k.filter(Boolean)); return e; };
  const acik = () => Tema.s.efekt === 'tugla'; let no = 0;
  // Üstten bakış: verilen dikdörtgeni eşit aralıklı tırnaklarla kaplar. Renksizdir, altındaki rengin üstüne ışık ve gölge koyar.
  function ust(x, y, w, b, adim = 24, guc = 1) {
    const n = Math.max(1, Math.round(w / adim)), m = Math.max(1, Math.round(b / adim)), pw = w / n, pb = b / m, r = Math.min(pw, pb) * 0.31, id = 'tg' + ++no, cx = pw / 2, cy = pb / 2;
    return s('g', {'pointer-events': 'none'}, s('pattern', {id, x, y, width: pw, height: pb, patternUnits: 'userSpaceOnUse'}, s('circle', {cx: cx + r * 0.16, cy: cy + r * 0.26, r: r * 1.04, fill: '#000', opacity: 0.17 * guc}), s('circle', {cx, cy, r, fill: '#fff', opacity: 0.17 * guc}), s('path', {d: `M${cx - r * 0.86} ${cy + r * 0.1}A${r * 0.87} ${r * 0.87} 0 0 1 ${cx + r * 0.3} ${cy - r * 0.82}`, fill: 'none', stroke: '#fff', 'stroke-width': r * 0.2, 'stroke-linecap': 'round', opacity: 0.42 * guc})), s('rect', {x, y, width: w, height: b, fill: `url(#${id})`}));
  }
  // Yandan bakış: gövde ve üstündeki tırnaklar. n: tırnak sayısı
  function yan(x, y, w, b, n, renk, o = {}) {
    const a = w / n, tw = a * 0.6, th = o.th || Math.min(9, a * 0.34); let t = '', i_ = '';
    for (let i = 0; i < n; i++) { const q = x + a * i + (a - tw) / 2; t += `M${q.toFixed(1)} ${y + 1}v${-(th - 1)}q0 -2 2 -2h${(tw - 4).toFixed(1)}q2 0 2 2v${th - 1}z`; i_ += `M${(q + tw * 0.68).toFixed(1)} ${y + 1}v${-th - 1}h${(tw * 0.32 - 2).toFixed(1)}q2 0 2 2v${th - 1}z`; }
    const k = Math.min(5, b * 0.16);
    return [s('path', {d: t, fill: renk}), s('path', {d: i_, fill: '#000', opacity: 0.14}), s('rect', {x, y, width: w, height: b, rx: o.rx ?? 2.5, fill: renk}), s('rect', {x, y: y + b - k, width: w, height: k, rx: 1.5, fill: '#000', opacity: 0.17}), s('rect', {x: x + 1, y: y + 0.5, width: w - 2, height: Math.min(2.4, b * 0.12), rx: 1, fill: '#fff', opacity: 0.38})];
  }
  // Baloncuk: üstten görünen yuvarlak parça, yazı ortadaki kabarık yüzeyde durur.
  function yuvarlak(ic, r) {
    const q = r * 0.8, g = s('g', {'pointer-events': 'none'}, s('path', {d: `M${-r} 0A${r} ${r} 0 0 0 ${r} 0A${r} ${r * 1.0} 0 0 1 ${-r} 0`, fill: 'none'}), s('circle', {r: r - 0.8, fill: 'none', stroke: '#000', 'stroke-opacity': 0.16, 'stroke-width': 1.6}), s('circle', {cx: q * 0.035, cy: q * 0.075, r: q, fill: '#000', opacity: 0.2}), s('circle', {r: q * 0.985, fill: ic.firstChild.getAttribute('fill')}), s('circle', {r: q * 0.985, fill: '#fff', opacity: 0.09}), s('path', {d: `M${-q * 0.93} ${q * 0.12}A${q * 0.935} ${q * 0.935} 0 0 1 ${q * 0.3} ${-q * 0.885}`, fill: 'none', stroke: '#fff', 'stroke-width': Math.max(1.4, r * 0.035), 'stroke-linecap': 'round', opacity: 0.5}));
    ic.insertBefore(g, ic.children[1] || null);
  }
  // Halkanın üstündeki tırnaklar; simgelerin durduğu yerler boş kalır.
  function halka(cx, cy, R, simgeler) {
    const n = Math.round(2 * Math.PI * R / 27), g = s('g', {'pointer-events': 'none'}), dolu = simgeler.map((i) => [+i.getAttribute('x') + 10, +i.getAttribute('y') + 10]);
    for (let i = 0; i < n; i++) { const a = i / n * 6.2832, x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * R; if (dolu.some(([p, q]) => Math.hypot(p - x, q - y) < 21)) continue; g.append(s('circle', {cx: x + 1.2, cy: y + 2, r: 8, fill: '#000', opacity: 0.16}), s('circle', {cx: x, cy: y, r: 7.6, fill: '#fff', opacity: 0.2})); }
    return g;
  }
  // ---------- Sayfa sonundaki mahalle ----------
  // Harf haritası: her harf bir tırnak genişliğinde, bir tuğla yüksekliğinde. Yan yana aynı harfler tek parça olur.
  const RENK = {k: '#c8443a', K: '#a5342d', s: '#f0c143', y: '#5aa457', Y: '#3f8648', b: '#f4f1e8', m: '#4d8fcb', g: '#8d979f', G: '#5f6a73', t: '#8a5a3a', c: '#bfe3f5', o: '#e58a3c', p: '#2c3a44', n: '#dfe5e8'};
  const U = 12, V = 13.6;
  function kur(harita, x0, y0) { // y0: en alt sıranın alt kenarı
    const g = s('g', {}), L = harita.length;
    for (let j = L - 1; j >= 0; j--) { const l = harita[j], y = y0 - (L - j) * V; for (let i = 0; i < l.length;) { const h = l[i]; let n = 1; while (l[i + n] === h && n < 6) n++; if (h !== ' ') g.append(...yan(x0 + i * U, y, n * U, V, n, RENK[h], {th: 4, rx: 1.2})); i += n; } }
    return g;
  }
  const EV = ['    g     ', '    KK    ', '   KKKK   ', '  KKKKKK  ', ' KKKKKKKK ', ' bbbbbbbb ', ' bccbbccb ', ' bccbbccb ', ' bbbttbbb ', ' bccttccb ', ' bbbttbbb '];
  const EV2 = [' ssssss ', ' oooooo ', ' ocooco ', ' ocooco ', ' oooooo ', ' ocooco ', ' oottoo ', ' oottoo '];
  const AGAC = ['  YY  ', ' yyyy ', 'YYYYYY', 'yyyyyy', ' YYYY ', '  tt  ', '  tt  '], CAM_ = ['  y  ', ' YYY ', ' yyy ', 'YYYYY', '  t  '];
  const BULUT = ['  bbb   ', ' bbbbbb ', 'bbbbbbbb'], GUNES = [' ss ', 'ssss', 'ssss', ' ss '];
  const LOKO = [' p   sss', ' p   scs', 'kkkkkscs', 'kkkkkkkk'], VAGON = ['y m o ', 'yymmoo', 'gggggg'], VAGON2 = [' bbbb ', 'mccccm', 'mmmmmm'];
  const teker = (x, y, r = 6.5) => s('g', {transform: `translate(${x} ${y})`}, s('circle', {r, fill: '#2c3a44'}), s('circle', {r: r * 0.45, fill: '#c9d1d6'}));
  function sahne() {
    const g = s('svg', {class: 'tgs', viewBox: '0 0 390 300', preserveAspectRatio: 'xMidYMax slice', 'aria-hidden': 'true'}), yer = 236;
    g.append(s('rect', {x: -400, y: 0, width: 1190, height: 300, class: 'tgg'}));
    g.append(s('g', {class: 'gns'}, kur(GUNES, 312, 78)), s('g', {class: 'blt'}, kur(BULUT, 30, 74)), s('g', {class: 'blt b2'}, kur(BULUT.slice(1), 190, 60)));
    for (const x of [-330, -190, -70, 330, 430, 560, 690]) g.append(kur(CAM_, x, yer)); for (const x of [-280, 470, 620]) g.append(kur(AGAC, x, yer));
    g.append(kur(EV, 36, yer), kur(AGAC, 156, yer), kur(EV2, 226, yer), kur(EV2, -160, yer), kur(EV, 740, yer));
    // Yer: çimen sırası, ray
    for (let x = -396, i = 0; x < 790; x += 72, i++) g.append(...yan(x, yer, 72, V, 6, i % 2 ? RENK.y : '#549b52', {th: 4, rx: 1.2}));
    g.append(s('rect', {x: -400, y: yer + V, width: 1190, height: 60, fill: '#4b5660'}), s('rect', {x: -400, y: yer + V + 34, width: 1190, height: 3, fill: '#aab4bb'})); for (let x = -398; x < 790; x += 18) g.append(s('rect', {x, y: yer + V + 37, width: 10, height: 4, rx: 1, fill: '#7b5236'}));
    const ry = yer + V + 28, t = s('g', {class: 'trn'}); [[VAGON, 0], [VAGON2, 82], [LOKO, 164]].forEach(([k, x]) => { t.append(kur(k, x, ry - 4)); const w = k[k.length - 1].length * U; t.append(teker(x + 14, ry - 0.5), teker(x + w - 14, ry - 0.5)); if (x) t.append(s('rect', {x: x - 11, y: ry - 11, width: 12, height: 3, fill: '#2c3a44'})); }); g.append(t);
    return g;
  }
  return {acik, ust, yan, yuvarlak, halka, sahne};
})();
