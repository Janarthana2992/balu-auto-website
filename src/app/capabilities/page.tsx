import type { Metadata } from "next";
import Link from "next/link";
import { CapabilityGlyph, Check } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { ButtonLink, CtaBand, PageHero } from "@/components/ui";
import { capabilities } from "@/content/capabilities";
import { materials } from "@/content/site";

export const metadata: Metadata = {
  title: "Manufacturing Capabilities | CNC, Multi-Spindle, VMC, Grinding",
  description:
    "CNC machining, precision turned components, multi-spindle and single-spindle automatics, VMC, milling, grinding, thread rolling, tool making, CAD design, prototyping and customised manufacturing at Balu Auto Components.",
  alternates: { canonical: "/capabilities" },
};

export default function CapabilitiesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Capabilities" }]}
        eyebrow="Manufacturing capabilities"
        title="Twelve processes that take a part from bar to box."
        lead="What each process does, why it matters to a buyer, and the machines we run it on. Equipment listed here is taken from our published plant list."
      >
        <ButtonLink href="/contact">Request a quote</ButtonLink>
        <ButtonLink href="/infrastructure#machine-list" variant="outline-light">
          Full machine list
        </ButtonLink>
      </PageHero>

      <div className="wrap grid gap-12 py-14 lg:grid-cols-12 lg:gap-16 lg:py-20">
        {/* sticky index */}
        <aside className="lg:col-span-3">
          <nav aria-label="Capabilities on this page" className="lg:sticky lg:top-28">
            <p className="label text-graphite-500">On this page</p>
            <ol className="mt-4 grid grid-cols-2 gap-x-4 border-t border-steel-200 text-sm sm:grid-cols-3 lg:grid-cols-1">
              {capabilities.map((c) => (
                <li key={c.id} className="border-b border-steel-200">
                  <a href={`#${c.id}`} className="group flex items-baseline gap-3 py-2.5 text-graphite-600 transition-colors hover:text-navy-900">
                    <span className="label text-graphite-400 group-hover:text-amber-800">{c.index}</span>
                    <span className="font-medium">{c.title}</span>
                  </a>
                </li>
              ))}
            </ol>
            <div className="mt-8 hidden bg-paper p-5 lg:block">
              <p className="label text-graphite-500">Materials</p>
              <p className="mt-3 text-sm leading-relaxed text-graphite-600">{materials.join(" · ")}</p>
            </div>
          </nav>
        </aside>

        <div className="lg:col-span-9">
          {capabilities.map((c, i) => (
            <Reveal as="section" key={c.id} className={`scroll-mt-28 ${i > 0 ? "mt-16 border-t border-steel-200 pt-16" : ""}`}>
              <div id={c.id} className="scroll-mt-28">
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <span className="label text-amber-800">Capability {c.index}</span>
                    <h2 className="display-3 mt-3 text-navy-900">{c.title}</h2>
                  </div>
                  <CapabilityGlyph name={c.icon} className="size-14 shrink-0 text-navy-900" />
                </div>
                <p className="mt-5 max-w-3xl text-lg leading-relaxed text-graphite-700">{c.lead}</p>

                <div className="mt-9 grid gap-8 md:grid-cols-2">
                  <div>
                    <h3 className="label text-graphite-500">What it does</h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-graphite-600">{c.what}</p>
                    <h3 className="label mt-7 text-graphite-500">Relevant applications</h3>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {c.applications.map((a) => (
                        <li key={a} className="border border-steel-200 bg-paper px-3 py-1.5 text-sm text-navy-900">
                          {a}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="label text-graphite-500">What you gain</h3>
                    <ul className="mt-3 space-y-2.5">
                      {c.benefits.map((b) => (
                        <li key={b} className="flex gap-3 text-[15px] leading-relaxed text-graphite-700">
                          <Check className="mt-1 size-4 shrink-0 text-amber-800" />
                          {b}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-7 bg-navy-900 p-5 text-white">
                      <h3 className="label text-amber">Equipment</h3>
                      <ul className="mt-3 space-y-1.5 font-mono text-[13px] leading-relaxed text-navy-200">
                        {c.equipment.map((e) => (
                          <li key={e}>{e}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <p className="mt-7 text-sm">
                  <Link href={`/contact?process=${encodeURIComponent(c.title)}`} className="font-display font-semibold text-navy-900 underline decoration-amber decoration-2 underline-offset-[6px] hover:text-navy-600">
                    Enquire about {c.title.toLowerCase()}
                  </Link>
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <CtaBand title="Not sure which process suits your part?" lead="Send the drawing. We will propose the route, the machine group and a price for the quantity you need." />
    </>
  );
}
