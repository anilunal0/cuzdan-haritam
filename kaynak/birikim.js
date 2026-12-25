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
    ajda: ['Ajda bilezik', 'gr', 'Aj', '#ffd46a', 'Altın'], has: ['Has altın', 'gr', 'H', '#ffcb3d', 'Altın'], besli: ['Beşli altın', 'adet', '5', '#eda13c', 'Altın'], hamit: ['Hamit altını', 'adet', 'Ha', '#e3923c', 'Altın'],
  };
  // Listelerde altınlar bir arada dursun; içeride kod sırası (temadaki renk sırası) değişmez.
  const SIRALI = Object.keys(V).filter((k) => V[k][4] === 'Altın' && k !== 'taki').concat('taki', Object.keys(V).filter((k) => V[k][4] !== 'Altın'));
  const FAV = ['gram', 'ceyrek', 'bilezik', 'usd'], FIYATLI = SIRALI.filter((k) => !['taki', 'tl', 'diger'].includes(k));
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
  const saatYazi = () => [h('i', {class: 'nok' + (canli() ? ' ac' : '')}), canli() ? `${Fiyat.dogrudan() ? 'Canlı fiyat' : 'Yaklaşık fiyat'}, ${saat()}` : Fiyat.durum().son ? `Son fiyat ${saat()}` : saat()];
  const fyt = (n) => c.ham(n, n < 1000 ? 2 : 0), degis = (f) => f.deg == null ? '' : `${f.deg >= 0 ? '+' : '−'}%${c.ham(Math.abs(f.deg), 2)}`;
  // Küçük yenile düğmesi: fiyat gelene kadar simge döner, sonuç kısaca bildirilir.
  let taze = false;
  async function tazele() {
    if (taze) return; taze = true; $('#ayad').classList.add('don'); const t0 = Date.now(), ol = await Fiyat.yenile(); await new Promise((o) => setTimeout(o, Math.max(0, 500 - Date.now() + t0)));
    taze = false; $('#ayad').classList.remove('don'); tost(ol ? 'Fiyatlar güncel.' : 'Fiyatlara ulaşılamadı. İnternet bağlantınızı kontrol edin.');
  }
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
  const NOT = {ajda: '22 ayar bileziğin gram fiyatıdır. Kuyumcu, satarken işçilik ekleyebilir.', bilezik: 'Gram fiyatıdır. Kuyumcu, satarken işçilik ekleyebilir.', platin: 'Kuyumcu fiyatı yayımlanmıyor, serbest piyasa fiyatı gösterilir.'};
  // Kaynak karşılaştırması. Güncelliği doğrulanamayan kaynağın eski fiyatı gösterilmez, yerine durumu yazılır; pencere açıkken yeni veriyle yenilenir.
  const KDR = {bekle: 'Okunuyor', yok: 'Veri alınamadı', eski: 'Güncel veri alınamadı', ayri: 'Diğerleriyle uyuşmuyor'};
  function kiyas(k) {
    const g = h('tbody'), yaz = () => g.replaceChildren(...Fiyat.kaynaklar(k).map(([a, d, z, x]) => h('tr', {}, h('th', {scope: 'row'}, a, z && h('small', {}, z)), d === 'ok' ? [h('td', {}, fyt(x.al)), h('td', {}, fyt(x.sat))] : h('td', {colspan: 2, class: 'kdr'}, KDR[d]))));
    const dinle = () => { if (g.isConnected) yaz(); else removeEventListener('fiyat', dinle); }; addEventListener('fiyat', dinle); yaz();
    return h('details', {class: 'fkr'}, h('summary', {}, 'Kaynakları karşılaştır', ik('M6 9l6 6 6-6')), h('table', {class: 'fiy'}, h('thead', {}, h('tr', {}, ['Kaynak', 'Alış', 'Satış'].map((x) => h('th', {scope: 'col'}, x)))), g));
  }
  function fiyatAc(k) {
    const f = Fiyat.al(k), v = favF().includes(k); if (!f) return; const e = portfoy().acik.find((x) => x.k === k);
    pencere([h('h2', {}, V[k][0]), h('span', {}, `1 ${V[k][1]}, ${saatYazi()[1]}`)], [
      Bilgi(h('h3', {}, 'Fiyat'), 'Alış, siz bozdururken kuyumcunun ödediği; satış, siz alırken ödediğiniz fiyattır.'),
      h('dl', {class: 'bil'}, [['Alış', `${c.ham(f.al, 2)} TL`], ['Satış', `${c.ham(f.sat, 2)} TL`], f.deg != null && ['Bugünkü değişim', degis(f), yon(f.deg)], e && ['Sizde', `${mik(e.m)} ${V[k][1]}, ${tl(e.deger)} TL`]].filter(Boolean).map(([a, y, r]) => h('div', {}, h('dt', {}, a), h('dd', {class: r || ''}, y)))),
      NOT[k] && h('p', {class: 'mut kk'}, NOT[k]),
      Fiyat.kaynaklar(k).length > 1 && kiyas(k),
      h('div', {class: 'cift'}, h('button', {class: 'dug sa', type: 'button', onclick: () => { if (favDegis(k)) kapat(); }}, ik(IK.yildiz), v ? 'Çıkar' : 'Favoriye ekle'), h('button', {class: 'dug', type: 'button', onclick: () => ekleAc(null, null, {varlik: k})}, 'Birikim ekle'))]);
  }
  // Fiyatların kaynağı, fiyat türü ve kuyumcuların kendi sayfaları
  function kaynakAc() {
    const dis = (u, y) => h('a', {class: 'dug sa', href: u, target: '_blank', rel: 'noopener noreferrer'}, y), t = Fiyat.tur();
    pencere([h('h2', {}, 'Fiyatlar nereden geliyor?')], [
      h('div', {class: 'hap duz'}, [['kuyumcu', 'Kuyumcu'], ['serbest', 'Serbest piyasa']].map(([k, a]) => h('button', {type: 'button', 'aria-pressed': String(t === k), onclick: () => { Fiyat.turSec(k); ciz(); kaynakAc(); }}, a))),
      h('p', {}, t === 'kuyumcu' ? 'Altınkaynak’ın canlı alış ve satış fiyatlarıdır. Bozdururken ve alırken karşılaşacağınız fiyata en yakın olan budur.' : 'Borsadaki fiyattır. Kuyumcuda geçerli değildir, alış ve satış arası çok dardır.'),
      t === 'kuyumcu' && h('p', {}, 'Her güncellemede Truncgil ve Gramhane ile karşılaştırılır. Altınkaynak’a ulaşılamazsa ya da fiyatı diğerlerine uymuyorsa, fiyat bu iki kaynağın ortalamasından hesaplanır.'),
      h('dl', {class: 'bil'}, Fiyat.hal().map(([a, x, d, z, u]) => h('div', {}, h('dt', {}, a), h('dd', {class: d === 'yok' || d === 'eski' || u ? 'aza' : ''}, d === 'bekle' ? 'Okunuyor' : d === 'eski' ? `Güncel veri alınamadı, son veri ${z}` : d === 'yok' ? `Veri alınamadı${x && x.n ? ` (${x.n})` : ''}` : u ? 'Diğerleriyle uyuşmuyor' : `Güncel, ${z}`)))),
      t === 'kuyumcu' && h('p', {class: 'mut kk'}, 'Güncel olmayan kaynak hesaba katılmaz.'),
      Fiyat.deneme() > 0 && h('p', {class: 'mut kk'}, `Son deneme ${new Date(Fiyat.deneme()).toLocaleTimeString('tr-TR')}, ${evUyg() ? 'ana ekran uygulaması' : 'tarayıcı'}.`),
      h('p', {class: 'mut kk'}, 'Uygulama açıkken yarım dakikada bir yenilenir. Banka ve diğer kuyumcuların fiyatı farklı olabilir.'),
      h('div', {class: 'cift'}, dis('https://www.altinkaynak.com/canli-kurlar/altin', 'Altınkaynak'), dis('https://www.haremaltin.com/', 'Harem Altın'))]);
  }
  function favFiyatAc(geri) {
    const kap = h('div', {class: 'hepsi'}), yz = h('p', {class: 'mut kk', role: 'status'});
    const yaz = () => { const l = favF(); yz.textContent = `${l.length}/8 seçildi`; kap.replaceChildren(...FIYATLI.map((k) => { const f = Fiyat.al(k); return h('button', {type: 'button', class: 'kr', 'aria-pressed': String(l.includes(k)), st: {'--k': renk(k)}, onclick: () => { if (favDegis(k)) yaz(); }}, simge(k), h('span', {}, V[k][0], f && h('small', {class: 'mut kk', st: {display: 'block'}}, `${fyt(f.al)} TL`)), l.includes(k) && h('em', {'aria-hidden': 'true'}, '★')); })); };
    yaz(); pencere([h('h2', {}, 'Favori fiyatlar')], [yz, kap], null, typeof geri === 'function' ? geri : null);
  }
  function ust() {
    seritCiz();
    const p = portfoy(), bos = bosMu(p);
    $('#ayad').replaceChildren(h('span', {}, 'Toplam birikim'), h('button', {type: 'button', class: 'om fsa', 'aria-label': 'Fiyatları güncelle', onclick: tazele}, h('span', {id: 'fsaat', role: 'status'}, saatYazi()), ik(IK.yenile)));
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
    const T = l.reduce((a, x) => a + x.t, 0), alan = H - 34, bos_ = Tugla.acik() ? -ust_ + 3.6 : 5, kul = alan - (l.length - 1) * bos_, enaz = Math.min(36, kul / l.length);
    // Her külçe okunabilir bir taban yükseklik alır, kalan yer değerle orantılı bölünür.
    const kalan = kul - l.length * enaz;
    let y = H - 8;
    l.forEach((x, i) => {
      const yk = Math.min(enaz + x.t / T * kalan, alan * 0.72), g = s('g', {class: 'kl', tabindex: 0, role: 'button', 'aria-label': `${x.ad}, ${tl(x.t)} TL`, onclick: x.git, onkeydown: (e) => { if (e.key === 'Enter') x.git(); }});
      y -= yk; const a = x0, b = x0 + X;
      const uy = yk > 54;
      const tg = Tugla.acik(), n_ = Math.max(5, Math.round(X / 44)), ad_ = X / n_, tx = a + (l.length > 1 && i % 2 ? ad_ : 0), tw = X - (l.length > 1 ? ad_ : 0), sol = tg ? tx + 16 : a + 26, sag = tg ? tx + tw - 16 : b - 26;
      g.append(...(tg ? Tugla.yan(tx, y + ust_ - 3, tw, yk - ust_ + 3, n_ - (l.length > 1 ? 1 : 0), x.r, {th: 10}) : [s('path', {d: `M${a} ${y + yk}L${a + egim * 0.5} ${y + ust_}H${b - egim * 0.5}L${b} ${y + yk}Z`, fill: x.r}), s('path', {d: `M${a + egim * 0.5} ${y + ust_}L${a + egim * 1.6} ${y}H${b - egim * 1.6}L${b - egim * 0.5} ${y + ust_}Z`, fill: x.r}), s('path', {d: `M${a + egim * 0.5} ${y + ust_}L${a + egim * 1.6} ${y}H${b - egim * 1.6}L${b - egim * 0.5} ${y + ust_}Z`, fill: 'rgba(255,255,255,.42)'})]),
        s('text', {x: sol, y: y + ust_ + (yk - ust_) / 2 + (uy ? -3 : 5), 'font-size': 16, 'font-weight': 800, fill: Tema.oku(x.r, Tema.s.koyu)}, x.ad.length > 20 ? x.ad.slice(0, 19) + '…' : x.ad), uy && s('text', {x: sol, y: y + ust_ + (yk - ust_) / 2 + 16, 'font-size': 14, 'font-weight': 600, fill: Tema.oku(x.r, Tema.s.koyu)}, x.alt),
        s('text', {x: sag, y: y + ust_ + (yk - ust_) / 2 + 5, 'font-size': 17, 'font-weight': 800, 'text-anchor': 'end', fill: Tema.oku(x.r, Tema.s.koyu)}, tl(x.t)));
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
    return h('section', {class: 'kutu oner'}, h('b', {}, tek ? 'Kartla alınmış altın' : `Kartla alınmış ${b.length} altın`), h('span', {class: 'mut kk'}, `${tek ? `${gunAd(b[0].tarih)}, ` : ''}${tl(p.bt)} TL. İsterseniz birikiminize ekleyin.`),
      h('div', {class: 'cift'}, h('button', {class: 'dug sa', type: 'button', onclick: () => yokSay(b)}, 'Yok say'), h('button', {class: 'dug', type: 'button', onclick: () => tek ? ekleAc(b[0]) : bekleyenAc()}, 'Birikime ekle')));
  }
  async function yokSay(l) { for (const x of l) await kaydet(x.brk, {tip: 'birikimyok'}); tost(l.length === 1 ? 'Alım yok sayıldı.' : `${l.length} alım yok sayıldı.`, async () => { for (const x of l) await kaydet(x.brk, null); }); }
  const yoksay = () => [...D.belgeler].filter(([, b]) => b.tip === 'birikimyok').map(([id]) => id);
  function yoksayAc() {
    const l = yoksay(); if (!l.length) { c.ayarAc(); return; }
    pencere([Bilgi(h('h2', {}, 'Yok sayılan kart alımları'), 'Geri aldığınız alım, Portföy’de yeniden önerilir.')], [h('div', {}, l.map((id) => { const m = id.match(/^brk-(\d{4}-\d\d-\d\d)-(\d+)$/); return h('div', {class: 'lims'}, simge('gram'), h('span', {}, m ? tarihYil(m[1]) : 'Kart alımı', h('span', {class: 'mut kk', st: {display: 'block'}}, m ? `${tl(+m[2] / 100, 2)} TL` : '')), h('button', {class: 'dug sa kck', type: 'button', onclick: async () => { await kaydet(id, null); yoksayAc(); }}, 'Geri al')); }))], null, c.ayarAc);
  }
  // Onaylı silme: listelerden tek dokunuşla ulaşılır, ardından geri alınabilir.
  async function islemSil(d, sonra) {
    const kartli = d.id.startsWith('brk-');
    if (!await sor('Birikimden silinsin mi?', `${ad(d.varlik, d.ad, d.ayar)} ${d.yon === 'al' ? 'alışı' : 'satışı'}, ${mik(d.miktar)} ${bir(d.varlik, d.ayar)}, ${tl(d.tutar, 2)} TL.${kartli ? ' Harcama bölümündeki kart işlemi korunur.' : ''}`, 'Sil')) return false;
    const es = D.belgeler.get(d.id); await kaydet(d.id, kartli ? {tip: 'birikimyok'} : null); if (sonra) sonra(); tost('Birikim silindi.', async () => { await kaydet(d.id, es); if (sonra) sonra(); }); return true;
  }
  async function varlikSil(v) {
    if (!await sor(`${v.ad} tamamen silinsin mi?`, `${v.is.length} işlem birikimden silinir. Kart işlemleri Harcama bölümünde korunur.`, 'Hepsini sil')) return;
    const es = v.is.map((x) => [x.id, D.belgeler.get(x.id)]); kapat(); for (const [id] of es) await kaydet(id, id.startsWith('brk-') ? {tip: 'birikimyok'} : null); tost(`${v.ad} silindi.`, async () => { for (const [id, b] of es) await kaydet(id, b); });
  }
  // ---------- İşlemler: alış ve satışlar tek listede, her alımın bugünkü kâr ya da zararıyla ----------
  let isSira = c.yerel.al('cuzdan-islem-sira') === 'kar' ? 'kar' : 'tarih';
  const acikI = new Set(); // fiyat gelince ekran yeniden çizilir, açılan satır kapanmasın
  const islemVeri = (p) => p.tum.flatMap((v) => v.is.map((x) => { const al = x.yon === 'al' && x.varlik !== 'tl', g = al && v.f ? x.miktar * v.f : null; return {x, v, g, z: g == null ? null : g - x.tutar}; }));
  function islemSatir({x, v, g, z}, yil) {
    const b_ = bir(x.varlik, x.ayar), al = x.yon === 'al', tek = x.varlik === 'tl';
    return h('details', {class: 'kzd', open: acikI.has(x.id), ontoggle: (e) => { if (e.target.open) acikI.add(x.id); else acikI.delete(x.id); }}, h('summary', {}, simge(x.varlik), h('span', {}, h('b', {}, `${ad(x.varlik, x.ad, x.ayar)}${al ? '' : ' satışı'}`), h('span', {class: 'mut kk'}, `${yil ? tarihYil(x.tarih) : gunAd(x.tarih)}, ${mik(x.miktar)} ${b_}`)), h('span', {class: 'sag'}, h('b', {}, `${al ? '' : '−'}${tl(x.tutar)}`), z != null && h('span', {class: 'kk ' + yon(z)}, `${z >= 0 ? '+' : '−'}${tl(Math.abs(z))}`)), ik('M6 9l6 6 6-6')),
      h('dl', {class: 'bil'}, [!tek && [al ? 'Birim maliyet' : 'Birim satış fiyatı', `${tl(x.tutar / x.miktar, 2)} TL`], g != null && ['Bugünkü alış fiyatı', `${tl(v.f, 2)} TL`], g != null && ['Bugünkü değeri', `${tl(g)} TL`], z != null && [z >= 0 ? 'Kâr' : 'Zarar', `${tl(Math.abs(z))} TL (${yuz(Math.abs(z / x.tutar))})`, yon(z)], x.odeme === 'kart' && ['Ödeme', 'Kredi kartı'], x.not && ['Not', x.not]].filter(Boolean).map(([a, y, k]) => h('div', {}, h('dt', {}, a), h('dd', {class: k || ''}, y)))),
      h('div', {class: 'cift'}, h('button', {type: 'button', class: 'dug sa', onclick: () => ekleAc(null, x)}, ik(IK.kalem), 'Düzenle'), h('button', {type: 'button', class: 'dug teh silk', onclick: () => islemSil(x)}, ik(IK.cop), 'Sil')));
  }
  function islemB() {
    const p = portfoy(), l = islemVeri(p); if (!l.length) return [oneri(p), baslat()];
    const o = l.filter((y) => y.z != null), tm = o.reduce((a, y) => a + y.x.tutar, 0), tg = o.reduce((a, y) => a + y.g, 0), satis = l.some((y) => y.x.yon === 'sat');
    const kar = isSira === 'kar' && o.length > 1, g = new Map(); if (kar) g.set('', o.sort((a, b) => b.z - a.z)); else for (const y of l.sort((a, b) => a.x.tarih < b.x.tarih ? 1 : -1)) { const a = y.x.tarih.slice(0, 7); if (!g.has(a)) g.set(a, []); g.get(a).push(y); }
    return [
      oneri(p),
      o.length > 0 && h('section', {class: 'bol'}, Bilgi(h('h2', {}, 'Alımlarınız'), 'Kâr ve zarar, bugünkü alış fiyatıyla hesaplanır: elinizdekini şimdi bozdurursanız alacağınız tutar.', satis && ' Sattıklarınız bu toplamdan düşülmez.'),
        h('dl', {class: 'gxbd'}, [['Ödediğiniz', `${tl(tm)} TL`], ['Bugünkü değeri', `${tl(tg)} TL`], [tg >= tm ? 'Kâr' : 'Zarar', `${tl(Math.abs(tg - tm))} TL`, yon(tg - tm)]].map(([a, y, k]) => h('div', {}, h('dt', {}, a), h('dd', {}, h('b', {class: k || ''}, y))))),
        o.length > 1 && h('div', {class: 'gxv', st: {'--n': 2}, role: 'group', 'aria-label': 'Sıralama'}, [['tarih', 'En yeni'], ['kar', 'En kârlı']].map(([k, a]) => h('button', {type: 'button', 'aria-pressed': String(isSira === k), onclick: () => { isSira = k; c.yerel.yaz('cuzdan-islem-sira', k); ciz(); }}, a)))),
      ...[...g].map(([a, r]) => h('section', {class: 'bol'}, a && h('h3', {}, ayAd(a)), h('div', {class: 'kzl'}, r.map((y) => islemSatir(y, kar))))),
    ];
  }
  function portfoyB() {
    const p = portfoy(); if (bosMu(p)) return [oneri(p), baslat()];
    return [
      oneri(p), c.yokken(p),
      p.acik.length > 0 && h('section', {class: 'bol'}, Bilgi(h('h2', {}, 'Varlıklar'), 'Değer, alış fiyatıyla yani bozdurduğunuzda elinize geçecek tutarla hesaplanır. Alış, satıştan düşük olduğu için yeni alımlar başta zararda görünebilir.', p.fiyatsiz.length > 0 && ' Fiyatı bulunmayan varlıklar maliyetiyle gösterilir.'), h('div', {}, p.acik.map(varlikSatir))),
      c.degisim(p),
      c.gelisim(p, aylikAlim),
      hedefKart(p),
    ];
  }
  // Piyasa: her ürün bir kez, sırasıyla favoriler, elinizdekiler, popüler olanlar ve diğerleri
  const POPULER = ['gram', 'ceyrek', 'ajda', 'yarim', 'tam', 'cumhuriyet', 'bilezik', 'gumus', 'usd', 'eur'];
  function piyasaB() {
    const p = portfoy(), el = new Map(); for (const x of p.acik) { const k = x.k === 'taki' ? AYAR[x.ayar] : x.k; if (k && Fiyat.al(k)) el.set(k, (el.get(k) || 0) + x.m); }
    const fav = favF(), kul = new Set(), al = (l) => l.filter((k) => Fiyat.al(k) && !kul.has(k) && kul.add(k));
    const satir = (k) => { const f = Fiyat.al(k), y = fav.includes(k); return h('tr', {}, h('td', {class: 'yl_'}, h('button', {type: 'button', class: 'yld', 'aria-pressed': String(y), 'aria-label': `${V[k][0]}, ${y ? 'favorilerden çıkar' : 'favorilere ekle'}`, onclick: () => favDegis(k)}, ik(IK.yildiz))),
      h('th', {scope: 'row'}, h('button', {type: 'button', class: 'pya', onclick: () => fiyatAc(k)}, V[k][0], h('small', {}, f.deg != null && h('span', {class: yon(f.deg)}, degis(f)), el.has(k) && h('span', {}, `Sizde ${mik(el.get(k))} ${V[k][1]}`)))), h('td', {}, fyt(f.al)), h('td', {}, fyt(f.sat))); };
    const bolum = (b, l, ek) => l.length > 0 && h('section', {class: 'bol'}, h('table', {class: 'fiy pys'}, h('colgroup', {}, h('col', {class: 's1'}), h('col', {}), h('col', {class: 's3'}), h('col', {class: 's3'})), h('thead', {}, h('tr', {}, h('th', {scope: 'col', colspan: '2'}, h('h2', {}, b), ek), ['Alış', 'Satış'].map((x) => h('th', {scope: 'col'}, x)))), h('tbody', {}, l.map(satir))));
    if (!Fiyat.durum().son) return [h('section', {class: 'kutu'}, h('b', {}, Fiyat.durum().hata ? 'Fiyatlara ulaşılamadı' : 'Fiyatlar alınıyor'), Fiyat.durum().hata && h('p', {class: 'mut'}, 'İnternet bağlantınızı kontrol edin.'), h('button', {class: 'dug', type: 'button', onclick: tazele}, 'Yeniden dene'))];
    const F = al(fav), E = al([...el.keys()]), P = al(POPULER), D_ = al(FIYATLI);
    return [
      h('button', {type: 'button', class: 'pkay', onclick: kaynakAc}, h('span', {id: 'psaat'}, saatYazi()), h('span', {}, Fiyat.tur() === 'serbest' ? 'Serbest piyasa' : Fiyat.dogrudan() ? 'Altınkaynak' : 'Hesaplanan'), h('i', {class: 'bii', 'aria-hidden': 'true'}, 'i')),
      bolum('Favoriler', F, h('button', {type: 'button', class: 'dzn', onclick: () => favFiyatAc()}, 'Düzenle')), bolum('Sizde olanlar', E), bolum('Popüler', P), bolum('Diğerleri', D_),
    ];
  }
  // Son altı ayın alımları (satışlar düşülür): [[ay, tutar]]
  const aylikAlim = () => Array.from({length: 6}, (_, i) => { const a = ekleAy(bugun().slice(0, 7), i - 5); return [a, belgeler().filter((x) => x.tarih.startsWith(a)).reduce((t, x) => t + (x.yon === 'al' ? x.tutar : -x.tutar), 0)]; });

  // ---------- Pencereler ----------
  function bekleyenAc() { const b = bekleyen(); if (!b.length) { kapat(); return; } pencere([h('h2', {}, 'Kartla alınmış altınlar'), h('span', {}, 'Kredi kartı ekstresinden alındı')], [h('div', {}, b.map(bekSatir)), h('button', {class: 'dug sa', type: 'button', onclick: () => { kapat(); yokSay(b); }}, 'Tümünü yok say')]); }
  function varlikAc(an) {
    const v = portfoy().tum.find((x) => x.an === an); if (!v) { kapat(); return; }
    const f = canliF(v.k, v.ayar), gi = h('input', {id: 'bElF', inputmode: 'decimal', placeholder: '0,00', value: v.f && v.k === 'diger' ? c.ham(v.f, 2) : ''});
    pencere([h('h2', {}, v.ad), h('span', {}, `${mik(v.m)} ${bir(v.k, v.ayar)}`), h('span', {class: 'bu'}, tl(v.deger, 2) + ' TL')], [
      v.k !== 'tl' && v.f && v.m > 0 && h('p', {class: 'kz ' + yon(v.kz)}, h('b', {}, `${v.kz >= 0 ? 'Kâr' : 'Zarar'}: ${fark(v.kz, v.oran).slice(1)}`)),
      h('dl', {class: 'bil'}, [['Maliyet', tl(v.mal, 2) + ' TL'], v.m > 0 && v.k !== 'tl' && ['Ortalama alış', `${tl(v.mal / v.m, 2)} TL`], f && ['Güncel alış fiyatı', `${tl(f.al, 2)} TL`], f && ['Güncel satış fiyatı', `${tl(f.sat, 2)} TL`], v.ger !== 0 && ['Gerçekleşen kâr / zarar', fark(v.ger), yon(v.ger)]].filter(Boolean).map(([a, y, k]) => h('div', {}, h('dt', {}, a), h('dd', {class: k || ''}, y)))),
      v.k === 'taki' && h('p', {class: 'mut kk'}, v.ayar ? 'Ağırlığı ve ayarı kadar altın değerindedir. İşçilik ve taş dahil değildir.' : 'Maliyetiyle gösterilir. Güncel değeri için ağırlık ve ayar girin.'),
      v.k === 'diger' && h('form', {class: 'kutu', onsubmit: async (e) => { e.preventDefault(); const n = para(gi.value, 4); await kaydet('ayarlar', {...ayarlar(), elFiyat: [...(ayarlar().elFiyat || []).filter((x) => x.ad !== v.ad), ...(n ? [{ad: v.ad, f: n, t: bugun()}] : [])]}); varlikAc(an); tost('Fiyat güncellendi.'); }}, h('label', {class: 'al'}, 'Güncel birim fiyat (TL)', gi), h('span', {class: 'mut kk'}, 'Canlı fiyatı yok, siz güncellersiniz.'), h('button', {class: 'dug'}, 'Fiyatı kaydet')),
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
    const odL = h('div', {class: 'al'}, 'Ödeme yöntemi', hap([['nakit', 'Nakit veya banka'], ['kart', 'Kredi kartı']], od, (x) => { od = x; odN.hidden = x !== 'kart'; })), odN = h('p', {class: 'mut kk', hidden: od !== 'kart'}, 'Harcama bölümüne de eklenir. Ekstrede de görünürse iki kez sayılmaz.');
    const sc = secici(SIRALI.filter((k) => k !== 'diger' || !bek).map((k) => ({k, ad: V[k][0], renk: renk(k), ikon: h('span', {class: 'vs'}, V[k][2]), grup: V[k][4]})), bek ? ['gram', 'ceyrek', 'yarim', 'tam', 'ajda', 'taki'] : ['gram', 'ceyrek', 'ajda', 'usd'], v, (k) => { v = k; if (k === 'taki' && !ay) ay = 22; hesap(); }, 'Tüm varlıklar');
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
    const f = Fiyat.imza(), ayni = f === cizilenF; cizilenF = f; if (G.mod !== 'birikim') return;
    if (ayni && $('#fsaat')) { for (const e of [$('#fsaat'), $('#psaat')]) if (e) e.replaceChildren(...saatYazi()); } else ciz();
  }));
  const gerek = () => { const d = Fiyat.durum().son; if (!arkada() && G.mod === 'birikim' && (!d || Date.now() - d.alindi > 28000)) Fiyat.yenile(true); };
  setInterval(gerek, 5000); document.addEventListener('visibilitychange', gerek); for (const o of ['pageshow', 'focus', 'online', 'resume']) addEventListener(o, gerek); addEventListener('pointerdown', gerek, {passive: true, capture: true});

  return {ust, sifirla, gerek, panel: () => ({ozet: portfoyB, gun: islemB, firma: piyasaB, aylar: c.ongoru}[G.sekme] || portfoyB)(), ekleAc: () => ekleAc(), hedefAc, favF, favFiyatAc, yoksay, yoksayAc, kartHarcama, portfoy, ALTIN, V};
};
