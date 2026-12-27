'use strict';
{
// ---------- Kategoriler ve simgeler ----------
const KAT = {
  yeme: ['Yeme içme', '#d9916f', 'M7 3v7a2.5 2.5 0 0 0 5 0V3M9.5 12.5V21M17 3c-2 1.5-2.5 4-2.5 7H17m0-7v18'],
  alisveris: ['Alışveriş ve giyim', '#c98ba3', 'M5 8h14l1 12H4L5 8zM9 8a3 3 0 0 1 6 0'],
  yakit: ['Araç ve akaryakıt', '#d8b667', 'M5 21V5a2 2 0 0 1 2-2h5a2 2 0 0 1 2 2v16M3 21h13M5 11h9M14 13h2a1.5 1.5 0 0 1 1.5 1.5V17a1.5 1.5 0 0 0 3 0V9l-3-3'],
  kuyum: ['Kuyum ve döviz', '#a897cf', 'M6 4h12l3 5-9 11L3 9l3-5zM3 9h18M9 9l3 11 3-11'],
  market: ['Market', '#6fb3a6', 'M3 4h2l2.4 11h10L20 7H6M9 20h.01M16 20h.01'],
  fatura: ['Fatura ve abonelik', '#7ba0d0', 'M6 3h12v18l-3-2-3 2-3-2-3 2V3zM9 8h6M9 12h6'],
  ev: ['Ev ve yaşam', '#93b57a', 'M3 11l9-8 9 8M6 9v11h12V9M10 20v-6h4v6'],
  ulasim: ['Ulaşım ve belediye', '#84b6c9', 'M5 17V6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v11H5zM5 11h14M7 17v3M17 17v3M8.5 14h.01M15.5 14h.01'],
  saglik: ['Sağlık', '#cf7f7c', 'M9 3h6v6h6v6h-6v6H9v-6H3V9h6V3z'],
  eglence: ['Eğlence', '#bd93c9', 'M3 7h18v3.5a1.5 1.5 0 0 0 0 3V17H3v-3.500a1.500 1.500 0 0 0 0-3V7zM14 7v2M14 11v2M14 15v2'],
  egitim: ['Eğitim', '#c4ab7c', 'M2 9l10-5 10 5-10 5L2 9zM6 11v5c3 3 9 3 12 0v-5'],
  kredi: ['Krediler', '#8b93cf', 'M3 10l9-6 9 6M5 10v8M9.500 10v8M14.500 10v8M19 10v8M3 20h18'],
  seyahat: ['Seyahat ve konaklama', '#79b89f', 'M4 8h16v12H4V8zM9 8V5h6v3M9 8v12M15 8v12'],
  bakim: ['Kişisel bakım', '#d6ab9c', 'M5 20a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5zM19 20a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5zM7 15.500L17 3M17 15.500L7 3'],
  evcil: ['Evcil hayvan', '#b3b974', 'M12 13c-3 0-5 3-5 5s2 3 5 2c3 1 5 0 5-2s-2-5-5-5zM6 11h.01M18 11h.01M9.500 6.500h.01M14.500 6.500h.01'],
  diger: ['Diğer', '#b3a08c', 'M5 12h.01M12 12h.01M19 12h.01'],
  belirsiz: ['Sınıflandırılmamış', '#a3aabf', 'M8.500 9a3.500 3.500 0 1 1 5 3.200c-1 .6-1.500 1.200-1.500 2.300M12 18h.01'],
  gonderim: ['Gönderilenler', '#dda0cb', 'M21 3L10 14M21 3l-7 18-4-7-7-4 18-7z'],
};
const IK = {sol: 'M15 5l-7 7 7 7', sag: 'M9 5l7 7-7 7', ayar: 'M4 7h10M18 7h2M4 17h2M10 17h10M14 7a2 2 0 1 0 4 0 2 2 0 0 0-4 0zM6 17a2 2 0 1 0 4 0 2 2 0 0 0-4 0z', kapa: 'M6 6l12 12M18 6L6 18', arti: 'M12 5v14M5 12h14',
  ozet: 'M9 13a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM17 21a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM7 20h.01', gun: 'M4 6h16v14H4V6zM4 11h16M8 3v4M16 3v4', firma: 'M4 10v10h16V10M3 10l2-6h14l2 6H3zM10 20v-5h4v5', aylar: 'M5 20V11M12 20V4M19 20v-6',
  halka: 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z', yukle: 'M12 16V4M7 9l5-5 5 5M4 17v3h16v-3', kalem: 'M4 20l1-5L16 4l4 4L9 19l-5 1z', tamam: 'M5 13l5 5L19 7', cop: 'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5', belge: 'M6 3h8l4 4v14H6V3zM14 3v4h4M9 12h6M9 16h6',
  kule: 'M3 20l2-6h6l2 6H3zM11 20l2-6h6l2 6M7 12l2-6h6l2 6', liste: 'M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01', piyasa: 'M4 17l5-6 4 3 7-9M15 5h5v5', ongoru: 'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17zM15.8 8.2l-2.3 5.3-5.3 2.3 2.3-5.3z', kuyumA: 'M6 5h12l3 5-9 10L3 10l3-5zM3 10h18', tema: 'M12 3a9 9 0 1 0 0 18c1.500 0 2-1 2-2 0-1.500-1-1.500-1-2.500s1-1.500 2-1.500h2a4 4 0 0 0 4-4c0-4.500-4-8-9-8zM7.500 11h.01M11 7.500h.01M15.500 8.500h.01', efekt: 'M12 3v18M4.200 7.500l15.600 9M19.800 7.500l-15.600 9', ev: 'M4 11l8-7 8 7v9H4v-9z', gelir: 'M4 7h16v11H4V7zM12 10a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5zM7 10h.01M17 15h.01', yildiz: 'M12 4l2.500 5.200 5.700.7-4.200 3.900 1.100 5.700L12 16.700 6.900 19.500 8 13.800 3.800 9.900l5.700-.7L12 4z', limit: 'M4 16a8 8 0 0 1 16 0M12 16l4-5', kural: 'M4 5h10l6 7-6 7H4V5zM8.500 12h.01', hedef: 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z', indir: 'M12 4v12M7 11l5 5 5-5M4 20h16',
  goz: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z', gozk: 'M4 4l16 16M9.500 5.300A10 10 0 0 1 12 5c6 0 10 7 10 7a17 17 0 0 1-3 3.700M6 7.500A17 17 0 0 0 2 12s4 7 10 7a10 10 0 0 0 4.500-1.100', ogren: 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM9.800 10a2.300 2.300 0 1 1 3.300 2c-.8.4-1.100.9-1.100 1.700M12 16.500h.01',
  yenile: 'M20 11a8 8 0 1 0-2 6M20 5v6h-6', zil: 'M6 16V11a6 6 0 0 1 12 0v5l2 2H4l2-2zM10 21h4'};
const AYLAR = 'Ocak Şubat Mart Nisan Mayıs Haziran Temmuz Ağustos Eylül Ekim Kasım Aralık'.split(' ');
const GUNLER = 'Pazar Pazartesi Salı Çarşamba Perşembe Cuma Cumartesi'.split(' ');

// ---------- Yardımcılar ----------
const $ = (s) => document.querySelector(s);
const NS = 'http://www.w3.org/2000/svg';
// Kategori renginin üstündeki yazı ve simge: koyu renkte beyaz, açık renkte koyu.
const kyazi = (r) => r && r[0] === '#' && r.length === 7 ? Tema.oku(r, Tema.s.koyu) : r === 'var(--act)' ? 'var(--actk)' : 'var(--navy)';
const koy = (e, o, c) => {
  for (const [k, v] of Object.entries(o || {})) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (k === 'st') for (const [a, b] of Object.entries(v)) { e.style.setProperty(a, b); if (a === '--k') e.style.setProperty('--ky', kyazi(b)); }
    else e.setAttribute(k, v === true ? '' : v);
  }
  e.append(...c.flat(3).filter((x) => x != null && x !== false));
  return e;
};
const h = (t, o, ...c) => koy(document.createElement(t), o, c);
const s = (t, o, ...c) => koy(document.createElementNS(NS, t), o, c);
const ik = (d) => s('svg', {class: 'ik', viewBox: '0 0 24 24', 'aria-hidden': 'true'}, s('path', {d}));
const KSIRA = Object.keys(KAT);
const ad = (k) => (KAT[k] || KAT.diger)[0], renk = (k) => Tema.s.kat(Math.max(0, KSIRA.indexOf(k)), (KAT[k] || KAT.diger)[1]), sim = (k) => ik((KAT[k] || KAT.diger)[2]);
const fis = (k) => h('span', {class: 'fis', st: {'--k': renk(k)}}, sim(k));
// Biçimleyici bir kez kurulur; her çağrıda yeniden kurmak geçişleri yavaşlatıyordu.
const BICIM = [0, 1, 2].map((b) => new Intl.NumberFormat('tr-TR', {minimumFractionDigits: b, maximumFractionDigits: b})), ham = (n, b = 0) => BICIM[b].format(n);
// "Tutarları gizle" açıkken ekrandaki tutarlar nokta olarak yazılır. Giriş alanları ham() kullanır, kayıtlar etkilenmez.
let gizli = false; try { gizli = localStorage.getItem('gizli') === '1'; } catch { /* kayıt yoksa açık başlar */ }
const tl = (n, b) => gizli ? '•••' : ham(n, b);
const kisa = (n) => n >= 10000 && !gizli ? tl(n / 1000) + ' bin' : tl(n);
const yuz = (o) => '%' + (o > 0 && o < 0.0095 ? ham(o * 100, 1) : ham(o * 100));
const KISA = {alisveris: 'Alışveriş', yakit: 'Araç', kuyum: 'Kuyum', fatura: 'Fatura', ev: 'Ev', ulasim: 'Ulaşım', seyahat: 'Seyahat', bakim: 'Bakım', evcil: 'Evcil', belirsiz: 'Belirsiz', gonderim: 'Gönderilen'};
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
const G = {mod: (['harcama', 'birikim'].includes(yerel.al('acilis')) ? yerel.al('acilis') : yerel.al('mod')) === 'birikim' ? 'birikim' : 'harcama', ay: null, sekme: 'ozet', kat: null, gun: null, sira: 'tutar', ara: '', gor: yerel.al('gor') || 'balon'};
// Hesap belleği: sonuçlar, kayıtlar değişene (surum artana) kadar saklanır. Dönen diziler yerinde değiştirilmemelidir.
let surum = 0;
const bellekli = (f, ek) => { let an = null, m = null; return (a) => { const y = surum + '|' + bugun() + (ek ? '|' + ek() : ''); if (y !== an) { an = y; m = new Map(); } if (!m.has(a)) m.set(a, f(a)); return m.get(a); }; };
const ayarlar = () => D.belgeler.get('ayarlar') || {};
const kural = bellekli(() => new Map((ayarlar().kurallar || []).map((k) => [k.firma, k.kat])));
const kesimGunu = () => { const e = ekstreler(); return e.length ? +e[e.length - 1].bitis.slice(8) : ayarlar().kesim || 31; };
// Banka alanı olmayan eski kayıtlar İş Bankası ekstresidir ve "ay-DÖNEM" adıyla durur; diğer bankalar "ay-DÖNEM-banka" adını alır.
const ekstreler = bellekli(() => [...D.belgeler].filter(([, b]) => b.tip === 'ekstre').map(([id, b]) => ({...b, belge: id, pdf: id.slice(3), banka: b.banka || 'isbank'})).sort((a, b) => a.donem !== b.donem ? (a.donem < b.donem ? -1 : 1) : a.belge < b.belge ? -1 : 1));
const donemEkstre = (d) => ekstreler().filter((e) => e.donem === d);
const BKOD = Object.keys(Ekstre.BANKA), bankaAd = (e) => (Ekstre.BANKA[e.banka] || Ekstre.BANKA.diger)[0] + (ekstreler().some((x) => x.banka === e.banka && x.kart && e.kart && x.kart !== e.kart) ? ` ••${e.kart}` : '');
const bankaSimge = (b) => h('span', {class: 'fis vs', st: {'--k': Tema.s.varlik(BKOD.indexOf(b) * 3 + 1, (Ekstre.BANKA[b] || Ekstre.BANKA.diger)[2])}, 'aria-hidden': 'true'}, h('b', {}, (Ekstre.BANKA[b] || Ekstre.BANKA.diger)[1]));
const borcu = (e) => e.borc != null ? e.borc : e.toplam;
// Hesap hareketleri (banka kartı): her takvim ayı ayrı kayıttır. "dis" alanı olan satır harcama sayılmaz.
const hesaplar = bellekli(() => [...D.belgeler].filter(([, b]) => b.tip === 'hesap').map(([id, b]) => ({...b, belge: id, islemler: b.islemler.map((x) => { if (x.dis !== 'transfer' || x.elle) return x; const {dis, ...z} = x; return z; })})).sort((a, b) => a.donem !== b.donem ? (a.donem < b.donem ? -1 : 1) : a.belge < b.belge ? -1 : 1));
const hesapAd = (e) => (Ekstre.BANKA[e.banka] || Ekstre.BANKA.diger)[0] + (e.no && hesaplar().some((x) => x.banka === e.banka && x.no && x.no !== e.no) ? ` ••${e.no}` : '');
// Sayılan satırlar. Sabit ödeme ya da kredi taksiti olarak zaten eklenmiş ödeme ikinci kez sayılmaz.
const hesapAyni = (l, d) => {
  const o = [...sabitler().filter((x) => x.bas <= d && (!x.bit || x.bit >= d)).map((x) => ({t: x.tutar, g: `${d}-${String(x.gun).padStart(2, '0')}`, n: 12, ad: x.ad})), ...krediler().flatMap((x) => plan(x).filter((t) => t.slice(0, 7) === d).map((t) => ({t: x.tutar, g: t, n: 7, ad: x.ad})))], c = new Map();
  for (const q of o) { const i = l.find((x) => !x.dis && !c.has(x.id) && x.tutar > 0 && x.tarih.slice(0, 7) === d && Math.abs(x.tutar - q.t) <= Math.max(1, q.t * 0.005) && Math.abs(+x.tarih.slice(8) - +q.g.slice(8)) <= q.n); if (i) c.set(i.id, q.ad); } return c;
};
// Hesaptan gönderilen paralar. Alıcının türü ve harcama sayılıp sayılmayacağı ayarlarda alıcı bazında tutulur: {anahtar: {t, say}}
const GON = {kisi: ['Kişiler', 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0'], aile: ['Aile ve yakınlar', 'M12 20s-7-4.500-7-10a4 4 0 0 1 7-2.500A4 4 0 0 1 19 10c0 5.500-7 10-7 10z'], kira: ['Kira ve aidat', 'M3 11l9-8 9 8M6 9v11h12V9M10 20v-6h4v6'], kurum: ['Kurum ve işyerleri', 'M5 21V4h10v17M15 9h4v12M3 21h18M8 8h4M8 12h4M8 16h4'], kendi: ['Kendi hesaplarınız', 'M4 8h13l-3-3M20 16H7l3 3']};
const gonK = (a) => Ekstre.yar.katla(a).replace(/[^a-z0-9]/g, ''), gonAyar = (a) => (ayarlar().gonderim || {})[gonK(a)] || {}, gonBellek = new Map();
const gonBul = (x) => { const k = x.cins + '|' + (x.acik || x.ham); if (!gonBellek.has(k)) gonBellek.set(k, Hesap.gonderim(x)); const g = gonBellek.get(k); if (!g) return null; const ad_ = tekAd(g.ad); return {...g, ad: ad_, tur: GON[gonAyar(ad_).t] ? gonAyar(ad_).t : g.tur}; };
const gonSatir = (x) => { const g = gonBul(x); if (!g) return {firma: tekAd(x.firma), kat: ['alis', 'iade'].includes(x.cins) ? tahmin(x) : x.kat}; return {firma: g.ad, kat: 'gonderim', gon: g.tur}; };
// Bir ayın (d verilmezse bütün ayların) gönderimleri. sayi: harcama toplamına giren mi
const gonderimler = (d) => hesaplar().filter((e) => !d || e.donem === d).flatMap((e) => e.islemler.flatMap((x) => { const g = x.tutar > 0 && gonBul(x); return g ? [{...x, g, anahtar: gonK(g.ad), donem: e.donem, belge: e.belge, bnk: hesapAd(e), sayi: !x.dis}] : []; })).concat(elTum().filter((x) => x.gon && x.tutar > 0 && (!d || x.donem === d)).map((x) => ({...x, g: {tur: GON[gonAyar(x.firma).t] ? gonAyar(x.firma).t : x.gon, ad: x.firma}, anahtar: gonK(x.firma), acik: x.not || '', bnk: '', sayi: gonAyar(x.firma).say !== false}))).sort((a, b) => a.tarih < b.tarih ? 1 : a.tarih > b.tarih ? -1 : 0);
const hesapSatir = bellekli((d) => hesaplar().filter((e) => e.donem === d).flatMap((e) => { const c = hesapAyni(e.islemler, d); return e.islemler.filter((x) => !x.dis && !c.has(x.id)).map((x) => ({...x, id: e.belge + x.id, ...gonSatir(x), hs: true, bnk: `${hesapAd(e)} hesabı`})); }));
const hamEl = bellekli(() => [...D.belgeler].filter(([, b]) => b.tip === 'el').map(([id, b]) => ({...b, belge: id})));
const sabitler = bellekli(() => [...D.belgeler].filter(([, b]) => b.tip === 'sabit').map(([id, b]) => ({...b, belge: id})).sort((a, b) => a.gun - b.gun));
const gunFark = (a, b) => Math.abs(Date.parse(a) - Date.parse(b)) / 864e5;
// "kart" alanı olan kayıt (ekran görüntüsü ya da hızlı giriş) geçicidir: ekstresi yüklenince aynı işlemin yerini ekstredeki satır alır.
// Kayıt silinmez, yalnızca sayılmaz; ekstre silinirse geri gelir.
const eslesme = bellekli(() => {
  const m = new Map(), kul = new Set(), g = hamEl().filter((x) => x.kart || x.hesap).sort((a, b) => a.tarih < b.tarih ? -1 : 1); if (!g.length) return m;
  const dz = new Map(); for (const e of ekstreler()) for (const x of e.islemler) for (const t of new Set([x.tutar, x.say > 1 ? Math.round(x.tutar * x.say * 100) / 100 : x.tutar])) { const k = Math.round(t * 100); if (!dz.has(k)) dz.set(k, []); dz.get(k).push({x, e, id: e.pdf + x.id}); }
  for (const e of hesaplar()) for (const x of e.islemler) if (x.tutar > 0 && !['gelen', 'maas'].includes(x.cins)) { const k = Math.round(x.tutar * 100); if (!dz.has(k)) dz.set(k, []); dz.get(k).push({x, e: {banka: e.banka, hs: true}, id: e.belge + x.id}); }
  for (const s of g) {
    const a = Math.round(s.tutar * 100); let en = null, ep = 99;
    for (const k of [a, a - 1, a + 1, a - 2, a + 2]) for (const q of dz.get(k) || []) { if (kul.has(q.id) || !(s.kart === '?' || (q.e.hs ? s.hesap : s.kart) === q.e.banka)) continue; const f = gunFark(q.x.tarih, s.tarih), b = Goruntu.benzer(s.firma, q.x.firma), p = f + (b ? 0 : 2.5) + (k === a ? 0 : 0.2); if ((f <= 4 && p <= 4.5 || b && s.taksit && q.x.say > 1 && f <= 45) && p < ep) { en = q; ep = p; } }
    if (en) { kul.add(en.id); m.set(s.belge, en); }
  }
  return m;
});
const eller = bellekli(() => elTum().filter((x) => !(x.gon && gonAyar(x.firma).say === false)));
// gon: fotoğraftan ya da yazarak eklenmiş para gönderimi
const elGon = (x) => { if (x.tutar <= 0 || !['gonderim', 'belirsiz', 'diger'].includes(x.kat)) return x; const g = Hesap.gonderim({cins: 'transfer', acik: x.firma}); return x.kat === 'gonderim' ? {...x, gon: g ? g.tur : 'kisi'} : g && /\p{L}/u.test(g.ad) && !/^Adı okunamayan/.test(g.ad) ? {...x, firma: g.ad, kat: 'gonderim', gon: g.tur} : x; };
const elTum = bellekli(() => { const es = eslesme(); return hamEl().filter((x) => !es.has(x.belge)).map(elGon).map((x) => {
  if (!x.kart) return {...x, donem: donemOf(x.tarih)}; let d = x.donem || kartDonem(x.tarih); const e = ekstreler().find((q) => q.donem === d && (x.kart === '?' || q.banka === x.kart));
  // Kesim gününe yakın harcama bankaya geç yansır, sonraki döneme kalır.
  if (e && x.tarih <= e.bitis && gunFark(x.tarih, e.bitis) <= 4) { d = ekleAy(d, 1); return {...x, donem: d}; } return {...x, donem: d, yok: !!e && x.kart !== '?'};
}); });
const krediler = bellekli(() => [...D.belgeler].filter(([, b]) => b.tip === 'kredi').map(([id, b]) => ({...b, belge: id})).sort((a, b) => a.bit < b.bit ? -1 : 1));
// Kredinin ilk taksitten son taksite kadar tüm ödeme günleri. Ayın 31'i olmayan aylarda son gün alınır.
const planBellek = new Map();
function plan(k) {
  const an = k.bas + k.bit; if (planBellek.has(an)) return planBellek.get(an);
  const g = +k.bas.slice(8), l = [];
  for (let i = 0; i < 600; i++) {
    const a = ekleAy(k.bas.slice(0, 7), i), son = new Date(Date.UTC(+a.slice(0, 4), +a.slice(5), 0)).getUTCDate(), t = a + '-' + String(Math.min(g, son)).padStart(2, '0');
    if (t > k.bit) break; l.push(t);
  }
  planBellek.set(an, l); return l;
}
const krediDurum = (k) => { const p = plan(k), od = p.filter((t) => t <= bugun()).length; return {say: p.length, od, kalan: p.length - od, kalanTutar: (p.length - od) * k.tutar, siradaki: p[od] || null}; };
// Kart işlemi: kesim gününe göre ait olduğu ekstre dönemi.
const kartDonem = (t) => {
  const e = ekstreler().find((x) => t >= x.baslangic && t <= x.bitis);
  return e ? e.donem : +t.slice(8) > kesimGunu() ? ekleAy(t.slice(0, 7), 1) : t.slice(0, 7);
};
// Kart dışı ödeme (kredi, kira, nakit): ödendiği takvim ayı.
const donemOf = (t) => t.slice(0, 7);
// Krediler yalnızca kaydı olan aylara ve içinde bulunulan döneme yazılır; geçmişe boş ay açmaz.
const donemler = bellekli(() => {
  const s = new Set([...ekstreler().map((e) => e.donem), ...hesaplar().filter((e) => e.islemler.some((x) => !x.dis)).map((e) => e.donem), ...eller().map((e) => e.donem), ...B.kartHarcama().map((e) => kartDonem(e.tarih))]), b = bugun().slice(0, 7);
  if (krediler().some((k) => plan(k).some((t) => donemOf(t) === b)) || sabitler().some((x) => x.bas <= b && (!x.bit || x.bit >= b))) s.add(b);
  return [...s].sort();
});
// Aynı işyerinin farklı yazımları (ör. MEHMET GIDA / MEHMET GİDA) tek adda toplanır.
const adBellek = new Map(), duzBellek = new Map();
function tekAd(f) {
  if (!duzBellek.has(f)) duzBellek.set(f, Sinif.duz(f).replace(/ /g, ''));
  const a = duzBellek.get(f), v = adBellek.get(a), puan = (x) => (x.match(/[çğışöüÇĞİŞÖÜ]/g) || []).length;
  if (!v || puan(f) > puan(v)) adBellek.set(a, f); return adBellek.get(a);
}
const tahminBellek = new Map();
const tahmin = (x) => { const h = x.ham || x.firma; if (!tahminBellek.has(h)) tahminBellek.set(h, Sinif.bul(h)[1]); const t = tahminBellek.get(h); return t !== 'belirsiz' ? t : Sinif.benzer(x.firma, ayarlar().kurallar || []) || x.kat; };
const adlariTara = bellekli(() => { [...ekstreler(), ...hesaplar()].forEach((b) => b.islemler.forEach((x) => tekAd(x.firma))); return true; });
const ayVeri = bellekli((d) => {
  const hs = hesaplar().filter((x) => x.donem === d), es = donemEkstre(d), e = es[0] || null, k = kural(), cok = es.length > 1;
  const son = new Date(Date.UTC(+d.slice(0, 4), +d.slice(5), 0)).getUTCDate();
  let bitis = e ? es.map((x) => x.bitis).sort().pop() : d + '-' + String(son).padStart(2, '0'), bas = e ? es.map((x) => x.baslangic).sort()[0] : d + '-01';
  // Ekstresi henüz gelmemiş kart dönemi, önceki ekstrenin kesiminden ertesi gün başlar.
  if (!e && eller().some((x) => x.kart && x.donem === d && x.tarih < bas)) { const o = donemEkstre(ekleAy(d, -1)).map((x) => x.bitis).sort().pop(); if (o) bas = ekleGun(o, 1); }
  adlariTara();
  const r = [...es.flatMap((q) => q.islemler.map((x) => ({...x, id: q.pdf + x.id, firma: tekAd(x.firma), kat: tahmin(x), ...(cok ? {bnk: bankaAd(q)} : {})}))), ...eller().filter((x) => x.donem === d).map((x) => ({...x, id: x.belge, tur: x.tutar < 0 ? 'iade' : 'alis', el: true, ...(x.taksit ? {no: x.taksit[0], say: x.taksit[1]} : {})})),
    ...hesapSatir(d), ...sabitler().filter((x) => x.bas <= d && (!x.bit || x.bit >= d)).map((x) => ({id: x.belge + d, belge: x.belge, firma: x.ad, kat: x.kat, tutar: x.tutar, tarih: d + '-' + String(Math.min(x.gun, son)).padStart(2, '0'), tur: 'sabit', sb: true})),
    ...krediler().flatMap((x) => { const p = plan(x); return p.map((t, i) => ({id: x.belge + i, belge: x.belge, firma: x.ad, kat: 'kredi', tutar: x.tutar, tarih: t, tur: 'kredi', kno: i + 1, ksay: p.length})).filter((y) => donemOf(y.tarih) === d); }),
    ...B.kartHarcama().filter((x) => kartDonem(x.tarih) === d)]
    .map((x) => ({...x, kat: k.get(x.firma) || x.kat}));
  return {donem: d, bnkS: [...new Set([...es.map((x) => x.banka), ...hs.map((x) => `h-${x.banka}${x.bas > d + '-01' || x.bitis < d + '-' + son && d < bugun().slice(0, 7) ? '-yarim' : ''}`), ...r.filter((x) => x.el && x.kart && x.kart !== '?').map((x) => x.kart)])].sort().join(), bas, bitis, gunSon: r.reduce((a, x) => x.tarih > a && x.tarih.slice(0, 7) <= d ? x.tarih : a, bitis), e, es, r, toplam: top_(r), maas: es.reduce((a, x) => x.maas || a, 0) || hs.reduce((a, x) => a + (x.maas || 0), 0) || ayarlar().maas || 0, hs};
});
// Tüm ekstre satırları, güncel kategorileriyle.
const kartSatirlari = bellekli(() => { adlariTara(); const k = kural(); return ekstreler().flatMap((e) => e.islemler.map((x) => { const f = tekAd(x.firma); return {...x, firma: f, kat: k.get(f) || tahmin(x), donem: e.donem, anahtar: e.pdf + x.id}; })).concat([...new Set(hesaplar().map((e) => e.donem))].flatMap((d) => hesapSatir(d).map((x) => ({...x, kat: k.get(x.firma) || x.kat, donem: d, anahtar: x.id})))); });
const grupla = (r, al) => {
  const m = new Map();
  r.forEach((x) => { const a = al(x); if (!m.has(a)) m.set(a, []); m.get(a).push(x); });
  return [...m].map(([ad_, l]) => ({ad: ad_, r: l, t: top_(l), k: kez(l), kat: l[0].kat})).sort((a, b) => b.t - a.t);
};
let sirada = Promise.resolve();
// Yazmalar sırayla gider; ekran hemen güncellenir, kayıt olmazsa geri alınır.
function kaydet(id, veri, sessiz) {
  const eski = D.belgeler.get(id); surum++;
  if (veri) D.belgeler.set(id, veri); else D.belgeler.delete(id);
  if (!sessiz) ciz();
  if (!D.kol) { tost('Kayıt alanına erişilemiyor. Değişiklikler kalıcı olmayacaktır.'); return Promise.resolve(false); }
  const is = sirada.then(() => veri ? D.kol.doc(id).set(veri) : D.kol.doc(id).delete()).then(() => true, () => {
    surum++; if (eski) D.belgeler.set(id, eski); else D.belgeler.delete(id);
    ciz(); tost('Kayıt başarısız. Tarayıcı depolama alanı dolu veya kapalı olabilir.'); return false;
  });
  sirada = is; return is;
}
const kategoriYaz = (firma, kat) => kaydet('ayarlar', {...ayarlar(), kurallar: [...(ayarlar().kurallar || []).filter((k) => k.firma !== firma), {firma, kat}]});
async function baglan() {
  const sure = setTimeout(() => { if (!D.hazir) { D.hata = 'Kayıtlara ulaşılamıyor. Yeniden deneniyor.'; ciz(); } }, 10000);
  const kes = (m) => { clearTimeout(sure); D.hazir = true; D.hata = m; ciz(); };
  try {
    const [db, user] = window.claude ? await Promise.all([claude.use('db'), claude.use('user')]) : [null, null];
    const id = user && await user.id();
    if (!db || !id) { kes('Kayıtlara ulaşılamadı.'); return; }
    const kol = db.collection('data/users/' + id);
    kol.onSnapshot((snap) => {
      if (snap.metadata.fromCache && snap.empty && !D.hazir) return;
      // Kendi kaydettiğimiz değişiklik zaten ekranda; aynı içerik için yeniden çizilmez.
      const yb = new Map(snap.docs.map((d) => [d.id, d.data()])), ayni = D.hazir && !D.hata && !!D.kol && yb.size === D.belgeler.size && [...yb].every(([i, b]) => D.belgeler.get(i) === b); if (ayni) return;
      D.belgeler = yb; surum++;
      if (!snap.metadata.fromCache) { clearTimeout(sure); D.kol = kol; D.hata = ''; }
      const yr = D.hazir ? null : yerAl(); D.hazir = true; ciz(); if (yr != null) scrollTo({top: G.kat ? yr : konumAl(yr), behavior: 'instant'});
    }, () => kes('Kayıtlara ulaşılamadı. Uygulamayı kapatıp yeniden açın.'));
  } catch { kes('Kayıtlara ulaşılamadı. Uygulamayı kapatıp yeniden açın.'); }
}

// Sahne ölçüsü bellekte tutulur; her çizimde sormak tarayıcıyı ara yerleşime zorlar.
let boylar = {}, eW = innerWidth, eH = innerHeight;
addEventListener('resize', () => { if (innerWidth !== eW || (innerWidth >= 900 && innerHeight !== eH)) boylar = {}; eW = innerWidth; eH = innerHeight; });
function boy() { const m = G.mod + ($('#hero').classList.contains('ayli') ? '-ayli' : ''); let b = boylar[m]; if (!b || !b.W) { const e = $('#sahne'); b = boylar[m] = {W: e.clientWidth, H: e.clientHeight}; } return b; }
// Geçiş sürerken gelen fiyat gibi arka plan güncellemeleri, geçiş ya da açık pencere bitince uygulanır.
let sonGecis = 0, bekSure = 0, bekIs = null;
function sakin(f) { bekIs = f || bekIs; clearTimeout(bekSure); if (!bekIs || kilitY != null) return; const k = sonGecis + 650 - performance.now(); if (k <= 0) { const i = bekIs; bekIs = null; i(); } else bekSure = setTimeout(sakin, k); }
addEventListener('kilit', () => sakin());

// ---------- Baloncuk fiziği ----------
let anim = 0, dugum = [], sahneAnahtar = '';
function balonlar(ogeler, tikla, koyuZemin) {
  cancelAnimationFrame(anim);
  const {W, H} = boy();
  const og = ogeler.filter((o) => o.t > 0), T = og.reduce((a, o) => a + o.t, 0) || 1;
  const taban = 15, k = Math.sqrt(0.56 * W * H / Math.PI / T);
  const enb = Math.min(H, W) / 2.7;
  const olc = Math.min(1, enb / (k * Math.sqrt(og[0] ? og[0].t : 1)));
  const svg = s('svg', {class: 'sv', role: 'group', 'aria-label': 'Harcama baloncukları'});
  dugum = og.map((o, i) => {
    const r = Math.max(taban, k * olc * Math.sqrt(o.t)), a = i * 2.4;
    const g = s('g', {class: 'b', tabindex: 0, role: 'button', 'aria-label': `${o.ad}, ${tl(o.t)} TL`});
    const ic = s('g', {class: 'ic'}, s('circle', {r, fill: o.renk}));
    const kel = o.ad.split(/[ ,]+/).filter((w) => !['ve'].includes(w)), yazi = Tema.oku(o.renk, Tema.s.koyu);
    if (r > 30) {
      const b = Math.min(17, Math.max(13, r / 3.6)), sig = Math.floor(r * 1.72 / (b * 0.58));
      let l1 = o.kisa || kel[0]; if (!o.kisa && kel[1] && (l1 + ' ' + kel[1]).length <= sig) l1 += ' ' + kel[1];
      if (l1.length > sig) l1 = l1.slice(0, Math.max(2, sig - 1)) + '…';
      if (o.simge && r > 46) { const ii = sim(o.kat); koy(ii, {x: -11, y: -r * 0.62, width: 22, height: 22, st: {color: yazi, width: '22px', height: '22px'}}, []); ic.append(ii); }
      ic.append(s('text', {y: r > 46 ? 2 : -1, fill: yazi, 'font-size': b}, l1), s('text', {y: (r > 46 ? 2 : -1) + b * 1.25, fill: yazi, 'font-size': b + 1}, r > 40 ? tl(o.t) : kisa(o.t)));
    } else if (o.simge) { const ii = sim(o.kat), b = Math.min(22, r * 1.15); koy(ii, {x: -b / 2, y: -b / 2, st: {color: yazi, width: b + 'px', height: b + 'px'}}, []); ii.setAttribute('width', b); ii.setAttribute('height', b); ic.append(ii); }
    else if (r > 17) ic.append(s('text', {y: 4.5, fill: yazi, 'font-size': 13}, kisa(o.t)));
    Efekt.susle(ic, r, yazi); g.append(ic); svg.append(g);
    if (!AZ) { ic.style.transform = 'scale(0)'; setTimeout(() => { ic.style.transform = ''; }, 16 + i * 12); }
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
  const dongu = () => { durgun = adim() < 0.12 ? durgun + 1 : 0; yerles(); anim = durgun < 8 ? requestAnimationFrame(dongu) : 0; };
  const uyan = () => { durgun = 0; if (!anim) anim = requestAnimationFrame(dongu); };
  for (let i = 0; i < (AZ ? 400 : 90); i++) adim();
  yerles(); anim = 0; if (!AZ) uyan();
  return svg;
}
function halka(ogeler, tikla, merkez, koyuZemin) {
  const {W, H} = boy(), R = Math.min(W, H) / 2 - 26, C = 2 * Math.PI * R;
  const og = ogeler.filter((o) => o.t > 0), T = og.reduce((a, o) => a + o.t, 0) || 1;
  const svg = s('svg', {class: 'sv', role: 'group', 'aria-label': 'Harcama dağılımı'});
  const yazi = koyuZemin ? Tema.oku(renk(G.kat), Tema.s.koyu) : Tema.s.on, simgeler = []; let o0 = 0;
  const y1 = s('text', {x: W / 2, y: H / 2 - 4, fill: yazi, 'text-anchor': 'middle', 'font-size': 16, 'font-weight': 700}, merkez[0]);
  const y2 = s('text', {x: W / 2, y: H / 2 + 26, fill: yazi, 'text-anchor': 'middle', 'font-size': 28, 'font-weight': 800}, merkez[1]);
  let secili = null;
  const segler = og.map((o, i) => {
    const L = o.t / T * C, bas = o0; o0 += L;
    if (o.simge && L > 34) { const a = (bas + L / 2) / R - Math.PI / 2, i_ = sim(o.kat); koy(i_, {x: W / 2 + Math.cos(a) * R - 10, y: H / 2 + Math.sin(a) * R - 10, width: 20, height: 20, st: {color: Tema.oku(o.renk, Tema.s.koyu), width: '20px', height: '20px', 'pointer-events': 'none'}}, []); simgeler.push(i_); }
    const c = s('circle', {class: 'seg', cx: W / 2, cy: H / 2, r: R, stroke: o.renk, 'stroke-width': 38, transform: `rotate(-90 ${W / 2} ${H / 2})`, tabindex: 0, role: 'button', 'aria-label': `${o.ad}, ${tl(o.t)} TL`, 'stroke-dasharray': `0 ${C}`, 'stroke-dashoffset': 0});
    if (koyuZemin) c.style.opacity = 1 - (i % 2) * 0.32;
    setTimeout(() => { c.setAttribute('stroke-dasharray', `${Math.max(1, L - 2.5)} ${C}`); c.setAttribute('stroke-dashoffset', -bas); }, AZ ? 0 : 40);
    const sec = () => {
      if (secili === o) { tikla(o, {x: W / 2, y: H / 2}); return; }
      secili = o; segler.forEach((x) => x.setAttribute('stroke-width', 38)); c.setAttribute('stroke-width', 50);
      y1.textContent = o.ad.length > 20 ? o.ad.slice(0, 19) + '…' : o.ad; y2.textContent = tl(o.t);
      y3.textContent = 'Ayrıntı için yeniden dokunun';
    };
    c.addEventListener('click', sec); c.addEventListener('keydown', (e) => { if (e.key === 'Enter') sec(); });
    return c;
  });
  const y3 = s('text', {x: W / 2, y: H / 2 + 50, fill: yazi, 'text-anchor': 'middle', 'font-size': 13}, W < 320 ? 'Dilime dokunun' : 'Ayrıntı için dilime dokunun');
  svg.append(...segler, Tugla.acik() ? Tugla.halka(W / 2, H / 2, R, simgeler) : '', ...simgeler, y1, y2, y3); return svg;
}

// ---------- Üst alan ----------
let sonTutar = 0;
function sayac(hedef) {
  const e = $('#tut'), bas = sonTutar, t0 = performance.now(); sonTutar = hedef;
  const yaz = (v) => { if (e.firstChild && e.firstChild.nodeType === 3 && e.childNodes.length === 2) e.firstChild.nodeValue = tl(v); else e.replaceChildren(tl(v), h('small', {}, ' TL')); };
  if (AZ || bas === hedef) { yaz(hedef); return; }
  const f = (t) => { const p = Math.max(0, Math.min(1, (t - t0) / 420)), y = 1 - (1 - p) ** 3; if (sonTutar !== hedef) return; yaz(bas + (hedef - bas) * y); if (p < 1) requestAnimationFrame(f); };
  requestAnimationFrame(f); setTimeout(() => { if (sonTutar === hedef) yaz(hedef); }, 600);
}
let ustKat = null;
// Kategori açıkken üst alan o kategorinin rengini alır; yazılar rengin açıklığına göre beyaz ya da koyu olur.
function katZemin(H, z) {
  const y = z && Tema.oku(z, Tema.s.koyu), v = {'--on': y, '--onmut': z && Tema.yeter(Tema.kar(y, z, 0.14), z), '--cam': y && (y === '#ffffff' ? 'rgba(255,255,255,.16)' : 'rgba(0,0,0,.12)')};
  for (const [a, b] of Object.entries(v)) if (z) H.style.setProperty(a, b); else H.style.removeProperty(a);
  if (z) { CARK.on = y; CARK.koyu = y === '#ffffff' ? y : Tema.kar(y, '#000000', 0.62); }
}
// Kategori açıkken sağ kenarda üç ay durur: seçili ay büyüktür, ötekiler uzaklaştıkça küçülür.
// Aya dokununca ya da liste yukarı aşağı kaydırılınca o aya geçilir; aylar büyüyüp küçülerek yer değiştirir.
let aylAn = '', aylL = [];
const AYB = [[86, 1, 1], [54, 0.69, 0.92], [46, 0.58, 0.8]]; // uzaklığa göre [yükseklik, ölçek, belirginlik]
const ayGit = (d) => { if (d && d !== G.ay) { G.ay = d; ciz(true); } };
const CARK = {on: '#0a303a', koyu: '#04141a', p: 0, hedef: 0, raf: 0, sn: 0}; // p: çarkın yeri; tam sayı seçili ayı, ara değer iki ay arasını gösterir
function carkYaz(p) {
  const e = $('#ayl'), l = [...e.querySelectorAll('button')], son = l.length - 1, q = Math.max(0, Math.min(son, p)), bas = Math.max(0, Math.min(q - 1, son - 2)); CARK.p = p;
  let y = 0; const yer = l.map((_, i) => {
    const u = Math.min(2, Math.abs(i - q)), k = Math.min(1, u | 0), f = u - k, o = AYB[k].map((x, j) => x + (AYB[k + 1][j] - x) * f), g = Math.max(0, Math.min(1, i - bas + 1, bas + 3 - i)), m = y + o[0] * g / 2; y += o[0] * g; return [m, o, g, u];
  });
  const kay = (q - p) * 26; let sec = 0, top = 0;
  l.forEach((b, i) => {
    const [m, [, o, s_], g, u] = yer[i], Y = m - y / 2 + kay, w = Math.max(0, 1 - u); sec += Y * w; top += w;
    b.style.transform = `translateY(${Y.toFixed(1)}px) translateY(-50%) scale(${(o * (0.8 + 0.2 * g)).toFixed(3)})`; b.style.opacity = (s_ * g).toFixed(3); b.style.visibility = g ? '' : 'hidden';
    b.style.setProperty('--s', Math.min(1, u * 0.74).toFixed(3)); b.style.setProperty('--y', i < q ? 'to top' : 'to bottom');
    b.style.fontWeight = Math.round(560 + 340 * w); b.style.color = w ? Tema.kar(CARK.on, CARK.koyu, w) : ''; // seçili aya yaklaştıkça kalınlaşır ve koyulaşır
  });
  // Kenardaki tırtık: dönen bir çarkın dişleri; seçili ayın hizasında uzar.
  const R = 118, ar = 0.082, ot = ((p * 0.52) % ar + ar) % ar; let d = ''; sec = top ? sec / top : 0;
  for (let a = -1.4 - ot; a < 1.4; a += ar) { const t = R * Math.sin(a); d += `M16 ${(t + 150).toFixed(1)}h${(-(3.5 + 9 * Math.exp(-(((t - sec) / 19) ** 2)))).toFixed(1)}`; }
  $('#tir path')?.setAttribute('d', d);
}
const tirtik = (ac) => { clearTimeout(CARK.sn); if (ac) $('#ayl').classList.add('don'); CARK.sn = setTimeout(() => $('#ayl').classList.remove('don'), 650); };
function carkGit(h_, hiz = 0) { // yaylanarak yerine oturur
  cancelAnimationFrame(CARK.raf); CARK.hedef = h_; if (AZ || Math.abs(CARK.p - h_) < 0.002) { carkYaz(h_); return; }
  let v = hiz, t0 = performance.now(); tirtik(true);
  const adim = (t) => {
    let s_ = Math.min(0.05, Math.max(0, (t - t0) / 1000)), p = CARK.p; t0 = t;
    for (; s_ > 0; s_ -= 0.004) { const k = Math.min(0.004, s_); v += (-190 * (p - h_) - 22 * v) * k; p += v * k; }
    if (Math.abs(p - h_) < 0.002 && Math.abs(v) < 0.02) { carkYaz(h_); tirtik(); return; }
    carkYaz(p); CARK.raf = requestAnimationFrame(adim);
  }; CARK.raf = requestAnimationFrame(adim);
}
function ayListe(v) {
  const e = $('#ayl'), dl = donemler(), l = aylL = G.kat && v && dl.length > 1 ? [...dl].reverse() : [];
  $('#hero').classList.toggle('ayli', l.length > 1); if (l.length < 2) { aylAn = ''; cancelAnimationFrame(CARK.raf); e.replaceChildren(); return; }
  const t = l.map((x) => top_(ayVeri(x).r.filter((y) => y.kat === G.kat))), an = G.kat + gizli + l + t, n = l.indexOf(G.ay), ilk = !aylAn; if (an !== aylAn) {
    aylAn = an; e.replaceChildren(s('svg', {id: 'tir', viewBox: '0 0 16 300', 'aria-hidden': 'true'}, s('path', {d: '', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.5, 'stroke-linecap': 'round'})), ...l.map((x, i) => h('button', {type: 'button', 'data-d': x, onclick: () => ayGit(x)}, h('span', {}, AYLAR[+x.slice(5) - 1]), h('b', {st: {'--f': Math.min(1, 6.3 / Math.max(1, tl(t[i]).length)).toFixed(3)}}, tl(t[i])))));
    if (ilk) { CARK.p = n; tirtik(true); } carkYaz(CARK.p);
  }
  const bas = Math.max(0, Math.min(n - 1, l.length - 3));
  e.querySelectorAll('button').forEach((b, i) => { b.inert = i < bas || i > bas + 2; if (i === n) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
  if (CARK.hedef !== n || ilk) carkGit(n); else carkYaz(CARK.p);
}
{ // çark parmağı izler: yukarı kaydırınca eski aya, aşağı kaydırınca yeni aya döner, bırakınca en yakın aya oturur
  const e = $('#ayl'), ADIM = 62; let y0 = null, p0 = 0, kay = false, iz = [];
  e.addEventListener('pointerdown', (o) => { if (!o.isPrimary || aylL.length < 2) return; cancelAnimationFrame(CARK.raf); y0 = o.clientY; p0 = CARK.p; kay = false; iz = [[o.timeStamp, o.clientY]]; });
  e.addEventListener('pointermove', (o) => {
    if (y0 == null || !o.isPrimary) return; const f = o.clientY - y0; if (!kay) { if (Math.abs(f) < 5) return; kay = true; try { e.setPointerCapture(o.pointerId); } catch { /* yok */ } }
    iz.push([o.timeStamp, o.clientY]); while (iz.length > 2 && o.timeStamp - iz[0][0] > 90) iz.shift();
    const p = p0 - f / ADIM, son = aylL.length - 1, as = p < 0 ? p : p > son ? p - son : 0; carkYaz(as ? p - as + as / (1 + 1.6 * Math.abs(as)) : p); tirtik(true);
  });
  const birak = (o) => {
    if (y0 == null || !o.isPrimary) return; y0 = null; if (!kay) { carkGit(CARK.hedef); return; }
    const a = iz[0], z = iz.at(-1), v = o.type === 'pointerup' && z[0] > a[0] && o.timeStamp - z[0] < 60 ? -(z[1] - a[1]) / (z[0] - a[0]) * 1000 / ADIM : 0;
    const n = Math.max(0, Math.min(aylL.length - 1, Math.round(CARK.p + Math.max(-1.5, Math.min(1.5, v * 0.13))))); carkGit(n, Math.max(-9, Math.min(9, v))); ayGit(aylL[n]);
  };
  for (const k of ['pointerup', 'pointercancel']) e.addEventListener(k, birak);
  e.addEventListener('click', (o) => { if (kay) { o.stopPropagation(); o.preventDefault(); kay = false; } }, true);
}
function ustCiz(v) {
  const dl = donemler(), i = dl.indexOf(G.ay), H = $('#hero');
  $('#geri').disabled = !G.kat && i <= 0; $('#ileri').disabled = i < 0 || i >= dl.length - 1; $('#ileri').style.visibility = G.kat ? 'hidden' : '';
  $('#geri').setAttribute('aria-label', G.kat ? 'Tüm harcamalara dön' : 'Önceki ay');
  katZemin(H, G.kat && renk(G.kat)); H.classList.toggle('kat', !!G.kat); $('#sel').classList.toggle('ac', !!G.kat); if (G.kat) $('#sel').style.background = renk(G.kat);
  ayListe(v);
  if (!v) { $('#ayad').textContent = D.hazir ? 'Cüzdan' : 'Yükleniyor'; $('#mb').hidden = true; altCiz(null); if (D.hazir) { sayac(0); $('#om').textContent = 'Kayıtlı harcama bulunmuyor'; } return; }
  const r = G.kat ? v.r.filter((x) => x.kat === G.kat) : v.r, t = G.kat ? top_(r) : v.toplam;
  $('#ayad').replaceChildren(h('span', {}, G.kat ? ad(G.kat) : ayAd(G.ay)), h('small', {class: 'om'}, v.e ? `${v.es.length > 1 ? `${v.es.length} ekstre` : 'Ekstre'} ${gunK(v.bas)} – ${gunK(v.bitis)}` : `${gunK(v.bas)} – ${gunK(v.bitis)}`));
  sayac(t);
  $('#mb').hidden = !!G.kat || !v.maas;
  $('#mb').classList.toggle('asim', v.maas > 0 && t > v.maas); $('#mb i').style.width = Math.min(100, v.maas ? t / v.maas * 100 : 0) + '%';
  const kalan = v.maas - t;
  $('#om').textContent = G.kat ? `${kez(r) ? kez(r) + ' işlem, ' : ''}toplam harcamadaki payı ${yuz(t / (v.toplam || 1))}`
    : v.maas ? `Gelir kullanımı ${yuz(t / v.maas)}, ${kalan >= 0 ? `kalan ${tl(kalan)} TL` : `aşım ${tl(-kalan)} TL`}` : `${kez(v.r)} işlem. Gelir bilgisi Ayarlar bölümünden eklenebilir.`;
  const gor = gorSec(); H.dataset.gor = G.kat ? 'balon' : gor; altCiz(v);
  const an = [gizli, Tema.s.id, JSON.stringify(Tema.s.v), G.ay, G.kat, gor, boy().W, boy().H, v.maas, JSON.stringify(ayarlar().limitler || 0), (onceki(v) || {}).toplam, bugun(), v.r.map((x) => x.kat + x.tarih + x.tutar).join()].join('|');
  if (an === sahneAnahtar) return; sahneAnahtar = an;
  const ogeler = G.kat ? grupla(r, (x) => x.firma).map((g) => ({...g, renk: Tema.oku(renk(G.kat), Tema.s.koyu) === '#ffffff' ? Tema.kar(renk(G.kat), '#ffffff', 0.86) : Tema.s.koyu})) : grupla(v.r, (x) => x.kat).map((g) => ({...g, kat: g.ad, ad: ad(g.ad), kisa: KISA[g.ad], renk: renk(g.ad), simge: true}));
  const tikla = (o, n) => { if (G.kat) firmaAc(o.ad); else katAc(o.kat, n); };
  cancelAnimationFrame(anim); anim = 0; const koyuZ = !!G.kat, zemin = koyuZ ? renk(G.kat) : Tema.s.hero, lim = koyuZ && (ayarlar().limitler || []).find((l) => l.kat === G.kat), once = onceki(v);
  const og = ogeler.filter((o) => o.t > 0), d = {v, r, t, og, tikla, zemin, kat: G.kat, on: koyuZ ? Tema.oku(zemin, Tema.s.koyu) : Tema.s.on, act: koyuZ ? Tema.oku(zemin, Tema.s.koyu) : Tema.s.v['--olc'], once, onceR: once && (koyuZ ? once.r.filter((x) => x.kat === G.kat) : once.r), gunAc: (g) => gunAc(g, v), kalanAc: (o) => kalanAc(o),
    kap: koyuZ ? (lim ? {t: lim.tutar, ad: 'Limit', kalan: 'Limitten kalan', asim: 'Limit aşımı'} : null) : v.maas ? {t: v.maas, ad: 'Gelir', kalan: 'Gelirden kalan', asim: 'Gelir aşımı'} : null, gelirAc: koyuZ ? null : gelirAc};
  $('#sahne').replaceChildren(!og.length ? h('p', {class: 'syok'}, 'Bu dönemde gösterilecek harcama yok.') : gor === 'balon' ? balonlar(ogeler, tikla, koyuZ) : gor === 'halka' ? halka(ogeler, tikla, [G.kat ? 'Toplam' : 'Harcanan', tl(t)], koyuZ) : GR.cizer[gor](d));
}
// Dönem karşılaştırması yalnızca iki dönemde de aynı bankaların ekstresi varsa anlamlıdır.
function onceki(v) { const dl = donemler(), o = dl[dl.indexOf(v.donem) - 1], y = o && ayVeri(o), b = (x) => x.bnkS; if (!v.e && v.gunSon > bugun()) return null; return y && o === ekleAy(v.donem, -1) && b(y) === b(v) && y.toplam > 0 ? y : null; }

// ---------- Orta alan görünümleri ve kısa bilgiler ----------
const gorAyar = () => { const a = ayarlar().orta || {}, acik = GR.SIRA.filter((g) => !(a.kapali || []).includes(g)); return {acik: acik.length ? acik : ['balon'], bilgi: a.bilgi || ['fark', 'ortalama', 'zirve']}; };
const gorSec = () => { const {acik} = gorAyar(); return acik.includes(G.gor) ? G.gor : acik[0]; };
// Görünüm değişince yalnız üst alan çizilir; alttaki bölümler aynı kalır, yeniden canlanmaz.
function gorKoy(g) { G.gor = g; yerel.yaz('gor', g); if (G.mod === 'harcama' && G.ay && donemler().includes(G.ay) && $('#ic').childNodes.length) ustCiz(ayVeri(G.ay)); else ciz(); }
const gunAc = (t, v) => { const l = v.r.filter((x) => x.tarih === t && (!G.kat || x.kat === G.kat)), g = grupla(l, () => t)[0], [b, ...k] = gunDetay(t, g); pencere([b, G.kat && h('span', {}, ad(G.kat))], k); };
const kalanAc = (o) => pencere([h('h2', {}, o.ad), h('span', {}, `Toplam ${tl(o.t)} TL`)], h('div', {}, o.kalan.map((x) => satir({kat: x.kat, ad: x.ad, alt: `${x.k} işlem`, t: x.t, yan: 'TL', git: () => { kapat(); if (G.kat) setTimeout(() => firmaAc(x.ad), 260); else katAc(x.kat); }}))));
// ad, açıklama, (dönem) => [değer, alt yazı, dokununca] ya da null
const BILGI = {
  fark: ['Önceki döneme göre', 'Harcama arttı mı, azaldı mı', (v) => { const o = onceki(v); if (!o) return null; const suruyor = !v.e && v.gunSon > bugun(), a = GR.seri(v, v.r, true), b = GR.seri(o, o.r, false), x = a.d[a.d.length - 1], y = suruyor ? b.d[Math.min(a.d.length, b.d.length) - 1] : b.d[b.d.length - 1]; if (!(y > 0)) return null; const f = x - y; return [`${f > 0 ? '+' : f < 0 ? '−' : ''}${yuz(Math.abs(f) / y)}`, Math.abs(f) < 1 ? 'aynı düzeyde' : `${f > 0 ? '+' : '−'}${kisa(Math.abs(f))} TL`, () => gorAyar().acik.includes('akis') ? gorKoy('akis') : sekme('aylar')]; }],
  ort: ['Ortalamanıza göre', 'Son üç ayın ortalamasıyla fark', (v) => { const k = AN.kiyas(v.donem + '|kat'); if (!k.n || !(k.ort > 0)) return null; const f = k.toplam - k.ort; return [`${f > 0 ? '+' : f < 0 ? '−' : ''}${yuz(Math.abs(f) / k.ort)}`, `${f > 0 ? '+' : '−'}${kisa(Math.abs(f))} TL`, () => AN.tumu(v.donem)]; }],
  ortalama: ['Günlük ortalama', 'Dönemde güne düşen harcama', (v) => { const s0 = v.e ? v.bitis : v.gunSon, b = s0 > bugun() && bugun() >= v.bas ? bugun() : s0, n = Math.round((Date.parse(b) - Date.parse(v.bas)) / 864e5) + 1, t = top_(v.r.filter((x) => x.tarih >= v.bas && x.tarih <= b)); return n > 0 && t > 0 ? [`${tl(t / n)} TL`, `${n} günde`, () => sekme('gun')] : null; }],
  zirve: ['En yüksek gün', 'En çok harcanan gün', (v) => { const g = grupla(v.r.filter((x) => x.tarih >= v.bas && x.tarih <= v.gunSon), (x) => x.tarih)[0]; return g && g.t > 0 ? [gunK(g.ad), `${kisa(g.t)} TL`, () => gunAc(g.ad, v)] : null; }],
  kalan: ['Gelirden kalan', 'Gelir girildiyse gösterilir', (v) => { if (!v.maas) return null; const k = v.maas - v.toplam, n = Math.round((Date.parse(v.bitis) - Date.parse(bugun())) / 864e5) + 1; return [`${tl(k)} TL`, k > 0 && n > 0 && bugun() >= v.bas ? `günde ${tl(k / n)} TL` : k < 0 ? 'gelir aşıldı' : `gelirin ${yuz(k / v.maas)} kadarı`, gelirAc]; }],
  buyuk: ['En büyük harcama', 'Tek seferde en yüksek işlem', (v) => { const x = v.r.filter((y) => y.tur === 'alis').reduce((a, y) => !a || y.tutar > a.tutar ? y : a, null); return x && [`${tl(x.tutar)} TL`, x.firma, () => firmaAc(x.firma)]; }],
  sik: ['En sık işyeri', 'En çok işlem yapılan yer', (v) => { const g = grupla(v.r.filter((x) => x.tur === 'alis'), (x) => x.firma).sort((a, b) => b.k - a.k || b.t - a.t)[0]; return g && g.k > 1 ? [g.ad, `${g.k} işlem, ${kisa(g.t)} TL`, () => firmaAc(g.ad)] : null; }],
  islem: ['İşlem sayısı', 'Adet ve ortalama tutar', (v) => { const l = v.r.filter((x) => x.tur === 'alis'); return l.length ? [String(l.length), `ortalama ${tl(top_(l) / l.length)} TL`, () => sekme('firma')] : null; }],
  taksit: ['Taksitler', 'Bu döneme düşen taksit tutarı', (v) => { const l = v.r.filter((x) => x.say > 1 && x.tutar > 0); return l.length ? [`${tl(top_(l))} TL`, `${l.length} taksitli işlem`, () => listeAc('Taksitli işlemler', l, (x) => `${x.no}/${x.say} taksit`)] : null; }],
  borc: ['Kart borcu', 'Ödenecek toplam ve en yakın tarih', (v) => { const l = borcListe(v.donem).filter((e) => !e.odendi && borcu(e) > 0); if (!l.length) return null; const y = l.filter((e) => e.sonOdeme && e.sonOdeme >= bugun()).sort((a, b) => a.sonOdeme < b.sonOdeme ? -1 : 1)[0]; return [`${tl(l.reduce((a, e) => a + borcu(e), 0))} TL`, y ? `son gün ${gunK(y.sonOdeme)}` : `${l.length} kart`, () => { const b = document.querySelector('.brc'); if (b) b.closest('section').scrollIntoView({behavior: AZ ? 'auto' : 'smooth', block: 'start'}); else sekme('ozet'); }]; }],
};
function altCiz(v) {
  const e = $('#alt'); if (!v) { e.replaceChildren(); return; }
  const {acik, bilgi} = gorAyar(), g0 = gorSec(), b = G.kat ? [] : bilgi.map((k) => BILGI[k] && [BILGI[k][0], BILGI[k][2](v)]).filter((x) => x && x[1]);
  e.replaceChildren(...[acik.length > 1 && h('div', {class: 'gor', role: 'group', 'aria-label': 'Görünüm'}, acik.map((g) => h('button', {'aria-label': GR.TUR[g][0] + ' görünümü', 'aria-pressed': String(g === g0), onclick: () => gorKoy(g)}, GR.gorSimge(g)))),
    h('p', {class: 'ipu'}, h('b', {}, GR.TUR[g0][0]), ' ', G.kat && g0 === 'kavanoz' ? 'Limit varsa boş kısım limitten kalandır.' : GR.TUR[g0][3]),
    b.length > 0 && h('div', {class: 'blg', st: {'--s': b.length}}, b.map(([a, [d, y, f]]) => h('button', {type: 'button', onclick: f}, h('small', {}, a), h('b', {}, d), h('span', {}, y))))].filter(Boolean));
}
let katAy = null; // karşılaştırma bitince başlanan aya dönülür
let katY = 0; // kategoriden dönünce liste kaldığı yerden görünür
function katAc(k, n) {
  const sel = $('#sel'), hr = $('#hero').getBoundingClientRect(), sr = $('#sahne').getBoundingClientRect();
  if (k) { sel.style.background = renk(k); sel.style.left = (n ? sr.left - hr.left + n.x : hr.width / 2) + 'px'; sel.style.top = (n ? sr.top - hr.top + n.y : hr.height / 2) + 'px'; void sel.offsetWidth; }
  if (k && !G.kat) katY = G.sekme === 'ozet' ? scrollY : 0;
  if (k && !G.kat) katAy = G.ay; if (!k && katAy) { if (donemler().includes(katAy)) G.ay = katAy; katAy = null; }
  G.kat = k; if (k) G.sekme = 'ozet'; ciz(true);
  scrollTo({top: k ? 0 : katY, behavior: 'instant'});
}

// ---------- Ortak parçalar ----------
// isr: kontrol edilmesi önerilen harcama işareti
const satir = (o) => h('button', {class: 'sat' + (o.isr ? ' isr' : ''), onclick: o.git}, o.isr ? h('span', {class: 'fisw'}, fis(o.kat), h('i', {class: 'unl', role: 'img', 'aria-label': 'Kontrol edin'}, '!')) : fis(o.kat), h('span', {}, h('b', {}, o.ad), h('span', {class: 'mut kk'}, o.alt), o.oran != null && h('span', {class: 'cu', st: {'--k': renk(o.kat), '--w': Math.max(1, Math.min(100, o.oran * 100)) + '%'}}, h('i'))), h('span', {class: 'sag'}, h('b', {}, tl(o.t)), h('span', {class: 'mut kk'}, o.yan)));
const turAd = (x) => [x.tur === 'iade' ? 'iade' : x.tur === 'eski' ? 'önceki dönem taksiti' : x.tur === 'ucret' ? 'banka ücreti' : x.tur === 'kredi' ? `${x.kno}/${x.ksay} taksit${x.tarih > bugun() ? ', ödeme bekliyor' : ''}` : x.tur === 'sabit' ? 'sabit ödeme' + (x.tarih > bugun() ? ', ödeme bekliyor' : '') : x.el ? (x.gor ? 'ekran görüntüsünden' : 'elle eklendi') + (x.yok ? ', ekstrede bulunamadı' : '') : x.birikim ? 'birikim alımı' : '', x.say ? `${x.no}/${x.say} taksit` : '', x.bnk || ''].filter(Boolean).join(', ');

// ---------- Özet ----------
function ozet(v) {
  if (G.kat) return katPanel(v);
  const gr = grupla(v.r, (x) => x.kat), lim = new Map((ayarlar().limitler || []).map((l) => [l.kat, l.tutar]));
  const bel = grupla(v.r.filter((x) => x.kat === 'belirsiz'), (x) => x.firma), enb = Math.max(1, ...gr.map((g) => g.t));
  const rs = RS.acik(v.donem), kiy = AN.kiyas(v.donem + '|kat'), art = new Map(kiy.n ? kiy.l.filter((x) => x.f >= 300 && x.o > 0 && x.f / x.o >= 0.25).map((x) => [x.ad, x]) : []);
  const kis = gr.length > 6 && !G.hepsi ? gr.filter((x, i) => i < 5 || x.ad === 'gonderim') : gr, dik = (sinif, im, b, m, git) => h('button', {class: 'dks ' + sinif, onclick: git}, h('i', {'aria-hidden': 'true'}, im), h('span', {}, h('b', {}, b), h('span', {class: 'mut kk'}, m)), ik(IK.sag));
  const onde = HK.onde(v), ftr = RS.faturaOzet(v.donem);
  return [
    onde && HK.giris(v),
    (rs.length > 0 || bel.length > 0 || ftr.ar.length > 0) && h('div', {class: 'dkk'}, rs.length > 0 && dik('acl_', ik(RS.IS), rs.length > 1 ? `${rs.length} harcamayı kontrol edin` : rs[0].baslik, rs.length > 1 ? [...new Set(rs.map((x) => x.firma))].slice(0, 3).join(', ') : rs[0].metin.split('. ')[0], () => RS.ac(v.donem)), ftr.ar.length > 0 && dik('ftr_', ik('M4 17l6-6 4 4 6-8M15 7h5v5'), ftr.ar.length > 1 ? `${ftr.ar.length} faturanız arttı` : `${ftr.ar[0].ad} arttı`, ftr.ar.slice(0, 2).map((x) => `${x.ad} +${yuz(x.oran)}`).join(', '), () => { RS.ac(v.donem); requestAnimationFrame(() => { const e = $('#ftrB'), g = dlg.querySelector('.dg'); if (e) g.scrollTop = e.offsetTop - g.offsetTop - 12; }); }), bel.length > 0 && dik('', '?', 'Kategori seçimi gerekli', `${bel.length} işyeri, ${tl(top_(bel.flatMap((b) => b.r)))} TL`, () => tanit(bel))),
    kurOneri(), borcBolum(v), gelecekKart(v), AN.bolum(v),
    h('section', {class: 'bol'}, h('h2', {}, 'Kategori dağılımı'), h('div', {}, kis.map((g) => {
      const l = lim.get(g.ad), firma = new Set(g.r.map((x) => x.firma)).size, a = art.get(g.ad);
      return satir({kat: g.ad, ad: ad(g.ad), alt: l ? (g.t > l ? `Limit ${tl(g.t - l)} TL aşıldı` : `Kalan limit ${tl(l - g.t)} TL`) : a ? h('span', {class: 'artk'}, `Ortalamadan ${yuz(a.f / a.o)} fazla`) : g.ad === 'kredi' ? `${firma} kredi` : `${firma} işyeri${g.k ? `, ${g.k} işlem` : ''}`, t: g.t, yan: yuz(g.t / (v.toplam || 1)), oran: l ? g.t / l : g.t / enb, git: () => katAc(g.ad)});
    })), gr.length > kis.length && h('button', {class: 'dug sa', onclick: () => { G.hepsi = true; ciz(); }}, `Diğer ${gr.length - kis.length} kategoriyi göster`), G.hepsi && gr.length > 6 && h('button', {class: 'dug sa', onclick: () => { G.hepsi = false; ciz(); }}, 'Daha az göster')),
    !gr.some((x) => x.ad === 'gonderim') && gonBolum(v), ayrintiBolum(v, onde),
  ];
}
// Ana ekranda yer kaplamayan bölümler tek listede durur; dokununca kendi penceresinde açılır.
function ayrintiBolum(v, onde) {
  const kr = krediler().filter((k) => krediDurum(k).kalan > 0), dz = AN.duzenli(), sb = YK.acikS(), ac = (b, alt, g) => () => pencere([h('h2', {}, b), alt && h('span', {}, alt)], g());
  const l = [
    kez(v.r) > 0 && !onde && satirA('ozet', `${AYLAR[+v.donem.slice(5) - 1]} özeti`, '', () => AN.hikaye(v.donem)),
    kez(v.r) > 0 && satirA('yildiz', 'Öne çıkanlar', '', ac('Öne çıkanlar', ayAd(v.donem), () => h('div', {class: 'kar dik_'}, bulgular(v)))),
    dz.length > 0 && satirA('yenile', 'Düzenli ödemeler', `${tl(top_(dz.map((x) => ({tutar: x.t}))))} TL`, ac('Düzenli ödemeler', 'Her ay yinelenen kart işlemleri', () => AN.duzenliBolum())),
    sb.length > 0 && satirA('ev', 'Sabit ödemeler', `${tl(top_(sb))} TL`, () => YK.sabitAc(kapat)),
    ...v.hs.map((e) => satirA('liste', 'Hesap hareketleri', v.hs.length > 1 ? hesapAd(e) : `${tl(hesapTop(e).t)} TL`, () => hesapAc(e.belge))),
    krediler().length > 0 && satirA('belge', 'Krediler', kr.length ? `${tl(top_(kr))} TL` : 'Tamamlandı', ac('Krediler', '', () => krediBolum())),
  ].filter(Boolean);
  return l.length > 0 && h('section', {class: 'grp ayt'}, h('h2', {}, 'Ayrıntılar'), h('div', {}, l));
}
// Kart borçları: güncel dönemde her kartın son ekstresi, geçmiş dönemde yalnız o döneminkiler.
function borcListe(d) {
  const son = donemler(), guncel = son[son.length - 1] === d, m = new Map(); for (const e of ekstreler()) if (guncel ? e.donem <= d : e.donem === d) m.set(e.banka + '|' + (e.kart || ''), e);
  // Kart numarası okunamayan eski kayıt, aynı bankanın yeni ekstresi varsa tekrar sayılmaz.
  return [...m.values()].filter((e) => e.kart || ![...m.values()].some((x) => x !== e && x.banka === e.banka && x.donem > e.donem)).sort((a, b) => borcu(b) - borcu(a));
}
const kalanGun = (t) => Math.round((Date.parse(t) - Date.parse(bugun())) / 864e5);
const odemeYazi = (e) => { if (e.odendi) return 'Ödendi'; if (!e.sonOdeme) return `${ayAd(e.donem)} ekstresi`; const g = kalanGun(e.sonOdeme); return `Son ödeme ${gunAd(e.sonOdeme)}${g > 1 && g <= 45 ? `, ${g} gün kaldı` : g === 1 ? ', yarın' : g === 0 ? ', bugün' : g < 0 && g > -45 ? ', tarihi geçti' : ''}`; };
function borcBolum(v) {
  const l = borcListe(v.donem); if (!l.length) return null;
  const ac = l.filter((e) => !e.odendi && borcu(e) > 0), t = ac.reduce((a, e) => a + borcu(e), 0), as = ac.reduce((a, e) => a + (e.asgari || 0), 0);
  // Tek kart varsa toplam kutusu aynı bilgiyi yinelemez.
  if (l.length === 1) { const e = l[0], ac1 = !e.odendi && e.sonOdeme && kalanGun(e.sonOdeme) <= 3 && kalanGun(e.sonOdeme) > -45; return h('section', {class: 'bol'}, h('h2', {}, 'Kart borcu'), h('button', {class: 'kutu brc tekb', onclick: () => bankaAc(e.belge)}, bankaSimge(e.banka), h('span', {}, h('b', {class: 'brt' + (e.odendi ? ' ode' : '')}, `${tl(borcu(e), 2)} TL`), h('span', {class: 'mut kk' + (ac1 ? ' acil' : '')}, odemeYazi(e)), !e.odendi && e.asgari > 0 && h('span', {class: 'mut kk'}, `Asgari ${tl(e.asgari, 2)} TL`)), ik(IK.sag))); }
  return h('section', {class: 'bol'}, h('h2', {}, 'Kart borçları'), h('div', {class: 'kutu brc'}, h('span', {class: 'mut kk'}, ac.length ? `Ödenecek toplam${l.length > 1 ? `, ${ac.length} kart` : ''}` : 'Tüm kart borçları ödendi'), h('b', {class: 'brt'}, `${tl(t, 2)} TL`), as > 0 && h('span', {class: 'mut kk'}, `Asgari ödeme toplamı ${tl(as, 2)} TL`),
    ac.length > 1 && h('div', {class: 'brs', 'aria-hidden': 'true'}, ac.map((e) => h('i', {st: {background: Tema.s.varlik(BKOD.indexOf(e.banka) * 3 + 1, Ekstre.BANKA[e.banka][2]), flex: `${borcu(e)} 0 0`}})))),
    h('div', {}, l.map((e) => h('button', {class: 'sat', onclick: () => bankaAc(e.belge)}, bankaSimge(e.banka), h('span', {}, h('b', {}, bankaAd(e)), h('span', {class: 'mut kk' + (!e.odendi && e.sonOdeme && kalanGun(e.sonOdeme) <= 3 && kalanGun(e.sonOdeme) > -45 ? ' acil' : '')}, odemeYazi(e))), h('span', {class: 'sag'}, h('b', {class: e.odendi ? 'ode' : ''}, tl(borcu(e))), h('span', {class: 'mut kk'}, e.odendi ? '' : t > 0 && ac.length > 1 ? yuz(borcu(e) / t) : 'TL'))))));
}
function bankaAc(id) {
  const e = ekstreler().find((x) => x.belge === id); if (!e) return; const r = ayVeri(e.donem).r.filter((x) => String(x.id).startsWith(e.pdf + 'i') && !x.belge).sort((a, b) => a.tarih < b.tarih ? 1 : -1);
  const st = (a, d) => d ? h('div', {}, h('dt', {}, a), h('dd', {}, d)) : null;
  pencere([h('h2', {}, bankaAd(e)), h('span', {}, `${ayAd(e.donem)} ekstresi`)], [
    h('dl', {class: 'bil'}, st('Ekstre borcu', e.borc != null ? `${tl(e.borc, 2)} TL` : 'Okunamadı'), st('Asgari ödeme', e.asgari ? `${tl(e.asgari, 2)} TL` : ''), st('Son ödeme tarihi', e.sonOdeme ? gunAd(e.sonOdeme) + ' ' + e.sonOdeme.slice(0, 4) : ''), st('Hesap kesim tarihi', gunAd(e.bitis) + ' ' + e.bitis.slice(0, 4)), st('Dönem harcaması', `${tl(e.toplam, 2)} TL`)),
    anahtarA('tamam', 'Borç ödendi', 'Toplam borçtan düşülür', !!e.odendi, (x) => { const {odendi, ...b} = D.belgeler.get(id); kaydet(id, x ? {...b, odendi: true} : b); }),
    h('div', {class: 'cift'}, PDFLER.has(e.pdf) && h('button', {class: 'dug sa', onclick: () => pdfAc(e.pdf)}, ik(IK.belge), 'PDF’i aç'), !e.odendi && e.sonOdeme && e.sonOdeme >= bugun() && h('button', {class: 'dug sa', onclick: () => { BL.icsIndir(BL.olaylar({kart: true}).filter((x) => x.id === 'od-' + e.belge)); tost('Takvim dosyası hazırlandı.'); }}, ik(IK.gun), 'Takvime ekle'), h('button', {class: 'dug teh', onclick: () => ekstreSil(e)}, ik(IK.cop), 'Ekstreyi sil')),
    h('section', {class: 'bol'}, h('h3', {}, `${r.length} işlem`), h('div', {}, r.map((x) => satir({kat: x.kat, ad: x.firma, isr: RS.isaret(e.donem).m.has(x.id), alt: [gunAd(x.tarih), turAd({...x, bnk: ''})].filter(Boolean).join(', '), t: x.tutar, yan: ad(x.kat), git: () => firmaAc(x.firma)})))),
  ]);
}
function bulgular(v) {
  const al = v.r.filter((x) => x.tur === 'alis'); if (!al.length) return [h('p', {class: 'mut'}, 'Bu dönem için yeterli veri bulunmuyor.')];
  const gun = grupla(v.r, (x) => x.tarih).filter((g) => g.k)[0], sik = [...grupla(al, (x) => x.firma)].sort((a, b) => b.k - a.k || b.t - a.t)[0];
  const tek = [...al].sort((a, b) => b.tutar - a.tutar)[0], kucuk = al.filter((x) => x.tutar <= 250), hs = al.filter((x) => [0, 6].includes(gT(x.tarih).getUTCDay()));
  const n = Math.round((gT(v.bitis) - gT(v.bas)) / 864e5) + 1, ye = top_(v.r.filter((x) => x.kat === 'yeme'));
  const k = (bas, buyuk, alt, kat, sek, git) => h('button', {class: 'kart ' + sek, st: {'--k': renk(kat)}, onclick: git}, h('span', {}, bas), h('div', {}, h('strong', {}, buyuk), h('em', {}, alt)));
  return [
    k('En yüksek harcama günü', gunAd(gun.ad), `${tl(gun.t)} TL, ${gun.k} işlem`, 'yeme', '', () => { G.gun = gun.ad; sekme('gun'); }),
    k('En sık işlem yapılan işyeri', sik.ad, `${sik.k} işlem, ${tl(sik.t)} TL`, 'market', 'kare', () => firmaAc(sik.ad)),
    ye > 0 && k('Günlük yeme içme ortalaması', tl(ye / n) + ' TL', `${n} günlük dönem`, 'alisveris', 'hal', () => katAc('yeme')),
    kucuk.length > 2 && k('Küçük tutarlı işlemler', tl(top_(kucuk)) + ' TL', `250 TL ve altı ${kucuk.length} işlem`, 'yakit', 'kare', () => listeAc('250 TL ve altı işlemler', kucuk)),
    k('En yüksek tutarlı işlem', tl(tek.tutar) + ' TL', tek.firma, 'kuyum', '', () => firmaAc(tek.firma)),
    hs.length > 0 && k('Hafta sonu payı', yuz(top_(hs) / top_(al)), `${hs.length} işlem, ${tl(top_(hs))} TL`, 'ulasim', 'hal', () => listeAc('Hafta sonu işlemleri', hs)),
  ].filter(Boolean);
}
function krediBolum() {
  const l = krediler(); if (!l.length) return null;
  const a = l.filter((k) => krediDurum(k).kalan > 0);
  return h('section', {class: 'bol'}, a.length > 0 && h('p', {class: 'mut'}, `Aylık toplam ${tl(a.filter((k) => k.bas <= bugun()).reduce((x, k) => x + k.tutar, 0))} TL, kalan ${tl(a.reduce((x, k) => x + krediDurum(k).kalanTutar, 0))} TL`),
    h('div', {}, l.map((k) => { const d = krediDurum(k); return satir({kat: 'kredi', ad: k.ad, alt: d.kalan ? `${d.od}/${d.say} taksit ödendi, bitiş ${gunAd(k.bit)} ${k.bit.slice(0, 4)}` : 'Tamamlandı', t: k.tutar, yan: 'aylık', oran: d.od / d.say, git: () => krediAc(k.belge)}); })));
}
function taksitVeri(v) {
  const su = v.r.filter((x) => x.say && x.no < x.say && x.tutar > 0), kr = krediler();
  const l = Array.from({length: 6}, (_, i) => { const d = ekleAy(G.ay, i + 1); return {d, k: top_(su.filter((x) => x.say - x.no > i)), b: kr.reduce((a, x) => a + plan(x).filter((t) => donemOf(t) === d).length * x.tutar, 0), s: top_(sabitler().filter((x) => x.bas <= d && (!x.bit || x.bit >= d)))}; });
  l.forEach((x) => { x.t = x.k + x.b + x.s; }); while (l.length && !l[l.length - 1].t) l.pop(); return l.length ? l : null;
}
// Ana ekrandaki sade gösterim: yalnızca bir sonraki dönem; altı aylık döküm dokununca açılır.
function gelecekKart(v) {
  const l = taksitVeri(v); if (!l || !l[0].t) return null; const x = l[0], n = [x.k > 0 && `kart taksitleri ${tl(x.k)}`, x.b > 0 && `krediler ${tl(x.b)}`, x.s > 0 && `sabit ödemeler ${tl(x.s)}`].filter(Boolean), m = n.length > 1 ? n.join(', ') : n[0].replace(/ [\d.•]+$/, '');
  return h('section', {class: 'bol'}, h('h2', {}, 'Gelecek dönem ödemeleri'), h('button', {type: 'button', class: 'kutu brc tekb glk', onclick: () => pencere([h('h2', {}, 'Gelecek dönem ödemeleri')], taksitler(v))}, h('span', {class: 'fis', st: {'--k': renk('kredi')}}, ik(IK.gun)), h('span', {}, h('b', {class: 'brt'}, `${tl(x.t)} TL`), h('span', {class: 'mut kk'}, `${ayAd(x.d)}: ${m}`)), ik(IK.sag)));
}
function taksitler(v) {
  const l = taksitVeri(v), su = v.r.filter((x) => x.say && x.no < x.say && x.tutar > 0); if (!l) return null;
  const e = Math.max(...l.map((x) => x.t)), i0 = l[0], kart = l.some((x) => x.k), kre = l.some((x) => x.b), sbt = l.some((x) => x.s);
  return h('section', {class: 'bol'}, h('p', {class: 'mut'}, `${ayAd(i0.d)} için kesinleşen tutar ${tl(i0.t)} TL.`),
    h('div', {class: 'kutu'}, h('div', {class: 'tak', st: {width: '100%'}}, l.map((x) => h('div', {}, h('b', {}, kisa(x.t)), h('u', {}, x.s > 0 && h('i', {st: {'--h': Math.max(4, x.s / e * 90) + 'px', background: renk('ev')}}), x.b > 0 && h('i', {st: {'--h': Math.max(4, x.b / e * 90) + 'px', background: renk('kredi')}}), x.k > 0 && h('i', {st: {'--h': Math.max(4, x.k / e * 90) + 'px', background: 'var(--act)'}})), AYLAR[+x.d.slice(5) - 1].slice(0, 3)))),
      h('div', {class: 'lej'}, kart && h('span', {}, h('i', {st: {background: 'var(--act)'}}), 'Kart taksitleri'), kre && h('span', {}, h('i', {st: {background: renk('kredi')}}), 'Krediler'), sbt && h('span', {}, h('i', {st: {background: renk('ev')}}), 'Sabit ödemeler')),
      su.length > 0 && h('button', {class: 'dug sa', onclick: () => listeAc('Devam eden kart taksitleri', su, (x) => `${x.no}/${x.say} taksit, kalan ${tl(x.tutar * (x.say - x.no))} TL`)}, 'Kart taksitlerini görüntüle')));
}
function katPanel(v) {
  const r = v.r.filter((x) => x.kat === G.kat), gr = grupla(r, (x) => x.firma), t = top_(r), enb = Math.max(1, ...gr.map((g) => g.t));
  const dl = donemler(), on = dl[dl.indexOf(G.ay) - 1], lim = (ayarlar().limitler || []).find((l) => l.kat === G.kat);
  const ot = on && top_(ayVeri(on).r.filter((x) => x.kat === G.kat)), fark = on ? t - ot : 0;
  const alan = h('input', {inputmode: 'numeric', value: lim ? ham(lim.tutar) : '', placeholder: 'Örn. 10.000', 'aria-label': 'Aylık limit, TL'});
  return [
    AN.katCumle(v, G.kat) || on && v.e && ayVeri(on).e && h('p', {}, h('b', {}, Math.abs(fark) < 1 ? 'Önceki dönemle aynı.' : fark > 0 ? `Önceki döneme göre ${tl(fark)} TL artış.` : `Önceki döneme göre ${tl(-fark)} TL azalış.`), ` ${ayAd(on)} toplamı: ${tl(ot)} TL.`),
    G.kat === 'gonderim' && gonBolum(v, true),
    gr.length > 0 && h('section', {class: 'bol'}, h('h2', {}, G.kat === 'gonderim' ? 'Alıcılar' : 'İşyerleri'), h('div', {}, gr.map((g) => satir({kat: G.kat, ad: g.ad, isr: RS.isaret(G.ay).f.has(g.ad), alt: g.k ? `${g.k} işlem` : turAd(g.r[0]), t: g.t, yan: yuz(g.t / (t || 1)), oran: g.t / enb, git: () => firmaAc(g.ad)})))),
    G.kat === 'belirsiz' ? h('button', {class: 'dug', onclick: () => tanit(gr)}, 'Kategorileri belirle')
      : h('form', {class: 'kutu', onsubmit: (e) => { e.preventDefault(); const n = para(alan.value) || 0; kaydet('ayarlar', {...ayarlar(), limitler: [...(ayarlar().limitler || []).filter((l) => l.kat !== G.kat), ...(n ? [{kat: G.kat, tutar: n}] : [])]}); tost(n ? 'Limit kaydedildi.' : 'Limit kaldırıldı.'); }},
        h('b', {}, 'Aylık kategori limiti'), lim && h('span', {class: 'mut kk'}, t > lim.tutar ? `Limit ${tl(t - lim.tutar)} TL aşıldı.` : `Limit kullanımı ${yuz(t / lim.tutar)}.`), h('div', {class: 'al'}, alan), h('button', {class: 'dug'}, 'Kaydet')),
  ];
}

// ---------- Günler ----------
function gunler(v) {
  const g = new Map(grupla(v.r, (x) => x.tarih).map((x) => [x.ad, x])), gl = []; for (let t = v.bas; t <= v.gunSon; t = ekleGun(t, 1)) gl.push(t);
  const enb = Math.max(1, ...[...g.values()].map((x) => x.t)), z0 = Tema.s.v['--soft'];
  if (!G.gun || !gl.includes(G.gun)) G.gun = [...g.values()].sort((a, b) => b.t - a.t)[0]?.ad || gl[0];
  const bos = (gT(v.bas).getUTCDay() + 6) % 7, sec = g.get(G.gun), taban = v.r.filter((x) => x.tarih < v.bas || x.tarih > v.gunSon);
  return [
    h('section', {class: 'bol'}, Bilgi(h('h2', {}, 'Günlük harcama'), 'Koyu renk, o gün daha çok harcadığınızı gösterir. Ayrıntı için güne dokunun.'),
      h('div', {class: 'tkv'}, 'Pt Sa Ça Pe Cu Ct Pz'.split(' ').map((x) => h('span', {}, x)), Array.from({length: bos}, () => h('span')), gl.map((t, i) => {
        const y = g.has(t) ? Math.max(0, g.get(t).t) / enb : 0, p = y ? 16 + Math.sqrt(y) * 84 : 0;
        return h('button', {class: 'gun' + (p > 45 ? ' koy' : ''), st: {'--y': p + '%', '--n': i, ...(p && z0 ? {color: Tema.oku(Tema.kar(z0, Tema.s.v['--act'], p / 100), Tema.s.koyu)} : {})}, 'aria-pressed': String(t === G.gun), 'aria-label': `${gunAd(t)}, ${tl(y ? g.get(t).t : 0)} TL`, onclick: (e) => { G.gun = t; document.querySelectorAll('.gun').forEach((b) => b.setAttribute('aria-pressed', 'false')); e.currentTarget.setAttribute('aria-pressed', 'true'); $('#gunDetay').replaceChildren(...gunDetay(t, g.get(t))); }}, String(+t.slice(8)));
      }))),
    h('section', {class: 'bol', id: 'gunDetay'}, gunDetay(G.gun, sec)),
    h('section', {class: 'bol'}, Bilgi(h('h2', {}, 'Dönem içinde toplam'), 'Harcamanızın dönem boyunca nasıl biriktiğini gösterir.', taban.length > 0 && ' Dönem dışı tarihli işlemler dahil değildir.'), h('p', {class: 'mut', id: 'czAlt'}, 'Gün gün görmek için grafiğe dokunun.'), birikim(v, gl, g)),
  ];
}
const gunDetay = (t, g) => [h('h2', {}, `${gunAd(t)} ${GUNLER[gT(t).getUTCDay()]}`), g ? h('p', {class: 'mut'}, `${tl(g.t)} TL`) : h('p', {class: 'mut'}, 'Bu tarihte kayıtlı işlem yok.'),
  g && h('div', {}, [...g.r].sort((a, b) => b.tutar - a.tutar).map((x) => satir({kat: x.kat, ad: x.firma, isr: RS.isaret(G.ay).m.has(x.id), alt: turAd(x) || ad(x.kat), t: x.tutar, yan: '', git: () => firmaAc(x.firma)})))].filter(Boolean);
function birikim(v, gl, g) {
  const W = Math.min(560, $('#ic').clientWidth) - 32, H = 170; let t = 0; const P = gl.map((d) => t += g.has(d) ? g.get(d).t : 0);
  const enb = Math.max(v.maas || 0, ...P, 1) * 1.06, X = (i) => 6 + i / Math.max(1, gl.length - 1) * (W - 12), Y = (n) => H - 24 - n / enb * (H - 40);
  const yol = P.map((n, i) => (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(n).toFixed(1)).join('');
  const cz = s('line', {y1: 8, y2: H - 24, stroke: 'currentColor', 'stroke-width': 1.5, opacity: 0}), nk = s('circle', {r: 7, fill: 'var(--act)', stroke: 'var(--bg)', 'stroke-width': 3, cx: X(P.length - 1), cy: Y(P[P.length - 1])});
  const cizgi = s('path', {d: yol, fill: 'none', stroke: 'var(--act)', 'stroke-width': 4, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', pathLength: 1});
  const svg = s('svg', {id: 'cizgi', viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': `Dönem sonu toplamı ${tl(P[P.length - 1])} TL`},
    v.maas > 0 && [s('line', {x1: 6, x2: W - 6, y1: Y(v.maas), y2: Y(v.maas), stroke: 'currentColor', 'stroke-dasharray': '3 6', opacity: 0.6}), s('text', {x: 6, y: Y(v.maas) + 17, 'font-size': 13, fill: 'currentColor'}, `Gelir ${tl(v.maas)}`)],
    s('path', {d: yol + `L${X(P.length - 1)} ${H - 24}L6 ${H - 24}Z`, fill: 'var(--act)', opacity: 0.16}), cizgi, cz, nk,
    s('text', {x: 6, y: H - 5, 'font-size': 13, fill: 'currentColor'}, gunAd(gl[0])), s('text', {x: W - 6, y: H - 5, 'font-size': 13, 'text-anchor': 'end', fill: 'currentColor'}, gunAd(gl[gl.length - 1])));
  if (!AZ && cizgi.animate) cizgi.animate([{strokeDasharray: '1 1', strokeDashoffset: 1}, {strokeDasharray: '1 1', strokeDashoffset: 0}], {duration: 1100, easing: 'ease-out'});
  const gez = (e) => {
    const b = svg.getBoundingClientRect(), i = Math.max(0, Math.min(gl.length - 1, Math.round(((e.clientX - b.left) / b.width * W - 6) / (W - 12) * (gl.length - 1))));
    cz.setAttribute('x1', X(i)); cz.setAttribute('x2', X(i)); cz.setAttribute('opacity', 0.5); nk.setAttribute('cx', X(i)); nk.setAttribute('cy', Y(P[i]));
    const a = $('#czAlt'); if (a) a.textContent = `${gunAd(gl[i])} itibarıyla toplam ${tl(P[i])} TL`;
  };
  svg.addEventListener('pointermove', gez); svg.addEventListener('pointerdown', gez); return svg;
}

// ---------- Firmalar ----------
function firmalar(v) {
  const liste = h('div');
  const doldur = () => {
    const q = G.ara.trim().toLocaleLowerCase('tr-TR'); let l = grupla(G.tumAra ? donemler().flatMap((d) => ayVeri(d).r) : v.r, (x) => x.firma).filter((f) => !q || f.ad.toLocaleLowerCase('tr-TR').includes(q) || ad(f.kat).toLocaleLowerCase('tr-TR').includes(q));
    if (G.sira === 'kez') l = l.sort((a, b) => b.k - a.k || b.t - a.t); if (G.sira === 'ad') l = l.sort((a, b) => a.ad.localeCompare(b.ad, 'tr'));
    liste.replaceChildren(...(l.length ? l.map((f) => satir({kat: f.kat, ad: f.ad, isr: RS.isaret(G.ay).f.has(f.ad), alt: f.k ? `${f.k} işlem, ${ad(f.kat)}` : ad(f.kat), t: f.t, yan: '', git: () => firmaAc(f.ad)})) : [h('p', {class: 'mut'}, 'Aramayla eşleşen kayıt bulunamadı.'), !G.tumAra && donemler().length > 1 && h('button', {class: 'dug sa', onclick: () => { G.tumAra = true; ciz(); }}, 'Tüm dönemlerde ara')].filter(Boolean)));
  };
  doldur();
  return [h('section', {class: 'bol'}, h('h2', {}, 'İşyerleri'), h('input', {class: 'ara', type: 'search', id: 'ara', placeholder: 'İşyeri veya kategori ara', 'aria-label': 'İşyeri veya kategori ara', value: G.ara, oninput: (e) => { G.ara = e.target.value; doldur(); }}),
    donemler().length > 1 && h('div', {class: 'hap duz'}, [[false, ayAd(v.donem)], [true, 'Tüm dönemler']].map(([k, a]) => h('button', {'aria-pressed': String(!!G.tumAra === k), onclick: () => { G.tumAra = k; ciz(); }}, a))),
    h('div', {class: 'hap duz'}, [['tutar', 'Tutar'], ['kez', 'İşlem sayısı'], ['ad', 'Ada göre']].map(([k, a]) => h('button', {'aria-pressed': String(G.sira === k), onclick: (e) => { G.sira = k; e.currentTarget.parentNode.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === e.currentTarget))); doldur(); }}, a))), liste)];
}

// ---------- Aylar ----------
function aylar(v) {
  const l = donemler().map(ayVeri), enb = Math.max(...l.map((x) => x.toplam), 1), i = l.findIndex((x) => x.donem === G.ay), on = l[i - 1];
  const kats = grupla(v.r, (x) => x.kat), onk = on ? new Map(grupla(on.r, (x) => x.kat).map((x) => [x.ad, x.t])) : null;
  const fark = on ? [...new Set([...kats.map((k) => k.ad), ...onk.keys()])].map((k) => ({k, y: kats.find((x) => x.ad === k)?.t || 0, e: onk.get(k) || 0})).map((x) => ({...x, f: x.y - x.e})).sort((a, b) => Math.abs(b.f) - Math.abs(a.f)) : [];
  return [
    h('section', {class: 'bol'}, h('h2', {}, 'Aylık harcama'), h('div', {class: 'sut'}, l.map((m) => h('button', {'aria-pressed': String(m.donem === G.ay), 'aria-label': `${ayAd(m.donem)}, ${tl(m.toplam)} TL`, onclick: () => { G.ay = m.donem; G.gun = null; ciz(true); }}, h('b', {}, kisa(m.toplam)), h('u', {st: {'--h': Math.max(8, m.toplam / enb * 140) + 'px'}}, grupla(m.r, (x) => x.kat).filter((k) => k.t > 0).reverse().map((k) => h('i', {st: {'--k': renk(k.ad), '--f': k.t}}))), h('span', {}, AYLAR[+m.donem.slice(5) - 1]))))),
    (() => { const y = G.ay.slice(0, 4), ly = l.filter((x) => x.donem.startsWith(y)), t = top_(ly.map((x) => ({tutar: x.toplam}))), eb = [...ly].sort((a, b) => b.toplam - a.toplam)[0]; return ly.length > 1 && h('section', {class: 'bol'}, h('h2', {}, `${y} yılı`), h('div', {class: 'uc'}, h('div', {}, h('b', {}, tl(t)), `${ly.length} ayda TL`), h('div', {}, h('b', {}, tl(t / ly.length)), 'aylık ortalama TL'), h('div', {}, h('b', {}, AYLAR[+eb.donem.slice(5) - 1]), 'en yüksek ay'))); })(),
    AN.kiyas(v.donem + '|kat').n > 1 && h('button', {class: 'dug sa', onclick: () => AN.tumu(v.donem)}, 'Son ayların ortalamasıyla karşılaştır'),
    on && !(kez(v.r) && kez(on.r)) ? h('section', {class: 'kutu'}, h('b', {}, `${ayAd((kez(v.r) ? on : v).donem)} için kart harcaması yok`), h('p', {class: 'mut'}, 'Dönemleri karşılaştırmak için o ayın ekran görüntülerini ya da ekstresini ekleyin.'), h('button', {class: 'dug', onclick: () => ekleAc()}, ik(IK.arti), 'Harcama ekle'))
      : on ? h('section', {class: 'bol'}, h('h2', {}, `${ayAd(on.donem)} karşılaştırması`), h('p', {}, v.toplam >= on.toplam ? `Toplam harcama ${tl(v.toplam - on.toplam)} TL arttı.` : `Toplam harcama ${tl(on.toplam - v.toplam)} TL azaldı.`),
      h('div', {}, fark.map((x) => satir({kat: x.k, ad: ad(x.k), alt: `${tl(x.e)} TL → ${tl(x.y)} TL`, t: x.f, yan: x.f > 0 ? 'arttı' : x.f < 0 ? 'azaldı' : 'aynı', git: () => katAc(x.k)}))))
      : h('section', {class: 'kutu'}, h('b', {}, 'Dönem karşılaştırması'), h('p', {class: 'mut'}, 'Karşılaştırma için önceki bir aya ait harcama da gerekir. Bankanızın uygulamasından eski hareketlerin ekran görüntüsünü ekleyebilirsiniz.'), h('button', {class: 'dug', onclick: () => ekleAc()}, ik(IK.arti), 'Önceki ayları ekle')),
    h('section', {class: 'bol'}, h('h2', {}, 'Ekstreler'), ekstreler().length ? h('div', {class: 'bol'}, [...ekstreler()].reverse().map((e) => h('div', {class: 'kutu'}, h('div', {st: {display: 'flex', 'justify-content': 'space-between', gap: '10px'}}, h('b', {}, `${bankaAd(e)}, ${ayAd(e.donem)}`), h('b', {}, tl(e.toplam, 2) + ' TL')),
      h('span', {class: 'mut kk'}, `${gunAd(e.baslangic)} – ${gunAd(e.bitis)}, ${e.islemler.length} işlem${e.sonOdeme ? `. Son ödeme ${gunAd(e.sonOdeme)}` : ''}${e.asgari ? `, asgari ${tl(e.asgari, 2)} TL` : ''}`),
      h('div', {class: 'cift'}, PDFLER.has(e.pdf) && h('button', {class: 'dug sa', onclick: () => pdfAc(e.pdf)}, ik(IK.belge), 'PDF’i aç'), h('button', {class: 'dug teh', onclick: () => ekstreSil(e)}, ik(IK.cop), 'Ekstreyi sil'))))) : h('p', {class: 'mut'}, 'Yüklenmiş ekstre bulunmuyor.')),
    hesaplar().length > 0 && h('section', {class: 'bol'}, h('h2', {}, 'Hesap hareketleri'), h('div', {}, [...hesaplar()].reverse().map((e) => { const t = hesapTop(e); return h('button', {class: 'sat', onclick: () => hesapAc(e.belge)}, bankaSimge(e.banka), h('span', {}, h('b', {}, ayAd(e.donem)), h('span', {class: 'mut kk'}, `${hesapAd(e)}, ${t.n} harcama`)), h('span', {class: 'sag'}, h('b', {}, tl(t.t)), h('span', {class: 'mut kk'}, 'TL'))); }))),
    h('section', {class: 'kutu'}, h('b', {}, `${ayAd(G.ay)} dönemini sil`), h('p', {class: 'mut kk'}, 'Bu dönemin ekstreleri ve harcamaları silinir. Krediler ve birikimler kalır.'), h('button', {class: 'dug kir', onclick: () => aySil(v)}, ik(IK.cop), 'Dönemi tamamen sil')),
  ];
}

// ---------- Silme ----------
function sor(baslik, metin, evet) {
  return new Promise((ok) => {
    const d = $('#onay'), bit = (r) => { d.onclose = null; d.close(); kilit(); ok(r); };
    d.replaceChildren(h('div', {class: 'ony'}, h('span', {class: 'uyi'}, ik(IK.cop)), h('h2', {id: 'onayB'}, baslik), h('p', {class: 'mut'}, metin), h('div', {class: 'cift'}, h('button', {class: 'dug sa', autofocus: true, onclick: () => bit(false)}, 'Vazgeç'), h('button', {class: 'dug kir', onclick: () => bit(true)}, evet))));
    d.onclose = () => { if (!d.open) ok(false); }; kilit(true); d.showModal(); // art arda iki soruda ilkinin gecikmeli kapanış olayı ikincisini yanıtlamasın
  });
}
// Verilen kayıtları siler, "Geri al" ile hepsini PDF dahil geri getirir.
async function topluSil(idler, pdfler, mesaj) {
  const eski = idler.map((id) => [id, D.belgeler.get(id)]).filter(([, b]) => b), yedek = [];
  for (const a of pdfler) if (PDFLER.has(a)) { const p = await Pdf.al(a).catch(() => null); if (p) yedek.push([a, p]); }
  for (const [id] of eski) if (!await kaydet(id, null)) return;
  for (const a of pdfler) { await Pdf.sil(a).catch(() => {}); PDFLER.delete(a); } if (pdfler.length) ciz();
  tost(mesaj, async () => { for (const [id, b] of eski) await kaydet(id, b); for (const [a, p] of yedek) { await Pdf.koy(a, p.ad, p.ham).catch(() => {}); PDFLER.add(a); } if (yedek.length) ciz(); });
}
async function ekstreSil(e) {
  if (await sor(`${bankaAd(e)} ${ayAd(e.donem)} ekstresi silinsin mi?`, `${e.islemler.length} işlem ve ${tl(e.toplam, 2)} TL tutarındaki kayıt kaldırılacak. Diğer bankaların ekstreleri ve elle eklenen harcamalar korunur.`, 'Ekstreyi sil')) { kapat(); topluSil([e.belge], [e.pdf], 'Ekstre silindi.'); }
}
async function hesapSil(e) {
  if (await sor(`${hesapAd(e)} ${ayAd(e.donem)} hesap hareketleri silinsin mi?`, `${e.islemler.length} hareket kaldırılacak. Kart ekstreleri ve elle eklenen harcamalar korunur.`, 'Hareketleri sil')) { kapat(); topluSil([e.belge], bosPdf([e]), 'Hesap hareketleri silindi.'); }
}
// Silinecek ayların dışında kullanılmayan PDF dosyaları
const bosPdf = (l) => [...new Set(l.map((e) => e.dosya).filter((a) => a && PDFLER.has(a) && !hesaplar().some((x) => x.dosya === a && !l.some((y) => y.belge === x.belge))))];
async function aySil(v) {
  const el = eller().filter((x) => x.donem === v.donem), pd = v.es.filter((e) => PDFLER.has(e.pdf)).length, say = [v.es.length && (v.es.length > 1 ? `${v.es.length} bankanın ekstresi` : `${v.e.islemler.length} işlemlik ekstre`), el.length && `elle eklenen ${el.length} harcama`, v.hs.length && 'hesap hareketleri', pd && (pd > 1 ? `${pd} PDF dosyası` : 'PDF dosyası')].filter(Boolean);
  if (!say.length) { tost('Bu dönemde silinecek kayıt yok. Krediler Özet bölümünden yönetilir.'); return; }
  if (await sor(`${ayAd(v.donem)} dönemi tamamen silinsin mi?`, `Silinecekler: ${say.join(', ')}. Kredi tanımları ve birikim kayıtları korunur.`, 'Dönemi sil')) { G.gun = null; topluSil([...v.es.map((e) => e.belge), ...v.hs.map((e) => e.belge), ...el.map((x) => x.belge)], [...v.es.map((e) => e.pdf), ...bosPdf(v.hs)], `${ayAd(v.donem)} silindi.`); }
}

// ---------- PDF ----------
const PDFLER = new Set(); // PDF'i bu cihazda bulunan ekstreler
const OKUNAN = new WeakMap(); // yeni okunan ekstrenin özgün dosyası
const pdfTara = () => Pdf.hepsi().then((l) => { PDFLER.clear(); l.forEach((d) => PDFLER.add(d)); ciz(); }, () => {});
// Parola yalnızca dosyayı açmak için kullanılır; hiçbir yere kaydedilmez.
const parolaSor = (kap, ad_, yanlis) => new Promise((ok) => {
  const g = h('input', {type: 'password', id: 'pPar', autocomplete: 'off', autocapitalize: 'off'}), e = hataP();
  kap.replaceChildren(h('form', {class: 'bol', st: {gap: '14px'}, onsubmit: (ev) => { ev.preventDefault(); if (goster(e, g.value ? '' : 'PDF parolasını girin.')) return; ok(g.value); }}, h('b', {}, `${ad_} parola korumalı`), h('p', {class: 'mut kk'}, 'Bankanın bu ekstre için bildirdiği parolayı girin. İnternet bankacılığı şifrenizi yazmayın. Parola saklanmaz.'), h('label', {class: 'al'}, 'PDF parolası', g), e, h('div', {class: 'cift'}, h('button', {class: 'dug sa', type: 'button', onclick: () => ok(null)}, 'Bu dosyayı geç'), h('button', {class: 'dug', type: 'submit'}, 'Aç'))));
  if (yanlis) goster(e, 'Parola yanlış. Tekrar deneyin.'); g.focus();
});
async function pdfAc(donem) {
  const say = h('div', {class: 'bol'}, h('p', {class: 'mut'}, 'PDF açılıyor…'));
  const eb = ekstreler().find((x) => x.pdf === donem), hb = !eb && hesaplar().find((x) => x.dosya === donem); pencere(hb ? [h('h2', {}, 'Hesap hareketleri'), h('span', {}, hesapAd(hb))] : [h('h2', {}, ayAd(donem.slice(0, 7))), h('span', {}, `${eb ? bankaAd(eb) + ' ' : ''}hesap özeti`)], say);
  try {
    const p = await Pdf.al(donem), f = new File([p.ham], p.ad, {type: 'application/pdf'}), pay = navigator.canShare && navigator.canShare({files: [f]});
    let b = null, pr = '', yn = false; const pj = await pdfjs();
    while (!b) { try { b = await pj.getDocument({data: new Uint8Array(p.ham.slice(0)), isEvalSupported: false, disableFontFace: true, ...(pr ? {password: pr} : {})}).promise; } catch (e) { if (e.name !== 'PasswordException') throw e; pr = await parolaSor(say, p.ad, yn); yn = true; if (!pr) { kapat(); return; } say.replaceChildren(h('p', {class: 'mut'}, 'PDF açılıyor…')); } }
    const gen = say.clientWidth, or = Math.min(3, devicePixelRatio || 1) * 1.5;
    const kap = h('div', {class: 'syf'}), sayfa = [];
    say.replaceChildren(h('button', {class: 'dug sa', onclick: () => { if (pay) { navigator.share({files: [f]}).catch(() => {}); return; } const u = URL.createObjectURL(f), a = h('a', {href: u, download: f.name}); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000); }}, pay ? 'Paylaş veya kaydet' : 'Bilgisayara indir'), kap);
    for (let n = 1; n <= b.numPages; n++) {
      const s_ = await b.getPage(n), g = s_.getViewport({scale: gen / s_.getViewport({scale: 1}).width * or}), c = h('canvas', {width: Math.floor(g.width), height: Math.floor(g.height), role: 'img', 'aria-label': `${n}. sayfa. Yakınlaştırmak için dokunun`, onclick: () => kap.classList.toggle('yakin')});
      if (!kap.isConnected) return; kap.append(c); await s_.render({canvasContext: c.getContext('2d'), viewport: g}).promise; sayfa.push(c);
    }
  } catch { say.replaceChildren(h('p', {role: 'alert'}, 'PDF açılamadı. Dosya bu cihazdan kaldırılmış olabilir.')); }
}

// ---------- Açılır pencereler ----------
// Ayrıntı açıklamalar başlığın yanındaki (i) düğmesinin arkasında durur; açık olan, ekran yenilenince kapanmaz.
const acikB = new Set();
window.Bilgi = (el, ...m) => {
  const an = el.textContent, p = h('p', {class: 'mut kk bip', hidden: !acikB.has(an)}, ...m);
  const b = h('button', {type: 'button', class: 'bib_', 'aria-label': `${an}: açıklama`, 'aria-expanded': String(!p.hidden), onclick: () => { p.hidden = !p.hidden; b.setAttribute('aria-expanded', String(!p.hidden)); if (p.hidden) acikB.delete(an); else acikB.add(an); }}, h('i', {class: 'bii', 'aria-hidden': 'true'}, 'i'));
  return h('div', {class: 'bib'}, el, b, p);
};
const dlg = $('#dlg'), TOST = $('#tost'); let kapSure = 0;
let pYer = []; // açık penceredeki sayfalar: [başlık, kaydırma]
function pencere(ust, govde, k, geri) {
  const eskiD = dlg.querySelector('.dg'); if (!dlg.open || dlg.classList.contains('kap')) pYer = []; else if (pYer.length && eskiD) pYer[pYer.length - 1][1] = eskiD.scrollTop;
  clearTimeout(kapSure); dlg.classList.remove('kap'); dlg.style.transform = ''; TOST.classList.remove('ac'); document.body.append(TOST); // pencere içeriği değişince bildirim silinmesin
  const x = h('button', {class: 'yu', type: 'button', 'aria-label': 'Kapat', onclick: kapat}, ik(IK.kapa));
  // iPhone'da klavye açıkken "click" kapanan klavyeyle birlikte kaybolabiliyor; parmak kalktığı anda kapat.
  x.addEventListener('pointerup', (e) => { e.preventDefault(); kapat(); });
  const bas = h('div', {class: 'db' + (k ? ' renk' : '') + (geri ? ' ger' : ''), st: k ? {'--k': renk(k)} : {}}, h('i', {class: 'tut_', 'aria-hidden': 'true'}), geri && h('button', {class: 'yu gr', type: 'button', 'aria-label': 'Geri', onclick: geri}, ik(IK.sol)), x, ust);
  surukle(bas); dlg.replaceChildren(bas, h('div', {class: 'dg'}, govde));
  if (!dlg.open) { kilit(true); dlg.showModal(); dlg.focus({preventScroll: true}); } else kilit(); requestAnimationFrame(klavye);
  const an = (dlg.querySelector('.db h2') || dlg).textContent, i = pYer.findIndex((q) => q[0] === an); if (i < 0) pYer.push([an, 0]); else { pYer.length = i + 1; dlg.querySelector('.dg').scrollTop = pYer[i][1]; }
}
function kapat() {
  if (!dlg.open || dlg.classList.contains('kap')) return;
  if (dlg.contains(document.activeElement)) document.activeElement.blur();
  // Azaltılmış harekette de kısa bekle: dokunuşun ardından gelen tık alttaki düğmeye düşmesin.
  dlg.classList.add('kap'); clearTimeout(kapSure); kapSure = setTimeout(() => { dlg.classList.remove('kap'); dlg.style.transform = ''; if (dlg.open) dlg.close(); }, AZ ? 60 : 210); kilit();
}
let tSure = 0;
function tost(m, geri, dugme = 'Geri al') {
  const t = TOST; (dlg.open && !dlg.classList.contains('kap') ? dlg : document.body).append(t);
  t.replaceChildren(h('span', {}, m), geri ? h('button', {onclick: () => { t.classList.remove('ac'); geri(); }}, dugme) : h('i', {st: {width: '6px'}}));
  void t.offsetWidth; t.classList.add('ac'); clearTimeout(tSure); tSure = setTimeout(() => t.classList.remove('ac'), geri ? 6000 : 2800);
}
// Başlıktan aşağı çekerek kapatma
function surukle(bas) {
  let y0 = null, dy = 0;
  bas.addEventListener('pointerdown', (e) => { if (e.target.closest('button') || innerWidth >= 900) return; y0 = e.clientY; dy = 0; bas.setPointerCapture(e.pointerId); });
  bas.addEventListener('pointermove', (e) => { if (y0 == null) return; dy = Math.max(0, e.clientY - y0); dlg.style.transform = dy ? `translateY(${dy}px)` : ''; });
  const bit = () => { if (y0 == null) return; y0 = null; if (dy > 90) kapat(); else dlg.style.transform = ''; }; bas.addEventListener('pointerup', bit); bas.addEventListener('pointercancel', bit);
}
// Ekran klavyesi açıkken pencere klavyenin üstünde kalan alana sığar.
const vv = window.visualViewport;
function klavye() {
  if (!vv || !dlg.open) return; const alt = innerWidth >= 900 ? 0 : Math.max(0, innerHeight - vv.height - vv.offsetTop), acik = alt > 80 && Math.abs(vv.scale - 1) < 0.05;
  dlg.style.marginBottom = acik ? alt + 'px' : ''; dlg.style.maxHeight = acik ? Math.round(vv.height * 0.96) + 'px' : '';
}
if (vv) { vv.addEventListener('resize', klavye); vv.addEventListener('scroll', klavye); }
dlg.addEventListener('cancel', (e) => { e.preventDefault(); kapat(); });
dlg.addEventListener('click', (e) => { if (e.target === dlg) kapat(); });
dlg.addEventListener('close', () => { document.body.append(TOST); kilit(); });
// Pencere açıkken arka plan kilitlenir: sayfa bulunduğu yerde sabitlenir, kaymaz ve dokunuşlara yanıt vermez.
// iPhone "overflow: hidden" ile yetinmediği için gövde konumuyla birlikte sabitlenir.
let kilitY = null;
function kilit(simdi) {
  const ac = simdi === true || (dlg.open && !dlg.classList.contains('kap')) || $('#onay').open || $('#ogr').open, b = document.body.style, k = document.documentElement; if (ac === (kilitY != null)) return;
  if (ac) {
    kilitY = scrollY; const pay = eW - k.clientWidth;
    if (eW < 900) Object.assign(b, {position: 'fixed', top: -kilitY + 'px', left: '0', width: '100%'}); else { k.style.overflow = 'hidden'; b.paddingRight = pay ? pay + 'px' : ''; }
  } else { Object.assign(b, {position: '', top: '', left: '', width: '', paddingRight: ''}); k.style.overflow = ''; const y = kilitY; kilitY = null; scrollTo({top: y, behavior: 'instant'}); }
  k.classList.toggle('kilit', ac); dispatchEvent(new Event('kilit'));
}
$('#onay').addEventListener('close', kilit);
// Pencerenin dışındaki karartılmış alanda parmak kaydırma sayfayı oynatmasın.
document.addEventListener('touchmove', (e) => { if (kilitY != null && (e.target === dlg || e.target === $('#onay') || !e.target.closest('dialog')) && e.cancelable) e.preventDefault(); }, {passive: false});
// Büyük favoriler + "tümü" düğmesi. l: [{k, ad, renk, ikon, grup}]
const acikListe = new Set(); // "tümü" listesi açık bırakılan seçiciler
function secici(l, fav, secili, sec, yazi, duzenle) {
  const kap = h('div', {class: 'sec'}), bul = (k) => l.find((x) => x.k === k); let duz = false, taslak = [...fav], hepsiAcik = acikListe.has(yazi);
  const kare = (x, byk) => h('button', {type: 'button', class: byk ? 'fv' : 'kr', 'data-k': x.k, st: {'--k': x.renk}, 'aria-pressed': String(duz ? taslak.includes(x.k) : x.k === secili), onclick: () => {
    if (duz) { taslak = taslak.includes(x.k) ? taslak.filter((y) => y !== x.k) : taslak.length < 6 ? [...taslak, x.k] : taslak; if (taslak.length === 6 && !taslak.includes(x.k)) tost('En fazla 6 favori seçilebilir.'); yaz(); return; }
    secili = x.k; yaz(); sec(x.k); }}, h('i', {}, x.ikon.cloneNode(true)), h('span', {}, x.ad), duz && taslak.includes(x.k) && h('em', {'aria-hidden': 'true'}, '★'));
  function yaz() {
    const f = taslak.map(bul).filter(Boolean); if (secili && !duz && bul(secili) && !taslak.includes(secili)) f.unshift(bul(secili));
    kap.replaceChildren(...[!duz && h('div', {class: 'favs'}, f.map((x) => kare(x, true))), !duz && h('button', {type: 'button', class: 'dug sa tum', 'aria-expanded': String(hepsiAcik), onclick: () => { hepsiAcik = !hepsiAcik; if (hepsiAcik) acikListe.add(yazi); else acikListe.delete(yazi); yaz(); }}, hepsiAcik ? 'Listeyi kapat' : yazi, h('span', {class: 'ok' + (hepsiAcik ? ' ters' : '')}, ik('M6 9l6 6 6-6'))),
      duz && h('p', {class: 'mut kk'}, 'En fazla 6 kategori seçin.'), (hepsiAcik || duz) && h('div', {class: 'hepsi'}, l.map((x) => kare(x))),
      hepsiAcik && duzenle && h('button', {type: 'button', class: 'dug ' + (duz ? '' : 'yaz'), onclick: () => { if (duz && taslak.length) duzenle(taslak); if (duz && !taslak.length) taslak = [...fav]; duz = !duz; yaz(); }}, duz ? 'Favorileri kaydet' : 'Favorileri düzenle')].filter(Boolean));
  }
  kap.ayarla = (k) => { secili = k; yaz(); }; yaz(); return kap;
}
function favKat() {
  const f = (ayarlar().favori || []).filter((k) => KAT[k]); if (f.length) return f;
  const n = new Map(); kartSatirlari().forEach((x) => { if (!['belirsiz', 'kredi'].includes(x.kat)) n.set(x.kat, (n.get(x.kat) || 0) + 1); });
  return [...new Set([...[...n].sort((a, b) => b[1] - a[1]).map(([k]) => k), 'yeme', 'market', 'alisveris', 'fatura'])].slice(0, 4);
}
const katSec = (secili, sec, belirsizde) => secici(Object.keys(KAT).filter((k) => k !== 'kredi' && (belirsizde || k !== 'belirsiz')).map((k) => ({k, ad: k === 'gonderim' ? KISA[k] : ad(k), renk: renk(k), ikon: sim(k)})), favKat(), secili, sec, 'Tüm kategoriler', (l) => { kaydet('ayarlar', {...ayarlar(), favori: l}); tost('Favoriler kaydedildi.'); });
function firmaAc(f, geri) {
  const tum = donemler().map(ayVeri).flatMap((m) => m.r.filter((x) => x.firma === f)).sort((a, b) => a.tarih < b.tarih ? 1 : -1), bu = ayVeri(G.ay).r.filter((x) => x.firma === f).sort((a, b) => a.tarih < b.tarih ? 1 : -1), r = bu.length ? bu : tum; if (!r.length) { kapat(); return; }
  if (r[0].tur === 'kredi') { krediAc(r[0].belge); return; }
  if (r[0].tur === 'sabit') { YK.sabitAc(kapat); return; }
  if (r[0].gon) { aliciAc(gonK(f), geri); return; }
  const rk = (RS.isaret(G.ay).f.get(f) || []);
  const t = top_(r), n = kez(r), eski = r[0].kat, onceki_ = bu.length ? tum.filter((x) => !bu.includes(x)) : [], yil = (x) => gunAd(x.tarih) + (x.tarih.slice(0, 4) !== bugun().slice(0, 4) ? ' ' + x.tarih.slice(0, 4) : ''), aylik = donemler().slice(-6).map((d) => [d, top_(ayVeri(d).r.filter((x) => x.firma === f))]), enb = Math.max(1, ...aylik.map((x) => x[1]));
  const kayit = (x) => h('div', {class: RS.isaret(G.ay).m.has(x.id) ? 'isr' : ''}, h('span', {}, yil(x), turAd(x) && h('span', {class: 'mut kk', st: {display: 'block'}}, turAd(x)), x.not && h('span', {class: 'mut kk', st: {display: 'block'}}, x.not)), h('b', {}, tl(x.tutar, 2)),
    x.el && h('span', {class: 'eld'}, h('button', {class: 'yu', 'aria-label': 'Harcamayı düzenle', onclick: () => pencere([h('h2', {}, 'Harcamayı düzenle')], elForm({...D.belgeler.get(x.belge), belge: x.belge}), null, () => firmaAc(f))}, ik(IK.kalem)), h('button', {class: 'yu', 'aria-label': 'Harcamayı sil', onclick: async () => { if (!await sor('Harcama silinsin mi?', `${x.firma}, ${gunAd(x.tarih)}, ${tl(x.tutar, 2)} TL`, 'Sil')) return; const b = D.belgeler.get(x.belge); await kaydet(x.belge, null); firmaAc(f); tost('Harcama silindi.', () => kaydet(x.belge, b)); }}, ik(IK.cop))));
  pencere([h('h2', {}, f), h('span', {}, `${ad(eski)}, ${bu.length ? ayAd(G.ay) : 'tüm dönemler'}`), h('span', {class: 'bu'}, tl(t, 2) + ' TL')], [
    rk.length > 0 && h('div', {class: 'rsl'}, rk.map((x) => RS.kart(x, null, true))),
    h('div', {class: 'uc'}, h('div', {}, h('b', {}, String(n || r.length)), 'işlem'), h('div', {}, h('b', {}, tl(n ? top_(r.filter((x) => x.tur === 'alis')) / n : t)), 'ortalama TL'), h('div', {}, h('b', {}, tl(top_(tum))), 'genel toplam TL')),
    aylik.filter((x) => x[1] > 0).length > 1 && h('section', {class: 'bol'}, h('h2', {}, 'Aylara göre'), h('div', {class: 'kst fst'}, aylik.map(([d, x], i) => h('div', {class: d === G.ay ? 'bu' : ''}, h('b', {}, x > 0 ? kisa(x) : '–'), h('i', {st: {'--h': Math.max(3, Math.max(0, x) / enb * 84) + 'px', '--n': i}}), h('span', {}, AYLAR[+d.slice(5) - 1].slice(0, 3)))))),
    bu.length > 0 ? h('section', {class: 'bol'}, h('h2', {}, `${ayAd(G.ay)} işlemleri`), h('div', {class: 'zam', st: {'--k': renk(eski)}}, r.slice(0, 60).map(kayit))) : h('section', {class: 'bol'}, h('h2', {}, 'Dönemlere göre'), donemListe(r, eski, kayit)),
    onceki_.length > 0 && h('section', {class: 'bol'}, h('h2', {}, 'Diğer dönemler'), donemListe(onceki_, eski, kayit)),
    h('section', {class: 'bol'}, h('h2', {}, 'Kategori'), h('p', {class: 'mut kk'}, 'Değişiklik, bu işyerinin bütün işlemlerine uygulanır.'), katSec(eski, (k) => { kategoriYaz(f, k); firmaAc(f); tost(`Kategori güncellendi: ${ad(k)}`, () => { kategoriYaz(f, eski); if (dlg.open) firmaAc(f); }); }, true)),
    eski === 'kuyum' && h('button', {class: 'dug sa', onclick: () => { kapat(); modSec('birikim'); }}, 'Birikimde görüntüle'),
  ], eski, geri);
}
// İşlemleri dönemlerine böler: her dönem kendi kutusunda, toplamı ve adediyle, dokununca açılır.
function donemListe(r, k, kayit) {
  const g = donemler().map((d) => { const kim = new Set(ayVeri(d).r.map((x) => x.id)), l = r.filter((x) => kim.has(x.id)); return {d, l, t: top_(l)}; }).filter((x) => x.l.length).reverse(), enb = Math.max(1, ...g.map((x) => x.t));
  return h('div', {class: 'dnl', st: {'--k': renk(k)}}, g.map((x) => h('details', {class: 'dnm'}, h('summary', {}, h('span', {class: 'dna'}, h('b', {}, ayAd(x.d)), h('span', {class: 'mut kk'}, `${x.l.length} işlem`)), h('b', {class: 'dnt'}, `${tl(x.t)} TL`), ik('M6 9l6 6 6-6'), h('i', {class: 'dnc', 'aria-hidden': 'true'}, h('u', {st: {width: Math.max(1, Math.max(0, x.t) / enb * 100) + '%'}}))), h('div', {class: 'zam'}, x.l.map(kayit)))));
}
function listeAc(b, r, alt, geri) {
  pencere([h('h2', {}, b), h('span', {class: 'bu'}, tl(top_(r), 2) + ' TL')], h('div', {}, [...r].sort((x, y) => y.tutar - x.tutar).map((x) => satir({kat: x.kat, ad: x.firma, alt: alt ? alt(x) : gunAd(x.tarih), t: x.tutar, yan: '', git: () => firmaAc(x.firma)}))), null, geri);
}
// Tanınmayanları kart kart ayırma
function tanit(l) {
  let i = 0;
  const goster = () => {
    if (i >= l.length) { kapat(); tost('Sınıflandırma tamamlandı.'); return; }
    const f = l[i], kart = h('div', {class: 'tas'}, h('span', {}, `${i + 1} / ${l.length}`), h('div', {}, h('strong', {}, f.ad), h('div', {}, f.r.map((x) => gunAd(x.tarih)).join(', '))), h('strong', {}, tl(f.t, 2) + ' TL'));
    const gec = (k) => { if (k) { kategoriYaz(f.ad, k); kart.style.setProperty('--k', renk(k)); } kart.style.setProperty('--dx', (k ? 20 : -60) + '%'); kart.style.setProperty('--ro', (k ? 10 : -14) + 'deg'); kart.classList.add('uc_'); i++; setTimeout(goster, AZ ? 0 : 330); };
    pencere([h('h2', {}, 'Kategori seçin'), h('span', {}, 'Seçiminiz sonraki dönemlerde otomatik uygulanır.')], [kart, katSec(null, gec), h('button', {class: 'dug sa', onclick: () => gec(null)}, 'Atla')]);
  };
  goster();
}
const para = (m, b = 2) => { let t = String(m).replace(/[^\d.,]/g, ''); if (t.includes(',')) t = t.replace(/\./g, '').replace(',', '.'); else if (/^\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, ''); const n = Number(t); return t && isFinite(n) ? Math.round(n * 10 ** b) / 10 ** b : null; };

// ---------- Gönderilenler ----------
const gonFis = (t, buyuk) => h('span', {class: 'fis', st: {'--k': renk(t === 'kira' ? 'ev' : t === 'kurum' ? 'kuyum' : t === 'aile' ? 'saglik' : t === 'kendi' ? 'belirsiz' : 'gonderim')}}, buyuk ? h('b', {}, buyuk) : ik(GON[t][1]));
const gonGrup = (l) => Object.keys(GON).map((t) => { const r = l.filter((x) => x.g.tur === t); return {t, r, top: top_(r), kisi: new Set(r.map((x) => x.anahtar)).size}; }).filter((x) => x.r.length);
const gonDurum = (r) => { const n = r.filter((x) => x.sayi).length; return n === r.length ? 'Harcama' : n ? `${n} harcama` : 'Dahil değil'; };
const gonAlt = (x) => x.t === 'kendi' ? `${x.r.length} aktarım, harcama sayılmaz` : `${x.kisi} alıcı, ${x.r.length} gönderim`;
const gonCubuk = (g, t) => h('div', {class: 'gcb', 'aria-hidden': 'true'}, g.map((x) => h('i', {st: {'--k': renk(x.t === 'kira' ? 'ev' : x.t === 'kurum' ? 'kuyum' : x.t === 'aile' ? 'saglik' : 'gonderim'), flex: `${Math.max(0.03, x.top / t)} 1 0`}})));
function gonBolum(v, ic) {
  const l = gonderimler(v.donem), dis = l.filter((x) => x.g.tur !== 'kendi'), g = gonGrup(l), t = top_(dis), sy = top_(dis.filter((x) => x.sayi)); if (!l.length) return null;
  return h('section', {class: 'bol'}, h('h2', {}, ic ? 'Gruplar' : 'Gönderilenler'), h('div', {class: 'gnk'}, dis.length > 0 && !(ic && sy >= t) && h('div', {class: 'ono'}, h('strong', {}, `${tl(t)} TL`), h('span', {class: 'mut kk'}, sy >= t ? 'Tamamı aylık harcamanıza dahil' : sy > 0 ? `${tl(sy)} TL’si aylık harcamanıza dahil` : 'Aylık harcamanıza dahil değil')), dis.length > 0 && gonCubuk(g.filter((x) => x.t !== 'kendi'), t),
    h('div', {}, g.map((x) => h('button', {class: 'sat', onclick: () => gonAc(v.donem, x.t)}, gonFis(x.t), h('span', {}, h('b', {}, GON[x.t][0]), h('span', {class: 'mut kk'}, gonAlt(x))), h('span', {class: 'sag'}, h('b', {}, tl(x.top)), h('span', {class: 'mut kk'}, x.t === 'kendi' ? '' : '%' + Math.round(x.top / t * 100))))))));
}
function gonAc(d, t) {
  const l = gonderimler(d), g = gonGrup(l); if (!g.length) { kapat(); return; } if (t && !g.some((x) => x.t === t)) t = null; const s = t ? l.filter((x) => x.g.tur === t) : l.filter((x) => x.g.tur !== 'kendi' || g.length === 1), al = grupla(s, (x) => x.anahtar);
  pencere([h('h2', {}, 'Gönderilenler'), h('span', {}, ayAd(d)), h('span', {class: 'bu'}, `${tl(top_(s), 2)} TL`)], [
    g.length > 1 && h('div', {class: 'hap duz'}, [[null, 'Hepsi'], ...g.map((x) => [x.t, GON[x.t][0]])].map(([k, a]) => h('button', {type: 'button', 'aria-pressed': String(k === t), onclick: () => gonAc(d, k)}, a))),
    h('div', {}, al.map((a) => { const q = a.r[0].g; return h('button', {class: 'sat', onclick: () => aliciAc(a.ad, () => gonAc(d, t))}, gonFis(q.tur, q.tur === 'kendi' ? null : q.ad.slice(0, 1).toLocaleUpperCase('tr')), h('span', {}, h('b', {}, q.ad), h('span', {class: 'mut kk'}, `${a.r.length > 1 ? `${a.r.length} gönderim, son ` : ''}${gunAd(a.r[0].tarih)}`)), h('span', {class: 'sag'}, h('b', {}, tl(a.t)), h('span', {class: 'mut kk'}, gonDurum(a.r)))); })),
    h('p', {class: 'mut kk'}, 'Alıcıya dokunarak grubunu değiştirin ya da harcama sayın.')]);
}
// Alıcının kararı kayıtlı bütün gönderimlerine uygulanır, sonraki yüklemelerde de geçerlidir.
async function gonKarar(k, y) {
  const eski = ayarlar().gonderim || {}, yeni = {...eski, [k]: {...eski[k], ...y}}, bel = [];
  if ('say' in y) for (const e of hesaplar()) if (e.islemler.some((x) => { const g = x.tutar > 0 && gonBul(x); return g && gonK(g.ad) === k && !x.dis !== y.say; })) bel.push([e.belge, e.islemler.map((x) => { const g = x.tutar > 0 && gonBul(x); if (!g || gonK(g.ad) !== k || !x.dis === y.say) return x; const {dis, ...z} = x; return y.say ? {...z, elle: true} : {...z, dis: x.cins === 'virman' ? 'virman' : 'transfer', elle: true}; })]);
  await kaydet('ayarlar', {...ayarlar(), gonderim: yeni}, true); for (const [id, i] of bel) await kaydet(id, {...D.belgeler.get(id), islemler: i}, true); ciz();
}
// Yeni yüklenen dosyada daha önce verilen alıcı kararlarını uygular.
const gonUygula = (e) => e.islemler.forEach((x) => { const g = x.tutar > 0 && !x.elle && gonBul(x); if (!g) return; const a = gonAyar(g.ad); if (a.say === true) delete x.dis; else if (a.say === false && !x.dis) { x.dis = 'transfer'; x.elle = true; } });
function aliciAc(k, geri) {
  const r = gonderimler().filter((x) => x.anahtar === k); if (!r.length) { kapat(); return; } const {ad: a, tur: t} = r[0].g, bu = r.filter((x) => x.donem === G.ay), son = donemler().slice(-6).map((d) => [d, top_(r.filter((x) => x.donem === d))]), enb = Math.max(1, ...son.map((x) => x[1])), sy = r.filter((x) => x.sayi).length;
  const kayit = (x) => h('div', {}, h('span', {}, gunAd(x.tarih) + (x.tarih.slice(0, 4) !== bugun().slice(0, 4) ? ' ' + x.tarih.slice(0, 4) : ''), h('span', {class: 'mut kk', st: {display: 'block', 'overflow-wrap': 'anywhere'}}, [x.bnk, x.acik].filter(Boolean).join(', '))), h('b', {}, tl(x.tutar, 2)), x.tip === 'el' && h('span', {class: 'eld'}, h('button', {class: 'yu', 'aria-label': 'Gönderimi düzenle', onclick: () => pencere([h('h2', {}, 'Gönderimi düzenle')], elForm({...D.belgeler.get(x.belge), belge: x.belge}), null, () => aliciAc(k, geri))}, ik(IK.kalem)), h('button', {class: 'yu', 'aria-label': 'Gönderimi sil', onclick: async () => { if (!await sor('Gönderim silinsin mi?', `${a}, ${gunAd(x.tarih)}, ${tl(x.tutar, 2)} TL`, 'Sil')) return; const b = D.belgeler.get(x.belge); await kaydet(x.belge, null); aliciAc(k, geri); tost('Gönderim silindi.', () => kaydet(x.belge, b)); }}, ik(IK.cop))));
  pencere([h('h2', {}, a), h('span', {}, `Gönderilenler, ${GON[t][0].toLocaleLowerCase('tr')}`), h('span', {class: 'bu'}, `${tl(top_(r), 2)} TL`)], [
    h('div', {class: 'uc'}, h('div', {}, h('b', {}, String(r.length)), 'gönderim'), h('div', {}, h('b', {}, tl(top_(r) / r.length)), 'ortalama TL'), h('div', {}, h('b', {}, tl(top_(bu))), `${AYLAR[+G.ay.slice(5) - 1]}, TL`)),
    h('div', {class: 'grp ayt'}, h('div', {}, anahtarA('limit', 'Harcama say', t === 'kendi' ? 'Paranız sizde kaldığı için sayılmaması önerilir' : sy && sy < r.length ? `Şu an ${r.length} gönderimden ${sy} tanesi sayılıyor` : 'Bu alıcının bütün gönderimlerine uygulanır', sy === r.length, async (x) => { await gonKarar(k, {say: x}); aliciAc(k, geri); tost(x ? 'Gönderimler harcamaya eklendi.' : 'Gönderimler harcamadan çıkarıldı.'); }))),
    r[0].cins !== 'virman' && h('section', {class: 'bol'}, h('h2', {}, 'Grup'), h('div', {class: 'hap duz'}, Object.keys(GON).map((q) => h('button', {type: 'button', 'aria-pressed': String(q === t), onclick: async () => { if (q === t) return; await gonKarar(k, {t: q, ...(q === 'kendi' ? {say: false} : {})}); aliciAc(k, geri); tost(`${a}: ${GON[q][0]}`); }}, GON[q][0])))),
    son.filter((x) => x[1] > 0).length > 1 && h('section', {class: 'bol'}, h('h2', {}, 'Aylara göre'), h('div', {class: 'kst fst'}, son.map(([d, x], i) => h('div', {class: d === G.ay ? 'bu' : ''}, h('b', {}, x > 0 ? kisa(x) : '–'), h('i', {st: {'--h': Math.max(3, x / enb * 84) + 'px', '--n': i}}), h('span', {}, AYLAR[+d.slice(5) - 1].slice(0, 3)))))),
    h('section', {class: 'bol'}, h('h2', {}, 'Gönderimler'), h('div', {class: 'zam', st: {'--k': renk('gonderim')}}, r.slice(0, 80).map(kayit))),
    r[0].cins !== 'virman' && h('section', {class: 'bol'}, h('h2', {}, 'Kategori'), katSec(kural().get(a) || 'gonderim', (q) => { kategoriYaz(a, q); aliciAc(k, geri); tost(`Kategori güncellendi: ${ad(q)}`); })),
  ], 'gonderim', geri);
}

// ---------- Ekleme ----------
// Tek ekran: dosya ya da fotoğrafın türü kendiliğinden anlaşılır. Kendi alanları olan kayıtlar ayrı pencerede açılır.
function ekleAc(mod) {
  if (mod === 'el') { pencere([h('h2', {}, 'Harcama')], elForm(), null, () => ekleAc()); return; }
  if (mod === 'kredi') { pencere([h('h2', {}, 'Kredi')], krediForm(), null, () => ekleAc()); return; }
  pencere([h('h2', {}, 'Ekle')], YK.hizliForm());
}
function yukleForm() {
  const kap = h('div', {class: 'bol'});
  const oku = async (dosyalar) => {
    if (!dosyalar.length) return;
    const cu = h('i'), yz = h('b', {}, 'Dosya okunuyor'), oc = h('div', {class: 'oku'}, cu); kap.replaceChildren(yz, oc);
    const son = [], hata = [];
    for (const [i, d] of dosyalar.entries()) {
      yz.textContent = dosyalar.length > 1 ? `${i + 1}. dosya okunuyor` : 'İşlemler okunuyor';
      try {
        const ham = await d.arrayBuffer(), pdfMi = new TextDecoder('latin1').decode(ham.slice(0, 1024)).includes('%PDF'); let e = pdfMi ? null : await Hesap.dosya(new Uint8Array(ham), d.name), pr = '', yn = false; const pj = pdfMi && await pdfjs();
        while (!e) {
          try { e = await Ekstre.pdfOku(new Uint8Array(ham.slice(0)), pj, (p) => { cu.style.width = (i + p) / dosyalar.length * 100 + '%'; }, pr); }
          catch (h_) { if (h_.name !== 'PasswordException') throw h_; pr = await parolaSor(kap, d.name, yn); yn = true; kap.replaceChildren(yz, oc); if (!pr) throw h_; }
        }
        if (pdfMi) OKUNAN.set(e, {ham, ad: d.name}); if (e.tip === 'hesap') gonUygula(e); son.push(e);
      }
      catch (e) { hata.push(`${d.name}: ${e.name === 'PasswordException' ? 'parola girilmediği için atlandı' : e.message === 'islem-yok' ? 'işlem satırı bulunamadı, dosya taranmış görüntü olabilir' : e.message === 'doviz-hesabi' ? 'döviz ya da altın hesabı. Yalnız TL hesabının hareketleri eklenir' : e.message === 'eski-excel' ? 'eski Excel biçiminde. Aynı dökümü PDF olarak indirip seçin' : 'okunamadı'}`); }
    }
    onizle(kap, son, hata);
  };
  kap.oku = oku; return kap;
}
// Aynı bankanın aynı dönemdeki ikinci kartı ayrı kayıt olur; aynı kartın ekstresi yeniden yüklenirse eskisinin yerini alır.
function ekstreId(e, once = []) {
  const b = 'ay-' + e.donem + (e.banka !== 'isbank' ? '-' + e.banka : ''), kay = [...ekstreler().filter((x) => x.donem === e.donem && x.banka === e.banka), ...once.filter((x) => x.e.donem === e.donem && x.e.banka === e.banka).map((x) => ({belge: x.id, kart: x.e.kart}))];
  const ayni = kay.find((x) => !x.kart || !e.kart || x.kart === e.kart); if (ayni) return ayni.belge; return kay.some((x) => x.belge === b) ? `${b}-${e.kart}` : b;
}
// ---------- Hesap hareketleri ----------
const hesapTop = (e) => { const c = hesapAyni(e.islemler, e.donem || ''), l = e.islemler.filter((x) => !x.dis && !c.has(x.id)); return {t: top_(l), n: l.length, l}; };
const HGR = {
  transfer: ['Gönderilenler', 'Havale, EFT ve FAST. Harcama saymak istemediklerinizi kapatın.'], nakit: ['ATM’den çekilen nakit', 'Nakit harcamalarınızı elle ekliyorsanız kapatın, iki kez sayılmasın.'],
  odeme: ['Kredi kartı ödemeleri', 'Kart harcamalarınız kart ekstresinden geldiği için sayılmaz.'], virman: ['Kendi hesaplarınız arası', 'Paranız sizde kaldığı için sayılmaz.'], yatirim: ['Yatırım, altın ve döviz alımı', 'Birikim sayıldığı için harcamaya eklenmez.'],
  gider: ['Kart, fatura ve taksitler', 'Banka kartıyla ödemeler, faturalar, kredi taksitleri ve banka ücretleri.'], gelen: ['Hesaba gelen para', 'Harcama değildir, yalnız bilgi içindir.']};
const hGrup = (x) => ['gelen', 'maas'].includes(x.cins) ? 'gelen' : HGR[x.cins] ? x.cins : x.tutar > 0 && gonBul(x) ? 'transfer' : 'gider';
// Satırların harcama sayılıp sayılmayacağı grup grup ya da tek tek seçilir. degis: her değişiklikten sonra çağrılır.
function hesapGruplar(al, degis) {
  const kap = h('div', {class: 'hgk'}), acikG = new Set();
  const say = (x, a) => { if (a) delete x.dis; else x.dis = HGR[x.cins] && x.cins !== 'nakit' ? x.cins : 'elle'; x.elle = true; };
  const ciz_ = () => {
    const l = al(); kap.replaceChildren(...['gider', 'transfer', 'nakit', 'odeme', 'virman', 'yatirim', 'gelen'].map((g) => [g, l.filter((x) => hGrup(x) === g)]).filter(([, r]) => r.length).map(([g, r]) => {
      const sy = r.filter((x) => !x.dis), t = top_(r), gel = g === 'gelen', ic = h('div', {class: 'bol', st: {gap: '8px'}});
      const doldur = () => ic.replaceChildren(h('p', {class: 'mut kk'}, HGR[g][1]), ...(gel ? [] : [h('button', {type: 'button', class: 'dug sa', onclick: () => { const a = sy.length < r.length; r.forEach((x) => say(x, a)); degis(); ciz_(); }}, sy.length < r.length ? 'Hepsini harcama say' : 'Hiçbirini sayma')]), h('div', {class: 'grl'}, [...r].reverse().map((x) => {
        const m = [h('span', {}, h('b', {}, g === 'virman' ? x.firma : gonSatir(x).firma), h('span', {class: 'mut kk'}, [`${gunAd(x.tarih)}${x.tarih.slice(0, 4) === bugun().slice(0, 4) ? '' : ' ' + x.tarih.slice(0, 4)}`, g === 'gider' ? ad(kural().get(x.firma) || (x.cins === 'alis' ? gonSatir(x).kat : x.kat)) : g === 'transfer' && GON[gonBul(x)?.tur || 'kisi'][0]].filter(Boolean).join(', '))), h('b', {class: 'gtu'}, ham(x.tutar, 2))];
        if (gel) return h('div', {class: 'gan hgs'}, m);
        return h('button', {type: 'button', class: 'grs hgs' + (x.dis ? ' yok' : ''), role: 'checkbox', 'aria-checked': String(!x.dis), onclick: () => { say(x, !!x.dis); degis(); ciz_(); }}, h('span', {class: 'gtk', 'aria-checked': String(!x.dis), 'aria-hidden': 'true'}, ik(IK.tamam)), h('span', {class: 'gan'}, m)); })));
      const d = h('details', {class: 'hsg', open: acikG.has(g), ontoggle: () => { if (d.open) { acikG.add(g); if (!ic.childNodes.length) doldur(); } else acikG.delete(g); }}, h('summary', {}, h('span', {}, h('b', {}, HGR[g][0]), h('span', {class: 'mut kk'}, gel ? `${r.length} işlem` : sy.length === r.length ? `${r.length} işlem, harcama sayılıyor` : sy.length ? `${r.length} işlemden ${sy.length} tanesi sayılıyor` : `${r.length} işlem, harcama sayılmıyor`)), h('b', {class: sy.length || gel ? '' : 'mut'}, `${tl(t)} TL`), ik(IK.sag)), ic);
      if (acikG.has(g)) doldur(); return d;
    }));
  };
  ciz_(); return kap;
}
const hesapDogru = (e) => e.tutuyor ? 'Tutarlar hesap bakiyesiyle eşleşiyor.' : e.tutuyor === false ? `${e.tutmayan} tutar bakiyeyle eşleşmiyor. Eksik satır olabilir, kontrol edin.` : 'Dosyada bakiye yok. Tutarları kontrol edin.';
const hesapKimlik = (e, d) => { const b = `hs-${d}-${e.banka}`, l = hesaplar().filter((x) => x.donem === d && x.banka === e.banka), x = l.find((q) => !q.no || !e.no || q.no === e.no); return x ? x.belge : l.some((q) => q.belge === b) ? `${b}-${e.no}` : b; };
const maasT = (l) => top_(l.filter((x) => x.cins === 'maas'));
function hesapKutu(e, yenile) {
  const oz = h('div', {class: 'bol', st: {gap: '10px'}}), gm = e.islemler.reduce((a, x) => a + (x.cins === 'maas' ? 1 : 0), 0), sc = h('select', {'aria-label': 'Banka', onchange: () => { e.banka = sc.value; yenile(); }}, BKOD.map((k) => h('option', {value: k, selected: k === e.banka}, Ekstre.BANKA[k][0])));
  const yil = (t) => `${gunAd(t)} ${t.slice(0, 4)}`, ozet = () => {
    const A = Hesap.ayBol(e), T = A.map((a) => ({a, ...hesapTop(a)})), tk = T.reduce((n, x) => n + hesapAyni(x.a.islemler, x.a.donem).size, 0), var_ = A.filter((a) => D.belgeler.has(hesapKimlik(e, a.donem)));
    oz.replaceChildren(...[h('span', {class: 'mut kk'}, `${A.length > 1 ? `${A.length} aya bölündü` : ayAd(A[0].donem)}, ${yil(e.bas)} – ${yil(e.bitis)}`), h('span', {st: {'font-size': '28px', 'font-weight': 800, 'line-height': 1.1}}, `${tl(top_(T.flatMap((x) => x.l)), 2)} TL`), h('span', {class: 'mut kk'}, 'Harcama sayılan toplam'),
      h('div', {class: 'hay'}, T.map((x) => h('div', {}, h('b', {}, ayAd(x.a.donem)), h('span', {class: 'mut kk'}, `${x.n} harcama${x.a.bas > x.a.donem + '-01' || x.a.bitis < x.a.son ? `, ${gunK(x.a.bas)} – ${gunK(x.a.bitis)}` : ''}`), h('b', {}, `${tl(x.t)} TL`)))),
      h('span', {class: 'kk', st: e.tutuyor === false ? {color: 'var(--bad)'} : {}}, hesapDogru(e)), tk > 0 && h('span', {class: 'kk'}, `${tk} ödeme zaten kayıtlı, iki kez sayılmaz.`), gecici({banka: e.banka, hs: true, islemler: e.islemler.filter((x) => !x.dis)}) > 0 && h('span', {class: 'kk'}, 'Elle eklediğiniz harcamalar iki kez sayılmaz.'),
      var_.length > 0 && h('span', {class: 'mut kk'}, `${var_.map((a) => AYLAR[+a.donem.slice(5) - 1]).join(', ')} zaten kayıtlı, güncellenir.`)].filter(Boolean));
  };
  ozet(); if (e.maasT == null) e.maasT = gm > 0;
  return h('div', {class: 'kutu'}, h('div', {class: 'bsc'}, bankaSimge(e.banka), sc, h('span', {class: 'mut kk'}, 'Hesap')), oz, e.banka === 'diger' && h('span', {class: 'kk', st: {color: 'var(--bad)'}}, 'Banka tanınamadı. Yukarıdan seçin.'),
    gm > 0 && h('div', {class: 'grp ayt'}, h('div', {}, anahtarA('gelir', 'Maaşı aylık gelir say', `${gm} maaş girişi, son tutar ${tl(e.islemler.filter((x) => x.cins === 'maas').pop().tutar)} TL`, e.maasT, (x) => { e.maasT = x; }))), hesapGruplar(() => e.islemler, ozet));
}
async function hesapKaydet(l) {
  const eski = [], zaman = Date.now().toString(36); let ok = true, n = 0;
  for (const [i, e] of l.entries()) {
    const p = OKUNAN.get(e), A = Hesap.ayBol(e), anahtar = p && `hs-${A[0].donem}-${e.banka}-${zaman}${i}`; if (p) await Pdf.koy(anahtar, p.ad, p.ham).then(() => PDFLER.add(anahtar), () => tost('PDF saklanamadı, işlemler kaydedildi.'));
    for (const a of A) { const id = hesapKimlik(e, a.donem), v = D.belgeler.get(id), b = Hesap.birlestir(v, a), m = e.maasT ? maasT(b.islemler) : v && v.maas || 0; if (!eski.some(([k]) => k === id)) eski.push([id, v || null]); n++; ok = await kaydet(id, {tip: 'hesap', banka: e.banka, no: e.no || v && v.no || null, donem: a.donem, bas: b.bas, bitis: b.bitis, tutuyor: e.tutuyor, tutmayan: e.tutmayan, islemler: b.islemler, ...(m ? {maas: m} : {}), ...(p && PDFLER.has(anahtar) ? {dosya: anahtar} : v && v.dosya ? {dosya: v.dosya} : {})}, true) && ok; }
  }
  return {ok, n: eski.length, geri: async () => { for (const [id, v] of eski) await kaydet(id, v, true); G.ay = null; ciz(); }};
}
function hesapAc(id) {
  const e0 = hesaplar().find((x) => x.belge === id); if (!e0) return; const e = {...e0, islemler: e0.islemler.map((x) => ({...x}))}, bs = h('dl', {class: 'bil'}), st = (a, d) => h('div', {}, h('dt', {}, a), h('dd', {}, d)), top = () => { const t = hesapTop(e), g = e.islemler.filter((x) => hGrup(x) === 'gelen'); bs.replaceChildren(st('Harcama sayılan', `${tl(t.t, 2)} TL`), st('Hesaba gelen', `${tl(top_(g), 2)} TL`), st('Kapsadığı günler', `${gunAd(e.bas)} – ${gunAd(e.bitis)}`)); }; top();
  pencere([h('h2', {}, `${ayAd(e.donem)} hesap hareketleri`), h('span', {}, hesapAd(e))], [bs, hesapGruplar(() => e.islemler, () => { top(); kaydet(id, {...D.belgeler.get(id), islemler: e.islemler.map((x) => ({...x}))}); }), h('p', {class: 'mut kk'}, 'Bir satıra dokunarak harcama sayılıp sayılmayacağını değiştirebilirsiniz.'),
    h('div', {class: 'cift'}, e.dosya && PDFLER.has(e.dosya) && h('button', {class: 'dug sa', onclick: () => pdfAc(e.dosya)}, ik(IK.belge), 'PDF’i aç'), h('button', {class: 'dug teh', onclick: () => hesapSil(e0)}, ik(IK.cop), 'Bu ayı sil'))]);
}
function onizle(kap, hepsi, hata) {
  if (kap.bas) kap.bas.textContent = hepsi.length ? 'Kontrol edip kaydedin' : 'Dosya okunamadı';
  const son = hepsi.filter((e) => e.tip !== 'hesap'), hes = hepsi.filter((e) => e.tip === 'hesap');
  const maas = h('input', {inputmode: 'numeric', id: 'yMaas', value: ayarlar().maas ? ham(ayarlar().maas) : '', placeholder: 'Örn. 50.000'}), liste = () => { const l = []; for (const e of son) l.push({e, id: ekstreId(e, l)}); return l; };
  const ayniMi = (l, i) => l.findIndex((x) => x.id === l[i].id) !== i, bt = son.filter((e) => e.borc != null), ciz_ = () => {
    const l = liste();
    kutular.replaceChildren(...hes.map((e) => hesapKutu(e, ciz_)), ...l.map(({e, id}, i) => {
      const g = grupla(e.islemler, (x) => x.kat), b = new Set(e.islemler.filter((x) => (kural().get(x.firma) || tahmin(x)) === 'belirsiz').map((x) => x.firma)).size, sc = h('select', {'aria-label': 'Banka', onchange: () => { e.banka = sc.value; ciz_(); }}, BKOD.map((k) => h('option', {value: k, selected: k === e.banka}, Ekstre.BANKA[k][0])));
      return h('div', {class: 'kutu'}, h('div', {class: 'bsc'}, bankaSimge(e.banka), sc, h('span', {class: 'mut kk'}, ayAd(e.donem))), h('span', {class: 'mut kk'}, e.borc != null ? 'Ekstre borcu' : 'Dönem harcaması'), h('span', {st: {'font-size': '28px', 'font-weight': 800, 'line-height': 1.1}}, tl(borcu(e), 2) + ' TL'), h('span', {class: 'mut kk'}, [`${e.islemler.length} işlem`, e.sonOdeme && `son ödeme ${gunAd(e.sonOdeme)}`, e.asgari && `asgari ${tl(e.asgari, 2)} TL`].filter(Boolean).join(', ')),
        h('div', {st: {display: 'flex', height: '14px', gap: '2px', 'border-radius': '7px', overflow: 'hidden'}}, g.filter((x) => x.t > 0).map((x) => h('i', {st: {background: renk(x.ad), flex: `${x.t} 0 0`}}))),
        h('span', {class: 'kk'}, e.tutuyor ? 'Tutarlar ekstre borcuyla eşleşiyor.' : e.tutuyor === false ? `Okunan harcama ${tl(e.toplam, 2)} TL, ekstre borcuyla eşleşmiyor. Eksik satır olabilir, kontrol edin.` : e.borc != null ? `Okunan harcama ${tl(e.toplam, 2)} TL. Borçla karşılaştırılamadı, kontrol edin.` : 'Ekstre borcu bulunamadı. Tutarları kontrol edin.'),
        e.banka === 'diger' && h('span', {class: 'kk', st: {color: 'var(--bad)'}}, 'Banka tanınamadı. Yukarıdan seçin.'),
        gecici(e) > 0 && h('span', {class: 'kk'}, `Önceden eklediğiniz ${gecici(e)} harcama bu ekstrede de var, iki kez sayılmaz.`),
        b > 0 && h('span', {class: 'mut kk'}, `${b} işyeri sınıflandırma bekliyor.`), ayniMi(l, i) ? h('span', {class: 'kk', st: {color: 'var(--bad)'}}, 'Aynı ekstre iki kez seçildi, bir kez kaydedilir.') : D.belgeler.has(id) && h('span', {class: 'mut kk'}, 'Zaten kayıtlı, güncellenir.'));
    }));
  }, kutular = h('div', {class: 'bol'});
  ciz_();
  kap.replaceChildren(...hata.map((m) => h('p', {st: {color: 'var(--bad)'}, role: 'alert'}, m)), bt.length > 1 && h('div', {class: 'kutu brc'}, h('span', {class: 'mut kk'}, `${bt.length} ekstrenin toplam borcu`), h('b', {class: 'brt'}, `${tl(bt.reduce((a, e) => a + e.borc, 0), 2)} TL`)) || '', kutular, hepsi.length ? h('div', {class: 'bol'}, son.length > 0 && h('label', {class: 'al'}, 'Dönem geliri (TL)', maas), h('button', {class: 'dug', onclick: async (ev) => {
    ev.currentTarget.disabled = true; const m = para(maas.value) || 0, l = liste();
    const dg = ev.currentTarget; if (son.length) kaydet('ayarlar', {...ayarlar(), kesim: +son[son.length - 1].bitis.slice(8), ...(m ? {maas: m} : {})});
    const hk = hes.length ? await hesapKaydet(hes) : null; let ok = !hk || hk.ok; for (const {e, id} of l) ok = await kaydet(id, {tip: 'ekstre', ...e, maas: m}) && ok;
    if (!ok) { dg.disabled = false; return; }
    for (const {e, id} of l) { const p = OKUNAN.get(e); if (p) await Pdf.koy(id.slice(3), p.ad, p.ham).then(() => PDFLER.add(id.slice(3)), () => tost('PDF saklanamadı, işlemler kaydedildi.')); }
    const dl = donemler(); G.ay = [...son.map((e) => e.donem), ...hes.flatMap((e) => Hesap.ayBol(e).map((a) => a.donem))].filter((d) => dl.includes(d)).sort().pop() || G.ay; if (hk) G.mod = 'harcama'; G.kat = null; G.gun = null; G.sekme = 'ozet'; kapat(); ciz(true); scrollTo(0, 0); if (hk && !son.length) tost(hk.n > 1 ? `${hk.n} ay kaydedildi.` : 'Hesap hareketleri kaydedildi.', hk.geri); else tost(son.length > 1 || hk ? `${new Set(l.map((x) => x.id)).size} ekstre${hk ? ` ve ${hk.n} aylık hesap hareketi` : ''} kaydedildi.` : 'Ekstre kaydedildi.');
    if (kap.sonra) kap.sonra();
  }}, ik(IK.tamam), 'Kaydet')) : h('button', {class: 'dug', onclick: () => kap.sonra ? kap.sonra() : ekleAc()}, kap.sonra ? 'Fotoğraflarla devam et' : 'Başka dosya seçin'));
}
// Yeni ekstrede karşılığı bulunan geçici kart harcamalarının sayısı
function gecici(e) { const kul = new Set(); return hamEl().filter((s) => (s.kart || s.hesap) && !eslesme().has(s.belge) && (s.kart === '?' || (e.hs ? s.hesap : s.kart) === e.banka)).filter((s) => { const i = e.islemler.findIndex((x, n) => !kul.has(n) && Math.abs(x.tutar - s.tutar) < 0.021 && gunFark(x.tarih, s.tarih) <= 4 && Goruntu.benzer(s.firma, x.firma)); if (i >= 0) kul.add(i); return i >= 0; }).length; }
let pdfSoz = null;
const betik = (src) => new Promise((ok, no) => document.head.append(h('script', {src, onload: ok, onerror: () => no(new Error('yuklenemedi'))})));
const pdfjs = () => pdfSoz ||= betik('pdf.worker.min.js').then(() => betik('pdf.min.js')).then(() => window.pdfjsLib || window['pdfjs-dist/build/pdf']).catch((e) => { pdfSoz = null; throw e; });
const hataP = () => h('p', {st: {color: 'var(--bad)'}, role: 'alert', hidden: true});
const goster = (p, m) => { p.hidden = !m; p.textContent = m; return !!m; };
const tarihK = (id, v) => h('input', {id, type: 'date', value: v || '', max: '2099-12-31', min: '2000-01-01'});
function elForm(k) {
  let kat = k ? k.kat : null; const uy = hataP(), katlar = katSec(kat, (x) => { kat = x; });
  const tu = h('input', {class: 'byk', id: 'eTutar', inputmode: 'decimal', placeholder: '0,00', autocomplete: 'off', value: k ? ham(Math.abs(k.tutar), k.tutar % 1 ? 2 : 0) : ''}), ta = tarihK('eTarih', k ? k.tarih : bugun()), no = h('input', {id: 'eNot', autocomplete: 'off', placeholder: 'İsteğe bağlı', value: k ? k.not || '' : ''});
  const onerilen = (f) => { const t = kural().get(f) || Sinif.bul(f)[1]; return t !== 'belirsiz' ? t : Sinif.benzer(f, ayarlar().kurallar || []) || 'belirsiz'; };
  const ye = h('input', {id: 'eYer', list: 'yerler', autocomplete: 'off', placeholder: 'Örn. Kira, Market', value: k ? k.firma : '', oninput: () => { if (kat) return; const o = onerilen(ye.value.trim()); katlar.ayarla(o === 'belirsiz' ? null : o); }});
  return h('form', {class: 'bol', st: {gap: '16px'}, novalidate: true, onsubmit: async (e) => {
    e.preventDefault(); const t = para(tu.value), f = ye.value.trim();
    if (goster(uy, !t ? 'Tutar girin.' : !f ? 'İşyeri veya açıklama girin.' : !ta.value || !ta.validity.valid ? 'Geçerli bir tarih seçin.' : '')) return;
    if (await kaydet(k ? k.belge : 'el-' + Date.now().toString(36), {...(k ? (({belge, donem, ...q}) => D.belgeler.get(belge)?.donem ? {...q, donem: D.belgeler.get(belge).donem} : q)(k) : {}), tip: 'el', tarih: ta.value, firma: f, kat: kat || onerilen(f), tutar: k && k.tutar < 0 ? -t : t, not: no.value.trim()})) { G.ay = (eller().find((x) => x.tarih === ta.value && x.firma === f) || {}).donem || donemOf(ta.value); G.kat = null; kapat(); ciz(true); tost(k ? 'Harcama güncellendi.' : 'Harcama kaydedildi.'); }
  }}, h('label', {class: 'al'}, 'Tutar (TL)', tu), h('label', {class: 'al'}, 'İşyeri veya açıklama', ye), h('datalist', {id: 'yerler'}, [...new Set(donemler().flatMap((d) => ayVeri(d).r.map((x) => x.firma)))].map((x) => h('option', {value: x}))), h('label', {class: 'al'}, 'Tarih', ta), h('div', {class: 'al'}, 'Kategori', katlar), h('label', {class: 'al'}, 'Not', no), uy, h('button', {class: 'dug'}, 'Kaydet'));
}
// n. taksitin tarihi (ilk taksit 1)
function taksitGunu(bas, n) { const a = ekleAy(bas.slice(0, 7), n - 1), son = new Date(Date.UTC(+a.slice(0, 4), +a.slice(5), 0)).getUTCDate(); return a + '-' + String(Math.min(+bas.slice(8), son)).padStart(2, '0'); }
function krediForm(k) {
  const uy = hataP(), oz = h('p', {class: 'kutu', role: 'status'}), yil = (t) => `${gunAd(t)} ${t.slice(0, 4)}`;
  const ka = h('input', {id: 'kAd', autocomplete: 'off', placeholder: 'Örn. İhtiyaç kredisi', value: k ? k.ad : ''}), tu = h('input', {class: 'byk', id: 'kTutar', inputmode: 'decimal', placeholder: '0,00', autocomplete: 'off', value: k ? ham(k.tutar, k.tutar % 1 ? 2 : 0) : ''}), ba = tarihK('kBas', k && k.bas), ay = h('input', {id: 'kAy', inputmode: 'numeric', autocomplete: 'off', placeholder: 'Örn. 24', value: k ? String(plan(k).length) : ''}), no = h('input', {id: 'kNot', autocomplete: 'off', placeholder: 'İsteğe bağlı', value: k ? k.not : ''});
  const vade = () => /^\d{1,3}$/.test(ay.value.trim()) && +ay.value >= 1 && +ay.value <= 360 ? +ay.value : null, basT = () => ba.value && ba.validity.valid ? ba.value : null;
  const hizli = h('div', {class: 'hap duz bes'}, [12, 24, 36, 48, 60].map((n) => h('button', {type: 'button', 'data-n': n, onclick: () => { ay.value = n; hesap(); }}, `${n} ay`)));
  function hesap() {
    goster(uy, ''); const n = vade(), b = basT(), t = para(tu.value); hizli.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(+x.dataset.n === n)));
    ba.toggleAttribute('data-hata', !!n && !b); oz.classList.toggle('uyr', !!n && !b);
    if (n && !b) { oz.replaceChildren(h('b', {}, 'Başlangıç tarihi eksik'), h('span', {class: 'kk'}, 'İlk taksit tarihini seçin.')); return; }
    if (!n || !b) { oz.replaceChildren(h('b', {}, 'Bitiş tarihi'), h('span', {class: 'mut kk'}, 'Tarih ve vadeyi girince hesaplanır.')); return; }
    const son = taksitGunu(b, n), d = krediDurum({tutar: t || 0, bas: b, bit: son});
    oz.replaceChildren(h('span', {class: 'mut kk'}, 'Bitiş (son taksit)'), h('b', {class: 'bitT'}, yil(son)), h('span', {class: 'mut kk'}, `Her ayın ${+b.slice(8)}. günü, ${n} taksit${t ? `, toplam ${tl(n * t)} TL` : ''}. Ödenen ${d.od}, kalan ${d.kalan}${t ? ` (${tl(d.kalanTutar)} TL)` : ''}.`));
  }
  [tu, ba, ay].forEach((x) => { x.addEventListener('input', hesap); x.addEventListener('change', hesap); }); hesap();
  return h('form', {class: 'bol', st: {gap: '16px'}, novalidate: true, onsubmit: async (e) => {
    e.preventDefault(); const t = para(tu.value), a = ka.value.trim(), n = vade(), b = basT();
    const m = !a ? ['Kredi adını girin.', ka] : !t ? ['Aylık taksit tutarını girin.', tu] : !b ? ['Başlangıç tarihi zorunludur. İlk taksit tarihini seçin.', ba] : !n ? ['Vadeyi 1 ile 360 ay arasında girin.', ay] : krediler().some((x) => x.ad === a && x.belge !== (k && k.belge)) ? ['Bu adla kayıtlı bir kredi var. Farklı bir ad girin.', ka] : null;
    if (goster(uy, m ? m[0] : '')) { m[1].focus(); return; }
    const id = k ? k.belge : 'kr-' + Date.now().toString(36), yeni = {tip: 'kredi', ad: a, tutar: t, bas: b, bit: taksitGunu(b, n), ay: n, not: no.value.trim()};
    if (!await kaydet(id, yeni)) return;
    if (k) { krediAc(id); tost('Kredi güncellendi.'); return; }
    // Taksitin yansıdığı dönem açılır, böylece etkisi hemen görülür.
    const et = donemler().filter((d) => plan(yeni).some((x) => donemOf(x) === d)).pop();
    if (et) G.ay = et; G.kat = null; G.sekme = 'ozet'; G.mod = 'harcama'; kapat(); ciz(true); scrollTo(0, 0);
    tost(et ? `${ayAd(et)} harcamasına ${tl(t)} TL eklendi.` : `Kredi kaydedildi. İlk taksit ${ayAd(donemOf(b))} dönemine yansıyacak.`);
  }}, h('label', {class: 'al'}, 'Kredi adı', ka), h('label', {class: 'al'}, 'Aylık taksit (TL)', tu), h('label', {class: 'al'}, 'İlk taksit tarihi', ba), h('div', {class: 'bol'}, h('label', {class: 'al'}, 'Vade (kaç ay)', ay), hizli), oz, h('label', {class: 'al'}, 'Not', no), uy, h('button', {class: 'dug'}, k ? 'Değişiklikleri kaydet' : 'Krediyi kaydet'));
}
function krediAc(id) {
  const b = D.belgeler.get(id); if (!b) { kapat(); return; }
  const k = {...b, belge: id}, d = krediDurum(k), yil = (t) => `${gunAd(t)} ${t.slice(0, 4)}`;
  pencere([h('h2', {}, k.ad), h('span', {}, 'Aylık taksit'), h('span', {class: 'bu'}, tl(k.tutar, 2) + ' TL')], [
    h('div', {class: 'uc'}, h('div', {}, h('b', {}, `${d.od}/${d.say}`), 'ödenen'), h('div', {}, h('b', {}, String(d.kalan)), 'kalan taksit'), h('div', {}, h('b', {}, tl(d.kalanTutar)), 'kalan TL')),
    h('div', {class: 'oku', role: 'img', 'aria-label': `${yuz(d.od / d.say)} tamamlandı`}, h('i', {st: {width: d.od / d.say * 100 + '%', background: renk('kredi')}})),
    h('dl', {class: 'bil'}, [['Başlangıç', yil(k.bas)], ['Vade', `${d.say} ay`], ['Bitiş', yil(k.bit)], ['Sıradaki ödeme', d.siradaki ? yil(d.siradaki) : 'Yok, kredi tamamlandı'], ['Toplam ödeme', tl(d.say * k.tutar, 2) + ' TL'], k.not && ['Not', k.not]].filter(Boolean).map(([a, y]) => h('div', {}, h('dt', {}, a), h('dd', {}, y)))),
    h('div', {class: 'cift'}, h('button', {class: 'dug sa', onclick: () => pencere([h('h2', {}, 'Krediyi düzenle')], krediForm(k))}, ik(IK.kalem), 'Düzenle'), h('button', {class: 'dug teh', onclick: async () => { if (!await sor(`${k.ad} silinsin mi?`, 'Kredi tanımı ve tüm dönemlerdeki taksit kayıtları kaldırılır.', 'Krediyi sil')) return; kapat(); topluSil([id], null, 'Kredi silindi.'); }}, ik(IK.cop), 'Sil'))], 'kredi');
}
// ---------- Ayarlar ----------
const SURUM = '10.8';
const ayarYaz = (o) => kaydet('ayarlar', {...ayarlar(), ...o});
const satirA = (ikon, ad_, deger, git, sinif) => h('button', {class: 'ayr ' + (sinif || ''), type: 'button', onclick: git}, h('i', {class: 'ai'}, ik(IK[ikon])), h('span', {}, ad_), h('span', {class: 'dgr'}, deger || ''), ik(IK.sag));
const anahtarA = (ikon, ad_, alt, acik, git) => { const b = h('button', {class: 'ayr', type: 'button', role: 'switch', 'aria-checked': String(acik), onclick: () => { acik = !acik; b.setAttribute('aria-checked', String(acik)); git(acik); }}, h('i', {class: 'ai'}, ik(IK[ikon])), h('span', {}, ad_, h('small', {}, alt)), h('span', {class: 'swt'}, h('i'))); return b; };
const grup = (b, ...l) => h('section', {class: 'grp'}, h('h3', {}, b), h('div', {}, l));
const temaKayit = () => ({id: 'oto', hareket: true, ...(ayarlar().tema || {})});
const temalarim = () => ayarlar().temalar || [];
const temaBul = (id) => id === 'oto' ? {id, ad: `Otomatik (${Tema.HAZIR.find((t) => t.id === Tema.mevsim()).ad})`} : Tema.HAZIR.find((t) => t.id === id) || temalarim().find((t) => t.id === id) || Tema.HAZIR[0];
function temaKoy(o) { const y = {...temaKayit(), ...o}, oz = temalarim().find((t) => t.id === y.id); ayarYaz({tema: {id: y.id, hareket: y.hareket}}); Tema.uygula({...y, ozel: oz}); }
// Kayıttaki tema (ör. yedekten dönünce) ekrandakinden farklıysa uygula.
function temaEsitle() {
  if (!D.hazir || !ayarlar().tema) return; const t = temaKayit(), s_ = Tema.secim(), oz = temalarim().find((x) => x.id === t.id);
  if (t.id !== s_.id || t.hareket !== s_.hareket || JSON.stringify(oz || null) !== JSON.stringify(s_.ozel || null)) Tema.uygula({...t, ozel: oz});
}
function ayarAc() {
  const a = ayarlar(), son = yedekL[0] ? yedekZ(yedekL[0].z) : 'Hiç alınmadı', acilis = {son: 'Son kullanılan', harcama: 'Harcama', birikim: 'Birikim'}[a.acilis || 'son'];
  pencere([h('h2', {}, 'Ayarlar')], [
    grup('Görünüm', satirA('tema', 'Tema', temaBul(temaKayit().id).ad, temaAc), anahtarA('gozk', 'Tutarları gizle', 'Ekrandaki tutarlar nokta olarak gösterilir', gizli, gizle), satirA('ozet', 'Harcama görünümleri', GR.TUR[gorSec()][0], gorunumAc), anahtarA('efekt', 'Hareketli efektler', 'Özel temaların animasyonları', temaKayit().hareket, (x) => temaKoy({hareket: x})), satirA('ev', 'Açılış bölümü', acilis, acilisAc)),
    grup('Bildirimler', satirA('zil', 'Bildirim ayarları', '', () => BL.ayarlari(ayarAc)), satirA('gun', 'Takvim hatırlatıcısı', '', () => BL.takvimAc(ayarAc))),
    grup('Harcama', satirA('gelir', 'Aylık gelir', a.maas ? tl(a.maas) + ' TL' : 'Girilmedi', gelirAc), satirA('yenile', 'Sabit ödemeler', YK.acikS().length ? String(YK.acikS().length) : 'Yok', () => YK.sabitAc()), satirA('yildiz', 'Favori kategoriler', String(favKat().length), favAc), satirA('limit', 'Kategori limitleri', (a.limitler || []).length ? String(a.limitler.length) : 'Yok', limitAc), satirA('kural', 'Kategori kuralları', (a.kurallar || []).length ? String(a.kurallar.length) : 'Yok', kuralAc)),
    grup('Birikim', satirA('yildiz', 'Favori fiyatlar', String(B.favF().length), () => B.favFiyatAc(ayarAc)), satirA('hedef', 'Birikim hedefi', a.hedef ? tl(a.hedef.tutar) + ' TL' : 'Belirlenmedi', () => B.hedefAc(ayarAc)), B.yoksay().length > 0 && satirA('kuyumA', 'Yok sayılan kart alımları', String(B.yoksay().length), B.yoksayAc)),
    grup('Yardım', satirA('ogren', 'Öğreticiyi göster', '', () => { kapat(); setTimeout(ogretici, 240); }), !BL.evde() && satirA('ev', 'Telefonunuza ekleyin', '', () => evAc())),
    grup('Veri ve yedekleme', satirA('indir', 'Yedek al', son, yedekAl), satirA('kule', 'Yedekler', yedekL.length ? 'Haftalık' : '', yedekler), donemler().length > 0 && satirA('belge', 'Excel tablosu', '', () => excelAc()), h('label', {class: 'ayr'}, h('i', {class: 'ai'}, ik(IK.yukle)), h('span', {}, 'Yedekten geri yükle'), h('span', {class: 'dgr'}), ik(IK.sag), h('input', {type: 'file', id: 'geriYukle', accept: '.json,application/json', onchange: yedekVer})), satirA('cop', 'Tüm verileri sil', '', hepsiniSil, 'teh')),
    h('p', {class: 'mut kk alt_'}, 'Kayıtlarınız yalnızca bu telefonda durur. Haftada bir kendiliğinden yedeklenir. Uygulamayı silerseniz yedekler de silinir, ara sıra Dosyalar’a bir kopya kaydedin.', h('br'), h('br'), `Cüzdan, sürüm ${SURUM}`),
  ]);
}
// Seçilen görünüm hemen uygulanır ve pencere kapanır; göz simgesi görünümü geçiş çubuğundan çıkarır.
function gorunumAc() {
  const eski = dlg.querySelector('.gkg') ? dlg.querySelector('.dg').scrollTop : 0, {acik, bilgi} = gorAyar(), sec = gorSec(), yaz = (o) => ayarYaz({orta: {...(ayarlar().orta || {}), ...o}});
  pencere([Bilgi(h('h2', {}, 'Harcama görünümleri'), 'Harcama ekranının ortasında görmek istediğinize dokunun. Göz simgesi, görünümü ekrandaki geçiş çubuğunda gösterir ya da gizler.')], h('div', {class: 'gkw'},
    h('section', {class: 'bol'}, h('div', {class: 'gkg'}, GR.SIRA.map((g) => { const [a, , m] = GR.TUR[g], ac = acik.includes(g); return h('div', {class: 'gk' + (ac ? '' : ' kpl')},
      h('button', {type: 'button', class: 'gkb', 'aria-pressed': String(g === sec), onclick: () => { if (!ac) yaz({kapali: GR.SIRA.filter((x) => !acik.includes(x) && x !== g)}); kapat(); if (G.mod !== 'harcama') modSec('harcama'); G.sekme = 'ozet'; gorKoy(g); scrollTo(0, 0); tost(`${a} görünümü seçildi.`); }}, h('span', {class: 'gko'}, GR.onizle(g)), h('b', {}, a, g === sec && ik(IK.tamam)), h('small', {}, m)),
      h('button', {type: 'button', class: 'yu', 'aria-pressed': String(ac), 'aria-label': `${a} görünümünü geçiş çubuğunda göster`, onclick: () => { if (ac && acik.length === 1) { tost('En az bir görünüm açık kalmalıdır.'); return; } yaz({kapali: GR.SIRA.filter((x) => x === g ? ac : !acik.includes(x))}); gorunumAc(); }}, ik(ac ? IK.goz : IK.gozk))); }))),
    h('section', {class: 'grp'}, h('h3', {}, `Kısa bilgiler, ${bilgi.length}/3 seçili`), h('div', {}, Object.entries(BILGI).map(([k, [a, m]]) => { const ac = bilgi.includes(k); return h('button', {class: 'ayr blr', type: 'button', role: 'switch', 'aria-checked': String(ac), onclick: () => { if (!ac && bilgi.length >= 3) { tost('En fazla 3 bilgi seçilebilir. Önce birini kapatın.'); return; } yaz({bilgi: ac ? bilgi.filter((x) => x !== k) : [...bilgi, k]}); gorunumAc(); }}, h('span', {}, a, h('small', {}, m)), h('span', {class: 'swt'}, h('i'))); })))), null, ayarAc);
  dlg.querySelector('.dg').scrollTop = eski;
}
function gizle(x) { gizli = typeof x === 'boolean' ? x : !gizli; yerel.yaz('gizli', gizli ? '1' : '0'); $('#goz').replaceChildren(ik(gizli ? IK.gozk : IK.goz)); $('#goz').setAttribute('aria-pressed', String(gizli)); sahneAnahtar = ''; B.sifirla(); ciz(); }
const KAYIT = {paylas: 'Kaydedeceğiniz yeri açılan menüden seçtiniz.', sec: 'Dosya seçtiğiniz yere kaydedildi.', indir: 'Dosya tarayıcınızın İndirilenler klasörüne kaydedildi.'};
// Telefonun Dosyalar bölümüne kopya. iPhone yeri kendisi sorar; web uygulaması klasör seçemez.
async function yedekDisa() {
  const m = window.Depo.ver(), s = await window.Tablo.ver(new Blob([m], {type: 'application/json'}), `cuzdan-yedek-${bugun()}.json`); if (!s) { tost('Dosya kaydedilmedi.'); return; }
  const b = $('#dlg h2')?.textContent; ayarYaz({yedek: bugun()}); if (b === 'Ayarlar') ayarAc(); if (b === 'Yedekler') yedekler(); tost(s === 'paylas' ? 'Yedek dosyası hazır.' : KAYIT[s]);
}
// Uygulama içi yedek: "Yedek al" sorusuz kaydeder, haftada bir de kendiliğinden alınır.
let yedekL = [];
const HAFTA = 7 * 864e5, yedekOku = async () => { try { yedekL = await window.Yedek.liste(); } catch { yedekL = []; } return yedekL; }, yedekZ = (z) => { const t = new Date(z), g = new Date(z + 108e5).toISOString().slice(0, 10); return `${g === bugun() ? 'Bugün' : g === ekleGun(bugun(), -1) ? 'Dün' : gunAd(g)} ${t.toLocaleTimeString('tr-TR', {hour: '2-digit', minute: '2-digit'})}`; };
async function yedekAl() {
  if (!D.belgeler.size) { tost('Yedeklenecek kayıt yok.'); return; } const b = $('#dlg h2')?.textContent;
  try { await window.Yedek.al(false); } catch { tost('Yedek alınamadı. Telefonda yer kalmamış olabilir.'); return; }
  await yedekOku(); if ($('#dlg').open && $('#dlg h2')?.textContent === b) { if (b === 'Ayarlar') ayarAc(); if (b === 'Yedekler') yedekler(); } tost('Yedek alındı.', () => yedekDisa(), 'Dosyalar’a da kaydet');
}
let yedekBak = 0;
async function haftalikYedek() {
  if (!D.hazir || !D.belgeler.size || Date.now() - yedekBak < 6e4) return; yedekBak = Date.now(); await yedekOku();
  if (!yedekL[0] || Date.now() - yedekL[0].z >= HAFTA) { try { await window.Yedek.al(true); await yedekOku(); } catch { /* yer yoksa sonraki açılışta yeniden denenir */ } }
}
async function yedekler() {
  await yedekOku(); const a = ayarlar();
  pencere([Bilgi(h('h2', {}, 'Yedekler'), 'Son iki yedek saklanır, daha eskiler silinir. PDF’ler yedeğe girmez.')], [
    h('button', {type: 'button', class: 'dug', onclick: yedekAl}, ik(IK.indir), 'Şimdi yedek al'),
    yedekL.length ? h('div', {class: 'bol'}, yedekL.map((y, i) => h('section', {class: 'kutu ydk'}, h('div', {}, h('small', {class: 'mut'}, i ? 'Önceki yedek' : 'Son yedek'), h('b', {}, yedekZ(y.z)), h('span', {class: 'mut kk'}, `${y.n} kayıt, ${y.oto ? 'otomatik' : 'siz aldınız'}`)), h('button', {type: 'button', class: 'dug sa', onclick: () => yedekDon(y)}, 'Geri yükle')))) : h('p', {class: 'mut'}, 'Henüz yedek yok. İlk yedek birazdan kendiliğinden alınır.'),
    yedekL[0] && h('p', {class: 'mut kk'}, `Sıradaki otomatik yedek ${gunAd(new Date(Math.max(yedekL[0].z + HAFTA, Date.now()) + 108e5).toISOString().slice(0, 10))} ve sonrasındaki ilk açılışta alınır.`),
    h('section', {class: 'kutu'}, h('b', {}, 'Telefona da bir kopya kaydedin'), h('p', {class: 'mut kk'}, 'Bu yedekler uygulamanın içinde durur. Uygulama silinirse ya da telefon değişirse onlar da gider.'), h('p', {class: 'mut kk'}, a.yedek ? `Son kopya: ${gunAd(a.yedek)}` : 'Henüz kopya kaydetmediniz.'), h('button', {type: 'button', class: 'dug sa', onclick: () => yedekDisa()}, 'Dosyalar’a kaydet'))], null, ayarAc);
}
async function yedekDon(y) {
  if (!await sor('Bu yedeğe dönülsün mü?', `${yedekZ(y.z)} tarihli ${y.n} kayıt geri gelir. Şu anki kayıtlarınız da yedek olarak saklanır.`, 'Geri yükle')) return;
  try { const m = await window.Yedek.metin(y.z); await window.Yedek.al(false).catch(() => {}); window.Depo.al(m); G.ay = null; kapat(); tost('Yedek geri yüklendi.'); } catch { tost('Yedek okunamadı.'); }
}
// Excel tablosu: önce ekranda gösterilir, kaydedip kaydetmeyeceğine ve nereye kaydedeceğine kullanıcı karar verir.
let excD = null;
function excelAc(don) {
  const dl = [...donemler()].reverse(); if (don !== undefined) excD = don; if (excD && !dl.includes(excD)) excD = null; const sec = excD ? [excD] : [...dl].reverse(), KN = {iade: 'İade', eski: 'Taksit', ucret: 'Faiz ve ücret', kredi: 'Kredi', sabit: 'Sabit ödeme'};
  const sat = sec.flatMap((d) => { const v = ayVeri(d); return [...v.r].sort((a, b) => a.tarih < b.tarih ? -1 : 1).map((x) => ({d, x, k: [ayAd(d), x.tarih, x.firma, ad(x.kat), Math.round(x.tutar * 100) / 100, x.say ? `${x.no}/${x.say}` : x.kno ? `${x.kno}/${x.ksay}` : '', KN[x.tur] || 'Harcama', x.el ? 'Elle eklendi' : x.birikim ? 'Birikim' : x.bnk || (['kredi', 'sabit'].includes(x.tur) ? '' : v.es[0] ? bankaAd(v.es[0]) : ''), x.not || '']})); });
  const top = top_(sat.map((y) => y.x)), kt = grupla(sat.map((y) => y.x), (x) => x.kat).map((g) => [ad(g.ad), g.r.length, Math.round(g.t * 100) / 100]), dosyaAd = `Cüzdan harcamalar ${excD ? ayAd(excD) : bugun().split('-').reverse().join('.')}.xlsx`;
  const blob = () => window.Tablo.xlsx([{ad: 'İşlemler', basliklar: ['Dönem', 'Tarih', 'İşyeri', 'Kategori', 'Tutar (TL)', 'Taksit', 'Tür', 'Kaynak', 'Not'], tur: ['m', 't', 'm', 'm', 'p', 'm', 'm', 'm', 'm'], en: [15, 12, 30, 22, 14, 10, 15, 16, 24], satirlar: sat.map((y) => y.k)}, {ad: 'Kategoriler', basliklar: ['Kategori', 'İşlem', 'Toplam (TL)'], tur: ['m', 's', 'p'], en: [26, 10, 16], satirlar: kt.map((x) => x)}]);
  const yol = window.Tablo.yolu(blob(), dosyaAd), son = [...sat].reverse();
  pencere([h('h2', {}, 'Excel tablosu'), h('span', {}, `${sat.length} işlem, ${tl(top, 2)} TL`)], [
    h('div', {class: 'hap duz'}, [[null, 'Tüm dönemler'], ...dl.slice(0, 5).map((d) => [d, ayAd(d)])].map(([k, a]) => h('button', {type: 'button', 'aria-pressed': String(excD === k), onclick: () => excelAc(k)}, a))),
    h('section', {class: 'bol'}, Bilgi(h('h3', {}, 'Önizleme'), 'Excel, Numbers ve Google E-Tablolar ile açılır. ', sat.length > 8 && `Burada son 8 işlem görünür, dosyada ${sat.length} işlemin tümü vardır. `, 'Dosyada dönem, taksit, tür, kaynak, not ve kategori toplamları da bulunur.'), h('div', {class: 'exc'}, h('table', {}, h('thead', {}, h('tr', {}, ['Tarih', 'İşyeri', 'Kategori', 'Tutar'].map((x) => h('th', {scope: 'col'}, x)))), h('tbody', {}, son.slice(0, 8).map(({x}) => h('tr', {}, h('td', {}, `${+x.tarih.slice(8)} ${AYLAR[+x.tarih.slice(5, 7) - 1].slice(0, 3)}`), h('td', {}, x.firma), h('td', {}, ad(x.kat)), h('td', {}, tl(x.tutar, 2)))))))),
    h('button', {class: 'dug', type: 'button', onclick: async () => { const s = await window.Tablo.ver(blob(), dosyaAd); tost(s ? s === 'paylas' ? 'Tablo hazır.' : KAYIT[s] : 'Tablo kaydedilmedi.'); }}, ik(IK.indir), yol === 'paylas' ? 'Yer seçip kaydet ya da paylaş' : yol === 'sec' ? 'Yer seçip kaydet' : 'Dosyayı indir'),
    h('p', {class: 'mut kk'}, yol === 'paylas' ? BL.ios ? 'Klasör seçmek için açılan menüde “Dosyalar’a Kaydet”e dokunun.' : 'Açılan menüden kaydedeceğiniz uygulamayı seçin.' : yol === 'sec' ? 'Açılan pencerede klasörü ve dosya adını siz belirlersiniz.' : 'Tarayıcınız yer sormazsa dosya İndirilenler klasörüne kaydedilir.')], null, ayarAc);
}
// ---------- Telefona kurma ----------
let kurIstem = null; addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); kurIstem = e; if (D.hazir) ciz(); }); addEventListener('appinstalled', () => { kurIstem = null; tost('Cüzdan ana ekranınıza eklendi.'); });
const mobil = () => BL.ios || /Android/.test(navigator.userAgent);
function evAc(geri = ayarAc) {
  const ua = navigator.userAgent, gomulu = BL.ios && !/Safari\//.test(ua) || /Instagram|FBAN|FBAV|WhatsApp/.test(ua), P = {nokta: 'M5 12h.01M12 12h.01M19 12h.01', paylas: 'M12 15V3M8 7l4-4 4 4M6 11H5v10h14V11h-1', ekle: 'M4 4h16v16H4zM12 8v8M8 12h8', tik: 'M5 13l4 4L19 7'};
  const ad_ = (n, im, b, m) => h('li', {}, h('i', {class: 'kra', 'aria-hidden': 'true'}, im), h('div', {}, h('b', {}, `${n}. ${b}`), h('p', {class: 'mut kk'}, m))), anahtar = h('span', {class: 'krt'}), simge = h('img', {src: 'ikon-192.png', alt: '', width: 48, height: 48}), zil = [ik(IK.zil || P.tik)];
  const bild = (n) => ad_(n, zil, '“Bildirimleri aç”a dokunun', 'Bu düğme, uygulamayı simgesinden açtığınızda ana ekranda çıkar. Telefonunuz sorunca izin verin.');
  const l = BL.ios ? [ad_(1, [ik(P.nokta), ik(P.paylas)], 'Paylaş menüsünü açın', 'Safari’de adres çubuğunun yanındaki üç noktaya, ardından “Paylaş”a dokunun. Bazı iPhone’larda paylaş düğmesi doğrudan ekranın altında durur.'), ad_(2, ik(P.ekle), '“Ana Ekrana Ekle”yi seçin', 'Görünmüyorsa listeyi aşağı kaydırın.'), ad_(3, anahtar, '“Ekle”ye dokunun', '“Web Uygulaması Olarak Aç” seçeneği varsa açık kalsın. Bildirimler ancak böyle çalışır.'), ad_(4, simge, 'Cüzdan’ı bu simgeden açın', 'Artık tarayıcıya gerek yok, uygulama tam ekran açılır.'), bild(5)]
    : kurIstem ? [ad_(1, ik(P.ekle), 'Aşağıdaki düğmeye dokunun', 'Telefonunuz sorunca “Yükle”yi seçin.'), ad_(2, simge, 'Cüzdan’ı bu simgeden açın', 'Uygulama tam ekran açılır.'), bild(3)]
    : [ad_(1, ik(P.nokta), 'Tarayıcının menüsünü açın', 'Chrome’da sağ üstteki üç nokta.'), ad_(2, ik(P.ekle), '“Ana ekrana ekle”yi seçin', '“Uygulamayı yükle” olarak da görünebilir.'), ad_(3, simge, 'Cüzdan’ı bu simgeden açın', 'Uygulama tam ekran açılır.'), bild(4)];
  pencere([h('h2', {}, 'Telefonunuza ekleyin'), h('span', {}, 'Bir dakika sürer')], [
    gomulu && h('div', {class: 'kutu'}, h('b', {}, BL.ios ? 'Önce Safari’de açın' : 'Önce Chrome’da açın'), h('p', {class: 'mut kk'}, 'Şu an başka bir uygulamanın içindesiniz, buradan eklenemez.'), h('button', {type: 'button', class: 'dug sa', onclick: async () => { try { await navigator.clipboard.writeText(location.href.split(/[?#]/)[0]); tost('Bağlantı kopyalandı. Tarayıcınıza yapıştırın.'); } catch { tost('Bağlantı kopyalanamadı.'); } }}, 'Bağlantıyı kopyala')),
    h('ol', {class: 'krl'}, l), kurIstem && h('button', {type: 'button', class: 'dug', onclick: async () => { const i = kurIstem; kurIstem = null; i.prompt(); await i.userChoice.catch(() => {}); kapat(); }}, ik(P.ekle), 'Uygulamayı yükle'),
    BL.ios && D.belgeler.size > 0 && h('div', {class: 'kutu'}, h('b', {}, 'Kayıtlarınızı da taşıyın'), h('p', {class: 'mut kk'}, 'iPhone, ana ekrandaki uygulamanın kayıtlarını Safari’den ayrı tutar ve uygulama ilk açılışta boş görünebilir. Önce yedek dosyasını kaydedin, sonra yeni uygulamada “Yedekten geri yükle”ye dokunup bu dosyayı seçin.'), h('button', {type: 'button', class: 'dug sa', onclick: () => yedekDisa()}, ik(IK.indir), 'Yedek dosyası kaydet'))], null, geri);
}
// Ana ekranda tek satırlık öneri: önce telefona ekleme, eklendiyse bildirim izni. Kapatılınca yeniden çıkmaz.
function kurOneri() {
  const kap = (yerel.al('cuzdan-kur') || '').split(','), k = !BL.evde() ? mobil() ? 'ev' : null : 'Notification' in window && Notification.permission === 'default' ? 'zil' : null; if (!k || kap.includes(k)) return null;
  return h('div', {class: 'kro'}, h('button', {type: 'button', onclick: () => k === 'ev' ? evAc(null) : BL.cihazIzni(true, () => ciz())}, h('i', {'aria-hidden': 'true'}, ik(k === 'ev' ? 'M7 2h10v20H7zM12 8v6M9 11h6' : IK.zil)), h('span', {}, h('b', {}, k === 'ev' ? 'Telefonunuza ekleyin' : 'Bildirimleri aç'), h('span', {class: 'mut kk'}, k === 'ev' ? 'Simgesinden açılır, bildirim gönderebilir' : 'Ödeme günü ve önemli uyarılar telefonunuza düşer'))),
    h('button', {type: 'button', class: 'yu', 'aria-label': 'Öneriyi kapat', onclick: () => { yerel.yaz('cuzdan-kur', [...kap, k].filter(Boolean).join()); ciz(); }}, ik(IK.kapa)));
}
const yedekGir = () => h('label', {class: 'dug sa yks'}, ik(IK.yukle), 'Yedekten geri yükle', h('input', {type: 'file', accept: '.json,application/json', onchange: yedekVer}));
async function yedekVer(ev) {
  const f = ev.target.files[0]; if (!f) return; if (!await sor('Yedek geri yüklensin mi?', 'Mevcut kayıtların ve ayarların tümü yedektekilerle değiştirilir.', 'Geri yükle')) { ev.target.value = ''; return; }
  try { window.Depo.al(await f.text()); G.ay = null; kapat(); tost('Yedek geri yüklendi.'); } catch { tost('Geçersiz yedek dosyası.'); }
}
async function hepsiniSil() {
  if (!await sor('Tüm veriler silinsin mi?', 'Harcamalar, krediler, birikimler, PDF dosyaları, yedekler ve ayarlar kalıcı olarak silinir. Bu işlem geri alınamaz.', 'Devam et')) return;
  if (!await sor('Son onay', `${D.belgeler.size} kayıt silinecek. Uygulama içindeki yedekler de silinir. Saklamak istiyorsanız vazgeçip önce Dosyalar’a bir kopya kaydedin.`, 'Hepsini sil')) return;
  for (const d of [...PDFLER]) await Pdf.sil(d).catch(() => {}); PDFLER.clear(); await window.Yedek.temizle().catch(() => {}); yedekL = []; window.Depo.al('[]'); Tema.uygula({id: 'oto', hareket: true}); BL.sifirla(); G.ay = null; G.kat = null; kapat(); ciz(true); tost('Tüm veriler silindi.');
}
function acilisAc() {
  const s0 = ayarlar().acilis || 'son';
  pencere([h('h2', {}, 'Açılış bölümü')], grup('Uygulama açıldığında', ...[['son', 'Son kullanılan bölüm'], ['harcama', 'Harcama'], ['birikim', 'Birikim']].map(([k, a]) => h('button', {class: 'ayr', type: 'button', role: 'radio', 'aria-checked': String(s0 === k), onclick: () => { ayarYaz({acilis: k}); yerel.yaz('acilis', k); acilisAc(); }}, h('span', {}, a), s0 === k && ik(IK.tamam)))), null, ayarAc);
}
function gelirAc() {
  const e = G.ay ? [...donemEkstre(G.ay), ...hesaplar().filter((x) => x.donem === G.ay)] : [], v = G.ay ? ayVeri(G.ay) : null, n0 = v ? v.maas : ayarlar().maas, m = h('input', {class: 'byk', inputmode: 'numeric', id: 'aMaas', value: n0 ? ham(n0) : '', placeholder: 'Örn. 50.000'});
  pencere([h('h2', {}, 'Aylık gelir')], h('form', {class: 'bol', st: {gap: '16px'}, onsubmit: async (ev) => { ev.preventDefault(); const n = para(m.value) || 0; await ayarYaz({maas: n}); for (const [i, x] of e.entries()) await kaydet(x.belge, {...D.belgeler.get(x.belge), maas: x.tip === 'hesap' && i ? 0 : n}); ayarAc(); tost('Gelir kaydedildi.'); }}, h('label', {class: 'al'}, 'Aylık gelir (TL)', m), e.length > 0 && h('p', {class: 'mut kk'}, `${ayAd(G.ay)} dönemine ve bundan sonra yüklenecek ekstrelere uygulanır.`), h('button', {class: 'dug'}, 'Kaydet')), null, ayarAc);
}
function favAc() {
  let l = [...favKat()]; const kap = h('div', {class: 'hepsi'}), yz = h('p', {class: 'mut kk', role: 'status'});
  const yaz = () => { yz.textContent = `${l.length}/6 seçildi. Kategori seçiminde büyük kutularla en üstte gösterilir.`; kap.replaceChildren(...KSIRA.filter((k) => !['kredi', 'belirsiz'].includes(k)).map((k) => h('button', {type: 'button', class: 'kr', st: {'--k': renk(k)}, 'aria-pressed': String(l.includes(k)), onclick: () => { if (l.includes(k)) { if (l.length === 1) { tost('En az bir favori kalmalıdır.'); return; } l = l.filter((x) => x !== k); } else if (l.length < 6) l.push(k); else { tost('En fazla 6 favori seçilebilir.'); return; } ayarYaz({favori: l}); yaz(); }}, h('i', {}, sim(k)), h('span', {}, ad(k)), l.includes(k) && h('em', {'aria-hidden': 'true'}, '★')))); };
  yaz(); pencere([h('h2', {}, 'Favori kategoriler')], [yz, kap], null, ayarAc);
}
function limitAc() {
  const son_ = donemler().slice(-1)[0], ky = son_ && AN.kiyas(son_ + '|kat'), ortK = (k) => { const x = ky && ky.n && ky.l.find((y) => y.kat === k); return x && x.o >= 50 ? `ort. ${kisa(x.o)}` : ''; };
  const m = new Map((ayarlar().limitler || []).map((l) => [l.kat, l.tutar])), g = KSIRA.filter((k) => !['kredi', 'belirsiz'].includes(k)).map((k) => [k, h('input', {inputmode: 'numeric', 'aria-label': `${ad(k)} aylık limiti, TL`, placeholder: ortK(k) || 'Limit yok', value: m.has(k) ? ham(m.get(k)) : ''})]);
  pencere([Bilgi(h('h2', {}, 'Kategori limitleri'), 'Aylık üst sınırı TL olarak yazın. Boş bıraktığınız kategoride limit olmaz; silik yazan sayı son aylardaki ortalamanızdır.')], h('form', {class: 'bol', onsubmit: async (e) => { e.preventDefault(); const l = g.map(([k, i]) => ({kat: k, tutar: para(i.value) || 0})).filter((x) => x.tutar); await ayarYaz({limitler: l}); ayarAc(); tost('Limitler kaydedildi.'); }}, g.map(([k, i]) => h('label', {class: 'lims'}, fis(k), h('span', {}, ad(k)), i)), h('button', {class: 'dug yap'}, 'Kaydet')), null, ayarAc);
}
function kuralAc() {
  const kr = ayarlar().kurallar || [];
  pencere([Bilgi(h('h2', {}, 'Kategori kuralları'), 'Kategorisini sizin seçtiğiniz işyerleri. Sildiğinizde otomatik kategori geri gelir.')], kr.length ? [h('div', {}, kr.map((k) => h('div', {class: 'lims'}, fis(k.kat), h('span', {}, h('b', {}, k.firma), h('span', {class: 'mut kk', st: {display: 'block'}}, ad(k.kat))), h('button', {class: 'yu', type: 'button', 'aria-label': `${k.firma} kuralını sil`, onclick: async () => { await ayarYaz({kurallar: kr.filter((x) => x.firma !== k.firma)}); kuralAc(); tost('Kural silindi.', () => { ayarYaz({kurallar: kr}); }); }}, ik(IK.cop)))))] : h('p', {class: 'mut'}, 'Henüz kural yok. Bir işyerinin kategorisini değiştirdiğinizde burada listelenir.'), null, ayarAc);
}

// ---------- Temalar ----------
const onizleme = (t) => { const c = Tema.coz(t), c2 = Tema.coz(Tema.birikimi(t)), k = (i, o) => c.kat(i, KAT[KSIRA[i]][1]); return h('span', {class: 'onz', st: {background: `linear-gradient(118deg, ${c.v['--hero']} 62%, ${c2.v['--hero']} 62.5%)`}}, t.efekt === 'kar' && h('span', {class: 'onk'}, '❄ ❅ ❆'), t.efekt === 'yagmur' && h('span', {class: 'onr'}), t.efekt === 'turk' && h('span', {class: 'ontr'}), t.efekt === 'tugla' && h('span', {class: 'ontg'}), t.efekt === 'muhur' && h('span', {class: 'onmh'}, Efekt.desen(['#17616f', '#3d7c88', '#17616f', '#4c6f86'], 0.6)), (t.grup === 'Marka' ? [[0, 17, 6, 8], [2, 13, 25, 6], [3, 10, 40, 14]] : [[0, 32, 8, 10], [2, 23, 42, 8], [3, 19, 22, 42]]).map(([i, b, x, y]) => h('i', {st: {background: k(i), width: b + '%', left: x + '%', top: y + '%'}})), h('u', {st: {background: c.karan ? c.v['--bg'] || '#0c1130' : '#fff'}}, h('i', {st: {background: c.v['--act']}}), h('i', {st: {background: c2.v['--act']}}))); };
// Tema seçilince pencere kapanır, sayfa yeni görünümüyle açılır.
function temaSecildi(t) { kapat(); temaKoy({id: t.id}); scrollTo(0, 0); sahneAnahtar = ''; B.sifirla(); ciz(true); tost(`${t.ad} teması uygulandı.`); }
function temaAc() {
  const sec = temaKayit().id, kart = (t, oz) => h('div', {class: 'tk'}, h('button', {type: 'button', class: 'tkb', 'aria-pressed': String(t.id === sec), onclick: () => temaSecildi(t)}, onizleme(t), h('span', {}, t.kisaAd || t.ad, t.id === sec && ik(IK.tamam))), oz && h('button', {type: 'button', class: 'yu', 'aria-label': `${t.ad} temasını düzenle`, onclick: () => temaKur(t)}, ik(IK.kalem)));
  const eski = dlg.querySelector('.temalar') ? dlg.querySelector('.dg').scrollTop : 0;
  pencere([h('h2', {}, 'Tema')], h('div', {class: 'temalar'}, [['Marka', 'Cüzdan teması'], ['Temel', 'Temel'], ['Renkler', 'Renkler'], ['Özel', 'Özel temalar']].map(([g, a]) => h('section', {class: 'bol'}, h('h3', {}, a), h('div', {class: 'tkg' + (g === 'Temel' ? ' iki_' : g === 'Marka' ? ' tek_' : '')}, [...(g === 'Temel' ? [{...Tema.HAZIR.find((t) => t.id === Tema.mevsim()), id: 'oto', ad: 'Otomatik', kisaAd: 'Otomatik, tarihe göre'}] : []), ...Tema.HAZIR.filter((t) => t.grup === g)].map((t) => kart(t))))),
    h('section', {class: 'bol'}, h('h3', {}, 'Temalarım'), temalarim().length > 0 && h('div', {class: 'tkg'}, temalarim().map((t) => kart(t, true))), h('button', {class: 'dug sa', type: 'button', onclick: () => temaKur()}, ik(IK.arti), 'Kendi temanızı oluşturun'))), null, ayarAc);
  dlg.querySelector('.dg').scrollTop = eski;
}
const ANA2 = ['#0f3f3b', '#07524f', '#10412f', '#474a14', '#612359', '#571b4a', '#7a3324', '#3b3868', '#2c4130', '#46464d', '#b6b6bf'], ANA = ['#141b45', '#0b3760', '#1d4448', '#17422d', '#38265f', '#611d3d', '#7a1322', '#642612', '#3f2c22', '#1d1d20', '#e7e7ea', '#f6dfe4'], VUR = ['#ff8552', '#ffd15e', '#a2d86b', '#58c4ff', '#86d3f2', '#c8a8ff', '#ffa3c0', '#ff6b6b', '#3ccab8', '#e8e8ec', '#1b1b1e'];
function temaKur(t) {
  if (!t && temalarim().length >= 8) { tost('En fazla 8 tema kaydedilebilir.'); return; }
  const y = {id: 'oz-' + Date.now().toString(36), ad: '', mod: 'oto', hero: '#38265f', act: '#ffd15e', duzen: 'cok', efekt: 'yok', ...t}, on = h('div', {class: 'onb'}), uy = hataP();
  const adi = h('input', {id: 'tAd', autocomplete: 'off', maxlength: 24, placeholder: 'Örn. Gece moru', value: y.ad});
  const goz = () => { const c = Tema.coz(y), b2 = Tema.coz(Tema.birikimi(y)), v = c.v, z = v['--bg'], u = [['yeme', '4.820', 62], ['alisveris', '3.150', 50], ['market', '2.040', 42], ['yakit', '980', 30]]; on.replaceChildren(h('div', {st: {...v, background: v['--hero'], color: v['--on']}, class: 'onh'}, h('b', {}, '12.480 TL'), h('span', {st: {color: v['--onmut']}}, 'Örnek görünüm'), h('div', {}, u.map(([k, , b]) => h('i', {st: {background: c.kat(KSIRA.indexOf(k), KAT[k][1]), color: Tema.oku(c.kat(KSIRA.indexOf(k), KAT[k][1]), c.koyu), width: b + 'px', height: b + 'px'}}, sim(k))))), h('div', {st: {background: z, color: v['--ink']}, class: 'onp'}, u.slice(0, 2).map(([k, m]) => h('span', {}, h('i', {st: {background: c.kat(KSIRA.indexOf(k), KAT[k][1]), color: Tema.oku(c.kat(KSIRA.indexOf(k), KAT[k][1]), c.koyu)}}, sim(k)), ad(k), h('b', {}, m))), h('em', {st: {background: v['--act'], color: v['--actk']}}, 'Kaydet')), h('div', {class: 'on2', st: {background: b2.v['--hero'], color: b2.v['--on']}}, h('span', {}, 'Birikim bölümü'), h('b', {}, '59.170 TL'), h('em', {st: {background: b2.v['--act'], color: b2.v['--actk']}}, '+'))); };
  const renkS = (b, alan, l) => { const g = h('input', {type: 'color', value: y[alan] || '#0f3f3b', 'aria-label': b + ', özel renk', oninput: () => { y[alan] = g.value; isle(); }}), kutular = l.map((r) => h('button', {type: 'button', class: 'rk', st: {background: r}, 'aria-label': r, onclick: () => { y[alan] = r; g.value = r; isle(); }})), isle = () => { kutular.forEach((k, i) => k.setAttribute('aria-pressed', String(l[i] === y[alan]))); goz(); }; kutular.forEach((k, i) => k.setAttribute('aria-pressed', String(l[i] === y[alan]))); return h('div', {class: 'al'}, b, h('div', {class: 'rks'}, kutular, h('label', {class: 'rk oz'}, '+', g))); };
  const secS = (b, alan, l) => { const k = h('div', {class: 'hap duz'}, l.map(([d, a]) => h('button', {type: 'button', 'aria-pressed': String(y[alan] === d), onclick: (e) => { y[alan] = d; k.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === e.currentTarget))); goz(); }}, a))); return h('div', {class: 'al'}, b, k); };
  goz();
  pencere([h('h2', {}, t ? 'Temayı düzenle' : 'Kendi temanızı oluşturun')], h('form', {class: 'bol', st: {gap: '18px'}, novalidate: true, onsubmit: async (e) => {
    e.preventDefault(); y.ad = adi.value.trim(); if (goster(uy, y.ad ? '' : 'Temaya bir ad verin.')) { adi.focus(); return; }
    await ayarYaz({temalar: [...temalarim().filter((x) => x.id !== y.id), {id: y.id, ad: y.ad, mod: y.mod, hero: y.hero, ...(y.hero2 ? {hero2: y.hero2} : {}), act: y.act, duzen: y.duzen, efekt: y.efekt}]}); temaSecildi(y);
  }}, on, h('label', {class: 'al'}, 'Tema adı', adi), renkS('Harcama bölümünün rengi', 'hero', ANA), renkS('Birikim bölümünün rengi', 'hero2', ANA2), renkS('Düğme rengi', 'act', VUR), secS('Zemin', 'mod', [['oto', 'Telefona göre'], ['acik', 'Açık'], ['koyu', 'Koyu']]), secS('Kategori renkleri', 'duzen', [['cok', 'Çok renkli'], ['uyum', 'Ana rengin tonları'], ['gri', 'Gri tonlar']]), secS('Efekt', 'efekt', [['yok', 'Yok'], ['kar', 'Kar'], ['yagmur', 'Yağmur']]), uy, h('button', {class: 'dug'}, 'Kaydet ve uygula'),
    t && h('button', {class: 'dug teh', type: 'button', onclick: async () => { if (!await sor(`${t.ad} silinsin mi?`, 'Tema listenizden kaldırılır.', 'Temayı sil')) return; const l = temalarim(); if (temaKayit().id === t.id) temaKoy({id: 'oto'}); await ayarYaz({temalar: l.filter((x) => x.id !== t.id)}); temaAc(); tost('Tema silindi.'); }}, 'Temayı sil')), null, temaAc);
}
addEventListener('tema', () => { sahneAnahtar = ''; B.sifirla(); if (D.hazir) ciz(); });

// ---------- Birikim ----------
const GR = window.Gorunum({h, s, ik, AZ, tl, kisa, yuz, gunAd, gunK, ayAd, ekleGun, bugun, boy, top_, grupla, sim, renk});
let AN = null, BL = null, RS = null, YK = null, GN = null, DN = null, HK = null; // çözümleme ve bildirim modülleri, aşağıda kurulur
const B = window.Birikim({yerel, h, s, ik, IK, $, D, G, AZ, tl, yuz, gunAd, ayAd, AYLAR, bugun, ekleAy, ayarlar, kaydet, pencere, kapat, tost, sor, para, hataP, goster, tarihK, secici, sayac, bellekli, boy, sakin, ham, satirA, ayarAc: () => ayarAc(), kisa, ongoru: () => GN ? GN.sekme() : [], degisim: (p) => GN && GN.degisim(p), gelisim: (p, a) => GN && GN.gelisim(p, a), yokken: (p) => GN && GN.yokken(p), kartSatirlari, kartDonem,
  ciz: (x) => ciz(x), sekme: (x) => sekme(x)});
AN = window.Analiz({h, ik, IK, $, G, AZ, tl, kisa, yuz, ad, renk, sim, fis, gunAd, gunK, ayAd, AYLAR, GUNLER, ekleGun, ekleAy, bugun, top_, grupla, kez, donemler, ayVeri, bellekli, satir, pencere, kapat, firmaAc, katAc, ekleAc, kilit, B, Tema});
DN = window.Denetim({tl, yuz, ad, gunAd, AYLAR, ekleGun, ekleAy, bugun, top_, grupla, kez, ayVeri, donemler, bellekli, ayarlar, krediler, plan, sabitler, borcListe: (d) => borcListe(d), borcu, bankaAd, kalanGun, AN, RS: {acik: (d) => RS.acik(d), faturaOzet: (d) => RS.faturaOzet(d)}, B});
HK = window.Hikaye({h, ik, IK, $, AZ, tl, yuz, ad, renk, sim, gunAd, ayAd, AYLAR, GUNLER, bugun, grupla, kez, kilit, yerel, ciz: () => ciz(), AN, DN, Tema, sutunlar: AN.sutunlar, piyasa: (a, b) => GN.donem(a, b, B.portfoy())}); AN.hikaye = HK.ac;
GN = window.Gundem({h, s, ik, IK, D, tl, yuz, gunAd, bugun, yerel, pencere, B, Fiyat, ciz: () => { if (G.mod === 'birikim') sakin(() => ciz()); }, git: () => { if (G.mod !== 'birikim') modSec('birikim'); sekme('aylar'); }, Tema});
RS = window.Risk({h, ik, IK, G, D, tl, yuz, ham, ad, fis, renk, gunAd, ayAd, top_, grupla, bugun, donemler, ayVeri, bellekli, ayarlar, ayarYaz: (o) => ayarYaz(o), pencere, kapat, tost, firmaAc, listeAc, Sinif, Goruntu});
YK = window.Yukle({h, ik, IK, $, D, G, KAT, ad, sim, renk, fis, tl, ham, gunAd, ayAd, ekleAy, bugun, yerel, bankaSimge, Ekstre, BKOD, ayarlar, kaydet, kategoriYaz, pencere, kapat, ciz: (x) => ciz(x), tost, sor, para, hataP, goster, ayarAc: () => ayarAc(), ekleAc, yukleForm, kartDonem, kural, tahmin, kartSatirlari, hamEl, sabitler, topluSil,
  sonDonem: (id) => eller().filter((x) => id.includes(x.belge)).map((x) => x.donem).sort().pop()});
BL = window.Bildirim({GN, RS, h, ik, IK, $, D, G, AZ, tl, yuz, ham, ad, renk, gunAd, ayAd, AYLAR, ekleGun, ekleAy, bugun, top_, grupla, donemler, ayVeri, ekstreler, krediler, plan, borcu, bankaAd, kalanGun, ayarlar, ayarYaz, yerel, pencere, kapat, tost, sor, para, hataP, goster, anahtarA, satirA, grup, ayarAc, bankaAc, krediAc, firmaAc, katAc, listeAc, tanit, ekleAc, modSec, sekme, yedekAl: () => yedekDisa(), limitAc, gelirAc, ciz, AN, B, Fiyat, onceki});
// Her sekmenin kaldığı yer saklanır. kal: kullanıcı geri döndü, kaldığı yerden sürsün; değilse sayfa baştan açılır.
let KNM = {}, YER = {};
// Açılan sekmenin içeriği ekranın başında durur. Saklanan konum daha yukarıdaysa (üst alan açıkta kaldıysa) içeriğin başı esas alınır; ilk sekmede üst alan içeriğin parçasıdır.
// Ekranın üstündeki saat ve çentik payı; başlık bu alanın altında kalsın.
const centik = () => { const e = $('#cek'); return e ? parseFloat(getComputedStyle(e).top) || 0 : 0; };
const sekmeBas = () => G.sekme === 'ozet' || eW >= 900 ? 0 : Math.max(0, $('#panel').offsetTop - Math.max(20, centik() - 8)), konumAl = (y) => Math.max(y || 0, sekmeBas());
const konumYaz = () => { const y = Math.max(0, Math.round(kilitY ?? scrollY)); if (!G.kat) KNM[G.mod + G.sekme] = y; YER[G.mod] = {sekme: G.sekme, kat: G.kat, y}; };
function modSec(m, kal) {
  if (G.mod === m) return; konumYaz(); const e = kal && YER[m]; G.mod = m; yerel.yaz('mod', m); G.sekme = e ? e.sekme : 'ozet'; G.kat = e && KAT[e.kat] ? e.kat : null; sahneAnahtar = ''; B.sifirla(); $('#sahne').replaceChildren();
  const sel = $('#sel'); sel.style.transition = 'none'; requestAnimationFrame(() => requestAnimationFrame(() => { sel.style.transition = ''; })); // kategori dairesi öteki bölümün üstünde büyüyüp küçülmesin
  if (!e && scrollY > 0) scrollTo(0, 0); ciz(true); if (e) scrollTo({top: G.kat ? e.y : konumAl(e.y), behavior: 'instant'}); if (m === 'birikim') setTimeout(() => B.gerek(), 60);
}
// Kısa süre sonra yeniden açılan uygulama da aynı yerden sürer (iPhone arka plandaki uygulamayı kapatabilir).
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
const yerSakla = () => { if (!D.hazir || !window.cuzdanAcik) return; konumYaz(); yerel.yaz('cuzdan-yer', JSON.stringify({z: Date.now(), ay: G.ay, gun: G.gun, mod: G.mod, KNM, YER})); };
document.addEventListener('visibilitychange', () => { if (!arkada()) setTimeout(haftalikYedek, 2500); }); setInterval(() => { if (!arkada()) haftalikYedek(); }, 36e5);
addEventListener('pagehide', yerSakla); document.addEventListener('visibilitychange', () => { if (document.hidden) yerSakla(); });
function yerAl() {
  let k = null; try { k = JSON.parse(yerel.al('cuzdan-yer')); } catch { /* kayıt bozuk */ } if (!k || !(Date.now() - k.z < 30 * 60000) || k.mod !== G.mod || !k.YER || !k.KNM || !D.belgeler.size) return null;
  const y = k.YER[G.mod]; if (!y || !['ozet', 'gun', 'firma', 'aylar'].includes(y.sekme)) return null; KNM = k.KNM; YER = k.YER; if (donemler().includes(k.ay)) { G.ay = k.ay; G.gun = k.gun; } G.sekme = y.sekme; G.kat = KAT[y.kat] ? y.kat : null; return +y.y || 0;
}

// Yatay kaydırma, hangi sekmede olunursa olsun ve iki yöne de Harcama ile Birikim arasında geçirir.
// Yalnız parmağın kendi işi olan yerlerde çalışmaz: sürüklenen baloncuk, grafik üzerinde gezme, giriş alanı ve sonuna gelmemiş yatay liste.
{
  const KAPALI = '.b,#ayl,#cizgi,.gez_,.ggr,.gxh_,#duy,#tost,input,select,textarea,dialog'; let b = null;
  const kayar = (e) => { const l = []; for (let x = e; x && x !== document.body; x = x.parentElement) if (x.scrollWidth > x.clientWidth + 6 && /auto|scroll/.test(getComputedStyle(x).overflowX)) l.push(x); return l; };
  const sonda = (l, dx) => l.every((x) => dx < 0 ? x.scrollLeft >= x.scrollWidth - x.clientWidth - 2 : x.scrollLeft <= 2);
  const bitir = () => { b = null; const p = $('#ic'); if (p.style.transform) { p.style.transition = 'transform .18s'; p.style.transform = ''; setTimeout(() => { p.style.transition = ''; }, 200); } };
  const bas = (e) => { const t = e.touches[0], k = matchMedia('(display-mode: standalone)').matches || navigator.standalone ? 0 : 20; b = e.touches.length === 1 && kilitY == null && !$('#acilis') && t.clientX >= k && t.clientX <= eW - k && !e.target.closest(KAPALI) ? {x: t.clientX, y: t.clientY, z: performance.now(), yon: null, dx: 0, kay: kayar(e.target)} : null; };
  const git_ = (e) => {
    if (!b) return; if (e.touches.length > 1) { bitir(); return; } const t = e.touches[0], dx = t.clientX - b.x, dy = t.clientY - b.y;
    if (!b.yon && Math.hypot(dx, dy) > 9) { if (Math.abs(dx) > Math.abs(dy) * 1.15 && sonda(b.kay, dx)) b.yon = 'yatay'; else { b = null; return; } }
    if (b.yon) { b.dx = dx; if (!AZ) $('#ic').style.transform = `translateX(${dx * 0.4}px)`; }
  };
  const birak = () => {
    if (!b) return; const {dx, yon, z} = b, hiz = Math.abs(dx) / Math.max(1, performance.now() - z); bitir(); if (!yon || !(Math.abs(dx) > 56 || Math.abs(dx) > 28 && hiz > 0.35)) return;
    const p = $('#ic'); p.style.transition = p.style.transform = ''; modSec(G.mod === 'harcama' ? 'birikim' : 'harcama', true); p.classList.remove('gir', 'ksol', 'ksag'); void p.offsetWidth; p.classList.add(dx < 0 ? 'ksol' : 'ksag'); setTimeout(() => p.classList.remove('ksol', 'ksag'), 320);
  };
  document.addEventListener('touchstart', bas, {passive: true}); document.addEventListener('touchmove', git_, {passive: true}); document.addEventListener('touchend', birak, {passive: true}); document.addEventListener('touchcancel', () => { if (b) bitir(); }, {passive: true});
}
// Sayfanın en üstünde aşağı çekince yenileme: fiyatlar, öngörüler, haberler ve uygulama sürümü yeniden denetlenir.
{
  const el = h('div', {id: 'cek', 'aria-hidden': 'true'}, ik(IK.yenile), ik(IK.tamam)), ESIK = 64, ok = el.firstChild; document.body.append(el); let c = null, surer = false;
  const koy = (p) => { el.style.transform = `translate(-50%,${p - 56}px)`; ok.style.transform = `rotate(${p * 3.2}deg)`; el.style.opacity = Math.min(1, p / 34); };
  const gizle = () => { el.className = 'birak'; koy(0); };
  async function yenile() {
    surer = true; el.className = 'birak donuyor'; koy(ESIK); ok.style.transform = ''; const t0 = Date.now(), [ol] = await Promise.all([Fiyat.yenile(), GN.tazele(), YAYIN ? surumBak() : null]).catch(() => [false]);
    BL.tazele(); await new Promise((o) => setTimeout(o, Math.max(0, 700 - Date.now() + t0)));
    if (ol) { el.className = 'birak bitti'; await new Promise((o) => setTimeout(o, 550)); } else tost('Yenilenemedi. İnternet bağlantınızı kontrol edin.'); gizle(); surer = false;
  }
  document.addEventListener('touchstart', (e) => { const t = e.touches[0]; c = !surer && e.touches.length === 1 && scrollY <= 0 && kilitY == null && !$('#acilis') && !e.target.closest('.b,dialog,input,select,textarea,#duy,#tost,#nav,#ayl') ? {x: t.clientX, y: t.clientY, ac: false, p: 0} : null; }, {passive: true});
  document.addEventListener('touchmove', (e) => {
    if (!c) return; const t = e.touches[0], dx = t.clientX - c.x, dy = t.clientY - c.y; if (e.touches.length > 1 || kilitY != null) { if (c.ac) gizle(); c = null; return; }
    if (!c.ac) { if (scrollY > 0 || dy < 0 || Math.abs(dx) > Math.max(8, dy)) { c = null; return; } if (dy > Math.abs(dx) && e.cancelable) e.preventDefault(); if (dy < 12) return; c.ac = true; c.y += 12; el.className = ''; }
    if (e.cancelable) e.preventDefault(); const u = Math.max(0, t.clientY - c.y); c.p = 104 * (1 - Math.exp(-u / 120)); koy(c.p); el.classList.toggle('hazir', c.p >= ESIK);
  }, {passive: false});
  const birak = (e) => { if (!c) return; const y = c; c = null; if (!y.ac) return; if (e.type === 'touchend' && y.p >= ESIK) yenile(); else gizle(); };
  document.addEventListener('touchend', birak, {passive: true}); document.addEventListener('touchcancel', birak, {passive: true});
}
// Uygulama ekranı sayfa gibi büyüyüp küçülmesin: iki parmakla ve çift dokunuşla yakınlaştırma kapalı (Safari için olaylar da durdurulur).
for (const o of ['gesturestart', 'gesturechange']) document.addEventListener(o, (e) => { if (!e.target.closest || !e.target.closest('.syf')) e.preventDefault(); }, {passive: false});
document.addEventListener('touchmove', (e) => { if (e.touches.length > 1 && e.cancelable && !e.target.closest('.syf')) e.preventDefault(); }, {passive: false});
// ---------- Çizim ----------
function sekme(k, kal) {
  // Kaydırma beklemeden, çizimin hemen ardından yapılır: içerik dokunur dokunmaz görünür.
  const ayni = G.sekme === k && !G.kat, y = scrollY, genisE = eW >= 900; if (!ayni) konumYaz(); const eski = kal && !ayni ? KNM[G.mod + k] : null; G.sekme = k; G.kat = null; ciz(true);
  const hedef = genisE ? eski != null ? eski : Math.min(y, Math.max(0, $('#panel').offsetTop - 70)) : konumAl(eski); if (Math.abs(hedef - y) > 1) scrollTo({top: hedef, behavior: ayni && !AZ ? 'smooth' : 'instant'});
}
const NAV = {harcama: [['ozet', 'Özet', 'ozet'], ['gun', 'Günler', 'gun'], ['firma', 'İşyerleri', 'firma'], ['aylar', 'Aylar', 'aylar']], birikim: [['ozet', 'Portföy', 'kule'], ['gun', 'İşlemler', 'liste'], ['firma', 'Piyasa', 'piyasa'], ['aylar', 'Öngörü', 'ongoru']]};
let navMod = '';
function kabuk() {
  Tema.bolumSec(G.mod);
  const br = G.mod === 'birikim'; $('#hero').classList.toggle('br', br);
  document.querySelectorAll('#mod [data-m]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.m === G.mod)));
  if (navMod !== G.mod) { navMod = G.mod; const d = document.querySelectorAll('#nav [data-s]'); NAV[G.mod].forEach(([, a, i], n) => d[n].replaceChildren(ik(IK[i]), a)); $('#ekle').setAttribute('aria-label', br ? 'Birikim ekle' : 'Ekle'); }
  document.querySelectorAll('#nav [data-s]').forEach((b) => { if (b.dataset.s === G.sekme) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
}
function ciz(gecis) { ciz_(gecis); if (BL) BL.tazele(); }
function ciz_(gecis) {
  if (gecis) { sonGecis = performance.now(); if (bekIs) sakin(); }
  temaEsitle(); kabuk();
  if (G.mod === 'birikim') {
    ayListe(null); katZemin($('#hero'), null); $('#hero').classList.remove('kat'); $('#sel').classList.remove('ac'); $('#geri').style.visibility = $('#ileri').style.visibility = 'hidden';
    altCiz(null); if (!D.hazir) return; B.ust(); const k = $('#ic'); k.classList.toggle('gir', !!gecis); k.replaceChildren(...[D.hata && h('p', {class: 'kutu', role: 'status'}, D.hata), ...B.panel()].flat().filter(Boolean)); return;
  }
  $('#geri').style.visibility = '';
  const dl = donemler(); if (!dl.includes(G.ay)) { G.ay = dl[dl.length - 1] || null; G.kat = null; }
  const v = G.ay ? ayVeri(G.ay) : null;
  if (v && G.kat && !dl.some((d) => ayVeri(d).r.some((x) => x.kat === G.kat))) G.kat = null;
  ustCiz(v);
  const ic = $('#ic'), odak = document.activeElement?.id === 'ara'; if (odak && !gecis) return;
  ic.classList.toggle('gir', !!gecis);
  const uyari = D.hata && h('p', {class: 'kutu', role: 'status'}, D.hata);
  if (!v) { sahneAnahtar = ''; if (D.hazir) $('#sahne').replaceChildren(...bosSekiller()); ic.replaceChildren(...[uyari, D.hazir && h('section', {class: 'bol', st: {gap: '16px'}}, h('h2', {}, 'Harcama takibine başlayın'), h('p', {class: 'mut'}, 'Ekstrenizi veya hareketlerinizin fotoğrafını seçin ya da yazın.'), h('button', {class: 'dug', onclick: () => ekleAc()}, ik(IK.arti), 'İlk harcamaları ekle'), h('button', {class: 'dug sa', onclick: () => YK.kurulum()}, ik(IK.gelir), 'Gelir ve sabit ödemelerle başla'), yedekGir()), kurOneri()].filter(Boolean)); return; }
  ic.replaceChildren(...[uyari, ...{ozet, gun: gunler, firma: firmalar, aylar}[G.sekme](v)].flat().filter(Boolean));
}
const bosSekiller = () => ['yeme', 'market', 'kuyum', 'yakit', 'alisveris'].map((k, i) => h('i', {class: 'iske', st: {background: renk(k), left: [8, 48, 28, 72, 60][i] + '%', top: [50, 20, 170, 110, 220][i] + 'px', width: [120, 90, 100, 84, 64][i] + 'px', height: [120, 90, 100, 84, 64][i] + 'px', 'animation-delay': i * 0.2 + 's'}}));

$('#geri').append(ik(IK.sol)); $('#ileri').append(ik(IK.sag)); $('#ayar').append(ik(IK.ayar)); $('#zil').append(ik(IK.zil)); $('#zil').onclick = () => BL.merkez();
const aySec = (n) => { const dl = donemler(), y = dl[dl.indexOf(G.ay) + n]; if (y) { G.ay = y; G.gun = null; ciz(true); } };
$('#geri').onclick = () => G.kat ? katAc(null) : aySec(-1); $('#ileri').onclick = () => aySec(1); $('#ayar').onclick = ayarAc;
$('#nav').append(...['ozet', 'gun', null, 'firma', 'aylar'].map((x) => x ? h('button', {'data-s': x, onclick: () => sekme(x, true)}) : h('button', {id: 'ekle', onclick: () => G.mod === 'birikim' ? B.ekleAc() : ekleAc()}, ik(IK.arti))));
document.querySelectorAll('#mod [data-m]').forEach((b) => { b.onclick = () => { modSec(b.dataset.m, true); if (!yerel.al('kaydirma') && navigator.maxTouchPoints) { yerel.yaz('kaydirma', '1'); setTimeout(() => tost('Ekranı sola ya da sağa kaydırarak da geçebilirsiniz.'), 500); } }; });
let genis = 0; new ResizeObserver(() => { const w = $('#sahne').clientWidth; if (genis && w !== genis) { boylar = {}; B.sifirla(); ciz(); } genis = w; }).observe($('#sahne'));
$('#goz').append(ik(gizli ? IK.gozk : IK.goz)); $('#goz').setAttribute('aria-pressed', String(gizli)); $('#goz').onclick = () => gizle();

// ---------- Öğretici ----------
function ogretici() {
  const d = $('#ogr'); let i = 0, x0 = null; yerel.yaz('tanitim', '1');
  const bit = (is) => { d.close(); kilit(); if (is) setTimeout(is, 60); };
  const bal = (k, r, x, y, n) => h('i', {class: 'ob', st: {background: renk(k), color: Tema.oku(renk(k), Tema.s.koyu), width: r + 'px', height: r + 'px', left: x + 'px', top: y + 'px', '--n': n}}, sim(k));
  const kul = (ad_, t, r, n) => h('i', {class: 'ok_', st: {background: r, '--n': n}}, h('b', {}, ad_), t);
  const tema = () => h('div', {class: 'ot'}, ['banknot', 'oto', 'renkli', 'siyah', 'okyanus', 'yagmur'].map((id) => { const t = Tema.HAZIR.find((x) => x.id === (id === 'oto' ? Tema.mevsim() : id)); return h('button', {type: 'button', 'aria-pressed': String(temaKayit().id === id), onclick: () => { temaKoy({id}); yaz(); }}, onizleme(t), id === 'oto' ? 'Otomatik' : t.ad); }));
  const S_ = [
    ['harcama', 'Hoş geldiniz', 'Harcamalarınızı ve birikiminizi tek yerden izleyin. Üyelik gerekmez, kayıtlarınız yalnızca bu cihazda kalır.', () => h('div', {class: 'olo'}, $('#logo').content.cloneNode(true))],
    ['harcama', 'Ekran görüntüsü yeter', 'Bankanızın uygulamasında hareketlerinizi açıp ekran görüntüsü alın. Harcamalar okunur ve kategorilere ayrılır. İsterseniz PDF ekstre yükleyebilir ya da “Migros 450” gibi yazabilirsiniz.', () => h('div', {class: 'obs'}, bal('yeme', 116, 92, 44, 0), bal('alisveris', 88, 12, 6, 1), bal('market', 78, 192, 0, 2), bal('yakit', 70, 22, 112, 3), bal('fatura', 58, 206, 120, 4), bal('ev', 44, 132, 164, 5))],
    ['birikim', 'Birikiminizi izleyin', 'Altın ve döviz alımlarınızı ekleyin. Kâr veya zararınız canlı fiyatla hesaplanır.', () => h('div', {class: 'oks'}, kul('ABD doları', '500 USD', '#7fd99a', 2), kul('Çeyrek altın', '4 adet', '#ffc233', 1), kul('Gram altın', '10 gr', '#ffcf4a', 0))],
    ['harcama', 'Görünümü seçin', 'Bu adım isteğe bağlıdır. Temayı daha sonra Ayarlar bölümünden değiştirebilirsiniz.', tema],
  ];
  function yaz() {
    const [bol, b, m, r] = S_[i], son = i === S_.length - 1, c = Tema.coz(bol === 'birikim' ? Tema.birikimi(temaHam()) : temaHam()).v;
    for (const [k, v] of Object.entries(c)) d.style.setProperty(k, v);
    d.replaceChildren(h('div', {class: 'ous'}, h('div', {class: 'onk_', 'aria-label': `Adım ${i + 1} / ${S_.length}`, role: 'img'}, S_.map((_, n) => h('i', {class: n === i ? 'ac' : ''}))), h('button', {type: 'button', class: 'oat', onclick: () => bit()}, 'Öğreticiyi atla', ik(IK.kapa))),
      h('div', {class: 'ogv'}, h('div', {class: 'ors', 'aria-hidden': r === tema ? null : 'true'}, r()), h('h2', {}, b), h('p', {}, m)),
      h('div', {class: 'oal'}, son ? [h('button', {type: 'button', class: 'dug', onclick: () => bit(() => ekleAc())}, ik(IK.arti), 'İlk harcamaları ekle'), h('div', {class: 'cift'}, h('button', {type: 'button', class: 'dug osa', onclick: () => bit(() => { modSec('birikim'); B.ekleAc(); })}, 'Birikim ekle'), h('button', {type: 'button', class: 'dug osa', onclick: () => bit()}, 'Başla'))]
        : h('div', {class: 'cift iki'}, i > 0 ? h('button', {type: 'button', class: 'dug osa', onclick: () => git(-1)}, 'Geri') : null, h('button', {type: 'button', class: 'dug', onclick: () => git(1)}, 'Devam'))));
  }
  const temaHam = () => { const t = temaKayit(); return Tema.HAZIR.find((x) => x.id === (t.id === 'oto' ? Tema.mevsim() : t.id)) || temaBul(t.id); };
  const git = (n) => { const y = i + n; if (y < 0 || y >= S_.length) return; i = y; yaz(); };
  d.onpointerdown = (e) => { x0 = e.clientX; }; d.onpointerup = (e) => { if (x0 != null && Math.abs(e.clientX - x0) > 60) git(e.clientX < x0 ? 1 : -1); x0 = null; }; d.oncancel = (e) => { e.preventDefault(); bit(); }; d.onclose = () => kilit();
  yaz(); if (!d.open) { kilit(true); d.tabIndex = -1; d.showModal(); d.focus(); }
}
// ---------- Açılış ekranı ----------
const acE = $('#acilis'); let acBitti = false;
function acilisBit() {
  if (acBitti) return; acBitti = true;
  document.documentElement.classList.remove('ac'); sonTutar = 0; sahneAnahtar = ''; B.sifirla(); if (D.hazir) ciz(true); // giriş animasyonları kullanıcı görürken oynasın
  acE.classList.add('git'); setTimeout(haftalikYedek, 4000); setTimeout(() => { acE.remove(); if (D.hazir && !D.belgeler.size && !yerel.al('tanitim')) ogretici(); }, AZ ? 0 : 480);
}
// Ekran hazır olur olmaz açılır; yalnızca simge göz kırpmış gibi görünmesin diye en az yarım saniye durur.
setTimeout(() => { document.fonts?.load('900 33px Cark', 'Şubat 0').catch(() => {}); }, 2500); // ay çarkının yazısı ilk açılışta hazır olsun
setTimeout(acilisBit, Math.max(60, 500 - performance.now())); acE.addEventListener('click', acilisBit); acE.addEventListener('touchmove', (e) => e.preventDefault(), {passive: false});

// Sayfa yenilenirse aynı ay ve sekme açılır.
const sicak = window.claude && window.claude.hot;
if (sicak && sicak.snapshot) sicak.snapshot(() => ({ay: G.ay, sekme: G.sekme, kat: G.kat}));
// Uygulama boştayken tüm dönemlerin ve portföyün hesabı önceden yapılır; ilk geçiş de beklemez.
const isin = () => { if (!D.hazir) { setTimeout(isin, 400); return; } const l = [...donemler()], a = () => { const d = l.pop(); if (d) { ayVeri(d); setTimeout(a, 30); } else B.portfoy(); }; a(); };
setTimeout(isin, 2200);
const basla = (d) => { window.cuzdanAcik = true; if (d && d.sekme) Object.assign(G, {ay: d.ay, sekme: d.sekme}); ciz(); baglan(); pdfTara(); if (G.mod === 'birikim') Fiyat.yenile(); };
// Çevrimdışı kullanım ve yeni sürüm denetimi. Açık kalan sayfa, yeni sürüm yayınlanınca yenilemeyi önerir.
const YAYIN = (document.querySelector('script[src^="app.js"]').src.match(/v=(\d+)/) || [])[1];
// Hazır olan yeni sürüme kendiliğinden geçilir: ekrana dokunulmuyorsa hemen, dokunuluyorsa ilk boşlukta ya da uygulamaya dönünce. Konum korunur.
let sonBak = 0, hazirS = '', sonDok = 0; for (const o of ['pointerdown', 'touchmove', 'keydown', 'scroll']) addEventListener(o, () => { sonDok = Date.now(); }, {passive: true, capture: true});
function gec() {
  if (!hazirS) return; let once = null; try { once = sessionStorage.getItem('cuzdan-gecis'); } catch { /* yok */ } if (once === hazirS) { hazirS = ''; tost('Yeni sürüm hazır.', () => location.reload(), 'Yenile'); return; }
  if (kilitY != null || arkada() || Date.now() - sonDok < 4000 || !D.hazir || $('#ogr').open) { setTimeout(gec, 1500); return; }
  try { sessionStorage.setItem('cuzdan-gecis', hazirS); } catch { return; } yerSakla(); location.reload();
}
async function surumBak() {
  sonBak = Date.now(); let y = null; try { y = ((await (await fetch('index.html?t=' + sonBak, {cache: 'no-store'})).text()).match(/app\.js\?v=(\d+)/) || [])[1]; } catch { /* bağlantı yok */ }
  const yeni = y && +y > +YAYIN, sor_ = () => { if (hazirS === y) return; hazirS = y; gec(); };
  if (!('serviceWorker' in navigator)) { if (yeni) sor_(); return; }
  try {
    const r = await navigator.serviceWorker.register('sw.js?v=' + (yeni ? y : YAYIN)); if (!yeni) return;
    const w = r.installing || r.waiting || r.active; if (w.state === 'activated') sor_(); else w.addEventListener('statechange', () => { if (w.state === 'activated') sor_(); });
  } catch { /* sonraki açılışta yeniden denenir */ }
}
if (YAYIN) { setTimeout(surumBak, 1200); document.addEventListener('visibilitychange', () => { if (!arkada() && Date.now() - sonBak > 60000) surumBak(); }); setInterval(() => { if (!arkada() && Date.now() - sonBak > 15 * 60000) surumBak(); }, 60000); }
// Ana ekran uygulamasında bütün istekler yanıtsız kalırsa sayfa bir kez, yeri korunarak tazelenir (en çok on dakikada bir).
addEventListener('fiyat-takildi', () => {
  if (!evUyg() || navigator.onLine === false || +yerel.al('cuzdan-canlan') > Date.now() - 6e5 || kilitY != null || Date.now() - sonDok < 3000 || !D.hazir || $('#ogr').open) return;
  yerel.yaz('cuzdan-canlan', Date.now()); yerSakla(); location.reload();
});
if (sicak && sicak.ready) sicak.ready(basla); else basla(sicak && sicak.data);
}
