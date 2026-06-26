"use client";

import { useState } from "react";
import { Icons } from "@/components/icons";

export default function CopyButton({
  text,
  label = "Copy",
  className = "",
}: {
  text: string;
  label?: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors duration-200 hover:border-white/30 hover:text-white ${className}`}
      aria-live="polite"
    >
      {copied ? (
        <Icons.check className="h-4 w-4 text-run-400" />
      ) : (
        <Icons.copy className="h-4 w-4" />
      )}
      {copied ? "Copied" : label}
    </button>
  );
}
