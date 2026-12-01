import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import YAML from 'yaml';

const dir = 'src/content/pages';
const files = (await readdir(dir)).filter((f) => f.endsWith('.mdx')).sort();

function stripBody(body) {
  return body
    .replace(/^import .*$/gm, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/^\s*\|?[\s:|-]+\|?\s*$/gm, ' ')
    .replace(/[|#>*_`~]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function wordCount(text) {
  return text.split(/\s+/).filter(Boolean).length;
}

const rows = [];
for (const file of files) {
  const raw = await readFile(path.join(dir, file), 'utf8');
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) {
    rows.push({ file, problems: ['No frontmatter'] });
    continue;
  }
  const data = YAML.parse(match[1]);
  const body = match[2];
  const expectedSlug = path.basename(file, '.mdx');
  const text = stripBody(body);
  const words = wordCount(text);
  const first100 = text.split(/\s+/).slice(0, 100).join(' ').toLowerCase();
  const links = [...body.matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)].map((m) => m[2]);
  const internal = [...new Set(links.filter((l) => l.startsWith('/')))];
  const external = [...new Set(links.filter((l) => /^https?:\/\//.test(l)))];
  const h2s = [...body.matchAll(/^##\s+(.+)$/gm)].map((m) => m[1].trim());

  const isPillar = data.schemaType === 'Article' && data.slug === 'the-empyrean-series';
  const wordsOk = isPillar ? words >= 1200 && words <= 1600 : words >= 800 && words <= 1400;
  const secondaryOk =
    Array.isArray(data.secondaryKeywords) &&
    data.secondaryKeywords.length >= 2 &&
    data.secondaryKeywords.length <= 3;
  const primaryInFirst100 = first100.includes(data.primaryKeyword.toLowerCase());
  const primaryInH2 = h2s.some((h) => h.toLowerCase().includes(data.primaryKeyword.toLowerCase()));
  const linksOk = internal.length >= 3 && internal.length <= 5 && external.length >= 2 && external.length <= 3;

  const problems = [];
  if (data.slug !== expectedSlug) {
    problems.push(`slug "${data.slug}" does not match filename "${expectedSlug}"`);
  }
  if (data.title.length > 60) problems.push(`title is ${data.title.length} chars (max 60)`);
  if (data.description.length < 150 || data.description.length > 160) {
    problems.push(`description is ${data.description.length} chars (target 150-160)`);
  }
  if (!primaryInFirst100) problems.push('primary keyword missing from first 100 words');
  if (!primaryInH2) problems.push('primary keyword missing from an H2');
  if (!secondaryOk) problems.push(`secondary keywords: ${data.secondaryKeywords.length} (target 2-3)`);
  if (!wordsOk) problems.push(`word count ${words} outside target range`);
  if (data.faq.length < 3) problems.push(`FAQ has ${data.faq.length} items (min 3)`);
  if (!linksOk) {
    problems.push(
      `links outside target: ${internal.length} unique internal (target 3-5), ${external.length} unique external (target 2-3)`,
    );
  }

  rows.push({
    file,
    slug: data.slug,
    expectedSlug,
    title: data.title,
    titleLen: data.title.length,
    descLen: data.description.length,
    primary: data.primaryKeyword,
    secondary: data.secondaryKeywords,
    secondaryLen: data.secondaryKeywords.length,
    primaryInFirst100,
    primaryInH2,
    words,
    wordsOk,
    internalLinks: internal.length,
    externalLinks: external.length,
    internal,
    external,
    faq: data.faq.length,
    problems,
  });
}

console.log(JSON.stringify(rows, null, 2));

const failed = rows.filter((row) => row.problems.length > 0);
if (failed.length > 0) {
  console.error(`\nFAIL: ${failed.length} content file(s) need attention.`);
  process.exitCode = 1;
} else {
  console.log(`\nPASS: ${rows.length} content files meet the word, metadata, keyword, FAQ, and link rules.`);
}
