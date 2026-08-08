# devsandeep.in

Personal portfolio for Sandeep Shah — product engineer (Flutter & full-stack).

Built with **Next.js 16** (App Router, static export), **Tailwind CSS v4**, self-hosted
**Geist** + **Instrument Serif**. No runtime JS framework beyond React, no external
font or icon CDN — everything ships from your own domain.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site → ./out
```

`next.config.ts` sets `output: "export"`, so `npm run build` produces a plain static
site in `out/` that can be hosted anywhere (Netlify, Vercel, GitHub Pages, S3).

## Editing content

**All copy lives in one file: [`src/data/site.ts`](src/data/site.ts).** Nothing in the
components needs touching to update the site.

| What                      | Where in `site.ts` |
| ------------------------- | ------------------ |
| Name, email, phone, links | `profile`          |
| Hero headline + stats     | `hero`             |
| Bio paragraphs, quick facts | `about`          |
| Jobs and bullet points    | `experience`       |
| Projects (the big one)    | `projects`         |
| Tech stack groups         | `stack`            |
| Services                  | `services`         |
| Education                 | `education`        |
| Nav items                 | `nav`              |

### Adding a project

Push a new object onto `projects`. Set `featured: true` to put it in the top
three-card row; leave it off and it lands in the "More work" list.

```ts
{
  slug: "my-app",
  name: "My App",
  suite: "Partner app",          // optional secondary name
  kind: "Category shown in caps",
  year: "2026",
  featured: true,
  tagline: "One-line hook.",
  description: "Two or three sentences on what it does.",
  role: "My role — what you actually did.",
  metrics: { rating: "4.8", reviews: "120", installs: "10K+" },
  platforms: ["Android", "iOS"],
  stack: ["Flutter", "Firebase"],
  links: [{ label: "Play Store", href: "https://…" }],
  colors: ["#FF5876", "#874CC0"],  // app-tile gradient
  markColor: "#FFFFFF",            // optional monogram colour
  mark: "M",                       // monogram letter
}
```

App tiles are drawn in CSS from `colors` + `mark`, so there are no image files to
manage and they stay sharp on every screen.

## Design tokens

Colours, type scale and fonts are defined in the `@theme` block at the top of
[`src/app/globals.css`](src/app/globals.css). Change `--color-accent` there and the
whole site follows.

## Assets

| File                | Purpose                                             |
| ------------------- | --------------------------------------------------- |
| `public/sandeep.jpg`| Profile photo (About section)                        |
| `public/og.png`     | Social share card — regenerate with the script below |
| `src/app/icon.svg`  | Favicon                                              |
| `public/CNAME`      | Custom domain for GitHub Pages                       |

Regenerate the share card after editing `scripts/og.html`:

```bash
node scripts/shoot.mjs "file://$PWD/scripts/og.html" public/og.png 1200 630 viewport
```

(Requires `npx playwright install chromium` locally.)

## Contact form — one-time setup ⚠️

The form uses **Web3Forms**, which works on any static host including GitHub
Pages. It needs one access key before it will send anything.

1. Go to **https://web3forms.com**
2. Enter `sandeepshah103@gmail.com` in the "Create Access Key" box
3. The key arrives by email within seconds — no account, no password
4. Paste it into `contact.accessKey` in [`src/data/site.ts`](src/data/site.ts)
5. Commit and push — the workflow redeploys automatically

Until the key is set, the form shows an amber "setup needed" notice and the
send button is disabled, so nobody submits into a void.

The key is safe to keep in the repo: it only routes mail to the address that
created it and can't be used for anything else. Submissions are unlimited and
free, a honeypot field is already wired up, and messages land straight in your
inbox with no dashboard to check.

**Changing the form** — the dropdown options live in `contact.projectTypes` in
`src/data/site.ts`; the fields themselves are in
[`src/components/ContactForm.tsx`](src/components/ContactForm.tsx). Any
`<input name="...">` you add is forwarded automatically.

**Switching providers** — point the `fetch` in `ContactForm.tsx` at a Formspree
endpoint instead. Nothing else in the app depends on the form provider.

## Deploying

The site deploys to **GitHub Pages** from the `master` branch via
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml): install, build,
upload `out/`, publish.

**One-time repo setup:** Settings → Pages → **Source: GitHub Actions**. Leave
the custom domain as `devsandeep.in`; `public/CNAME` is included in every build
so the domain survives deploys.

`public/.nojekyll` is important — without it Pages strips the `_next/` folder
and the site loads with no CSS or JS.

**Other hosts** — the output in `out/` is plain static files, so Netlify,
Vercel, Cloudflare Pages or any bucket will serve it. Build command
`npm run build`, publish directory `out`.
