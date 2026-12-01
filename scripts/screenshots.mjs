import { mkdir } from 'node:fs/promises';
import puppeteer from 'puppeteer-core';

const chrome = 'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe';
const base = 'http://localhost:4321';
const shots = [
  ['home-360', '/', 360, 800],
  ['home-768', '/', 768, 900],
  ['home-1280', '/', 1280, 900],
  ['fourth-wing-360', '/fourth-wing/', 360, 800],
  ['fourth-wing-1280', '/fourth-wing/', 1280, 900],
  ['contact-360', '/contact/', 360, 800],
  ['reading-order-360', '/empyrean-series-reading-order/', 360, 800],
];

await mkdir('reports/screens', { recursive: true });
const browser = await puppeteer.launch({
  executablePath: chrome,
  headless: true,
  args: ['--no-sandbox', '--disable-dev-shm-usage'],
});

for (const [name, path, width, height] of shots) {
  const page = await browser.newPage();
  await page.setViewport({ width, height, deviceScaleFactor: 1 });
  await page.goto(base + path, { waitUntil: 'networkidle0' });
  await page.screenshot({ path: `reports/screens/${name}.png`, fullPage: true });
  console.log(`saved ${name}`);
  await page.close();
}

const page = await browser.newPage();
await page.setViewport({ width: 360, height: 800, deviceScaleFactor: 1 });
await page.goto(base + '/', { waitUntil: 'networkidle0' });
await page.click('.mobile-nav summary');
await page.screenshot({ path: 'reports/screens/home-360-menu.png', fullPage: false });
console.log('saved home-360-menu');
await page.close();

await browser.close();
