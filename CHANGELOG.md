# Changelog

All notable changes to FlowPack. Dates are month-level — this was built in spare hours, not sprints.

## [1.0.0] — June 2026

The first public release: six workflows + the showcase site.

### Workflows
- **Daily Morning Briefing** — parallel fan-out to Open-Meteo, Hacker News, and a quote API; one
  Code node templates a single HTML email. (cron, 7:00)
- **Daily Job Digest** — RemoteOK feed, defensive shape-normalization, keyword filtering. (cron, 9:00)
- **Telegram Quick Capture** — event-driven bot trigger → Google Sheets append → confirmation reply.
- **Daily Calendar Agenda** — Google Calendar window query with a real handled empty state. (cron, 7:30)
- **Weekly GitHub Trending** — two parallel GitHub Search calls with inline Luxon date math. (cron, Mon 9:00)
- **AI Text Summarizer** — synchronous webhook → Claude Haiku 4.5 → JSON response.

### Showcase site
- Next.js 14 (App Router) + TypeScript + Tailwind, themed from a local UI/UX design skill
  ("code dark + run green", JetBrains Mono / IBM Plex Sans).
- `NodeGraph` — renders each workflow's real topology as SVG from its node positions and connections.
- `WorkflowExplorer` — card grid + accessible detail modal with Flow / Walk-through / JSON tabs,
  copy-to-clipboard, and download.
- `/about` and `/about-project` pages; mailto contact card; animated, reduced-motion-aware reveals.
- SEO: dynamic OG/Twitter image via `@vercel/og`, static `robots.txt` / `sitemap.xml` / manifest,
  SVG favicon, full Open Graph + Twitter metadata.

### Known workarounds
- Static metadata files + `force-dynamic` OG route to sidestep a Next/`@vercel/og` build bug that
  only triggers when the project path contains a space. See `PROJECT_DEEP_DIVE.md` §5.

## [Unreleased] — ideas
- Failure alerting (HTTP retries + a "hasn't run in 24h" dead-man's alert).
- An India-specific job source with cross-source dedupe.
- Unit tests for the node-graph layout math.
- A per-workflow "last run / success" view sourced from n8n execution data.
