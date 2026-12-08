import Image from "next/image";
import Link from "next/link";
import { site, whatsappLink } from "@/content/site";
import { ArrowRight, Mail, MapPin, Phone, WhatsApp } from "./icons";

const columns = [
  {
    title: "Company",
    links: [
      { label: "About us", href: "/about" },
      { label: "Plants & infrastructure", href: "/infrastructure" },
      { label: "Quality & engineering", href: "/quality" },
      { label: "Industries we serve", href: "/industries" },
      { label: "Careers", href: "/careers" },
    ],
  },
  {
    title: "Capabilities",
    links: [
      { label: "CNC machining", href: "/capabilities#cnc-machining" },
      { label: "Multi-spindle automatics", href: "/capabilities#multi-spindle" },
      { label: "Single-spindle automatics", href: "/capabilities#single-spindle" },
      { label: "VMC machining", href: "/capabilities#vmc" },
      { label: "Grinding", href: "/capabilities#grinding" },
      { label: "Thread rolling", href: "/capabilities#thread-rolling" },
      { label: "Tool making & CAD", href: "/capabilities#tool-making" },
    ],
  },
  {
    title: "Products",
    links: [
      { label: "Product catalogue", href: "/products" },
      { label: "Straight adaptors", href: "/products?category=straight" },
      { label: "Elbows & tees", href: "/products?category=elbows-tees" },
      { label: "Plugs, caps & nuts", href: "/products?category=plugs-nuts" },
      { label: "Bulkhead connectors", href: "/products?category=bulkhead" },
      { label: "Downloads", href: "/downloads" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="bg-navy-950 text-navy-200">
      <div className="wrap grid gap-12 border-t border-white/10 py-16 lg:grid-cols-12 lg:gap-10 lg:py-20">
        <div className="lg:col-span-4">
          <Image src="/images/brand/balu-logo.png" alt="Balu Auto Components" width={640} height={189} unoptimized className="h-12 w-auto" />
          <p className="mt-6 max-w-sm text-[15px] leading-relaxed">
            Manufacturer of precision turned parts, CNC machined components, hydraulic adaptors and custom engineering components. Kanchipuram, Tamil Nadu, India.
          </p>
          <ul className="mt-7 space-y-3 text-[15px]">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-amber" />
              <address className="not-italic">
                {site.address.line1},<br />
                {site.address.line2}, {site.address.city} – {site.address.postcode}, {site.address.country}
              </address>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-amber" />
              <span className="flex flex-wrap gap-x-3 gap-y-1">
                {site.phones.map((p) => (
                  <a key={p.tel} href={`tel:${p.tel}`} className="hover:text-white">
                    {p.display}
                  </a>
                ))}
              </span>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-amber" />
              <a href={`mailto:${site.email}`} className="hover:text-white">
                {site.email}
              </a>
            </li>
            <li className="flex gap-3">
              <WhatsApp className="mt-0.5 size-4 shrink-0 text-amber" />
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                Message us on WhatsApp
              </a>
            </li>
          </ul>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-6">
          {columns.map((col) => (
            <div key={col.title}>
              <h2 className="label text-white">{col.title}</h2>
              <ul className="mt-5 space-y-3 text-[15px]">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="transition-colors hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="lg:col-span-2">
          <h2 className="label text-white">Enquiries</h2>
          <p className="mt-5 text-[15px] leading-relaxed">Have a drawing or sample? Send it for a quotation.</p>
          <Link href="/contact" className="group mt-5 inline-flex h-11 items-center gap-2.5 rounded-[2px] bg-amber px-5 font-display text-sm font-semibold text-navy-950 hover:bg-amber-600">
            Request a quote
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="wrap flex flex-col gap-3 py-6 pb-24 text-[13px] text-navy-300 sm:flex-row sm:items-center sm:justify-between lg:pb-6">
          <p>
            © {site.copyrightYear} {site.name} All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <Link href="/contact" className="hover:text-white">
                Contact
              </Link>
            </li>
            <li>
              <Link href="/downloads" className="hover:text-white">
                Downloads
              </Link>
            </li>
            <li>
              <a href="/sitemap.xml" className="hover:text-white">
                Sitemap
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
