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

## Contact form

The form in the Contact section uses **Netlify Forms**. There is no API key, no
third-party script and no serverless function — Netlify detects the form in the
built HTML at deploy time.

It works because the static export contains the real `<form>` markup with
`name="contact"`, `data-netlify="true"` and a hidden `form-name` input. The
submit handler POSTs url-encoded data to `/` with `fetch`, so the visitor stays
on the page and sees an inline success state.

**One-time setup after the first deploy:**

1. Netlify dashboard → your site → **Forms**. A form named `contact` appears
   after the first deploy that includes the markup.
2. **Forms → Settings → Form notifications → Add notification → Email
   notification** to get submissions in your inbox.
3. Optional: enable reCAPTCHA there if spam ever becomes a problem. A honeypot
   field (`bot-field`) is already in place and handles most of it.

Submissions are also stored in the Netlify dashboard. The free tier covers 100
per month.

**Changing the form fields** — edit `contact.projectTypes` in `src/data/site.ts`
for the dropdown; the fields themselves live in
`src/components/ContactForm.tsx`. Any new `<input name="...">` is picked up
automatically on the next deploy.

**Moving off Netlify?** Swap the `fetch("/")` target in `ContactForm.tsx` for a
Formspree or Web3Forms endpoint and drop the `data-netlify` attributes.

## Deploying

**Netlify** — `netlify.toml` is already configured (`npm run build`, publish `out/`).

**GitHub Pages** — push `out/` to a `gh-pages` branch; `public/CNAME` is copied into
the build output automatically. Note the contact form will not work there —
Netlify Forms is Netlify-only.
