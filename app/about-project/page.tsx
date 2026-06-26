import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import { Icons } from "@/components/icons";
import { site } from "@/lib/site";
import { STATS } from "@/lib/workflows";

export const metadata: Metadata = {
  title: "About the project",
  description:
    "Why FlowPack exists, how it was built, the decisions and the part that broke everything — six self-hosted n8n workflows, told honestly.",
  alternates: { canonical: "/about-project" },
};

const timeline = [
  {
    date: "Feb 2026",
    title: "The morning-tab problem",
    body: "It started as a complaint, not a project. Every morning began the same way: weather tab, jobs tab, calendar tab, GitHub tab. Ten minutes of context-loading before I'd done anything. I wanted that to arrive, not be fetched.",
  },
  {
    date: "Mar 2026",
    title: "Scoping — one flow, end to end",
    body: "Rather than design all six up front, I built the Morning Briefing properly: three parallel API calls, one Code node, one email. Getting one workflow truly clean told me what the other five should look like.",
  },
  {
    date: "Apr 2026",
    title: "The pack takes shape",
    body: "Job digest, calendar agenda, and the Telegram capture inbox landed in quick succession — they share the same trigger → fetch → deliver spine, so each was faster than the last.",
  },
  {
    date: "Late Apr 2026",
    title: "The part that broke everything",
    body: "Two days lost to gremlins. RemoteOK sometimes returns its array double-wrapped, so my filter silently matched nothing. Google's OAuth redirect URI has to be character-perfect. And every date was an hour off until I pinned Asia/Kolkata in every single workflow. Unglamorous, and exactly the work that makes the difference.",
    hard: true,
  },
  {
    date: "May 2026",
    title: "Teaching it to think",
    body: "Added the AI summarizer: a synchronous webhook that hands text to Claude and returns five bullets and an action item. Mirrors my day-job LLM work, shrunk to a single reusable endpoint.",
  },
  {
    date: "May–Jun 2026",
    title: "Polish & this showcase",
    body: "Real empty states, email HTML that survives Gmail, keyword tuning — then this site: live node graphs rendered straight from each workflow's JSON, so you can read the wiring instead of taking my word for it.",
  },
];

const features = [
  {
    icon: Icons.layers,
    title: "Live node graphs",
    body: "Every workflow renders its real n8n topology as SVG — laid out from the actual node positions and connections in the JSON. What you see is what imports.",
  },
  {
    icon: Icons.download,
    title: "Copy or download any workflow",
    body: "Each card hands you the exact JSON. Drop it into n8n → Import from File, attach your own credentials, and it runs.",
  },
  {
    icon: Icons.zap,
    title: "Three trigger styles",
    body: "Cron schedules, an event-driven Telegram trigger, and an on-demand HTTP webhook — a small tour of how automations actually get kicked off.",
  },
  {
    icon: Icons.ai,
    title: "A real AI endpoint",
    body: "POST text, get a structured summary back from Claude — synchronously, with the API key safely in a credential.",
  },
];

const decisions = [
  {
    title: "Defensive parsing over trust",
    body: "RemoteOK's response shape isn't guaranteed, so the job digest normalizes it before filtering: if it arrives as a single array-wrapped item, unwrap it first. One line that turns a silent empty inbox into a reliable one.",
  },
  {
    title: "Inline date math, no extra nodes",
    body: "The GitHub digest computes 'seven days ago' right in the request URL using n8n's Luxon helpers. Fewer nodes, less to read, nothing to keep in sync.",
  },
  {
    title: "Synchronous webhook for the AI flow",
    body: "responseMode: responseNode means the caller waits for Claude and gets clean JSON back in the same request — so the summarizer behaves like an API, not a fire-and-forget job.",
  },
  {
    title: "Empty states are handled, not ignored",
    body: "The calendar agenda uses alwaysOutputData and a fallback line, so a day with no meetings still emails 'Enjoy the focus time' instead of failing quietly.",
  },
];

const stack = [
  { name: "n8n", why: "Visual orchestration I can self-host — no vendor lock, no per-run billing." },
  { name: "JavaScript Code nodes", why: "Ten readable lines beat a tangle of UI toggles once logic gets interesting." },
  { name: "Claude Haiku 4.5", why: "Fast and cheap summarization that's still genuinely good." },
  { name: "Google & Telegram APIs", why: "First-party OAuth for Gmail, Calendar, Sheets; the Bot API for zero-friction capture." },
  { name: "Docker", why: "Keeps the n8n instance up and reproducible across machines." },
  { name: "Next.js + Tailwind", why: "A fast, static showcase that deploys to Vercel for free." },
];

export default function AboutProjectPage() {
  return (
    <main id="main" className="overflow-x-hidden">
      <Nav />

      <section className="relative isolate">
        <div className="grid-bg absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_50%,transparent_100%)]" />
        <div className="container-pad pb-12 pt-32 sm:pt-40">
          <Reveal>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400 transition-colors hover:text-white"
            >
              <Icons.arrowRight className="h-3.5 w-3.5 rotate-180" />
              Back to the pack
            </Link>
          </Reveal>

          <Reveal as="p" delay={40} className="mt-8 font-mono text-xs uppercase tracking-[0.2em] text-run-400">
            About the project
          </Reveal>
          <Reveal as="h1" delay={80} className="mt-4 max-w-3xl font-mono text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
            I taught my inbox to do the chores.
          </Reveal>
          <Reveal as="p" delay={120} className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
            FlowPack is {STATS.workflows} self-hosted n8n workflows — {STATS.nodes} nodes across{" "}
            {STATS.integrations} integrations — that quietly handle the admin around my day. Here&apos;s
            why it exists, how it came together, and the bit that nearly didn&apos;t.
          </Reveal>

          <Reveal delay={160} className="mt-8 flex flex-wrap gap-3">
            <a href={site.repo} target="_blank" rel="noopener noreferrer" className="btn-primary">
              <Icons.github className="h-4 w-4" />
              View the repo
            </a>
            {site.linkedinPost ? (
              <a href={site.linkedinPost} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                <Icons.linkedin className="h-4 w-4" />
                Read the LinkedIn post
              </a>
            ) : (
              <a href={site.author.linkedin} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                <Icons.linkedin className="h-4 w-4" />
                Connect on LinkedIn
              </a>
            )}
          </Reveal>
        </div>
      </section>

      {/* The why */}
      <section className="border-y border-white/5 bg-ink-950/40">
        <div className="container-pad py-16">
          <Reveal className="mx-auto max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-slate-500">The why</p>
            <div className="mt-5 space-y-5 text-lg leading-relaxed text-slate-200">
              <p>
                Automation, done well, is invisible. You don&apos;t notice the workflow — you notice
                that the thing you used to do by hand just&hellip; happened. That&apos;s the whole goal
                here: take the small, repetitive, slightly annoying parts of a morning and make them
                disappear.
              </p>
              <p className="text-slate-400">
                It&apos;s also a love letter to a tool. n8n looks like a toy until you wire your first
                real thing through it; then it looks like a power tool. I wanted a tidy set of
                examples — mine, that I actually use — that someone could import and learn from in an
                afternoon.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Timeline */}
      <section className="scroll-mt-24">
        <div className="container-pad py-20 sm:py-24">
          <Reveal className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-slate-500">How it came together</p>
            <h2 className="mt-3 font-mono text-3xl font-bold tracking-tight text-white sm:text-4xl">
              A short, honest timeline.
            </h2>
          </Reveal>

          <div className="mt-12 max-w-3xl">
            <ol className="relative border-l border-white/10">
              {timeline.map((t, i) => (
                <Reveal key={t.title} as="li" delay={(i % 3) * 70} className="mb-9 ml-6 last:mb-0">
                  <span
                    className={`absolute -left-[9px] mt-1.5 flex h-4 w-4 items-center justify-center rounded-full ring-4 ring-ink-900 ${
                      t.hard ? "bg-[#F59E0B]" : "bg-run-500"
                    }`}
                  />
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs text-slate-500">{t.date}</span>
                    {t.hard && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-[#F59E0B]/30 bg-[#F59E0B]/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide text-[#F59E0B]">
                        where it got hard
                      </span>
                    )}
                  </div>
                  <h3 className="mt-1.5 font-mono text-lg font-bold text-white">{t.title}</h3>
                  <p className="mt-2 leading-relaxed text-slate-400">{t.body}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-y border-white/5 bg-ink-950/40">
        <div className="container-pad py-20 sm:py-24">
          <Reveal className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-slate-500">Key features</p>
            <h2 className="mt-3 font-mono text-3xl font-bold tracking-tight text-white sm:text-4xl">
              What makes it more than a folder of JSON.
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {features.map((f, i) => (
              <Reveal key={f.title} delay={(i % 2) * 80}>
                <div className="surface flex h-full gap-4 p-6">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-run-500/10 text-run-400">
                    <f.icon className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="font-mono text-base font-bold text-white">{f.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">{f.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Decisions */}
      <section className="scroll-mt-24">
        <div className="container-pad py-20 sm:py-24">
          <Reveal className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-slate-500">
              Interesting decisions
            </p>
            <h2 className="mt-3 font-mono text-3xl font-bold tracking-tight text-white sm:text-4xl">
              The choices worth defending.
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {decisions.map((d, i) => (
              <Reveal key={d.title} delay={(i % 2) * 80}>
                <div className="surface h-full p-6">
                  <h3 className="flex items-start gap-2 font-mono text-base font-bold text-white">
                    <Icons.check className="mt-0.5 h-5 w-5 shrink-0 text-run-400" />
                    {d.title}
                  </h3>
                  <p className="mt-2 pl-7 text-sm leading-relaxed text-slate-400">{d.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Tech stack */}
      <section className="border-y border-white/5 bg-ink-950/40">
        <div className="container-pad py-20 sm:py-24">
          <Reveal className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-slate-500">Tech stack</p>
            <h2 className="mt-3 font-mono text-3xl font-bold tracking-tight text-white sm:text-4xl">
              And why each one earned its place.
            </h2>
          </Reveal>
          <div className="mt-12 divide-y divide-white/5 overflow-hidden rounded-2xl border border-white/10">
            {stack.map((s) => (
              <Reveal key={s.name} className="flex flex-col gap-1 bg-ink-900/40 p-5 sm:flex-row sm:items-center sm:gap-6">
                <span className="w-56 shrink-0 font-mono text-sm font-semibold text-white">{s.name}</span>
                <span className="text-sm leading-relaxed text-slate-400">{s.why}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section>
        <div className="container-pad py-20 sm:py-24">
          <Reveal className="surface relative overflow-hidden p-8 text-center sm:p-12">
            <div
              className="pointer-events-none absolute left-1/2 top-0 h-48 w-96 -translate-x-1/2 opacity-30 blur-3xl"
              style={{ background: "radial-gradient(circle, rgba(34,197,94,0.35), transparent 70%)" }}
            />
            <div className="relative mx-auto max-w-xl">
              <h2 className="font-mono text-2xl font-bold text-white sm:text-3xl">
                Want to build something — or collaborate?
              </h2>
              <p className="mt-4 leading-relaxed text-slate-400">
                Whether it&apos;s an automation, an LLM system, or something nobody&apos;s tried yet,
                I&apos;m up for it.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <Link href="/#contact" className="btn-primary">
                  Get in touch
                  <Icons.arrowRight className="h-4 w-4" />
                </Link>
                <a href={site.author.cal} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                  <Icons.phone className="h-4 w-4" />
                  Book a call
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
    </main>
  );
}
