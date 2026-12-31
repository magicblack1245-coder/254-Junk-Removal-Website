import { chromium } from 'playwright-core';
import { writeFileSync, readFileSync } from 'node:fs';

const browser = await chromium.launch({ args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 800, height: 600 } });

const html = `<!DOCTYPE html><html><body style="margin:0;background:transparent">
<svg xmlns="http://www.w3.org/2000/svg" width="760" height="180" viewBox="0 0 760 180">
  <g transform="translate(8,8)">
    <rect x="0" y="0" width="164" height="164" rx="26" fill="#F15A24"/>
    <text x="82" y="122" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="92" fill="#171717">254</text>
  </g>
  <text x="200" y="84" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="64" letter-spacing="2" fill="#F15A24">JUNK</text>
  <text x="200" y="150" font-family="Arial, sans-serif" font-weight="700" font-size="52" letter-spacing="26" fill="#FFFFFF" stroke="#171717" stroke-width="1">REMOVAL</text>
</svg>
</body></html>`;

await page.setContent(html, { waitUntil: 'load' });
const el = await page.$('svg');
await el.screenshot({ path: '/home/project/public/images/logo.png', omitBackground: true });

// also emit favicon-sized and base64 for bundling
await page.setViewportSize({ width: 64, height: 64 });
const small = `<!DOCTYPE html><html><body style="margin:0;background:transparent">
<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 164 164">
  <rect x="0" y="0" width="164" height="164" rx="26" fill="#F15A24"/>
  <text x="82" y="122" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="92" fill="#171717">254</text>
</svg></body></html>`;
await page.setContent(small, { waitUntil: 'load' });
const fav = await page.$('svg');
await fav.screenshot({ path: '/home/project/public/favicon.png', omitBackground: true });

const b64 = readFileSync('/home/project/public/images/logo.png').toString('base64');
writeFileSync('/home/project/scripts/logo-base64.txt', b64);
await browser.close();
console.log('logo generated, base64 length:', b64.length);
