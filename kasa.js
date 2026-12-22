// Şifreli kasa: PDF'ler bu cihazda AES-256-GCM ile şifrelenir, GitHub'a yalnızca şifreli hali gider.
// Anahtar üç parçadan türetilir: parola + PIN + rastgele üretilen anahtar kodu (120 bit).
(() => {
  'use strict';
  const YER = 'cuzdan-kasa', API = 'https://api.github.com/repos/', TUR = 600000;
  const ALFA = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // 32 harf: I, O, 0, 1 yok
  const ye = new TextEncoder(), yd = new TextDecoder();
  const rast = (n) => crypto.getRandomValues(new Uint8Array(n));
  const b64 = (u) => { let s = ''; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode(...u.subarray(i, i + 32768)); return btoa(s); };
  const cozB64 = (t) => Uint8Array.from(atob(t.replace(/\s/g, '')), (c) => c.charCodeAt(0));
  const hata = (kod, mesaj) => Object.assign(new Error(mesaj), {kod});

  const oku = () => { try { return JSON.parse(localStorage.getItem(YER)) || {}; } catch { return {}; } };
  const yaz = (o) => localStorage.setItem(YER, JSON.stringify(o));
  let anahtar = null, jeton = null; // yalnız bellekte, kilitlenince silinir

  const kodUret = () => Array.from(rast(24), (b) => ALFA[b & 31]).join('').replace(/(.{4})(?=.)/g, '$1-');
  const kodDuz = (k) => k.toUpperCase().replace(/[^A-Z0-9]/g, '');
  async function turet({parola, pin, kod}, tuz, tur) {
    const ham = ye.encode(JSON.stringify([parola.normalize('NFC'), pin, kodDuz(kod)]));
    const k = await crypto.subtle.importKey('raw', ham, 'PBKDF2', false, ['deriveKey']);
    return crypto.subtle.deriveKey({name: 'PBKDF2', hash: 'SHA-256', salt: tuz, iterations: tur}, k, {name: 'AES-GCM', length: 256}, false, ['encrypt', 'decrypt']);
  }
  // Çıktı: 12 bayt iv + şifreli metin. Etiket, dosyaların yer değiştirmesini de yakalar.
  async function sifrele(k, veri, etiket) {
    const iv = rast(12), c = new Uint8Array(await crypto.subtle.encrypt({name: 'AES-GCM', iv, additionalData: ye.encode(etiket)}, k, veri));
    const o = new Uint8Array(12 + c.length); o.set(iv); o.set(c, 12); return o;
  }
  const ac = async (k, veri, etiket) => new Uint8Array(await crypto.subtle.decrypt({name: 'AES-GCM', iv: veri.subarray(0, 12), additionalData: ye.encode(etiket)}, k, veri.subarray(12)));
  const dekAl = (ham) => crypto.subtle.importKey('raw', ham, 'AES-GCM', false, ['encrypt', 'decrypt']);

  // ---------- GitHub ----------
  async function istek(yol, o = {}, j = jeton, depo = oku().depo) {
    let r;
    try { r = await fetch(API + depo + yol, {method: o.method || 'GET', body: o.body, cache: 'no-store', headers: {Authorization: 'Bearer ' + j, Accept: o.ham ? 'application/vnd.github.raw+json' : 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28'}}); }
    catch { throw hata('ag', 'GitHub’a ulaşılamadı. İnternetini kontrol et.'); }
    if (r.ok) return r;
    if (r.status === 404 && o.yoksa) return null;
    if (r.status === 401) throw hata('jeton', 'GitHub erişim anahtarı geçersiz ya da süresi dolmuş.');
    if (r.status === 403) throw hata('izin', 'GitHub izin vermedi. Erişim anahtarında Contents izni “Read and write” olmalı.');
    if (r.status === 404) throw hata('yok', 'Depo bulunamadı. Adını ve erişim anahtarının bu depoyu gördüğünü kontrol et.');
    if (r.status === 409 || r.status === 422) throw hata('cakisma', 'Kasa aynı anda başka yerden değişti. Yeniden dene.');
    throw hata('github', `GitHub hata verdi (${r.status}). Biraz sonra yeniden dene.`);
  }
  const al = async (yol, j, depo) => { const r = await istek('/contents/' + yol, {ham: true, yoksa: true}, j, depo); return r && new Uint8Array(await r.arrayBuffer()); };
  const sha = async (yol) => { const r = await istek('/contents/' + yol, {yoksa: true}); return r ? (await r.json()).sha : undefined; };
  const koy = async (yol, veri, eski, j, depo) => { await istek('/contents/' + yol, {method: 'PUT', body: JSON.stringify({message: 'kasa', content: b64(veri), ...(eski ? {sha: eski} : {})})}, j, depo); };

  async function depoDenetle(depo, j) {
    if (!/^[\w.-]+\/[\w.-]+$/.test(depo)) throw hata('ad', 'Depo adını kullanıcı/depo biçiminde yaz.');
    const d = await (await istek('', {}, j, depo)).json();
    if (d.private !== true) throw hata('acik', 'Bu depo herkese açık. Kasa için Private bir depo gerekiyor.');
    const v = await al('kasa.json', j, depo);
    return {kasa: v ? JSON.parse(yd.decode(v)) : null};
  }
  async function kur(depo, j, uclu, hatirla) {
    const tuz = rast(16), ham = rast(32), kek = await turet(uclu, tuz, TUR);
    const kasa = {v: 1, tur: TUR, tuz: b64(tuz), dek: b64(await sifrele(kek, ham, 'dek'))};
    await koy('kasa.json', ye.encode(JSON.stringify(kasa)), undefined, j, depo);
    await ozel(depo, j, kasa, ham, uclu.kod, hatirla);
  }
  async function ozel(depo, j, kasa, ham, kod, hatirla) {
    anahtar = await dekAl(ham); jeton = j;
    yaz({depo, kasa, jeton: b64(await sifrele(anahtar, ye.encode(j), 'jeton')), kod: hatirla ? kod : null}); ellendi();
  }
  // yeni: bu cihaz ilk kez bağlanıyorsa {depo, jeton, kasa}
  async function kilitAc(uclu, hatirla, yeni) {
    const y = oku(), kasa = yeni ? yeni.kasa : y.kasa; let ham;
    try { ham = await ac(await turet(uclu, cozB64(kasa.tuz), kasa.tur), cozB64(kasa.dek), 'dek'); }
    catch { throw hata('yanlis', 'Açılmadı. Parola, PIN ya da anahtar kodundan en az biri yanlış.'); }
    if (yeni) { await ozel(yeni.depo, yeni.jeton, kasa, ham, uclu.kod, hatirla); return; }
    anahtar = await dekAl(ham); jeton = yd.decode(await ac(anahtar, cozB64(y.jeton), 'jeton'));
    yaz({...y, kod: hatirla ? uclu.kod : null}); ellendi();
  }
  async function jetonYenile(j) {
    const y = oku(); await depoDenetle(y.depo, j); jeton = j;
    yaz({...y, jeton: b64(await sifrele(anahtar, ye.encode(j), 'jeton'))});
  }
  const acikMi = () => { if (!anahtar) throw hata('kilitli', 'Kasa kilitli.'); ellendi(); };

  // ---------- İçerik ----------
  // Dosya adları rastgeledir; hangi ay olduğu yalnız şifreli dizinde yazar.
  async function liste() {
    acikMi(); const v = await al('dizin.kasa');
    return v ? JSON.parse(yd.decode(await ac(anahtar, v, 'dizin'))) : [];
  }
  async function dizinDegis(f) {
    for (let i = 0; ; i++) {
      const s = await sha('dizin.kasa'), l = f(s ? await liste() : []);
      try { await koy('dizin.kasa', await sifrele(anahtar, ye.encode(JSON.stringify(l)), 'dizin'), s); return l; }
      catch (e) { if (e.kod !== 'cakisma' || i > 2) throw e; }
    }
  }
  async function ekle(veri, bilgi) {
    acikMi(); const oz = b64(new Uint8Array(await crypto.subtle.digest('SHA-256', veri)));
    if ((await liste()).some((x) => x.oz === oz)) return false;
    const id = Array.from(rast(16), (b) => b.toString(16).padStart(2, '0')).join('');
    await koy(`dosya/${id}.kasa`, await sifrele(anahtar, veri, id));
    await dizinDegis((l) => [...l.filter((x) => x.id !== id), {...bilgi, id, oz, boy: veri.length, eklendi: new Date().toISOString()}]);
    return true;
  }
  async function getir(id) {
    acikMi(); const v = await al(`dosya/${id}.kasa`); if (!v) throw hata('yok', 'Dosya kasada bulunamadı.');
    try { return await ac(anahtar, v, id); } catch { throw hata('bozuk', 'Dosya bozulmuş ya da değiştirilmiş, açılmadı.'); }
  }
  async function sil(id) {
    acikMi(); const l = await dizinDegis((x) => x.filter((y) => y.id !== id)), s = await sha(`dosya/${id}.kasa`);
    if (s) await istek(`/contents/dosya/${id}.kasa`, {method: 'DELETE', body: JSON.stringify({message: 'kasa', sha: s})});
    return l;
  }

  // ---------- Kendiliğinden kilit ----------
  let son = 0; const ellendi = () => { son = Date.now(); };
  const kilitle = () => { anahtar = null; jeton = null; };
  setInterval(() => { if (anahtar && Date.now() - son > 5 * 60000) { kilitle(); dispatchEvent(new Event('kasa-kilit')); } }, 5000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden && anahtar && Date.now() - son > 2 * 60000) { kilitle(); dispatchEvent(new Event('kasa-kilit')); } });

  window.Kasa = {kurulu: () => !!oku().kasa, acik: () => !!anahtar, kayitliKod: () => oku().kod || '', depo: () => oku().depo || '', kodUret, kodDuz, depoDenetle, kur, kilitAc, jetonYenile, liste, ekle, getir, sil, kilitle, unut: () => { kilitle(); localStorage.removeItem(YER); }};
})();
