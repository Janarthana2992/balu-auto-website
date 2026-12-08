import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download, FileDoc } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { CornerTicks } from "@/components/tech-drawing";
import { ButtonLink, CtaBand, Eyebrow, PageHero, Pending, SectionHead } from "@/components/ui";
import { totalMachines } from "@/content/machines";
import { families, jicChart, totalPartNumbers } from "@/content/products";

export const metadata: Metadata = {
  title: "Downloads | Company Profile, Product Catalogue, Technical Documents",
  description:
    "Download the Balu Auto Components company profile and hydraulic fittings catalogue (PDF), view the plant capacity list and the JIC 37° dash-size reference chart.",
  alternates: { canonical: "/downloads" },
};

const PDF = "/downloads/balu-itm-hydraulic-fittings-catalogue.pdf";

const contents = [
  ["03", "Company profile"],
  ["04–05", "Plant capacity list and inspection room"],
  ["06–08", "Straight adaptors: BSPP, JIC, BSPT"],
  ["09–10", "Elbows, swivel adaptors and tees"],
  ["11–12", "Plugs, caps, nuts and bulkhead connectors"],
  ["13–14", "Sample parts and bespoke manufacturing"],
];

const pending = [
  { title: "Standalone company profile", note: "A current, stand-alone profile document for vendor registration." },
  { title: "Quality certificates", note: "Published once current validity has been verified." },
  { title: "Material & finish specification sheet", note: "Material grades, plating and pressure ratings for the catalogue range." },
];

export default function DownloadsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Downloads" }]}
        eyebrow="Downloads"
        title="Company profile, catalogue and technical documents."
        lead="Documents for buyers and engineers. Everything here is free to download and share within your organisation."
      />

      <section className="section-y">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <a href={PDF} target="_blank" rel="noopener noreferrer" className="group relative block bg-steel-100 p-8 sm:p-12" aria-label="Open the catalogue PDF in a new tab">
              <CornerTicks />
              <Image
                src="/images/brand/catalogue-cover.jpg"
                alt="Cover of the Balu Auto Components ITM Hydraulic Fittings catalogue showing a range of steel hydraulic adaptors"
                width={952}
                height={1347}
                sizes="(min-width: 1024px) 35vw, 90vw"
                className="mx-auto w-full max-w-sm shadow-[0_30px_60px_-25px_rgba(6,15,29,0.55)] transition-transform duration-500 group-hover:-translate-y-1.5"
              />
              <span className="label absolute bottom-4 right-5 text-graphite-500">Preview · page 1 of 14</span>
            </a>
          </Reveal>
          <Reveal className="lg:col-span-7" delay={80}>
            <Eyebrow index="01">Product catalogue & company profile</Eyebrow>
            <h2 className="display-2 mt-5 text-navy-900">ITM Hydraulic Fittings catalogue.</h2>
            <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-graphite-600">
              The company&apos;s catalogue combines its profile, plant capacity list and the complete hydraulic adaptor range: {families.length} families and {totalPartNumbers} part numbers with thread sizes.
            </p>
            <dl className="mt-7 flex flex-wrap gap-x-10 gap-y-4 border-y border-steel-200 py-5">
              {[
                ["Format", "PDF"],
                ["Pages", "14"],
                ["File size", "2.2 MB"],
                ["Language", "English"],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="label text-graphite-500">{k}</dt>
                  <dd className="mt-1.5 font-display text-lg font-bold text-navy-900">{v}</dd>
                </div>
              ))}
            </dl>
            <h3 className="label mt-7 text-graphite-500">Contents</h3>
            <ol className="mt-3 divide-y divide-steel-200 border-b border-steel-200">
              {contents.map(([p, t]) => (
                <li key={p} className="flex items-baseline gap-5 py-2.5 text-[15px]">
                  <span className="w-12 shrink-0 font-mono text-[13px] text-graphite-400">{p}</span>
                  <span className="text-navy-900">{t}</span>
                </li>
              ))}
            </ol>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={PDF} download="Balu-Auto-Components-Hydraulic-Fittings-Catalogue.pdf" size="lg" arrow={false}>
                <span className="inline-flex items-center gap-2.5">
                  <Download className="size-4" /> Download PDF (2.2 MB)
                </span>
              </ButtonLink>
              <ButtonLink href={PDF} target="_blank" rel="noopener noreferrer" variant="outline" size="lg">
                Open in browser
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-y bg-paper">
        <div className="wrap">
          <SectionHead index="02" eyebrow="Technical documents" title="Reference material." lead="Online references you can view, print or save as PDF from your browser." />
          <ul className="mt-14 grid gap-5 md:grid-cols-3">
            {[
              { title: "Plant capacity list", meta: `${totalMachines} machines · online · printable`, text: "Every machine by process and quantity, with the inspection room equipment.", href: "/infrastructure#machine-list", cta: "View machine list" },
              { title: "Part number tables", meta: `${totalPartNumbers} part numbers · online`, text: "Searchable size tables for each adaptor family, with an enquiry list.", href: "/products", cta: "Open catalogue" },
              { title: "JIC 37° dash-size chart", meta: "13 sizes · on this page", text: "Tube and hose dash sizes with their JIC thread sizes.", href: "#jic-chart", cta: "View chart" },
            ].map((d, i) => (
              <Reveal as="li" key={d.title} delay={i * 60} className="flex flex-col bg-white p-7">
                <FileDoc className="size-8 text-navy-900" />
                <h3 className="mt-6 font-display text-xl font-bold tracking-[-0.02em] text-navy-900">{d.title}</h3>
                <p className="label mt-2 text-graphite-500">{d.meta}</p>
                <p className="mt-4 flex-1 text-[15px] leading-relaxed text-graphite-600">{d.text}</p>
                <Link href={d.href} className="group mt-6 inline-flex items-center gap-2 font-display text-sm font-semibold text-navy-900">
                  {d.cta} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Reveal>
            ))}
          </ul>

          <div id="jic-chart" className="mt-16 grid scroll-mt-28 gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <h3 className="display-3 text-navy-900">JIC 37° tube dash sizes</h3>
              <p className="mt-4 text-[15px] leading-relaxed text-graphite-600">Reproduced from page 7 of the catalogue. Use it to convert a tube outside diameter or hose inside diameter to the JIC dash size and thread.</p>
            </div>
            <div className="lg:col-span-8">
              <div className="overflow-x-auto border border-steel-200 bg-white">
                <table className="w-full border-collapse text-left">
                  <caption className="sr-only">JIC 37 degree tube dash sizes</caption>
                  <thead className="bg-navy-900 text-white">
                    <tr>
                      {["Tube OD / hose ID (in)", "Dash size", "Thread size"].map((h) => (
                        <th key={h} scope="col" className="label px-5 py-3.5 font-medium">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {jicChart.map((r) => (
                      <tr key={r[1]} className="border-t border-steel-200 odd:bg-white even:bg-paper">
                        {r.map((c) => (
                          <td key={c} className="px-5 py-2.5 font-mono text-[13.5px] text-graphite-700">
                            {c}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="wrap">
          <SectionHead index="03" eyebrow="In preparation" title="Documents not yet available." lead="These will be added once the company has supplied and approved them. Until then, request them directly from our sales team." />
          <ul className="mt-14 grid gap-5 md:grid-cols-3">
            {pending.map((d) => (
              <li key={d.title} className="flex flex-col border border-dashed border-steel-300 p-7">
                <Pending>Not yet available</Pending>
                <h3 className="mt-5 font-display text-xl font-bold tracking-[-0.02em] text-navy-900">{d.title}</h3>
                <p className="mt-3 flex-1 text-[15px] leading-relaxed text-graphite-600">{d.note}</p>
                <Link href="/contact?type=documents" className="group mt-6 inline-flex items-center gap-2 font-display text-sm font-semibold text-navy-900">
                  Request by email <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
