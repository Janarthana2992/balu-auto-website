import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { ButtonLink, CtaBand, PageHero, SectionHead } from "@/components/ui";
import { plantFigures } from "@/content/machines";
import { addressOneLine, materials, site } from "@/content/site";

export const metadata: Metadata = {
  title: "About Us | Precision Turned Parts Manufacturer in Tamil Nadu",
  description:
    "Balu Auto Components Pvt. Ltd. is a Kanchipuram, Tamil Nadu manufacturer of precision turned and machined components using multi-spindle, single-spindle, CNC and VMC machines, with in-house tool making and inspection.",
  alternates: { canonical: "/about" },
};

const strengths = ["Experience", "Machines", "Quality system", "Cost-effective parts", "On-time delivery", "Forward manufacturing", "Customer communication"];

const facts: [string, string][] = [
  ["Legal name", "Balu Auto Components Pvt. Ltd."],
  ["Address", addressOneLine],
  ["GSTIN", site.gstin],
  ["Core activity", "Precision turned and machined components; hydraulic adaptors"],
  ["Materials", materials.join(", ")],
  ["Sales contact", site.email],
];

export default function AboutPage() {
  return (
    <>
      <PageHero crumbs={[{ label: "About us" }]} title="About Balu Auto Components" lead="A manufacturer of precision turned and machined components, using multi-spindle, single-spindle, CNC and VMC machines.">
        <ButtonLink href="/contact">Request a quote</ButtonLink>
        <ButtonLink href="/downloads" variant="outline" arrow={false}>
          Company profile
        </ButtonLink>
      </PageHero>

      <section className="section-y">
        <div className="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <h2 className="display-2">Who we are</h2>
            <div className="mt-5 space-y-4 text-[17px] leading-relaxed">
              <p>
                We are a manufacturer of turned parts, CNC precision machining, milling and grinding. Supporting machinery for grinding, thread rolling and milling lets us deliver fully finished components
                to the customer&apos;s requirement.
              </p>
              <p>
                In-house tool making, CAD design and prototype samples mean new components are developed quickly. We have customers in automotive, hydraulics and pneumatics, electrical, transmission systems,
                textile and industrial sectors.
              </p>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <Image
              src="/images/plant/new-plant-render-5.jpg"
              alt="Architectural rendering of the production building at the new Balu Auto Components plant"
              width={640}
              height={358}
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="w-full rounded-2xl"
            />
            <p className="mt-3 text-sm text-muted">Architectural rendering of the company&apos;s new plant.</p>
          </Reveal>
        </div>
      </section>

      <section className="pb-4">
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

      <section className="section-y">
        <div className="wrap grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <SectionHead title="What we stand for" lead="The qualities the company describes itself by." />
            <ul className="mt-7 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {strengths.map((s) => (
                <li key={s} className="flex items-center gap-3 text-[17px] font-medium text-ink">
                  <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-sky-50 text-brand">
                    <Check className="size-4" />
                  </span>
                  {s}
                </li>
              ))}
            </ul>
            <p className="mt-7 rounded-xl bg-amber-50 px-5 py-4 font-display text-lg font-bold text-ink">We operate a zero-defect policy.</p>
          </Reveal>
          <Reveal delay={80}>
            <SectionHead title="Company facts" />
            <dl className="card mt-7 divide-y divide-line px-6">
              {facts.map(([k, v]) => (
                <div key={k} className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:gap-5">
                  <dt className="text-sm font-medium text-muted">{k}</dt>
                  <dd className="text-[15px] text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
