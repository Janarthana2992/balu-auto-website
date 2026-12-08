import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CapabilityGlyph, Check } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { ButtonLink, CtaBand, PageHero, Pending, PhotoSlot } from "@/components/ui";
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
      <PageHero
        crumbs={[{ label: "Industries" }]}
        eyebrow="Industries we serve"
        title="Six sectors, one way of working."
        lead="We have customers in many different market sectors. The parts differ; the discipline of drawing review, sample approval and gauged production does not."
      >
        <ButtonLink href="/contact">Discuss your requirement</ButtonLink>
      </PageHero>

      <nav aria-label="Industries" className="sticky top-[68px] z-30 border-b border-steel-200 bg-white/95 backdrop-blur lg:top-[76px]">
        <div className="wrap">
          <ul className="-mx-1 flex gap-1 overflow-x-auto py-2 text-sm">
            {industries.map((i) => (
              <li key={i.id} className="shrink-0">
                <a href={`#${i.id}`} className="inline-flex h-9 items-center rounded-[2px] px-3 font-medium text-graphite-600 hover:bg-paper hover:text-navy-900">
                  {i.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <div className="wrap py-14 lg:py-20">
        {industries.map((ind, i) => (
          <Reveal as="section" key={ind.id} className={i > 0 ? "mt-16 border-t border-steel-200 pt-16 lg:mt-24 lg:pt-24" : ""}>
            <div id={ind.id} className="grid scroll-mt-40 gap-10 lg:grid-cols-12 lg:gap-14">
              <div className={`lg:col-span-5 ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                <PhotoSlot subject={`${ind.title}: representative components`} tone={i % 2 === 0 ? "dark" : "light"} ratio="aspect-[4/3]" />
              </div>
              <div className="lg:col-span-7">
                <div className="flex items-center gap-4">
                  <CapabilityGlyph name={ind.icon} className="size-12 text-navy-900" />
                  <span className="label text-amber-800">Sector {String(i + 1).padStart(2, "0")}</span>
                </div>
                <h2 className="display-2 mt-5 text-navy-900">{ind.title}</h2>
                <p className="mt-5 max-w-2xl text-lg leading-relaxed text-graphite-600">{ind.lead}</p>

                <div className="mt-9 grid gap-8 sm:grid-cols-2">
                  <div>
                    <h3 className="label text-graphite-500">What the sector asks for</h3>
                    <ul className="mt-3 space-y-2.5">
                      {ind.needs.map((n) => (
                        <li key={n} className="flex gap-3 text-[15px] leading-relaxed text-graphite-700">
                          <Check className="mt-1 size-4 shrink-0 text-amber-800" />
                          {n}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="label text-graphite-500">Component types</h3>
                    <ul className="mt-3 divide-y divide-steel-200 border-y border-steel-200">
                      {ind.parts.map((p) => (
                        <li key={p} className="py-2.5 text-[15px] text-navy-900">
                          {p}
                        </li>
                      ))}
                    </ul>
                    {ind.pending && (
                      <p className="mt-3">
                        <Pending>Sector reference parts to be supplied</Pending>
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-8">
                  <h3 className="label text-graphite-500">Processes typically used</h3>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {ind.processes.map((p) => (
                      <li key={p.href}>
                        <Link href={p.href} className="group inline-flex h-9 items-center gap-2 border border-steel-200 bg-paper px-3 text-sm font-medium text-navy-900 transition-colors hover:border-navy-900">
                          {p.label}
                          <ArrowRight className="size-3.5 text-graphite-400 transition-transform group-hover:translate-x-0.5" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <CtaBand title="Your sector not listed? The process is the same." lead="If the part is turned, milled, ground or threaded, send the drawing. We will tell you quickly whether it fits our machines." />
    </>
  );
}
