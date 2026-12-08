import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Phone } from "@/components/icons";
import { PrintButton } from "@/components/print-button";
import { Reveal } from "@/components/reveal";
import { CornerTicks } from "@/components/tech-drawing";
import { ButtonLink, CtaBand, Eyebrow, PageHero, PhotoSlot, SectionHead } from "@/components/ui";
import { groupTotal, inspectionEquipment, machineGroups, plantFigures, totalMachines } from "@/content/machines";
import { addressOneLine, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Plants & Infrastructure | Machine List and Chennai Plant",
  description: `Manufacturing infrastructure at Balu Auto Components, Chennai: ${totalMachines} machines including Wickman multi-spindle automatics, Index and Traub single-spindle automatics, CNC turning, VMC, grinding and thread rolling.`,
  alternates: { canonical: "/infrastructure" },
};

const renders = [
  { n: 1, alt: "Rendering of the approach road to the new plant" },
  { n: 3, alt: "Aerial rendering of the new plant site layout" },
  { n: 5, alt: "Rendering of the production building and vehicle parking" },
  { n: 6, alt: "Rendering of the side elevation of the production building" },
];

export default function InfrastructurePage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Plants & infrastructure" }]}
        eyebrow="Plants & infrastructure"
        title={`${totalMachines} machines, organised around the turned part.`}
        lead="Our Chennai plant combines volume automatic lathes with CNC turning, vertical machining, grinding, thread rolling and an inspection room. The full machine list is published below."
      >
        <ButtonLink href="#machine-list">View machine list</ButtonLink>
        <ButtonLink href="#new-plant" variant="outline-light">
          New upcoming plant
        </ButtonLink>
      </PageHero>

      <section className="border-b border-steel-200">
        <div className="wrap">
          <dl className="grid grid-cols-2 lg:grid-cols-4">
            {plantFigures.map((f, i) => (
              <div key={f.label} className={`py-8 pr-4 ${i % 2 === 1 ? "border-l border-steel-200 pl-5" : ""} ${i > 1 ? "border-t border-steel-200 lg:border-t-0" : ""} ${i > 0 ? "lg:border-l lg:border-steel-200 lg:pl-8" : ""}`}>
                <dd className="font-display text-5xl font-bold tracking-[-0.04em] text-navy-900 lg:text-6xl">{f.value}</dd>
                <dt className="mt-2 text-[15px] font-medium text-navy-900">{f.label}</dt>
                <p className="mt-1 text-[13px] text-graphite-500">{f.detail}</p>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---------- Plant location ---------- */}
      <section className="section-y">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <Eyebrow index="01">Plant location</Eyebrow>
            <h2 className="display-2 mt-5 text-navy-900">Chennai, Tamil Nadu.</h2>
            <p className="mt-6 text-[17px] leading-relaxed text-graphite-600">
              The plant and registered office are at the Mettukuppam Industrial Complex in Thoraipakkam, on Chennai&apos;s southern industrial corridor.
            </p>
            <div className="relative mt-8 bg-paper p-6">
              <CornerTicks />
              <p className="label text-graphite-500">Plant & registered office</p>
              <address className="mt-3 text-[17px] not-italic leading-relaxed text-navy-900">
                {site.name}
                <br />
                {site.address.line1}
                <br />
                {site.address.line2}, {site.address.city} – {site.address.postcode}
                <br />
                {site.address.region}, {site.address.country}
              </address>
              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-[15px]">
                <a href={site.mapsLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-medium text-navy-900 underline decoration-amber decoration-2 underline-offset-4">
                  <MapPin className="size-4" /> Open in Google Maps
                </a>
                <a href={`tel:${site.phones[0].tel}`} className="inline-flex items-center gap-2 font-medium text-navy-900 underline decoration-amber decoration-2 underline-offset-4">
                  <Phone className="size-4" /> {site.phones[0].display}
                </a>
              </div>
            </div>
          </Reveal>
          <Reveal className="lg:col-span-7" delay={80}>
            <div className="grid gap-5 sm:grid-cols-2">
              <PhotoSlot subject="Multi-spindle automatic section" ratio="aspect-[4/5]" className="sm:row-span-2 sm:aspect-auto" />
              <PhotoSlot subject="CNC turning section" ratio="aspect-[4/3]" tone="light" />
              <PhotoSlot subject="Tool room: optical profile grinders" ratio="aspect-[4/3]" tone="light" />
            </div>
            <iframe
              title={`Map showing the location of ${site.name}, ${addressOneLine}`}
              src={site.mapsEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="mt-5 h-72 w-full border border-steel-200 grayscale-[35%]"
            />
          </Reveal>
        </div>
      </section>

      {/* ---------- Machine list ---------- */}
      <section id="machine-list" className="section-y scroll-mt-24 bg-paper">
        <div className="wrap">
          <SectionHead
            index="02"
            eyebrow="Plant capacity list"
            title="Machinery and production infrastructure."
            lead="The complete list of machines, grouped by process. Identical machines are shown once with a quantity."
            action={<PrintButton />}
          />
          <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-12">
            <aside className="lg:col-span-4">
              <div className="bg-navy-900 p-7 text-white lg:sticky lg:top-28">
                <p className="label text-amber">Summary</p>
                <ul className="mt-5 divide-y divide-white/10">
                  {machineGroups.map((g) => (
                    <li key={g.id}>
                      <a href={`#m-${g.id}`} className="group flex items-baseline justify-between gap-4 py-3 text-[15px] text-navy-200 hover:text-white">
                        <span>{g.short}</span>
                        <span className="font-mono text-sm text-white">{groupTotal(g.id)}</span>
                      </a>
                    </li>
                  ))}
                  <li className="flex items-baseline justify-between gap-4 py-3 font-display text-lg font-bold">
                    <span>Total machines</span>
                    <span className="text-amber">{totalMachines}</span>
                  </li>
                </ul>
              </div>
            </aside>
            <div className="space-y-5 lg:col-span-8">
              {machineGroups.map((g, gi) => (
                <details key={g.id} id={`m-${g.id}`} open={gi < 3} className="group scroll-mt-28 bg-white">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-6 [&::-webkit-details-marker]:hidden">
                    <span className="flex items-baseline gap-4">
                      <span className="label text-amber-800">{String(gi + 1).padStart(2, "0")}</span>
                      <span className="font-display text-xl font-bold tracking-[-0.02em] text-navy-900">{g.title}</span>
                    </span>
                    <span className="flex items-center gap-4">
                      <span className="font-mono text-sm text-graphite-500">
                        {groupTotal(g.id)} {groupTotal(g.id) === 1 ? "machine" : "machines"}
                      </span>
                      <span aria-hidden="true" className="relative inline-block size-4">
                        <span className="absolute left-0 top-1/2 h-px w-4 bg-navy-900" />
                        <span className="absolute left-1/2 top-0 h-4 w-px bg-navy-900 transition-transform group-open:scale-y-0" />
                      </span>
                    </span>
                  </summary>
                  <div className="border-t border-steel-200 px-6 pb-6">
                    <table className="w-full border-collapse text-left">
                      <caption className="sr-only">{g.title}</caption>
                      <thead>
                        <tr>
                          <th scope="col" className="label w-16 py-3 font-medium text-graphite-500">
                            Qty
                          </th>
                          <th scope="col" className="label py-3 font-medium text-graphite-500">
                            Machine
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {g.lines.map((l) => (
                          <tr key={l.name} className="border-t border-steel-200">
                            <td className="py-3 font-mono text-sm font-medium text-navy-900">{l.qty}</td>
                            <td className="py-3 text-[15px] text-graphite-700">{l.name}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    {g.capability && (
                      <Link href={g.capability} className="group/l mt-4 inline-flex items-center gap-2 font-display text-sm font-semibold text-navy-900">
                        About this capability <ArrowRight className="size-4 transition-transform group-hover/l:translate-x-1" />
                      </Link>
                    )}
                  </div>
                </details>
              ))}

              <details id="m-inspection" className="group scroll-mt-28 bg-white">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-6 [&::-webkit-details-marker]:hidden">
                  <span className="flex items-baseline gap-4">
                    <span className="label text-amber-800">{String(machineGroups.length + 1).padStart(2, "0")}</span>
                    <span className="font-display text-xl font-bold tracking-[-0.02em] text-navy-900">Inspection & standards room</span>
                  </span>
                  <span aria-hidden="true" className="relative inline-block size-4">
                    <span className="absolute left-0 top-1/2 h-px w-4 bg-navy-900" />
                    <span className="absolute left-1/2 top-0 h-4 w-px bg-navy-900 transition-transform group-open:scale-y-0" />
                  </span>
                </summary>
                <ul className="divide-y divide-steel-200 border-t border-steel-200 px-6 pb-4">
                  {inspectionEquipment.map((eq, i) => (
                    <li key={`${eq.name}-${i}`} className="flex items-baseline justify-between gap-6 py-3 text-[15px] text-graphite-700">
                      <span>
                        {eq.qty ? `${eq.qty} × ` : ""}
                        {eq.name}
                      </span>
                      {eq.make && <span className="label shrink-0 text-graphite-400">{eq.make}</span>}
                    </li>
                  ))}
                </ul>
              </details>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- New plant ---------- */}
      <section id="new-plant" className="section-y relative scroll-mt-24 overflow-hidden bg-navy-900 text-white">
        <div aria-hidden="true" className="blueprint absolute inset-0 opacity-60" />
        <div className="wrap relative">
          <SectionHead
            tone="dark"
            index="03"
            eyebrow="New upcoming plant"
            title="A purpose-built facility, 50 km from Chennai Airport."
            lead="Architectural renderings and a walkthrough of the company's planned new plant. Images are computer-generated visualisations, not photographs."
          />
          <div className="mt-14 grid gap-5 lg:grid-cols-12">
            <Reveal className="lg:col-span-8">
              <figure>
                <video controls preload="none" poster="/images/plant/new-plant-render-4.jpg" className="aspect-[640/358] w-full bg-navy-950" aria-label="Architectural walkthrough of the new Balu Auto Components plant">
                  <source src="/media/new-plant-walkthrough.mp4" type="video/mp4" />
                  Your browser does not support embedded video. <a href="/media/new-plant-walkthrough.mp4">Download the walkthrough (MP4)</a>.
                </video>
                <figcaption className="label mt-3 text-navy-300">Architectural walkthrough · 3 min 10 s · no audio</figcaption>
              </figure>
            </Reveal>
            <div className="grid grid-cols-2 gap-5 lg:col-span-4 lg:grid-cols-1">
              {renders.slice(1, 3).map((r) => (
                <Reveal key={r.n}>
                  <Image src={`/images/plant/new-plant-render-${r.n}.jpg`} alt={r.alt} width={640} height={358} sizes="(min-width: 1024px) 30vw, 50vw" className="w-full" />
                </Reveal>
              ))}
            </div>
          </div>
          <ul className="mt-5 grid grid-cols-2 gap-5">
            {[renders[0], renders[3]].map((r) => (
              <Reveal as="li" key={r.n}>
                <Image src={`/images/plant/new-plant-render-${r.n}.jpg`} alt={r.alt} width={640} height={358} sizes="50vw" className="w-full" />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title="Planning a supplier visit or audit?" lead="Contact our sales team to arrange a plant visit in Chennai, or to request the machine list as a document." />
    </>
  );
}
