import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const publicDir = path.join(root, 'public');
const ogDir = path.join(publicDir, 'og');
const assetsDir = path.join(root, 'src', 'assets');

await mkdir(ogDir, { recursive: true });
await mkdir(assetsDir, { recursive: true });

const wingMark = `
  <g transform="translate(90 64)" fill="none" stroke="#C9A227" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
    <path d="M30 42 C18 28 12 15 14 4 C28 16 44 22 60 24 C50 33 42 39 30 42Z"/>
    <path d="M30 42 C18 54 9 65 0 83 C20 76 36 65 47 49"/>
    <path d="M30 42 C38 53 42 64 42 78"/>
  </g>
`;

function ogSvg({ eyebrow, title, subtitle, number = '' }) {
  const lines = title.match(/.{1,28}(?:\s|$)/g)?.map((line) => line.trim()) ?? [title];
  const titleLines = lines
    .slice(0, 3)
    .map(
      (line, index) =>
        `<text x="96" y="${280 + index * 72}" fill="#F2EBD9" font-family="Georgia, 'Times New Roman', serif" font-size="64" letter-spacing="1.5">${escapeXml(line)}</text>`,
    )
    .join('');

  return `<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="glow" cx="82%" cy="18%" r="62%">
        <stop offset="0" stop-color="#C9A227" stop-opacity="0.24"/>
        <stop offset="0.55" stop-color="#C9A227" stop-opacity="0.04"/>
        <stop offset="1" stop-color="#0B0B0C" stop-opacity="0"/>
      </radialGradient>
      <pattern id="scales" width="34" height="34" patternUnits="userSpaceOnUse">
        <path d="M0 17 Q17 0 34 17 Q17 34 0 17Z" fill="none" stroke="#C9A227" stroke-opacity="0.055" stroke-width="1"/>
      </pattern>
    </defs>
    <rect width="1200" height="630" fill="#0B0B0C"/>
    <rect width="1200" height="630" fill="url(#scales)"/>
    <rect width="1200" height="630" fill="url(#glow)"/>
    <rect x="28" y="28" width="1144" height="574" rx="10" fill="none" stroke="#C9A227" stroke-opacity="0.34"/>
    <path d="M66 118 H1134" stroke="#C9A227" stroke-opacity="0.18"/>
    ${wingMark}
    <text x="190" y="111" fill="#C9A227" font-family="Georgia, serif" font-size="27" letter-spacing="5">EMPYREAN CLUB</text>
    <text x="96" y="184" fill="#C9A227" font-family="Arial, sans-serif" font-size="20" letter-spacing="5">${escapeXml(eyebrow.toUpperCase())}</text>
    ${titleLines}
    <text x="98" y="${308 + Math.max(0, lines.length - 1) * 72 + 42}" fill="#B8B09A" font-family="Arial, sans-serif" font-size="25">${escapeXml(subtitle)}</text>
    <path d="M96 532 H710" stroke="#C9A227" stroke-opacity="0.48"/>
    <text x="96" y="572" fill="#B8B09A" font-family="Arial, sans-serif" font-size="20" letter-spacing="2">A SPOILER-AWARE FAN GUIDE</text>
    <text x="1104" y="572" fill="#C9A227" font-family="Georgia, serif" font-size="28" text-anchor="end">${escapeXml(number)}</text>
    <g fill="#E0BA3C">
      <circle cx="944" cy="118" r="2.2" opacity=".8"/>
      <circle cx="1050" cy="170" r="1.5" opacity=".55"/>
      <circle cx="990" cy="252" r="1.8" opacity=".7"/>
      <circle cx="1088" cy="342" r="1.4" opacity=".5"/>
      <circle cx="916" cy="390" r="1.6" opacity=".6"/>
      <circle cx="1018" cy="466" r="2" opacity=".7"/>
    </g>
    <path d="M858 432 C914 356 986 330 1110 360 C1020 398 950 440 904 512 C932 450 914 438 858 432Z" fill="none" stroke="#C9A227" stroke-opacity="0.28" stroke-width="2"/>
  </svg>`;
}

function escapeXml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

const ogPages = [
  {
    file: 'og-default.webp',
    eyebrow: 'The Empyrean',
    title: 'Fourth Wing, Iron Flame & Onyx Storm',
    subtitle: 'Summaries, reading order and honest reader notes.',
    number: 'I–III',
  },
  {
    file: 'og/og-home.webp',
    eyebrow: 'The Empyrean',
    title: 'Enter the dragon rider’s world',
    subtitle: 'A spoiler-aware guide to the first three books.',
    number: 'I–III',
  },
  {
    file: 'og/og-series.webp',
    eyebrow: 'The Empyrean Series',
    title: 'Books, world and reader’s guide',
    subtitle: 'Everything to know before you enter Basgiath.',
    number: 'I–III',
  },
  {
    file: 'og/og-fourth-wing.webp',
    eyebrow: 'Fourth Wing',
    title: 'Book summary, spoilers fenced off',
    subtitle: 'Release date, characters, warnings and verdict.',
    number: 'Book I',
  },
  {
    file: 'og/og-iron-flame.webp',
    eyebrow: 'Iron Flame',
    title: 'Book summary, spoilers fenced off',
    subtitle: 'What changes after Fourth Wing, and what to expect.',
    number: 'Book II',
  },
  {
    file: 'og/og-onyx-storm.webp',
    eyebrow: 'Onyx Storm',
    title: 'Book summary, spoilers fenced off',
    subtitle: 'The third Empyrean book, explained carefully.',
    number: 'Book III',
  },
  {
    file: 'og/og-reading-order.webp',
    eyebrow: 'Reading Order',
    title: 'Fourth Wing → Iron Flame → Onyx Storm',
    subtitle: 'The simple order, release dates and why it matters.',
    number: 'Start here',
  },
  {
    file: 'og/og-about.webp',
    eyebrow: 'About',
    title: 'A fan guide with its cards on the table',
    subtitle: 'Editorial policy, spoiler rules and disclosure.',
    number: 'Empyrean Club',
  },
  {
    file: 'og/og-contact.webp',
    eyebrow: 'Contact',
    title: 'Talk dragons with us',
    subtitle: 'Corrections, questions and friendly notes.',
    number: 'Empyrean Club',
  },
  {
    file: 'og/og-privacy.webp',
    eyebrow: 'Privacy',
    title: 'Plain-language privacy policy',
    subtitle: 'What this site does and does not collect.',
    number: 'Empyrean Club',
  },
];

for (const page of ogPages) {
  const output = path.join(publicDir, page.file);
  await sharp(Buffer.from(ogSvg(page))).webp({ quality: 86 }).toFile(output);
}

const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="12" fill="#0B0B0C"/>
  <rect x="2" y="2" width="60" height="60" rx="10" fill="none" stroke="#C9A227" stroke-opacity=".7"/>
  <path d="M32 17 C26 11 20 9 14 10 C20 17 25 23 32 27 C39 23 44 17 50 10 C44 9 38 11 32 17Z" fill="none" stroke="#C9A227" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M32 27 V48" stroke="#C9A227" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M20 26 C25 31 28 36 32 43 C36 36 39 31 44 26" fill="none" stroke="#C9A227" stroke-width="2.4" stroke-linecap="round"/>
  <circle cx="32" cy="52" r="3" fill="#E0BA3C"/>
</svg>`;

await writeFile(path.join(publicDir, 'favicon.svg'), favicon);

const appleIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 180 180">
  <rect width="180" height="180" rx="36" fill="#0B0B0C"/>
  <rect x="7" y="7" width="166" height="166" rx="30" fill="none" stroke="#C9A227" stroke-opacity=".8" stroke-width="2"/>
  <path d="M90 46 C74 28 53 24 32 26 C49 48 68 66 90 78 C112 66 131 48 148 26 C127 24 106 28 90 46Z" fill="none" stroke="#C9A227" stroke-width="5" stroke-linejoin="round"/>
  <path d="M90 78 V136" stroke="#C9A227" stroke-width="5" stroke-linecap="round"/>
  <path d="M52 64 C65 81 75 99 90 125 C105 99 115 81 128 64" fill="none" stroke="#C9A227" stroke-width="5" stroke-linecap="round"/>
  <circle cx="90" cy="145" r="7" fill="#E0BA3C"/>
</svg>`;

await sharp(Buffer.from(appleIcon)).png().toFile(path.join(publicDir, 'apple-touch-icon.png'));

const constellation = `<svg width="900" height="900" viewBox="0 0 900 900" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="aura" cx="50%" cy="48%" r="50%">
      <stop offset="0" stop-color="#C9A227" stop-opacity=".2"/>
      <stop offset=".5" stop-color="#9CA764" stop-opacity=".055"/>
      <stop offset="1" stop-color="#0B0B0C" stop-opacity="0"/>
    </radialGradient>
    <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="3.5" result="blur"/>
      <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>
  <circle cx="450" cy="440" r="392" fill="url(#aura)"/>
  <g fill="none" stroke="#C9A227" stroke-linecap="round" stroke-linejoin="round" filter="url(#glow)">
    <path d="M450 242 C438 214 438 190 450 166 C462 190 462 214 450 242Z" stroke-width="2.2"/>
    <path d="M450 242 V628" stroke-width="2.4"/>
    <path d="M450 320 C390 286 316 262 196 264 C256 306 314 354 352 414 C304 401 257 403 216 422 C284 451 344 479 408 520" stroke-width="2.2"/>
    <path d="M450 320 C510 286 584 262 704 264 C644 306 586 354 548 414 C596 401 643 403 684 422 C616 451 556 479 492 520" stroke-width="2.2"/>
    <path d="M450 410 C398 388 350 381 298 389 C345 410 386 438 419 476" stroke-width="1.5" opacity=".76"/>
    <path d="M450 410 C502 388 550 381 602 389 C555 410 514 438 481 476" stroke-width="1.5" opacity=".76"/>
    <path d="M450 628 C430 678 437 720 418 766 C454 746 476 706 470 654" stroke-width="2.1"/>
    <path d="M450 166 L424 134 M450 166 L476 134" stroke-width="1.8"/>
    <path d="M196 264 L164 236 M704 264 L736 236" stroke-width="1.2" opacity=".5"/>
  </g>
  <g fill="#E0BA3C">
    <circle cx="450" cy="166" r="5"/>
    <circle cx="450" cy="242" r="3.4"/>
    <circle cx="450" cy="320" r="4.2"/>
    <circle cx="450" cy="410" r="3.2"/>
    <circle cx="450" cy="520" r="3.8"/>
    <circle cx="450" cy="628" r="4"/>
    <circle cx="418" cy="766" r="4.6"/>
    <circle cx="196" cy="264" r="4.4"/>
    <circle cx="704" cy="264" r="4.4"/>
    <circle cx="352" cy="414" r="3.2"/>
    <circle cx="548" cy="414" r="3.2"/>
    <circle cx="216" cy="422" r="2.8"/>
    <circle cx="684" cy="422" r="2.8"/>
    <circle cx="408" cy="520" r="3"/>
    <circle cx="492" cy="520" r="3"/>
    <circle cx="298" cy="389" r="2.4"/>
    <circle cx="602" cy="389" r="2.4"/>
    <circle cx="424" cy="134" r="2.4"/>
    <circle cx="476" cy="134" r="2.4"/>
    <circle cx="164" cy="236" r="2"/>
    <circle cx="736" cy="236" r="2"/>
  </g>
  <g fill="#F1E8C7" opacity=".8">
    <circle cx="156" cy="126" r="1.5"/><circle cx="724" cy="140" r="1.2"/>
    <circle cx="780" cy="330" r="1.4"/><circle cx="132" cy="386" r="1.2"/>
    <circle cx="260" cy="698" r="1.3"/><circle cx="684" cy="700" r="1.6"/>
    <circle cx="584" cy="744" r="1.1"/><circle cx="316" cy="166" r="1.2"/>
  </g>
  <path d="M450 198 A250 250 0 0 1 700 448" fill="none" stroke="#9CA764" stroke-opacity=".3" stroke-width="1"/>
</svg>`;

await sharp(Buffer.from(constellation))
  .resize(900, 900)
  .webp({ quality: 82 })
  .toFile(path.join(assetsDir, 'empyrean-dragon-constellation.webp'));

console.log('Generated favicon, touch icon, OG images, and hero artwork.');
