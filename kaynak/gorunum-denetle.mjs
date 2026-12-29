// gorunum.json yayına çıkmadan önce denetlenir. Kullanım: node kaynak/gorunum-denetle.mjs   (hata varsa çıkış kodu 1)
import {readFileSync} from 'node:fs';
import {execSync} from 'node:child_process';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
const kok = join(dirname(fileURLToPath(import.meta.url)), '..'), oku = (a) => JSON.parse(readFileSync(join(kok, a), 'utf8')), H = [], hata = (y, m) => H.push(`${y}: ${m}`);
const j = oku('gorunum.json'), p = oku('piyasa.json').g, son = p[p.length - 1], eski = JSON.parse(execSync('git show HEAD:gorunum.json', {cwd: kok, encoding: 'utf8', maxBuffer: 1e7}));
const simdi = new Date(Date.now() + 3 * 36e5).toISOString().slice(0, 16).replace('T', ' '), bugun = simdi.slice(0, 10), GUN = /^\d{4}-\d\d-\d\d$/, ayni = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const yas = (t) => (Date.parse(bugun) - Date.parse(t)) / 864e5, SIM = ['faiz', 'banka', 'dunya', 'fabrika', 'para', 'ucret', 'petrol', 'haber'];
// Yatırım tavsiyesi gibi okunan ifadeler
const TAVSIYE = /(?:^|[^\p{L}])(alın|satın(?! al)|almalı\p{L}*|satmalı\p{L}*|alım fırsatı|kaçırmayın|tavsiye ed\p{L}*|öner(?:iyoruz|ilir)|garanti|kesin(?:likle)? (?:yüksel|düş|art)\p{L}*)(?=$|[^\p{L}])/iu;
const SURE = ['a1', 'a3', 'a6', 'a12'], KAYNAK = {a1: 35, a3: 75, a6: 110, a12: 210};
const metin = (y, s, enaz, encok) => { if (typeof s !== 'string' || s.trim().length < enaz || s.length > encok) return hata(y, `metin ${enaz}-${encok} karakter olmalı (${s && s.length})`); if (/[<>]|—|https?:/.test(s)) hata(y, 'metinde etiket, uzun çizgi ya da adres olamaz'); if (TAVSIYE.test(s)) hata(y, `tavsiye gibi okunan ifade: ${s.match(TAVSIYE)[1]}`); };
// Metin günlerce ekranda kalabilir; "yarın" ya da "pazartesi" ertesi gün yanlış olur.
const gunsuz = (y, s) => { const m = typeof s === 'string' && s.match(/(?:^|[^\p{L}])(bugün|yarın|dün|pazartesi|salı|çarşamba|perşembe|cuma|cumartesi)(?=$|[^\p{L}])/iu); if (m) hata(y, `"${m[1]}" yerine tarih yazılmalı`); };
const kaynak = (y, k, t, enEski) => { if (!k || typeof k.ad !== 'string' || !k.ad || k.ad.length > 40 || !/^https:\/\/[\w.-]+\/\S*$/.test(k.u || '')) hata(y, 'kaynak adı ya da adresi geçersiz'); if (!GUN.test(t || '') || t > bugun) hata(y, `tarih geçersiz: ${t}`); else if (yas(t) > enEski) hata(y, `kaynak ${yas(t)} günlük, sınır ${enEski}`); };
const yakin = (y, a, b, o) => { if (!(a > 0) || Math.abs(a / b - 1) > o) hata(y, `${a}, kayıtlardaki ${b} değerinden %${o * 100} fazla uzak`); };
// Yeni gelişme bulunmayan ara kontrolde yalnız "bak" saati değişir.
const AN = /^\d{4}-\d\d-\d\d \d\d:\d\d$/, baksiz = ({bak, ...x}) => x;
if (!AN.test(j.bak || '') || j.bak > simdi || j.bak < j.t || (eski.bak && j.bak <= eski.bak)) hata('bak', `${j.bak} geçersiz; t değerinden önce, şimdiden ileri ya da öncekiyle aynı olamaz`);
if (!H.length && ayni(baksiz(j), baksiz(eski))) { console.log(`Uygun. Yeni gelişme yok, yalnız kontrol saati yenilendi: ${j.bak}`); process.exit(0); }
if (!/^\d{4}-\d\d-\d\d \d\d:\d\d$/.test(j.t || '') || j.t > simdi || j.t <= eski.t) hata('t', `${j.t} geçersiz; şimdiden ileri olamaz ve öncekinden (${eski.t}) yeni olmalı`);
if (yas(son[0]) > 6) hata('piyasa.json', `son kayıt ${son[0]}, önce piyasa-guncelle çalıştırın`);
for (const a of ['emsal', 'sinama']) if (!ayni(j[a], eski[a])) hata(a, 'geçmiş örnekler ve sınama sonuçları bu görevde değiştirilemez');
if (!ayni(Object.keys(j).sort(), Object.keys(eski).sort())) hata('kök', 'alanlar değişmiş');
yakin('kur.simdi', j.kur.simdi, son[3], 0.03); if (!(j.kur.on2 / j.kur.simdi > 0.95 && j.kur.on2 / j.kur.simdi < 1.8)) hata('kur.on2', 'beklenti olağan dışı'); if (!(j.enf > 0 && j.enf < 120)) hata('enf', 'geçersiz');
if (!ayni(Object.keys(j.grup), Object.keys(eski.grup))) hata('grup', 'varlıklar değişmiş');
for (const [g, x] of Object.entries(j.grup)) {
  const e = eski.grup[g]; for (const a of ['ad', 'birim', 'emsal']) if (!ayni(x[a], e[a])) hata(`${g}.${a}`, 'değiştirilemez'); if (!ayni(Object.keys(x).sort(), Object.keys(e).sort())) hata(g, 'alanlar değişmiş');
  for (const d of SURE) { metin(`${g}.kisa.${d}`, x.kisa[d], 25, 100); metin(`${g}.gorus.${d}`, x.gorus[d], 60, 420); gunsuz(`${g}.kisa.${d}`, x.kisa[d]); gunsuz(`${g}.gorus.${d}`, x.gorus[d]); if (!Array.isArray(x.uzman[d])) hata(`${g}.uzman.${d}`, 'liste olmalı'); }
  if (new Set(SURE.map((d) => x.kisa[d])).size < 4) hata(`${g}.kisa`, 'süreler aynı cümleyi kullanıyor'); for (const [d, n] of [['a6', 3], ['a12', 8]]) if ((x.uzman[d] || []).length < n) hata(`${g}.uzman.${d}`, `en az ${n} kurum ya da uzman olmalı`);
  if (!(x.etken.length >= 3 && x.etken.length <= 9)) hata(`${g}.etken`, '3-9 neden olmalı');
  x.etken.forEach((q, i) => { const y = `${g}.etken[${i}]`; if (![-1, 0, 1].includes(q.y)) hata(y, 'yön -1, 0 ya da 1 olmalı'); if (!Array.isArray(q.v) || q.v.length !== 4 || !q.v.every((n) => Number.isInteger(n) && n >= 0 && n <= 3) || !q.v.some(Boolean)) hata(y, 'ağırlık [1 ay, 3 ay, 6 ay, 1 yıl] 0-3 olmalı'); metin(y + '.b', q.b, 10, 70); metin(y + '.a', q.a, 30, 260); gunsuz(y, q.a); if (!Array.isArray(q.z) || q.z.length !== 1) hata(y, 'z tek bir neden-sonuç cümlesi olmalı'); else metin(y + '.z', q.z[0], 30, 110); if (!SIM.includes(q.i)) hata(y, `simge geçersiz: ${q.i}`); if (q.o && !j.emsal[q.o]) hata(y, `örnek yok: ${q.o}`); kaynak(y, q.k, q.t, 75); });
  for (const d of SURE) { const n = (x.uzman[d] || []).map((q) => q.ad); if (new Set(n).size !== n.length) hata(`${g}.uzman.${d}`, 'aynı kurum birden fazla sayılmış'); } for (const [d, en] of Object.entries(KAYNAK)) (x.uzman[d] || []).forEach((q, i) => { const y = `${g}.uzman.${d}[${i}]`; if (![-1, 0, 1].includes(q.y)) hata(y, 'yön -1, 0 ya da 1 olmalı'); metin(y + '.ad', q.ad, 2, 50); metin(y + '.b', q.b, 8, 170); if (!['tr', 'dis'].includes(q.yer)) hata(y, 'yer tr ya da dis olmalı'); kaynak(y, q.k, q.t, en); });
  if (x.oynak && !(x.oynak.v > 5 && x.oynak.v < 150)) hata(`${g}.oynak`, 'geçersiz');
  for (const [d, q] of Object.entries(x.aralik || {})) { if (!SURE.includes(d) || !(q.alt > 0 && q.alt <= q.ust)) hata(`${g}.aralik.${d}`, 'geçersiz'); metin(`${g}.aralik.${d}`, q.m, 10, 170); kaynak(`${g}.aralik.${d}`, q.k, q.t, 110); }
  const b = x.beklenti; if (!(b.alt > 0 && b.alt <= b.ust)) hata(`${g}.beklenti`, 'aralık geçersiz'); metin(`${g}.beklenti.m`, b.m, 10, 170); kaynak(`${g}.beklenti`, b.k, b.t, 90); yakin(`${g}.beklenti.simdi`, b.simdi, {altin: son[1], gumus: son[2], usd: son[3], eur: son[4]}[g], {altin: 0.06, gumus: 0.1, usd: 0.03, eur: 0.03}[g]);
}
if (!Array.isArray(j.olay) || !j.olay.length) hata('olay', 'en az bir tarih olmalı'); else j.olay.forEach((o, i) => { if (!GUN.test(o.t) || o.t < bugun) hata(`olay[${i}]`, `geçmiş tarih: ${o.t}`); metin(`olay[${i}]`, o.b, 5, 60); if (!o.e.every((g) => j.grup[g])) hata(`olay[${i}]`, 'varlık geçersiz'); });
if (!Array.isArray(j.gelisme) || !j.gelisme.length || j.gelisme.length > 40) hata('gelisme', '1-40 kayıt olmalı'); else {
  j.gelisme.forEach((x, i) => { const y = `gelisme[${i}]`; if (!AN.test(x.s || '') || x.s > simdi || x.s.slice(0, 10) < x.t) hata(y, `eklenme anı geçersiz: ${x.s}`); if (![-1, 0, 1].includes(x.y)) hata(y, 'yön -1, 0 ya da 1 olmalı'); if (![1, 2, 3].includes(x.o)) hata(y, 'önem 1, 2 ya da 3 olmalı'); if (!Array.isArray(x.g) || !x.g.length || !x.g.every((g) => j.grup[g])) hata(y, 'varlık geçersiz'); metin(y + '.b', x.b, 10, 60); metin(y + '.m', x.m, 30, 190); gunsuz(y, x.m); if (typeof x.m === 'string' && !(x.m.match(/^.*?[.](?=\s|$)/) || [''])[0].slice(20)) hata(y, 'm, fiyata etkisini anlatan bir cümleyle başlamalı'); kaynak(y, x.k, x.t, 75); });
  // Yayımlanmış kayıt değiştirilmez, yalnız 70 günden eskiler silinir; böylece ay özetleri tutarlı kalır.
  for (const x of eski.gelisme || []) if (yas(x.t) <= 70 && !j.gelisme.some((q) => ayni(q, x))) hata('gelisme', `yayımlanmış kayıt silinmiş ya da değiştirilmiş: ${x.b}`);
  const yn = j.gelisme.filter((x) => !(eski.gelisme || []).some((q) => ayni(q, x))); if (yn.length > 3) hata('gelisme', 'bir seferde en çok 3 yeni gelişme eklenir'); if (eski.gelisme && yn.some((x) => yas(x.t) > 3)) hata('gelisme', 'yeni gelişme en çok 3 günlük olabilir');
}
if (H.length) { console.log(`${H.length} sorun:\n- ` + H.join('\n- ')); process.exit(1); }
console.log(`Uygun. ${j.t}, ${new Set(Object.values(j.grup).flatMap((x) => [...x.etken, ...Object.values(x.uzman).flat()].map((q) => q.k.u))).size} kaynak.`);
