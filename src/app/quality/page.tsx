import type { Metadata } from "next";
import { Reveal } from "@/components/reveal";
import { ButtonLink, CtaBand, PageHero, SectionHead, TextLink } from "@/components/ui";
import { inspectionEquipment } from "@/content/machines";

export const metadata: Metadata = {
  title: "Quality | Zero-Defect Policy and Inspection",
  description:
    "Quality assurance at Balu Auto Components: zero-defect policy, inspection and standards room with profile projectors, surface roughness testing, air gauging, height gauges and more than 2,000 gauges.",
  alternates: { canonical: "/quality" },
};

const points = [
  ["Prevent", "Tooling and set-up are proven before a run starts. Form tools are made in-house."],
  ["Gauge", "Every regular running component has its own gauges at the machine."],
  ["Verify", "Finished parts are checked in the inspection and standards room."],
];

export default function QualityPage() {
  return (
    <>
      <PageHero crumbs={[{ label: "Quality" }]} title="Quality and inspection" lead="We operate a zero-defect policy, backed by a dedicated inspection and standards room.">
        <ButtonLink href="/contact">Request a quote</ButtonLink>
      </PageHero>

      <section className="section-y">
        <div className="wrap">
          <ul className="grid gap-5 md:grid-cols-3">
            {points.map(([t, d], i) => (
              <Reveal as="li" key={t} delay={i * 60} className="card p-7">
                <span className="inline-flex size-10 items-center justify-center rounded-full bg-sky-50 font-display text-lg font-bold text-brand">{i + 1}</span>
                <h2 className="mt-4 font-display text-xl font-bold">{t}</h2>
                <p className="mt-2 text-[16px] leading-relaxed">{d}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-y bg-mist">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <Reveal>
            <SectionHead eyebrow="Inspection facilities" title="Inspection and standards room" lead="Measuring equipment held on site, with instruments for in-house calibration." />
            <div className="mt-7 rounded-2xl bg-amber-50 p-7">
              <p className="font-display text-5xl font-extrabold tracking-tight text-ink">2,000+</p>
              <p className="mt-1 text-[16px] text-ink">gauges for regular running components</p>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <ul className="card divide-y divide-line px-6">
              {inspectionEquipment.slice(0, 8).map((eq, i) => (
                <li key={`${eq.name}-${i}`} className="flex items-baseline justify-between gap-6 py-3.5">
                  <span className="text-[16px] text-ink">
                    {eq.qty ? `${eq.qty} × ` : ""}
                    {eq.name}
                  </span>
                  {eq.make && <span className="shrink-0 text-sm text-muted">{eq.make}</span>}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section-y">
        <div className="wrap">
          <div className="card flex flex-col items-start gap-5 p-7 sm:flex-row sm:items-center sm:justify-between sm:p-9">
            <div className="max-w-2xl">
              <h2 className="display-3">Quality documents</h2>
              <p className="mt-2 text-[16px] leading-relaxed">Need certificates or quality documents for supplier approval? Ask our sales team and we will send what you need.</p>
            </div>
            <TextLink href="/contact?type=documents">Request documents</TextLink>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
