import type { Metadata } from "next";
import { Suspense } from "react";
import { Mail, MapPin, Phone, WhatsApp } from "@/components/icons";
import { QuoteForm } from "@/components/quote-form";
import { Breadcrumbs } from "@/components/ui";
import { addressOneLine, site, whatsappLink } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact & Request a Quote",
  description: "Request a quotation from Balu Auto Components. Send your drawing, material and quantity, or contact our sales team by phone, email or WhatsApp.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-gradient-to-b from-sky-50 to-white to-40% pb-12 pt-5 lg:pb-16 lg:pt-7">
        <div className="wrap grid gap-6 lg:grid-cols-[1.6fr_1fr] lg:gap-10">
          <div>
            <Breadcrumbs items={[{ label: "Contact" }]} />
            <h1 className="mt-2 font-display text-[1.75rem] font-extrabold leading-tight tracking-tight lg:text-[2.25rem]">Request a quote</h1>
            <p className="mt-1.5 text-[15px] leading-relaxed lg:text-base">Send the component, material and quantity, with a drawing if you have one. We reply by email or phone.</p>
          <div className="card mt-5 p-5 sm:p-7">
            <Suspense fallback={<div className="h-[40rem] animate-pulse rounded-xl bg-mist" />}>
              <QuoteForm />
            </Suspense>
          </div>
          </div>

          <aside>
            <div className="space-y-5 lg:sticky lg:top-24 lg:mt-[5.75rem]">
              <div className="rounded-2xl border border-sky-100 bg-sky-50 p-6">
                <h2 className="font-display text-xl font-bold">Talk to our sales team</h2>
                <ul className="mt-5 space-y-4">
                  <li className="flex gap-3.5">
                    <Phone className="mt-1 size-5 shrink-0 text-brand" />
                    <ul className="space-y-1">
                      {site.phones.map((p) => (
                        <li key={p.tel}>
                          <a href={`tel:${p.tel}`} className="text-[17px] font-semibold text-ink hover:text-brand">
                            {p.display}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </li>
                  <li className="flex gap-3.5">
                    <Mail className="mt-0.5 size-5 shrink-0 text-brand" />
                    <a href={`mailto:${site.email}`} className="text-[17px] font-semibold text-ink hover:text-brand">
                      {site.email}
                    </a>
                  </li>
                  <li className="flex gap-3.5">
                    <WhatsApp className="mt-0.5 size-5 shrink-0 text-brand" />
                    <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="text-[17px] font-semibold text-ink hover:text-brand">
                      Chat on WhatsApp
                    </a>
                  </li>
                </ul>
              </div>

              <div className="card p-6">
                <h2 className="font-display text-xl font-bold">Plant address</h2>
                <address className="mt-4 flex gap-3.5 not-italic">
                  <MapPin className="mt-1 size-5 shrink-0 text-brand" />
                  <span className="text-[16px] leading-relaxed text-ink">
                    {site.name}
                    <br />
                    {site.address.line1}
                    <br />
                    {site.address.line2}
                    <br />
                    {site.address.city} – {site.address.postcode}, {site.address.country}
                  </span>
                </address>
                <iframe title={`Map showing ${site.name} at ${addressOneLine}`} src={site.mapsEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="mt-4 h-44 w-full rounded-xl border border-line" />
                <a href={site.mapsLink} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block font-display text-sm font-semibold text-brand hover:text-brand-dark">
                  Open in Google Maps
                </a>
                <p className="mt-3 text-sm text-muted">GSTIN: {site.gstin}</p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
