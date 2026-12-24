// Birikim bölümü: varlıklar, alış/satış işlemleri, canlı değerleme, gelişim ve hedef.
window.Birikim = (c) => {
  'use strict';
  const {h, s, ik, IK, $, D, G, AZ, tl, yuz, gunAd, ayAd, AYLAR, bugun, ekleAy, ayarlar, kaydet, pencere, kapat, tost, sor, para, hataP, goster, tarihK, secici, sayac, ciz} = c;

  // kod: [ad, birim, kısa simge, renk, grup]
  const V = {
    gram: ['Gram altın', 'gr', 'gr', '#ffcf4a', 'Altın'], ceyrek: ['Çeyrek altın', 'adet', '¼', '#ffc233', 'Altın'], yarim: ['Yarım altın', 'adet', '½', '#ffb52e', 'Altın'], tam: ['Tam altın', 'adet', '1', '#ffa928', 'Altın'],
    cumhuriyet: ['Cumhuriyet altını', 'adet', 'C', '#f59e2a', 'Altın'], gremse: ['Gremse altın', 'adet', '2½', '#eb9330', 'Altın'], resat: ['Reşat altını', 'adet', 'R', '#e08a3a', 'Altın'], bilezik: ['22 ayar bilezik', 'gr', '22', '#ffd97a', 'Altın'],
    ayar18: ['18 ayar altın', 'gr', '18', '#f3cf8e', 'Altın'], ayar14: ['14 ayar altın', 'gr', '14', '#e8c79a', 'Altın'], taki: ['Diğer (bilezik, kolye, takı)', 'gr', '◇', '#f7bd6b', 'Altın'], gumus: ['Gram gümüş', 'gr', 'Ag', '#c9d2de', 'Maden'], platin: ['Gram platin', 'gr', 'Pt', '#b3c4d6', 'Maden'],
    usd: ['ABD doları', 'USD', '$', '#7fd69a', 'Döviz'], eur: ['Euro', 'EUR', '€', '#7db8ff', 'Döviz'], gbp: ['İngiliz sterlini', 'GBP', '£', '#b9a2ff', 'Döviz'], chf: ['İsviçre frangı', 'CHF', '₣', '#ff9d9d', 'Döviz'],
    tl: ['Türk lirası', 'TL', '₺', '#5fd0bd', 'Diğer'], diger: ['Diğer yatırım', 'adet', '+', '#d9b3ea', 'Diğer'],
  };
  const FAV = ['gram', 'ceyrek', 'bilezik', 'usd'], FIYATLI = Object.keys(V).filter((k) => !['taki', 'tl', 'diger'].includes(k));
  // Favori fiyatlar: seçim yapılmadıysa en çok kullanılanlar gösterilir; kullanıcı hepsini çıkarırsa şerit gizlenir.
  const favF = () => { const l = ayarlar().favoriFiyat; return Array.isArray(l) ? l.filter((k) => FIYATLI.includes(k)) : FAV; };
  // Takının değeri ayarına göre gram fiyatıyla bulunur. Ağırlığı bilinmeyen takıda ayar yoktur, maliyetiyle gösterilir.
  const AYAR = {24: 'gram', 22: 'bilezik', 18: 'ayar18', 14: 'ayar14'}, TAKI = ['Bilezik', 'Kolye', 'Küpe', 'Yüzük', 'Takı seti'];
  const adli = (k) => k === 'diger' || k === 'taki';
  const kimlik = (b) => b.varlik === 'diger' ? 'diger:' + b.ad : b.varlik === 'taki' ? `taki:${b.ad}:${b.ayar || ''}` : b.varlik;
  const bir = (k, ayar) => k === 'taki' && !ayar ? 'adet' : V[k][1];
  const canliF = (k, ayar) => Fiyat.al(k === 'taki' ? AYAR[ayar] : k);
  const ALTIN = new Set(Object.keys(V).filter((k) => V[k][4] === 'Altın'));
  const VS = Object.keys(V), ad = (k, a, ayar) => adli(k) && a ? a + (ayar ? ` (${ayar} ayar)` : '') : V[k][0], renk = (k) => Tema.s.varlik(VS.indexOf(k), V[k][3]);
  const MIK = new Intl.NumberFormat('tr-TR', {maximumFractionDigits: 4}), mik = (n) => MIK.format(n);
  const simge = (k) => h('span', {class: 'fis vs', st: {'--k': renk(k)}, 'aria-hidden': 'true'}, h('b', {}, V[k][2]));
  const yon = (n) => n >= 0 ? 'art' : 'aza';
  const fark = (n, o) => `${n >= 0 ? '+' : '−'}${tl(Math.abs(n))} TL${o == null ? '' : ` (${yuz(Math.abs(o))})`}`;
  const tarihYil = (t) => `${gunAd(t)} ${t.slice(0, 4)}`;

  // ---------- Veri ----------
  const belgeler = c.bellekli(() => [...D.belgeler].filter(([, b]) => b.tip === 'birikim').map(([id, b]) => ({...b, id})));
  const kartAnahtar = (x) => `brk-${x.tarih}-${Math.round(x.tutar * 100)}`;
  const gunFark = (a, b) => Math.abs(new Date(a) - new Date(b)) / 864e5;
  // Birikimde "kredi kartı" ile girilen alım, ekstrede aynı tutarla (5 gün içinde) görünürse aynı işlem sayılır.
  const eslesen = (b) => c.kartSatirlari().find((x) => Math.abs(toplamTutar(x) - b.tutar) < 0.01 && gunFark(x.tarih, b.tarih) <= 5);
  const toplamTutar = (x) => x.say ? Math.round(x.tutar * x.say * 100) / 100 : x.tutar;
  // Ekstrede olmayan kredi kartı alımları harcama listesine de yazılır.
  const kartHarcama = c.bellekli(() => belgeler().filter((b) => b.odeme === 'kart' && b.yon === 'al' && !b.id.startsWith('brk-') && !eslesen(b))
    .map((b) => ({id: b.id, belge: b.id, firma: b.firma || ad(b.varlik, b.ad, b.ayar) + ' alımı', kat: 'kuyum', tutar: b.tutar, tarih: b.tarih, tur: 'alis', birikim: true})));
  // Ekstredeki kuyum alımlarından henüz ayrıntısı girilmemiş olanlar.
  const bekleyen = c.bellekli(() => {
    const kap = belgeler().filter((b) => b.odeme === 'kart' && !b.id.startsWith('brk-')).map(eslesen).filter(Boolean).map((x) => x.anahtar);
    return c.kartSatirlari().filter((x) => x.kat === 'kuyum' && x.tur === 'alis' && x.tutar > 0 && !D.belgeler.has(kartAnahtar(x)) && !kap.includes(x.anahtar)).map((x) => ({...x, tutar: toplamTutar(x), brk: kartAnahtar(x)}));
  });
  const elFiyat = (a) => ((ayarlar().elFiyat || []).find((x) => x.ad === a) || {}).f || null;
  const fiyat = (v) => v.k === 'tl' ? 1 : v.k === 'diger' ? elFiyat(v.ad) : (canliF(v.k, v.ayar) || {}).al || null;
  const fiyatAn = () => Fiyat.anahtar();
  const portfoy = c.bellekli(() => {
    const g = new Map();
    for (const b of [...belgeler()].sort((x, y) => x.tarih < y.tarih ? -1 : x.tarih > y.tarih ? 1 : x.yon === 'al' ? -1 : 1)) {
      const an = kimlik(b); if (!g.has(an)) g.set(an, {an, k: b.varlik, ayar: b.ayar || null, ham: b.ad, ad: ad(b.varlik, b.ad, b.ayar), m: 0, mal: 0, ger: 0, is: []});
      const v = g.get(an); v.is.push(b);
      if (b.yon === 'al') { v.m += b.miktar; v.mal += b.tutar; } else { const o = v.m ? v.mal / v.m : 0; v.ger += b.tutar - o * b.miktar; v.mal -= o * b.miktar; v.m -= b.miktar; }
      if (Math.abs(v.m) < 1e-6) { v.m = 0; v.mal = 0; }
    }
    const l = [...g.values()].map((v) => { const f = fiyat(v); return {...v, f, deger: f ? v.m * f : v.mal, kz: f ? v.m * f - v.mal : 0, oran: f && v.mal > 0 ? (v.m * f - v.mal) / v.mal : null}; });
    const acik = l.filter((v) => v.m > 0).sort((a, b) => b.deger - a.deger), bek = bekleyen(), top = (a, f) => a.reduce((x, y) => x + f(y), 0), bt = top(bek, (x) => x.tutar);
    const kz = top(acik, (v) => v.kz), mal = top(acik.filter((v) => v.f), (v) => v.mal);
    return {acik, tum: l, bek, bt, deger: top(acik, (v) => v.deger), maliyet: top(acik, (v) => v.mal), kz, oran: mal > 0 ? kz / mal : null, ger: top(l, (v) => v.ger), fiyatsiz: acik.filter((v) => !v.f)};
  }, fiyatAn);
  const bosMu = (p) => !p.acik.length && !p.tum.length;

  // ---------- Üst alan ----------
  let anahtar = '', degerler = '';
  const saat = () => { const d = Fiyat.durum(); if (d.suruyor && !d.son) return 'Fiyatlar alınıyor'; if (!d.son) return 'Fiyat alınamadı'; const [g, z] = d.son.t.split(' '); return `${g === bugun() ? '' : gunAd(g) + ' '}${z.slice(0, 5)}`; };
  const canli = () => Fiyat.yeni();
  // Toplam kâr/zarar kartı: halka, sayaç ve maliyet çubuğu. Fiyat değişince yerinde güncellenir.
  let kart = null;
  function kzKart(p) {
    const C = 2 * Math.PI * 25, ilk = !kart;
    if (ilk) {
      const halka = s('circle', {cx: 31, cy: 31, r: 25, class: 'kh', 'stroke-dasharray': `0 ${C}`}), oran = h('b', {}), bas = h('span', {class: 'kt'}), tutar = h('b', {class: 'kn'}), m = h('i', {class: 'km'}), f = h('i', {class: 'kf'}), sol = h('span', {}), sag = h('span', {}), ger = h('span', {class: 'kg'});
      kart = {halka, oran, bas, tutar, m, f, sol, sag, ger, su: 0, hedef: null, el: h('div', {class: 'kzk', role: 'group'}, h('div', {class: 'kr_', 'aria-hidden': 'true'}, s('svg', {viewBox: '0 0 62 62'}, s('circle', {cx: 31, cy: 31, r: 25, class: 'kz0'}), halka), oran), h('div', {class: 'ko'}, bas, tutar), h('div', {class: 'kc'}, m, f), h('div', {class: 'ka'}, sol, sag), ger)};
    }
    const k = kart, z = p.kz, art = Math.round(z) >= 0, enb = Math.max(p.maliyet, p.deger, 1), az = Math.min(p.maliyet, p.deger), im = (n) => `${Math.round(n) >= 0 ? '+' : '−'}${tl(Math.abs(n))}`, hedef = Math.round(z);
    k.el.setAttribute('aria-label', `Toplam ${art ? 'kâr' : 'zarar'} ${tl(Math.abs(z))} TL, ${yuz(Math.abs(p.oran))}. Maliyet ${tl(p.maliyet)} TL, bugünkü değer ${tl(p.deger)} TL.`);
    k.el.classList.toggle('eksi', !art); k.bas.textContent = art ? 'Toplam kâr' : 'Toplam zarar'; k.oran.textContent = yuz(Math.abs(p.oran));
    k.sol.replaceChildren('Maliyet ', h('b', {}, tl(p.maliyet))); k.sag.replaceChildren('Bugün ', h('b', {}, tl(p.deger)));
    k.ger.hidden = !p.ger; if (p.ger) k.ger.replaceChildren('Satışlardan gerçekleşen ', h('b', {}, `${im(p.ger)} TL`));
    const yerles = () => { k.halka.setAttribute('stroke-dasharray', `${Math.max(0.02, Math.min(1, Math.abs(p.oran))) * C} ${C}`); k.m.style.width = az / enb * 100 + '%'; k.f.style.width = (enb - az) / enb * 100 + '%'; };
    const yaz = (n) => { k.su = n; if (k.tutar.firstChild) k.tutar.firstChild.nodeValue = im(n); else k.tutar.append(im(n), h('small', {}, ' TL')); };
    if (AZ) { yaz(z); yerles(); k.hedef = hedef; return k.el; }
    if (ilk) { yaz(0); requestAnimationFrame(() => requestAnimationFrame(yerles)); setTimeout(yerles, 120); } else yerles();
    if (k.hedef !== hedef) {
      const bas = k.su, t0 = performance.now() + (ilk ? 80 : 0), sure = ilk ? 650 : 500; k.hedef = hedef;
      if (!ilk) { k.el.classList.remove('par'); void k.el.offsetWidth; k.el.classList.add('par'); }
      const don = (t) => { if (kart !== k || k.hedef !== hedef) return; const q = Math.max(0, Math.min(1, (t - t0) / sure)); yaz(bas + (z - bas) * (1 - (1 - q) ** 4)); if (q < 1) requestAnimationFrame(don); };
      requestAnimationFrame(don); setTimeout(() => { if (kart === k && k.hedef === hedef) yaz(z); }, sure + 500);
    }
    return k.el;
  }
  const saatYazi = () => [h('i', {class: 'nok' + (canli() ? ' ac' : '')}), canli() ? `Canlı fiyat, ${saat()}` : Fiyat.durum().son ? `Son fiyat ${saat()}` : saat()];
  const fyt = (n) => c.ham(n, n < 1000 ? 2 : 0), degis = (f) => f.deg == null ? '' : `${f.deg >= 0 ? '+' : '−'}%${c.ham(Math.abs(f.deg), 2)}`;
  // Favori fiyat şeridi. Kutular yerinde güncellenir; kaydırma konumu korunur, değişen fiyat kısa süre renklenir.
  let serit = {an: null, l: new Map()};
  function seritCiz() {
    const e = $('#favori'), l = favF().filter((k) => Fiyat.al(k)), an = l.join(); e.hidden = !l.length; if (!l.length) { serit = {an: null, l: new Map()}; return; }
    if (an !== serit.an) {
      serit = {an, l: new Map()};
      e.replaceChildren(...l.map((k) => { const y = {de: h('em', {}), al: h('b', {}), sat: h('b', {}), son: null}; y.el = h('button', {type: 'button', class: 'fyk', onclick: () => fiyatAc(k)}, h('span', {class: 'fya'}, h('i', {st: {background: renk(k)}}), V[k][0], y.de), h('span', {}, h('small', {}, 'Alış'), y.al), h('span', {}, h('small', {}, 'Satış'), y.sat)); serit.l.set(k, y); return y.el; }),
        h('button', {type: 'button', class: 'fyk fyd', 'aria-label': 'Favori fiyatları düzenle', onclick: () => favFiyatAc()}, ik(IK.yildiz), 'Düzenle'));
    }
    for (const [k, y] of serit.l) {
      const f = Fiyat.al(k); y.el.firstChild.firstChild.style.background = renk(k); y.al.textContent = fyt(f.al); y.sat.textContent = fyt(f.sat); y.de.textContent = degis(f); y.de.className = f.deg == null ? '' : yon(f.deg);
      y.el.setAttribute('aria-label', `${V[k][0]}, alış ${fyt(f.al)} TL, satış ${fyt(f.sat)} TL${f.deg == null ? '' : `, günlük değişim ${degis(f)}`}`);
      if (y.son != null && y.son !== f.al && !AZ) { y.el.classList.remove('yuks', 'dus_'); void y.el.offsetWidth; y.el.classList.add(f.al > y.son ? 'yuks' : 'dus_'); } y.son = f.al;
    }
  }
  function favDegis(k) {
    const l = favF(), var_ = l.includes(k); if (!var_ && l.length >= 8) { tost('En fazla 8 favori fiyat seçilebilir.'); return false; }
    kaydet('ayarlar', {...ayarlar(), favoriFiyat: var_ ? l.filter((x) => x !== k) : [...l, k]}); tost(`${V[k][0]} ${var_ ? 'favorilerden çıkarıldı' : 'favorilere eklendi'}.`); return true;
  }
  function fiyatAc(k) {
    const f = Fiyat.al(k), v = favF().includes(k); if (!f) return;
    pencere([h('h2', {}, V[k][0]), h('span', {}, `1 ${V[k][1]}, ${saatYazi()[1]}`)], [
      h('dl', {class: 'bil'}, [['Alış', `${c.ham(f.al, 2)} TL`], ['Satış', `${c.ham(f.sat, 2)} TL`], f.deg != null && ['Günlük değişim', degis(f), yon(f.deg)]].filter(Boolean).map(([a, y, r]) => h('div', {}, h('dt', {}, a), h('dd', {class: r || ''}, y)))),
      h('p', {class: 'mut kk'}, 'Alış, birikiminizi bozdururken; satış, yeni alım yaparken geçerli olan fiyattır.'),
      h('div', {class: 'cift'}, h('button', {class: 'dug sa', type: 'button', onclick: () => { if (favDegis(k)) kapat(); }}, ik(IK.yildiz), v ? 'Çıkar' : 'Favoriye ekle'), h('button', {class: 'dug', type: 'button', onclick: () => ekleAc(null, null, {varlik: k})}, 'Birikim ekle'))]);
  }
  function favFiyatAc(geri) {
    const kap = h('div', {class: 'hepsi'}), yz = h('p', {class: 'mut kk', role: 'status'});
    const yaz = () => { const l = favF(); yz.textContent = `${l.length}/8 seçildi. Seçilen fiyatlar Birikim ekranının en üstünde gösterilir.`; kap.replaceChildren(...FIYATLI.map((k) => { const f = Fiyat.al(k); return h('button', {type: 'button', class: 'kr', 'aria-pressed': String(l.includes(k)), st: {'--k': renk(k)}, onclick: () => { if (favDegis(k)) yaz(); }}, simge(k), h('span', {}, V[k][0], f && h('small', {class: 'mut kk', st: {display: 'block'}}, `${fyt(f.al)} TL`)), l.includes(k) && h('em', {'aria-hidden': 'true'}, '★')); })); };
    yaz(); pencere([h('h2', {}, 'Favori fiyatlar')], [yz, kap], null, typeof geri === 'function' ? geri : null);
  }
  function ust() {
    seritCiz();
    const p = portfoy(), bos = bosMu(p);
    $('#ayad').replaceChildren(h('span', {}, 'Toplam birikim'), h('small', {class: 'om', id: 'fsaat'}, saatYazi()));
    sayac(p.deger); $('#mb').hidden = true;
    if (bos || p.oran == null) { kart = null; $('#om').replaceChildren(bos ? 'Altın, döviz ve diğer birikimlerinizi ekleyin' : `Maliyet ${tl(p.maliyet)} TL${p.ger ? `. Satışlardan gerçekleşen ${fark(p.ger)}` : ''}`); }
    else { const e = kzKart(p); if (e.parentNode !== $('#om') || $('#om').childNodes.length > 1) $('#om').replaceChildren(e); }
    const an = [p.acik.map((v) => v.an + Math.round(v.deger / Math.max(1, p.deger) * 200)).join(), c.boy().W, c.boy().H].join('|');
    const dg = p.acik.map((v) => Math.round(v.deger)).join(), yeni = an !== anahtar || !$('#sahne .kul');
    // Yalnız fiyat değiştiyse külçeler düşme hareketi olmadan yenilenir.
    if (yeni || dg !== degerler) { anahtar = an; degerler = dg; const k = kulce(p); k.classList.toggle('sabit', !yeni); $('#sahne').replaceChildren(k); }
  }
  const sifirla = () => { anahtar = ''; kart = null; };
  // Külçe yığını: değeri büyük olan varlığın külçesi daha yüksektir.
  function kulce(p) {
    const {W, H} = c.boy(), X = Math.min(W - 40, 420), x0 = (W - X) / 2, egim = 16, ust_ = 13;
    let l = p.acik.map((v) => ({ad: v.ad, t: v.deger, r: renk(v.k), alt: `${mik(v.m)} ${bir(v.k, v.ayar)}`, git: () => varlikAc(v.an)}));
    l.sort((a, b) => b.t - a.t); if (l.length > 6) { const k = l.slice(5); l = [...l.slice(0, 5), {ad: `Diğer ${k.length} varlık`, t: k.reduce((a, x) => a + x.t, 0), r: Tema.s.varlik(12, '#9fc3bd'), alt: '', git: () => c.sekme('ozet')}]; }
    const svg = s('svg', {class: 'sv kul', role: 'group', 'aria-label': 'Birikim dağılımı'});
    if (!l.length) { [0, 1, 2].forEach((i) => svg.append(s('path', {d: `M${W / 2 - 70 + (i === 2 ? 0 : i ? 78 : -78)} ${H - 60 - (i === 2 ? 52 : 0)}l12-38h92l12 38z`, fill: 'var(--cam)', stroke: 'currentColor', opacity: 0.6, 'stroke-width': 2, 'stroke-dasharray': '5 6'}))); return svg; }
    const T = l.reduce((a, x) => a + x.t, 0), alan = H - 34, bos_ = 5, kul = alan - (l.length - 1) * bos_, enaz = Math.min(36, kul / l.length);
    // Her külçe okunabilir bir taban yükseklik alır, kalan yer değerle orantılı bölünür.
    const kalan = kul - l.length * enaz;
    let y = H - 8;
    l.forEach((x, i) => {
      const yk = Math.min(enaz + x.t / T * kalan, alan * 0.72), g = s('g', {class: 'kl', tabindex: 0, role: 'button', 'aria-label': `${x.ad}, ${tl(x.t)} TL`, onclick: x.git, onkeydown: (e) => { if (e.key === 'Enter') x.git(); }});
      y -= yk; const a = x0, b = x0 + X;
      const uy = yk > 54;
      g.append(s('path', {d: `M${a} ${y + yk}L${a + egim * 0.5} ${y + ust_}H${b - egim * 0.5}L${b} ${y + yk}Z`, fill: x.r}), s('path', {d: `M${a + egim * 0.5} ${y + ust_}L${a + egim * 1.6} ${y}H${b - egim * 1.6}L${b - egim * 0.5} ${y + ust_}Z`, fill: x.r}), s('path', {d: `M${a + egim * 0.5} ${y + ust_}L${a + egim * 1.6} ${y}H${b - egim * 1.6}L${b - egim * 0.5} ${y + ust_}Z`, fill: 'rgba(255,255,255,.42)'}),
        s('text', {x: a + 26, y: y + ust_ + (yk - ust_) / 2 + (uy ? -3 : 5), 'font-size': 16, 'font-weight': 800, fill: Tema.s.koyu}, x.ad.length > 20 ? x.ad.slice(0, 19) + '…' : x.ad), uy && s('text', {x: a + 26, y: y + ust_ + (yk - ust_) / 2 + 16, 'font-size': 14, 'font-weight': 600, fill: Tema.s.koyu}, x.alt),
        s('text', {x: b - 26, y: y + ust_ + (yk - ust_) / 2 + 5, 'font-size': 17, 'font-weight': 800, 'text-anchor': 'end', fill: Tema.s.koyu}, tl(x.t)));
      if (!AZ) g.style.animationDelay = i * 35 + 'ms'; svg.append(g); y -= bos_;
    });
    return svg;
  }

  // ---------- Bölümler ----------
  const varlikSatir = (v) => h('button', {class: 'sat', onclick: () => varlikAc(v.an)}, simge(v.k), h('span', {}, h('b', {}, v.ad), h('span', {class: 'mut kk'}, `${mik(v.m)} ${bir(v.k, v.ayar)}${v.f && v.k !== 'tl' ? ` × ${tl(v.f, 2)}` : ''}`)), h('span', {class: 'sag'}, h('b', {}, tl(v.deger)), v.k === 'tl' ? null : h('span', {class: 'kk ' + (v.f ? yon(v.kz) : 'mut')}, v.f ? fark(v.kz, v.oran) : v.k === 'taki' ? 'Maliyet değeri' : 'Fiyat girilmedi')));
  const bekSatir = (x) => h('button', {class: 'sat', onclick: () => ekleAc(x)}, simge('gram'), h('span', {}, h('b', {}, x.firma), h('span', {class: 'mut kk'}, `${tarihYil(x.tarih)}, kredi kartı`)), h('span', {class: 'sag'}, h('b', {}, tl(x.tutar)), h('span', {class: 'kk vur'}, 'Ekle')));
  const baslat = () => h('section', {class: 'bol', st: {gap: '16px'}}, h('h2', {}, 'Birikiminizi takip edin'), h('p', {class: 'mut'}, 'Altın, gümüş, döviz ve diğer yatırımlarınızı ekleyin. Güncel değerleri canlı fiyatlarla hesaplanır.'), h('button', {class: 'dug', onclick: () => ekleAc()}, ik(IK.arti), 'Birikim ekle'));
  function hedefKart(p) {
    const hd = ayarlar().hedef; if (!hd) return h('button', {class: 'dug sa', onclick: hedefAc}, 'Birikim hedefi belirle');
    const o = p.deger / hd.tutar;
    return h('button', {class: 'kutu hdf', onclick: hedefAc}, h('span', {st: {display: 'flex', 'justify-content': 'space-between', gap: '10px'}}, h('b', {}, hd.ad || 'Hedef'), h('b', {}, yuz(Math.min(1, o)))), h('span', {class: 'oku'}, h('i', {st: {width: Math.min(100, o * 100) + '%', background: Tema.s.grafik}})), h('span', {class: 'mut kk'}, o >= 1 ? 'Hedefe ulaşıldı.' : `${tl(hd.tutar)} TL hedefe ${tl(hd.tutar - p.deger)} TL kaldı.`));
  }
  // Ekstrede görülen altın alımı yalnızca önerilir: eklemek de yok saymak da kullanıcıya kalır, toplamı etkilemez.
  function oneri(p) {
    const b = p.bek; if (!b.length) return null; const tek = b.length === 1;
    return h('section', {class: 'kutu oner'}, h('b', {}, tek ? 'Kartla alınmış altın' : `Kartla alınmış ${b.length} altın`), h('span', {class: 'mut kk'}, `${tek ? `${gunAd(b[0].tarih)}, ` : ''}${tl(p.bt)} TL. Birikiminize eklemek isteğe bağlıdır, eklemezseniz yalnızca harcama olarak kalır.`),
      h('div', {class: 'cift'}, h('button', {class: 'dug sa', type: 'button', onclick: () => yokSay(b)}, 'Yok say'), h('button', {class: 'dug', type: 'button', onclick: () => tek ? ekleAc(b[0]) : bekleyenAc()}, 'Birikime ekle')));
  }
  async function yokSay(l) { for (const x of l) await kaydet(x.brk, {tip: 'birikimyok'}); tost(l.length === 1 ? 'Alım yok sayıldı.' : `${l.length} alım yok sayıldı.`, async () => { for (const x of l) await kaydet(x.brk, null); }); }
  const yoksay = () => [...D.belgeler].filter(([, b]) => b.tip === 'birikimyok').map(([id]) => id);
  function yoksayAc() {
    const l = yoksay(); if (!l.length) { c.ayarAc(); return; }
    pencere([h('h2', {}, 'Yok sayılan kart alımları')], [h('p', {class: 'mut kk'}, 'Geri alınan alım, Birikim bölümünde yeniden öneri olarak gösterilir.'), h('div', {}, l.map((id) => { const m = id.match(/^brk-(\d{4}-\d\d-\d\d)-(\d+)$/); return h('div', {class: 'lims'}, simge('gram'), h('span', {}, m ? tarihYil(m[1]) : 'Kart alımı', h('span', {class: 'mut kk', st: {display: 'block'}}, m ? `${tl(+m[2] / 100, 2)} TL` : '')), h('button', {class: 'dug sa kck', type: 'button', onclick: async () => { await kaydet(id, null); yoksayAc(); }}, 'Geri al')); }))], null, c.ayarAc);
  }
  // Onaylı silme: listelerden tek dokunuşla ulaşılır, ardından geri alınabilir.
  async function islemSil(d, sonra) {
    const kartli = d.id.startsWith('brk-');
    if (!await sor('Birikimden silinsin mi?', `${ad(d.varlik, d.ad, d.ayar)} ${d.yon === 'al' ? 'alışı' : 'satışı'}, ${mik(d.miktar)} ${bir(d.varlik, d.ayar)}, ${tl(d.tutar, 2)} TL.${kartli ? ' Harcama bölümündeki kart işlemi korunur.' : ''}`, 'Sil')) return false;
    const es = D.belgeler.get(d.id); await kaydet(d.id, kartli ? {tip: 'birikimyok'} : null); if (sonra) sonra(); tost('Birikim silindi.', async () => { await kaydet(d.id, es); if (sonra) sonra(); }); return true;
  }
  const silD = (d) => h('button', {class: 'yu silb', type: 'button', 'aria-label': `${ad(d.varlik, d.ad, d.ayar)}, ${gunAd(d.tarih)} işlemini sil`, onclick: () => islemSil(d, document.querySelector('#dlg[open] .kzl') ? kzAc : null)}, ik(IK.cop));
  async function varlikSil(v) {
    if (!await sor(`${v.ad} tamamen silinsin mi?`, `${v.is.length} işlem birikimden silinir. Kart işlemleri Harcama bölümünde korunur.`, 'Hepsini sil')) return;
    const es = v.is.map((x) => [x.id, D.belgeler.get(x.id)]); kapat(); for (const [id] of es) await kaydet(id, id.startsWith('brk-') ? {tip: 'birikimyok'} : null); tost(`${v.ad} silindi.`, async () => { for (const [id, b] of es) await kaydet(id, b); });
  }
  // Her alımın bugünkü değeriyle karşılaştırması
  let kzSira = 'tarih';
  const kzVeri = (p, sira) => p.tum.flatMap((v) => v.is.filter((x) => x.yon === 'al' && x.varlik !== 'tl').map((x) => { const g = v.f ? x.miktar * v.f : null; return {x, v, g, z: g == null ? null : g - x.tutar, satis: v.is.some((y) => y.yon === 'sat')}; })).sort((a, b) => sira === 'kar' ? (b.z ?? -1e15) - (a.z ?? -1e15) : a.x.tarih < b.x.tarih ? 1 : -1);
  const kzAcik = new Set(); // fiyat gelince ekran yeniden çizilir, açılan satır kapanmasın
  const kzSatir = ({x, v, g, z}, geri) => h('details', {class: 'kzd', open: kzAcik.has(x.id), ontoggle: (e) => { if (e.target.open) kzAcik.add(x.id); else kzAcik.delete(x.id); }}, h('summary', {}, simge(x.varlik), h('span', {}, h('b', {}, ad(x.varlik, x.ad, x.ayar)), h('span', {class: 'mut kk'}, `${x.tarih.slice(0, 4) === bugun().slice(0, 4) ? gunAd(x.tarih) : tarihYil(x.tarih)}, ${mik(x.miktar)} ${bir(x.varlik, x.ayar)}`)), z == null ? h('span', {class: 'mut kk'}, 'Fiyat yok') : h('b', {class: yon(z)}, `${z >= 0 ? '+' : '−'}${tl(Math.abs(z))}`), ik('M6 9l6 6 6-6')),
        h('dl', {class: 'bil'}, [['Maliyet', `${tl(x.tutar)} TL (${tl(x.tutar / x.miktar, 2)} / ${bir(x.varlik, x.ayar)})`], ['Bugünkü değer', g == null ? '–' : `${tl(g)} TL (${tl(v.f, 2)} / ${bir(x.varlik, x.ayar)})`], z != null && [z >= 0 ? 'Kâr' : 'Zarar', `${tl(Math.abs(z))} TL (${yuz(Math.abs(z / x.tutar))})`]].filter(Boolean).map(([a, y]) => h('div', {}, h('dt', {}, a), h('dd', {}, y)))),
        h('div', {class: 'cift'}, h('button', {type: 'button', class: 'dug sa', onclick: () => ekleAc(null, x)}, ik(IK.kalem), 'Düzenle'), h('button', {type: 'button', class: 'dug teh silk', onclick: () => islemSil(x, geri)}, ik(IK.cop), 'Sil')));
  // Portföy ekranında yalnızca son üç alım durur, tümü düğmeyle açılır.
  function kzOzet(p) {
    const l = kzVeri(p, 'tarih'); if (!l.length) return null;
    return h('section', {class: 'bol'}, h('h2', {}, l.length > 3 ? 'Son alımlar' : 'Alımlar'), h('div', {class: 'kzl'}, l.slice(0, 3).map((y) => kzSatir(y, null))), l.length > 3 && h('button', {class: 'dug sa', type: 'button', onclick: kzAc}, `Tüm alımları gör (${l.length})`));
  }
  function kzListe(p) {
    const l = kzVeri(p, kzSira); if (!l.length) return null;
    const o = l.filter((y) => y.z != null), tm = o.reduce((a, y) => a + y.x.tutar, 0), tg = o.reduce((a, y) => a + y.g, 0);
    return h('section', {class: 'bol'}, h('div', {class: 'hap duz'}, [['tarih', 'Yeniden eskiye'], ['kar', 'Kâra göre']].map(([k, a]) => h('button', {type: 'button', 'aria-pressed': String(kzSira === k), onclick: () => { kzSira = k; kzAc(); }}, a))),
      h('div', {class: 'kzl'}, l.map((y) => kzSatir(y, kzAc))),
      o.length > 1 && l.some((y) => y.satis) && h('div', {class: 'kutu kzt'}, h('span', {}, 'Alımların toplamı'), h('span', {}, `${tl(tm)} → ${tl(tg)} TL`), h('b', {class: yon(tg - tm)}, fark(tg - tm, (tg - tm) / tm))),
      l.some((y) => y.satis) && h('p', {class: 'mut kk'}, 'Bu listede alımlar, sonradan yapılan satışlar düşülmeden karşılaştırılır.'));
  }
  function kzAc() { const p = portfoy(), g = kzListe(p); if (!g) { kapat(); return; } pencere([h('h2', {}, 'Alımlar, kâr ve zarar'), h('span', {}, 'Ayrıntı için alıma dokunun')], g); }
  function portfoyB() {
    const p = portfoy(); if (bosMu(p)) return [oneri(p), baslat()];
    return [
      oneri(p),
      p.acik.length > 0 && h('section', {class: 'bol'}, h('h2', {}, 'Varlıklar'), h('div', {}, p.acik.map(varlikSatir)), p.fiyatsiz.length > 0 && h('p', {class: 'mut kk'}, 'Fiyatı bulunmayan varlıklar maliyet üzerinden gösterilir.')),
      c.degisim(p),
      c.gundem(p),
      kzOzet(p),
      hedefKart(p),
      p.oran != null && h('p', {class: 'mut kk'}, 'Değerleme alış fiyatıyla, yani bozdurma tutarı üzerinden yapılır. Alış ile satış fiyatı arasındaki fark nedeniyle yeni alımlar başlangıçta zararda görünebilir.'),
    ];
  }
  function islemB() {
    const p = portfoy(), l = [...belgeler()].sort((a, b) => a.tarih < b.tarih ? 1 : -1); if (!l.length) return [baslat()];
    const g = new Map(); l.forEach((x) => { const a = x.tarih.slice(0, 7); if (!g.has(a)) g.set(a, []); g.get(a).push(x); });
    return [...g].map(([a, r]) => h('section', {class: 'bol'}, h('h2', {}, ayAd(a)), h('div', {}, r.map((x) => h('div', {class: 'satw'}, h('button', {class: 'sat', onclick: () => ekleAc(null, x)}, simge(x.varlik), h('span', {}, h('b', {}, `${ad(x.varlik, x.ad, x.ayar)} ${x.yon === 'al' ? 'alışı' : 'satışı'}`), h('span', {class: 'mut kk'}, `${gunAd(x.tarih)}, ${mik(x.miktar)} ${bir(x.varlik, x.ayar)}${x.odeme === 'kart' ? ', kredi kartı' : ''}`)), h('span', {class: 'sag'}, h('b', {}, (x.yon === 'al' ? '' : '−') + tl(x.tutar)), h('span', {class: 'mut kk'}, x.varlik === 'tl' ? '' : `${tl(x.tutar / x.miktar, 2)} / ${bir(x.varlik, x.ayar)}`))), silD(x))))));
  }
  function piyasaB() {
    const d = Fiyat.durum(), dis = (u, y) => h('a', {class: 'dug sa', href: u, target: '_blank', rel: 'noopener noreferrer'}, y);
    const grup = (g) => h('section', {class: 'bol'}, h('h2', {}, g === 'Maden' ? 'Gümüş ve platin' : g), h('table', {class: 'fiy'}, h('thead', {}, h('tr', {}, ['Ürün', 'Alış', 'Satış', 'Gün'].map((x) => h('th', {scope: 'col'}, x)))), h('tbody', {}, Object.keys(V).filter((k) => V[k][4] === g && k !== 'taki').map((k) => { const f = Fiyat.al(k); const y = favF().includes(k); return f && h('tr', {}, h('th', {scope: 'row'}, h('button', {type: 'button', class: 'yld', 'aria-pressed': String(y), 'aria-label': `${V[k][0]}, ${y ? 'favorilerden çıkar' : 'favorilere ekle'}`, onclick: () => favDegis(k)}, ik(IK.yildiz), V[k][0])), h('td', {}, c.ham(f.al, f.al < 1000 ? 2 : 0)), h('td', {}, c.ham(f.sat, f.sat < 1000 ? 2 : 0)), h('td', {class: f.deg == null ? '' : yon(f.deg)}, f.deg == null ? '–' : `${f.deg >= 0 ? '+' : '−'}%${c.ham(Math.abs(f.deg), 2)}`)); }))));
    return [
      h('section', {class: 'kutu'}, h('b', {}, d.son ? `${canli() ? 'Canlı fiyat' : 'Son alınan fiyat'}: ${tarihYil(d.son.t.slice(0, 10))}, ${d.son.t.slice(11, 16)}` : 'Fiyat bilgisi yok'), h('span', {class: 'mut kk', role: 'status'}, d.hata ? 'Fiyat servisine ulaşılamadı. İnternet bağlantınızı kontrol edin.' : `Canlı kaynak: ${d.son ? d.son.kaynak : '–'}. Sayfa açıkken dakikada bir güncellenir.`), h('button', {class: 'dug', disabled: d.suruyor, onclick: () => { Fiyat.yenile(); ciz(); }}, ik(IK.yenile), d.suruyor ? 'Güncelleniyor' : 'Şimdi güncelle')),
      h('section', {class: 'bol'}, h('h2', {}, 'Fiyat türü'), h('div', {class: 'hap duz'}, [['kuyumcu', 'Kuyumcu'], ['serbest', 'Serbest piyasa']].map(([k, a]) => h('button', {type: 'button', 'aria-pressed': String(Fiyat.tur() === k), onclick: () => { Fiyat.turSec(k); ciz(); }}, a))),
        h('p', {class: 'mut kk'}, Fiyat.tur() === 'kuyumcu' ? `Altın ve gümüş, Altınkaynak’ın ${gunAd(Fiyat.kuyumcu().t.slice(0, 10))} ${Fiyat.kuyumcu().t.slice(11, 16)} fiyatları canlı gram altın değişimiyle güncellenerek hesaplanır. Kuyumcudan kuyumcuya küçük farklar olabilir.` : 'Ons ve dolar üzerinden oluşan spot fiyat. Kuyumcuda geçerli alış ve satış fiyatından farklıdır.')),
      d.son && h('p', {class: 'mut kk'}, 'Yıldıza dokunduğunuz fiyatlar Birikim ekranının en üstünde gösterilir.'),
      d.son && grup('Altın'), d.son && grup('Maden'), d.son && grup('Döviz'),
      h('section', {class: 'bol'}, h('h2', {}, 'Kuyumcu fiyatları'), h('p', {class: 'mut kk'}, 'Karşılaştırma için sağlayıcıların kendi ekranları. Fiyatlar kuyumcuya göre değişebilir; işlem öncesi teyit edin.'), h('div', {class: 'cift'}, dis('https://www.haremaltin.com/', 'Harem Altın'), dis('https://www.altinkaynak.com/canli-kurlar/altin', 'Altınkaynak'))),
    ];
  }
  function gelisimB() {
    const p = portfoy(); if (bosMu(p)) return [baslat()];
    const gc = (D.belgeler.get('gecmis') || {}).gunler || [], ay = bugun().slice(0, 7), l = Array.from({length: 6}, (_, i) => { const a = ekleAy(ay, i - 5); return {a, t: belgeler().filter((b) => b.tarih.startsWith(a)).reduce((x, b) => x + (b.yon === 'al' ? b.tutar : -b.tutar), 0)}; });
    const enb = Math.max(1, ...l.map((x) => Math.abs(x.t))), bu = l[5].t;
    return [
      h('section', {class: 'bol'}, h('h2', {}, 'Portföy değeri'), gc.length > 1 ? cizgi(gc) : h('p', {class: 'mut'}, 'Değer her gün bir kez kaydedilir. Grafik, ikinci günden itibaren burada görüntülenir.')),
      h('section', {class: 'bol'}, h('h2', {}, 'Aylık birikim'), h('p', {class: 'mut'}, `${ayAd(ay)}: ${tl(bu)} TL.`), h('div', {class: 'kutu'}, h('div', {class: 'tak', st: {width: '100%'}}, l.map((x) => h('div', {}, h('b', {}, x.t ? c.kisa(Math.abs(x.t)) : '–'), h('u', {}, h('i', {st: {'--h': Math.max(3, Math.abs(x.t) / enb * 92) + 'px', background: x.t < 0 ? 'var(--bad)' : Tema.s.grafik}})), AYLAR[+x.a.slice(5) - 1].slice(0, 3)))))),
      h('section', {class: 'bol'}, h('h2', {}, 'Hedef'), hedefKart(p)),
    ];
  }
  function cizgi(g) {
    const W = Math.min(560, $('#ic').clientWidth) - 32, H = 180, son = g.slice(-90), hep = son.flatMap((x) => [x.d, x.m]), en = Math.min(...hep) * 0.98, ey = Math.max(...hep) * 1.02 || 1, X = (i) => 6 + i / (son.length - 1) * (W - 12), Y = (n) => H - 26 - (n - en) / (ey - en || 1) * (H - 44);
    const yol = (k) => son.map((x, i) => (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(x[k]).toFixed(1)).join(''), n = s('circle', {r: 7, fill: Tema.s.grafik, stroke: 'var(--bg)', 'stroke-width': 3, cx: X(son.length - 1), cy: Y(son[son.length - 1].d)}), yz = h('p', {class: 'mut', role: 'status'}, 'Ayrıntı için grafiğe dokunun. Kesikli çizgi maliyeti gösterir.');
    const svg = s('svg', {id: 'cizgi', viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': `Portföy değeri ${tl(son[0].d)} TL’den ${tl(son[son.length - 1].d)} TL’ye`}, s('path', {d: yol('d') + `L${X(son.length - 1)} ${H - 26}L6 ${H - 26}Z`, fill: Tema.s.grafik, opacity: 0.18}), s('path', {d: yol('m'), fill: 'none', stroke: 'currentColor', 'stroke-width': 2, 'stroke-dasharray': '4 6', opacity: 0.55}), s('path', {d: yol('d'), fill: 'none', stroke: Tema.s.grafik, 'stroke-width': 4, 'stroke-linejoin': 'round'}), n, s('text', {x: 6, y: H - 6, 'font-size': 13, fill: 'currentColor'}, gunAd(son[0].t)), s('text', {x: W - 6, y: H - 6, 'font-size': 13, 'text-anchor': 'end', fill: 'currentColor'}, gunAd(son[son.length - 1].t)));
    const gez = (e) => { const b = svg.getBoundingClientRect(), i = Math.max(0, Math.min(son.length - 1, Math.round(((e.clientX - b.left) / b.width * W - 6) / (W - 12) * (son.length - 1)))); n.setAttribute('cx', X(i)); n.setAttribute('cy', Y(son[i].d)); yz.textContent = `${tarihYil(son[i].t)}: değer ${tl(son[i].d)} TL, maliyet ${tl(son[i].m)} TL`; };
    svg.addEventListener('pointerdown', gez); svg.addEventListener('pointermove', gez); return h('div', {class: 'bol'}, yz, svg);
  }

  // ---------- Pencereler ----------
  function bekleyenAc() { const b = bekleyen(); if (!b.length) { kapat(); return; } pencere([h('h2', {}, 'Kartla alınmış altınlar'), h('span', {}, 'Kredi kartı ekstresinden alındı')], [h('p', {class: 'mut'}, 'Eklemek istediğinizi seçin. Eklenmeyen alımlar yalnızca harcama olarak kalır.'), h('div', {}, b.map(bekSatir)), h('button', {class: 'dug sa', type: 'button', onclick: () => { kapat(); yokSay(b); }}, 'Tümünü yok say')]); }
  function varlikAc(an) {
    const v = portfoy().tum.find((x) => x.an === an); if (!v) { kapat(); return; }
    const f = canliF(v.k, v.ayar), gi = h('input', {id: 'bElF', inputmode: 'decimal', placeholder: '0,00', value: v.f && v.k === 'diger' ? c.ham(v.f, 2) : ''});
    pencere([h('h2', {}, v.ad), h('span', {}, `${mik(v.m)} ${bir(v.k, v.ayar)}`), h('span', {class: 'bu'}, tl(v.deger, 2) + ' TL')], [
      v.k !== 'tl' && v.f && v.m > 0 && h('p', {class: 'kz ' + yon(v.kz)}, h('b', {}, `${v.kz >= 0 ? 'Kâr' : 'Zarar'}: ${fark(v.kz, v.oran).slice(1)}`)),
      h('dl', {class: 'bil'}, [['Maliyet', tl(v.mal, 2) + ' TL'], v.m > 0 && v.k !== 'tl' && ['Ortalama alış', `${tl(v.mal / v.m, 2)} TL`], f && ['Güncel alış fiyatı', `${tl(f.al, 2)} TL`], f && ['Güncel satış fiyatı', `${tl(f.sat, 2)} TL`], v.ger !== 0 && ['Gerçekleşen kâr / zarar', fark(v.ger), yon(v.ger)]].filter(Boolean).map(([a, y, k]) => h('div', {}, h('dt', {}, a), h('dd', {class: k || ''}, y)))),
      v.k === 'taki' && h('p', {class: 'mut kk'}, v.ayar ? 'Değer, takının ağırlığı ve ayarına göre altın olarak hesaplanır. İşçilik ve taş bedeli bozdurma değerine dahil değildir.' : 'Ağırlık ve ayar girilmediği için maliyetiyle gösterilir. Hesaplanması için işlemi düzenleyin.'),
      v.k === 'diger' && h('form', {class: 'kutu', onsubmit: async (e) => { e.preventDefault(); const n = para(gi.value, 4); await kaydet('ayarlar', {...ayarlar(), elFiyat: [...(ayarlar().elFiyat || []).filter((x) => x.ad !== v.ad), ...(n ? [{ad: v.ad, f: n, t: bugun()}] : [])]}); varlikAc(an); tost('Fiyat güncellendi.'); }}, h('label', {class: 'al'}, 'Güncel birim fiyat (TL)', gi), h('span', {class: 'mut kk'}, 'Bu varlık için canlı fiyat bulunmaz, elle güncellenir.'), h('button', {class: 'dug'}, 'Fiyatı kaydet')),
      h('div', {class: 'cift'}, h('button', {class: 'dug', onclick: () => ekleAc(null, null, {varlik: v.k, ad: adli(v.k) ? v.ham : '', ayar: v.ayar, yon: 'al'})}, 'Alış ekle'), v.m > 0 && h('button', {class: 'dug sa', onclick: () => ekleAc(null, null, {varlik: v.k, ad: adli(v.k) ? v.ham : '', ayar: v.ayar, yon: 'sat'})}, 'Satış ekle')),
      h('section', {class: 'bol'}, h('h2', {}, 'İşlemler'), h('div', {class: 'zam', st: {'--k': renk(v.k)}}, [...v.is].reverse().map((x) => h('div', {}, h('span', {}, `${x.yon === 'al' ? 'Alış' : 'Satış'}, ${mik(x.miktar)} ${bir(x.varlik, x.ayar)}`, h('span', {class: 'mut kk', st: {display: 'block'}}, tarihYil(x.tarih))), h('b', {}, tl(x.tutar, 2)), h('button', {class: 'yu', 'aria-label': 'İşlemi düzenle', onclick: () => ekleAc(null, x)}, ik(IK.kalem))))),
      h('button', {class: 'dug teh', type: 'button', onclick: () => varlikSil(v)}, ik(IK.cop), 'Varlığı tamamen sil')),
    ], 'kuyum');
  }
  function hedefAc(geri) {
    if (typeof geri !== 'function') geri = null;
    const hd = ayarlar().hedef, a = h('input', {id: 'hAd', placeholder: 'Örn. Araç peşinatı', autocomplete: 'off', value: hd ? hd.ad : ''}), t = h('input', {class: 'byk', id: 'hTutar', inputmode: 'numeric', placeholder: '0', value: hd ? c.ham(hd.tutar) : ''}), uy = hataP();
    const yaz = async (x) => { const {hedef, ...o} = ayarlar(); await kaydet('ayarlar', x ? {...o, hedef: x} : o); if (geri) geri(); else kapat(); tost(x ? 'Hedef kaydedildi.' : 'Hedef kaldırıldı.'); };
    pencere([h('h2', {}, 'Birikim hedefi')], h('form', {class: 'bol', st: {gap: '16px'}, novalidate: true, onsubmit: (e) => { e.preventDefault(); const n = para(t.value); if (goster(uy, n ? '' : 'Hedef tutarını girin.')) return; yaz({ad: a.value.trim(), tutar: n}); }}, h('label', {class: 'al'}, 'Hedef adı', a), h('label', {class: 'al'}, 'Hedef tutar (TL)', t), uy, h('button', {class: 'dug'}, 'Kaydet'), hd && h('button', {class: 'dug teh', type: 'button', onclick: () => yaz(null)}, 'Hedefi kaldır')), null, geri);
  }
  // bek: ekstreden gelen alım, d: düzenlenen işlem, on: ön seçim
  function ekleAc(bek, d, on) {
    const kartli = bek || (d && d.id.startsWith('brk-')), kay = d || on || {}; let v = kay.varlik || null, yn = kay.yon || 'al', ay = kay.varlik === 'taki' ? kay.ayar || null : 22, od = kartli ? 'kart' : kay.odeme || 'nakit', son = d || bek ? 'toplam' : 'birim';
    const uy = hataP(), oz = h('p', {class: 'mut kk', role: 'status'});
    const mi = h('input', {class: 'byk', id: 'bMiktar', inputmode: 'decimal', autocomplete: 'off', placeholder: '0', value: d && !(d.varlik === 'taki' && !d.ayar) ? mik(d.miktar) : ''}), tu = h('input', {class: 'byk', id: 'bTutar', inputmode: 'decimal', autocomplete: 'off', placeholder: '0,00', value: d || bek ? c.ham((d || bek).tutar, 2) : ''}), ta = tarihK('bTarih', d ? d.tarih : bek ? bek.tarih : bugun()), no = h('input', {id: 'bNot', autocomplete: 'off', placeholder: 'İsteğe bağlı', value: d ? d.not || '' : ''}), an = h('input', {id: 'bAd', autocomplete: 'off', placeholder: 'Örn. Hisse, fon veya kripto adı', value: kay.ad || ''}), anB = h('span', {}), anL = h('label', {class: 'al'}, anB, an);
    ta.readOnly = !!kartli;
    const bf = h('input', {class: 'byk', id: 'bBirim', inputmode: 'decimal', autocomplete: 'off', placeholder: '0,00', value: d ? c.ham(d.tutar / d.miktar, 2) : ''}), bfS = h('span', {}), bfL = h('label', {class: 'al'}, bfS, bf);
    const miL = h('label', {class: 'al'}, h('span', {}, 'Miktar'), mi), tuS = h('span', {}), dol = h('button', {class: 'dug sa', type: 'button', onclick: () => { const f = birim(); if (!f) return; bf.value = c.ham(f, 2); son = 'birim'; hesap(); }}, 'Güncel fiyatı kullan');
    const birim = () => { const f = v && canliF(v, ay); return f ? (yn === 'al' ? f.sat : f.al) : null; };
    // Birim maliyet ve toplam birbirine bağlıdır: en son hangisi yazıldıysa o sabit kalır, diğeri hesaplanır.
    function hesap() {
      const n = para(mi.value, 4), f = birim(), agirliksiz = v === 'taki' && !mi.value.trim(), b_ = agirliksiz ? 'adet' : v ? V[v][1] : 'adet', al_ = yn === 'al';
      anL.hidden = !adli(v); tkL.hidden = ayL.hidden = v !== 'taki'; anB.textContent = v === 'taki' ? 'Takı adı' : 'Yatırım adı'; an.placeholder = v === 'taki' ? 'Örn. Burma bilezik' : 'Örn. Hisse, fon veya kripto adı';
      miL.firstChild.textContent = v === 'taki' ? 'Ağırlık (gr), bilinmiyorsa boş bırakın' : v ? `Miktar (${V[v][1]})` : 'Miktar';
      bfS.textContent = `${{gr: 'Gram', adet: 'Adet', TL: 'Birim'}[b_] || `1 ${b_}`} başına ${al_ ? 'maliyet' : 'satış fiyatı'} (TL)`; tuS.textContent = al_ ? 'Toplam maliyet (TL)' : 'Toplam satış tutarı (TL)';
      const k = agirliksiz ? 1 : n, b = para(bf.value, 4);
      if (v === 'tl') { if (n) tu.value = c.ham(n, 2); } else if (k && son === 'birim' && b) tu.value = c.ham(k * b, 2); else if (k && son === 'toplam' && para(tu.value)) bf.value = c.ham(para(tu.value) / k, 2);
      bfL.hidden = v === 'tl'; dol.hidden = !f || v === 'tl'; if (f) dol.textContent = `Güncel fiyatı kullan (${c.ham(f, 2)} TL)`;
      const t = para(tu.value), deg = v && canliF(v, ay); oz.replaceChildren();
      if (al_ && k && t && deg && !agirliksiz && v !== 'tl') { const g = k * deg.al, z = g - t; oz.replaceChildren(h('span', {}, `Bugünkü değeri ${tl(g, 2)} TL. `), h('b', {class: yon(z)}, `${z >= 0 ? 'Kâr' : 'Zarar'} ${fark(z, z / t).slice(1)}`)); }
    }
    mi.addEventListener('input', () => hesap()); an.addEventListener('input', () => tkL.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.textContent === an.value.trim())))); tu.addEventListener('input', () => { son = 'toplam'; hesap(); }); bf.addEventListener('input', () => { son = 'birim'; hesap(); });
    const hap = (l, sec, git) => { const k = h('div', {class: 'hap duz'}, l.map(([x, y]) => h('button', {type: 'button', 'aria-pressed': String(x === sec), onclick: (e) => { k.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === e.currentTarget))); git(x); hesap(); }}, y))); return k; };
    const tkL = h('div', {class: 'al'}, 'Takı türü', hap(TAKI.map((x) => [x, x]), kay.ad, (x) => { an.value = x; })), ayL = h('div', {class: 'al'}, 'Ayar', hap([22, 18, 14, 24].map((x) => [x, `${x} ayar`]), ay || 22, (x) => { ay = x; }));
    const odL = h('div', {class: 'al'}, 'Ödeme yöntemi', hap([['nakit', 'Nakit veya banka'], ['kart', 'Kredi kartı']], od, (x) => { od = x; odN.hidden = x !== 'kart'; })), odN = h('p', {class: 'mut kk', hidden: od !== 'kart'}, 'Bu alım Harcama bölümüne de eklenir. Ekstre yüklendiğinde aynı işlem ikinci kez sayılmaz.');
    const sc = secici(Object.keys(V).filter((k) => k !== 'diger' || !bek).map((k) => ({k, ad: V[k][0], renk: renk(k), ikon: h('span', {class: 'vs'}, V[k][2]), grup: V[k][4]})), bek ? ['gram', 'ceyrek', 'yarim', 'tam', 'bilezik', 'taki'] : FAV, v, (k) => { v = k; if (k === 'taki' && !ay) ay = 22; hesap(); }, 'Tüm varlıklar');
    const sil = async () => { if (bek) { kapat(); await yokSay([bek]); } else if (await islemSil(d)) kapat(); };
    pencere([h('h2', {}, bek ? 'Birikime ekle' : d ? 'İşlemi düzenle' : 'Birikim ekle'), bek && h('span', {}, `${bek.firma}, ${tarihYil(bek.tarih)}`)], h('form', {class: 'bol', st: {gap: '18px'}, novalidate: true, onsubmit: async (e) => {
      e.preventDefault(); let n = para(mi.value, 4); const bosT = v === 'taki' && !mi.value.trim(), t = para(tu.value), a = adli(v) ? an.value.trim() : '', yay = v === 'taki' && !bosT ? ay || 22 : null, an_ = v && kimlik({varlik: v, ad: a, ayar: yay}); if (bosT) n = 1;
      const el = v && yn === 'sat' ? (portfoy().tum.find((x) => x.an === an_) || {m: 0}).m + (d && d.yon === 'sat' && kimlik(d) === an_ ? d.miktar : 0) : 0;
      if (goster(uy, !v ? 'Varlık türünü seçin.' : v === 'diger' && !a ? 'Yatırım adını girin.' : v === 'taki' && !a ? 'Takı türünü seçin veya adını yazın.' : !n ? (v === 'taki' ? 'Geçerli bir ağırlık girin veya boş bırakın.' : 'Miktar girin.') : !t ? 'Birim maliyeti veya toplam maliyeti girin.' : !ta.value || !ta.validity.valid ? 'Geçerli bir tarih seçin.' : ta.value > bugun() ? 'İşlem tarihi bugünden sonra olamaz.' : yn === 'sat' && n > el + 1e-6 ? `Satış miktarı eldeki miktarı aşıyor. Eldeki: ${mik(el)} ${bir(v, yay)}.` : '')) return;
      const id = bek ? bek.brk : d ? d.id : 'br-' + Date.now().toString(36);
      if (await kaydet(id, {tip: 'birikim', varlik: v, ad: a, ...(yay ? {ayar: yay} : {}), yon: yn, miktar: n, tutar: t, tarih: ta.value, odeme: yn === 'al' ? od : 'nakit', firma: bek ? bek.firma : d ? d.firma || '' : '', not: no.value.trim()})) { G.mod = 'birikim'; kapat(); ciz(true); tost(od === 'kart' && yn === 'al' && !kartli ? `Birikime ve ${ayAd(c.kartDonem(ta.value))} harcamasına eklendi.` : 'Birikim kaydedildi.'); }
    }}, !kartli && hap([['al', 'Alış'], ['sat', 'Satış']], yn, (x) => { yn = x; odL.hidden = x !== 'al'; odN.hidden = x !== 'al' || od !== 'kart'; }), h('div', {class: 'al'}, 'Varlık', sc), tkL, anL, ayL, miL, h('div', {class: 'bol'}, bfL, dol), h('div', {class: 'bol'}, h('label', {class: 'al'}, tuS, tu), oz), h('label', {class: 'al'}, 'Tarih', ta), !kartli && odL, !kartli && odN, h('label', {class: 'al'}, 'Not', no), uy, h('div', {class: 'cift'}, h('button', {class: 'dug sa', type: 'button', onclick: kapat}, 'Vazgeç'), h('button', {class: 'dug', type: 'submit'}, 'Kaydet')), (d || bek) && h('button', {class: 'dug teh', type: 'button', onclick: sil}, bek ? 'Yok say, birikime ekleme' : 'Birikimden sil')));
    odL.hidden = yn !== 'al'; hesap();
  }

  // ---------- Fiyat akışı ve günlük değer kaydı ----------
  // Aynı fiyatlar yeniden geldiyse yalnız saat yazısı değişir; ekran baştan çizilmez.
  let cizilenF = '';
  addEventListener('fiyat', () => c.sakin(() => {
    if (D.hazir && canli()) {
      const p = portfoy(), g = (D.belgeler.get('gecmis') || {}).gunler || [], b = bugun(), x = g[g.length - 1], y = {t: b, d: Math.round(p.deger), m: Math.round(p.maliyet)};
      if (p.deger > 0 && (!x || x.t !== b || Math.abs(x.d - y.d) > Math.max(20, x.d * 0.001) || x.m !== y.m)) kaydet('gecmis', {tip: 'gecmis', gunler: [...g.filter((q) => q.t !== b), y].slice(-730)}, true);
    }
    const f = JSON.stringify([(Fiyat.durum().son || {}).v || null, Fiyat.tur(), Fiyat.kuyumcu().t]), ayni = f === cizilenF; cizilenF = f; if (G.mod !== 'birikim') return;
    if (ayni && G.sekme !== 'firma' && $('#fsaat')) $('#fsaat').replaceChildren(...saatYazi()); else ciz();
  }));
  const gerek = () => { const d = Fiyat.durum().son; if (!document.hidden && G.mod === 'birikim' && (!d || Date.now() - d.alindi > 55000)) Fiyat.yenile(); };
  setInterval(gerek, 15000); document.addEventListener('visibilitychange', gerek); for (const o of ['pageshow', 'focus', 'online']) addEventListener(o, gerek);

  return {ust, sifirla, gerek, panel: () => ({ozet: portfoyB, gun: islemB, firma: piyasaB, aylar: gelisimB}[G.sekme] || portfoyB)(), ekleAc: () => ekleAc(), hedefAc, favF, favFiyatAc, yoksay, yoksayAc, kartHarcama, portfoy, ALTIN, V};
};
