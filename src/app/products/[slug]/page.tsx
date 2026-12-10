import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToEnquiry } from "@/components/enquiry";
import { Download } from "@/components/icons";
import { PartTable } from "@/components/part-table";
import { Breadcrumbs, ButtonLink, CtaBand, JsonLd } from "@/components/ui";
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

  const specs: [string, string][] = [
    ["Series", f.series],
    ...f.ends.map((e, i): [string, string] => [f.ends.length > 1 ? `End ${i + 1}` : "Connection", e]),
    ["Size range", sizeRange(f)],
    ["Catalogue sizes", `${rows.length} part numbers`],
    ["Material and finish", "Confirmed with each quotation"],
  ];

  return (
    <>
      <section className="border-b border-line bg-sky-50">
        <div className="wrap py-3">
          <Breadcrumbs items={[{ label: "Products", href: "/products" }, { label: cat.label, href: `/products?category=${cat.id}` }, { label: f.short }]} />
        </div>
      </section>

      <section className="py-6 lg:py-10">
        <div className="wrap grid items-start gap-6 lg:grid-cols-2 lg:gap-12">
          <div className="flex aspect-[16/9] items-center justify-center overflow-hidden rounded-2xl bg-mist lg:aspect-[4/3]">
            <Image src={f.image} alt={`${f.name}, catalogue photograph`} width={1250} height={460} priority sizes="(min-width: 1024px) 50vw, 100vw" className="photo-blend w-[100%] max-w-none lg:w-[112%]" />
          </div>

          <div>
            <p className="label text-brand">{cat.label}</p>
            <h1 className="display-2 mt-3">{f.name}</h1>
            <p className="mt-4 text-lg leading-relaxed">{f.summary}</p>

            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href={`/contact?product=${encodeURIComponent(`${f.short} (series ${f.series})`)}`}>Request a quote</ButtonLink>
              <AddToEnquiry item={{ id: `family:${f.slug}`, label: `${f.short} (series ${f.series})` }} />
            </div>

            <dl className="card mt-6 divide-y divide-line px-5">
              {specs.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[9rem_1fr] gap-4 py-3 text-[15px]">
                  <dt className="text-muted">{k}</dt>
                  <dd className="font-medium text-ink">{v}</dd>
                </div>
              ))}
            </dl>
            {f.note && <p className="mt-3 text-sm text-muted">{f.note}</p>}
          </div>
        </div>
      </section>

      <section className="section-y bg-mist">
        <div className="wrap">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="display-2">Sizes and part numbers</h2>
            <a href="/downloads/balu-itm-hydraulic-fittings-catalogue.pdf" download className="inline-flex items-center gap-2 font-display text-sm font-semibold text-brand hover:text-brand-dark">
              <Download className="size-4" /> Catalogue PDF
            </a>
          </div>
          <div className="card mt-6 p-4 sm:p-6">
            <PartTable columns={f.columns} rows={rows} familyLabel={f.short} />
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <ButtonLink href="/contact#enquiry-list" variant="brand">
              Review enquiry list
            </ButtonLink>
            <p className="text-sm text-muted">Selected part numbers are carried into the quotation form.</p>
          </div>

          {f.series === "113" && (
            <div className="mt-12">
              <h2 className="display-3">JIC 37° tube dash sizes</h2>
              <div className="card mt-5 max-w-2xl overflow-x-auto">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="bg-sky-50">
                      {["Tube OD / hose ID (in)", "Dash size", "Thread size"].map((h) => (
                        <th key={h} scope="col" className="px-4 py-3 text-sm font-semibold text-ink">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {jicChart.map((r) => (
                      <tr key={r[1]} className="border-t border-line">
                        {r.map((c) => (
                          <td key={c} className="px-4 py-2.5 font-mono text-[14px] text-ink">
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
        <section className="section-y">
          <div className="wrap">
            <h2 className="display-3">More in {cat.label.toLowerCase()}</h2>
            <ul className="mt-6 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={`/products/${r.slug}`} className="group block">
                    <div className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl bg-mist">
                      <Image src={r.image} alt="" width={1250} height={460} sizes="(min-width: 1024px) 25vw, 50vw" className="photo-blend w-[120%] max-w-none transition-transform duration-500 group-hover:scale-105" />
                    </div>
                    <p className="mt-3 font-display text-base font-bold text-ink group-hover:text-brand">{r.short}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <div className={related.length > 0 ? "" : "pt-12 lg:pt-16"}>
        <CtaBand title="Need a size or thread that is not listed?" lead="We manufacture unusual fittings to your exact specification. Send a drawing or sample." />
      </div>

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
