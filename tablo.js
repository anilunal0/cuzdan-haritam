// Excel dosyası (.xlsx) üretir ve dosyaları kullanıcının seçtiği yere kaydettirir. Her şey cihazda yapılır, sunucu yoktur.
window.Tablo = (() => {
  'use strict';
  const kod = new TextEncoder(), xml = (x) => String(x ?? '').replace(/[&<>"]/g, (a) => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'})[a]).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '');
  const CRC = Array.from({length: 256}, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
  const crc = (b) => { let c = 0xffffffff; for (const x of b) c = CRC[(c ^ x) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
  // Sıkıştırmasız zip: xlsx bir zip arşividir.
  function zip(l) {
    const p = [], m = []; let yer = 0; const d = new Date(), sa = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1), gu = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate();
    const bas = (n, w) => { const v = new DataView(new ArrayBuffer(n)); let i = 0; for (const [b, x] of w) { if (b === 2) v.setUint16(i, x, true); else v.setUint32(i, x, true); i += b; } return new Uint8Array(v.buffer); };
    for (const [ad, ic] of l) {
      const a = kod.encode(ad), b = kod.encode(ic), c = crc(b), ort = [[2, 20], [2, 0x800], [2, 0], [2, sa], [2, gu], [4, c], [4, b.length], [4, b.length], [2, a.length], [2, 0]];
      p.push(bas(30, [[4, 0x04034b50], ...ort]), a, b); m.push(bas(46, [[4, 0x02014b50], [2, 20], ...ort, [2, 0], [2, 0], [2, 0], [4, 0], [4, yer]]), a); yer += 30 + a.length + b.length;
    }
    const mb = m.reduce((t, x) => t + x.length, 0); return [...p, ...m, bas(22, [[4, 0x06054b50], [2, 0], [2, 0], [2, l.length], [2, l.length], [4, mb], [4, yer], [2, 0]])];
  }
  const harf = (i) => String.fromCharCode(65 + i), gunNo = (t) => Math.round((Date.UTC(+t.slice(0, 4), +t.slice(5, 7) - 1, +t.slice(8, 10)) - Date.UTC(1899, 11, 30)) / 864e5);
  // sayfalar: [{ad, basliklar, tur: ['m' metin | 't' tarih | 'p' para], en, satirlar}]
  function xlsx(sayfalar) {
    const hucre = (x, tur, r, c) => x == null || x === '' ? '' : tur === 't' ? `<c r="${harf(c)}${r}" s="2"><v>${gunNo(x)}</v></c>` : tur === 's' ? `<c r="${harf(c)}${r}"><v>${x}</v></c>` : tur === 'p' ? `<c r="${harf(c)}${r}" s="3"><v>${x}</v></c>` : `<c r="${harf(c)}${r}" t="inlineStr"><is><t xml:space="preserve">${xml(x)}</t></is></c>`;
    const say = (y) => `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>${y.en.map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`).join('')}</cols><sheetData><row r="1">${y.basliklar.map((b, c) => `<c r="${harf(c)}1" s="1" t="inlineStr"><is><t>${xml(b)}</t></is></c>`).join('')}</row>${y.satirlar.map((s, i) => `<row r="${i + 2}">${s.map((x, c) => hucre(x, y.tur[c], i + 2, c)).join('')}</row>`).join('')}</sheetData>${y.satirlar.length ? `<autoFilter ref="A1:${harf(y.basliklar.length - 1)}${y.satirlar.length + 1}"/>` : ''}</worksheet>`;
    const R = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships', B = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>', T = 'application/vnd.openxmlformats-officedocument.spreadsheetml.';
    return new Blob(zip([
      ['[Content_Types].xml', `${B}<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="${T}sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="${T}styles+xml"/>${sayfalar.map((_, i) => `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="${T}worksheet+xml"/>`).join('')}</Types>`],
      ['_rels/.rels', `${B}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="${R}/officeDocument" Target="xl/workbook.xml"/></Relationships>`],
      ['xl/workbook.xml', `${B}<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="${R}"><sheets>${sayfalar.map((y, i) => `<sheet name="${xml(y.ad)}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`).join('')}</sheets></workbook>`],
      ['xl/_rels/workbook.xml.rels', `${B}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${sayfalar.map((_, i) => `<Relationship Id="rId${i + 1}" Type="${R}/worksheet" Target="worksheets/sheet${i + 1}.xml"/>`).join('')}<Relationship Id="rId${sayfalar.length + 1}" Type="${R}/styles" Target="styles.xml"/></Relationships>`],
      ['xl/styles.xml', `${B}<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><numFmts count="1"><numFmt numFmtId="164" formatCode="dd\\.mm\\.yyyy"/></numFmts><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FFE7E9F2"/></patternFill></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="4"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1"/><xf numFmtId="164" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/><xf numFmtId="4" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`],
      ...sayfalar.map((y, i) => [`xl/worksheets/sheet${i + 1}.xml`, say(y)])
    ]), {type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
  }
  // Kayıt yeri: bilgisayarda klasör penceresi, telefonda paylaşım menüsü (iPhone'da "Dosyalar'a Kaydet"), ikisi de yoksa indirme.
  const dosya = (b, ad) => new File([b], ad, {type: b.type}), telefon = () => matchMedia('(pointer: coarse)').matches;
  const yolu = (b, ad) => { try { if (telefon() && navigator.canShare && navigator.canShare({files: [dosya(b, ad)]})) return 'paylas'; } catch { /* yok */ } return window.showSaveFilePicker ? 'sec' : 'indir'; };
  function indir(b, ad) { const u = URL.createObjectURL(b), a = document.createElement('a'); a.href = u; a.download = ad; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000); }
  // Sonuç: 'paylas' | 'sec' | 'indir', vazgeçilirse null
  async function ver(b, ad) {
    const y = yolu(b, ad);
    try {
      if (y === 'paylas') { await navigator.share({files: [dosya(b, ad)]}); return y; }
      if (y === 'sec') { const uz = ad.slice(ad.lastIndexOf('.')), k = await window.showSaveFilePicker({suggestedName: ad, types: [{description: 'Dosya', accept: {[b.type.split(';')[0]]: [uz]}}]}), w = await k.createWritable(); await w.write(b); await w.close(); return y; }
    } catch (e) { if (e && e.name === 'AbortError') return null; }
    indir(b, ad); return 'indir';
  }
  return {xlsx, ver, yolu};
})();
