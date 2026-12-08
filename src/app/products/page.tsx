import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { Catalogue, type CatalogueFamily } from "@/components/catalogue";
import { Download } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { CornerTicks } from "@/components/tech-drawing";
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

const groups = ["Brass", "Steel", "Reference part"] as const;
const groupTitle: Record<(typeof groups)[number], string> = {
  Brass: "Brass components",
  Steel: "Steel components",
  "Reference part": "Customer reference parts",
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Products" }]}
        eyebrow="Product catalogue"
        title="Hydraulic adaptors and turned components."
        lead={`${families.length} adaptor families and ${totalPartNumbers} part numbers from our hydraulic fittings catalogue, plus sample turned parts in brass and steel. Add items to an enquiry list and send one request.`}
      >
        <ButtonLink href="/downloads/balu-itm-hydraulic-fittings-catalogue.pdf" download arrow={false}>
          <span className="inline-flex items-center gap-2">
            <Download className="size-4" /> Catalogue PDF
          </span>
        </ButtonLink>
        <ButtonLink href="/contact#enquiry-list" variant="outline-light">
          View enquiry list
        </ButtonLink>
      </PageHero>

      <section className="py-14 lg:py-20">
        <div className="wrap">
          <Suspense fallback={<div className="h-96 animate-pulse bg-paper" />}>
            <Catalogue families={data} categories={categories.map(({ id, label }) => ({ id, label }))} />
          </Suspense>
          <p className="mt-10 max-w-3xl text-sm leading-relaxed text-graphite-500">
            Part numbers and thread sizes are reproduced from the company&apos;s ITM Hydraulic Fittings catalogue. Material, surface finish and pressure rating are confirmed with each quotation.
          </p>
        </div>
      </section>

      <section id="sample-parts" className="section-y scroll-mt-24 bg-paper">
        <div className="wrap">
          <SectionHead
            index="02"
            eyebrow="Sample turned parts"
            title="Components made to customer drawings."
            lead="A selection of parts from our sample gallery. These are examples of work, not stock items; equivalent components are quoted against your drawing or sample."
            action={<ButtonLink href="/contact?type=custom" variant="dark">Enquire about a custom part</ButtonLink>}
          />
          <div className="mt-14 space-y-12">
            {groups.map((g) => (
              <Reveal key={g}>
                <h3 className="label flex items-center gap-3 text-graphite-500">
                  <span aria-hidden="true" className="h-px w-8 bg-amber" />
                  {groupTitle[g]}
                </h3>
                <ul className="mt-5 grid grid-cols-2 gap-px border border-steel-200 bg-steel-200 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                  {sampleParts
                    .filter((p) => p.material === g)
                    .map((p) => (
                      <li key={p.image} className="flex flex-col bg-white">
                        <div className="flex h-36 items-center justify-center p-4">
                          {/* Source photographs are small web thumbnails; shown at native size, never upscaled. */}
                          <Image src={`/images/samples/${p.image}`} alt={p.name} width={160} height={160} unoptimized className="max-h-28 w-auto max-w-full object-contain" />
                        </div>
                        <p className="border-t border-steel-100 px-3 py-3 text-[13px] font-medium leading-snug text-navy-900">{p.name}</p>
                      </li>
                    ))}
                </ul>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-14 grid items-center gap-8 bg-white p-7 lg:grid-cols-[1.1fr_1fr] lg:p-10">
            <div className="relative flex items-center justify-center bg-steel-100 p-6">
              <CornerTicks />
              <Image
                src="/images/samples/special-turned-parts.jpg"
                alt="Volume steel turned components: plugs, nipples, banjo bolt and flange"
                width={435}
                height={255}
                className="photo-blend w-full max-w-md"
              />
            </div>
            <div>
              <p className="label text-amber-800">Volume steel turned components</p>
              <h3 className="display-3 mt-3 text-navy-900">Special requests welcome.</h3>
              <p className="mt-4 text-[17px] leading-relaxed text-graphite-600">
                If you have special requests for volume steel turned components, or need an unusual fitting made to your exact specification, contact our sales team with your requirements.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <ButtonLink href="/contact?type=custom">Request a quote</ButtonLink>
                <ButtonLink href={`tel:${site.phones[0].tel}`} variant="outline" arrow={false}>
                  Call {site.phones[0].display}
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />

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
