"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/content/site";
import { useEnquiry } from "./enquiry";
import { ArrowRight, ChevronDown, Close, ListIcon, Mail, Menu, Phone } from "./icons";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { items, ready } = useEnquiry();
  const count = ready ? items.length : 0;

  // Close menus whenever the route changes (routes stay mounted under Activity).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(null);
    setMobile(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setMobile(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobile]);

  const hoverOpen = (label: string | null) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    if (label) setOpen(label);
    else closeTimer.current = setTimeout(() => setOpen(null), 140);
  };

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));
  const linkCls = (active: boolean) =>
    `flex h-10 items-center gap-1 rounded-lg px-3 font-display text-[15px] font-semibold transition-colors ${active ? "text-brand" : "text-ink hover:bg-mist hover:text-brand"}`;

  return (
    <header className={`sticky top-0 z-50 border-b border-line bg-white transition-shadow duration-300 ${scrolled ? "shadow-[0_6px_20px_-12px_rgba(22,40,63,0.25)]" : ""}`}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-amber focus:px-4 focus:py-2 focus:text-ink">
        Skip to content
      </a>

      <div className="wrap flex h-[68px] items-center justify-between gap-4 lg:h-[76px]">
        <Link href="/" aria-label={`${site.shortName} home`} className="flex shrink-0 items-center">
          <Image src="/images/brand/balu-logo.png" alt="Balu Auto Components" width={640} height={189} unoptimized priority className="h-10 w-auto lg:h-12" />
        </Link>

        <nav ref={navRef} aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((group) => {
              const active = isActive(group.href) || Boolean(group.children?.some((c) => isActive(c.href.split(/[?#]/)[0])));
              if (!group.children) {
                return (
                  <li key={group.label}>
                    <Link href={group.href} aria-current={isActive(group.href) ? "page" : undefined} className={linkCls(active)}>
                      {group.label}
                    </Link>
                  </li>
                );
              }
              const expanded = open === group.label;
              return (
                <li key={group.label} className="relative" onMouseEnter={() => hoverOpen(group.label)} onMouseLeave={() => hoverOpen(null)}>
                  <button type="button" aria-expanded={expanded} aria-controls={`menu-${group.label}`} onClick={() => setOpen(expanded ? null : group.label)} className={linkCls(active || expanded)}>
                    {group.label}
                    <ChevronDown className={`size-3.5 transition-transform duration-200 ${expanded ? "rotate-180" : ""}`} />
                  </button>
                  <div
                    id={`menu-${group.label}`}
                    className={`absolute left-0 top-full w-60 pt-2 transition-[opacity,transform,visibility] duration-150 ${expanded ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"}`}
                  >
                    <ul className="card p-2">
                      {group.children.map((c) => (
                        <li key={c.label}>
                          <Link href={c.href} onClick={() => setOpen(null)} className="block rounded-lg px-3 py-2.5 text-[15px] font-medium text-ink transition-colors hover:bg-sky-50 hover:text-brand">
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <a href={`tel:${site.phones[0].tel}`} className="hidden items-center gap-2 px-2 text-sm font-semibold text-ink hover:text-brand xl:inline-flex">
            <Phone className="size-4 text-brand" />
            {site.phones[0].display}
          </a>
          <Link
            href="/contact#enquiry-list"
            aria-label={`Enquiry list, ${count} items`}
            className="relative hidden size-11 items-center justify-center rounded-lg border border-line text-ink transition-colors hover:border-brand hover:text-brand sm:inline-flex"
          >
            <ListIcon className="size-5" />
            {count > 0 && <span className="absolute -right-1.5 -top-1.5 inline-flex min-w-5 items-center justify-center rounded-full bg-brand px-1 text-[11px] font-semibold leading-5 text-white">{count}</span>}
          </Link>
          <Link href="/contact" className="group hidden h-11 items-center gap-2 whitespace-nowrap rounded-lg bg-amber px-5 font-display text-sm font-semibold text-ink transition-colors hover:bg-amber-600 xs:inline-flex">
            Request a quote
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-lg border border-line text-ink lg:hidden"
            aria-label={mobile ? "Close menu" : "Open menu"}
            aria-expanded={mobile}
            aria-controls="mobile-menu"
            onClick={() => setMobile((v) => !v)}
          >
            {mobile ? <Close /> : <Menu />}
          </button>
        </div>
      </div>

      {/* mobile drawer */}
      <div id="mobile-menu" className={`fixed inset-x-0 bottom-0 top-[69px] z-40 overflow-y-auto bg-white transition-[opacity,visibility] duration-200 lg:hidden ${mobile ? "visible opacity-100" : "invisible opacity-0"}`}>
        <nav aria-label="Mobile" className="wrap pb-32 pt-2">
          <ul className="divide-y divide-line">
            {nav.map((group) => (
              <li key={group.label}>
                {group.children ? (
                  <>
                    <button
                      type="button"
                      className="flex w-full items-center justify-between py-4 font-display text-lg font-semibold text-ink"
                      aria-expanded={mobileGroup === group.label}
                      onClick={() => setMobileGroup(mobileGroup === group.label ? null : group.label)}
                    >
                      {group.label}
                      <ChevronDown className={`size-5 text-brand transition-transform ${mobileGroup === group.label ? "rotate-180" : ""}`} />
                    </button>
                    {mobileGroup === group.label && (
                      <ul className="pb-3">
                        {group.children.map((c) => (
                          <li key={c.label}>
                            <Link href={c.href} onClick={() => setMobile(false)} className="block rounded-lg px-3 py-2.5 text-[16px] text-body hover:bg-sky-50 hover:text-brand">
                              {c.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                ) : (
                  <Link href={group.href} onClick={() => setMobile(false)} className="flex items-center justify-between py-4 font-display text-lg font-semibold text-ink">
                    {group.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-6 grid gap-3">
            <Link href="/contact" onClick={() => setMobile(false)} className="flex h-13 items-center justify-center gap-2 rounded-lg bg-amber font-display font-semibold text-ink">
              Request a quote <ArrowRight className="size-4" />
            </Link>
            <Link href="/contact#enquiry-list" onClick={() => setMobile(false)} className="flex h-12 items-center justify-center gap-2 rounded-lg border border-line text-sm font-medium text-ink">
              <ListIcon className="size-4" /> Enquiry list ({count})
            </Link>
          </div>
          <div className="mt-7 space-y-3 text-[15px] text-body">
            <a href={`tel:${site.phones[0].tel}`} className="flex items-center gap-3">
              <Phone className="size-4 text-brand" /> {site.phones[0].display}
            </a>
            <a href={`mailto:${site.email}`} className="flex items-center gap-3">
              <Mail className="size-4 text-brand" /> {site.email}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
