// Baixa as logos das marcas na hora do build do Netlify e salva em /logos
import { mkdir, writeFile } from 'node:fs/promises';

const WIKI = f => `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(f)}?width=600`;
const LOGOS = {
  'absolut': WIKI('Absolut Vodka logo.svg'),
  'ballantines': WIKI("Ballantine's logo.svg"),
  'beefeater': 'https://theabsolutcompany.com/wp-content/uploads/2025/03/fa2609b8-035f-4c43-9298-24be95caef8b-1.png',
  'budweiser': WIKI('Budweiser Anheuser-Busch logo.svg'),
  'clear': WIKI('Clear-logo.svg'),
  'diageo': WIKI('Diageo - logo, black (United Kingdom, 1997).svg'),
  'gwm': WIKI('Great Wall Motor 2025 logo.png'),
  'havaianas': WIKI('Logotipo da Havaianas.svg'),
  'heineken': WIKI('Heineken Logo.svg'),
  'itaipava': WIKI('Itaipava-logo.gif'),
  'johnnie-walker': WIKI('Johnnie Walker wordmark.svg'),
  'mastercard': WIKI('Mastercard 2019 logo.svg'),
  'mercado-livre': WIKI('Mercado Livre wordmark (Portuguese version).svg'),
  'nestle': WIKI('Nestle textlogo black.svg'),
  'ng-cash': WIKI('Logotipo da NG.CASH.svg'),
  'on': WIKI('On Holding AG Logo.png'),
  'petra': 'https://images.seeklogo.com/logo-png/36/1/cerveja-petra-origem-logo-png_seeklogo-368936.png',
  'prime-video': WIKI('Prime Video logo (2024).svg'),
  'rider': 'https://www.rider.com.br/file/v5141175724686197759/general/b2bgn_rider.png',
  'sadia': WIKI('Logo-sadia.svg'),
  'spaten': WIKI('Spaten logo.svg'),
  'spotify': WIKI('Black Spotify logo with text.svg'),
  'swift': 'https://raichu-uploads.s3.amazonaws.com/logo_swift-mercado-da-carne_X0b1yq.png',
  'technics': WIKI('Technics logo.svg'),
  'tnt': WIKI('TNT Logo 2016.svg'),
};

await mkdir('logos', { recursive: true });
const ok = [];
for (const [name, url] of Object.entries(LOGOS)) {
  try {
    const r = await fetch(url, { headers: { 'User-Agent': 'portfolio-site-build/1.0' }, redirect: 'follow' });
    if (!r.ok) throw new Error(r.status);
    const type = r.headers.get('content-type') || '';
    const ext = type.includes('webp') ? 'webp' : type.includes('gif') ? 'gif' : type.includes('jpeg') ? 'jpg' : 'png';
    await writeFile(`logos/${name}.${ext}`, Buffer.from(await r.arrayBuffer()));
    ok.push({ name, file: `logos/${name}.${ext}` });
    console.log('ok', name);
  } catch (e) {
    console.log('falhou', name, e.message);
  }
}
await writeFile('logos/logos.json', JSON.stringify(ok));
console.log(`${ok.length}/${Object.keys(LOGOS).length} logos`);
