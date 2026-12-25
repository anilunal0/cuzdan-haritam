// Telefona içeriksiz bir Web Push sinyali gönderir (RFC 8030, VAPID: RFC 8292). Dış paket kullanmaz.
// Kayıtlar herkese açık olduğundan telefonun adresi ya da anahtarı hiçbir zaman yazdırılmaz.
import {webcrypto} from 'node:crypto';
import {readFileSync} from 'node:fs';
const b64 = (x) => Buffer.from(x).toString('base64url'), SITE = 'https://anilunal0.github.io/cuzdan-haritam/';
const ar = process.env.ARASTIRMA === 'true';
// Araştırma yayımlandıysa: yalnız son üç saatte eklenmiş önemli bir gelişme varsa sinyal gönderilir.
const veri = ar ? JSON.parse(readFileSync('gorunum.json', 'utf8')) : null;
if (ar && !(veri.gelisme || []).some((x) => { const y = Date.now() - Date.parse(`${x.s.replace(' ', 'T')}:00+03:00`); return x.o >= 2 && y > -6e5 && y < 3 * 36e5; })) { console.log('::notice::Yeni ve önemli bir gelişme yok, sinyal gönderilmedi.'); process.exit(0); }
const l = (process.env.TELEFON || '').split(/\s+/).filter(Boolean);
if (!l.length) {
  const m = 'TELEFON gizli ayarı henüz eklenmemiş. Uygulamada Ayarlar > Bildirim ayarları > Günlük bildirim adımlarını izleyin.';
  console.log(process.env.ELLE === 'true' ? `::error::${m}` : `::notice::${m}`); process.exit(process.env.ELLE === 'true' ? 1 : 0);
}
// GitHub zamanlanmış görevleri saatlerce geciktirebilir; gece bildirim gönderilmez.
const saat = +new Intl.DateTimeFormat('tr-TR', {hour: '2-digit', hourCycle: 'h23', timeZone: 'Europe/Istanbul'}).format(new Date());
if (process.env.ELLE !== 'true' && !process.env.DENEME && (saat < (ar ? 8 : 9) || saat >= (ar ? 23 : 22))) { console.log(`::notice::Görev geç başladı (saat ${saat}), gece bildirim gönderilmedi.`); process.exit(0); }
// Telefon veriyi siteden okuyacağı için yeni dosyanın yayına çıkması beklenir.
if (ar) for (let i = 0; i < 20; i++) { const j = await fetch(`${SITE}gorunum.json?t=${Date.now()}`).then((r) => r.json()).catch(() => null); if (j && j.t >= veri.t) break; await new Promise((ok) => setTimeout(ok, 15000)); }
let hata = 0;
for (const [i, s] of l.entries()) {
  const n = `${i + 1}. telefon`;
  try {
    let a; try { a = JSON.parse(Buffer.from(s, 'base64url').toString('utf8')); } catch { throw new Error('anahtar okunamadı, uygulamadan yeniden kopyalayın'); }
    let u; try { u = new URL(a.e); } catch { throw new Error('anahtar eksik, uygulamadan yeniden kopyalayın'); }
    if (u.protocol !== 'https:' && !process.env.DENEME) throw new Error('adres güvenli değil');
    const k = {kty: 'EC', crv: 'P-256', x: a.x, y: a.y}, ozel = await webcrypto.subtle.importKey('jwk', {...k, d: a.d}, {name: 'ECDSA', namedCurve: 'P-256'}, false, ['sign']);
    const govde = `${b64(JSON.stringify({typ: 'JWT', alg: 'ES256'}))}.${b64(JSON.stringify({aud: u.origin, exp: Math.floor(Date.now() / 1000) + 6 * 3600, sub: SITE}))}`;
    const imza = await webcrypto.subtle.sign({name: 'ECDSA', hash: 'SHA-256'}, ozel, Buffer.from(govde)), acik = Buffer.concat([Buffer.from([4]), Buffer.from(a.x, 'base64url'), Buffer.from(a.y, 'base64url')]);
    let y; for (let d = 0; d < 3; d++) {
      y = await fetch(u, {method: 'POST', headers: {authorization: `vapid t=${govde}.${b64(imza)}, k=${b64(acik)}`, ttl: '14400', urgency: 'high'}, signal: AbortSignal.timeout(20000)});
      if (y.status < 500 && y.status !== 429) break; await new Promise((ok) => setTimeout(ok, 15000 * (d + 1)));
    }
    if (y.status === 404 || y.status === 410) throw new Error('telefon kaydı geçersiz olmuş, uygulamadan yeniden kaydedip TELEFON ayarını güncelleyin');
    if (!y.ok) { const t = await y.text().catch(() => ''); throw new Error(`bildirim hizmeti ${y.status} yanıtını verdi${/^[\w {}":,.-]{1,120}$/.test(t) ? `: ${t}` : ''}`); }
    console.log(`${n}: sinyal gönderildi (${y.status}).`);
  } catch (e) { hata++; console.log(`::error::${n}: ${e.cause ? 'bağlantı kurulamadı' : e.message}`); }
}
process.exit(hata ? 1 : 0);
