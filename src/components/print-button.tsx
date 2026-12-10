"use client";

import { Download } from "./icons";

export function PrintButton({ label = "Print or save machine list as PDF" }: { label?: string }) {
  return (
    <button
      type="button"
      onClick={() => {
        document.querySelectorAll("details").forEach((d) => d.setAttribute("open", ""));
        window.print();
      }}
      className="no-print inline-flex h-11 items-center gap-2.5 rounded-lg border border-line px-5 font-display text-sm font-semibold text-navy-900 transition-colors hover:border-brand hover:text-brand"
    >
      <Download className="size-4" />
      {label}
    </button>
  );
}
