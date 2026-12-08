"use client";

import { useMemo, useState } from "react";
import { AddToEnquiry, useEnquiry } from "./enquiry";
import { Check, Plus, Search } from "./icons";

export function PartTable({ columns, rows, familyLabel }: { columns: string[]; rows: string[][]; familyLabel: string }) {
  const [q, setQ] = useState("");
  const { items, toggle, has } = useEnquiry();

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return rows;
    return rows.filter((r) => r.some((c) => c.toLowerCase().includes(s)));
  }, [q, rows]);

  const label = (r: string[]) => `${r[0]} · ${familyLabel} (${r.slice(1).join(" × ")})`;
  const selected = rows.filter((r) => has(`part:${r[0]}`)).length;
  const allVisibleSelected = filtered.length > 0 && filtered.every((r) => has(`part:${r[0]}`));

  const toggleVisible = () => {
    for (const r of filtered) {
      const id = `part:${r[0]}`;
      const inList = items.some((i) => i.id === id);
      if (allVisibleSelected ? inList : !inList) toggle({ id, label: label(r) });
    }
  };

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:w-72">
          <label htmlFor="part-search" className="sr-only">
            Filter part numbers or sizes
          </label>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-graphite-400" />
          <input
            id="part-search"
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Filter by part no. or size"
            className="h-11 w-full rounded-[2px] border border-steel-300 bg-white pl-10 pr-3 text-[15px] placeholder:text-graphite-400 focus:border-navy-900 focus:outline-none focus:ring-2 focus:ring-signal/40"
          />
        </div>
        <div className="flex items-center gap-4">
          <p className="label text-graphite-500" aria-live="polite">
            {selected} of {rows.length} selected
          </p>
          <button
            type="button"
            onClick={toggleVisible}
            className="inline-flex h-10 items-center gap-2 rounded-[2px] border border-navy-900/25 px-4 font-display text-sm font-semibold text-navy-900 transition-colors hover:bg-navy-900 hover:text-white"
          >
            {allVisibleSelected ? <Check className="size-4" /> : <Plus className="size-4" />}
            {allVisibleSelected ? "Remove shown" : "Add all shown"}
          </button>
        </div>
      </div>

      <div className="mt-4 max-h-[34rem] overflow-auto border border-steel-200">
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">Part numbers and thread sizes for {familyLabel}</caption>
          <thead className="sticky top-0 z-10 bg-navy-900 text-white">
            <tr>
              <th scope="col" className="label px-2.5 py-3.5 font-medium sm:px-4">
                Part no.
              </th>
              {columns.map((c, i) => (
                <th key={`${c}-${i}`} scope="col" className="label px-2.5 py-3.5 font-medium sm:px-4">
                  {c}
                </th>
              ))}
              <th scope="col" className="label w-12 px-2.5 py-3.5 text-right font-medium sm:w-16 sm:px-4">
                <span className="sr-only sm:not-sr-only">Enquire</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((r) => {
              const id = `part:${r[0]}`;
              return (
                <tr key={r[0]} className={`border-t border-steel-200 transition-colors ${has(id) ? "bg-amber/10" : "odd:bg-white even:bg-paper hover:bg-steel-100"}`}>
                  <th scope="row" className="whitespace-nowrap px-2.5 py-2.5 font-mono text-[13px] font-medium text-navy-900 sm:px-4 sm:text-[13.5px]">
                    {r[0]}
                  </th>
                  {r.slice(1).map((c, i) => (
                    <td key={i} className="whitespace-nowrap px-2.5 py-2.5 font-mono text-[13px] text-graphite-700 sm:px-4 sm:text-[13.5px]">
                      {c}
                    </td>
                  ))}
                  <td className="px-2.5 py-2 text-right sm:px-4">
                    <AddToEnquiry compact item={{ id, label: label(r) }} />
                  </td>
                </tr>
              );
            })}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={columns.length + 2} className="px-4 py-8 text-center text-[15px] text-graphite-600">
                  No size matches “{q}”. Non-catalogue sizes can be quoted on request.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
