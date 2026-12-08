"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { AddToEnquiry } from "./enquiry";
import { ArrowRight, Close, Search } from "./icons";

export type CatalogueFamily = {
  slug: string;
  series: string;
  name: string;
  short: string;
  category: string;
  image: string;
  summary: string;
  range: string;
  parts: string[];
};

export function Catalogue({ families, categories }: { families: CatalogueFamily[]; categories: { id: string; label: string }[] }) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const category = params.get("category") ?? "all";
  const [query, setQuery] = useState("");

  const setCategory = (id: string) => {
    const next = new URLSearchParams(params.toString());
    if (id === "all") next.delete("category");
    else next.set("category", id);
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const q = query.trim().toLowerCase();
  const results = useMemo(() => {
    return families
      .filter((f) => category === "all" || f.category === category)
      .map((f) => {
        if (!q) return { f, hits: [] as string[] };
        const text = `${f.name} ${f.short} ${f.series} ${f.summary}`.toLowerCase();
        const hits = f.parts.filter((p) => p.toLowerCase().includes(q));
        const words = q.split(/\s+/);
        const match = words.every((w) => text.includes(w));
        return match || hits.length ? { f, hits } : null;
      })
      .filter((r): r is { f: CatalogueFamily; hits: string[] } => r !== null);
  }, [families, category, q]);

  const count = (id: string) => (id === "all" ? families.length : families.filter((f) => f.category === id).length);

  return (
    <div>
      <div className="flex flex-col gap-5 border-y border-steel-200 py-5 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Filter by category" className="-mx-1 flex flex-wrap gap-2 px-1">
          {[{ id: "all", label: "All families" }, ...categories].map((c) => {
            const active = category === c.id;
            return (
              <button
                key={c.id}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(c.id)}
                className={`inline-flex h-10 items-center gap-2 rounded-[2px] border px-4 text-sm font-medium transition-colors ${
                  active ? "border-navy-900 bg-navy-900 text-white" : "border-steel-200 bg-white text-navy-900 hover:border-navy-900"
                }`}
              >
                {c.label}
                <span className={`font-mono text-[11px] ${active ? "text-amber" : "text-graphite-400"}`}>{count(c.id)}</span>
              </button>
            );
          })}
        </div>
        <div className="relative w-full lg:w-80">
          <label htmlFor="catalogue-search" className="sr-only">
            Search by product name or part number
          </label>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-graphite-400" />
          <input
            id="catalogue-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Name or part no., e.g. 113-0408"
            autoComplete="off"
            className="h-11 w-full rounded-[2px] border border-steel-300 bg-white pl-10 pr-10 text-[15px] text-navy-900 placeholder:text-graphite-400 focus:border-navy-900 focus:outline-none focus:ring-2 focus:ring-signal/40 [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button type="button" aria-label="Clear search" onClick={() => setQuery("")} className="absolute right-2 top-1/2 inline-flex size-7 -translate-y-1/2 items-center justify-center text-graphite-500 hover:text-navy-900">
              <Close className="size-4" />
            </button>
          )}
        </div>
      </div>

      <p className="label mt-5 text-graphite-500" aria-live="polite">
        {results.length} {results.length === 1 ? "family" : "families"} shown
      </p>

      {results.length === 0 ? (
        <div className="mt-6 border border-dashed border-steel-300 bg-paper p-10 text-center">
          <p className="font-display text-xl font-bold text-navy-900">No catalogue item matches “{query}”.</p>
          <p className="mx-auto mt-2 max-w-md text-[15px] text-graphite-600">We also manufacture fittings and turned components to customer drawings. Send us the part number or drawing and we will respond.</p>
          <Link href="/contact" className="mt-5 inline-flex h-11 items-center gap-2 rounded-[2px] bg-navy-900 px-5 font-display text-sm font-semibold text-white">
            Send an enquiry <ArrowRight className="size-4" />
          </Link>
        </div>
      ) : (
        <ul className="mt-6 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {results.map(({ f, hits }) => (
            <li key={f.slug} className="group flex flex-col">
              <Link href={`/products/${f.slug}`} className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-steel-100" tabIndex={-1} aria-hidden="true">
                <Image src={f.image} alt="" width={1250} height={460} sizes="(min-width: 1280px) 22vw, (min-width: 640px) 45vw, 100vw" className="photo-blend w-[120%] max-w-none transition-transform duration-500 group-hover:scale-105" />
                <span className="label absolute left-3 top-3 bg-white/80 px-2 py-1 text-navy-900">Series {f.series}</span>
              </Link>
              <div className="flex flex-1 flex-col border-b border-steel-200 pb-5 pt-4 transition-colors group-hover:border-navy-900">
                <h3 className="font-display text-[17px] font-bold leading-snug tracking-[-0.015em] text-navy-900">
                  <Link href={`/products/${f.slug}`} className="hover:underline hover:decoration-amber hover:decoration-2 hover:underline-offset-4">
                    {f.short}
                  </Link>
                </h3>
                <p className="mt-1.5 flex-1 text-sm leading-relaxed text-graphite-600">{f.summary}</p>
                <dl className="mt-4 flex gap-6 font-mono text-[12px] text-graphite-500">
                  <div>
                    <dt className="sr-only">Size range</dt>
                    <dd>{f.range}</dd>
                  </div>
                  <div>
                    <dt className="sr-only">Part numbers</dt>
                    <dd>{f.parts.length} parts</dd>
                  </div>
                </dl>
                {hits.length > 0 && (
                  <p className="mt-3 border-l-2 border-amber bg-amber/10 px-3 py-2 font-mono text-[12px] text-navy-900">
                    Matches {hits.slice(0, 4).join(", ")}
                    {hits.length > 4 ? ` +${hits.length - 4}` : ""}
                  </p>
                )}
                <div className="mt-4 flex items-center justify-between gap-3">
                  <Link href={`/products/${f.slug}`} className="inline-flex items-center gap-2 font-display text-sm font-semibold text-navy-900">
                    Sizes & part numbers <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <AddToEnquiry compact item={{ id: `family:${f.slug}`, label: `${f.short} (series ${f.series})` }} />
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
