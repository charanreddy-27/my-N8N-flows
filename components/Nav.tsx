"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Icons } from "@/components/icons";
import { site } from "@/lib/site";

const links = [
  { href: "/#workflows", label: "Workflows" },
  { href: "/#how", label: "How it works" },
  { href: "/about-project", label: "The project" },
  { href: "/about", label: "About" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <nav
        className={`container-pad flex items-center justify-between rounded-2xl border px-4 py-3 transition-colors duration-300 ${
          scrolled
            ? "border-white/10 bg-ink-950/80 shadow-card backdrop-blur-md"
            : "border-transparent bg-transparent"
        }`}
        aria-label="Primary"
      >
        <Link
          href="/"
          className="group inline-flex items-center gap-2 font-mono text-sm font-bold tracking-tight text-white"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-run-500 text-ink-950">
            <Icons.zap className="h-4 w-4" />
          </span>
          {site.name}
          <span className="hidden text-slate-500 sm:inline">/ flows</span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-lg px-3 py-2 text-sm text-slate-300 transition-colors duration-200 hover:bg-white/5 hover:text-white"
            >
              {l.label}
            </Link>
          ))}
          <a
            href={site.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-3.5 py-2 text-sm font-semibold text-white transition-colors duration-200 hover:border-white/30 hover:bg-white/[0.07]"
          >
            <Icons.github className="h-4 w-4" />
            GitHub
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/10 text-slate-200 md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <Icons.close className="h-5 w-5" /> : <Icons.menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div className="container-pad mt-2 md:hidden">
          <div className="surface flex flex-col gap-1 p-3">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-base text-slate-200 transition-colors hover:bg-white/5 hover:text-white"
              >
                {l.label}
              </Link>
            ))}
            <a
              href={site.repo}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-1 inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-run-500 px-3 py-3 text-base font-semibold text-ink-950"
            >
              <Icons.github className="h-5 w-5" />
              View on GitHub
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
