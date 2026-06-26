import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import ContactCard from "@/components/ContactCard";
import { Icons } from "@/components/icons";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Charan",
  description:
    "AI & Automation Engineer in Bangalore. Production LLM systems, a Springer-published chest X-ray model, and — once upon a time — control code for jet engines.",
  alternates: { canonical: "/about" },
};

const learned = [
  {
    icon: Icons.layers,
    title: "Plumbing is a feature",
    body: "The clever part of an automation isn't the API call — it's the boring glue. Empty states, retries, a polite User-Agent, a confirmation reply. Get the plumbing right and the magic takes care of itself.",
  },
  {
    icon: Icons.shield,
    title: "Credentials are a design decision",
    body: "Keeping every key in a credential instead of a node is a five-minute habit that saves you from a public-repo heart attack. I built the whole pack so it could be shared without redacting a thing.",
  },
  {
    icon: Icons.code,
    title: "A Code node beats a clever node",
    body: "n8n has a node for everything, but ten lines of plain JavaScript are easier to read and reason about than a chain of UI toggles. I reach for the Code node the moment logic gets interesting.",
  },
  {
    icon: Icons.zap,
    title: "Friction is the real enemy",
    body: "The Telegram capture flow exists because the best note-taking app is the one already open. If a habit needs an app launch, it dies. Meet yourself where your thumbs already are.",
  },
  {
    icon: Icons.sunrise,
    title: "Tools you use daily get fixed fast",
    body: "I dogfood all six. When the briefing arrived at the wrong time or an email looked ugly, I felt it the next morning — which is exactly the feedback loop you want.",
  },
];

const links = [
  { href: site.author.github, label: "GitHub", icon: Icons.github },
  { href: site.author.linkedin, label: "LinkedIn", icon: Icons.linkedin },
  { href: site.author.cal, label: "Book a call", icon: Icons.phone },
  { href: site.author.portfolio, label: "Portfolio", icon: Icons.arrowUpRight },
];

export default function AboutPage() {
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
            About
          </Reveal>
          <Reveal as="h1" delay={80} className="mt-4 max-w-3xl font-mono text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
            I&apos;m Charan. I build intelligent systems —
            <span className="text-run-400"> and the small ones that run my mornings.</span>
          </Reveal>

          <div className="mt-8 max-w-2xl space-y-5 text-lg leading-relaxed text-slate-300">
            <Reveal as="p" delay={120}>
              I&apos;m an AI &amp; Automation Engineer in Bangalore. By day I ship production LLM
              systems — a Springer-published model that reads chest X-rays well enough for a
              radiologist to take seriously, and document pipelines that quietly run themselves.
              Before all of that, I wrote real-time control code for jet engines at DRDO, where a
              millisecond of lag isn&apos;t a bug — it&apos;s a flameout.
            </Reveal>
            <Reveal as="p" delay={160}>
              FlowPack is the relaxed version of that instinct. Same itch — make the machine do the
              boring part — at a much friendlier scale. Six little workflows that handle the ten
              minutes of admin I used to do half-awake, so I can spend that attention on the hard
              problems instead.
            </Reveal>
            <Reveal as="p" delay={200} className="text-slate-400">
              This is one project. There are 18 more — and those jet engines — over at{" "}
              <a
                href={site.author.portfolio}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-run-400 underline decoration-run-500/40 underline-offset-4 transition-colors hover:decoration-run-400"
              >
                charanreddy.dev
              </a>
              . Fair warning: it&apos;s a bigger workshop than it looks.
            </Reveal>
          </div>

          <Reveal delay={240} className="mt-8 flex flex-wrap gap-3">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-slate-100 transition-colors duration-200 hover:border-run-500/50 hover:bg-white/[0.07] hover:text-white"
              >
                <l.icon className="h-4 w-4 text-slate-400" />
                {l.label}
              </a>
            ))}
          </Reveal>
        </div>
      </section>

      {/* What I learned */}
      <section className="border-y border-white/5 bg-ink-950/40">
        <div className="container-pad py-20 sm:py-24">
          <Reveal className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-slate-500">
              What I learned building this
            </p>
            <h2 className="mt-3 font-mono text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Five honest takeaways.
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {learned.map((l, i) => (
              <Reveal key={l.title} delay={(i % 3) * 80}>
                <div className="surface h-full p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-run-500/10 text-run-400">
                    <l.icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 font-mono text-base font-bold text-white">{l.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{l.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Collaboration / Contact */}
      <section className="scroll-mt-24">
        <div className="container-pad py-20 sm:py-24">
          <Reveal className="mb-10 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-slate-500">Collaborate</p>
            <h2 className="mt-3 font-mono text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Want to build something — or break something interesting?
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-400">
              Let&apos;s talk. I&apos;m good company on a hard problem and tolerable on an easy one.
            </p>
          </Reveal>
          <Reveal delay={80}>
            <ContactCard />
          </Reveal>
        </div>
      </section>

      <Footer />
    </main>
  );
}
