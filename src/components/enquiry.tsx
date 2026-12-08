"use client";

import { createContext, useCallback, useContext, useMemo, useSyncExternalStore, type ReactNode } from "react";
import { Check, Plus } from "./icons";

/**
 * Enquiry list: procurement users collect part numbers while browsing the
 * catalogue, then send them in one request from the contact page.
 * Stored in localStorage only; nothing leaves the browser.
 */
export type EnquiryItem = { id: string; label: string };

type Ctx = {
  items: EnquiryItem[];
  has: (id: string) => boolean;
  toggle: (item: EnquiryItem) => void;
  remove: (id: string) => void;
  clear: () => void;
  ready: boolean;
};

const EnquiryContext = createContext<Ctx | null>(null);
const KEY = "balu-enquiry-list";
const EMPTY: EnquiryItem[] = [];

/* Tiny external store over localStorage (falls back to memory if storage is blocked). */
let cache: EnquiryItem[] = EMPTY;
let cacheRaw: string | null = null;
const listeners = new Set<() => void>();

function read(): EnquiryItem[] {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw !== cacheRaw) {
      cacheRaw = raw;
      cache = raw ? (JSON.parse(raw) as EnquiryItem[]) : EMPTY;
    }
  } catch {
    /* storage unavailable: keep the in-memory list */
  }
  return cache;
}

function write(next: EnquiryItem[]) {
  cache = next;
  cacheRaw = JSON.stringify(next);
  try {
    window.localStorage.setItem(KEY, cacheRaw);
  } catch {
    /* ignore */
  }
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  window.addEventListener("storage", cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", cb);
  };
}

const noop = () => () => {};

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const items = useSyncExternalStore(subscribe, read, () => EMPTY);
  const ready = useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );

  const has = useCallback((id: string) => items.some((i) => i.id === id), [items]);
  const toggle = useCallback((item: EnquiryItem) => {
    const prev = read();
    write(prev.some((i) => i.id === item.id) ? prev.filter((i) => i.id !== item.id) : [...prev, item]);
  }, []);
  const remove = useCallback((id: string) => write(read().filter((i) => i.id !== id)), []);
  const clear = useCallback(() => write(EMPTY), []);

  const value = useMemo(() => ({ items, has, toggle, remove, clear, ready }), [items, has, toggle, remove, clear, ready]);
  return <EnquiryContext.Provider value={value}>{children}</EnquiryContext.Provider>;
}

export function useEnquiry() {
  const ctx = useContext(EnquiryContext);
  if (!ctx) throw new Error("useEnquiry must be used inside EnquiryProvider");
  return ctx;
}

export function AddToEnquiry({ item, compact = false, tone = "light" }: { item: EnquiryItem; compact?: boolean; tone?: "light" | "dark" }) {
  const { has, toggle } = useEnquiry();
  const added = has(item.id);
  if (compact) {
    return (
      <button
        type="button"
        onClick={() => toggle(item)}
        aria-pressed={added}
        aria-label={added ? `Remove ${item.label} from enquiry list` : `Add ${item.label} to enquiry list`}
        className={`inline-flex size-8 items-center justify-center rounded-[2px] border transition-colors ${
          added ? "border-navy-900 bg-navy-900 text-amber" : "border-steel-300 text-navy-900 hover:border-navy-900 hover:bg-navy-900 hover:text-white"
        }`}
      >
        {added ? <Check className="size-4" /> : <Plus className="size-4" />}
      </button>
    );
  }
  const base = "inline-flex h-11 items-center justify-center gap-2.5 rounded-[2px] px-5 font-display text-sm font-semibold transition-colors";
  const cls = added
    ? tone === "dark"
      ? "bg-white text-navy-950"
      : "bg-navy-900 text-white"
    : tone === "dark"
      ? "border border-white/30 text-white hover:bg-white hover:text-navy-950"
      : "border border-navy-900/25 text-navy-900 hover:bg-navy-900 hover:text-white";
  return (
    <button type="button" onClick={() => toggle(item)} aria-pressed={added} className={`${base} ${cls}`}>
      {added ? <Check className="size-4" /> : <Plus className="size-4" />}
      {added ? "Added to enquiry list" : "Add to enquiry list"}
    </button>
  );
}
