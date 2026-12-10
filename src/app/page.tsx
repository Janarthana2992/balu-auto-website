import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CapabilityGlyph, Check, Download } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { ButtonLink, CtaBand, Eyebrow, SectionHead, TextLink } from "@/components/ui";
import { capabilities } from "@/content/capabilities";
import { industries } from "@/content/industries";
import { plantFigures } from "@/content/machines";
import { categories, families, totalPartNumbers } from "@/content/products";
import { materials } from "@/content/site";

const featured = ["cnc-machining", "multi-spindle", "single-spindle", "vmc", "grinding", "tool-making"];

const short: Record<string, string> = {
  "cnc-machining": "Sliding-head, bar-fed and chucking CNC lathes, up to 250 mm diameter.",
  "multi-spindle": "Wickman multi-spindle automatics for volume parts from 16 to 57 mm bar.",
  "single-spindle": "Index, Traub and Brown & Sharpe automatics for medium batches.",
  vmc: "Vertical machining centres for drilling, tapping and milling.",
  grinding: "Centreless, surface and optical profile grinding.",
  "tool-making": "Form tools, step drills and reamers made in-house.",
};

const categoryImage: Record<string, string> = {
  straight: "/images/fittings/113.jpg",
  "elbows-tees": "/images/fittings/614.jpg",
  "plugs-nuts": "/images/fittings/717.jpg",
  bulkhead: "/images/fittings/108.jpg",
};

const CATALOGUE = "/downloads/balu-itm-hydraulic-fittings-catalogue.pdf";

export default function HomePage() {
  return (
    <>
      {/* ---------- HERO ---------- */}
      <section className="bg-gradient-to-b from-sky-50 to-white">
        <div className="wrap grid items-center gap-10 py-8 lg:grid-cols-2 lg:gap-14 lg:py-12">
          <div>
            <Eyebrow>Precision turned components · Tamil Nadu, India</Eyebrow>
            <h1 className="display-1 mt-4">
              Precision turned parts, <span className="text-brand">made to your drawing.</span>
            </h1>
            <p className="mt-4 max-w-xl text-[17px] leading-relaxed lg:text-lg">Balu Auto Components manufactures precision turned parts, CNC machined components and hydraulic adaptors, with tool making and inspection in-house.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href="/contact" size="lg">
                Request a quote
              </ButtonLink>
              <ButtonLink href="/capabilities" variant="outline" size="lg">
                Explore capabilities
              </ButtonLink>
            </div>
            <ul className="mt-6 hidden flex-wrap gap-x-6 gap-y-2 text-[15px] sm:flex">
              {["Zero-defect policy", "In-house tool making", "Free-issue or complete supply"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <Check className="size-4 text-brand" /> {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="hidden gap-3 sm:grid sm:grid-cols-2 lg:gap-4">
            <figure className="relative col-span-2 aspect-[16/9] overflow-hidden rounded-2xl bg-mist shadow-sm">
              <Image src="/images/plant/shop-floor-overview.webp" alt="Overhead view of the shop floor with rows of automatic lathes on either side of a central aisle" fill priority sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/75 to-transparent px-4 pb-3 pt-10 text-sm font-semibold text-white">Machine lines on the shop floor</figcaption>
            </figure>
            <div className="card col-span-2 flex items-center gap-4 p-3 lg:gap-5 lg:p-4">
              <a href={CATALOGUE} download className="relative block aspect-[848/1200] w-20 shrink-0 overflow-hidden rounded-lg shadow-md ring-1 ring-line transition-transform hover:-translate-y-0.5 lg:w-24" aria-label="Download the hydraulic fittings catalogue (PDF)">
                <Image src="/images/brand/catalogue-cover.webp" alt="Cover of the Balu Auto Components hydraulic fittings catalogue" fill sizes="96px" className="object-cover" />
              </a>
              <div className="min-w-0">
                <p className="font-display text-base font-bold text-ink lg:text-lg">Hydraulic fittings catalogue</p>
                <p className="mt-0.5 text-sm text-muted">
                  {families.length} product families · {totalPartNumbers} part numbers · PDF
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
                  <a href={CATALOGUE} download className="inline-flex items-center gap-2 font-display text-sm font-semibold text-brand hover:text-brand-dark">
                    <Download className="size-4" /> Download catalogue
                  </a>
                  <TextLink href="/products">Browse products</TextLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- FIGURES ---------- */}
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

      {/* ---------- ABOUT ---------- */}
      <section className="section-y">
        <div className="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <Eyebrow>About us</Eyebrow>
            <h2 className="display-2 mt-3">A turned-parts manufacturer with the whole process under one roof.</h2>
            <p className="mt-5 text-[17px] leading-relaxed">
              We are a manufacturer of turned parts, CNC precision machining, milling and grinding. Components can be machined from free-issue material or supplied complete, including material, heat
              treatment and finishing.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {materials.map((m) => (
                <li key={m} className="rounded-full bg-sky-50 px-3.5 py-1.5 text-sm font-medium text-ink">
                  {m}
                </li>
              ))}
            </ul>
            <div className="mt-7">
              <TextLink href="/about">More about the company</TextLink>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <figure>
              <Image
                src="/images/plant/automatics-row.webp"
                alt="Row of multi-spindle automatic lathes along a shop floor aisle"
                width={1200}
                height={551}
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="w-full rounded-2xl"
              />
              <figcaption className="mt-3 text-sm text-muted">A row of automatics on the shop floor.</figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* ---------- CAPABILITIES ---------- */}
      <section className="section-y bg-mist">
        <div className="wrap">
          <SectionHead center eyebrow="What we do" title="Manufacturing capabilities" lead="Each part is routed to the process that makes it most economically." />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {capabilities
              .filter((c) => featured.includes(c.id))
              .map((c, i) => (
                <Reveal as="li" key={c.id} delay={(i % 3) * 60}>
                  <Link href={`/capabilities#${c.id}`} className="card group flex h-full flex-col p-6 transition-shadow hover:shadow-[0_18px_40px_-18px_rgba(22,40,63,0.25)]">
                    <span className="inline-flex size-12 items-center justify-center rounded-xl bg-sky-50 text-brand">
                      <CapabilityGlyph name={c.icon} className="size-7" />
                    </span>
                    <h3 className="mt-5 font-display text-lg font-bold">{c.title}</h3>
                    <p className="mt-2 flex-1 text-[15px] leading-relaxed">{short[c.id]}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 font-display text-sm font-semibold text-brand">
                      Learn more <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                </Reveal>
              ))}
          </ul>
          <div className="mt-8 text-center">
            <ButtonLink href="/capabilities" variant="brand">
              All capabilities
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* ---------- PRODUCTS ---------- */}
      <section className="section-y">
        <div className="wrap">
          <SectionHead center eyebrow="Products" title="Hydraulic adaptors and turned components" lead={`${families.length} adaptor families in BSPP, BSPT and JIC, plus brass and steel parts made to customer drawings.`} />
          <ul className="mt-8 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
            {categories.map((cat, i) => (
              <Reveal as="li" key={cat.id} delay={i * 60}>
                <Link href={`/products?category=${cat.id}`} className="group block">
                  <div className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl bg-mist">
                    <Image
                      src={categoryImage[cat.id]}
                      alt={`${cat.label} from the Balu hydraulic fittings catalogue`}
                      width={1250}
                      height={460}
                      sizes="(min-width: 1024px) 25vw, 50vw"
                      className="photo-blend w-[118%] max-w-none transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="mt-3 font-display text-base font-bold group-hover:text-brand sm:text-lg">{cat.label}</h3>
                  <p className="mt-0.5 hidden text-sm sm:block">{cat.blurb}</p>
                </Link>
              </Reveal>
            ))}
          </ul>
          <div className="mt-8 text-center">
            <ButtonLink href="/products" variant="brand">
              View all products
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* ---------- INDUSTRIES ---------- */}
      <section className="section-y bg-mist">
        <div className="wrap">
          <SectionHead center eyebrow="Industries" title="Sectors we serve" />
          <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
            {industries.map((ind) => (
              <li key={ind.id}>
                <Link href={`/industries#${ind.id}`} className="card flex h-full flex-col items-center gap-3 px-3 py-6 text-center transition-colors hover:border-sky-200">
                  <CapabilityGlyph name={ind.icon} className="size-9 text-brand" />
                  <span className="font-display text-[15px] font-bold leading-snug text-ink">{ind.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- QUALITY ---------- */}
      <section className="section-y">
        <div className="wrap grid items-center gap-8 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <Reveal>
            <Eyebrow>Quality</Eyebrow>
            <h2 className="display-2 mt-3">We operate a zero-defect policy.</h2>
            <p className="mt-5 text-[17px] leading-relaxed">Every regular running component has its own gauges, and finished parts are checked in a dedicated inspection and standards room.</p>
            <div className="mt-7">
              <TextLink href="/quality">Quality and inspection</TextLink>
            </div>
          </Reveal>
          <Reveal delay={80} className="rounded-2xl bg-amber-50 p-8 text-center">
            <p className="font-display text-6xl font-extrabold tracking-tight text-ink">2,000+</p>
            <p className="mt-2 text-[17px] text-ink">gauges for regular running components</p>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
