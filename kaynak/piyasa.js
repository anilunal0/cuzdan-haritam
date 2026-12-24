// Piyasa kayıtları: günlük fiyat geçmişi (piyasa.json + uygulama kapalıyken geçen günlerin tamamlanması), haber başlıkları
// ve son girişten bu yana değişim. Dışarıya kullanıcıya ait hiçbir bilgi gönderilmez, yalnız herkese açık veri okunur.
window.Piyasa = (c) => {
  'use strict';
  const {yerel, bugun, Fiyat, duyur} = c, K = 'cuzdan-piyasa', KH = 'cuzdan-haber', KG = 'cuzdan-son-giris', ONS = 31.1035;
  const oku = (k, y) => { try { return JSON.parse(yerel.al(k)) || y; } catch { return y; } }, yaz = (k, v) => { try { yerel.yaz(k, JSON.stringify(v)); } catch { /* yalnız bu oturumda */ } };
  const ekle = (t, n) => { const d = new Date(t + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }, haftaSonu = (t) => [0, 6].includes(new Date(t + 'T12:00:00Z').getUTCDay());
  const satirMi = (r) => Array.isArray(r) && /^\d{4}-\d\d-\d\d$/.test(r[0]) && r.length === 5 && r.slice(1).every((n) => n > 0);
  // Kayıt: [gün, ons altın $, ons gümüş $, dolar/TL, euro/dolar]
  let g = oku(K, []); if (!Array.isArray(g) || !g.every(satirMi)) g = [];
  let surum = 0, sonBak = 0, eksik = 0;
  const birlestir = (l) => { const m = new Map(g.map((r) => [r[0], r])); let d = false; for (const r of l) if (satirMi(r) && !m.has(r[0])) { m.set(r[0], r); d = true; } if (d) { g = [...m.values()].sort((a, b) => a[0] < b[0] ? -1 : 1); surum++; yaz(K, g); } return d; };
  const al = async (u, ms) => { const k = new AbortController(), s = setTimeout(() => k.abort(), ms); try { const r = await fetch(u, {signal: k.signal, credentials: 'omit', referrerPolicy: 'no-referrer'}); return r.ok ? await r.json() : null; } catch { return null; } finally { clearTimeout(s); } };
  // D gününün kapanışı, D+1 tarihli günlük kayıtta yayımlanır.
  async function gunAl(t) {
    const j = await al(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@${ekle(t, 1)}/v1/currencies/usd.min.json`, 9000), u = j && j.usd; if (!u) return null;
    const r = [t, +(1 / u.xau).toFixed(1), +(1 / u.xag).toFixed(2), +(+u.try).toFixed(3), +(1 / u.eur).toFixed(4)], o = [...g].reverse().find((x) => x[0] < t);
    return satirMi(r) && (!o || r.slice(1).every((n, i) => Math.abs(n / o[i + 1] - 1) < 0.35)) ? r : null; // bozuk kaydı alma
  }
  async function yukle(zorla) {
    if (!zorla && Date.now() - sonBak < 30 * 60000) return; sonBak = Date.now();
    const j = await al('piyasa.json', 12000); let d = j && Array.isArray(j.g) ? birlestir(j.g) : false;
    if (g.length) {
      const var_ = new Set(g.map((r) => r[0])), l = []; for (let t = ekle(bugun(), -1), ilk = g[0][0]; t > ilk && l.length < 60; t = ekle(t, -1)) if (!haftaSonu(t) && !var_.has(t) && t > ekle(bugun(), -120)) l.push(t);
      const son = g[g.length - 1][0]; eksik = 0; for (let i = 0; i < l.length; i += 6) { const s = (await Promise.all(l.slice(i, i + 6).map(gunAl))).filter(Boolean); eksik += s.filter((r) => r[0] > son).length; if (birlestir(s)) d = true; }
    }
    if (d) duyur();
  }

  // ——— Bugünkü fiyata bağlanmış günlük seri (TL). Son nokta canlı fiyattır, geçmiş günler kayıtlardaki yüzde değişimle geriye yürütülür.
  const HAM = {altin: (r) => r[1] * r[3] / ONS, gumus: (r) => r[2] * r[3] / ONS, usd: (r) => r[3], eur: (r) => r[3] * r[4]}, ANA = {altin: 'gram', gumus: 'gumus', usd: 'usd', eur: 'eur'};
  let onb = {}, onbA = '';
  // Fiyat kaynağının günlük yüzdesi, sabah erken saatlerde bir önceki kapanışa göre olabilir. Aynı hareket iki kez sayılmasın diye
  // yüzdenin hangi güne göre verildiği dolar kurundan bulunur.
  function baz(l) { const n = l.length - 1, u = Fiyat.serbest('usd'); if (!u || !Number.isFinite(u.deg)) return n; const o = (u.al + u.sat) / 2 / (1 + u.deg / 100), e = (i) => Math.abs(o / l[i][3] - 1); return e(n) > 0.0006 && e(n - 1) < e(n) / 2 ? n - 1 : n; }
  function seri(x) {
    const a = `${surum}|${Fiyat.anahtar()}|${bugun()}`; if (a !== onbA) { onb = {}; onbA = a; } if (onb[x]) return onb[x];
    const l = g.filter((r) => r[0] < bugun()), f = Fiyat.al(ANA[x]), n = l.length; if (n < 30) return onb[x] = null;
    const ham = l.map(HAM[x]), deg = f && Number.isFinite(f.deg) && Math.abs(f.deg) < 25 ? f.deg / 100 : null, simdi = f ? f.al : ham[n - 1], hs = haftaSonu(bugun());
    if (!f || hs || deg == null) { const k = simdi / ham[n - 1], s = l.map((r, i) => ({t: r[0], p: ham[i] * k})); if (f && !hs) s.push({t: bugun(), p: simdi, canli: true}); return onb[x] = s; }
    const b = baz(l), k = simdi / (1 + deg) / ham[b], s = l.slice(0, b + 1).map((r, i) => ({t: r[0], p: ham[i] * k})); s.push({t: bugun(), p: simdi, canli: true}); return onb[x] = s;
  }
  const once = (s, t) => { let a = 0, b = s.length - 1; if (!s.length || s[0].t > t) return null; while (a < b) { const o = (a + b + 1) >> 1; if (s[o].t <= t) a = o; else b = o - 1; } return s[a]; };
  const deg = (x, gun) => { const s = seri(x); if (!s) return null; const e = once(s, ekle(s[s.length - 1].t, -gun)); return e ? s[s.length - 1].p / e.p - 1 : null; };
  function bugunDeg(x) { const s = seri(x); return s && s.length > 1 ? s[s.length - 1].p / s[s.length - 2].p - 1 : null; }
  // Olağan günlük oynama: son 60 iş gününde üç günden ikisinin altında kaldığı mutlak değişim
  function oynama(x, gun = 1, n = 60) { const s = seri(x); if (!s) return null; const d = s.slice(-n - gun).map((a, i, l) => i >= gun ? Math.abs(a.p / l[i - gun].p - 1) : null).filter((y) => y != null).sort((a, b) => a - b); return d.length > 10 ? d[Math.floor(d.length * 0.68)] : null; }

  // ——— Haber başlıkları: yalnız başlık, saat ve bağlantı. Akışlar son haberleri verdiği için görülenler bir hafta saklanır.
  const AKIS = [['Anadolu Ajansı', 'https://www.aa.com.tr/tr/rss/default?cat=ekonomi', 'https://www.aa.com.tr/'], ['Bloomberg HT', 'https://www.bloomberght.com/rss', 'https://www.bloomberght.com/']];
  const KONU = [['faiz', 'Faiz', /\bfaiz|\bfed\b|merkez bankası|\becb\b|\btcmb\b|\bppk\b|tahvil/, ['altin', 'gumus', 'usd', 'eur']], ['altin', 'Altın', /\baltın(?!d)|\bons\b|gümüş|değerli maden/, ['altin', 'gumus']], ['para', 'Kur', /\bdolar\/tl|dolar(?!lık|lik)\b|\beuro\b|\bkur(?:u|lar)?\b|\bdöviz|rezerv/, ['altin', 'usd', 'eur', 'gumus']], ['ucret', 'Enflasyon', /enflasyon|asgari ücret|\btüfe\b|\btüik\b|fiyat endeksi/, ['altin', 'usd', 'eur', 'gumus']], ['petrol', 'Petrol ve gerilim', /petrol|brent|hürmüz|\bsavaş|saldırı(?!s[ıi]nda)|ateşkes|yaptırım|\biran/, ['altin', 'gumus', 'usd']], ['dunya', 'ABD ekonomisi', /\babd\b.*(büyüme|istihdam|işsizlik|sipariş|konut|perakende|tarife)|küresel piyasa|piyasalar/, ['altin', 'gumus', 'usd', 'eur']]];
  const konu = (b) => { const k = b.toLocaleLowerCase('tr'); return KONU.find((x) => x[2].test(k)) || null; };
  let hab = oku(KH, []), habBak = 0, habOlmadi = false; if (!Array.isArray(hab)) hab = [];
  async function haberAl(zorla) {
    if (Date.now() - habBak < (zorla ? 60000 : 15 * 60000)) return; habBak = Date.now(); let d = false, gelen = 0;
    await Promise.all(AKIS.map(async ([ad, u, kok]) => {
      const j = await al('https://api.rss2json.com/v1/api.json?rss_url=' + encodeURIComponent(u), 10000); if (!j || j.status !== 'ok' || !Array.isArray(j.items)) return; gelen++;
      for (const x of j.items) {
        if (typeof x.title !== 'string' || typeof x.link !== 'string' || !x.link.startsWith(kok)) continue; const t = Date.parse(String(x.pubDate).replace(' ', 'T') + 'Z'); if (!(t > 0)) continue;
        const b = new DOMParser().parseFromString(x.title, 'text/html').body.textContent.trim().slice(0, 180), k = konu(b); if (!k || hab.some((y) => y.u === x.link || y.b === b)) continue; hab.push({b, u: x.link, t, ad}); d = true;
      }
    }));
    habOlmadi = !gelen; const esk = Date.now() - 7 * 864e5; hab = hab.filter((x) => x.t > esk).sort((a, b) => b.t - a.t).slice(0, 60); if (d) { yaz(KH, hab); } if (d || habOlmadi) duyur();
  }
  const haberler = (x) => hab.map((y) => ({...y, k: konu(y.b)})).filter((y) => y.k && (!x || y.k[3].includes(x)));

  // ——— Son girişten bu yana: uygulama en az altı saat kapalı kaldıysa önceki değerler saklanır ve fark gösterilir.
  let onceki = null, son = oku(KG, null); if (son && !(son.t > 0 && son.f)) son = null; if (son && Date.now() - son.t > 6 * 36e5) onceki = son;
  function girisYaz(deger) { const f = {}; for (const x of Object.keys(ANA)) { const p = Fiyat.al(ANA[x]); if (p) f[x] = p.al; } if (!Object.keys(f).length || !Fiyat.yeni()) return; son = {t: Date.now(), f, d: deger, tur: Fiyat.tur()}; yaz(KG, son); }
  document.addEventListener('visibilitychange', () => { if (document.hidden || !son) return; if (Date.now() - son.t > 6 * 36e5) { onceki = son; sonBak = 0; habBak = 0; duyur(); } });
  const yokken = () => onceki && onceki.tur === Fiyat.tur() && Fiyat.yeni() ? {t: onceki.t, f: onceki.f, d: onceki.d, haber: haberler().filter((x) => x.t > onceki.t).length, gun: eksik} : null;
  return {yukle, seri, once, deg, bugunDeg, oynama, ekle, haftaSonu, haberAl, haberler, habOlmadi: () => habOlmadi, girisYaz, yokken, surum: () => surum, sonGun: () => g.length ? g[g.length - 1][0] : null};
};
