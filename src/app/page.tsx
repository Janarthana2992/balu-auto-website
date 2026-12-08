import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CapabilityGlyph, Check } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { AdaptorDrawing, CornerTicks } from "@/components/tech-drawing";
import { ButtonLink, CtaBand, Eyebrow, PhotoSlot, SectionHead, TextLink } from "@/components/ui";
import { capabilities } from "@/content/capabilities";
import { industries } from "@/content/industries";
import { groupTotal, inspectionEquipment, machineGroups, plantFigures, totalMachines } from "@/content/machines";
import { categories, families, familyRows, totalPartNumbers } from "@/content/products";
import { materials } from "@/content/site";

const featuredCapabilities = ["cnc-machining", "multi-spindle", "single-spindle", "vmc", "grinding", "thread-rolling", "tool-making", "custom-manufacturing"];

const categoryImage: Record<string, string> = {
  straight: "/images/fittings/113.jpg",
  "elbows-tees": "/images/fittings/614.jpg",
  "plugs-nuts": "/images/fittings/717.jpg",
  bulkhead: "/images/fittings/108.jpg",
};

const process = [
  { title: "Enquiry & drawing review", text: "Your drawing or sample is checked for material, features and quantity, and routed to the machine group that suits it." },
  { title: "CAD & tool making", text: "Process layouts are prepared in CAD. Form tools, step drills and reamers are ground in-house on optical profile grinders." },
  { title: "Prototype samples", text: "A sample batch is machined and measured in the standards room before any volume is committed." },
  { title: "Customer approval", text: "Samples are submitted to you. Series tooling is released only after approval." },
  { title: "Series production", text: "Parts run on multi-spindle, single-spindle or CNC machines, with grinding, milling and thread rolling as the drawing requires." },
  { title: "Finishing & dispatch", text: "Heat treatment and surface finishing are sourced where specified. Parts are cleaned, inspected and dispatched." },
];

export default function HomePage() {
  return (
    <>
      {/* ---------- HERO ---------- */}
      <section className="relative overflow-hidden bg-navy-900 text-white">
        <div aria-hidden="true" className="blueprint absolute inset-0" />
        <div aria-hidden="true" className="absolute inset-y-0 right-0 hidden w-[46%] bg-gradient-to-l from-navy-950/70 to-transparent lg:block" />
        <div className="wrap relative grid gap-10 pb-12 pt-12 lg:grid-cols-12 lg:gap-6 lg:pb-16 lg:pt-20">
          <div className="lg:col-span-6 xl:col-span-6">
            <Eyebrow tone="dark">Precision turned components · Tamil Nadu, India</Eyebrow>
            <h1 className="display-1 mt-6">
              Turned, machined and ground <span className="text-amber">to your drawing.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-navy-200">
              Balu Auto Components manufactures precision turned parts, CNC machined components and hydraulic adaptors on multi-spindle, single-spindle, CNC and VMC machines, with tool making, CAD and
              inspection in-house.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/capabilities" size="lg">
                Explore capabilities
              </ButtonLink>
              <ButtonLink href="/contact" variant="outline-light" size="lg">
                Request a quote
              </ButtonLink>
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-navy-200">
              {["Zero-defect policy", "In-house tool making", "Free-issue or complete supply"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <Check className="size-4 text-amber" /> {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative lg:col-span-6">
            <div className="relative mx-auto max-w-[640px] lg:-mr-6 lg:max-w-none">
              <AdaptorDrawing className="h-auto w-full" />
            </div>
          </div>
        </div>

        {/* figures strip */}
        <div className="relative border-t border-white/10 bg-navy-950/60 backdrop-blur-sm">
          <div className="wrap">
            <dl className="grid grid-cols-2 lg:grid-cols-4">
              {plantFigures.map((f, i) => (
                <div key={f.label} className={`py-7 pr-4 lg:py-9 ${i % 2 === 1 ? "border-l border-white/10 pl-5" : ""} ${i > 1 ? "border-t border-white/10 lg:border-t-0" : ""} ${i > 0 ? "lg:border-l lg:border-white/10 lg:pl-8" : ""}`}>
                  <dt className="label text-navy-300">{f.label}</dt>
                  <dd className="mt-3 flex items-baseline gap-3">
                    <span className="font-display text-5xl font-bold tracking-[-0.04em] text-white lg:text-6xl">{f.value}</span>
                  </dd>
                  <p className="mt-2 text-[13px] text-navy-300">{f.detail}</p>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* ---------- INTRO ---------- */}
      <section className="section-y">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <Eyebrow index="01">Who we are</Eyebrow>
            <h2 className="display-2 mt-5 text-navy-900">A turned-parts manufacturer with the whole process under one roof.</h2>
          </Reveal>
          <Reveal className="lg:col-span-7" delay={80}>
            <div className="space-y-5 text-[17px] leading-relaxed text-graphite-600">
              <p>
                We are a manufacturer of turned parts, CNC precision machining, milling and grinding. Our strengths are experience, machines, a working quality system, cost-effective parts, reliable on-time
                delivery and direct communication with the customer.
              </p>
              <p>
                In-house tool making, CAD design and prototype sampling mean a new component moves from drawing to customer approval without leaving the plant. Whether you need components machined from
                free-issue material or supplied complete, including material, heat treatment and finishing, we take responsibility for the finished part.
              </p>
            </div>
            <div className="mt-9 border-t border-steel-200 pt-7">
              <p className="label text-graphite-500">Materials machined</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {materials.map((m) => (
                  <li key={m} className="border border-steel-200 bg-paper px-3 py-1.5 text-sm text-navy-900">
                    {m}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-8">
              <TextLink href="/about">About the company</TextLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- CAPABILITIES ---------- */}
      <section className="section-y bg-paper">
        <div className="wrap">
          <SectionHead
            index="02"
            eyebrow="Manufacturing capabilities"
            title="Twelve processes, one accountable supplier."
            lead="Each part is routed to the process that makes it most economically, from cam automatics for volume to CNC and VMC for complex geometry."
            action={<TextLink href="/capabilities">All capabilities</TextLink>}
          />
          <ul className="mt-14 grid gap-px border border-steel-200 bg-steel-200 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities
              .filter((c) => featuredCapabilities.includes(c.id))
              .map((c, i) => (
                <Reveal as="li" key={c.id} delay={(i % 4) * 60} className="bg-white">
                  <Link href={`/capabilities#${c.id}`} className="group relative flex h-full flex-col p-7 transition-colors duration-300 hover:bg-navy-900 hover:text-white">
                    <div className="flex items-start justify-between">
                      <CapabilityGlyph name={c.icon} className="size-11 text-navy-900 transition-colors group-hover:text-amber" />
                      <span className="label text-graphite-400 transition-colors group-hover:text-navy-300">{c.index}</span>
                    </div>
                    <h3 className="mt-8 font-display text-xl font-bold tracking-[-0.02em]">{c.title}</h3>
                    <p className="mt-3 flex-1 text-[15px] leading-relaxed text-graphite-600 transition-colors group-hover:text-navy-200">{c.lead}</p>
                    <span className="mt-6 inline-flex items-center gap-2 font-display text-sm font-semibold">
                      Details <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                </Reveal>
              ))}
          </ul>
        </div>
      </section>

      {/* ---------- PRODUCTS ---------- */}
      <section className="section-y">
        <div className="wrap">
          <SectionHead
            index="03"
            eyebrow="Products"
            title="Hydraulic adaptors and turned components."
            lead={
              <>
                {families.length} catalogued adaptor families covering {totalPartNumbers} part numbers in BSPP, BSPT and JIC, alongside brass and steel components made to customer drawings.
              </>
            }
            action={<TextLink href="/products">Open the product catalogue</TextLink>}
          />
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((cat, i) => {
              const fams = families.filter((f) => f.category === cat.id);
              const parts = fams.reduce((n, f) => n + familyRows(f).length, 0);
              return (
                <Reveal as="li" key={cat.id} delay={i * 70}>
                  <Link href={`/products?category=${cat.id}`} className="group block">
                    <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-steel-100">
                      <CornerTicks />
                      <Image
                        src={categoryImage[cat.id]}
                        alt={`${cat.label} from the Balu hydraulic fittings catalogue`}
                        width={1250}
                        height={460}
                        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                        className="photo-blend w-[118%] max-w-none transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="label absolute left-4 top-4 text-graphite-500">
                        {String(fams.length).padStart(2, "0")} families · {parts} parts
                      </span>
                    </div>
                    <div className="mt-4 flex items-start justify-between gap-4 border-b border-steel-200 pb-4 transition-colors group-hover:border-navy-900">
                      <div>
                        <h3 className="font-display text-lg font-bold tracking-[-0.015em] text-navy-900">{cat.label}</h3>
                        <p className="mt-1 text-sm text-graphite-500">{cat.blurb}</p>
                      </div>
                      <ArrowUpRight className="mt-1 size-5 shrink-0 text-steel-300 transition-colors group-hover:text-amber-800" />
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </ul>
          <Reveal className="mt-10 grid items-center gap-6 bg-navy-900 p-7 text-white sm:grid-cols-[1fr_auto] lg:p-9">
            <div>
              <p className="label text-amber">Bespoke manufacturing</p>
              <p className="mt-3 max-w-2xl font-display text-xl font-semibold tracking-[-0.015em] lg:text-2xl">We manufacture unusual fittings and volume steel turned components to your exact specification.</p>
            </div>
            <ButtonLink href="/contact?type=custom">Discuss a custom part</ButtonLink>
          </Reveal>
        </div>
      </section>

      {/* ---------- INDUSTRIES ---------- */}
      <section className="section-y relative overflow-hidden bg-navy-900 text-white">
        <div aria-hidden="true" className="blueprint absolute inset-0 opacity-60" />
        <div className="wrap relative">
          <SectionHead
            tone="dark"
            index="04"
            eyebrow="Industries served"
            title="Components for six market sectors."
            lead="Our customers work in automotive, fluid power, electrical, transmission, textile and general industrial equipment."
            action={
              <TextLink href="/industries" tone="dark">
                Industries we serve
              </TextLink>
            }
          />
          <ul className="mt-14 grid border-l border-t border-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((ind, i) => (
              <Reveal as="li" key={ind.id} delay={(i % 3) * 60} className="border-b border-r border-white/10">
                <Link href={`/industries#${ind.id}`} className="group flex h-full gap-5 p-7 transition-colors hover:bg-white/[0.04]">
                  <CapabilityGlyph name={ind.icon} className="size-10 shrink-0 text-amber" />
                  <div>
                    <h3 className="font-display text-lg font-bold tracking-[-0.015em]">{ind.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-navy-200">{ind.lead}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- PROCESS ---------- */}
      <section className="section-y">
        <div className="wrap">
          <SectionHead index="05" eyebrow="Manufacturing process" title="From drawing to dispatch in six controlled steps." lead="A new part follows the same route every time, with customer approval as a fixed gate before series production." />
          <ol className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {process.map((step, i) => (
              <Reveal as="li" key={step.title} delay={(i % 3) * 70} className="relative border-t-2 border-navy-900 pt-6">
                <span aria-hidden="true" className="absolute -top-[2px] left-0 h-[2px] w-12 bg-amber" />
                <span className="label text-amber-800">Step {String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 font-display text-xl font-bold tracking-[-0.02em] text-navy-900">{step.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-graphite-600">{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- QUALITY ---------- */}
      <section className="section-y bg-paper">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <Eyebrow index="06">Quality assurance</Eyebrow>
            <h2 className="display-2 mt-5 text-navy-900">We operate a zero-defect policy.</h2>
            <p className="mt-6 text-[17px] leading-relaxed text-graphite-600">
              Every running component has its own gauges. The inspection and standards room holds profile projectors, surface roughness testing, air gauging and height gauges, with instruments for in-house
              calibration.
            </p>
            <div className="mt-8 flex items-baseline gap-4 border-y border-steel-200 py-6">
              <span className="font-display text-6xl font-bold tracking-[-0.04em] text-navy-900">2,000+</span>
              <span className="text-[15px] leading-snug text-graphite-600">
                gauges held for regular
                <br />
                running components
              </span>
            </div>
            <div className="mt-8">
              <TextLink href="/quality">Quality & engineering</TextLink>
            </div>
          </Reveal>
          <Reveal className="lg:col-span-7" delay={80}>
            <div className="relative bg-white p-7 lg:p-9">
              <CornerTicks />
              <p className="label text-graphite-500">Inspection & standards room</p>
              <ul className="mt-5 divide-y divide-steel-200">
                {inspectionEquipment.slice(0, 7).map((eq, i) => (
                  <li key={`${eq.name}-${i}`} className="flex items-baseline justify-between gap-6 py-3.5">
                    <span className="text-[15px] text-navy-900">
                      {eq.qty ? `${eq.qty} × ` : ""}
                      {eq.name}
                    </span>
                    {eq.make && <span className="label shrink-0 text-graphite-400">{eq.make}</span>}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- PLANT ---------- */}
      <section className="section-y">
        <div className="wrap">
          <SectionHead
            index="07"
            eyebrow="Factory & machinery"
            title={`${totalMachines} machines on the published plant list.`}
            lead="Capacity is concentrated where turned-part volume is made: Wickman multi-spindles, Index and Traub single-spindles, and a growing CNC section."
            action={<TextLink href="/infrastructure">Plants & infrastructure</TextLink>}
          />
          <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-7">
              <ul className="border-t border-navy-900">
                {machineGroups.slice(0, 6).map((g) => {
                  const total = groupTotal(g.id);
                  return (
                    <li key={g.id} className="grid grid-cols-[3.5rem_1fr] items-center gap-4 border-b border-steel-200 py-4 sm:grid-cols-[4.5rem_14rem_1fr]">
                      <span className="font-display text-3xl font-bold tracking-[-0.03em] text-navy-900">{total}</span>
                      <span className="text-[15px] font-medium text-navy-900">{g.short}</span>
                      <span aria-hidden="true" className="col-span-2 h-1.5 bg-steel-100 sm:col-span-1">
                        <span className="block h-full bg-navy-900" style={{ width: `${Math.max(4, (total / 62) * 100)}%` }} />
                      </span>
                    </li>
                  );
                })}
              </ul>
              <p className="mt-4 text-[13px] text-graphite-500">Machine counts from the company plant list.</p>
            </Reveal>
            <Reveal className="lg:col-span-5" delay={80}>
              <figure>
                <div className="relative overflow-hidden bg-navy-900">
                  <Image
                    src="/images/plant/new-plant-render-4.jpg"
                    alt="Architectural rendering of the new Balu Auto Components plant showing the company name board"
                    width={640}
                    height={358}
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="w-full"
                  />
                </div>
                <figcaption className="mt-3 flex items-start justify-between gap-4 text-[13px] text-graphite-500">
                  <span>New upcoming plant, architectural rendering.</span>
                  <Link href="/infrastructure#new-plant" className="shrink-0 font-medium text-navy-900 underline decoration-amber decoration-2 underline-offset-4">
                    View the walkthrough
                  </Link>
                </figcaption>
              </figure>
              <PhotoSlot subject="Multi-spindle shop floor, wide view" ratio="aspect-[16/7]" tone="light" className="mt-5" />
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
