import { readFile, readdir, stat } from 'node:fs/promises';
import path from 'node:path';

const dist = 'dist';

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(full)));
    else out.push(full);
  }
  return out;
}

const files = (await walk(dist)).filter((f) => f.endsWith('.html'));

function attr(tag, name) {
  const m = tag.match(new RegExp(`${name}="([^"]*)"`, 'i'));
  return m?.[1];
}

const rows = [];
const allProblems = [];

for (const file of files) {
  const html = await readFile(file, 'utf8');
  const rel = '/' + path.relative(dist, file).replaceAll('\\', '/').replace(/index\.html$/, '').replace(/\.html$/, '');
  const title = html.match(/<title>([^<]*)<\/title>/i)?.[1] ?? '';
  const descTag = html.match(/<meta[^>]+name="description"[^>]*>/i)?.[0] ?? '';
  const desc = attr(descTag, 'content') ?? '';
  const canonicalTag = html.match(/<link[^>]+rel="canonical"[^>]*>/i)?.[0] ?? '';
  const canonical = attr(canonicalTag, 'href') ?? '';
  const robotsTag = html.match(/<meta[^>]+name="robots"[^>]*>/i)?.[0] ?? '';
  const robots = attr(robotsTag, 'content') ?? '';
  const lang = html.match(/<html[^>]*lang="([^"]*)"/i)?.[1] ?? '';
  const h1s = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) =>
    m[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(),
  );

  const ld = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)];
  const types = [];
  let schemaOk = true;
  for (const [, json] of ld) {
    try {
      const parsed = JSON.parse(json);
      for (const node of parsed['@graph'] ?? [parsed]) types.push(node['@type']);
    } catch {
      schemaOk = false;
    }
  }

  const images = [...html.matchAll(/<img\b[^>]*>/gi)].map((m) => m[0]);
  const imagesWithoutAlt = images.filter((tag) => !/\balt=/.test(tag)).length;

  const hrefs = [...html.matchAll(/<a\b[^>]*href="([^"]+)"/gi)].map((m) => m[1]);
  const internal = hrefs.filter((h) => h.startsWith('/') && !h.startsWith('//'));
  const broken = [];
  for (const href of new Set(internal)) {
    const clean = href.split('#')[0].split('?')[0];
    if (!clean) continue;
    if (/\.[a-z0-9]+$/i.test(clean) && !clean.endsWith('/')) {
      try {
        await stat(path.join(dist, clean));
      } catch {
        broken.push(href);
      }
      continue;
    }
    const candidates = [
      path.join(dist, clean, 'index.html'),
      path.join(dist, `${clean.replace(/\/$/, '')}.html`),
    ];
    let found = false;
    for (const candidate of candidates) {
      try {
        await stat(candidate);
        found = true;
        break;
      } catch {}
    }
    if (!found) broken.push(href);
  }

  const ids = [...html.matchAll(/\bid="([^"]+)"/gi)].map((m) => m[1]);
  const dupIds = [...new Set(ids.filter((id, i) => ids.indexOf(id) !== i))];

  const problems = [];
  if (!title) problems.push('missing title');
  if (title.length > 62) problems.push(`title ${title.length} chars`);
  if (desc.length < 140 || desc.length > 170) problems.push(`description ${desc.length} chars`);
  if (!canonical) problems.push('missing canonical');
  if (h1s.length !== 1) problems.push(`${h1s.length} h1 elements`);
  if (lang !== 'en') problems.push(`lang=${lang}`);
  if (!schemaOk) problems.push('invalid JSON-LD');
  if (imagesWithoutAlt) problems.push(`${imagesWithoutAlt} img without alt`);
  if (broken.length) problems.push(`broken internal: ${broken.join(', ')}`);
  if (dupIds.length) problems.push(`duplicate ids: ${dupIds.join(', ')}`);
  if (robots.includes('noindex') && rel !== '/404') problems.push('unexpected noindex');

  rows.push({
    page: rel || '/',
    titleLen: title.length,
    descLen: desc.length,
    h1Count: h1s.length,
    h1: h1s[0],
    canonical,
    robots: robots.split(',')[0],
    schema: [...new Set(types)].join(' + '),
    problems,
  });
  if (problems.length) allProblems.push(`${rel}: ${problems.join('; ')}`);
}

console.log(JSON.stringify({ pages: rows, problems: allProblems }, null, 2));
