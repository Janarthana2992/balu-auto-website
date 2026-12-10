import type { Metadata } from "next";
import { CapabilityGlyph } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { ButtonLink, CtaBand, PageHero } from "@/components/ui";
import { capabilities } from "@/content/capabilities";

export const metadata: Metadata = {
  title: "Manufacturing Capabilities | CNC, Multi-Spindle, VMC, Grinding",
  description:
    "CNC machining, precision turned components, multi-spindle and single-spindle automatics, VMC, milling, grinding, thread rolling, tool making, CAD design, prototyping and customised manufacturing at Balu Auto Components.",
  alternates: { canonical: "/capabilities" },
};

export default function CapabilitiesPage() {
  return (
    <>
      <PageHero crumbs={[{ label: "Capabilities" }]} title="Manufacturing capabilities" lead="Twelve processes that take a part from bar stock to a finished, inspected component.">
        <ButtonLink href="/contact">Request a quote</ButtonLink>
        <ButtonLink href="/infrastructure#machine-list" variant="outline">
          Full machine list
        </ButtonLink>
      </PageHero>

      <section className="section-y">
        <div className="wrap">
          <ul className="grid gap-4 md:grid-cols-2 lg:gap-5">
            {capabilities.map((c, i) => (
              <Reveal as="li" key={c.id} delay={(i % 2) * 60}>
                <article id={c.id} className="card flex h-full scroll-mt-24 flex-col p-5 sm:p-6">
                  <div className="flex items-center gap-4">
                    <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-brand">
                      <CapabilityGlyph name={c.icon} className="size-6" />
                    </span>
                    <h2 className="font-display text-lg font-bold sm:text-xl">{c.title}</h2>
                  </div>
                  <p className="mt-3 flex-1 text-[15px] leading-relaxed sm:text-[16px]">{c.lead}</p>
                  <div className="mt-4 hidden border-t border-line pt-4 md:block">
                    <h3 className="text-sm font-semibold text-ink">Equipment</h3>
                    <ul className="mt-2 space-y-1 text-[15px]">
                      {c.equipment.map((e) => (
                        <li key={e} className="flex gap-2">
                          <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-sky-200" />
                          {e}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title="Not sure which process suits your part?" lead="Send the drawing and we will propose the route and a price for the quantity you need." />
    </>
  );
}
