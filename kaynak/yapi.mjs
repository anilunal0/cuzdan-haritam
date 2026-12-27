// Yayın dosyalarını üretir: kaynak/*.js tek dosyada (app.js), stiller sayfanın başında birleşir.
// Kullanım: node kaynak/yapi.mjs <sürüm numarası>   (esbuild gerekir: ESBUILD ortam değişkeni ya da npm i esbuild)
import {readFileSync as oku, writeFileSync as yaz} from 'node:fs';
import {createHash} from 'node:crypto';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
const {transform} = await import(process.env.ESBUILD || 'esbuild'), K = dirname(fileURLToPath(import.meta.url)), kok = join(K, '..');
const v = process.argv[2]; if (!/^\d+$/.test(v || '')) throw new Error('sürüm numarası gerekli');
// Sıra önemli: app.js en sonda hepsini bağlar. tema.js sayfanın içine girer, renkler ilk çizimden önce hazır olur.
const SIRA = ['depo', 'tablo', 'siniflandir', 'ekstre', 'hesap', 'goruntu', 'fiyat', 'birikim', 'turk', 'tugla', 'efekt', 'gorunum', 'analiz', 'denetim', 'hikaye', 'risk', 'piyasa', 'gundem', 'bildirim', 'yukle', 'app'];
const js = async (t) => (await transform(t, {loader: 'js', minify: true, target: 'safari15.4', charset: 'utf8', legalComments: 'none'})).code.trim();
yaz(join(kok, 'app.js'), await js("'use strict';\n" + SIRA.map((x) => oku(join(K, x + '.js'), 'utf8')).join('\n;\n')) + '\n');
const tema = await js(oku(join(K, 'tema.js'), 'utf8'));
// Açılış ekranı çizilir çizilmez uygulama yüklenir; arka planda açılan sayfada zamanlayıcı devreye girer.
// Emniyet: uygulama 15 saniyede çalışmadıysa cihazdaki kopya bozuk sayılıp silinir, sonraki açılış ağdan gelir.
const yukleyici = await js(`(() => { let y = 0; const f = () => { if (y) return; y = 1; const s = document.createElement('script'); s.src = 'app.js?v=${v}'; document.body.append(s); }; requestAnimationFrame(() => setTimeout(f, 0)); setTimeout(f, 150); setTimeout(() => { if (!window.cuzdanAcik && window.caches) caches.keys().then((l) => l.forEach((k) => { if (k.startsWith('cuzdan-')) caches.delete(k); })); }, 15000); })();`);
const ozet = (t) => `'sha256-${createHash('sha256').update(t).digest('base64')}'`;
let s = oku(join(K, 'index.html'), 'utf8'), css = '';
s = s.replace(/<style>([\s\S]*?)<\/style>\n?/g, (_, c) => { css += c + '\n'; return ''; });
css = (await transform(css, {loader: 'css', minify: true, target: 'safari15.4', charset: 'utf8'})).code.trim();
// iPhone, uygulama ilk ekranını çizene kadar bu görüntüyü gösterir; yoksa boş (koyu modda siyah) ekran çıkar.
const BOY = JSON.parse(oku(join(K, 'acilis.json'), 'utf8')), gor = BOY.map(([g, y, k]) => `<link rel="apple-touch-startup-image" media="screen and (device-width:${g}px) and (device-height:${y}px) and (-webkit-device-pixel-ratio:${k}) and (orientation:portrait)" href="acilis/${g}x${y}x${k}.png">`).join('\n');
s = s.replace("script-src 'self'", `script-src 'self' ${ozet(tema)} ${ozet(yukleyici)}`)
  .replace('</head>', () => `<link rel="preload" as="script" href="app.js?v=${v}">\n${gor}\n<style>${css}</style>\n<script>${tema}</script>\n</head>`)
  .replace('<!--yukleyici-->', () => `<script>${yukleyici}</script>`);
if (/<script src|<!--yuk/.test(s) || !s.includes(yukleyici)) throw new Error('sayfa beklenen biçimde değil');
yaz(join(kok, 'index.html'), s); console.log(`app.js ${oku(join(kok, 'app.js')).length}, index.html ${s.length}, sürüm ${v}`);
