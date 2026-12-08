import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToEnquiry } from "@/components/enquiry";
import { ArrowRight, Download } from "@/components/icons";
import { PartTable } from "@/components/part-table";
import { CornerTicks } from "@/components/tech-drawing";
import { Breadcrumbs, ButtonLink, CtaBand, JsonLd, Pending } from "@/components/ui";
import { categories, families, familyBySlug, familyRows, jicChart, sizeRange } from "@/content/products";
import { site } from "@/content/site";

/** Every family is prerendered below, so this segment is allowed to resolve `params` without a Suspense shell. */
export const instant = false;

export function generateStaticParams() {
  return families.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const f = familyBySlug(slug);
  if (!f) return {};
  const rows = familyRows(f);
  return {
    title: `${f.name} | Series ${f.series}`,
    description: `${f.summary} ${rows.length} catalogue sizes, ${sizeRange(f)}. Part numbers ${rows[0][0]} to ${rows[rows.length - 1][0]}. Request a quotation from Balu Auto Components.`,
    alternates: { canonical: `/products/${f.slug}` },
    openGraph: { images: [{ url: f.image }] },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const f = familyBySlug(slug);
  if (!f) notFound();

  const rows = familyRows(f);
  const cat = categories.find((c) => c.id === f.category)!;
  const related = families.filter((x) => x.category === f.category && x.slug !== f.slug).slice(0, 4);

  const specs: { k: string; v: React.ReactNode }[] = [
    { k: "Catalogue series", v: f.series },
    { k: "Category", v: cat.label },
    ...f.ends.map((e, i) => ({ k: f.ends.length > 1 ? `End ${i + 1}` : "Connection", v: e })),
    { k: "Size range", v: sizeRange(f) },
    { k: "Catalogue sizes", v: `${rows.length} part numbers` },
    { k: "Material", v: <Pending>Confirmed at quotation</Pending> },
    { k: "Surface finish", v: <Pending>Confirmed at quotation</Pending> },
    { k: "Pressure rating", v: <Pending>Not published</Pending> },
  ];

  return (
    <>
      <section className="relative overflow-hidden bg-navy-900 text-white">
        <div aria-hidden="true" className="blueprint absolute inset-0" />
        <div className="wrap relative py-8 lg:py-10">
          <Breadcrumbs items={[{ label: "Products", href: "/products" }, { label: cat.label, href: `/products?category=${cat.id}` }, { label: f.short }]} />
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-steel-100 lg:sticky lg:top-28">
              <CornerTicks />
              <Image src={f.image} alt={`${f.name}, catalogue photograph`} width={1250} height={460} priority sizes="(min-width: 1024px) 50vw, 100vw" className="photo-blend w-[112%] max-w-none" />
              <span className="label absolute left-4 top-4 bg-white/85 px-2 py-1 text-navy-900">Series {f.series}</span>
              <span className="label absolute bottom-4 right-4 text-graphite-500">Catalogue photograph</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="label flex items-center gap-3 text-graphite-500">
              <span aria-hidden="true" className="h-px w-8 bg-amber" />
              {cat.label}
            </p>
            <h1 className="display-3 mt-4 text-navy-900 lg:text-[2.5rem]">{f.name}</h1>
            <p className="mt-5 text-lg leading-relaxed text-graphite-600">{f.summary}</p>

            <div className="mt-7 flex flex-wrap gap-3">
              <ButtonLink href={`/contact?product=${encodeURIComponent(`${f.short} (series ${f.series})`)}`}>Request a quote</ButtonLink>
              <AddToEnquiry item={{ id: `family:${f.slug}`, label: `${f.short} (series ${f.series})` }} />
            </div>

            <h2 className="label mt-10 text-graphite-500">Technical specification</h2>
            <dl className="mt-3 border-t border-navy-900">
              {specs.map((s) => (
                <div key={s.k} className="grid grid-cols-[10rem_1fr] gap-4 border-b border-steel-200 py-3 text-[15px]">
                  <dt className="text-graphite-500">{s.k}</dt>
                  <dd className="font-medium text-navy-900">{s.v}</dd>
                </div>
              ))}
            </dl>
            {f.note && <p className="mt-4 text-sm text-graphite-500">{f.note}</p>}
            <p className="mt-4 text-sm leading-relaxed text-graphite-500">
              Thread data is reproduced from the company catalogue. Sizes outside the catalogue range and bespoke variants are manufactured to drawing.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-steel-200 bg-paper py-12 lg:py-16">
        <div className="wrap">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="label text-amber-800">Sizes & part numbers</p>
              <h2 className="display-3 mt-3 text-navy-900">Select the sizes you need.</h2>
            </div>
            <a href="/downloads/balu-itm-hydraulic-fittings-catalogue.pdf" download className="inline-flex items-center gap-2 font-display text-sm font-semibold text-navy-900 underline decoration-amber decoration-2 underline-offset-[6px]">
              <Download className="size-4" /> Catalogue PDF
            </a>
          </div>
          <div className="mt-8 bg-white p-4 sm:p-6">
            <PartTable columns={f.columns} rows={rows} familyLabel={f.short} />
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <ButtonLink href="/contact#enquiry-list" variant="dark">
              Review enquiry list
            </ButtonLink>
            <p className="text-sm text-graphite-500">Selected part numbers are carried into the quotation form.</p>
          </div>

          {f.series === "113" && (
            <div className="mt-14">
              <h2 className="display-3 text-navy-900">JIC 37° tube dash sizes</h2>
              <p className="mt-3 max-w-2xl text-[15px] text-graphite-600">Reference chart from the catalogue for converting tube or hose size to JIC thread.</p>
              <div className="mt-6 max-w-2xl overflow-x-auto border border-steel-200 bg-white">
                <table className="w-full border-collapse text-left">
                  <thead className="bg-navy-900 text-white">
                    <tr>
                      {["Tube OD / hose ID (in)", "Dash size", "Thread size"].map((h) => (
                        <th key={h} scope="col" className="label px-4 py-3.5 font-medium">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {jicChart.map((r) => (
                      <tr key={r[1]} className="border-t border-steel-200 odd:bg-white even:bg-paper">
                        {r.map((c) => (
                          <td key={c} className="px-4 py-2.5 font-mono text-[13.5px] text-graphite-700">
                            {c}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </section>

      {related.length > 0 && (
        <section className="py-12 lg:py-16">
          <div className="wrap">
            <h2 className="display-3 text-navy-900">More in {cat.label.toLowerCase()}</h2>
            <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={`/products/${r.slug}`} className="group block">
                    <div className="flex aspect-[4/3] items-center justify-center overflow-hidden bg-steel-100">
                      <Image src={r.image} alt="" width={1250} height={460} sizes="(min-width: 1024px) 25vw, 50vw" className="photo-blend w-[120%] max-w-none transition-transform duration-500 group-hover:scale-105" />
                    </div>
                    <p className="label mt-4 text-graphite-500">Series {r.series}</p>
                    <p className="mt-1 flex items-center justify-between gap-3 font-display text-base font-bold text-navy-900">
                      {r.short}
                      <ArrowRight className="size-4 shrink-0 text-steel-300 transition-all group-hover:translate-x-1 group-hover:text-amber-800" />
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CtaBand title="Need a size or thread that is not listed?" lead="We manufacture unusual fittings to your exact specification. Send a drawing or sample for a quotation." />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ProductGroup",
          name: f.name,
          description: f.summary,
          productGroupID: `series-${f.series}-${f.tableKey}`,
          image: `${site.url}${f.image}`,
          url: `${site.url}/products/${f.slug}`,
          brand: { "@type": "Brand", name: site.shortName },
          manufacturer: { "@id": `${site.url}/#organization` },
          category: cat.label,
          hasVariant: rows.map((r) => ({ "@type": "Product", name: `${f.short} ${r.slice(1).join(" × ")}`, mpn: r[0], sku: r[0] })),
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: site.url },
            { "@type": "ListItem", position: 2, name: "Products", item: `${site.url}/products` },
            { "@type": "ListItem", position: 3, name: f.short, item: `${site.url}/products/${f.slug}` },
          ],
        }}
      />
    </>
  );
}
