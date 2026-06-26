# FlowPack — Deep Dive

This is the engineering companion to the [README](./README.md). It covers how the workflows are
built, how the showcase site renders them, the decisions that mattered, and how the genuinely
fiddly parts actually work.

---

## 1. Two things in one repo

FlowPack is deliberately two artifacts living together:

1. **The product** — six n8n workflows in [`/workflows`](./workflows). These are the real automations I run.
2. **The showcase** — a Next.js site that reads those JSON files and renders them as interactive node graphs.

The showcase imports the *exact same files* you'd import into n8n. There's no second copy of the
data, no hand-drawn diagrams that drift from reality. The site is a lens on the source of truth.

```
my N8N flows/
├── workflows/                 # the product — import these into n8n
│   ├── 01-daily-morning-briefing.json
│   ├── 02-daily-job-digest.json
│   ├── 03-telegram-quick-capture.json
│   ├── 04-daily-calendar-agenda.json
│   ├── 05-weekly-github-trending.json
│   └── 06-ai-text-summarizer-webhook.json
├── app/                       # Next.js App Router
│   ├── layout.tsx             # fonts + metadata (OG, Twitter, favicon, manifest)
│   ├── page.tsx               # landing page
│   ├── about/page.tsx         # About Me
│   ├── about-project/page.tsx # About the Project
│   ├── opengraph-image.tsx    # dynamic social card via @vercel/og
│   ├── twitter-image.tsx      # re-exports the OG card
│   └── not-found.tsx
├── components/
│   ├── NodeGraph.tsx          # the centerpiece — JSON → SVG DAG
│   ├── WorkflowExplorer.tsx   # the card grid + detail modal (tabs, copy, download)
│   ├── Nav.tsx · Footer.tsx · ContactCard.tsx · ContactForm.tsx
│   ├── Reveal.tsx             # IntersectionObserver scroll reveal
│   ├── CopyButton.tsx
│   └── icons.tsx              # one consistent inline-SVG icon set (no emojis as icons)
├── lib/
│   ├── workflows.ts           # curated metadata, imports the 6 JSON files, derived stats
│   ├── types.ts               # n8n node/connection types + WorkflowMeta
│   └── site.ts                # name, links, identity (single source of truth)
└── public/                    # favicon, robots.txt, sitemap.xml, manifest, preview image
```

---

## 2. How the node graph renders (the interesting bit)

[`components/NodeGraph.tsx`](./components/NodeGraph.tsx) turns a raw n8n workflow into an SVG
directed graph. It's a pure, server-rendered component — no client JS, no layout library.

n8n already stores an `(x, y)` position for every node and a `connections` map describing the
edges. So the layout is *given* — I don't need a force-directed solver. The work is:

1. **Compute the viewBox** from the bounding box of all node positions (+ padding), so the graph
   scales to any container while keeping the author's hand-placed layout.
2. **Categorize each node** by its `type` string (`scheduleTrigger`, `httpRequest`, `code`,
   `gmail`, …) to assign a colour and a short label. Triggers and webhooks are green — the "run"
   accent — so the entry point reads instantly.
3. **Draw edges** by walking the `connections` object. Each edge is a cubic Bézier from the source
   node's right edge to the target's left edge, with a control-point offset proportional to the
   horizontal gap. A second dashed path animates along the same curve to imply data flowing
   (paused under `prefers-reduced-motion`).

```ts
// edges from the connections graph
for (const [src, conn] of Object.entries(graph.connections)) {
  const from = byName.get(src);
  for (const group of conn.main ?? []) {
    for (const target of group) {
      const to = byName.get(target.node);
      edges.push({
        x1: from.position[0] + BOX_W, y1: from.position[1] + BOX_H / 2,
        x2: to.position[0],          y2: to.position[1] + BOX_H / 2,
        color: categorize(from.type).color,
      });
    }
  }
}
```

Because it's pure SVG with no client bundle, every graph is server-rendered into the HTML — great
for performance and for crawlers, and it means the modal can show a complex flow with zero
hydration cost.

---

## 3. The workflow pattern

Every flow follows the same spine: **trigger → fetch & shape → deliver.** Learn it once, read all six.

| Stage | Nodes used | Notes |
|-------|-----------|-------|
| Trigger | `scheduleTrigger`, `telegramTrigger`, `webhook` | Cron, event, or HTTP — three styles on display |
| Fetch & shape | `httpRequest`, `code` | HTTP nodes pull APIs (often in parallel); Code nodes (JS) merge/filter/template |
| Deliver | `gmail`, `googleSheets`, `telegram`, `respondToWebhook` | Email, a sheet row, a chat reply, or a JSON response |

A few patterns worth calling out:

- **Parallel fan-out (Briefing).** One trigger fans out to three HTTP nodes at once; a Code node
  reads all three with `$('Node Name').first().json` and templates a single email. Fan-out keeps
  the run under two seconds.
- **Defensive parsing (Job Digest).** RemoteOK occasionally returns its array double-wrapped. The
  Code node normalizes shape *before* filtering — otherwise the keyword filter silently matches
  nothing and you get an empty inbox with no error.
  ```js
  let raw = $('RemoteOK Jobs').all().map(i => i.json);
  if (raw.length === 1 && Array.isArray(raw[0])) raw = raw[0];   // unwrap
  ```
- **Inline date math (GitHub Trending).** "Seven days ago" is computed right in the request URL
  using n8n's Luxon helpers — `{{ $today.minus({ days: 7 }).toFormat('yyyy-MM-dd') }}` — so there's
  no extra node just to make a date.
- **Synchronous webhook (AI Summarizer).** `responseMode: responseNode` makes the webhook *wait*
  for Claude and return clean JSON in the same request, so the flow behaves like an API.
- **Real empty states (Calendar Agenda).** `alwaysOutputData` plus a fallback string means a day
  with no events still emails "Enjoy the focus time" instead of failing quietly.

---

## 4. Security model

Nothing secret is ever in a node or in git:

- **Google (Gmail, Calendar, Sheets)** use OAuth2 credentials. The redirect URI must be exactly
  `http://localhost:5678/rest/oauth2-credential/callback`.
- **Telegram** uses a Bot API token stored as a credential.
- **Anthropic** uses an n8n **Header Auth** credential (`x-api-key`) attached to the HTTP node —
  the key never appears in the request body or the exported JSON.

That's why the workflow files in this repo are safe to publish as-is: the only placeholders are a
Google Sheet ID (workflow 03) and the credential references, which n8n resolves at runtime.

---

## 5. Showcase architecture notes

- **Single source of truth.** `lib/site.ts` holds identity and links; `lib/workflows.ts` holds the
  curated metadata and imports the six JSON files. Stats in the hero (`6 workflows`, `N nodes`) are
  *derived* from the actual files, so they can't go stale.
- **Design system as data.** Colours, fonts, and effects came from a local UI/UX design-intelligence
  skill and are encoded in `tailwind.config.ts`. The theme is "code dark + run green": `#0F172A`
  background, `#22C55E` action colour, JetBrains Mono headings, IBM Plex Sans body.
- **Accessibility.** Skip link, visible focus rings, `aria-modal` dialog with Escape-to-close and
  focus restoration, semantic landmarks, labelled form inputs, and `prefers-reduced-motion` honoured
  for both scroll reveals and the animated graph edges.
- **Performance.** Static prerender for all content pages (~100 kB first load JS), self-hosted fonts
  via `next/font`, pure-SVG graphs with no client cost, and the OG image generated on demand.

### One gotcha worth documenting

`@vercel/og` and Next's metadata-file routes (`robots`, `sitemap`) fail to build **only** when the
local project folder contains a space — this repo's working folder is `my N8N flows`. Fixes:

- `robots.txt`, `sitemap.xml`, and the web manifest are served as **static files** from `/public`.
- The OG image route is marked `export const dynamic = "force-dynamic"`, so it renders on demand at
  runtime instead of being prerendered during `next build`.

On Vercel the deploy path has no space, so the image generates normally. (Cloning into a
space-free folder also makes it work locally.)

---

## 6. What I'd improve next

See [INTERVIEW_PREP.md → "What I'd improve next"](./INTERVIEW_PREP.md#what-id-improve-next) for the
honest list — retries/alerting on failed runs, an India-specific job source, and a couple of
refactors I'd make if this graduated from "personal tooling" to "shared tool".
