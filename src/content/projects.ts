export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  stackTag: string;
  summary: string;
  decisions: string[];
  stack: string;
  links: ProjectLink[];
  private?: boolean;
};

export const projects: Project[] = [
  {
    slug: 'burrow',
    name: 'Burrow',
    tagline: 'Offline-first e-book reader for Android',
    stackTag: 'Flutter + Rust',
    summary:
      'An offline-first Android e-book reader for EPUB, PDF, TXT, CBZ and CBR. All parsing runs in one Rust engine through flutter_rust_bridge, so large libraries open and scroll without blocking. A two-phase import shows books instantly and extracts metadata in the background. Drift and SQLite hold the library, an offline Wiktionary dictionary handles word lookup, and reading stats track activity. Signed release builds and a CI-tested pipeline keep it maintainable after release.',
    decisions: [
      'One Rust engine handles every format, with no Dart parser and no fallback.',
      'A two-phase import makes books usable before metadata finishes.',
      'Word lookup works offline from a downloaded Wiktionary bundle.',
    ],
    stack: 'Flutter, Dart, Rust FFI, Drift/SQLite, Material 3',
    links: [
      {
        label: 'Source',
        href: 'https://github.com/Paul-Chukwuemeka/burrow',
      },
    ],
  },
  {
    slug: 'dropcard',
    name: 'Dropcard',
    tagline: 'Full-stack link-in-bio builder',
    stackTag: 'Next.js + Prisma',
    summary:
      'Full-stack link-in-bio page builder. People create an account, build a card of links, reorder with drag and drop, crop an avatar, and publish at /u/username. Auth.js v5 sessions use Argon2 hashing, Prisma 7 stores data in PostgreSQL, avatars upload to Cloudflare R2, and every card can be themed.',
    decisions: [
      'JWT sessions with credentials and optional OAuth providers.',
      'Avatar uploads go through the server to Cloudflare R2, not straight from the browser.',
      'Links reorder with @dnd-kit, with the saved order driven by the database.',
    ],
    stack:
      'Next.js 16, React 19, TypeScript, Prisma, PostgreSQL, Auth.js, Tailwind CSS 4, Cloudflare R2',
    links: [
      {
        label: 'Live site',
        href: 'https://linkdrop-five.vercel.app',
      },
      {
        label: 'Source',
        href: 'https://github.com/Paul-Chukwuemeka/linkdrop',
      },
    ],
  },
  {
    slug: 'fixxir',
    name: 'Fixxir',
    tagline: 'Admin platform for a repair marketplace',
    stackTag: 'Next.js + TypeScript',
    summary:
      'Internal admin platform for a repair and sales marketplace, 36 pages covering service requests, repairs, quoting, payments, inventory, logistics and analytics. I own the quote and payment flows and enforce role-based access from backend-allowed permissions. The browser-to-API boundary uses allowlisted paths and headers, same-origin mutation checks, bounded request bodies and HMAC-signed httpOnly sessions. Playwright journeys, unit tests and CI gates keep it releasable.',
    decisions: [
      'Role-based access comes from backend-allowed permissions, not a copy kept in the browser.',
      'The browser-to-API boundary uses allowlisted paths and headers, same-origin mutation checks, bounded request bodies and HMAC-signed httpOnly sessions.',
      'Playwright journeys, unit tests and CI gates keep the platform releasable.',
    ],
    stack: 'Next.js, React 19, TypeScript, Playwright, GitHub Actions',
    links: [],
    private: true,
  },
  {
    slug: 'harbr',
    name: 'harbr',
    tagline: 'Terminal port manager on npm',
    stackTag: 'TypeScript + Ink',
    summary:
      'Terminal UI port manager. It shows active connections and listening ports, and terminates the process holding one, singly or in a batch, without leaving the terminal. Exposed ports are flagged, filtering and sorting are one keypress away, and the tool installs globally from npm.',
    decisions: [
      'Built with React and Ink so the terminal interface reuses familiar component patterns.',
      'SIGTERM and SIGKILL are explicit choices instead of a single kill action.',
      'Ports bound to 0.0.0.0 are called out as a security signal.',
    ],
    stack: 'TypeScript, React, Ink, systeminformation',
    links: [
      {
        label: 'npm package',
        href: 'https://www.npmjs.com/package/@maskeddev/harbr',
      },
      {
        label: 'Source',
        href: 'https://github.com/Paul-Chukwuemeka/harbr',
      },
    ],
  },
  {
    slug: 'color-theory',
    name: 'Color Theory',
    tagline: 'Contrast-checked palette generator',
    stackTag: 'Vanilla JS',
    summary:
      'A static tool that turns one brand colour into a contrast-checked UI palette. Seven app types, six harmony rules and ten colour roles feed WCAG AA and AAA labels, and the result exports as CSS, a Tailwind v4 theme or JSON. Shareable URLs are validated on load, and a Node test suite covers the colour maths, palette invariants and accessibility floor.',
    decisions: [
      'HSL is the source of truth, so a dragged hue survives round trips.',
      'Accents step lightness until they clear the 3:1 fill floor and their labels clear 4.5:1.',
      'Junk values in the share URL are ignored rather than trusted.',
    ],
    stack: 'HTML, CSS, JavaScript, Node test runner',
    links: [
      {
        label: 'Live site',
        href: 'https://paul-chukwuemeka.github.io/color-theory/',
      },
      {
        label: 'Source',
        href: 'https://github.com/Paul-Chukwuemeka/color-theory',
      },
    ],
  },
  {
    slug: 'mojo',
    name: 'MoJo',
    tagline: 'Mood tracker with trends and charts',
    stackTag: 'Next.js + Prisma',
    summary:
      'Mood tracker with daily logging, trends and charts, tailored advice, and accounts. It runs on the Next.js App Router with server actions, Prisma over PostgreSQL on Supabase, and NextAuth. The app is hardened for serverless: pooled database connections, one response shape from server actions, and visible error states.',
    decisions: [
      'Server actions replaced a separate API layer.',
      'Database pooling is tuned for serverless connection churn.',
      'Every action returns a success, data and error shape so the UI can show failures.',
    ],
    stack:
      'Next.js 15, React, TypeScript, Prisma, PostgreSQL, Supabase, NextAuth, Tailwind CSS',
    links: [
      {
        label: 'Live site',
        href: 'https://daily-mood-tracker-tau.vercel.app/',
      },
      {
        label: 'Source',
        href: 'https://github.com/Paul-Chukwuemeka/mood_tracker',
      },
    ],
  },
];
