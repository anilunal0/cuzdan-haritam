// piyasa.json'a eksik günlerin kapanışını ekler. Kaynak: npm'deki açık currency-api paketi (CC0), her gün için bir sürüm.
// Kullanım: node kaynak/piyasa-guncelle.mjs
import {readFileSync, writeFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
const F = join(dirname(fileURLToPath(import.meta.url)), '..', 'piyasa.json'), j = JSON.parse(readFileSync(F, 'utf8')), var_ = new Set(j.g.map((r) => r[0])), ekle = (t, n) => new Date(Date.parse(t) + n * 864e5).toISOString().slice(0, 10);
const bugun = new Date(Date.now() + 3 * 36e5).toISOString().slice(0, 10); let n = 0;
for (let t = ekle(j.g[j.g.length - 1][0], 1); t < bugun; t = ekle(t, 1)) {
  if ([0, 6].includes(new Date(t).getUTCDay()) || var_.has(t)) continue; const v = ekle(t, 1).split('-').map(Number).join('.'); // D gününün kapanışı D+1 tarihli sürümdedir
  const r = await fetch(`https://registry.npmjs.org/@fawazahmed0/currency-api/-/currency-api-${v}.tgz`); if (!r.ok) { console.log(t, 'kaydı yok', r.status); continue; }
  const b = gunzipSync(Buffer.from(await r.arrayBuffer())); let u = null;
  for (let i = 0; i < b.length - 512 && !u;) { const ad = b.toString('utf8', i, i + 100).replace(/\0.*/s, ''); if (!ad) break; const boy = parseInt(b.toString('utf8', i + 124, i + 136), 8) || 0; if (/currencies\/usd\.min\.json$/.test(ad)) u = JSON.parse(b.toString('utf8', i + 512, i + 512 + boy)).usd; i += 512 + Math.ceil(boy / 512) * 512; }
  const k = u && [t, +(1 / u.xau).toFixed(1), +(1 / u.xag).toFixed(2), +u.try.toFixed(3), +(1 / u.eur).toFixed(4)], o = j.g[j.g.length - 1];
  if (!k || !k.slice(1).every((x, i) => x > 0 && Math.abs(x / o[i + 1] - 1) < 0.25)) { console.log(t, 'kaydı şüpheli, eklenmedi', k); continue; } j.g.push(k); n++; console.log('eklendi', k.join(' '));
}
if (n) writeFileSync(F, JSON.stringify(j)); console.log(`${n} gün eklendi, son kayıt ${j.g[j.g.length - 1][0]}`);
