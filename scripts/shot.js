// usage: node scripts/shot.js <path> <out.png> [width] [fullPage=1]
const { chromium } = require('playwright');
(async () => {
  const [,, path, out, w = '1440', full = '1'] = process.argv;
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: +w, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
  await p.goto('http://localhost:3000' + path, { waitUntil: 'networkidle' });
  await p.screenshot({ path: out, fullPage: full === '1' });
  if (errs.length) console.log('ERRORS:', errs.join('\n'));
  await b.close();
})();
