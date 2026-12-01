import { readFile, writeFile, mkdir } from 'node:fs/promises';
import puppeteer from 'puppeteer-core';

const chrome = 'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe';
const base = 'http://localhost:4321';
const pages = [
  '/',
  '/the-empyrean-series/',
  '/fourth-wing/',
  '/iron-flame/',
  '/onyx-storm/',
  '/empyrean-series-reading-order/',
  '/about/',
  '/contact/',
  '/privacy-policy/',
  '/404.html',
];

const axeSource = await readFile('node_modules/axe-core/axe.min.js', 'utf8');
const browser = await puppeteer.launch({
  executablePath: chrome,
  headless: true,
  args: ['--no-sandbox', '--disable-dev-shm-usage'],
});

const results = [];
let totalViolations = 0;

for (const path of pages) {
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 900, deviceScaleFactor: 1 });
  await page.goto(base + path, { waitUntil: 'networkidle0' });
  await page.evaluate(axeSource);
  const result = await page.evaluate(async () => {
    return await window.axe.run(document, {
      runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'],
    });
  });
  const violations = result.violations.map((v) => ({
    id: v.id,
    impact: v.impact,
    help: v.help,
    nodes: v.nodes.map((n) => ({ target: n.target, summary: n.failureSummary })),
  }));
  totalViolations += violations.length;
  results.push({ path, violations });
  console.log(`${violations.length === 0 ? 'PASS' : 'FAIL'} ${path} (${violations.length} violations)`);
  for (const v of violations) {
    console.log(`  - [${v.impact}] ${v.id}: ${v.help}`);
    for (const n of v.nodes.slice(0, 3)) console.log(`    ${n.target.join(' ')}`);
  }
  await page.close();
}

await browser.close();
await mkdir('reports', { recursive: true });
await writeFile('reports/axe.json', JSON.stringify(results, null, 2));
console.log(`\nTotal violation types: ${totalViolations}`);
process.exitCode = totalViolations === 0 ? 0 : 1;
