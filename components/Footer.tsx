import Link from "next/link";
import { Icons } from "@/components/icons";
import { site } from "@/lib/site";

export default function Footer() {
  const a = site.author;
  return (
    <footer className="border-t border-white/10 bg-ink-950">
      <div className="container-pad py-12">
        <div className="flex flex-col justify-between gap-8 md:flex-row">
          <div className="max-w-sm">
            <div className="inline-flex items-center gap-2 font-mono text-sm font-bold text-white">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-run-500 text-ink-950">
                <Icons.zap className="h-4 w-4" />
              </span>
              {site.name}
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              {site.tagline}. Built and self-hosted by {a.name} — available for new projects.
            </p>
            <p className="mt-4 font-mono text-xs text-slate-500">Crafted with intent.</p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <div>
              <p className="mb-3 font-mono text-xs uppercase tracking-wider text-slate-500">Project</p>
              <ul className="space-y-2 text-sm">
                <li><Link href="/#workflows" className="link-underline">Workflows</Link></li>
                <li><Link href="/about-project" className="link-underline">The project</Link></li>
                <li>
                  <a href={site.repo} target="_blank" rel="noopener noreferrer" className="link-underline">
                    Source code
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <p className="mb-3 font-mono text-xs uppercase tracking-wider text-slate-500">Me</p>
              <ul className="space-y-2 text-sm">
                <li><Link href="/about" className="link-underline">About</Link></li>
                <li>
                  <a href={a.portfolio} target="_blank" rel="noopener noreferrer" className="link-underline">
                    Portfolio
                  </a>
                </li>
                <li>
                  <a href={a.cal} target="_blank" rel="noopener noreferrer" className="link-underline">
                    Book a call
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <p className="mb-3 font-mono text-xs uppercase tracking-wider text-slate-500">Connect</p>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href={a.github} target="_blank" rel="noopener noreferrer" className="link-underline">
                    GitHub
                  </a>
                </li>
                <li>
                  <a href={a.linkedin} target="_blank" rel="noopener noreferrer" className="link-underline">
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href={`mailto:${a.email}`} className="link-underline">Email</a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/5 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {a.name}. Built with Next.js, Tailwind & n8n.</p>
          <p className="font-mono">{a.title} · {a.location}</p>
        </div>
      </div>
    </footer>
  );
}
