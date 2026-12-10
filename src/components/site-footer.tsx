import Image from "next/image";
import Link from "next/link";
import { site, whatsappLink } from "@/content/site";
import { Mail, MapPin, Phone, WhatsApp } from "./icons";

const columns = [
  {
    title: "Company",
    links: [
      { label: "About us", href: "/about" },
      { label: "Quality", href: "/quality" },
      { label: "Plant & machinery", href: "/infrastructure" },
      { label: "Industries", href: "/industries" },
      { label: "Careers", href: "/careers" },
    ],
  },
  {
    title: "Products",
    links: [
      { label: "Capabilities", href: "/capabilities" },
      { label: "Product catalogue", href: "/products" },
      { label: "Downloads", href: "/downloads" },
      { label: "Request a quote", href: "/contact" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-mist text-body">
      <div className="wrap grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-12 lg:py-14">
        <div className="sm:col-span-2 lg:col-span-5">
          <Image src="/images/brand/balu-logo.png" alt="Balu Auto Components" width={640} height={189} unoptimized className="h-12 w-auto" />
          <p className="mt-5 max-w-sm text-[15px] leading-relaxed">Manufacturer of precision turned parts, CNC machined components and hydraulic adaptors.</p>
        </div>

        {columns.map((col) => (
          <nav key={col.title} aria-label={col.title} className="lg:col-span-2">
            <h2 className="font-display text-[15px] font-bold text-ink">{col.title}</h2>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="transition-colors hover:text-brand">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div className="sm:col-span-2 lg:col-span-3">
          <h2 className="font-display text-[15px] font-bold text-ink">Contact</h2>
          <ul className="mt-4 space-y-3 text-[15px]">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-brand" />
              <address className="not-italic">
                {site.address.line1}, {site.address.line2}, {site.address.city} – {site.address.postcode}
              </address>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-brand" />
              <a href={`tel:${site.phones[0].tel}`} className="hover:text-brand">
                {site.phones[0].display}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-brand" />
              <a href={`mailto:${site.email}`} className="hover:text-brand">
                {site.email}
              </a>
            </li>
            <li className="flex gap-3">
              <WhatsApp className="mt-0.5 size-4 shrink-0 text-brand" />
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="hover:text-brand">
                WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="wrap py-5 pb-24 text-[13px] text-muted lg:pb-5">
          © {site.copyrightYear} {site.name} All rights reserved.
        </div>
      </div>
    </footer>
  );
}
