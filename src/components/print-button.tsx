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
      className="no-print inline-flex h-11 items-center gap-2.5 rounded-[2px] border border-navy-900/25 px-5 font-display text-sm font-semibold text-navy-900 transition-colors hover:bg-navy-900 hover:text-white"
    >
      <Download className="size-4" />
      {label}
    </button>
  );
}
