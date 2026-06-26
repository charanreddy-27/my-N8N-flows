<div align="center">

# ⚡ FlowPack

### Six n8n workflows that run my day before I'm awake.

Weather, jobs, my calendar, the week's best repos, a Telegram capture inbox, and an AI
summarizer endpoint — all self-hosted in [n8n](https://n8n.io), all wired by hand.
This repo is the workflows **and** a showcase site that renders each one as a live node graph.

[**Live demo →**](https://flowpack.charanreddy.dev) · [The story](./PROJECT_DEEP_DIVE.md) · [Deploy it](./DEPLOYMENT.md)

![FlowPack — six self-hosted n8n workflows](./docs/preview.svg)

<!-- This is a vector placeholder banner. Swap in a real screenshot/GIF of the live site
     (docs/preview.png) and update this link before sharing. See DEPLOYMENT.md → checklist. -->

</div>

---

## What this is

I kept doing the same ten minutes of admin every morning — checking weather, scanning jobs,
opening my calendar, skimming repos. So I taught a handful of small robots to do it for me.
**FlowPack** is those robots: six production-ready n8n automations I actually use daily, plus a
Next.js site that lets you read the wiring instead of taking my word for it.

Every workflow is a `.json` you can import into your own n8n. The site renders each one's real
node topology as SVG — laid out straight from the node positions and connections in the file —
so what you see is what imports.

## The six workflows

| # | Workflow | What it does | Trigger | Needs |
|---|----------|--------------|---------|-------|
| 01 | **Daily Morning Briefing** | Weather + top Hacker News + quote of the day, emailed each morning | Daily 7:00 | Gmail |
| 02 | **Daily Job Digest** | Pulls jobs, filters by my skills, emails the matches | Daily 9:00 | Gmail |
| 03 | **Telegram Quick Capture** | Text a bot → it logs the note to a Google Sheet and replies | On message | Telegram, Sheets |
| 04 | **Daily Calendar Agenda** | Today's Google Calendar, formatted and emailed — even on empty days | Daily 7:30 | Calendar, Gmail |
| 05 | **Weekly GitHub Trending** | The week's fastest-rising Python & JS repos | Mondays 9:00 | Gmail |
| 06 | **AI Text Summarizer** | `POST` text to a webhook → Claude returns 5 bullets + an action item | HTTP webhook | Anthropic API |

All schedules run in **Asia/Kolkata**. The workflow files live in [`/workflows`](./workflows).

## Features of the showcase

- **Live node graphs** — each workflow's real n8n topology, rendered as SVG from its JSON.
- **Copy or download any workflow** — grab the exact file and import it into your own n8n.
- **Plain-English walk-throughs** — how each flow runs, plus the one genuinely interesting code bit.
- **Three trigger styles on display** — cron schedules, an event-driven Telegram trigger, an on-demand webhook.
- **Fast, accessible, responsive** — static Next.js, keyboard-navigable, dark by design, ~100 kB first load.

## Tech stack

**Automations:** n8n · JavaScript Code nodes · cron · HTTP webhooks · Gmail / Calendar / Sheets (OAuth) · Telegram Bot API · Anthropic Claude (Haiku 4.5)

**Showcase site:** Next.js 14 (App Router) · TypeScript · Tailwind CSS · `next/font` · `@vercel/og` · deployed on Vercel

Design language was generated and checked with a local UI/UX design-intelligence skill — dark
"code + run green" theme, JetBrains Mono / IBM Plex Sans, WCAG-minded contrast and focus states.

## Run it locally

```bash
git clone https://github.com/charanreddy-27/n8n-productivity-pack.git
cd n8n-productivity-pack
npm install
npm run dev          # http://localhost:3000
```

Build for production:

```bash
npm run build && npm start
```

### Use the actual workflows

The site is the brochure; the workflows are the product. To run them, you need a local n8n:

```bash
npx n8n                # then open http://localhost:5678
```

Import any file from [`/workflows`](./workflows) via **Workflows → ⋮ → Import from File**, attach
your own credentials, re-select the dropdowns, and activate. Full setup notes are in
[PROJECT_DEEP_DIVE.md](./PROJECT_DEEP_DIVE.md).

## Project docs

- 📖 [**PROJECT_DEEP_DIVE.md**](./PROJECT_DEEP_DIVE.md) — architecture, data flow, the hard parts.
- 🎤 [**INTERVIEW_PREP.md**](./INTERVIEW_PREP.md) — walkthrough, elevator pitch, STAR stories, Q&A.
- 🚀 [**DEPLOYMENT.md**](./DEPLOYMENT.md) — ship to Vercel, plus the manual checklist.
- 📝 [**CHANGELOG.md**](./CHANGELOG.md) — how it came together.

---

## About the developer

**Chanda Charan Reddy** — AI & Automation Engineer, Bangalore.

I ship production LLM systems — a Springer-published model that reads chest X-rays well enough for
a radiologist to take seriously, and document pipelines that run themselves. Before that, I wrote
real-time control code for jet engines at DRDO, where a millisecond of lag isn't a bug — it's a
flameout. FlowPack is the friendly, small-scale corner of a much bigger workshop.

This is one project. There are 18 more (and those jet engines) over at **[charanreddy.dev](https://www.charanreddy.dev)**.

[Portfolio](https://www.charanreddy.dev) · [LinkedIn](https://www.linkedin.com/in/chandacharanreddy/) · [GitHub](https://github.com/charanreddy-27) · [Book a call](https://cal.com/charanreddy-27/30min) · [Email](mailto:charanreddychanda@gmail.com)

> Want to build something — or break something interesting? Let's talk.

<sub>Crafted with intent. Available for new projects.</sub>
