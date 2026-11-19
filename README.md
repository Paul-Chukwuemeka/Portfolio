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
npm run typecheck # TypeScript
npm run build     # static export into out/
```

## Change the content

All words live in two files:

- `src/content/site.ts` holds the name, contact details, introduction, skills,
  experience and education.
- `src/content/projects.ts` holds the six projects in display order.

To add a project, append an object to `projects`. Give it a `slug`, `name`,
`tagline`, `stackTag`, `summary`, at least two `decisions`, a `stack` string and
a `links` list. Set `private: true` and leave `links` empty for work that cannot
be linked. Remove a project by deleting its object. Check the links by hand
after any content change.

The resume page reads from the same two files. Update them once and both pages
change.

## Design rules

- Monospace system font, warm off-white paper, dark ink and one green accent.
  Dark mode follows the operating system setting.
- Header, main and footer share a centered 800px container with 24px side
  padding, 16px on small screens.
- Body text is 19px with a 1.7 line height. Section labels never fall below
  13px, and project rows are at least 56px tall.
- No images, no web fonts and no client-side state library. Hover transitions
  are disabled when the OS asks for reduced motion.
- Project rows use native `details` and `summary`, so they work by keyboard.
  The arrow and hover tint make the rows look interactive.

## Deploy to Vercel

1. Import `https://github.com/Paul-Chukwuemeka/Portfolio` into Vercel.
2. Leave the root directory empty. The site files are at the top level of this
   repository.
3. Use the Next.js framework preset. The build command is `npm run build` and
   the output directory is `out`.
4. Deploy. Add a custom domain later if wanted; metadata does not set a
   canonical URL until then.

The older site at `maskeddev.vercel.app` can stay online until the new
deployment is checked.
