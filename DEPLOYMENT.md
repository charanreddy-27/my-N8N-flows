# Deploying FlowPack

The showcase site is a standard Next.js 14 app — it deploys to **Vercel** with zero config. This
guide covers the deploy, then a checklist of the manual things only you can do.

---

## Part 1 — Ship the site to Vercel

### Option A — Dashboard (recommended, ~3 minutes)

1. Push this repo to GitHub (see [Part 3](#part-3--push-to-github) if it isn't there yet).
2. Go to **[vercel.com/new](https://vercel.com/new)** and **Import** the repository.
3. Vercel auto-detects Next.js. Leave the defaults:
   | Setting | Value |
   |---|---|
   | Framework Preset | **Next.js** |
   | Build Command | `next build` (default) |
   | Output Directory | `.next` (default) |
   | Install Command | `npm install` (default) |
   | Root Directory | `./` (leave as-is) |
4. **Environment variables:** none required. The site is fully static + an on-demand OG image.
5. Click **Deploy**. You'll get a `*.vercel.app` URL in about a minute.

### Option B — CLI

```bash
npm i -g vercel
vercel          # preview deploy, follow the prompts
vercel --prod   # promote to production
```

### After it's live

1. Open the deployment and click through `/`, `/about`, `/about-project`, and a 404.
2. Check the social card renders: visit `https://YOUR-URL/opengraph-image` — you should see the
   generated PNG. (This route fails locally if your folder name has a space — see the note below —
   but works on Vercel.)
3. Update the canonical URL: edit [`lib/site.ts`](./lib/site.ts) → `url` to your real domain, and
   update `public/robots.txt` + `public/sitemap.xml` to match. Redeploy.

---

## Part 2 — Custom domain (optional)

To serve it at e.g. `flowpack.charanreddy.dev`:

1. In Vercel: **Project → Settings → Domains → Add**, enter the subdomain.
2. At your DNS provider, add the record Vercel shows you — usually a **CNAME** from
   `flowpack` → `cname.vercel-dns.com` (Vercel displays the exact target).
3. Wait for DNS to propagate (minutes to an hour); Vercel issues the SSL cert automatically.
4. Set this domain as the **Production** domain so it's the canonical URL.

---

## Part 3 — Push to GitHub

If the repo isn't on GitHub yet:

```bash
git init
git add .
git commit -m "FlowPack: six n8n workflows + showcase site"
git branch -M main
git remote add origin https://github.com/charanreddy-27/n8n-productivity-pack.git
git push -u origin main
```

`node_modules`, `.next`, and the local `/skills` folder are already in `.gitignore`.

---

## ✅ Manual checklist — the things only you can do

The code is done. These are the human steps to make it land:

1. **Confirm/create the GitHub repo** and update the URL in [`lib/site.ts`](./lib/site.ts)
   (`repo`) if it differs from `n8n-productivity-pack`. It's referenced across the site and docs.
2. **Deploy to Vercel** (Part 1) and copy the production URL.
3. **Set the live URL** in `lib/site.ts` (`url`) + `robots.txt` + `sitemap.xml`, then redeploy.
4. **Drop in a real screenshot/GIF.** Capture the live site (the hero with a node graph, or the
   workflow modal open) and save it as `docs/preview.png`; update the image link at the top of
   [README.md](./README.md). A short GIF of opening a workflow modal is even better.
5. **Add the LinkedIn post link.** Once you post, paste the URL into `lib/site.ts` (`linkedinPost`)
   — the About-the-Project page auto-links it. Redeploy.
6. **Point DNS** if you want the custom domain (Part 2).
7. **(For the actual automations)** Stand up n8n, import the files from `/workflows`, add your
   credentials (Gmail, Calendar, Sheets, Telegram, Anthropic), re-select the calendar/sheet
   dropdowns, and activate. None of this is needed for the *site* to work — only to run the flows.
8. **Post on LinkedIn.** A starter is in [the next section](#linkedin-post-starter).

---

## LinkedIn post starter

Edit to taste — keep it in your voice:

> I got tired of doing the same ten minutes of admin every morning, so I taught six small robots to
> do it for me.
>
> FlowPack is six self-hosted n8n workflows that run my day: a morning briefing, a filtered job
> digest, a Telegram-to-spreadsheet capture inbox, a calendar agenda, a weekly GitHub-trending
> email, and an AI summarizer endpoint backed by Claude.
>
> The fun part: I built a site that renders each workflow's *real* node graph straight from its
> JSON — so you can read the wiring and download the file to run yourself.
>
> Live: <your-url>
> Code + write-up: <your-repo>
>
> Built with n8n, Next.js and a bit of stubbornness. #automation #n8n #AI #buildinpublic

---

## Troubleshooting

**`PageNotFoundError: /robots.txt` or `Invalid URL` from `@vercel/og` during `next build`.**
This happens only when the project folder path contains a space (this one is `my N8N flows`).
It's already worked around: robots/sitemap/manifest are static files in `/public`, and the OG image
route is `force-dynamic`. To build the OG image locally too, clone into a folder with no spaces.

**Fonts look wrong locally.** `next/font` self-hosts JetBrains Mono + IBM Plex Sans at build; if a
corporate proxy blocks the font fetch during build, the build still succeeds and falls back to the
system stack defined in `tailwind.config.ts`.

**The contact form opens an email client.** That's intentional — it's a `mailto:` form with no
backend, so it works on a static deploy. To collect submissions instead, wire the form to a service
like Formspree or a Vercel serverless route.
