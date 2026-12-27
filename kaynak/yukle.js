// Kolay ekleme: ekran görüntüsü, kopyalanan görüntü ya da metin, tek satırlık yazı, sabit ödemeler ve ilk kurulum.
window.Yukle = (c) => {
  'use strict';
  const {h, ik, IK, $, D, G, KAT, ad, sim, renk, fis, tl, ham, gunAd, ayAd, ekleAy, bugun, yerel, bankaSimge, Ekstre, BKOD, ayarlar, kaydet, kategoriYaz, pencere, kapat, ciz, tost, sor, para, hataP, goster, ayarAc, ekleAc, yukleForm, kartDonem, kural, tahmin, kartSatirlari, hamEl, sabitler, topluSil} = c, O = window.Goruntu;
  const IKN = {gor: 'M4 7a2 2 0 0 1 2-2h2l1.500-2h5L16 5h2a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7zM12 9a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7z', pano: 'M9 4h6v3H9V4zM9 5H6v15h12V5h-3M9 12h6M9 16h4', uyari: 'M12 4l9 16H3L12 4zM12 10v4M12 17h.01'};
  const iki = (l, secili, sec, ad_) => { const k = h('div', {class: 'hap duz iki', role: 'group', 'aria-label': ad_}, l.map(([d, a]) => h('button', {type: 'button', 'aria-pressed': String(d === secili), onclick: (e) => { k.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === e.currentTarget))); sec(d); }}, a))); return k; };
  const bilinenler = () => O.bil([...new Set([...kartSatirlari().map((x) => x.firma), ...hamEl().map((x) => x.firma)])]);
  // Kullanıcının kuralı, ardından benzer işyerlerinden öğrenilen kategori geçerlidir.
  const kat_ = (x) => { const t = kural().get(x.firma) || tahmin({ham: x.firma, firma: x.firma, kat: 'belirsiz'}); return t !== 'belirsiz' ? t : x.kat || 'belirsiz'; };

  // ---------- Hızlı ekleme ----------
  function hizliForm() {
    const kap = h('div', {class: 'bol', st: {gap: '18px'}}); let odeme = yerel.al('odemeT') === 'nakit' ? 'nakit' : 'kart';
    const od = iki([['kart', 'Kartla ödendi'], ['nakit', 'Nakit']], odeme, (x) => { odeme = x; yerel.yaz('odemeT', x); }, 'Ödeme türü'), on = h('div', {class: 'hzo', role: 'status'}), gir = h('input', {id: 'hYaz', autocomplete: 'off', autocapitalize: 'words', enterkeyhint: 'done', placeholder: 'Örn. Migros 450', 'aria-label': 'Harcamayı yazın, örneğin Migros 450', oninput: () => goz()}), dg = h('button', {class: 'dug', type: 'submit', disabled: true}, 'Ekle');
    const coz = () => O.hizli(gir.value).map((x) => { const gn = /(^|\s)(havale|eft|g[oö]nder\p{L}*|yollad\p{L}*)(?=\s|$)/iu.test(x.ham) && window.Hesap.gonderim({cins: 'transfer', acik: 'havale ' + x.ham.replace(/[’']\p{L}+/gu, '')}), t = gn && !/^Adı okunamayan/.test(gn.ad); return {...x, ...(t ? {firma: gn.ad} : {}), kat: t ? kural().get(gn.ad) || 'gonderim' : x.firma ? kat_(x) : 'belirsiz'}; });
    function goz() { const l = gir.value.trim() ? coz() : []; dg.disabled = !l.length || l.some((x) => !x.tutar || !x.firma); on.hidden = !l.length; od.hidden = l.every((x) => x.kat === 'gonderim'); on.replaceChildren(...l.map((x) => x.tutar && x.firma ? h('span', {class: 'hzs'}, fis(x.kat), h('span', {}, h('b', {}, x.firma), h('span', {class: 'mut kk'}, `${ad(x.kat)}, ${x.tarih === bugun() ? 'bugün' : gunAd(x.tarih)}`)), h('b', {}, `${ham(x.tutar, x.tutar % 1 ? 2 : 0)} TL`)) : h('span', {class: 'mut kk'}, x.tutar ? 'İşyerini de yazın.' : `“${x.ham}” için tutarı da yazın.`))); }
    const dosya = h('input', {type: 'file', accept: 'image/*,application/pdf,.pdf,.xlsx,.xls,.csv,text/csv,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', multiple: true, 'aria-label': 'Dosya veya fotoğraf seçin', onchange: () => dosyalar([...dosya.files])});
    const git = (ikon, a, b, f) => h('button', {class: 'ayr', type: 'button', onclick: f}, h('i', {class: 'ai'}, ik(ikon)), h('span', {}, a, h('small', {}, b)), h('span', {class: 'dgr'}), ik(IK.sag));
    bilinenler(); goz();
    kap.append(
      h('div', {class: 'yuk'}, h('span', {class: 'fis'}, ik(IK.yukle)), h('b', {}, 'Dosya veya fotoğraf seçin'), h('span', {class: 'mut kk'}, 'Ekstre, hesap hareketleri ya da ekran görüntüsü'), dosya),
      h('form', {class: 'bol hzf', novalidate: true, onsubmit: async (e) => {
        e.preventDefault(); const l = coz(); if (dg.disabled || !l.length) return; dg.disabled = true;
        const id = await yaz(l.map((x) => ({tip: 'el', tarih: x.tarih, firma: x.firma, kat: x.kat, tutar: x.tutar, not: '', ...(odeme === 'kart' && x.kat !== 'gonderim' ? {kart: '?'} : {})})));
        gir.value = ''; goz(); if (id) tost(l.length > 1 ? `${l.length} harcama eklendi.` : `${l[0].firma}, ${ham(l[0].tutar, l[0].tutar % 1 ? 2 : 0)} TL eklendi.`, () => geriAl(id));
      }}, h('h3', {}, 'Ya da yazın'), h('div', {class: 'hzg al'}, gir, dg), on, od),
      h('div', {class: 'grp ayt'}, h('div', {}, git(IK.kalem, 'Harcama', 'Tarih ve kategori seçerek ekleyin', () => ekleAc('el')), git(IK.belge, 'Kredi', 'Taksitlerinizi takip edin', () => ekleAc('kredi')), git(IKN.pano, 'Yapıştır', 'Kopyaladığınız görüntü ya da metin', panodan))));
    kap.addEventListener('paste', (e) => { const f = [...(e.clipboardData.files || [])].filter((x) => x.type.startsWith('image/')), t = e.clipboardData.getData('text/plain'); if (f.length) { e.preventDefault(); gorseller(f); } else if (/\n/.test(t.trim())) { e.preventDefault(); metinden(t); } });
    return kap;
  }
  const yaz = async (l) => { const n = Date.now().toString(36), id = []; for (const [i, x] of l.entries()) { const k = `el-${n}-${i}`; if (!await kaydet(k, x, true)) { for (const y of id) await kaydet(y, null, true); ciz(); return null; } id.push(k); } G.ay = c.sonDonem(id) || G.ay; ciz(); return id; };
  const geriAl = async (id) => { for (const k of id) await kaydet(k, null, true); ciz(); };
  function dosyalar(l) {
    if (!l.length) return; const res = l.filter((f) => /^image\//.test(f.type) || !f.type && /\.(jpe?g|png|heic|heif|webp|gif)$/i.test(f.name)), blg = l.filter((f) => !res.includes(f)); if (!blg.length) { gorseller(res); return; }
    // İkisi birlikte seçilirse önce belgeler, kaydedilince fotoğraflar açılır.
    const f = yukleForm(); f.bas = h('h2', {}, 'Dosya okunuyor'); if (res.length) f.sonra = () => gorseller(res); pencere([f.bas], f, null, () => ekleAc()); f.oku(blg);
  }
  async function panodan() {
    let l = null; try { l = await navigator.clipboard.read(); } catch { /* aşağıda metin denenir */ }
    try {
      if (l) { const f = []; for (const x of l) { const t = x.types.find((y) => y.startsWith('image/')); if (t) f.push(await x.getType(t)); } if (f.length) { gorseller(f); return; } for (const x of l) if (x.types.includes('text/plain')) { metinden(await (await x.getType('text/plain')).text()); return; } }
      else { const t = await navigator.clipboard.readText(); if (t) { metinden(t); return; } }
    } catch { /* izin verilmedi */ } tost(l ? 'Kopyalanmış görüntü ya da metin bulunamadı.' : 'Panoya erişilemedi. Görüntüyü yukarıdan seçin.');
  }
  function metinden(m) { bilinenler(); let l = O.metin(m); if (!l.length) l = O.hizli(m).filter((x) => x.tutar && x.firma).map((x) => ({...x, yon: -1, tur: 'alis', kon: {}})); if (!l.length) { tost('Metinde harcama bulunamadı.'); return; } onay([l], {kaynak: null}); }

  // ---------- Görüntüleri okuma ----------
  async function gorseller(l) {
    l = l.slice(0, 15); let dur = false; const cu = h('i'), yz = h('b', {role: 'status'}, 'Okuyucu hazırlanıyor'), alt = h('p', {class: 'mut kk'}, 'İlk kullanımda biraz sürebilir.'), oc = h('div', {class: 'oku'}, cu);
    pencere([h('h2', {}, 'Görüntüler okunuyor')], h('div', {class: 'bol okg'}, h('i', {class: 'okt', 'aria-hidden': 'true'}, h('u', {}), h('u', {}), h('u', {}), h('u', {})), yz, oc, alt, h('button', {class: 'dug sa', type: 'button', onclick: () => { dur = true; O.kapat(); ekleAc(); }}, 'Vazgeç')));
    const kap = $('#dlg .okg'), acik = () => !dur && kap.isConnected && $('#dlg').open, son = [], hata = []; let kaynak = null;
    try {
      bilinenler(); await O.hazirla(); if (!acik()) { O.kapat(); return; }
      for (const [i, f] of l.entries()) {
        yz.textContent = l.length > 1 ? `${i + 1} / ${l.length} görüntü okunuyor` : 'Harcamalar okunuyor'; alt.textContent = 'Tutarlar kontrol ediliyor.';
        try { const s = await O.gorsel(f, (p) => { cu.style.width = (i + p) / l.length * 100 + '%'; }); if (s.l.length) son.push(s.l); else hata.push(i + 1); kaynak = kaynak || s.kaynak; } catch (e) { if (!acik()) return; hata.push(i + 1); }
        if (!acik()) { O.kapat(); return; }
      }
    } catch { if (acik()) { kap.replaceChildren(h('p', {role: 'alert', st: {color: 'var(--bad)'}}, 'Görsel okuyucu indirilemedi. İnternet bağlantınızı denetleyip yeniden deneyin.'), h('button', {class: 'dug', onclick: () => gorseller(l)}, 'Yeniden dene'), h('button', {class: 'dug sa', onclick: () => ekleAc()}, 'Geri dön')); } return; }
    O.kapat(); // okuyucunun kullandığı bellek hemen bırakılır
    if (!son.length) { kap.replaceChildren(h('p', {role: 'alert'}, h('b', {}, 'Görüntüde harcama bulunamadı.'), h('br'), 'Tarih ve tutarların göründüğü bir görüntü seçin.'), h('button', {class: 'dug', onclick: () => ekleAc()}, 'Başka görüntü seçin')); return; }
    onay(son, {kaynak, not: hata.length ? `${hata.join(', ')}. görüntüde harcama bulunamadı.` : ''});
  }

  // ---------- Onay ekranı ----------
  const NEDEN = {gelen: 'Hesaba gelen para', odeme: 'Kart borcu ödemesi', transfer: 'Kendi hesaplarınız arası', iade: 'İade, harcamadan düşülür'};
  function onay(listeler, o) {
    const {l, tekrar} = O.birlestir(listeler), eski = [...kartSatirlari().map((x) => ({tarih: x.tarih, tutar: x.tutar, firma: x.firma})), ...hamEl().map((x) => ({tarih: x.tarih, tutar: x.tutar, firma: x.firma}))];
    let banka = yerel.al('sonBanka') || 'isbank', tur = o.kaynak || (yerel.al('sonTur') === 'hesap' ? 'hesap' : 'kart'); if (!Ekstre.BANKA[banka]) banka = 'isbank';
    const L = l.map((x, i) => {
      const y = {...x, i, oto: null, kat: x.kat}; if (x.tutar != null && x.tur === 'iade') y.tutar = -Math.abs(x.tutar); const gn = x.tur === 'transfer' && !/v[iİ]rman/i.test(x.ham || '') && x.tutar > 0 && window.Hesap.gonderim({cins: 'transfer', acik: x.ham || x.firma}); if (gn) { y.firma = gn.ad; y.kat = y.oto = kural().get(gn.ad) || 'gonderim'; } else y.kat = y.oto = kat_(x); if (!y.tarih) { y.tarih = bugun(); y.kon.tarih = true; }
      const e = x.tutar != null ? eski.findIndex((q) => O.ayni({...q, kon: null}, {tutar: y.tutar, tarih: y.tarih, firma: y.firma, kon: null})) : -1; if (e >= 0) { eski.splice(e, 1); y.neden = 'Zaten kayıtlı'; } else if (NEDEN[x.tur] && !gn) y.neden = NEDEN[x.tur];
      y.sec = !(y.neden && x.tur !== 'iade') && e < 0 && y.tutar != null; const kn = [y.tutar == null ? 'tutar okunamadı' : x.kon.tutar && 'tutar', x.kon.tarih && 'tarih', x.kon.ad && 'işyeri'].filter(Boolean); if (e < 0 && !(y.neden && x.tur !== 'iade') && kn.length) { y.uyari = y.tutar == null ? 'Tutar okunamadı, yazın' : x.kon.tutar ? 'Tutar doğru mu? Doğruysa işaretleyin' : `Kontrol edin: ${kn.join(', ')}`; if (x.kon.tutar) y.sec = false; } return y;
    });
    const uy = L.filter((x) => x.uyari), iyi = L.filter((x) => !x.uyari && x.sec), dis = L.filter((x) => !x.uyari && !x.sec), ozet = h('div', {class: 'ono'}), dg = h('button', {class: 'dug yap', type: 'button', onclick: kaydetHepsi});
    const topla = () => { const s = L.filter((x) => x.sec && x.tutar), t = s.reduce((a, x) => a + x.tutar, 0), bk = uy.filter((x) => !x.sec && x.uyari).length; ozet.replaceChildren(...[h('strong', {}, `${ham(t, 2)} TL`), h('span', {class: 'mut kk'}, `${s.length} harcama seçili${tekrar ? `, ${tekrar} tekrar ayıklandı` : ''}`), bk > 0 && h('span', {class: 'gun_'}, `${bk} harcama onayınızı bekliyor`)].filter(Boolean)); dg.disabled = !s.length || s.some((x) => !x.firma || !x.tarih); dg.replaceChildren(ik(IK.tamam), s.length ? `${s.length} harcamayı kaydet` : 'Harcama seçin'); };
    function satir(x) {
      const kut = h('div', {class: 'grs'}); let acik = false;
      const ciz_ = () => {
        kut.className = 'grs' + (x.sec ? '' : ' yok') + (x.uyari ? ' uy_' : '');
        kut.replaceChildren(...[h('button', {type: 'button', class: 'gtk', role: 'checkbox', 'aria-checked': String(x.sec), 'aria-label': `${x.firma}, ${x.tutar == null ? 'tutar yok' : ham(x.tutar, 2) + ' TL'}`, onclick: () => { if (x.tutar == null) { acik = true; ciz_(); return; } x.sec = !x.sec; if (x.sec) x.uyari = ''; ciz_(); topla(); }}, ik(IK.tamam)),
          h('button', {type: 'button', class: 'gan', 'aria-expanded': String(acik), onclick: () => { acik = !acik; ciz_(); }}, fis(x.kat), h('span', {}, h('b', {}, x.firma || 'İşyeri adı yok'), h('span', {class: 'mut kk'}, `${gunAd(x.tarih)}, ${ad(x.kat)}${x.taksit ? `, ${x.taksit[0]}/${x.taksit[1]} taksit` : ''}`), x.uyari ? h('span', {class: 'gun_'}, x.uyari) : x.neden && h('span', {class: 'mut kk'}, x.neden)), h('b', {class: 'gtu'}, x.tutar == null ? '?' : ham(x.tutar, 2))),
          x.uyari && x.kirp && h('img', {class: 'gkr', src: x.kirp, alt: 'Görüntüdeki satır'}),
          acik && duzen(x, () => { acik = false; ciz_(); topla(); })].filter(Boolean));
      };
      ciz_(); return kut;
    }
    function duzen(x, bit) {
      const a = h('input', {value: x.firma, autocomplete: 'off', placeholder: 'İşyeri'}), t = h('input', {inputmode: 'decimal', value: x.tutar == null ? '' : ham(Math.abs(x.tutar), 2), placeholder: '0,00', autocomplete: 'off'}), d = h('input', {type: 'date', value: x.tarih, max: '2099-12-31', min: '2000-01-01'}), k = h('select', {}, Object.keys(KAT).filter((q) => q !== 'kredi').map((q) => h('option', {value: q, selected: q === x.kat}, ad(q)))), e = hataP();
      a.oninput = () => { if (x.katE) return; const y = kat_({firma: a.value.trim(), kat: window.Sinif.bul(a.value.trim() || '?')[1]}); k.value = y; }; k.onchange = () => { x.katE = true; };
      return h('form', {class: 'gdz', novalidate: true, onsubmit: (ev) => { ev.preventDefault(); const n = para(t.value); if (goster(e, !a.value.trim() ? 'İşyeri adını girin.' : !n ? 'Tutar girin.' : !d.value ? 'Tarih seçin.' : '')) return; Object.assign(x, {firma: a.value.trim(), tutar: x.tur === 'iade' ? -n : n, tarih: d.value, kat: k.value, uyari: '', sec: true}); bit(); }},
        h('label', {class: 'al'}, 'İşyeri', a), h('div', {class: 'gd2'}, h('label', {class: 'al'}, 'Tutar (TL)', t), h('label', {class: 'al'}, 'Tarih', d)), h('label', {class: 'al'}, 'Kategori', k), e, h('button', {class: 'dug sa'}, ik(IK.tamam), 'Tamam'));
    }
    async function kaydetHepsi() {
      const s = L.filter((x) => x.sec && x.tutar); if (!s.length) return; dg.disabled = true; yerel.yaz('sonBanka', banka); yerel.yaz('sonTur', tur); const bu = kartDonem(bugun());
      const id = await yaz(s.map((x) => { const eskiT = tur === 'kart' && x.taksit && kartDonem(x.tarih) < bu; return {tip: 'el', tarih: x.tarih, firma: x.firma, kat: x.kat, tutar: x.tutar, not: '', gor: true, ...(tur === 'kart' ? {kart: banka} : {hesap: banka}), ...(x.taksit ? {taksit: x.taksit} : {}), ...(eskiT ? {donem: bu} : {})}; }));
      if (!id) { dg.disabled = false; return; } const kr = new Map(); s.forEach((x) => { if (x.katE && x.kat !== x.oto) kr.set(x.firma, x.kat); }); for (const [f, k] of kr) kategoriYaz(f, k);
      G.kat = null; G.gun = null; G.mod = 'harcama'; G.sekme = 'ozet'; kapat(); ciz(true); scrollTo(0, 0); tost(`${id.length} harcama kaydedildi.`, () => geriAl(id));
    }
    const sc = h('select', {'aria-label': 'Banka', onchange: () => { banka = sc.value; }}, BKOD.map((k) => h('option', {value: k, selected: k === banka}, Ekstre.BANKA[k][0])));
    const blk = (b, z) => z.length > 0 && h('section', {class: 'bol'}, h('h3', {}, b), h('div', {class: 'grl'}, z.map(satir))); topla();
    pencere([Bilgi(h('h2', {}, 'Okunan harcamalar'), 'Ekstresini sonradan yüklerseniz aynı harcamalar iki kez sayılmaz.'), h('span', {}, 'Düzeltmek için satıra dokunun')], [ozet, o.not && h('p', {class: 'kk', st: {color: 'var(--bad)'}}, o.not),
      h('div', {class: 'gkb_'}, h('label', {class: 'al'}, 'Banka', sc), h('div', {class: 'al'}, 'Kaynak', iki([['kart', 'Kart'], ['hesap', 'Hesap']], tur, (x) => { tur = x; }, 'Kaynak'))),
      blk('Kontrol edin', uy), blk(uy.length ? 'Diğer harcamalar' : 'Eklenecekler', iyi), dis.length > 0 && h('details', {class: 'dty', open: !uy.length && !iyi.length}, h('summary', {}, `Eklenmeyecek ${dis.length} işlem`), h('p', {class: 'mut kk'}, 'Zaten kayıtlı olanlar ve gelen paralar. İstediğinizi işaretleyin.'), h('div', {class: 'grl'}, dis.map(satir))),
      dg]);
  }

  // ---------- Sabit ödemeler ----------
  const acikS = () => sabitler().filter((x) => !x.bit || x.bit >= bugun().slice(0, 7));
  function sabitForm(k, geri) {
    const uy = hataP(), a = h('input', {id: 'sAd', autocomplete: 'off', placeholder: 'Örn. Kira', value: k ? k.ad : ''}), t = h('input', {class: 'byk', id: 'sTutar', inputmode: 'decimal', autocomplete: 'off', placeholder: '0', value: k ? ham(k.tutar, k.tutar % 1 ? 2 : 0) : ''}), g = h('input', {id: 'sGun', inputmode: 'numeric', autocomplete: 'off', placeholder: '1', value: k ? k.gun : ''}); let kt = k ? k.kat : null;
    const s = h('select', {id: 'sKat', onchange: () => { kt = s.value; }}, Object.keys(KAT).filter((q) => !['kredi', 'belirsiz'].includes(q)).map((q) => h('option', {value: q, selected: q === (kt || 'fatura')}, ad(q)))); a.oninput = () => { if (kt) return; const y = window.Sinif.bul(a.value.trim() || '?')[1]; s.value = y === 'belirsiz' ? 'fatura' : y; };
    return h('form', {class: 'bol', st: {gap: '16px'}, novalidate: true, onsubmit: async (e) => {
      e.preventDefault(); const n = para(t.value), gn = g.value.trim() ? +g.value : 1, bu = bugun().slice(0, 7); if (goster(uy, !a.value.trim() ? 'Ödemenin adını girin.' : !n ? 'Aylık tutarı girin.' : !(gn >= 1 && gn <= 31) ? 'Ödeme gününü 1 ile 31 arasında girin.' : '')) return;
      const y = {tip: 'sabit', ad: a.value.trim(), kat: s.value, tutar: n, gun: gn, bas: k ? k.bas : bu};
      // Tutar değişirse geçmiş aylar eski tutarıyla kalır.
      if (k && k.tutar !== n && k.bas < bu) { const {belge, ...es} = k; await kaydet(belge, {...es, bit: ekleAy(bu, -1)}); await kaydet('sb-' + Date.now().toString(36), {...y, bas: bu}); } else await kaydet(k ? k.belge : 'sb-' + Date.now().toString(36), y);
      sabitAc(geri); tost(k ? 'Sabit ödeme güncellendi.' : 'Sabit ödeme eklendi.');
    }}, h('label', {class: 'al'}, 'Adı', a), h('label', {class: 'al'}, 'Aylık tutar (TL)', t), h('label', {class: 'al'}, 'Ayın kaçında ödeniyor?', g), h('label', {class: 'al'}, 'Kategori', s), k && k.bas < bugun().slice(0, 7) && h('p', {class: 'mut kk'}, 'Yeni tutar bu aydan başlar, önceki aylar değişmez.'), uy, h('button', {class: 'dug'}, 'Kaydet'),
    k && h('button', {class: 'dug teh', type: 'button', onclick: async () => { const bu = bugun().slice(0, 7); if (!await sor(`${k.ad} kaldırılsın mı?`, k.bas < bu ? 'Bu aydan başlayarak eklenmez. Önceki ayların kayıtları kalır.' : 'Kayıt tamamen silinir.', 'Kaldır')) return; const {belge, ...es} = k; await kaydet(belge, k.bas < bu ? {...es, bit: ekleAy(bu, -1)} : null); sabitAc(geri); tost('Sabit ödeme kaldırıldı.', () => kaydet(belge, es)); }}, ik(IK.cop), 'Kaldır'));
  }
  function sabitAc(geri = ayarAc) {
    const l = acikS(), don = () => sabitAc(geri), t = l.reduce((a, x) => a + x.tutar, 0);
    pencere([Bilgi(h('h2', {}, 'Sabit ödemeler'), 'Kira, aidat ve internet gibi her ay yinelenen ödemeler. Her aya kendiliğinden eklenir.'), l.length > 0 && h('span', {}, `Ayda toplam ${tl(t)} TL`)], [
      l.length > 0 && h('div', {}, l.map((x) => h('button', {class: 'sat', onclick: () => pencere([h('h2', {}, 'Sabit ödemeyi düzenle')], sabitForm(x, geri), null, don)}, fis(x.kat), h('span', {}, h('b', {}, x.ad), h('span', {class: 'mut kk'}, `Her ayın ${x.gun}. günü`)), h('span', {class: 'sag'}, h('b', {}, tl(x.tutar)), h('span', {class: 'mut kk'}, 'aylık'))))),
      h('p', {class: 'mut kk'}, 'Kart ekstrenizde görünenleri eklemeyin, iki kez sayılır.'), h('button', {class: 'dug', onclick: () => pencere([h('h2', {}, 'Sabit ödeme ekle')], sabitForm(null, geri), null, don)}, ik(IK.arti), 'Sabit ödeme ekle')], null, geri);
  }

  // ---------- İlk kurulum ----------
  function kurulum() {
    const g = h('input', {class: 'byk', id: 'kGelir', inputmode: 'numeric', autocomplete: 'off', placeholder: 'Örn. 50.000', value: ayarlar().maas ? ham(ayarlar().maas) : ''}), uy = hataP(), l = [['Kira', 'ev', 1], ['Aidat', 'ev', 1], ['İnternet', 'fatura', 15], ['Telefon', 'fatura', 15]].filter(([a]) => !acikS().some((x) => x.ad === a)).map(([a, k, n]) => ({a, k, n, i: h('input', {inputmode: 'decimal', autocomplete: 'off', placeholder: '0', 'aria-label': `${a}, aylık TL`})}));
    pencere([h('h2', {}, 'Ekstresiz başlayın'), h('span', {}, 'Boş bıraktıklarınız eklenmez')], h('form', {class: 'bol', st: {gap: '18px'}, novalidate: true, onsubmit: async (e) => {
      e.preventDefault(); const m = para(g.value), s = l.map((x) => ({...x, t: para(x.i.value)})).filter((x) => x.t); if (goster(uy, m || s.length ? '' : 'Gelirinizi ya da en az bir ödemeyi girin.')) return;
      if (m) await kaydet('ayarlar', {...ayarlar(), maas: m}); for (const [i, x] of s.entries()) await kaydet(`sb-${Date.now().toString(36)}-${i}`, {tip: 'sabit', ad: x.a, kat: x.k, tutar: x.t, gun: x.n, bas: bugun().slice(0, 7)});
      if (s.length) G.ay = bugun().slice(0, 7); ciz(true); ekleAc(); tost('Kaydedildi. Şimdi harcamalarınızı ekleyebilirsiniz.');
    }}, h('label', {class: 'al'}, 'Aylık geliriniz (TL)', g), h('div', {class: 'bol'}, h('h3', {}, 'Her ay ödedikleriniz'), h('div', {}, l.map((x) => h('label', {class: 'lims'}, fis(x.k), h('span', {}, x.a), x.i))), h('p', {class: 'mut kk'}, 'Kartınızdan çekilenleri yazmayın, iki kez sayılır.')), uy, h('button', {class: 'dug'}, 'Devam'), h('button', {class: 'dug sa', type: 'button', onclick: () => ekleAc()}, 'Bu adımı geç')));
  }
  return {hizliForm, dosyalar, gorseller, metinden, onay, sabitAc, kurulum, acikS, IKN};
};
