"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import NodeGraph from "@/components/NodeGraph";
import CopyButton from "@/components/CopyButton";
import { Icons, WorkflowIcon, needIcon } from "@/components/icons";
import { site } from "@/lib/site";
import type { WorkflowMeta } from "@/lib/types";

function TriggerBadge({ kind, label }: { kind: WorkflowMeta["triggerKind"]; label: string }) {
  const map = {
    schedule: { icon: Icons.clock, text: "Scheduled" },
    event: { icon: Icons.zap, text: "Event-driven" },
    webhook: { icon: Icons.webhook, text: "Webhook" },
  } as const;
  const Cmp = map[kind].icon;
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-400">
      <Cmp className="h-3.5 w-3.5" />
      {label}
    </span>
  );
}

function NeedChips({ needs }: { needs: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {needs.map((n) => {
        const Cmp = Icons[needIcon(n)];
        return (
          <span
            key={n}
            className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.02] px-2 py-1 text-[11px] text-slate-400"
          >
            <Cmp className="h-3.5 w-3.5 text-slate-500" />
            {n}
          </span>
        );
      })}
    </div>
  );
}

type Tab = "Flow" | "Walk-through" | "JSON";
const TABS: Tab[] = ["Flow", "Walk-through", "JSON"];

function Modal({ wf, onClose }: { wf: WorkflowMeta; onClose: () => void }) {
  const [tab, setTab] = useState<Tab>("Flow");
  const closeRef = useRef<HTMLButtonElement | null>(null);

  const json = useMemo(() => JSON.stringify(wf.graph, null, 2), [wf]);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  function download() {
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = wf.file;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  return createPortal(
    <div
      className="fixed inset-0 z-[80] flex items-end justify-center bg-ink-950/80 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="wf-modal-title"
    >
      <div
        className="flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-t-2xl border border-white/10 bg-ink-900 shadow-card sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-white/10 p-5 sm:p-6">
          <div className="flex items-start gap-4">
            <span
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
              style={{ backgroundColor: `${wf.accent}1a`, color: wf.accent }}
            >
              <WorkflowIcon name={wf.icon} className="h-6 w-6" />
            </span>
            <div>
              <div className="mb-1 flex items-center gap-2">
                <span className="font-mono text-xs text-slate-500">{wf.num}</span>
                <TriggerBadge kind={wf.triggerKind} label={wf.trigger} />
              </div>
              <h3 id="wf-modal-title" className="font-mono text-lg font-bold text-white">
                {wf.title}
              </h3>
            </div>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-white/10 text-slate-300 transition-colors hover:border-white/30 hover:text-white"
            aria-label="Close"
          >
            <Icons.close className="h-5 w-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 border-b border-white/10 px-3 sm:px-4">
          {TABS.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`relative cursor-pointer px-3 py-3 text-sm font-medium transition-colors ${
                tab === t ? "text-white" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              {t}
              {tab === t && (
                <span className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-run-500" />
              )}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="min-h-0 flex-1 overflow-y-auto p-5 sm:p-6">
          {tab === "Flow" && (
            <div className="space-y-5">
              <p className="leading-relaxed text-slate-300">{wf.summary}</p>
              <div className="overflow-x-auto rounded-xl border border-white/10 bg-ink-950/70 p-3">
                <div className="min-w-[640px]">
                  <NodeGraph graph={wf.graph} id={wf.id} />
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <NeedChips needs={wf.needs} />
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-500">
                  <Icons.calendarClock className="h-4 w-4" />
                  {wf.cadence}
                </span>
              </div>
            </div>
          )}

          {tab === "Walk-through" && (
            <div className="space-y-6">
              <ol className="space-y-3">
                {wf.steps.map((s, i) => (
                  <li key={s.title} className="flex gap-3.5">
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/[0.04] font-mono text-xs text-run-400">
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-medium text-white">{s.title}</p>
                      <p className="text-sm leading-relaxed text-slate-400">{s.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div>
                <p className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-500">
                  <Icons.code className="h-4 w-4" />
                  {wf.highlight.label}
                </p>
                <pre className="overflow-x-auto rounded-xl border border-white/10 bg-ink-950/80 p-4 font-mono text-[12.5px] leading-relaxed text-slate-300">
                  <code>{wf.highlight.code}</code>
                </pre>
              </div>
            </div>
          )}

          {tab === "JSON" && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-mono text-xs text-slate-500">{wf.file}</p>
                <div className="flex gap-2">
                  <CopyButton text={json} label="Copy JSON" />
                  <button
                    type="button"
                    onClick={download}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-run-500/40 bg-run-500/10 px-3 py-1.5 text-xs font-medium text-run-400 transition-colors hover:bg-run-500/20"
                  >
                    <Icons.download className="h-4 w-4" />
                    Download
                  </button>
                </div>
              </div>
              <pre className="max-h-[46vh] overflow-auto rounded-xl border border-white/10 bg-ink-950/80 p-4 font-mono text-[12px] leading-relaxed text-slate-300">
                <code>{json}</code>
              </pre>
              <p className="text-xs text-slate-500">
                Import this straight into n8n: Workflows → ⋮ → Import from File.
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-3 border-t border-white/10 px-5 py-4 sm:px-6">
          <button onClick={download} type="button" className="btn-primary !py-2.5 !text-sm">
            <Icons.download className="h-4 w-4" />
            Get this workflow
          </button>
          <a
            href={site.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex cursor-pointer items-center gap-1.5 text-sm text-slate-400 transition-colors hover:text-white"
          >
            View repo
            <Icons.arrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>,
    document.body
  );
}

export default function WorkflowExplorer({ workflows }: { workflows: WorkflowMeta[] }) {
  const [active, setActive] = useState<WorkflowMeta | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const open = useCallback((wf: WorkflowMeta, el: HTMLElement) => {
    triggerRef.current = el;
    setActive(wf);
  }, []);

  const close = useCallback(() => {
    setActive(null);
    triggerRef.current?.focus();
  }, []);

  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {workflows.map((wf) => (
          <button
            key={wf.id}
            type="button"
            onClick={(e) => open(wf, e.currentTarget)}
            className="group relative flex cursor-pointer flex-col rounded-2xl border border-white/10 bg-ink-900/60 p-6 text-left transition-colors duration-200 hover:border-white/25 hover:bg-ink-850/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-run-500/60"
          >
            <span
              className="absolute inset-x-0 top-0 h-0.5 rounded-t-2xl opacity-70"
              style={{ background: `linear-gradient(90deg, transparent, ${wf.accent}, transparent)` }}
            />
            <div className="mb-5 flex items-center justify-between">
              <span
                className="flex h-11 w-11 items-center justify-center rounded-xl transition-transform duration-200"
                style={{ backgroundColor: `${wf.accent}1a`, color: wf.accent }}
              >
                <WorkflowIcon name={wf.icon} className="h-6 w-6" />
              </span>
              <span className="font-mono text-sm text-slate-600">{wf.num}</span>
            </div>

            <h3 className="font-mono text-base font-bold text-white">{wf.title}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">{wf.tagline}</p>

            <div className="mt-5 space-y-3">
              <NeedChips needs={wf.needs} />
              <div className="flex items-center justify-between border-t border-white/5 pt-3">
                <TriggerBadge kind={wf.triggerKind} label={wf.trigger} />
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-400 transition-colors group-hover:text-run-400">
                  View flow
                  <Icons.arrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>

      {active && <Modal wf={active} onClose={close} />}
    </>
  );
}
