// Draws the app icons and the mockup pictures. Needs Playwright.
import { readFileSync, readdirSync } from 'node:fs';
import { chromium } from 'playwright';

const browser = await chromium.launch();

const svg = readFileSync('public/icons/icon.svg', 'utf8');
const icons = [['icon-192', 192], ['icon-512', 512], ['icon-maskable-512', 512, true], ['apple-touch-icon', 180, true]];
const page = await browser.newPage();
for (const [name, size, square] of icons) {
  const art = (square ? svg.replace(' rx="112"', '') : svg).replace('<svg', `<svg style="display:block" width="${size}"`);
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(`<body style="margin:0">${art}`);
  await page.screenshot({ path: `public/icons/${name}.png`, omitBackground: true });
}

const phone = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
for (const file of readdirSync('mockups/source').filter((f) => f.endsWith('.dc.html'))) {
  const screen = readFileSync(`mockups/source/${file}`, 'utf8').match(/<\/helmet>([\s\S]*)<\/x-dc>/)[1];
  await phone.setContent(`<body style="margin:0">${screen.replace('{{ hours }}', '0').replace('{{ mins }}', '10')}`);
  await phone.screenshot({ path: `mockups/${file.replace('.dc.html', '.png')}` });
}
await browser.close();
