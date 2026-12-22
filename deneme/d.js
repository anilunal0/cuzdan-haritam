(async () => { const o = [];
for (const u of ['https://static.altinkaynak.com/public/Gold', 'https://static.altinkaynak.com/public/Currency', 'https://finans.truncgil.com/v4/today.json', 'https://finans.truncgil.com/api/v1/rates', 'https://api.gramhane.com/v1/prices.json'])
  for (let i = 0; i < (u.includes('v4') ? 6 : 1); i++) { const t = performance.now(); try { const r = await fetch(u, {cache: 'no-store', credentials: 'omit'}); const x = await r.text(); o.push(`${r.status} ${Math.round(performance.now() - t)}ms ${u} ${x.slice(0, 160)}`); } catch (e) { o.push(`HATA ${Math.round(performance.now() - t)}ms ${u} ${e.message}`); } document.querySelector('#o').textContent = o.join('\n'); }
document.title = 'bitti'; })();
