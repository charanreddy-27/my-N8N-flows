import type { N8nWorkflow, WorkflowMeta } from "@/lib/types";

import w1 from "@/workflows/01-daily-morning-briefing.json";
import w2 from "@/workflows/02-daily-job-digest.json";
import w3 from "@/workflows/03-telegram-quick-capture.json";
import w4 from "@/workflows/04-daily-calendar-agenda.json";
import w5 from "@/workflows/05-weekly-github-trending.json";
import w6 from "@/workflows/06-ai-text-summarizer-webhook.json";

const graphs = [w1, w2, w3, w4, w5, w6] as unknown as N8nWorkflow[];

export const WORKFLOWS: WorkflowMeta[] = [
  {
    id: "morning-briefing",
    num: "01",
    title: "Daily Morning Briefing",
    tagline: "Weather, top Hacker News, and a quote — in my inbox before coffee.",
    file: "01-daily-morning-briefing.json",
    trigger: "Daily · 7:00 AM",
    triggerKind: "schedule",
    cadence: "0 7 * * *",
    needs: ["Gmail"],
    accent: "#F59E0B",
    icon: "sunrise",
    why: "I was opening five tabs every morning to learn the same three things. Now they come to me.",
    summary:
      "Three public APIs fire in parallel — Open-Meteo for Bengaluru weather, the Hacker News front page, and a quote of the day — then a Code node stitches them into one clean HTML email. No API keys for the data sources; the only credential is Gmail.",
    steps: [
      { title: "Fan-out fetch", desc: "One trigger fires three HTTP requests at once — weather, HN, quote." },
      { title: "Merge & template", desc: "A Code node reads all three results and builds a single responsive HTML email." },
      { title: "Send", desc: "Gmail delivers the briefing. Total run time: under two seconds." },
    ],
    highlight: {
      label: "Mapping WMO weather codes to plain English",
      code: `const wmap = { 0:'Clear sky', 1:'Mainly clear', 2:'Partly cloudy',
  3:'Overcast', 45:'Fog', 61:'Light rain', 95:'Thunderstorm' };
const cond = wmap[cur.weather_code] || 'N/A';`,
    },
    graph: graphs[0],
  },
  {
    id: "job-digest",
    num: "02",
    title: "Daily Job Digest",
    tagline: "Pulls fresh roles, filters them against my skills, emails the matches.",
    file: "02-daily-job-digest.json",
    trigger: "Daily · 9:00 AM",
    triggerKind: "schedule",
    cadence: "0 9 * * *",
    needs: ["Gmail"],
    accent: "#22C55E",
    icon: "briefcase",
    why: "Job boards are noise. I wanted a filter that only surfaces roles that actually mention what I do.",
    summary:
      "Hits the RemoteOK feed, then a Code node scores every listing against a keyword set — Python, React, ML, LLM, DevOps and friends — keeps the matches, and formats the top 15 into an email. The keyword array is the whole tuning surface: edit one line, change what you see.",
    steps: [
      { title: "Fetch", desc: "An HTTP request pulls the live RemoteOK job feed with a polite User-Agent." },
      { title: "Filter", desc: "Each role is flattened to a haystack string and matched against my keyword list." },
      { title: "Format & send", desc: "Top matches become a tidy list and land in my inbox at 9 AM." },
    ],
    highlight: {
      label: "Keyword matching across title, tags and description",
      code: `const matches = jobs.filter(j => {
  const hay = ((j.position||'') + ' ' + (j.description||'') + ' ' +
    (j.tags||[]).join(' ')).toLowerCase();
  return keywords.some(k => hay.includes(k));
}).slice(0, 15);`,
    },
    graph: graphs[1],
  },
  {
    id: "telegram-capture",
    num: "03",
    title: "Telegram Quick Capture",
    tagline: "Text a bot a thought; it lands in a spreadsheet and replies to confirm.",
    file: "03-telegram-quick-capture.json",
    trigger: "On Telegram message",
    triggerKind: "event",
    cadence: "Event-driven",
    needs: ["Telegram", "Google Sheets"],
    accent: "#38BDF8",
    icon: "capture",
    why: "Ideas show up when my hands are full. The lowest-friction capture I own is a text message.",
    summary:
      "An event-driven flow — not a schedule. A Telegram bot trigger fires the instant I message it, appends a timestamped row to a Google Sheet, then sends a confirmation back to the same chat so I know it stuck. The round-trip closes the loop in one tap.",
    steps: [
      { title: "Listen", desc: "The Telegram trigger waits for any message to the bot." },
      { title: "Append", desc: "Timestamp, note text and sender map straight into Google Sheets columns." },
      { title: "Confirm", desc: "The bot replies in the same chat — capture confirmed, no app-switching." },
    ],
    highlight: {
      label: "Mapping the message straight into sheet columns",
      code: `"Timestamp": "={{ $now.toISO() }}",
"Note":      "={{ $json.message.text }}",
"From":      "={{ $json.message.from.first_name }}"`,
    },
    graph: graphs[2],
  },
  {
    id: "calendar-agenda",
    num: "04",
    title: "Daily Calendar Agenda",
    tagline: "Today's Google Calendar, formatted and emailed at 7:30 — even on empty days.",
    file: "04-daily-calendar-agenda.json",
    trigger: "Daily · 7:30 AM",
    triggerKind: "schedule",
    cadence: "30 7 * * *",
    needs: ["Google Calendar", "Gmail"],
    accent: "#A78BFA",
    icon: "calendar",
    why: "I want the shape of my day before I open my laptop — not after I'm already behind.",
    summary:
      "Reads every event between midnight and midnight in my timezone, formats start times in IST, and emails the agenda. It uses alwaysOutputData so an empty day still produces an email — 'No events today. Enjoy the focus time.' — instead of a silent failure.",
    steps: [
      { title: "Query", desc: "Pull today's events with a timeMin/timeMax window and single-event expansion." },
      { title: "Format", desc: "A Code node renders each event with a localized IST start time." },
      { title: "Always send", desc: "Empty days still email — the handled empty state is the whole point." },
    ],
    highlight: {
      label: "A real empty state, not a silent no-op",
      code: `\${ list || '<li>No events today. Enjoy the focus time.</li>' }`,
    },
    graph: graphs[3],
  },
  {
    id: "github-trending",
    num: "05",
    title: "Weekly GitHub Trending",
    tagline: "The week's fastest-rising Python & JavaScript repos, every Monday.",
    file: "05-weekly-github-trending.json",
    trigger: "Mondays · 9:00 AM",
    triggerKind: "schedule",
    cadence: "0 9 * * 1",
    needs: ["Gmail"],
    accent: "#E2E8F0",
    icon: "trending",
    why: "Staying current shouldn't mean doomscrolling. One curated email a week keeps me honest.",
    summary:
      "Two parallel GitHub Search calls — one for Python, one for JavaScript — each scoped to repos created in the last seven days and ranked by stars. A Code node merges both into a single digest. The date math is done inline in the URL with n8n's Luxon helpers, so there's no extra node just to compute 'seven days ago'.",
    steps: [
      { title: "Two queries", desc: "Parallel searches for Python and JavaScript, created in the last 7 days." },
      { title: "Rank", desc: "GitHub returns them sorted by stars; I take the top five of each." },
      { title: "Digest", desc: "One Code node builds a two-section email and Gmail ships it Monday morning." },
    ],
    highlight: {
      label: "Inline date math in the request URL",
      code: `q=created:>{{ $today.minus({ days: 7 }).toFormat('yyyy-MM-dd') }}
  +language:python&sort=stars&order=desc&per_page=5`,
    },
    graph: graphs[4],
  },
  {
    id: "ai-summarizer",
    num: "06",
    title: "AI Text Summarizer",
    tagline: "POST text to a webhook; Claude returns five bullets and an action item.",
    file: "06-ai-text-summarizer-webhook.json",
    trigger: "HTTP webhook",
    triggerKind: "webhook",
    cadence: "On request",
    needs: ["Anthropic API"],
    accent: "#C084FC",
    icon: "ai",
    why: "A reusable summarize endpoint I can call from anything — a script, a shortcut, another workflow.",
    summary:
      "A synchronous webhook: POST { text } and the same request gets the summary back. It calls the Anthropic Messages API with claude-haiku-4-5 for speed, keeps the key in an n8n credential (never in the node body), and uses responseMode: responseNode so the caller waits for Claude and receives clean JSON.",
    steps: [
      { title: "Receive", desc: "A POST webhook accepts JSON with a text (or url) field." },
      { title: "Summarize", desc: "Claude Haiku is prompted for five bullets plus one action item." },
      { title: "Respond", desc: "The Respond node returns { summary } to the original caller, synchronously." },
    ],
    highlight: {
      label: "Building the Anthropic request body inline",
      code: `JSON.stringify({
  model: "claude-haiku-4-5-20251001",
  max_tokens: 700,
  messages: [{ role: "user",
    content: "Summarize ... into 5 bullets, then one action item:\\n\\n"
      + ($json.body.text || $json.body.url || "") }]
})`,
    },
    graph: graphs[5],
  },
];

export function getWorkflow(id: string): WorkflowMeta | undefined {
  return WORKFLOWS.find((w) => w.id === id);
}

/** Aggregate stats used in the hero. */
export const STATS = {
  workflows: WORKFLOWS.length,
  nodes: graphs.reduce((sum, g) => sum + g.nodes.length, 0),
  integrations: Array.from(new Set(WORKFLOWS.flatMap((w) => w.needs))).length,
  monthlyCost: 0,
};
