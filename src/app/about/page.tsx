import type { Metadata } from "next";
import { Check, Download } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { CornerTicks } from "@/components/tech-drawing";
import { ButtonLink, CtaBand, Eyebrow, PageHero, Pending, PhotoSlot, SectionHead, TextLink } from "@/components/ui";
import { plantFigures, totalMachines } from "@/content/machines";
import { addressOneLine, materials, site } from "@/content/site";

export const metadata: Metadata = {
  title: "About Us | Precision Turned Parts Manufacturer in Tamil Nadu",
  description:
    "Balu Auto Components Pvt. Ltd. is a Kanchipuram, Tamil Nadu manufacturer of precision turned and machined components using multi-spindle, single-spindle, CNC and VMC machines, with in-house tool making and inspection.",
  alternates: { canonical: "/about" },
};

const strengths = [
  { title: "Experience", text: "A workforce trained to set, operate and maintain automatic lathes, so production runs to plan." },
  { title: "Machines", text: `${totalMachines} machines on the plant list, from cam automatics to sliding-head CNC and vertical machining centres.` },
  { title: "Quality system", text: "A zero-defect policy backed by a dedicated inspection and standards room." },
  { title: "Cost-effective parts", text: "Each part is routed to the process that makes it at the lowest cost for its volume." },
  { title: "On-time delivery", text: "Reliability on delivery is treated as part of the product, not an extra." },
  { title: "Forward manufacturing", text: "Continuous investment in current machining technology to meet customer requirements." },
  { title: "Customer communication", text: "Direct contact with the people who review your drawing and run your job." },
];

const facts: { k: string; v: React.ReactNode }[] = [
  { k: "Legal name", v: "Balu Auto Components Pvt. Ltd." },
  { k: "Address", v: addressOneLine },
  { k: "GSTIN", v: site.gstin },
  { k: "Core activity", v: "Precision turned and machined components; hydraulic adaptors" },
  { k: "Sales contact", v: site.email },
  { k: "Year established", v: <Pending>To be confirmed</Pending> },
  { k: "Workforce", v: <Pending>Headcount to be confirmed</Pending> },
  { k: "Plant area", v: <Pending>To be confirmed</Pending> },
  { k: "Certifications", v: <Pending>Pending verification</Pending> },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "About us" }]}
        eyebrow="Company"
        title="A specialist in turned and machined components."
        lead="Balu Auto Components manufactures precision auto-turned and machined components using multi-spindle, single-spindle, CNC and VMC machines, supported by grinding, thread rolling and milling to deliver fully finished parts."
      >
        <ButtonLink href="/contact">Request a quote</ButtonLink>
        <ButtonLink href="/downloads" variant="outline-light" arrow={false}>
          <span className="inline-flex items-center gap-2">
            <Download className="size-4" /> Company profile
          </span>
        </ButtonLink>
      </PageHero>

      <section className="section-y">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <Eyebrow index="01">Introduction</Eyebrow>
            <h2 className="display-2 mt-5 text-navy-900">Whatever your requirement, we are confident we can assist.</h2>
            <div className="mt-7 space-y-5 text-[17px] leading-relaxed text-graphite-600">
              <p>
                We are a manufacturer of turned parts, CNC precision machining, milling and grinding, based at Uthukadu, Walajabad Taluk, in Kanchipuram District, Tamil Nadu. A variety of supporting machinery,
                including grinding, thread rolling and both conventional and polygon milling, lets us deliver fully finished components to the customer&apos;s requirement.
              </p>
              <p>
                We machine a wide range of materials: carbon steel, alloy steels, stainless steel, mild steel, brass, aluminium and plastic, as well as forged and cast blanks. Components can be machined
                from free-issue material or supplied complete, including material and process sourcing such as heat treatment and finishing.
              </p>
              <p>We have customers in many different market sectors, including automotive, hydraulics and pneumatics, electrical, transmission systems, textile and industrial.</p>
            </div>
          </Reveal>
          <Reveal className="lg:col-span-6" delay={80}>
            <PhotoSlot subject="Plant exterior or main production hall" ratio="aspect-[5/4]" />
            <dl className="mt-5 grid grid-cols-2 gap-px border border-steel-200 bg-steel-200">
              {plantFigures.map((f) => (
                <div key={f.label} className="bg-white p-5">
                  <dd className="font-display text-4xl font-bold tracking-[-0.04em] text-navy-900">{f.value}</dd>
                  <dt className="mt-1 text-sm text-graphite-600">{f.label}</dt>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <section className="section-y bg-paper">
        <div className="wrap">
          <SectionHead
            index="02"
            eyebrow="Manufacturing philosophy"
            title="Seven things we hold ourselves to."
            lead="These are the qualities the company has always described itself by. They are also how customers measure a turned-parts supplier."
          />
          <ol className="mt-14 grid gap-px border border-steel-200 bg-steel-200 sm:grid-cols-2 lg:grid-cols-4">
            {strengths.map((s, i) => (
              <Reveal as="li" key={s.title} delay={(i % 4) * 60} className="bg-white p-7">
                <span className="label text-amber-800">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 font-display text-xl font-bold tracking-[-0.02em] text-navy-900">{s.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-graphite-600">{s.text}</p>
              </Reveal>
            ))}
            <li className="flex flex-col justify-between bg-navy-900 p-7 text-white">
              <p className="font-display text-xl font-bold tracking-[-0.02em]">We operate a zero-defect policy.</p>
              <div className="mt-6">
                <TextLink href="/quality" tone="dark">
                  Quality & engineering
                </TextLink>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <section className="section-y">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <Eyebrow index="03">Engineering approach</Eyebrow>
            <h2 className="display-2 mt-5 text-navy-900">Tooling made here, so new parts start sooner.</h2>
            <p className="mt-6 text-[17px] leading-relaxed text-graphite-600">
              An in-house optical profile grinding facility makes the form tools, step drills and reamers that automatic lathes depend on. Combined with CAD design and prototype sampling, it lets us develop
              new components swiftly and keep control of every revision.
            </p>
            <div className="mt-8">
              <TextLink href="/capabilities">Manufacturing capabilities</TextLink>
            </div>
          </Reveal>
          <Reveal className="lg:col-span-7" delay={80}>
            <ul className="grid gap-px border border-steel-200 bg-steel-200 sm:grid-cols-2">
              {[
                ["Tool making", "Form tools, step drills and reamers ground on optical profile grinders."],
                ["CAD design", "Drawings reviewed and process layouts prepared before tooling is cut."],
                ["Prototype samples", "Sample batches machined and measured for customer approval."],
                ["Continuous investment", "Ongoing investment in machining technology to meet customer requirements."],
                ["Trained workforce", "People trained to set, operate and maintain the machines they run."],
                ["Complete supply", "Material, heat treatment and finishing sourced as part of the order."],
              ].map(([t, d]) => (
                <li key={t} className="flex gap-4 bg-white p-6">
                  <Check className="mt-0.5 size-5 shrink-0 text-amber-800" />
                  <div>
                    <h3 className="font-display text-base font-bold text-navy-900">{t}</h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-graphite-600">{d}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section-y bg-paper">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <Eyebrow index="04">Company profile</Eyebrow>
            <h2 className="display-2 mt-5 text-navy-900">Key facts at a glance.</h2>
            <p className="mt-6 text-[17px] leading-relaxed text-graphite-600">
              For supplier registration and vendor assessment. Items marked as pending are awaiting confirmation from the company and will be completed before this site is published.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/downloads" variant="dark">
                Download company profile
              </ButtonLink>
            </div>
          </Reveal>
          <Reveal className="lg:col-span-7" delay={80}>
            <div className="relative bg-white p-7 lg:p-9">
              <CornerTicks />
              <dl className="divide-y divide-steel-200">
                {facts.map((f) => (
                  <div key={f.k} className="grid gap-1 py-4 sm:grid-cols-[12rem_1fr] sm:gap-6">
                    <dt className="label pt-1 text-graphite-500">{f.k}</dt>
                    <dd className="text-[15px] text-navy-900">{f.v}</dd>
                  </div>
                ))}
                <div className="grid gap-1 py-4 sm:grid-cols-[12rem_1fr] sm:gap-6">
                  <dt className="label pt-1 text-graphite-500">Materials</dt>
                  <dd className="text-[15px] text-navy-900">{materials.join(", ")}</dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
