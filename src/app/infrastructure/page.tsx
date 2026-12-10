import type { Metadata } from "next";
import Image from "next/image";
import { MapPin, Phone } from "@/components/icons";
import { PrintButton } from "@/components/print-button";
import { Reveal } from "@/components/reveal";
import { ButtonLink, CtaBand, PageHero, SectionHead } from "@/components/ui";
import { groupTotal, machineGroups, plantFigures, totalMachines } from "@/content/machines";
import { addressOneLine, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Plant & Machinery | Machine List and Kanchipuram Plant",
  description: `Manufacturing infrastructure at Balu Auto Components, Kanchipuram, Tamil Nadu: ${totalMachines} machines including Wickman multi-spindle automatics, Index and Traub single-spindle automatics, CNC turning, VMC, grinding and thread rolling.`,
  alternates: { canonical: "/infrastructure" },
};

export default function InfrastructurePage() {
  return (
    <>
      <PageHero crumbs={[{ label: "Plant & machinery" }]} title="Plant and machinery" lead={`${totalMachines} machines for turning, CNC machining, milling, grinding and thread rolling.`}>
        <ButtonLink href="#machine-list">View machine list</ButtonLink>
        <ButtonLink href="#location" variant="outline" arrow={false}>
          Plant location
        </ButtonLink>
      </PageHero>

      <section className="pt-6 lg:pt-8">
        <div className="wrap">
          <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {plantFigures.map((f) => (
              <div key={f.label} className="rounded-xl bg-mist px-4 py-4 text-center lg:py-5">
                <dd className="font-display text-3xl font-extrabold tracking-tight text-brand lg:text-4xl">{f.value}</dd>
                <dt className="mt-1 text-sm font-medium text-ink lg:text-[15px]">{f.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---------- Machine list ---------- */}
      <section id="machine-list" className="section-y scroll-mt-24">
        <div className="wrap">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <SectionHead title="Machine list" lead="Grouped by process. Identical machines are shown once with a quantity." />
            <PrintButton />
          </div>
          <div className="mt-8 space-y-3">
            {machineGroups.map((g, gi) => (
              <details key={g.id} id={`m-${g.id}`} open={gi === 0} className="card group scroll-mt-28 overflow-hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 sm:px-6 [&::-webkit-details-marker]:hidden">
                  <span className="font-display text-lg font-bold text-ink">{g.title}</span>
                  <span className="flex items-center gap-4">
                    <span className="rounded-full bg-sky-50 px-3 py-1 text-sm font-semibold text-brand">{groupTotal(g.id)}</span>
                    <span aria-hidden="true" className="relative inline-block size-4 text-ink">
                      <span className="absolute left-0 top-1/2 h-0.5 w-4 -translate-y-1/2 bg-current" />
                      <span className="absolute left-1/2 top-0 h-4 w-0.5 -translate-x-1/2 bg-current transition-transform group-open:scale-y-0" />
                    </span>
                  </span>
                </summary>
                <ul className="divide-y divide-line border-t border-line px-5 sm:px-6">
                  {g.lines.map((l) => (
                    <li key={l.name} className="flex items-baseline gap-4 py-3 text-[15px]">
                      <span className="w-8 shrink-0 font-semibold text-ink">{l.qty}×</span>
                      <span>{l.name}</span>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Location ---------- */}
      <section id="location" className="section-y scroll-mt-24 bg-mist">
        <div className="wrap grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-12">
          <Reveal>
            <SectionHead title="Plant location" />
            <address className="mt-5 text-[17px] not-italic leading-relaxed text-ink">
              <strong className="font-display">{site.name}</strong>
              <br />
              {site.address.line1}
              <br />
              {site.address.line2}
              <br />
              {site.address.city} – {site.address.postcode}
              <br />
              {site.address.region}, {site.address.country}
            </address>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href={site.mapsLink} target="_blank" rel="noopener noreferrer" variant="brand" arrow={false}>
                <span className="inline-flex items-center gap-2">
                  <MapPin className="size-4" /> Open in Google Maps
                </span>
              </ButtonLink>
              <ButtonLink href={`tel:${site.phones[0].tel}`} variant="outline" arrow={false}>
                <span className="inline-flex items-center gap-2">
                  <Phone className="size-4" /> {site.phones[0].display}
                </span>
              </ButtonLink>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <iframe title={`Map showing the location of ${site.name}, ${addressOneLine}`} src={site.mapsEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-80 w-full rounded-2xl border border-line" />
          </Reveal>
        </div>
      </section>

      {/* ---------- New plant ---------- */}
      <section id="new-plant" className="section-y scroll-mt-24">
        <div className="wrap">
          <SectionHead title="New plant walkthrough" lead="An architectural walkthrough of the company's new plant. These are computer-generated visualisations, not photographs." />
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            <Reveal className="lg:col-span-2">
              <video controls preload="none" poster="/images/plant/new-plant-render-4.jpg" className="aspect-[640/358] w-full rounded-2xl bg-mist" aria-label="Architectural walkthrough of the new Balu Auto Components plant">
                <source src="/media/new-plant-walkthrough.mp4" type="video/mp4" />
                Your browser does not support embedded video. <a href="/media/new-plant-walkthrough.mp4">Download the walkthrough (MP4)</a>.
              </video>
            </Reveal>
            <div className="grid grid-cols-2 gap-5 lg:grid-cols-1">
              <Image src="/images/plant/new-plant-render-3.jpg" alt="Aerial rendering of the new plant site layout" width={640} height={358} sizes="(min-width: 1024px) 30vw, 50vw" className="w-full rounded-2xl" />
              <Image src="/images/plant/new-plant-render-5.jpg" alt="Rendering of the production building and vehicle parking" width={640} height={358} sizes="(min-width: 1024px) 30vw, 50vw" className="w-full rounded-2xl" />
            </div>
          </div>
        </div>
      </section>

      <CtaBand title="Planning a supplier visit?" lead="Contact our sales team to arrange a plant visit or to request the machine list as a document." />
    </>
  );
}
