export const SITE = {
  name: 'Empyrean Club',
  shortName: 'Empyrean Club',
  tagline: 'A spoiler-aware guide to The Empyrean',
  description:
    'A fan-made, spoiler-aware guide to Fourth Wing, Iron Flame, and Onyx Storm by Rebecca Yarros, with summaries, reading order, content notes, and FAQs.',
  email: 'yashvisatote4@gmail.com',
  author: {
    name: 'Yashvi Satote',
    role: 'Founder and editor, Empyrean Club',
    bio: 'Yashvi is a romantasy reader and SEO student who built Empyrean Club as a final project. She writes every guide, checks release details against the official author page, and labels spoilers before they can surprise anyone.',
  },
  officialAuthorUrl: 'https://rebeccayarros.com/empyrean',
  officialFourthWingUrl: 'https://rebeccayarros.com/fourthwing',
  officialIronFlameUrl: 'https://rebeccayarros.com/ironflame',
  officialOnyxStormUrl: 'https://rebeccayarros.com/onyxstorm',
  publisherUrl: 'https://entangledpublishing.com/',
  disclaimer:
    'Empyrean Club is an independent, unofficial fan site. It is not affiliated with Rebecca Yarros, Entangled Publishing, Red Tower Books, or any rights holder. Book titles and character names belong to their respective owners.',
};

export const MAIN_NAV = [
  { href: '/the-empyrean-series/', label: 'The Empyrean Series' },
  { href: '/fourth-wing/', label: 'Fourth Wing' },
  { href: '/iron-flame/', label: 'Iron Flame' },
  { href: '/onyx-storm/', label: 'Onyx Storm' },
  { href: '/empyrean-series-reading-order/', label: 'Reading Order' },
];

export const BOOKS = [
  {
    slug: 'fourth-wing',
    order: 1,
    title: 'Fourth Wing',
    author: 'Rebecca Yarros',
    releaseDate: 'May 2, 2023',
    isoDate: '2023-05-02',
    readTime: 'About 9 hours',
    accent: 'violet',
    pitch:
      'A bookish outsider is forced into a dragon-rider war college where every day is a test, and the most dangerous person in the quadrant may be the one who understands her best.',
    shortPitch: 'The brutal war-college beginning.',
    description:
      'A spoiler-aware Fourth Wing book summary with characters, themes, content warnings, spice notes, and a clear reader verdict.',
    ogImage: '/og/og-fourth-wing.webp',
    href: '/fourth-wing/',
  },
  {
    slug: 'iron-flame',
    order: 2,
    title: 'Iron Flame',
    author: 'Rebecca Yarros',
    releaseDate: 'November 7, 2023',
    isoDate: '2023-11-07',
    readTime: 'About 11 hours',
    accent: 'flame',
    pitch:
      'Second year raises the stakes with harder training, a hostile new commandant, and a secret that could change what Violet believes about Navarre.',
    shortPitch: 'The secret gets bigger. So does the war.',
    description:
      'An Iron Flame book summary with a spoiler-free recap, what changes after Fourth Wing, content warnings, spice notes, and a clear verdict.',
    ogImage: '/og/og-iron-flame.webp',
    href: '/iron-flame/',
  },
  {
    slug: 'onyx-storm',
    order: 3,
    title: 'Onyx Storm',
    author: 'Rebecca Yarros',
    releaseDate: 'January 21, 2025',
    isoDate: '2025-01-21',
    readTime: 'About 10 hours',
    accent: 'storm',
    pitch:
      'The third book takes the fight beyond Basgiath, as alliances shift and the cost of protecting the people Violet loves becomes impossible to ignore.',
    shortPitch: 'The storm arrives. The stakes leave the school.',
    description:
      'An Onyx Storm book summary with a spoiler-free overview, what changes after Iron Flame, content warnings, and a clear reader verdict.',
    ogImage: '/og/og-onyx-storm.webp',
    href: '/onyx-storm/',
  },
] as const;

export type Book = (typeof BOOKS)[number];

export const SERIES_PAGE = {
  title: 'The Empyrean Series',
  href: '/the-empyrean-series/',
  ogImage: '/og/og-series.webp',
};

export const READING_ORDER = {
  title: 'Empyrean Series Reading Order',
  href: '/empyrean-series-reading-order/',
  ogImage: '/og/og-reading-order.webp',
};

export function getBook(slug: string) {
  return BOOKS.find((book) => book.slug === slug);
}

export function getBookNeighbors(slug: string) {
  const index = BOOKS.findIndex((book) => book.slug === slug);
  return {
    previous: index > 0 ? BOOKS[index - 1] : undefined,
    next: index >= 0 && index < BOOKS.length - 1 ? BOOKS[index + 1] : undefined,
  };
}

export interface RelatedLink {
  href: string;
  title: string;
  description: string;
  label: string;
}

export const RELATED_LINKS: Record<string, RelatedLink[]> = {
  'the-empyrean-series': [
    {
      href: '/empyrean-series-reading-order/',
      title: 'Empyrean series reading order',
      description: 'The simple publication order, release dates, and why the books should not be read out of sequence.',
      label: 'Start here',
    },
    {
      href: '/fourth-wing/',
      title: 'Fourth Wing book summary',
      description: 'A spoiler-free first look at Basgiath, Violet, Xaden, and the choices waiting in book one.',
      label: 'Book one',
    },
    {
      href: '/iron-flame/',
      title: 'Iron Flame book summary',
      description: 'What changes in year two, plus the content notes and reader verdict for the middle book.',
      label: 'Book two',
    },
    {
      href: '/onyx-storm/',
      title: 'Onyx Storm book summary',
      description: 'A careful guide to the third book, with spoilers kept behind a second door.',
      label: 'Book three',
    },
  ],
  'fourth-wing': [
    {
      href: '/the-empyrean-series/',
      title: 'The Empyrean Series guide',
      description: 'Return to the series hub for the world, the three-book table, and the content-warning overview.',
      label: 'Series hub',
    },
    {
      href: '/empyrean-series-reading-order/',
      title: 'Empyrean series reading order',
      description: 'Check the order before you start, then come back for the spoiler-free summary.',
      label: 'Reading order',
    },
    {
      href: '/iron-flame/',
      title: 'Iron Flame book summary',
      description: 'The next book: second-year training, a hostile commandant, and a much bigger secret.',
      label: 'Next book',
    },
  ],
  'iron-flame': [
    {
      href: '/the-empyrean-series/',
      title: 'The Empyrean Series guide',
      description: 'The series hub explains the world, the book order, and which content notes apply where.',
      label: 'Series hub',
    },
    {
      href: '/fourth-wing/',
      title: 'Fourth Wing book summary',
      description: 'Go back to book one for the spoiler-free beginning and the first round of content notes.',
      label: 'Previous book',
    },
    {
      href: '/onyx-storm/',
      title: 'Onyx Storm book summary',
      description: 'Continue to book three for the spoiler-free setup and a careful look at the aftermath.',
      label: 'Next book',
    },
    {
      href: '/empyrean-series-reading-order/',
      title: 'Empyrean series reading order',
      description: 'A quick confirmation that Iron Flame is book two and why it should not be skipped.',
      label: 'Reading order',
    },
  ],
  'onyx-storm': [
    {
      href: '/the-empyrean-series/',
      title: 'The Empyrean Series guide',
      description: 'The pillar page rounds up the world, the release dates, and the reader-fit questions.',
      label: 'Series hub',
    },
    {
      href: '/iron-flame/',
      title: 'Iron Flame book summary',
      description: 'Book two is essential before Onyx Storm. Refresh the setup without stepping on spoilers.',
      label: 'Previous book',
    },
    {
      href: '/empyrean-series-reading-order/',
      title: 'Empyrean series reading order',
      description: 'Check where Onyx Storm sits in publication order and what to expect next.',
      label: 'Reading order',
    },
    {
      href: '/fourth-wing/',
      title: 'Fourth Wing book summary',
      description: 'Start at the beginning with Violet, Basgiath, and the book that launched the series.',
      label: 'Book one',
    },
  ],
  'empyrean-series-reading-order': [
    {
      href: '/the-empyrean-series/',
      title: 'The Empyrean Series guide',
      description: 'The full pillar page covers the world, the three books, and the content-warning overview.',
      label: 'Series hub',
    },
    {
      href: '/fourth-wing/',
      title: 'Fourth Wing book summary',
      description: 'Read the spoiler-free summary of the book that starts it all.',
      label: 'Book one',
    },
    {
      href: '/iron-flame/',
      title: 'Iron Flame book summary',
      description: 'See what changes in book two before you continue the reading order.',
      label: 'Book two',
    },
    {
      href: '/onyx-storm/',
      title: 'Onyx Storm book summary',
      description: 'The third book, with the setup kept separate from the spoilers.',
      label: 'Book three',
    },
  ],
};

export const TRUST_NAV = [
  { href: '/about/', label: 'About' },
  { href: '/contact/', label: 'Contact' },
  { href: '/privacy-policy/', label: 'Privacy' },
];
