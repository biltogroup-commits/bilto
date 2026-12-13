// Meldt alle pagina's uit de live sitemap aan bij IndexNow (Bing, Yandex,
// Seznam, Naver …), zodat zij nieuwe en gewijzigde pagina's snel ophalen.
// Draaien na een deploy die live staat: `npm run indexnow`.
// De sleutel is geen geheim: zoekmachines controleren hem via het bestand
// public/<sleutel>.txt op de site zelf.
const site = 'https://www.bilto-group.be';
const key = '6bccdd0b7315e4e7e2a0cf86a8a84ac8';

const sitemap = await (await fetch(`${site}/sitemap-0.xml`)).text();
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (urlList.length === 0) throw new Error('Geen URLs gevonden in de sitemap');

const check = await fetch(`${site}/${key}.txt`);
if (!check.ok || (await check.text()).trim() !== key) {
  throw new Error(`Sleutelbestand ${site}/${key}.txt staat nog niet live — eerst deployen`);
}

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(site).host, key, keyLocation: `${site}/${key}.txt`, urlList }),
});
console.log(`[indexnow] ${urlList.length} URLs → HTTP ${res.status} ${res.statusText}`);
if (!res.ok && res.status !== 202) process.exit(1);
