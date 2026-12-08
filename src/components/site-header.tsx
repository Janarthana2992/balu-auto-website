"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/content/site";
import { useEnquiry } from "./enquiry";
import { ArrowRight, ChevronDown, Close, ListIcon, Mail, MapPin, Menu, Phone } from "./icons";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { items, ready } = useEnquiry();

  // Close menus whenever the route changes (routes stay mounted under Activity).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(null);
    setMobile(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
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

  return (
    <header className={`sticky top-0 z-50 bg-navy-900 text-white transition-shadow duration-300 ${scrolled ? "shadow-[0_10px_30px_-12px_rgba(6,15,29,0.7)]" : ""}`}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-amber focus:px-4 focus:py-2 focus:text-navy-950">
        Skip to content
      </a>

      {/* utility bar */}
      <div className={`hidden border-b border-white/10 bg-navy-950 transition-[height,opacity] duration-300 lg:block ${scrolled ? "h-0 overflow-hidden opacity-0" : "h-9 opacity-100"}`}>
        <div className="wrap flex h-9 items-center justify-between text-[12.5px] text-navy-200">
          <p className="flex items-center gap-2">
            <MapPin className="size-3.5 text-amber" />
            Uthukadu, Walajabad, Kanchipuram District, Tamil Nadu
          </p>
          <div className="flex items-center gap-6">
            <a href={`tel:${site.phones[0].tel}`} className="flex items-center gap-2 hover:text-white">
              <Phone className="size-3.5 text-amber" />
              {site.phones[0].display}
            </a>
            <a href={`mailto:${site.email}`} className="flex items-center gap-2 hover:text-white">
              <Mail className="size-3.5 text-amber" />
              {site.email}
            </a>
          </div>
        </div>
      </div>

      <div className="wrap flex h-[68px] items-center justify-between gap-6 lg:h-[76px] lg:gap-4 xl:gap-6">
        <Link href="/" aria-label={`${site.shortName} home`} className="flex shrink-0 items-center">
          <Image src="/images/brand/balu-logo.png" alt="Balu Auto Components" width={640} height={189} unoptimized priority className="h-10 w-auto lg:h-11" />
        </Link>

        <nav ref={navRef} aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center">
            {nav.map((group) => {
              const active = isActive(group.href) || group.children?.some((c) => isActive(c.href.split(/[?#]/)[0]));
              if (!group.children) {
                return (
                  <li key={group.label}>
                    <Link
                      href={group.href}
                      aria-current={isActive(group.href) ? "page" : undefined}
                      className={`relative flex h-[76px] items-center px-2.5 xl:px-4 font-display text-[14.5px] font-medium transition-colors hover:text-white ${active ? "text-white" : "text-navy-200"}`}
                    >
                      {group.label}
                      {active && <span aria-hidden="true" className="absolute inset-x-2.5 bottom-0 h-0.5 bg-amber xl:inset-x-4" />}
                    </Link>
                  </li>
                );
              }
              const expanded = open === group.label;
              return (
                <li key={group.label} className="relative" onMouseEnter={() => hoverOpen(group.label)} onMouseLeave={() => hoverOpen(null)}>
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={`menu-${group.label}`}
                    onClick={() => setOpen(expanded ? null : group.label)}
                    className={`relative flex h-[76px] items-center gap-1.5 px-2.5 xl:px-4 font-display text-[14.5px] font-medium transition-colors hover:text-white ${active || expanded ? "text-white" : "text-navy-200"}`}
                  >
                    {group.label}
                    <ChevronDown className={`size-3.5 transition-transform duration-200 ${expanded ? "rotate-180" : ""}`} />
                    {active && <span aria-hidden="true" className="absolute inset-x-2.5 bottom-0 h-0.5 bg-amber xl:inset-x-4" />}
                  </button>
                  <div
                    id={`menu-${group.label}`}
                    className={`absolute left-0 top-full origin-top border-t-2 border-amber bg-white text-navy-900 shadow-[0_24px_60px_-20px_rgba(6,15,29,0.45)] transition-[opacity,transform,visibility] duration-200 ${
                      expanded ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
                    }`}
                    style={{ width: group.children.length > 5 ? 640 : 360 }}
                  >
                    <ul className={`grid gap-px bg-steel-200 ${group.children.length > 5 ? "grid-cols-2" : "grid-cols-1"}`}>
                      {group.children.map((c) => (
                        <li key={c.label} className="bg-white">
                          <Link href={c.href} className="group/item flex h-full items-start justify-between gap-4 px-5 py-4 transition-colors hover:bg-paper" onClick={() => setOpen(null)}>
                            <span>
                              <span className="block font-display text-[15px] font-semibold">{c.label}</span>
                              {c.note && <span className="mt-0.5 block text-[13px] text-graphite-500">{c.note}</span>}
                            </span>
                            <ArrowRight className="mt-1 size-4 shrink-0 text-steel-300 transition-all group-hover/item:translate-x-1 group-hover/item:text-amber-800" />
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

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <Link
            href="/contact#enquiry-list"
            className="relative hidden h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-[2px] border border-white/15 px-3.5 text-sm text-navy-200 transition-colors hover:border-white/40 hover:text-white sm:inline-flex lg:hidden xl:inline-flex"
          >
            <ListIcon className="size-4" />
            <span className="hidden xl:inline">Enquiry list</span>
            <span
              aria-label={`${ready ? items.length : 0} items in enquiry list`}
              className={`inline-flex min-w-5 items-center justify-center px-1 font-mono text-[11px] font-medium ${items.length ? "bg-amber text-navy-950" : "bg-white/10 text-navy-200"}`}
            >
              {ready ? items.length : 0}
            </span>
          </Link>
          <Link
            href="/contact"
            className="group hidden h-11 shrink-0 items-center gap-2.5 whitespace-nowrap rounded-[2px] bg-amber px-5 font-display text-sm font-semibold text-navy-950 transition-colors hover:bg-amber-600 xs:inline-flex"
          >
            Request a quote
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-[2px] border border-white/15 lg:hidden"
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
      <div
        id="mobile-menu"
        className={`fixed inset-x-0 bottom-0 top-[68px] z-40 overflow-y-auto bg-navy-950 transition-[opacity,visibility] duration-200 lg:hidden ${mobile ? "visible opacity-100" : "invisible opacity-0"}`}
      >
        <nav aria-label="Mobile" className="wrap pb-32 pt-4">
          <ul className="divide-y divide-white/10 border-y border-white/10">
            {nav.map((group) => (
              <li key={group.label}>
                {group.children ? (
                  <>
                    <button
                      type="button"
                      className="flex w-full items-center justify-between py-4 font-display text-lg font-semibold"
                      aria-expanded={mobileGroup === group.label}
                      onClick={() => setMobileGroup(mobileGroup === group.label ? null : group.label)}
                    >
                      {group.label}
                      <ChevronDown className={`size-5 text-amber transition-transform ${mobileGroup === group.label ? "rotate-180" : ""}`} />
                    </button>
                    {mobileGroup === group.label && (
                      <ul className="pb-4">
                        {group.children.map((c) => (
                          <li key={c.label}>
                            <Link href={c.href} onClick={() => setMobile(false)} className="flex items-center justify-between py-2.5 pl-4 text-[15px] text-navy-200 hover:text-white">
                              {c.label}
                              <ArrowRight className="size-4 text-white/30" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                ) : (
                  <Link href={group.href} onClick={() => setMobile(false)} className="flex items-center justify-between py-4 font-display text-lg font-semibold">
                    {group.label}
                    <ArrowRight className="size-5 text-white/30" />
                  </Link>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-6 grid gap-3">
            <Link href="/contact" onClick={() => setMobile(false)} className="flex h-14 items-center justify-center gap-2.5 rounded-[2px] bg-amber font-display font-semibold text-navy-950">
              Request a quote <ArrowRight className="size-4" />
            </Link>
            <Link href="/contact#enquiry-list" onClick={() => setMobile(false)} className="flex h-12 items-center justify-center gap-2.5 rounded-[2px] border border-white/20 text-sm">
              <ListIcon className="size-4" /> Enquiry list ({ready ? items.length : 0})
            </Link>
          </div>
          <div className="mt-8 space-y-3 text-sm text-navy-200">
            <a href={`tel:${site.phones[0].tel}`} className="flex items-center gap-3">
              <Phone className="size-4 text-amber" /> {site.phones[0].display}
            </a>
            <a href={`mailto:${site.email}`} className="flex items-center gap-3">
              <Mail className="size-4 text-amber" /> {site.email}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
