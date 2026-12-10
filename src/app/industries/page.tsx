import type { Metadata } from "next";
import { CapabilityGlyph } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { ButtonLink, CtaBand, PageHero } from "@/components/ui";
import { industries } from "@/content/industries";

export const metadata: Metadata = {
  title: "Industries We Serve | Automotive, Hydraulics, Electrical, Industrial",
  description:
    "Balu Auto Components supplies precision turned and machined components to the automotive, hydraulics and pneumatics, electrical, transmission systems, textile and industrial equipment sectors.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero crumbs={[{ label: "Industries" }]} title="Industries we serve" lead="We have customers in many different market sectors.">
        <ButtonLink href="/contact">Discuss your requirement</ButtonLink>
      </PageHero>

      <section className="section-y">
        <div className="wrap">
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((ind, i) => (
              <Reveal as="li" key={ind.id} delay={(i % 3) * 60}>
                <article id={ind.id} className="card h-full scroll-mt-28 p-7">
                  <span className="inline-flex size-14 items-center justify-center rounded-xl bg-sky-50 text-brand">
                    <CapabilityGlyph name={ind.icon} className="size-8" />
                  </span>
                  <h2 className="mt-5 font-display text-xl font-bold">{ind.title}</h2>
                  <p className="mt-2 text-[16px] leading-relaxed">{ind.lead}</p>
                </article>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title="Your sector not listed?" lead="If the part is turned, milled, ground or threaded, send us the drawing." />
    </>
  );
}
