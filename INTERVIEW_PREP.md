# FlowPack — Interview Prep

Notes to rehearse from before talking about this project. Read it out loud once or twice; the goal
is to sound like you *built* it (you did), not like you *memorized* it.

---

## The 30-second elevator pitch

> FlowPack is six n8n workflows I self-host to run the admin around my day — a morning briefing, a
> filtered job digest, a Telegram-to-spreadsheet capture inbox, a calendar agenda, a weekly GitHub
> trending email, and an AI summarizer webhook backed by Claude. I also built a Next.js site that
> renders each workflow's *real* node graph straight from its JSON, so you can read the wiring and
> download the file. It's small, but it's honest production tooling — parallel API calls, defensive
> parsing, secrets in credentials, real empty states.

---

## The 2-minute walkthrough

Use this when someone says "walk me through this project."

1. **The problem.** "Every morning I did the same ten minutes of admin — weather, jobs, calendar,
   GitHub. I wanted that pushed to me, not pulled by me. So I built six automations in n8n, which is
   an open-source, self-hostable workflow tool."

2. **The shape.** "They all follow one pattern: a trigger, then fetch-and-shape, then deliver.
   Three trigger styles on purpose — cron schedules, an event-driven Telegram trigger, and an
   on-demand HTTP webhook — so it's a little tour of how automations get kicked off."

3. **A concrete one.** "The morning briefing fans out from one trigger to three APIs in parallel —
   Open-Meteo, Hacker News, a quote service — and a JavaScript Code node merges them into one HTML
   email. Runs in under two seconds, no API keys for the data sources, only Gmail."

4. **The interesting engineering.** "The bits I'm proud of are the unglamorous ones. RemoteOK
   sometimes returns its array double-wrapped, so the job digest normalizes shape before filtering —
   otherwise it silently matches nothing. The AI summarizer is a *synchronous* webhook, so the
   caller waits for Claude and gets JSON back in the same request. And the calendar flow handles the
   empty day instead of failing on it."

5. **The showcase.** "Then I built a Next.js site that reads the actual workflow JSON and renders it
   as an SVG node graph — using the node positions and connection map n8n already stores. So the
   diagrams can't drift from reality; they *are* the reality. You can copy or download any workflow
   from the page."

6. **The point.** "It mirrors my day-job instinct — make the machine do the boring part — at a scale
   I could ship end to end and document properly. Self-hosted, zero SaaS bills, secrets never in git."

---

## STAR stories

### STAR 1 — The silent-failure bug (defensive parsing)

- **Situation.** The job digest emailed me "0 matches" for two days even though RemoteOK clearly had
  matching roles.
- **Task.** Find why a working filter suddenly matched nothing — with no error to point at.
- **Action.** I logged the raw node output and found the feed was sometimes returned as a single item
  wrapping the whole array (`[[...jobs]]`) instead of a flat array. My filter was iterating the
  wrapper, not the jobs. I added a normalization step that unwraps a single array-wrapped item before
  filtering, and made the keyword match run over a flattened title + tags + description string.
- **Result.** The digest became reliable regardless of response shape. The lesson stuck: an
  automation that *silently* does nothing is worse than one that errors loudly — so now I normalize
  inputs and prefer visible empty states.

### STAR 2 — A real AI endpoint, not a fire-and-forget (synchronous webhook)

- **Situation.** I wanted a reusable "summarize this" endpoint I could call from a script, a phone
  shortcut, or another workflow.
- **Task.** Make n8n behave like a synchronous API: send text, get a structured summary back in the
  same HTTP request.
- **Action.** Used a webhook with `responseMode: responseNode`, called the Anthropic Messages API
  with `claude-haiku-4-5` for speed, built the request body inline, kept the API key in a Header Auth
  credential (never in the node body), and returned `{ summary }` from a Respond node.
- **Result.** One endpoint — `POST /webhook/summarize` — returns five bullets and an action item in a
  couple of seconds. Cheap, fast, and safe to share because the key is isolated in a credential.

### STAR 3 — Diagrams that can't lie (the node-graph renderer)

- **Situation.** I wanted the showcase to *prove* the workflows, not just describe them — and
  hand-drawn diagrams always drift from the real thing.
- **Task.** Render each workflow's actual topology from the file I'd import into n8n.
- **Action.** Wrote a pure server component that reads n8n's stored node positions and `connections`
  map, computes an SVG viewBox from the bounding box, colours nodes by type, and draws Bézier edges
  with an animated dash overlay. No layout library, no client JS.
- **Result.** Every graph on the site is generated from the source of truth, server-rendered into the
  HTML for free performance and SEO, and guaranteed to match what you download.

---

## Likely technical Q&A

**Q: Why n8n instead of writing scripts or using Zapier/Make?**
Self-hostable and open-source, so there's no per-run billing and no vendor lock — the whole thing
runs on my own box for ₹0/month. It's also visual where that helps (you can *see* a fan-out) and
drops to JavaScript Code nodes where logic gets interesting. Best of both.

**Q: Why a Code node instead of n8n's built-in nodes?**
For anything beyond a single field map, ten lines of readable JavaScript beat a chain of UI toggles
you can't diff or reason about. I use built-in nodes for I/O and credentials, Code nodes for logic.

**Q: How do you handle secrets?**
Every key and token lives in an n8n credential, never pasted into a node or committed. Google uses
OAuth2, Telegram a bot token, Anthropic a Header Auth credential. That's *why* the JSON files are
safe to publish unredacted.

**Q: What happens when an external API is down or changes shape?**
Today: the job digest normalizes response shape defensively, and the calendar flow has a real empty
state. Honestly, the gap is failure alerting — see "What I'd improve next." Right now a hard failure
just means a missing email, which I'd notice; for a shared tool I'd add retries and a dead-man's alert.

**Q: Why Claude Haiku specifically?**
The summarizer wants fast and cheap more than it wants the absolute best prose. Haiku 4.5 is quick
and inexpensive while still genuinely good, and the model id is a one-line change if I want to trade
up to Sonnet for higher-quality output.

**Q: How does the site render the graphs — is it a graph library?**
No library. n8n already stores node `(x,y)` positions and a connections map, so layout is given. A
pure SVG component computes the viewBox, colours nodes by type, and draws Bézier edges. It's
server-rendered, so there's no client-side cost.

**Q: Why does the OG image route force dynamic?**
A local quirk: `@vercel/og` fails at build when the project folder has a space in its name (mine is
`my N8N flows`). Forcing the route to render on demand sidesteps the build-time prerender; on Vercel
the path has no space, so it generates per request. I also serve robots/sitemap as static files for
the same reason. Documented in PROJECT_DEEP_DIVE.md.

**Q: How is the timezone handled?**
Every workflow pins `Asia/Kolkata` in its settings and formats times explicitly with that zone.
Getting that wrong was an early bug — events showed up an hour off — so it's deliberate now.

---

## What I'd improve next

Shows growth and self-awareness — say these honestly:

1. **Failure alerting.** Right now a failed run is a missing email. I'd add retry logic on the HTTP
   nodes and a "this workflow hasn't run successfully in 24h" dead-man's alert. That's the difference
   between personal tooling and something I'd hand to a teammate.
2. **An India-specific job source.** RemoteOK is remote-first; I'd add a Bengaluru/Hyderabad source
   (a board API or RSS) and dedupe across sources.
3. **Config over code.** The job-digest keyword list lives in the Code node. For a shared version I'd
   lift tunables (keywords, recipients, counts) into a small config so non-engineers can adjust them.
4. **Tests for the renderer.** The node-graph layout math deserves a couple of unit tests around the
   bounding-box and edge calculations so a future refactor can't silently break a diagram.
5. **A run-history view.** The showcase could read n8n's execution data and show "last run / success"
   per workflow — turning a brochure into a small dashboard.

---

## Smart questions to ask the interviewer

- "Where does this team draw the line between buying a SaaS automation and building/self-hosting one?"
- "When an automated job fails at 3 a.m., what's the current path — who finds out, and how?"
- "How much of your LLM work is prompt-and-API versus heavier infrastructure, and where's it heading?"
- "What's a piece of internal tooling here that everyone relies on but nobody owns?"
- "If I shipped something like this in my first month, what would make it land well — or badly — with the team?"
