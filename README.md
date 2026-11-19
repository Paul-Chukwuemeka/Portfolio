# Portfolio

A one-page, text-first portfolio for Paul Chukwuemeka. It shows mobile and web
work to recruiters: six projects open in place, and a printable resume lives at
`/resume`. The site is static, so it has no server runtime, database or contact
form.

## Run it locally

Requires Node 20 or later.

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## Check it

```bash
npm test          # unit tests for content and components
npm run typecheck # TypeScript
npm run build     # static export into out/
npm run test:e2e  # browser checks with Playwright
```

Playwright downloads Chromium on first use. Run `npx playwright install chromium`
if the browser checks report a missing browser.

## Change the content

All words live in two files:

- `src/content/site.ts` holds the name, contact details, introduction, skills,
  experience and education.
- `src/content/projects.ts` holds the six projects in display order.

To add a project, append an object to `projects`. Give it a `slug`, `name`,
`tagline`, `stackTag`, `summary`, at least two `decisions`, a `stack` string and
a `links` list. Set `private: true` and leave `links` empty for work that cannot
be linked. Remove a project by deleting its object. Run `npm test` after any
content change; the tests check the order and that every public link uses HTTPS.

The resume page reads from the same two files. Update them once and both pages
change.

## Design rules

- Monospace system font, warm off-white paper, dark ink and one green accent.
  Dark mode follows the operating system setting.
- Header, main and footer share a centered 800px container with 24px side
  padding, 16px on small screens.
- Body text is 16px with a 1.65 line height. Section labels never fall below
  12px, and project rows are at least 56px tall.
- No images, no web fonts and no client-side state library. Hover transitions
  are disabled when the OS asks for reduced motion.
- Project rows use native `details` and `summary`, so they work by keyboard.
  The arrow and hover tint make the rows look interactive.

## Deploy to Vercel

1. Import this repository into Vercel.
2. Set the root directory to `portfolio`.
3. Use the Next.js framework preset. The build command is `npm run build` and
   the output directory is `out`.
4. Deploy. Add a custom domain later if wanted; metadata does not set a
   canonical URL until then.

The older site at `maskeddev.vercel.app` can stay online until the new
deployment is checked.
