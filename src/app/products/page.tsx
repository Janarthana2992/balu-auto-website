import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { Catalogue, type CatalogueFamily } from "@/components/catalogue";
import { Download } from "@/components/icons";
import { ButtonLink, CtaBand, JsonLd, PageHero, SectionHead } from "@/components/ui";
import { categories, families, familyRows, sampleParts, sizeRange, totalPartNumbers } from "@/content/products";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Products | Hydraulic Adaptors & Precision Turned Components",
  description:
    "Product catalogue of BSPP, BSPT and JIC hydraulic adaptors, elbows, tees, plugs, bulkhead connectors and sample turned components from Balu Auto Components. Search by name or part number.",
  alternates: { canonical: "/products" },
};

const data: CatalogueFamily[] = families.map((f) => ({
  slug: f.slug,
  series: f.series,
  name: f.name,
  short: f.short,
  category: f.category,
  image: f.image,
  summary: f.summary,
  range: sizeRange(f),
  parts: familyRows(f).map((r) => r[0]),
}));

export default function ProductsPage() {
  return (
    <>
      <PageHero crumbs={[{ label: "Products" }]} title="Products" lead={`${families.length} hydraulic adaptor families and ${totalPartNumbers} part numbers. Search by name or part number, then send one enquiry.`}>
        <ButtonLink href="/downloads/balu-itm-hydraulic-fittings-catalogue.pdf" download arrow={false}>
          <span className="inline-flex items-center gap-2">
            <Download className="size-4" /> Catalogue PDF
          </span>
        </ButtonLink>
        <ButtonLink href="/contact#enquiry-list" variant="outline">
          Enquiry list
        </ButtonLink>
      </PageHero>

      <section className="py-6 lg:py-8">
        <div className="wrap">
          <Suspense fallback={<div className="h-96 animate-pulse rounded-xl bg-mist" />}>
            <Catalogue families={data} categories={categories.map(({ id, label }) => ({ id, label }))} />
          </Suspense>
        </div>
      </section>

      <section id="sample-parts" className="section-y scroll-mt-24 bg-mist">
        <div className="wrap">
          <SectionHead title="Sample turned parts" lead="Examples of brass and steel components made to customer drawings. Send us your drawing or sample for a quotation." />
          <ul className="mt-6 grid grid-cols-3 gap-2.5 sm:gap-3 md:grid-cols-4 lg:grid-cols-6">
            {sampleParts
              .filter((p) => p.material !== "Reference part")
              .map((p) => (
                <li key={p.image} className="card flex flex-col overflow-hidden">
                  <div className="flex h-24 items-center justify-center p-3 sm:h-32 sm:p-4">
                    {/* Source photographs are small web thumbnails; shown at native size, never upscaled. */}
                    <Image src={`/images/samples/${p.image}`} alt={p.name} width={160} height={160} unoptimized className="max-h-16 w-auto max-w-full object-contain sm:max-h-24" />
                  </div>
                  <p className="border-t border-line px-2 py-2 text-center text-[12px] font-medium leading-snug text-ink sm:px-3 sm:py-2.5 sm:text-[13px]">{p.name}</p>
                </li>
              ))}
          </ul>
          <div className="mt-8">
            <ButtonLink href="/contact?type=custom" variant="brand">
              Enquire about a custom part
            </ButtonLink>
          </div>
        </div>
      </section>

      <div className="pt-12 lg:pt-16">
        <CtaBand />
      </div>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Balu Auto Components hydraulic adaptor families",
          numberOfItems: families.length,
          itemListElement: families.map((f, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: f.name,
            url: `${site.url}/products/${f.slug}`,
          })),
        }}
      />
    </>
  );
}
