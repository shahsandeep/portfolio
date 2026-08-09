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

Uses **FormSubmit** via its AJAX endpoint — no account, no API key, no backend.
The endpoint is set in `contact.endpoint` in [`src/data/site.ts`](src/data/site.ts):

```
https://formsubmit.co/ajax/sandeepshah103@gmail.com
```

**Activate it once.** The first ever submission makes FormSubmit email
`sandeepshah103@gmail.com` a confirmation link. Click it and the form works
permanently. Until you do, messages are held rather than delivered — so send
yourself a test message as soon as the site is live, then click the link.

**Then hide your address.** After activating, FormSubmit gives you a
random-string alias like `https://formsubmit.co/ajax/a1b2c3d4e5f6…`. Paste that
into `contact.endpoint` in place of the raw address so scrapers can't pull your
email out of the JS bundle.

Already wired up:

| Field | Purpose |
| --- | --- |
| `_subject` | Subject line reads `devsandeep.in — Web app or dashboard from Priya` |
| `_replyto` | Hitting reply goes straight to the sender |
| `_template: table` | Submissions arrive as a readable table, not a wall of text |
| `_captcha: false` | Required — AJAX submissions can't render the captcha page |
| `_honey` | Hidden honeypot; bots fill it, submissions get dropped silently |

**Changing the form** — dropdown options live in `contact.projectTypes` in
`src/data/site.ts`; the fields are in
[`src/components/ContactForm.tsx`](src/components/ContactForm.tsx). Any
`<input name="...">` you add is forwarded automatically.

**Switching providers** — change `contact.endpoint` and the success check in
`ContactForm.tsx`. Nothing else depends on the provider.

## Deploying

⚠️ **Read this before merging to `master`.**

The repo currently has no workflow file. The `pages-build-deployment` runs you
see in the Actions tab are GitHub's *built-in* Pages builder, which fires
automatically when Pages is set to "Deploy from a branch". It copies the branch
contents to the CDN and runs Jekyll over them — **it does not run `npm`**. That
was fine when the site was a hand-written `index.html` at the repo root. It
will not work now, because the site has to be built first.

So there are two steps, and the order matters:

**1. Settings → Pages → Build and deployment → Source: `GitHub Actions`**

Do this *before* merging. After the merge there is no `index.html` at the repo
root — it's generated into `out/` — so if the source is still "Deploy from a
branch", devsandeep.in serves a 404.

**2. Merge to `master`**

[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) takes over:
`npm ci` → `npm run build` → upload `out/` → publish. Expect ~2 minutes, versus
the ~40 seconds the old built-in builder took.

Notes:

- `public/.nojekyll` ships in every build. Without it Jekyll strips the
  `_next/` folder and the site loads with no CSS or JS.
- `public/CNAME` also ships in every build, so the custom domain survives
  deploys.

**Other hosts** — `out/` is plain static files, so Netlify, Vercel, Cloudflare
Pages or any bucket will serve it. Build command `npm run build`, publish
directory `out`.
