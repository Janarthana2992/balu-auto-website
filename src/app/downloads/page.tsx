import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download, FileDoc } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { ButtonLink, CtaBand, PageHero, SectionHead } from "@/components/ui";
import { totalMachines } from "@/content/machines";
import { families, jicChart, totalPartNumbers } from "@/content/products";

export const metadata: Metadata = {
  title: "Downloads | Company Profile, Product Catalogue, Technical Documents",
  description: "Download the Balu Auto Components company profile and hydraulic fittings catalogue (PDF), view the plant capacity list and the JIC 37° dash-size reference chart.",
  alternates: { canonical: "/downloads" },
};

const PDF = "/downloads/balu-itm-hydraulic-fittings-catalogue.pdf";

const refs = [
  { title: "Machine list", text: `All ${totalMachines} machines by process. View online or print.`, href: "/infrastructure#machine-list", cta: "View list" },
  { title: "Part number tables", text: `${totalPartNumbers} part numbers with thread sizes, searchable.`, href: "/products", cta: "Open catalogue" },
  { title: "JIC 37° dash-size chart", text: "Tube and hose dash sizes with JIC thread sizes.", href: "#jic-chart", cta: "View chart" },
];

export default function DownloadsPage() {
  return (
    <>
      <PageHero crumbs={[{ label: "Downloads" }]} title="Downloads" lead="Company profile, product catalogue and technical references." />

      <section className="section-y">
        <div className="wrap">
          <Reveal className="card grid items-center gap-8 p-6 sm:p-9 lg:grid-cols-[18rem_1fr] lg:gap-12">
            <a href={PDF} target="_blank" rel="noopener noreferrer" aria-label="Open the catalogue PDF in a new tab" className="mx-auto block w-full max-w-[16rem]">
              <Image
                src="/images/brand/catalogue-cover.jpg"
                alt="Cover of the Balu Auto Components hydraulic fittings catalogue"
                width={952}
                height={1347}
                sizes="16rem"
                className="w-full rounded-lg shadow-[0_18px_40px_-18px_rgba(22,40,63,0.45)]"
              />
            </a>
            <div>
              <h2 className="display-2">Hydraulic fittings catalogue and company profile</h2>
              <p className="mt-4 max-w-2xl text-[17px] leading-relaxed">
                One document with the company profile, plant capacity list and the complete adaptor range: {families.length} families and {totalPartNumbers} part numbers.
              </p>
              <p className="mt-4 text-[15px] text-muted">PDF · 14 pages · 2.2 MB</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <ButtonLink href={PDF} download="Balu-Auto-Components-Hydraulic-Fittings-Catalogue.pdf" size="lg" arrow={false}>
                  <span className="inline-flex items-center gap-2">
                    <Download className="size-4" /> Download PDF
                  </span>
                </ButtonLink>
                <ButtonLink href={PDF} target="_blank" rel="noopener noreferrer" variant="outline" size="lg" arrow={false}>
                  Open in browser
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-y bg-mist">
        <div className="wrap">
          <SectionHead title="Technical references" />
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {refs.map((d, i) => (
              <Reveal as="li" key={d.title} delay={i * 60} className="card flex flex-col p-6">
                <span className="inline-flex size-11 items-center justify-center rounded-xl bg-sky-50 text-brand">
                  <FileDoc className="size-6" />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold">{d.title}</h3>
                <p className="mt-1.5 flex-1 text-[15px] leading-relaxed">{d.text}</p>
                <Link href={d.href} className="group mt-4 inline-flex items-center gap-1.5 font-display text-sm font-semibold text-brand">
                  {d.cta} <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </Reveal>
            ))}
          </ul>

          <div id="jic-chart" className="mt-14 scroll-mt-28">
            <h3 className="display-3">JIC 37° tube dash sizes</h3>
            <div className="card mt-5 max-w-3xl overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <caption className="sr-only">JIC 37 degree tube dash sizes</caption>
                <thead>
                  <tr className="bg-sky-50">
                    {["Tube OD / hose ID (in)", "Dash size", "Thread size"].map((h) => (
                      <th key={h} scope="col" className="px-5 py-3 text-sm font-semibold text-ink">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {jicChart.map((r) => (
                    <tr key={r[1]} className="border-t border-line">
                      {r.map((c) => (
                        <td key={c} className="px-5 py-2.5 font-mono text-[14px] text-ink">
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
      </section>

      <div className="pt-12 lg:pt-16">
        <CtaBand />
      </div>
    </>
  );
}
