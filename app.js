'use strict';
{
// ---------- Kategoriler ve simgeler ----------
const KAT = {
  yeme: ['Yeme içme', '#ff8552', 'M7 3v7a2.5 2.5 0 0 0 5 0V3M9.5 12.5V21M17 3c-2 1.5-2.5 4-2.5 7H17m0-7v18'],
  alisveris: ['Alışveriş ve giyim', '#ff7aa8', 'M5 8h14l1 12H4L5 8zM9 8a3 3 0 0 1 6 0'],
  yakit: ['Akaryakıt', '#ffc93c', 'M5 21V5a2 2 0 0 1 2-2h5a2 2 0 0 1 2 2v16M3 21h13M5 11h9M14 13h2a1.5 1.5 0 0 1 1.5 1.5V17a1.5 1.5 0 0 0 3 0V9l-3-3'],
  kuyum: ['Kuyumcu', '#a98bff', 'M6 4h12l3 5-9 11L3 9l3-5zM3 9h18M9 9l3 11 3-11'],
  market: ['Market', '#3ccab8', 'M3 4h2l2.4 11h10L20 7H6M9 20h.01M16 20h.01'],
  fatura: ['Fatura, abonelik, banka', '#5c9dff', 'M6 3h12v18l-3-2-3 2-3-2-3 2V3zM9 8h6M9 12h6'],
  ev: ['Ev, hobi, hediye', '#8fd14f', 'M3 11l9-8 9 8M6 9v11h12V9M10 20v-6h4v6'],
  ulasim: ['Ulaşım ve belediye', '#56cff2', 'M5 17V6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v11H5zM5 11h14M7 17v3M17 17v3M8.5 14h.01M15.5 14h.01'],
  saglik: ['Sağlık', '#ff6b6b', 'M9 3h6v6h6v6h-6v6H9v-6H3V9h6V3z'],
  eglence: ['Eğlence', '#e98bff', 'M3 7h18v3.5a1.5 1.5 0 0 0 0 3V17H3v-3.500a1.500 1.500 0 0 0 0-3V7zM14 7v2M14 11v2M14 15v2'],
  egitim: ['Eğitim', '#d9b86c', 'M2 9l10-5 10 5-10 5L2 9zM6 11v5c3 3 9 3 12 0v-5'],
  diger: ['Diğer', '#c9ad92', 'M5 12h.01M12 12h.01M19 12h.01'],
  belirsiz: ['Belirsiz', '#aab3cf', 'M8.500 9a3.500 3.500 0 1 1 5 3.200c-1 .6-1.500 1.200-1.500 2.300M12 18h.01'],
};
const IK = {sol: 'M15 5l-7 7 7 7', sag: 'M9 5l7 7-7 7', ayar: 'M4 7h10M18 7h2M4 17h2M10 17h10M14 7a2 2 0 1 0 4 0 2 2 0 0 0-4 0zM6 17a2 2 0 1 0 4 0 2 2 0 0 0-4 0z', kapa: 'M6 6l12 12M18 6L6 18', arti: 'M12 5v14M5 12h14',
  ozet: 'M9 13a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM17 21a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM7 20h.01', gun: 'M4 6h16v14H4V6zM4 11h16M8 3v4M16 3v4', firma: 'M4 10v10h16V10M3 10l2-6h14l2 6H3zM10 20v-5h4v5', aylar: 'M5 20V11M12 20V4M19 20v-6',
  halka: 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z', yukle: 'M12 16V4M7 9l5-5 5 5M4 17v3h16v-3', kalem: 'M4 20l1-5L16 4l4 4L9 19l-5 1z', tamam: 'M5 13l5 5L19 7', kilit: 'M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3M12 15v2'};
const AYLAR = 'Ocak Şubat Mart Nisan Mayıs Haziran Temmuz Ağustos Eylül Ekim Kasım Aralık'.split(' ');
const GUNLER = 'Pazar Pazartesi Salı Çarşamba Perşembe Cuma Cumartesi'.split(' ');

// ---------- Yardımcılar ----------
const $ = (s) => document.querySelector(s);
const NS = 'http://www.w3.org/2000/svg';
const koy = (e, o, c) => {
  for (const [k, v] of Object.entries(o || {})) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (k === 'st') for (const [a, b] of Object.entries(v)) e.style.setProperty(a, b);
    else e.setAttribute(k, v === true ? '' : v);
  }
  e.append(...c.flat(3).filter((x) => x != null && x !== false));
  return e;
};
const h = (t, o, ...c) => koy(document.createElement(t), o, c);
const s = (t, o, ...c) => koy(document.createElementNS(NS, t), o, c);
const ik = (d) => s('svg', {class: 'ik', viewBox: '0 0 24 24', 'aria-hidden': 'true'}, s('path', {d}));
const ad = (k) => (KAT[k] || KAT.diger)[0], renk = (k) => (KAT[k] || KAT.diger)[1], sim = (k) => ik((KAT[k] || KAT.diger)[2]);
const fis = (k) => h('span', {class: 'fis', st: {'--k': renk(k)}}, sim(k));
const tl = (n, b = 0) => n.toLocaleString('tr-TR', {minimumFractionDigits: b, maximumFractionDigits: b});
const kisa = (n) => n >= 10000 ? tl(n / 1000) + ' bin' : tl(n);
const yuz = (o) => '%' + (o > 0 && o < 0.0095 ? tl(o * 100, 1) : tl(o * 100));
const KISA = {alisveris: 'Alışveriş', fatura: 'Fatura', ev: 'Ev, hobi', ulasim: 'Ulaşım'};
const gunK = (i) => +i.slice(8) + ' ' + AYLAR[+i.slice(5, 7) - 1].slice(0, 3);
const top_ = (r) => Math.round(r.reduce((a, x) => a + x.tutar, 0) * 100) / 100;
const kez = (r) => r.filter((x) => x.tur === 'alis').length;
const gT = (i) => new Date(i + 'T00:00:00Z');
const gunAd = (i) => +i.slice(8) + ' ' + AYLAR[+i.slice(5, 7) - 1];
const ayAd = (d) => AYLAR[+d.slice(5) - 1] + ' ' + d.slice(0, 4);
const ekleGun = (i, n) => { const d = gT(i); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const ekleAy = (d, n) => { const t = gT(d + '-01'); t.setUTCMonth(t.getUTCMonth() + n); return t.toISOString().slice(0, 7); };
const bugun = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const AZ = matchMedia('(prefers-reduced-motion: reduce)').matches;
const yerel = {al(k) { try { return localStorage.getItem(k); } catch { return null; } }, yaz(k, v) { try { localStorage.setItem(k, v); } catch { /* kayıt yoksa sorun değil */ } }};

// ---------- Durum ve kayıt ----------
const D = {hazir: false, belgeler: new Map(), kol: null, hata: ''};
const G = {ay: null, sekme: 'ozet', kat: null, gun: null, sira: 'tutar', ara: '', gor: yerel.al('gor') || 'balon'};
const ayarlar = () => D.belgeler.get('ayarlar') || {};
const kural = () => new Map((ayarlar().kurallar || []).map((k) => [k.firma, k.kat]));
const kesimGunu = () => { const e = ekstreler(); return e.length ? +e[e.length - 1].bitis.slice(8) : 31; };
const ekstreler = () => [...D.belgeler.values()].filter((b) => b.tip === 'ekstre').sort((a, b) => a.donem < b.donem ? -1 : 1);
const eller = () => [...D.belgeler].filter(([, b]) => b.tip === 'el').map(([id, b]) => ({...b, belge: id}));
const donemOf = (t) => {
  const e = ekstreler().find((x) => t >= x.baslangic && t <= x.bitis);
  return e ? e.donem : +t.slice(8) > kesimGunu() ? ekleAy(t.slice(0, 7), 1) : t.slice(0, 7);
};
const donemler = () => [...new Set([...ekstreler().map((e) => e.donem), ...eller().map((e) => donemOf(e.tarih))])].sort();
function ayVeri(d) {
  const e = D.belgeler.get('ay-' + d), k = kural(), kg = kesimGunu();
  const son = new Date(Date.UTC(+d.slice(0, 4), +d.slice(5), 0)).getUTCDate();
  const bitis = e ? e.bitis : d + '-' + String(Math.min(kg, son)).padStart(2, '0');
  const bas = e ? e.baslangic : kg >= 28 ? d + '-01' : ekleGun(ekleAy(d, -1) + '-' + String(kg).padStart(2, '0'), 1);
  const r = [...(e ? e.islemler : []), ...eller().filter((x) => donemOf(x.tarih) === d).map((x) => ({...x, id: x.belge, tur: 'alis', el: true}))]
    .map((x) => ({...x, kat: k.get(x.firma) || x.kat}));
  return {donem: d, bas, bitis, e, r, toplam: top_(r), maas: (e && e.maas) || ayarlar().maas || 0};
}
const grupla = (r, al) => {
  const m = new Map();
  r.forEach((x) => { const a = al(x); if (!m.has(a)) m.set(a, []); m.get(a).push(x); });
  return [...m].map(([ad_, l]) => ({ad: ad_, r: l, t: top_(l), k: kez(l), kat: l[0].kat})).sort((a, b) => b.t - a.t);
};
let sirada = Promise.resolve();
// Yazmalar sırayla gider; ekran hemen güncellenir, kayıt olmazsa geri alınır.
function kaydet(id, veri) {
  const eski = D.belgeler.get(id);
  if (veri) D.belgeler.set(id, veri); else D.belgeler.delete(id);
  ciz();
  if (!D.kol) { tost('Bu görünümde kalıcı kayıt yapılamıyor, sayfa kapanınca silinir'); return Promise.resolve(false); }
  const is = sirada.then(() => veri ? D.kol.doc(id).set(veri) : D.kol.doc(id).delete()).then(() => true, () => {
    if (eski) D.belgeler.set(id, eski); else D.belgeler.delete(id);
    ciz(); tost('Kaydedilemedi, tarayıcı depolaması dolu ya da kapalı olabilir'); return false;
  });
  sirada = is; return is;
}
const kategoriYaz = (firma, kat) => kaydet('ayarlar', {...ayarlar(), kurallar: [...(ayarlar().kurallar || []).filter((k) => k.firma !== firma), {firma, kat}]});
async function baglan() {
  const sure = setTimeout(() => { if (!D.hazir) { D.hata = 'Kayıtlarına şu an ulaşılamıyor, bağlantı bekleniyor.'; ciz(); } }, 10000);
  const kes = (m) => { clearTimeout(sure); D.hazir = true; D.hata = m; ciz(); };
  try {
    const [db, user] = window.claude ? await Promise.all([claude.use('db'), claude.use('user')]) : [null, null];
    const id = user && await user.id();
    if (!db || !id) { kes('Kayıtlara ulaşılamadı.'); return; }
    const kol = db.collection('data/users/' + id);
    kol.onSnapshot((snap) => {
      if (snap.metadata.fromCache && snap.empty && !D.hazir) return;
      D.belgeler = new Map(snap.docs.map((d) => [d.id, d.data()]));
      if (!snap.metadata.fromCache) { clearTimeout(sure); D.kol = kol; D.hata = ''; }
      D.hazir = true; ciz();
    }, () => kes('Kayıtlara ulaşılamadı. Sayfayı kapatıp yeniden aç.'));
  } catch { kes('Kayıtlara ulaşılamadı. Sayfayı kapatıp yeniden aç.'); }
}

// ---------- Baloncuk fiziği ----------
let anim = 0, dugum = [], sahneAnahtar = '';
function balonlar(ogeler, tikla, koyuZemin) {
  cancelAnimationFrame(anim);
  const kap = $('#sahne'), W = kap.clientWidth, H = kap.clientHeight;
  const og = ogeler.filter((o) => o.t > 0), T = og.reduce((a, o) => a + o.t, 0) || 1;
  const taban = 15, k = Math.sqrt(0.56 * W * H / Math.PI / T);
  const enb = Math.min(H, W) / 2.7;
  const olc = Math.min(1, enb / (k * Math.sqrt(og[0] ? og[0].t : 1)));
  const svg = s('svg', {class: 'sv', role: 'group', 'aria-label': 'Harcama baloncukları'});
  dugum = og.map((o, i) => {
    const r = Math.max(taban, k * olc * Math.sqrt(o.t)), a = i * 2.4;
    const g = s('g', {class: 'b', tabindex: 0, role: 'button', 'aria-label': `${o.ad}, ${tl(o.t)} TL`});
    const ic = s('g', {class: 'ic'}, s('circle', {r, fill: o.renk}));
    const kel = o.ad.split(/[ ,]+/).filter((w) => !['ve'].includes(w)), yazi = koyuZemin ? '#fff' : '#141b45';
    if (r > 30) {
      const b = Math.min(17, Math.max(13, r / 3.6)), sig = Math.floor(r * 1.72 / (b * 0.58));
      let l1 = o.kisa || kel[0]; if (!o.kisa && kel[1] && (l1 + ' ' + kel[1]).length <= sig) l1 += ' ' + kel[1];
      if (l1.length > sig) l1 = l1.slice(0, Math.max(2, sig - 1)) + '…';
      if (o.simge && r > 46) { const ii = sim(o.kat); koy(ii, {x: -11, y: -r * 0.62, width: 22, height: 22, st: {color: yazi, width: '22px', height: '22px'}}, []); ic.append(ii); }
      ic.append(s('text', {y: r > 46 ? 2 : -1, fill: yazi, 'font-size': b}, l1), s('text', {y: (r > 46 ? 2 : -1) + b * 1.25, fill: yazi, 'font-size': b + 1}, r > 40 ? tl(o.t) : kisa(o.t)));
    } else if (o.simge) { const ii = sim(o.kat), b = Math.min(22, r * 1.15); koy(ii, {x: -b / 2, y: -b / 2, st: {color: yazi, width: b + 'px', height: b + 'px'}}, []); ii.setAttribute('width', b); ii.setAttribute('height', b); ic.append(ii); }
    else if (r > 17) ic.append(s('text', {y: 4.5, fill: yazi, 'font-size': 13}, kisa(o.t)));
    g.append(ic); svg.append(g);
    if (!AZ) { ic.style.transform = 'scale(0)'; setTimeout(() => { ic.style.transform = ''; }, 30 + i * 35); }
    const n = {o, g, r, x: W / 2 + Math.cos(a) * (40 + i * 9), y: H / 2 + Math.sin(a) * (30 + i * 7), vx: 0, vy: 0, tut: false};
    let bas = null;
    g.addEventListener('pointerdown', (e) => { bas = [e.clientX, e.clientY, n.x, n.y, false]; g.setPointerCapture(e.pointerId); });
    g.addEventListener('pointermove', (e) => {
      if (!bas) return;
      const dx = e.clientX - bas[0], dy = e.clientY - bas[1];
      if (Math.hypot(dx, dy) > 7) bas[4] = true;
      if (bas[4]) { n.tut = true; n.x = bas[2] + dx; n.y = bas[3] + dy; uyan(); }
    });
    const birak = (e) => { if (bas && !bas[4] && e.type === 'pointerup') tikla(o, n); bas = null; n.tut = false; uyan(); };
    g.addEventListener('pointerup', birak); g.addEventListener('pointercancel', birak);
    g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tikla(o, n); } });
    return n;
  });
  dugum.push({engel: true, tut: true, r: 50, x: W - 50, y: H - 14, g: null});
  let durgun = 0;
  const adim = () => {
    let hiz = 0;
    for (const n of dugum) {
      if (n.tut) { n.vx = n.vy = 0; continue; }
      n.vx = (n.vx + (W / 2 - n.x) * 0.0045) * 0.86; n.vy = (n.vy + (H / 2 - n.y) * 0.0075) * 0.86;
      n.x += n.vx; n.y += n.vy;
    }
    for (let t = 0; t < 5; t++) {
      for (let i = 0; i < dugum.length; i++) for (let j = i + 1; j < dugum.length; j++) {
        const a = dugum[i], b = dugum[j]; let dx = b.x - a.x, dy = b.y - a.y; const d = Math.hypot(dx, dy) || 0.01, f = a.r + b.r + 3 - d;
        if (f > 0) { dx /= d; dy /= d; const pa = a.engel ? 0 : b.engel ? 1 : a.tut ? 0 : b.tut ? 1 : b.r / (a.r + b.r), pb = 1 - pa; a.x -= dx * f * pa; a.y -= dy * f * pa; b.x += dx * f * pb; b.y += dy * f * pb; }
      }
      for (const n of dugum) { if (n.engel) continue; n.x = Math.max(n.r + 2, Math.min(W - n.r - 2, n.x)); n.y = Math.max(n.r + 2, Math.min(H - n.r - 2, n.y)); }
    }
    for (const n of dugum) { hiz = Math.max(hiz, Math.hypot(n.x - (n.ex || 0), n.y - (n.ey || 0))); n.ex = n.x; n.ey = n.y; }
    return hiz;
  };
  const yerles = () => dugum.forEach((n) => n.g && n.g.setAttribute('transform', `translate(${n.x.toFixed(1)} ${n.y.toFixed(1)})`));
  const dongu = () => { durgun = adim() < 0.06 ? durgun + 1 : 0; yerles(); anim = durgun < 25 ? requestAnimationFrame(dongu) : 0; };
  const uyan = () => { durgun = 0; if (!anim) anim = requestAnimationFrame(dongu); };
  for (let i = 0; i < (AZ ? 400 : 60); i++) adim();
  yerles(); anim = 0; if (!AZ) uyan();
  return svg;
}
function halka(ogeler, tikla, merkez, koyuZemin) {
  const W = $('#sahne').clientWidth, H = $('#sahne').clientHeight, R = Math.min(W, H) / 2 - 26, C = 2 * Math.PI * R;
  const og = ogeler.filter((o) => o.t > 0), T = og.reduce((a, o) => a + o.t, 0) || 1;
  const svg = s('svg', {class: 'sv', role: 'group', 'aria-label': 'Harcama dağılımı'});
  const yazi = koyuZemin ? '#141b45' : '#fff'; let o0 = 0;
  const y1 = s('text', {x: W / 2, y: H / 2 - 4, fill: yazi, 'text-anchor': 'middle', 'font-size': 16, 'font-weight': 700}, merkez[0]);
  const y2 = s('text', {x: W / 2, y: H / 2 + 26, fill: yazi, 'text-anchor': 'middle', 'font-size': 28, 'font-weight': 800}, merkez[1]);
  let secili = null;
  const segler = og.map((o, i) => {
    const L = o.t / T * C, bas = o0; o0 += L;
    const c = s('circle', {class: 'seg', cx: W / 2, cy: H / 2, r: R, stroke: o.renk, 'stroke-width': 38, transform: `rotate(-90 ${W / 2} ${H / 2})`, tabindex: 0, role: 'button', 'aria-label': `${o.ad}, ${tl(o.t)} TL`, 'stroke-dasharray': `0 ${C}`, 'stroke-dashoffset': 0});
    if (koyuZemin) c.style.opacity = 1 - (i % 2) * 0.32;
    setTimeout(() => { c.setAttribute('stroke-dasharray', `${Math.max(1, L - 2.5)} ${C}`); c.setAttribute('stroke-dashoffset', -bas); }, AZ ? 0 : 40);
    const sec = () => {
      if (secili === o) { tikla(o, {x: W / 2, y: H / 2}); return; }
      secili = o; segler.forEach((x) => x.setAttribute('stroke-width', 38)); c.setAttribute('stroke-width', 50);
      y1.textContent = o.ad.length > 20 ? o.ad.slice(0, 19) + '…' : o.ad; y2.textContent = tl(o.t);
      y3.textContent = 'Açmak için yeniden dokun';
    };
    c.addEventListener('click', sec); c.addEventListener('keydown', (e) => { if (e.key === 'Enter') sec(); });
    return c;
  });
  const y3 = s('text', {x: W / 2, y: H / 2 + 50, fill: yazi, 'text-anchor': 'middle', 'font-size': 13}, 'Bir dilime dokun');
  svg.append(...segler, y1, y2, y3); return svg;
}

// ---------- Üst alan ----------
let sonTutar = 0;
function sayac(hedef) {
  const e = $('#tut'), bas = sonTutar, t0 = performance.now(); sonTutar = hedef;
  const yaz = (v) => e.replaceChildren(tl(v), h('small', {}, ' TL'));
  if (AZ || bas === hedef) { yaz(hedef); return; }
  const f = (t) => { const p = Math.max(0, Math.min(1, (t - t0) / 700)), y = 1 - (1 - p) ** 3; if (sonTutar !== hedef) return; yaz(bas + (hedef - bas) * y); if (p < 1) requestAnimationFrame(f); };
  requestAnimationFrame(f); setTimeout(() => { if (sonTutar === hedef) yaz(hedef); }, 900);
}
function ustCiz(v) {
  const dl = donemler(), i = dl.indexOf(G.ay), H = $('#hero');
  $('#geri').disabled = !G.kat && i <= 0; $('#ileri').disabled = i < 0 || i >= dl.length - 1; $('#ileri').style.visibility = G.kat ? 'hidden' : '';
  $('#geri').setAttribute('aria-label', G.kat ? 'Tüm harcamalara dön' : 'Önceki ay');
  H.classList.toggle('kat', !!G.kat); $('#sel').classList.toggle('ac', !!G.kat);
  if (!v) { $('#ayad').textContent = D.hazir ? 'Cüzdan Haritam' : 'Yükleniyor'; $('#mb').hidden = true; if (D.hazir) { sayac(0); $('#om').textContent = 'Henüz harcama yok'; } return; }
  const r = G.kat ? v.r.filter((x) => x.kat === G.kat) : v.r, t = G.kat ? top_(r) : v.toplam;
  $('#ayad').replaceChildren(h('span', {}, G.kat ? ad(G.kat) : ayAd(G.ay)), h('small', {class: 'om'}, `${gunK(v.bas)} – ${gunK(v.bitis)}`));
  sayac(t);
  $('#mb').hidden = !!G.kat || !v.maas;
  $('#mb i').style.width = Math.min(100, v.maas ? t / v.maas * 100 : 0) + '%';
  const kalan = v.maas - t;
  $('#om').textContent = G.kat ? `${kez(r)} kez, ${ayAd(G.ay)} harcamanın ${yuz(t / (v.toplam || 1))} kadarı`
    : v.maas ? `Gelirinin ${yuz(t / v.maas)} kadarı, ${kalan >= 0 ? tl(kalan) + ' TL kalıyor' : tl(-kalan) + ' TL fazla'}` : `${kez(v.r)} alışveriş. Gelirini ayarlardan yazabilirsin.`;
  const an = [G.ay, G.kat, G.gor, $('#sahne').clientWidth, $('#sahne').clientHeight, v.r.map((x) => x.kat + x.tutar).join()].join('|');
  if (an === sahneAnahtar) return; sahneAnahtar = an;
  const ogeler = G.kat ? grupla(r, (x) => x.firma).map((g) => ({...g, renk: '#141b45'})) : grupla(v.r, (x) => x.kat).map((g) => ({...g, kat: g.ad, ad: ad(g.ad), kisa: KISA[g.ad], renk: renk(g.ad), simge: true}));
  const tikla = (o, n) => { if (G.kat) firmaAc(o.ad); else katAc(o.kat, n); };
  const gor = h('div', {class: 'gor'}, [['balon', 'ozet', 'Baloncuk'], ['halka', 'halka', 'Halka']].map(([g, i2, a]) => h('button', {'aria-label': a + ' görünümü', 'aria-pressed': String(G.gor === g), onclick: () => { G.gor = g; yerel.yaz('gor', g); ciz(); }}, ik(IK[i2]))));
  $('#sahne').replaceChildren(G.gor === 'balon' ? balonlar(ogeler, tikla, !!G.kat) : halka(ogeler, tikla, [G.kat ? 'Toplam' : 'Harcanan', tl(t)], !!G.kat), gor);
}
function katAc(k, n) {
  const sel = $('#sel'), hr = $('#hero').getBoundingClientRect(), sr = $('#sahne').getBoundingClientRect();
  if (k) { sel.style.background = renk(k); sel.style.left = (n ? sr.left - hr.left + n.x : hr.width / 2) + 'px'; sel.style.top = (n ? sr.top - hr.top + n.y : hr.height / 2) + 'px'; void sel.offsetWidth; }
  G.kat = k; if (k) G.sekme = 'ozet'; ciz(true);
  if (k) scrollTo({top: 0, behavior: AZ ? 'auto' : 'smooth'});
}

// ---------- Ortak parçalar ----------
const satir = (o) => h('button', {class: 'sat', onclick: o.git}, fis(o.kat), h('span', {}, h('b', {}, o.ad), h('span', {class: 'mut kk'}, o.alt), o.oran != null && h('span', {class: 'cu', st: {'--k': renk(o.kat), '--w': Math.max(1, Math.min(100, o.oran * 100)) + '%'}}, h('i'))), h('span', {class: 'sag'}, h('b', {}, tl(o.t)), h('span', {class: 'mut kk'}, o.yan)));
const turAd = (x) => [x.tur === 'iade' ? 'iade' : x.tur === 'eski' ? 'önceki aydan taksit' : x.tur === 'ucret' ? 'banka ücreti' : x.el ? 'elle eklendi' : '', x.say ? `${x.no}/${x.say} taksit` : ''].filter(Boolean).join(', ');
const yukleDug = (yazi) => h('button', {class: 'dug', onclick: () => ekleAc('ekstre')}, ik(IK.yukle), yazi);

// ---------- Özet ----------
function ozet(v) {
  if (G.kat) return katPanel(v);
  const gr = grupla(v.r, (x) => x.kat), lim = new Map((ayarlar().limitler || []).map((l) => [l.kat, l.tutar]));
  const bel = grupla(v.r.filter((x) => x.kat === 'belirsiz'), (x) => x.firma), enb = Math.max(1, ...gr.map((g) => g.t));
  return [
    bel.length && h('button', {class: 'ban', onclick: () => tanit(bel)}, h('span', {class: 'sor'}, '?'), h('span', {}, h('b', {}, `${bel.length} yeri tanıyamadım`), `${tl(top_(bel.flatMap((b) => b.r)))} TL. Birlikte ayıralım.`), ik(IK.sag)),
    h('section', {class: 'bol'}, h('h2', {}, 'Param nereye gitti?'), h('div', {}, gr.map((g) => {
      const l = lim.get(g.ad), firma = new Set(g.r.map((x) => x.firma)).size;
      return satir({kat: g.ad, ad: ad(g.ad), alt: l ? (g.t > l ? `Limiti ${tl(g.t - l)} TL aştın` : `Limite ${tl(l - g.t)} TL var`) : `${firma} yer${g.k ? `, ${g.k} kez` : ''}`, t: g.t, yan: yuz(g.t / (v.toplam || 1)), oran: l ? g.t / l : g.t / enb, git: () => katAc(g.ad)});
    }))),
    h('section', {class: 'bol'}, h('h2', {}, 'Gözüme çarpanlar'), h('div', {class: 'kar'}, bulgular(v))),
    taksitler(v),
  ];
}
function bulgular(v) {
  const al = v.r.filter((x) => x.tur === 'alis'); if (!al.length) return [h('p', {class: 'mut'}, 'Bu ay için henüz yeterli veri yok.')];
  const gun = grupla(v.r, (x) => x.tarih).filter((g) => g.k)[0], sik = [...grupla(al, (x) => x.firma)].sort((a, b) => b.k - a.k || b.t - a.t)[0];
  const tek = [...al].sort((a, b) => b.tutar - a.tutar)[0], kucuk = al.filter((x) => x.tutar <= 250), hs = al.filter((x) => [0, 6].includes(gT(x.tarih).getUTCDay()));
  const n = Math.round((gT(v.bitis) - gT(v.bas)) / 864e5) + 1, ye = top_(v.r.filter((x) => x.kat === 'yeme'));
  const k = (bas, buyuk, alt, kat, sek, git) => h('button', {class: 'kart ' + sek, st: {'--k': renk(kat)}, onclick: git}, h('span', {}, bas), h('div', {}, h('strong', {}, buyuk), h('em', {}, alt)));
  return [
    k('En pahalı günün', gunAd(gun.ad), `${tl(gun.t)} TL, ${gun.k} alışveriş`, 'yeme', '', () => { G.gun = gun.ad; sekme('gun'); }),
    k('En sık uğradığın yer', sik.ad, `${sik.k} kez, ${tl(sik.t)} TL`, 'market', 'kare', () => firmaAc(sik.ad)),
    ye > 0 && k('Yeme içmeye günde', tl(ye / n) + ' TL', `${n} günün ortalaması`, 'alisveris', 'hal', () => katAc('yeme')),
    kucuk.length > 2 && k('Küçük küçük giden', tl(top_(kucuk)) + ' TL', `250 TL ve altı ${kucuk.length} ödeme`, 'yakit', 'kare', () => listeAc('250 TL ve altı ödemeler', kucuk)),
    k('En büyük tek ödeme', tl(tek.tutar) + ' TL', tek.firma, 'kuyum', '', () => firmaAc(tek.firma)),
    hs.length > 0 && k('Hafta sonu payı', yuz(top_(hs) / top_(al)), `${hs.length} alışveriş, ${tl(top_(hs))} TL`, 'ulasim', 'hal', () => listeAc('Hafta sonu harcamaların', hs)),
  ].filter(Boolean);
}
function taksitler(v) {
  const su = v.r.filter((x) => x.say && x.no < x.say && x.tutar > 0); if (!su.length) return null;
  const n = Math.max(...su.map((x) => x.say - x.no)), l = Array.from({length: Math.min(n, 6)}, (_, i) => ({d: ekleAy(G.ay, i + 1), t: top_(su.filter((x) => x.say - x.no > i))})), e = Math.max(...l.map((x) => x.t));
  return h('section', {class: 'bol'}, h('h2', {}, 'Gelecek aylara yazılı taksitler'), h('p', {class: 'mut'}, `Bugün hiç alışveriş yapmasan bile ${AYLAR[+l[0].d.slice(5) - 1]} ekstrene ${tl(l[0].t)} TL gelecek.`),
    h('button', {class: 'kutu', onclick: () => listeAc('Süren taksitler', su, (x) => `${x.say} taksitin ${x.no}. ödemesi, ${tl(x.tutar * (x.say - x.no))} TL kaldı`)}, h('div', {class: 'tak', st: {width: '100%'}}, l.map((x) => h('div', {}, h('b', {}, tl(x.t)), h('i', {st: {'--h': x.t / e * 90 + 'px'}}), AYLAR[+x.d.slice(5) - 1])))));
}
function katPanel(v) {
  const r = v.r.filter((x) => x.kat === G.kat), gr = grupla(r, (x) => x.firma), t = top_(r), enb = Math.max(1, ...gr.map((g) => g.t));
  const dl = donemler(), on = dl[dl.indexOf(G.ay) - 1], lim = (ayarlar().limitler || []).find((l) => l.kat === G.kat);
  const ot = on && top_(ayVeri(on).r.filter((x) => x.kat === G.kat)), fark = on ? t - ot : 0;
  const alan = h('input', {inputmode: 'numeric', value: lim ? tl(lim.tutar) : '', placeholder: 'Örnek 10.000', 'aria-label': 'Aylık limit, TL'});
  return [
    on && v.e && ayVeri(on).e && h('p', {}, h('b', {}, Math.abs(fark) < 1 ? 'Geçen ayla aynı.' : fark > 0 ? `Geçen aydan ${tl(fark)} TL fazla.` : `Geçen aydan ${tl(-fark)} TL az.`), ` ${ayAd(on)} toplamı ${tl(ot)} TL idi.`),
    h('section', {class: 'bol'}, h('h2', {}, 'Kime ödedim?'), h('div', {}, gr.map((g) => satir({kat: G.kat, ad: g.ad, alt: g.k ? `${g.k} kez` : turAd(g.r[0]), t: g.t, yan: yuz(g.t / (t || 1)), oran: g.t / enb, git: () => firmaAc(g.ad)})))),
    G.kat === 'belirsiz' ? h('button', {class: 'dug', onclick: () => tanit(gr)}, 'Bunları ayıralım')
      : h('form', {class: 'kutu', onsubmit: (e) => { e.preventDefault(); const n = para(alan.value) || 0; kaydet('ayarlar', {...ayarlar(), limitler: [...(ayarlar().limitler || []).filter((l) => l.kat !== G.kat), ...(n ? [{kat: G.kat, tutar: n}] : [])]}); tost(n ? 'Limit kaydedildi' : 'Limit kaldırıldı'); }},
        h('b', {}, 'Bu türe aylık limit koy'), lim && h('span', {class: 'mut kk'}, t > lim.tutar ? `Limiti ${tl(t - lim.tutar)} TL aştın.` : `Limitin ${yuz(t / lim.tutar)} kadarını kullandın.`), h('div', {class: 'al'}, alan), h('button', {class: 'dug'}, 'Kaydet')),
  ];
}

// ---------- Günler ----------
function gunler(v) {
  const g = new Map(grupla(v.r, (x) => x.tarih).map((x) => [x.ad, x])), gl = []; for (let t = v.bas; t <= v.bitis; t = ekleGun(t, 1)) gl.push(t);
  const enb = Math.max(1, ...[...g.values()].map((x) => x.t));
  if (!G.gun || !gl.includes(G.gun)) G.gun = [...g.values()].sort((a, b) => b.t - a.t)[0]?.ad || gl[0];
  const bos = (gT(v.bas).getUTCDay() + 6) % 7, sec = g.get(G.gun), taban = v.r.filter((x) => x.tarih < v.bas || x.tarih > v.bitis);
  return [
    h('section', {class: 'bol'}, h('h2', {}, 'Hangi gün ne kadar?'), h('p', {class: 'mut kk'}, 'Koyulaştıkça harcama artıyor. Bir güne dokun.'),
      h('div', {class: 'tkv'}, 'Pt Sa Ça Pe Cu Ct Pz'.split(' ').map((x) => h('span', {}, x)), Array.from({length: bos}, () => h('span')), gl.map((t, i) => {
        const y = g.has(t) ? Math.max(0, g.get(t).t) / enb : 0, p = y ? 16 + Math.sqrt(y) * 84 : 0;
        return h('button', {class: 'gun' + (p > 45 ? ' koy' : ''), st: {'--y': p + '%', '--n': i}, 'aria-pressed': String(t === G.gun), 'aria-label': `${gunAd(t)}, ${tl(y ? g.get(t).t : 0)} TL`, onclick: (e) => { G.gun = t; document.querySelectorAll('.gun').forEach((b) => b.setAttribute('aria-pressed', 'false')); e.currentTarget.setAttribute('aria-pressed', 'true'); $('#gunDetay').replaceChildren(...gunDetay(t, g.get(t))); }}, String(+t.slice(8)));
      }))),
    h('section', {class: 'bol', id: 'gunDetay'}, gunDetay(G.gun, sec)),
    h('section', {class: 'bol'}, h('h2', {}, 'Ay boyunca nasıl birikti?'), h('p', {class: 'mut', id: 'czAlt'}, 'Çizginin üstünde parmağını gezdir.'), birikim(v, gl, g), taban.length > 0 && h('p', {class: 'mut kk'}, 'Dönem dışı tarihli işlemler çizgide yok.')),
  ];
}
const gunDetay = (t, g) => [h('h2', {}, `${gunAd(t)} ${GUNLER[gT(t).getUTCDay()]}`), g ? h('p', {class: 'mut'}, `${tl(g.t)} TL`) : h('p', {class: 'mut'}, 'Bu gün kartını hiç kullanmamışsın.'),
  g && h('div', {}, [...g.r].sort((a, b) => b.tutar - a.tutar).map((x) => satir({kat: x.kat, ad: x.firma, alt: turAd(x) || ad(x.kat), t: x.tutar, yan: '', git: () => firmaAc(x.firma)})))].filter(Boolean);
function birikim(v, gl, g) {
  const W = Math.min(560, $('#ic').clientWidth) - 32, H = 170; let t = 0; const P = gl.map((d) => t += g.has(d) ? g.get(d).t : 0);
  const enb = Math.max(v.maas || 0, ...P, 1) * 1.06, X = (i) => 6 + i / Math.max(1, gl.length - 1) * (W - 12), Y = (n) => H - 24 - n / enb * (H - 40);
  const yol = P.map((n, i) => (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(n).toFixed(1)).join('');
  const cz = s('line', {y1: 8, y2: H - 24, stroke: 'currentColor', 'stroke-width': 1.5, opacity: 0}), nk = s('circle', {r: 7, fill: '#ff8552', stroke: 'var(--bg)', 'stroke-width': 3, cx: X(P.length - 1), cy: Y(P[P.length - 1])});
  const cizgi = s('path', {d: yol, fill: 'none', stroke: '#ff8552', 'stroke-width': 4, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', pathLength: 1});
  const svg = s('svg', {id: 'cizgi', viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': `Harcama ay sonunda ${tl(P[P.length - 1])} TL oldu`},
    v.maas > 0 && [s('line', {x1: 6, x2: W - 6, y1: Y(v.maas), y2: Y(v.maas), stroke: 'currentColor', 'stroke-dasharray': '3 6', opacity: 0.6}), s('text', {x: 6, y: Y(v.maas) + 17, 'font-size': 13, fill: 'currentColor'}, `Gelir ${tl(v.maas)}`)],
    s('path', {d: yol + `L${X(P.length - 1)} ${H - 24}L6 ${H - 24}Z`, fill: '#ff8552', opacity: 0.16}), cizgi, cz, nk,
    s('text', {x: 6, y: H - 5, 'font-size': 13, fill: 'currentColor'}, gunAd(gl[0])), s('text', {x: W - 6, y: H - 5, 'font-size': 13, 'text-anchor': 'end', fill: 'currentColor'}, gunAd(gl[gl.length - 1])));
  if (!AZ && cizgi.animate) cizgi.animate([{strokeDasharray: '1 1', strokeDashoffset: 1}, {strokeDasharray: '1 1', strokeDashoffset: 0}], {duration: 1100, easing: 'ease-out'});
  const gez = (e) => {
    const b = svg.getBoundingClientRect(), i = Math.max(0, Math.min(gl.length - 1, Math.round(((e.clientX - b.left) / b.width * W - 6) / (W - 12) * (gl.length - 1))));
    cz.setAttribute('x1', X(i)); cz.setAttribute('x2', X(i)); cz.setAttribute('opacity', 0.5); nk.setAttribute('cx', X(i)); nk.setAttribute('cy', Y(P[i]));
    const a = $('#czAlt'); if (a) a.textContent = `${gunAd(gl[i])} sonunda toplam ${tl(P[i])} TL`;
  };
  svg.addEventListener('pointermove', gez); svg.addEventListener('pointerdown', gez); return svg;
}

// ---------- Firmalar ----------
function firmalar(v) {
  const liste = h('div');
  const doldur = () => {
    const q = G.ara.trim().toLocaleLowerCase('tr-TR'); let l = grupla(v.r, (x) => x.firma).filter((f) => !q || f.ad.toLocaleLowerCase('tr-TR').includes(q) || ad(f.kat).toLocaleLowerCase('tr-TR').includes(q));
    if (G.sira === 'kez') l = l.sort((a, b) => b.k - a.k || b.t - a.t); if (G.sira === 'ad') l = l.sort((a, b) => a.ad.localeCompare(b.ad, 'tr'));
    liste.replaceChildren(...(l.length ? l.map((f) => satir({kat: f.kat, ad: f.ad, alt: f.k ? `${f.k} kez, ${ad(f.kat)}` : ad(f.kat), t: f.t, yan: '', git: () => firmaAc(f.ad)})) : [h('p', {class: 'mut'}, 'Bu ada uyan bir yer yok.')]));
  };
  doldur();
  return [h('section', {class: 'bol'}, h('h2', {}, 'Kime ne ödedim?'), h('input', {class: 'ara', type: 'search', id: 'ara', placeholder: 'Firma ya da tür ara', 'aria-label': 'Firma ya da tür ara', value: G.ara, oninput: (e) => { G.ara = e.target.value; doldur(); }}),
    h('div', {class: 'hap duz'}, [['tutar', 'En çok para'], ['kez', 'En sık'], ['ad', 'A’dan Z’ye']].map(([k, a]) => h('button', {'aria-pressed': String(G.sira === k), onclick: (e) => { G.sira = k; e.currentTarget.parentNode.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === e.currentTarget))); doldur(); }}, a))), liste)];
}

// ---------- Aylar ----------
function aylar(v) {
  const l = donemler().map(ayVeri), enb = Math.max(...l.map((x) => x.toplam), 1), i = l.findIndex((x) => x.donem === G.ay), on = l[i - 1];
  const kats = grupla(v.r, (x) => x.kat), onk = on ? new Map(grupla(on.r, (x) => x.kat).map((x) => [x.ad, x.t])) : null;
  const fark = on ? [...new Set([...kats.map((k) => k.ad), ...onk.keys()])].map((k) => ({k, y: kats.find((x) => x.ad === k)?.t || 0, e: onk.get(k) || 0})).map((x) => ({...x, f: x.y - x.e})).sort((a, b) => Math.abs(b.f) - Math.abs(a.f)) : [];
  return [
    h('section', {class: 'bol'}, h('h2', {}, 'Ay ay harcamam'), h('div', {class: 'sut'}, l.map((m) => h('button', {'aria-pressed': String(m.donem === G.ay), 'aria-label': `${ayAd(m.donem)}, ${tl(m.toplam)} TL`, onclick: () => { G.ay = m.donem; G.gun = null; ciz(true); }}, h('b', {}, kisa(m.toplam)), h('u', {st: {'--h': Math.max(8, m.toplam / enb * 140) + 'px'}}, grupla(m.r, (x) => x.kat).filter((k) => k.t > 0).reverse().map((k) => h('i', {st: {'--k': renk(k.ad), '--f': k.t}}))), h('span', {}, AYLAR[+m.donem.slice(5) - 1]))))),
    on && !(v.e && on.e) ? h('section', {class: 'kutu'}, h('b', {}, `${ayAd((v.e ? on : v).donem)} ekstresi henüz yok`), h('p', {class: 'mut'}, 'Ekstresini yükleyince iki ayı tür tür burada karşılaştıracağım.'), yukleDug('Ekstre yükle'))
      : on ? h('section', {class: 'bol'}, h('h2', {}, `${AYLAR[+on.donem.slice(5) - 1]} ayına göre`), h('p', {}, v.toplam >= on.toplam ? `Toplamda ${tl(v.toplam - on.toplam)} TL daha fazla harcadın.` : `Toplamda ${tl(on.toplam - v.toplam)} TL daha az harcadın.`),
      h('div', {}, fark.map((x) => satir({kat: x.k, ad: ad(x.k), alt: `${tl(x.e)} idi, ${tl(x.y)} oldu`, t: x.f, yan: x.f > 0 ? 'arttı' : x.f < 0 ? 'azaldı' : 'aynı', git: () => katAc(x.k)}))))
      : h('section', {class: 'kutu'}, h('b', {}, 'Karşılaştırma için bir ay daha gerek'), h('p', {class: 'mut'}, 'Eski bir ekstreni ya da gelecek ayınkini yükle, hangi türün artıp azaldığını burada göreceksin.'), yukleDug('Ekstre yükle')),
    h('section', {class: 'bol'}, h('h2', {}, 'Yüklediğim ekstreler'), h('button', {class: 'dug sa', onclick: () => kasaAc()}, ik(IK.kilit), Kasa.kurulu() ? 'PDF kasasını aç' : 'Şifreli PDF kasası kur'), ekstreler().length ? h('div', {class: 'bol'}, ekstreler().reverse().map((e) => h('div', {class: 'kutu'}, h('div', {st: {display: 'flex', 'justify-content': 'space-between', gap: '10px'}}, h('b', {}, ayAd(e.donem)), h('b', {}, tl(e.toplam, 2) + ' TL')),
      h('span', {class: 'mut kk'}, `${gunAd(e.baslangic)} ile ${gunAd(e.bitis)} arası, ${e.islemler.length} işlem${e.sonOdeme ? `. Son ödeme ${gunAd(e.sonOdeme)}` : ''}${e.asgari ? `, asgari ${tl(e.asgari, 2)} TL` : ''}`),
      h('button', {class: 'dug teh', st: {'justify-self': 'start', padding: '6px 0'}, onclick: () => { const id = 'ay-' + e.donem; kaydet(id, null); tost(`${ayAd(e.donem)} silindi`, () => kaydet(id, e)); }}, 'Bu ekstreyi sil')))) : h('p', {class: 'mut'}, 'Henüz ekstre yüklemedin.')),
  ];
}

// ---------- Açılır pencereler ----------
const dlg = $('#dlg'); let kapSure = 0;
function pencere(ust, govde, k, kasa) {
  clearTimeout(kapSure); dlg.classList.remove('kap'); $('#tost').classList.remove('ac');
  dlg.replaceChildren(h('div', {class: 'db' + (k ? ' renk' : ''), st: k ? {'--k': renk(k)} : {}}, h('button', {class: 'yu', 'aria-label': 'Kapat', onclick: kapat}, ik(IK.kapa)), ust), h('div', {class: 'dg'}, govde));
  if (kasa) dlg.dataset.kasa = '1'; else delete dlg.dataset.kasa;
  if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0;
}
function kapat() { if (!dlg.open) return; if (AZ) { dlg.close(); return; } dlg.classList.add('kap'); kapSure = setTimeout(() => { dlg.classList.remove('kap'); dlg.close(); }, 210); }
dlg.addEventListener('cancel', (e) => { e.preventDefault(); kapat(); });
dlg.addEventListener('click', (e) => { if (e.target === dlg) kapat(); });
let tSure = 0;
function tost(m, geri) {
  const t = $('#tost'); (dlg.open && !dlg.classList.contains('kap') ? dlg : document.body).append(t);
  t.replaceChildren(h('span', {}, m), geri ? h('button', {onclick: () => { t.classList.remove('ac'); geri(); }}, 'Geri al') : h('i', {st: {width: '6px'}}));
  void t.offsetWidth; t.classList.add('ac'); clearTimeout(tSure); tSure = setTimeout(() => t.classList.remove('ac'), geri ? 6000 : 2800);
}
dlg.addEventListener('close', () => document.body.append($('#tost')));
const katHap = (secili, sec, belirsizde) => h('div', {class: 'hap'}, Object.keys(KAT).filter((k) => belirsizde || k !== 'belirsiz').map((k) => h('button', {type: 'button', st: {'--k': renk(k)}, 'aria-pressed': String(k === secili), onclick: (e) => { e.currentTarget.parentNode.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === e.currentTarget))); sec(k); }}, h('i', {}, sim(k)), ad(k))));
function firmaAc(f) {
  const v = ayVeri(G.ay), r = v.r.filter((x) => x.firma === f).sort((a, b) => a.tarih < b.tarih ? 1 : -1); if (!r.length) { kapat(); return; }
  const t = top_(r), n = kez(r), tum = donemler().map(ayVeri).flatMap((m) => m.r.filter((x) => x.firma === f)), eski = r[0].kat;
  pencere([h('h2', {}, f), h('span', {}, ad(eski)), h('span', {class: 'bu'}, tl(t, 2) + ' TL')], [
    h('div', {class: 'uc'}, h('div', {}, h('b', {}, n ? `${n} kez` : '–'), 'bu ay'), h('div', {}, h('b', {}, tl(n ? top_(r.filter((x) => x.tur === 'alis')) / n : t)), 'ortalama TL'), h('div', {}, h('b', {}, tl(top_(tum))), 'tüm aylar TL')),
    h('section', {class: 'bol'}, h('h2', {}, 'Ödemeler'), h('div', {class: 'zam', st: {'--k': renk(eski)}}, r.map((x) => h('div', {}, h('span', {}, gunAd(x.tarih), turAd(x) && h('span', {class: 'mut kk', st: {display: 'block'}}, turAd(x)), x.not && h('span', {class: 'mut kk', st: {display: 'block'}}, x.not)), h('b', {}, tl(x.tutar, 2)),
      x.el && h('button', {class: 'yu', 'aria-label': 'Bu harcamayı sil', onclick: () => { const b = D.belgeler.get(x.belge); kaydet(x.belge, null); firmaAc(f); tost('Harcama silindi', () => kaydet(x.belge, b)); }}, ik(IK.kapa)))))),
    h('section', {class: 'bol'}, h('h2', {}, 'Türü yanlış mı?'), h('p', {class: 'mut kk'}, 'Seçtiğin tür bu yerin tüm aylardaki harcamalarına uygulanır.'), katHap(eski, (k) => { kategoriYaz(f, k); firmaAc(f); tost(`${ad(k)} türüne taşındı`, () => { kategoriYaz(f, eski); if (dlg.open) firmaAc(f); }); }, true)),
  ], eski);
}
function listeAc(b, r, alt) {
  pencere([h('h2', {}, b), h('span', {class: 'bu'}, tl(top_(r), 2) + ' TL')], h('div', {}, [...r].sort((x, y) => y.tutar - x.tutar).map((x) => satir({kat: x.kat, ad: x.firma, alt: alt ? alt(x) : gunAd(x.tarih), t: x.tutar, yan: '', git: () => firmaAc(x.firma)}))));
}
// Tanınmayanları kart kart ayırma
function tanit(l) {
  let i = 0;
  const goster = () => {
    if (i >= l.length) { kapat(); patlat(); tost('Hepsine baktık'); return; }
    const f = l[i], kart = h('div', {class: 'tas'}, h('span', {}, `${i + 1} / ${l.length}`), h('div', {}, h('strong', {}, f.ad), h('div', {}, f.r.map((x) => gunAd(x.tarih)).join(', '))), h('strong', {}, tl(f.t, 2) + ' TL'));
    const gec = (k) => { if (k) { kategoriYaz(f.ad, k); kart.style.setProperty('--k', renk(k)); } kart.style.setProperty('--dx', (k ? 20 : -60) + '%'); kart.style.setProperty('--ro', (k ? 10 : -14) + 'deg'); kart.classList.add('uc_'); i++; setTimeout(goster, AZ ? 0 : 330); };
    pencere([h('h2', {}, 'Burası neydi?'), h('span', {}, 'Doğru türü seç, bir daha sormayayım.')], [kart, katHap(null, gec), h('button', {class: 'dug sa', onclick: () => gec(null)}, 'Hatırlamıyorum, geç')]);
  };
  goster();
}
function patlat() {
  if (AZ) return; const R = Object.values(KAT).map((k) => k[1]);
  const p = h('div', {class: 'pat', 'aria-hidden': 'true'}, Array.from({length: 34}, (_, i) => { const a = i / 34 * 6.28 + Math.random(), d = 90 + Math.random() * 190; return h('i', {st: {'--k': R[i % R.length], '--b': 10 + Math.random() * 18 + 'px', '--r': i % 3 ? '50%' : '5px', '--x': Math.cos(a) * d + 'px', '--y': Math.sin(a) * d + 'px'}}); }));
  document.body.append(p); setTimeout(() => p.remove(), 1200);
}
const para = (m) => { let t = String(m).replace(/[^\d.,]/g, ''); if (t.includes(',')) t = t.replace(/\./g, '').replace(',', '.'); else if (/^\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, ''); const n = Number(t); return t && isFinite(n) ? Math.round(n * 100) / 100 : null; };

// ---------- Ekleme ----------
function ekleAc(mod = 'ekstre') {
  const sec = h('div', {class: 'hap duz'}, [['ekstre', 'Ekstre yükle'], ['el', 'Elle yaz']].map(([m, a]) => h('button', {'aria-pressed': String(m === mod), onclick: () => ekleAc(m)}, a)));
  pencere([h('h2', {}, 'Harcama ekle')], [sec, mod === 'ekstre' ? yukleForm() : elForm()]);
}
const PDFLER = new WeakMap(); // okunan ekstre -> özgün PDF, yalnız bellekte
function yukleForm() {
  const kap = h('div', {class: 'bol'});
  const giris = h('input', {type: 'file', accept: 'application/pdf,.pdf', multiple: true, 'aria-label': 'Ekstre PDF dosyası seç', onchange: () => oku([...giris.files])});
  kap.append(h('div', {class: 'yuk'}, h('span', {class: 'fis'}, ik(IK.yukle)), h('b', {}, 'Ekstre PDF’ini seç'), h('span', {class: 'mut kk'}, 'Birden fazla ay seçebilirsin'), giris), h('p', {class: 'mut kk'}, 'PDF telefonunda okunur. İstersen şifrelenip GitHub’daki kasana konur. İşlemler yalnızca bu cihazdaki tarayıcıda tutulur. İş Bankası Maximum ekstresine göre hazırlandı, başka bankada satırlar eksik okunabilir.'));
  const oku = async (dosyalar) => {
    if (!dosyalar.length) return;
    const cu = h('i'), yz = h('b', {}, 'Okunuyor'); kap.replaceChildren(yz, h('div', {class: 'oku'}, cu));
    const son = [], hata = [];
    for (const [i, d] of dosyalar.entries()) {
      yz.textContent = dosyalar.length > 1 ? `${i + 1}. dosya okunuyor` : 'İşlemler ayıklanıyor';
      try { const ham = new Uint8Array(await d.arrayBuffer()), e = await Ekstre.pdfOku(ham.slice(), await pdfjs(), (p) => { cu.style.width = (i + p) / dosyalar.length * 100 + '%'; }); PDFLER.set(e, {ham, ad: d.name}); son.push(e); }
      catch (e) { hata.push(`${d.name}: ${e.name === 'PasswordException' ? 'dosya şifreli, şifresiz halini yükle' : e.message === 'islem-yok' ? 'içinde harcama satırı bulamadım, taranmış bir resim olabilir' : 'okunamadı'}`); }
    }
    onizle(kap, son, hata);
  };
  return kap;
}
function onizle(kap, son, hata) {
  const kasaya = h('input', {type: 'checkbox', checked: Kasa.kurulu()}), pdfli = son.some((e) => PDFLER.has(e));
  const maas = h('input', {inputmode: 'numeric', id: 'yMaas', value: ayarlar().maas ? tl(ayarlar().maas) : '', placeholder: 'Örnek 50.000'});
  kap.replaceChildren(...hata.map((m) => h('p', {st: {color: 'var(--bad)'}, role: 'alert'}, m)), ...son.map((e) => {
    const g = grupla(e.islemler, (x) => x.kat), b = new Set(e.islemler.filter((x) => (kural().get(x.firma) || x.kat) === 'belirsiz').map((x) => x.firma)).size;
    return h('div', {class: 'kutu'}, h('b', {}, `${ayAd(e.donem)}, ${e.islemler.length} işlem`), h('span', {st: {'font-size': '28px', 'font-weight': 800}}, tl(e.toplam, 2) + ' TL'), h('div', {st: {display: 'flex', height: '14px', gap: '2px', 'border-radius': '7px', overflow: 'hidden'}}, g.filter((x) => x.t > 0).map((x) => h('i', {st: {background: renk(x.ad), flex: `${x.t} 0 0`}}))),
      h('span', {class: 'kk'}, e.tutuyor ? 'Ekstrendeki borçla kuruşu kuruşuna tutuyor.' : e.tutuyor === false ? `Dikkat: ekstredeki borç ${tl(e.borc, 2)} TL, bazı satırlar eksik okunmuş olabilir.` : 'Ekstre toplamını bulamadım, tutarları kontrol et.'),
      b > 0 && h('span', {class: 'mut kk'}, `${b} yeri tanıyamadım, kayıttan sonra soracağım.`), D.belgeler.has('ay-' + e.donem) && h('span', {class: 'mut kk'}, 'Bu ay zaten kayıtlı, yenisiyle değişecek.'));
  }), son.length ? h('div', {class: 'bol'}, h('label', {class: 'al'}, 'O ayki gelirin, TL', maas), pdfli && h('label', {class: 'tik'}, kasaya, h('span', {}, 'PDF’i şifreleyip kasaya koy', !Kasa.kurulu() && h('span', {class: 'mut kk', st: {display: 'block'}}, 'Kaydettikten sonra kasayı kuracağız'))), h('button', {class: 'dug', onclick: async (ev) => {
    ev.currentTarget.disabled = true; const m = para(maas.value) || 0;
    if (m && m !== ayarlar().maas) kaydet('ayarlar', {...ayarlar(), maas: m});
    let ok = true; for (const e of son) ok = await kaydet('ay-' + e.donem, {tip: 'ekstre', ...e, maas: m}) && ok;
    if (!ok) { ev.target.disabled = false; return; }
    G.ay = son.map((e) => e.donem).sort().pop(); G.kat = null; G.gun = null; G.sekme = 'ozet'; const pl = pdfli && kasaya.checked ? son.filter((e) => PDFLER.has(e)).map((e) => ({...PDFLER.get(e), donem: e.donem})) : [];
    ciz(true); scrollTo(0, 0); if (pl.length) kasaGonder(pl); else { kapat(); patlat(); }
  }}, ik(IK.tamam), 'Kaydet')) : h('button', {class: 'dug', onclick: () => ekleAc('ekstre')}, 'Başka dosya seç'));
}
let pdfSoz = null;
const betik = (src) => new Promise((ok, no) => document.head.append(h('script', {src, onload: ok, onerror: () => no(new Error('yuklenemedi'))})));
const pdfjs = () => pdfSoz ||= betik('pdf.worker.min.js').then(() => betik('pdf.min.js')).then(() => window.pdfjsLib || window['pdfjs-dist/build/pdf']).catch((e) => { pdfSoz = null; throw e; });
function elForm() {
  let kat = null; const uy = h('p', {st: {color: 'var(--bad)'}, role: 'alert', hidden: true});
  const tu = h('input', {class: 'byk', id: 'eTutar', inputmode: 'decimal', placeholder: '0', autocomplete: 'off'}), ye = h('input', {id: 'eYer', list: 'yerler', autocomplete: 'off', placeholder: 'Örnek Kira, pazar'}), ta = h('input', {id: 'eTarih', type: 'date', value: bugun(), max: '2099-12-31', min: '2000-01-01'}), no = h('input', {id: 'eNot', autocomplete: 'off', placeholder: 'İstersen'});
  return h('form', {class: 'bol', st: {gap: '16px'}, novalidate: true, onsubmit: async (e) => {
    e.preventDefault(); const t = para(tu.value), f = ye.value.trim();
    const m = !t ? 'Tutarı yaz.' : !f ? 'Nereye ödediğini yaz.' : !ta.value || !ta.validity.valid ? 'Tarihi seç.' : ''; uy.hidden = !m; uy.textContent = m; if (m) return;
    const k = kat || kural().get(f) || Ekstre.firmaBul(f)[1];
    if (await kaydet('el-' + Date.now().toString(36), {tip: 'el', tarih: ta.value, firma: f, kat: k, tutar: t, not: no.value.trim()}) || !D.kol) { G.ay = donemOf(ta.value); G.kat = null; kapat(); ciz(true); patlat(); }
  }}, h('label', {class: 'al'}, 'Tutar, TL', tu), h('label', {class: 'al'}, 'Kime, nereye?', ye), h('datalist', {id: 'yerler'}, [...new Set(donemler().flatMap((d) => ayVeri(d).r.map((x) => x.firma)))].map((x) => h('option', {value: x}))), h('label', {class: 'al'}, 'Tarih', ta), h('div', {class: 'al'}, 'Tür', katHap(null, (k) => { kat = k; })), h('label', {class: 'al'}, 'Not', no), uy, h('button', {class: 'dug'}, 'Ekle'));
}
function ayarAc() {
  const e = G.ay && D.belgeler.get('ay-' + G.ay), v = G.ay ? ayVeri(G.ay) : null, m = h('input', {inputmode: 'numeric', id: 'aMaas', value: (v ? v.maas : ayarlar().maas) ? tl(v ? v.maas : ayarlar().maas) : '', placeholder: 'Örnek 50.000'});
  const kr = ayarlar().kurallar || [];
  pencere([h('h2', {}, 'Ayarlar')], [
    h('form', {class: 'bol', onsubmit: async (ev) => { ev.preventDefault(); const n = para(m.value) || 0; await kaydet('ayarlar', {...ayarlar(), maas: n}); if (e) await kaydet('ay-' + G.ay, {...D.belgeler.get('ay-' + G.ay), maas: n}); kapat(); }}, h('label', {class: 'al'}, e ? `${ayAd(G.ay)} ve sonrası için aylık gelirin, TL` : 'Aylık gelirin, TL', m), h('button', {class: 'dug'}, 'Kaydet')),
    kr.length > 0 && h('section', {class: 'bol'}, h('h2', {}, 'Bana öğrettiklerin'), kr.map((k) => h('div', {class: 'zam', st: {'--k': renk(k.kat)}}, h('div', {}, h('span', {}, k.firma, h('span', {class: 'mut kk', st: {display: 'block'}}, ad(k.kat))), h('button', {class: 'yu', 'aria-label': `${k.firma} için kuralı sil`, onclick: () => { kaydet('ayarlar', {...ayarlar(), kurallar: kr.filter((x) => x.firma !== k.firma)}); ayarAc(); }}, ik(IK.kapa)))))),
    h('section', {class: 'bol'}, h('h2', {}, 'Şifreli PDF kasası'), h('p', {class: 'mut kk'}, Kasa.kurulu() ? 'Ekstre PDF’lerin GitHub’da şifreli duruyor.' : 'Ekstre PDF’lerini şifreleyip GitHub’daki özel depona koyar.'), h('button', {class: 'dug sa', onclick: () => kasaAc()}, ik(IK.kilit), Kasa.kurulu() ? 'Kasayı aç' : 'Kasayı kur')),
    h('section', {class: 'bol'}, h('h2', {}, 'Yedek'), h('button', {class: 'dug sa', onclick: () => { const u = URL.createObjectURL(new Blob([window.Depo.ver()], {type: 'application/json'})), l = h('a', {href: u, download: `cuzdan-yedek-${bugun()}.json`}); document.body.append(l); l.click(); l.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000); }}, 'Yedek dosyası indir'),
      h('label', {class: 'al'}, 'Yedekten geri yükle, şu anki kayıtların yerine geçer', h('input', {type: 'file', id: 'geriYukle', accept: '.json,application/json', st: {padding: '10px 14px', height: 'auto'}, onchange: async (ev) => { try { window.Depo.al(await ev.target.files[0].text()); G.ay = null; kapat(); tost('Yedek geri yüklendi'); } catch { tost('Bu dosya bir cüzdan yedeği değil'); } }}))),
    h('p', {class: 'mut kk'}, "Kayıtların yalnızca bu telefondaki tarayıcıda durur, hiçbir yere gönderilmez. Safari'nin site verilerini silersen onlar da silinir, bu yüzden arada yedek al."),
  ]);
}

// ---------- Şifreli kasa ----------
const ADIM = ['Parola', 'PIN', 'Anahtar kodu'];
// Bir adımın ekranı. git() hata metni döndürürse adım geçilmez.
function kasaAdim(no, bas, alt, icerik, dugme, git, geri) {
  const uy = h('p', {role: 'alert', st: {color: 'var(--bad)'}, hidden: true}), d = h('button', {class: 'dug'}, dugme);
  pencere([h('h2', {}, bas), h('span', {}, alt)], [
    no > 0 && h('ol', {class: 'adim', 'aria-label': `3 adımın ${no}. adımı`}, ADIM.map((a, i) => h('li', {class: i + 1 < no ? 'bit' : i + 1 === no ? 'su' : ''}, h('i', {}, i + 1 < no ? ik(IK.tamam) : String(i + 1)), a))),
    h('form', {class: 'bol', st: {gap: '16px'}, novalidate: true, onsubmit: async (e) => {
      e.preventDefault(); if (d.disabled) return; d.disabled = true; d.textContent = 'Bekle…'; uy.hidden = true; let m;
      try { m = await git(); } catch (x) { m = x.kod ? x.message : 'Bir şey ters gitti, yeniden dene.'; }
      if (d.isConnected) { d.disabled = false; d.textContent = dugme; }
      if (m) { uy.hidden = false; uy.textContent = m; }
    }}, icerik, uy, d, geri && h('button', {class: 'dug sa', type: 'button', onclick: geri}, 'Geri')),
  ], 'kuyum', true);
  const ilk = dlg.querySelector('form input:not([type=checkbox])'); if (ilk) ilk.focus();
}
const gizli = (id, yer, o) => h('input', {id, type: 'password', placeholder: yer, autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false', ...o});
const pinKutu = (id, yer, ac) => gizli(id, yer, {inputmode: 'numeric', maxlength: 6, autocomplete: ac, class: 'byk'});
const zayifPin = (p) => /^(\d)\1+$/.test(p) || '01234567890'.includes(p) || '09876543210'.includes(p) || /^(\d\d)\1\1$|^(\d{3})\2$/.test(p);

function kasaAc(sonra) {
  const git = sonra || kasaListe;
  if (!Kasa.kurulu()) kasaBagla(git); else if (Kasa.acik()) git(); else kasaKilit(git);
}
function kasaBagla(sonra) {
  const kul = /^([\w-]+)\.github\.io$/.exec(location.hostname);
  const de = h('input', {id: 'kDepo', value: (kul ? kul[1] + '/' : '') + 'cuzdan-kasa', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false'}), je = gizli('kJeton', 'github_pat_…', {autocomplete: 'off'});
  const bag = (u, y) => h('a', {href: u, target: '_blank', rel: 'noopener noreferrer'}, y);
  kasaAdim(0, 'Kasayı GitHub’a bağla', 'Bir kez yapılır. Sonra üç adımlı şifreni belirleyeceksin.', [
    h('ol', {class: 'yap'}, h('li', {}, bag('https://github.com/new?name=cuzdan-kasa&visibility=private', 'Yeni depo aç'), '. Adı cuzdan-kasa olsun, ', h('b', {}, 'Private'), ' seç.'),
      h('li', {}, bag('https://github.com/settings/personal-access-tokens/new?name=cuzdan-kasa&expires_in=366&contents=write', 'Erişim anahtarı oluştur'), '. İzinler hazır gelir. Sen yalnızca ', h('b', {}, 'Only select repositories'), ' altından cuzdan-kasa’yı seç, sonra Generate token’a bas.'),
      h('li', {}, 'Çıkan anahtarı kopyalayıp aşağıya yapıştır.')),
    h('label', {class: 'al'}, 'Depo', de), h('label', {class: 'al'}, 'Erişim anahtarı', je), h('p', {class: 'mut kk'}, 'Anahtar bu telefonda şifrelenerek saklanır ve yalnızca GitHub’a bağlanırken kullanılır.')], 'Bağlan', async () => {
    const depo = de.value.trim(), jeton = je.value.trim(); if (!jeton) return 'Erişim anahtarını yapıştır.';
    const {kasa} = await Kasa.depoDenetle(depo, jeton);
    if (kasa) kasaKilit(sonra, {depo, jeton, kasa}); else kasaKur(sonra, depo, jeton);
  });
}
function kasaKur(sonra, depo, jeton) {
  const u = {kod: Kasa.kodUret()};
  const a1 = () => { const p1 = gizli('kP1', 'En az 10 karakter', {autocomplete: 'new-password'}), p2 = gizli('kP2', 'Aynısını yaz', {autocomplete: 'new-password'});
    kasaAdim(1, 'Parolanı belirle', 'Başka hiçbir yerde kullanmadığın bir cümle iyi olur.', [h('label', {class: 'al'}, 'Parola', p1), h('label', {class: 'al'}, 'Parola, yeniden', p2)], 'Devam', () => {
      if (p1.value.length < 10) return 'Parola en az 10 karakter olsun.'; if (new Set(p1.value).size < 5) return 'Bu parola çok kolay tahmin edilir.'; if (p1.value !== p2.value) return 'İki parola aynı değil.'; u.parola = p1.value; a2(); }); };
  const a2 = () => { const p1 = pinKutu('kN1', '••••••', 'off'), p2 = pinKutu('kN2', '••••••', 'off');
    kasaAdim(2, 'PIN belirle', '6 rakam. Telefonunun kilidiyle aynı olmasın.', [h('label', {class: 'al'}, 'PIN', p1), h('label', {class: 'al'}, 'PIN, yeniden', p2)], 'Devam', () => {
      if (!/^\d{6}$/.test(p1.value)) return 'PIN 6 rakam olmalı.'; if (zayifPin(p1.value)) return 'Bu PIN çok kolay, başka bir tane seç.'; if (p1.value !== p2.value) return 'İki PIN aynı değil.'; u.pin = p1.value; a3(); }, a1); };
  const a3 = () => { const s4 = h('input', {id: 'kS4', autocapitalize: 'characters', autocorrect: 'off', autocomplete: 'off', maxlength: 4, placeholder: 'Son 4 karakter'}), ha = h('input', {type: 'checkbox', checked: true});
    kasaAdim(3, 'Anahtar kodunu sakla', 'Telefonun değişirse kasayı bununla açarsın.', [h('output', {class: 'kod'}, u.kod),
      h('button', {class: 'dug sa', type: 'button', onclick: () => navigator.clipboard.writeText(u.kod).then(() => tost('Kopyalandı'), () => tost('Kopyalanamadı, elle yaz'))}, 'Kodu kopyala'),
      h('p', {class: 'kutu'}, h('b', {}, 'Parola, PIN ya da bu kod kaybolursa PDF’ler bir daha açılamaz.'), ' Sıfırlama yok, ben de açamam. Kodu Parolalar uygulamasına ya da bir kâğıda yaz.'),
      h('label', {class: 'al'}, 'Kaydettiysen son 4 karakterini yaz', s4), h('label', {class: 'tik'}, ha, h('span', {}, 'Kodu bu telefonda hatırla'))], 'Kasayı oluştur', async () => {
      if (Kasa.kodDuz(s4.value) !== Kasa.kodDuz(u.kod).slice(-4)) return 'Son 4 karakter tutmuyor. Kodu gerçekten kaydettiğinden emin ol.';
      await Kasa.kur(depo, jeton, u, ha.checked); patlat(); ciz(); sonra(); }, a2); };
  a1();
}
function kasaKilit(sonra, yeni) {
  const u = {}, kk = yeni ? '' : Kasa.kayitliKod();
  const a1 = () => { const p = gizli('kP', 'Parolan', {autocomplete: 'current-password'});
    kasaAdim(1, 'Kasa kilitli', yeni ? 'Bu depoda bir kasan var. Üç adımda aç.' : 'Üç adımda aç.', h('label', {class: 'al'}, 'Parola', p), 'Devam', () => { if (!p.value) return 'Parolanı yaz.'; u.parola = p.value; a2(); }); };
  const a2 = () => { const p = pinKutu('kN', '••••••', 'off');
    kasaAdim(2, 'PIN', '6 rakamlı PIN’ini yaz.', h('label', {class: 'al'}, 'PIN', p), 'Devam', () => { if (!/^\d{6}$/.test(p.value)) return 'PIN 6 rakam olmalı.'; u.pin = p.value; a3(); }, a1); };
  const a3 = () => { const k = h('input', {id: 'kK', value: kk, autocapitalize: 'characters', autocorrect: 'off', autocomplete: 'off', spellcheck: 'false', placeholder: 'XXXX-XXXX-…'}), ha = h('input', {type: 'checkbox', checked: yeni ? true : !!kk});
    kasaAdim(3, 'Anahtar kodu', kk ? 'Bu telefonda kayıtlı, onaylaman yeterli.' : 'Kurarken sakladığın 24 karakterlik kod.', [h('label', {class: 'al'}, 'Kod', k), h('label', {class: 'tik'}, ha, h('span', {}, 'Kodu bu telefonda hatırla'))], 'Kilidi aç', async () => {
      if (Kasa.kodDuz(k.value).length !== 24) return 'Kod 24 karakter olmalı.'; u.kod = k.value; await Kasa.kilitAc(u, ha.checked, yeni); ciz(); sonra(); }, a1); };
  a1();
}
const boyut = (n) => n > 1048576 ? tl(n / 1048576, 1) + ' MB' : tl(Math.max(1, n / 1024)) + ' KB';
function kasaHata(e, yeniden) {
  const j = e.kod === 'jeton' || e.kod === 'izin', a = gizli('kYeni', 'github_pat_…', {autocomplete: 'off'}), uy = h('p', {role: 'alert', st: {color: 'var(--bad)'}});
  if (e.kod === 'kilitli') { kasaAc(yeniden); return; }
  pencere([h('h2', {}, 'Kasaya ulaşamadım'), h('span', {}, e.kod ? e.message : 'Beklenmeyen bir hata oldu.')], [j && [h('label', {class: 'al'}, 'Yeni erişim anahtarı', a), uy, h('button', {class: 'dug', onclick: async () => { try { await Kasa.jetonYenile(a.value.trim()); yeniden(); } catch (x) { uy.textContent = x.message; } }}, 'Anahtarı değiştir')], h('button', {class: 'dug sa', onclick: yeniden}, 'Yeniden dene')], 'kuyum', true);
}
function kasaGonder(pl) {
  kasaAc(async () => {
    const yz = h('b', {}, 'Şifreleniyor'), cu = h('i'); pencere([h('h2', {}, 'Kasaya konuyor'), h('span', {}, 'Bu ekranı kapatma.')], [yz, h('div', {class: 'oku'}, cu)], 'kuyum', true);
    try {
      let n = 0; for (const [i, p] of pl.entries()) { yz.textContent = `${ayAd(p.donem)} şifrelenip gönderiliyor`; cu.style.width = (i + 0.5) / pl.length * 100 + '%'; if (await Kasa.ekle(p.ham, {donem: p.donem, ad: p.ad})) n++; }
      cu.style.width = '100%'; kapat(); patlat(); tost(n ? `${n} PDF şifrelenip kasaya kondu` : 'Bu PDF zaten kasadaydı');
    } catch (e) { kasaHata(e, () => kasaGonder(pl)); }
  });
}
async function kasaListe() {
  pencere([h('h2', {}, 'PDF kasan'), h('span', {}, 'Açılıyor')], h('p', {class: 'mut'}, 'Liste getiriliyor…'), 'kuyum', true);
  let l; try { l = await Kasa.liste(); } catch (e) { kasaHata(e, kasaListe); return; }
  l.sort((a, b) => a.donem < b.donem ? 1 : -1);
  const dosya = h('input', {type: 'file', accept: 'application/pdf,.pdf', 'aria-label': 'PDF seç', onchange: async () => { const f = dosya.files[0]; if (!f) return; const ham = new Uint8Array(await f.arrayBuffer()); let d = bugun().slice(0, 7); try { d = (await Ekstre.pdfOku(ham.slice(), await pdfjs())).donem; } catch { /* ekstre değilse bu ay altında dursun */ } kasaGonder([{ham, ad: f.name, donem: d}]); }});
  pencere([h('h2', {}, 'PDF kasan'), h('span', {}, l.length ? `${l.length} PDF şifreli duruyor` : 'Kasan boş')], [
    h('div', {class: 'bol'}, l.map((x) => h('button', {class: 'sat', onclick: () => kasaDosya(x)}, h('span', {class: 'fis', st: {'--k': renk('kuyum')}}, ik(IK.kilit)), h('span', {}, h('b', {}, ayAd(x.donem)), h('span', {class: 'mut kk', st: {'overflow-wrap': 'anywhere'}}, x.ad)), h('span', {class: 'sag mut kk'}, boyut(x.boy))))),
    h('div', {class: 'yuk', st: {padding: '16px'}}, h('b', {}, 'Kasaya PDF ekle'), dosya),
    h('button', {class: 'dug', onclick: () => { Kasa.kilitle(); kapat(); tost('Kasa kilitlendi'); }}, ik(IK.kilit), 'Kilitle'),
    h('p', {class: 'mut kk'}, `Depo: ${Kasa.depo()}. 5 dakika dokunmazsan kendiliğinden kilitlenir.`)], 'kuyum', true);
}
async function kasaDosya(x) {
  pencere([h('h2', {}, ayAd(x.donem)), h('span', {}, x.ad)], h('p', {class: 'mut'}, 'Şifresi çözülüyor…'), 'kuyum', true);
  let ham; try { ham = await Kasa.getir(x.id); } catch (e) { kasaHata(e, () => kasaDosya(x)); return; }
  const f = new File([ham], x.ad || 'ekstre.pdf', {type: 'application/pdf'}), pay = navigator.canShare && navigator.canShare({files: [f]});
  const silD = h('button', {class: 'dug teh', onclick: async () => {
    if (!silD.dataset.emin) { silD.dataset.emin = '1'; silD.textContent = 'Emin misin? Silmek için yeniden dokun'; return; }
    silD.disabled = true; try { await Kasa.sil(x.id); kasaListe(); } catch (e) { kasaHata(e, kasaListe); } }}, 'Kasadan sil');
  pencere([h('h2', {}, ayAd(x.donem)), h('span', {}, x.ad)], [
    h('button', {class: 'dug', onclick: async () => { const kap = h('div', {class: 'bol'}, h('b', {}, 'Okunuyor')); pencere([h('h2', {}, 'Harcamalara ekle')], kap); try { const e = await Ekstre.pdfOku(ham.slice(), await pdfjs()); onizle(kap, [e], []); } catch { kap.replaceChildren(h('p', {}, 'Bu PDF’in içinde harcama satırı bulamadım.')); } }}, 'Harcamalarıma ekle'),
    h('button', {class: 'dug sa', onclick: () => { if (pay) { navigator.share({files: [f]}).catch(() => {}); return; } const u = URL.createObjectURL(f), a = h('a', {href: u, download: f.name}); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000); }}, pay ? 'PDF’i aç ya da paylaş' : 'PDF’i indir'),
    silD, h('button', {class: 'dug sa', onclick: kasaListe}, 'Listeye dön')], 'kuyum', true);
}
addEventListener('kasa-kilit', () => { if (dlg.open && dlg.dataset.kasa) { kapat(); tost('Kasa kendiliğinden kilitlendi'); } });

// ---------- Çizim ----------
function sekme(k) { G.sekme = k; G.kat = null; ciz(true); const y = $('#panel').offsetTop - 70; if (scrollY > y) scrollTo(0, y); else if (k !== 'ozet' && innerWidth < 900) scrollTo({top: $('#panel').offsetTop - 20, behavior: AZ ? 'auto' : 'smooth'}); else if (k === 'ozet') scrollTo({top: 0, behavior: AZ ? 'auto' : 'smooth'}); }
function ciz(gecis) {
  const dl = donemler(); if (!dl.includes(G.ay)) { G.ay = dl[dl.length - 1] || null; G.kat = null; }
  const v = G.ay ? ayVeri(G.ay) : null;
  if (v && G.kat && !v.r.some((x) => x.kat === G.kat)) G.kat = null;
  ustCiz(v);
  document.querySelectorAll('#nav [data-s]').forEach((b) => { if (b.dataset.s === G.sekme) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
  const ic = $('#ic'), odak = document.activeElement?.id === 'ara'; if (odak && !gecis) return;
  ic.classList.toggle('gir', !!gecis);
  const uyari = D.hata && h('p', {class: 'kutu', role: 'status'}, D.hata);
  if (!v) { sahneAnahtar = ''; if (D.hazir) $('#sahne').replaceChildren(...bosSekiller()); ic.replaceChildren(...[uyari, D.hazir && h('section', {class: 'bol', st: {gap: '16px'}}, h('h2', {}, 'İlk ekstreni yükle, gerisini ben ayırayım'), h('p', {class: 'mut'}, 'Harcamaların türüne göre baloncuklara dönüşür. Dokundukça kime ne ödediğine kadar inersin.'), yukleDug('Ekstre yükle'), h('button', {class: 'dug sa', onclick: () => ekleAc('el')}, ik(IK.kalem), 'Elle harcama yaz'))].filter(Boolean)); return; }
  ic.replaceChildren(...[uyari, ...{ozet, gun: gunler, firma: firmalar, aylar}[G.sekme](v)].flat().filter(Boolean));
}
const bosSekiller = () => ['yeme', 'market', 'kuyum', 'yakit', 'alisveris'].map((k, i) => h('i', {class: 'iske', st: {background: renk(k), left: [8, 48, 28, 72, 60][i] + '%', top: [50, 20, 170, 110, 220][i] + 'px', width: [120, 90, 100, 84, 64][i] + 'px', height: [120, 90, 100, 84, 64][i] + 'px', 'animation-delay': i * 0.2 + 's'}}));

$('#geri').append(ik(IK.sol)); $('#ileri').append(ik(IK.sag)); $('#ayar').append(ik(IK.ayar));
const aySec = (n) => { const dl = donemler(), y = dl[dl.indexOf(G.ay) + n]; if (y) { G.ay = y; G.gun = null; ciz(true); } };
$('#geri').onclick = () => G.kat ? katAc(null) : aySec(-1); $('#ileri').onclick = () => aySec(1); $('#ayar').onclick = ayarAc;
$('#nav').append(...[['ozet', 'Özet'], ['gun', 'Günler'], null, ['firma', 'Firmalar'], ['aylar', 'Aylar']].map((x) => x ? h('button', {'data-s': x[0], onclick: () => sekme(x[0])}, ik(IK[x[0]]), x[1]) : h('button', {id: 'ekle', 'aria-label': 'Harcama ekle', onclick: () => ekleAc()}, ik(IK.arti))));
let genis = 0; new ResizeObserver(() => { const w = $('#sahne').clientWidth; if (genis && w !== genis) ciz(); genis = w; }).observe($('#sahne'));
// Sayfa yenilenirse aynı ay ve sekme açılır.
const sicak = window.claude && window.claude.hot;
if (sicak && sicak.snapshot) sicak.snapshot(() => ({ay: G.ay, sekme: G.sekme, kat: G.kat}));
const basla = (d) => { if (d && d.sekme) Object.assign(G, {ay: d.ay, sekme: d.sekme}); ciz(); baglan(); };
if (sicak && sicak.ready) sicak.ready(basla); else basla(sicak && sicak.data);
}
