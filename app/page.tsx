import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import NodeGraph from "@/components/NodeGraph";
import WorkflowExplorer from "@/components/WorkflowExplorer";
import ContactCard from "@/components/ContactCard";
import { Icons } from "@/components/icons";
import { WORKFLOWS, STATS } from "@/lib/workflows";
import { site } from "@/lib/site";

const stats = [
  { value: String(STATS.workflows), label: "workflows" },
  { value: String(STATS.nodes), label: "wired nodes" },
  { value: String(STATS.integrations), label: "integrations" },
  { value: "₹0", label: "/ month" },
];

const pipeline = [
  {
    icon: Icons.clock,
    title: "A trigger fires",
    desc: "A cron schedule, an inbound webhook, or a Telegram message kicks things off. No babysitting.",
  },
  {
    icon: Icons.layers,
    title: "Data is fetched & shaped",
    desc: "HTTP nodes pull from APIs in parallel; Code nodes (plain JavaScript) merge, filter and template the result.",
  },
  {
    icon: Icons.mail,
    title: "Something useful is delivered",
    desc: "An email lands, a row is appended, a reply is sent, or JSON is returned — exactly where I'll see it.",
  },
];

const stack = [
  "n8n",
  "Node.js Code nodes",
  "cron schedules",
  "HTTP webhooks",
  "Gmail API",
  "Google Calendar",
  "Google Sheets",
  "Telegram Bot API",
  "Anthropic Claude",
  "Open-Meteo",
  "Hacker News API",
  "GitHub Search API",
  "Docker self-host",
];

export default function Home() {
  const hero = WORKFLOWS[0];

  return (
    <main id="main" className="relative overflow-x-hidden">
      <Nav />

      {/* ============ HERO ============ */}
      <section className="relative isolate">
        <div className="grid-bg absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,#000_55%,transparent_100%)]" />
        <div
          className="absolute left-1/2 top-[-10%] -z-10 h-[460px] w-[760px] max-w-[95vw] -translate-x-1/2 rounded-full opacity-40 blur-3xl"
          style={{ background: "radial-gradient(circle, rgba(34,197,94,0.18), transparent 65%)" }}
        />

        <div className="container-pad pb-16 pt-32 sm:pt-40">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <Reveal as="div" className="chip">
                <span className="h-1.5 w-1.5 rounded-full bg-run-400" />
                n8n · self-hosted · zero SaaS bills
              </Reveal>

              <Reveal as="h1" delay={60} className="mt-6 font-mono text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
                Six workflows that run
                <br />
                my day <span className="text-run-400">before I&apos;m awake.</span>
              </Reveal>

              <Reveal as="p" delay={120} className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
                Weather, jobs, my calendar, the week&apos;s best repos, a Telegram capture inbox, and
                an AI summarizer endpoint — all self-hosted in n8n and wired by hand. Read the node
                graphs, copy the code, import the JSON.
              </Reveal>

              <Reveal as="div" delay={180} className="mt-8 flex flex-wrap gap-3">
                <a href="#workflows" className="btn-primary">
                  Explore the workflows
                  <Icons.arrowRight className="h-4 w-4" />
                </a>
                <a
                  href={site.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost"
                >
                  <Icons.github className="h-4 w-4" />
                  View source
                </a>
              </Reveal>

              <Reveal as="dl" delay={240} className="mt-10 grid max-w-md grid-cols-4 gap-4">
                {stats.map((s) => (
                  <div key={s.label}>
                    <dt className="font-mono text-2xl font-bold text-white sm:text-3xl">{s.value}</dt>
                    <dd className="mt-0.5 text-xs text-slate-500">{s.label}</dd>
                  </div>
                ))}
              </Reveal>
            </div>

            {/* Hero visual: a real node graph in a window frame */}
            <Reveal as="div" delay={160} className="lg:pl-4">
              <figure className="surface overflow-hidden shadow-card">
                <figcaption className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
                  <span className="flex gap-1.5">
                    <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                    <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
                    <span className="h-3 w-3 rounded-full bg-[#28c840]" />
                  </span>
                  <span className="ml-2 font-mono text-xs text-slate-500">
                    {hero.file}
                  </span>
                </figcaption>
                <div className="overflow-x-auto bg-ink-950/60 p-4">
                  <div className="min-w-[560px]">
                    <NodeGraph graph={hero.graph} id="hero" />
                  </div>
                </div>
                <div className="flex items-center justify-between border-t border-white/10 px-4 py-3">
                  <span className="inline-flex items-center gap-2 font-mono text-xs text-slate-400">
                    <span
                      className="flex h-5 w-5 items-center justify-center rounded"
                      style={{ backgroundColor: `${hero.accent}1a`, color: hero.accent }}
                    >
                      <Icons.sunrise className="h-3.5 w-3.5" />
                    </span>
                    {hero.num} · {hero.title}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-run-400">
                    <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-run-400" />
                    live every 7:00 AM
                  </span>
                </div>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============ THE ITCH ============ */}
      <section className="border-y border-white/5 bg-ink-950/40">
        <div className="container-pad py-16">
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-run-400">The itch</p>
            <p className="mt-4 text-balance text-2xl font-medium leading-relaxed text-slate-200 sm:text-3xl">
              I kept doing the same ten minutes of admin every morning — checking weather, scanning
              jobs, opening my calendar, skimming repos. So I taught a handful of small robots to do
              it for me, and now my inbox does the chores.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ============ WORKFLOWS ============ */}
      <section id="workflows" className="scroll-mt-24">
        <div className="container-pad py-20 sm:py-24">
          <Reveal className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-slate-500">The pack</p>
            <h2 className="mt-3 font-mono text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Six workflows. <span className="text-run-400">Tap any one to open it.</span>
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-400">
              Each card opens a live node graph, a plain-English walk-through of how it runs, and the
              actual workflow JSON — copy it or download it and import it into your own n8n.
            </p>
          </Reveal>

          <Reveal delay={80} className="mt-12">
            <WorkflowExplorer workflows={WORKFLOWS} />
          </Reveal>
        </div>
      </section>

      {/* ============ HOW IT WORKS ============ */}
      <section id="how" className="scroll-mt-24 border-y border-white/5 bg-ink-950/40">
        <div className="container-pad py-20 sm:py-24">
          <Reveal className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-slate-500">How it works</p>
            <h2 className="mt-3 font-mono text-3xl font-bold tracking-tight text-white sm:text-4xl">
              The same three beats, every time.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-400">
              Every workflow in the pack follows one honest pattern. Once you can read it once, you
              can read all six.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {pipeline.map((p, i) => (
              <Reveal key={p.title} delay={i * 80}>
                <div className="surface h-full p-6">
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-run-500/10 text-run-400">
                      <p.icon className="h-6 w-6" />
                    </span>
                    <span className="font-mono text-sm text-slate-600">0{i + 1}</span>
                  </div>
                  <h3 className="mt-5 font-mono text-base font-bold text-white">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{p.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={120} className="mt-6">
            <div className="surface flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/[0.04] text-slate-300">
                  <Icons.shield className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="font-mono text-base font-bold text-white">Secrets stay secret</h3>
                  <p className="mt-1 max-w-2xl text-sm leading-relaxed text-slate-400">
                    Every key and token lives in an n8n credential, never pasted into a node or
                    committed to git. The Claude endpoint uses header auth; OAuth handles Google and
                    Telegram. The repo ships clean.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ UNDER THE HOOD ============ */}
      <section className="scroll-mt-24">
        <div className="container-pad py-20 sm:py-24">
          <Reveal className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-slate-500">Under the hood</p>
            <h2 className="mt-3 font-mono text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Boring tech, used well.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-400">
              No frameworks to babysit. n8n for orchestration, a little JavaScript where it earns its
              keep, and the public APIs you&apos;d expect.
            </p>
          </Reveal>
          <Reveal delay={80} className="mt-10 flex flex-wrap gap-2.5">
            {stack.map((t) => (
              <span key={t} className="chip text-sm">
                {t}
              </span>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ============ PORTFOLIO TEASE ============ */}
      <section className="border-y border-white/5 bg-gradient-to-b from-ink-950/60 to-ink-900/40">
        <div className="container-pad py-20">
          <Reveal className="surface relative overflow-hidden p-8 sm:p-12">
            <div
              className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full opacity-30 blur-3xl"
              style={{ background: "radial-gradient(circle, rgba(34,197,94,0.3), transparent 70%)" }}
            />
            <div className="relative max-w-3xl">
              <h2 className="font-mono text-2xl font-bold leading-snug text-white sm:text-3xl">
                This is one project.
                <span className="text-slate-400">
                  {" "}
                  There are 18 more — and a few jet engines — over at charanreddy.dev.
                </span>
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-slate-400">
                A Springer-published model that reads chest X-rays. Document pipelines that run
                themselves. Real-time control code I wrote for jet engines at DRDO. This pack is the
                small, friendly corner of a much bigger workshop.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href={site.author.portfolio} target="_blank" rel="noopener noreferrer" className="btn-primary">
                  Open the portfolio
                  <Icons.arrowUpRight className="h-4 w-4" />
                </a>
                <Link href="/about" className="btn-ghost">
                  About me
                </Link>
                <Link href="/about-project" className="btn-ghost">
                  About this project
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ CONTACT ============ */}
      <section id="contact" className="scroll-mt-24">
        <div className="container-pad py-20 sm:py-24">
          <Reveal>
            <ContactCard />
          </Reveal>
        </div>
      </section>

      <Footer />
    </main>
  );
}
