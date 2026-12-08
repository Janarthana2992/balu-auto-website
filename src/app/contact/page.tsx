import type { Metadata } from "next";
import { Suspense } from "react";
import { Clock, Mail, MapPin, Phone, WhatsApp } from "@/components/icons";
import { QuoteForm } from "@/components/quote-form";
import { CornerTicks } from "@/components/tech-drawing";
import { PageHero, Pending } from "@/components/ui";
import { addressOneLine, site, whatsappLink } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact & Request a Quote",
  description:
    "Request a quotation from Balu Auto Components. Send your drawing, material and quantity, or contact our sales team in Chennai by phone, email or WhatsApp.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Contact" }]}
        eyebrow="Contact · Request a quote"
        title="Tell us what you need made."
        lead="Send the component details, material and quantity, with a drawing if you have one. Please call us to discuss your individual requirements at any time."
      />

      <section className="py-12 lg:py-20">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7 xl:col-span-8">
            <h2 className="display-3 text-navy-900">Request a quote</h2>
            <p className="mt-3 max-w-2xl text-[17px] leading-relaxed text-graphite-600">Takes about two minutes. The more detail you give, the more accurate the quotation.</p>
            <div className="mt-8">
              <Suspense fallback={<div className="h-[40rem] animate-pulse bg-paper" />}>
                <QuoteForm />
              </Suspense>
            </div>
          </div>

          <aside className="lg:col-span-5 xl:col-span-4">
            <div className="space-y-5 lg:sticky lg:top-28">
              <div className="relative bg-navy-900 p-7 text-white">
                <CornerTicks tone="dark" />
                <p className="label text-amber">Sales team</p>
                <ul className="mt-5 space-y-5">
                  <li className="flex gap-4">
                    <Phone className="mt-1 size-5 shrink-0 text-amber" />
                    <div>
                      <p className="text-sm text-navy-300">Call</p>
                      <ul className="mt-1 space-y-1">
                        {site.phones.map((p) => (
                          <li key={p.tel}>
                            <a href={`tel:${p.tel}`} className="font-display text-lg font-semibold hover:text-amber">
                              {p.display}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <Mail className="mt-1 size-5 shrink-0 text-amber" />
                    <div>
                      <p className="text-sm text-navy-300">Email</p>
                      <a href={`mailto:${site.email}`} className="mt-1 block font-display text-lg font-semibold hover:text-amber">
                        {site.email}
                      </a>
                      <a href={`mailto:${site.infoEmail}`} className="block text-[15px] text-navy-200 hover:text-white">
                        {site.infoEmail}
                      </a>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <WhatsApp className="mt-1 size-5 shrink-0 text-amber" />
                    <div>
                      <p className="text-sm text-navy-300">WhatsApp</p>
                      <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="mt-1 block font-display text-lg font-semibold hover:text-amber">
                        Start a chat
                      </a>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <Clock className="mt-1 size-5 shrink-0 text-amber" />
                    <div>
                      <p className="text-sm text-navy-300">Office hours</p>
                      <p className="mt-1.5">
                        <span className="inline-flex items-center gap-1.5 border border-dashed border-amber/60 px-2 py-0.5 font-mono text-[11px] uppercase tracking-[0.08em] text-amber">To be confirmed</span>
                      </p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="border border-steel-200 p-7">
                <p className="label text-graphite-500">Plant & registered office</p>
                <address className="mt-4 flex gap-4 not-italic">
                  <MapPin className="mt-1 size-5 shrink-0 text-amber-800" />
                  <span className="text-[15px] leading-relaxed text-navy-900">
                    <strong className="font-display font-bold">{site.name}</strong>
                    <br />
                    {site.address.line1}
                    <br />
                    {site.address.line2}
                    <br />
                    {site.address.city} – {site.address.postcode}, {site.address.country}
                  </span>
                </address>
                <iframe
                  title={`Map showing ${site.name} at ${addressOneLine}`}
                  src={site.mapsEmbed}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="mt-5 h-64 w-full border border-steel-200"
                />
                <a href={site.mapsLink} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-navy-900 underline decoration-amber decoration-2 underline-offset-4">
                  Open in Google Maps for directions
                </a>
                <p className="mt-4 text-[13px] text-graphite-500">
                  GSTIN / CIN: <Pending>To be supplied</Pending>
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
