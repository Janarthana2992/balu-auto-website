import Image from "next/image";
import { Reveal } from "@/components/reveal";

type Photo = { file: string; alt: string; caption: string; portrait?: boolean };

const lead: Photo[] = [
  { file: "shop-floor-overview", alt: "Overhead view of the shop floor with rows of automatic lathes on either side of a central aisle", caption: "Machine lines on the shop floor" },
  { file: "shop-floor-aisle", alt: "View along a shop floor aisle from the mezzanine, with machines and component bins on both sides", caption: "Shop floor seen from the mezzanine" },
];

const photos: Photo[] = [
  { file: "machine-blue", alt: "Blue machine tool with its drive motor and guard, photographed on the shop floor", caption: "Machine on the shop floor", portrait: true },
  { file: "wickman-nameplate", alt: "Front of a Wickman 1-3/4 inch six-spindle automatic showing the nameplate and push-button station", caption: "Wickman 1¾″-6 multi-spindle automatic" },
  { file: "wickman-grey", alt: "Wickman multi-spindle automatic lathe seen from the operator side", caption: "Wickman multi-spindle automatic" },
  { file: "wickman-controls", alt: "Control station and nameplate of a Wickman 1-3/4 inch six-spindle automatic", caption: "Wickman 1¾″-6 control station" },
  { file: "wickman-green-drive", alt: "Drive end of a green Wickman 1 inch six-spindle automatic with its motor", caption: "Wickman 1″-6, drive end" },
  { file: "wickman-green-front", alt: "Front of a green Wickman 1 inch six-spindle automatic with nameplate and controls", caption: "Wickman 1″-6 multi-spindle automatic" },
  { file: "bar-feed-guard", alt: "Bar stock feeding into a multi-spindle automatic behind a yellow safety guard", caption: "Guarded bar feed" },
  { file: "wickman-green-wide", alt: "Green Wickman multi-spindle automatic lathe with its bar feed guard", caption: "Wickman multi-spindle automatic" },
  { file: "tsugami-bar-feeder", alt: "Tsugami sliding-head CNC lathe with an automatic bar feeder", caption: "Tsugami sliding-head CNC with bar feeder" },
  { file: "bfw-vmc", alt: "BFW vertical machining centre with its control panel", caption: "BFW vertical machining centre" },
  { file: "machining-centre", alt: "Enclosed machining centre on the shop floor", caption: "Machining centre", portrait: true },
  { file: "machining-centre-enclosure", alt: "Machining centre enclosure and control pendant", caption: "Machining centre" },
  { file: "automatics-row", alt: "Row of multi-spindle automatic lathes along a shop floor aisle", caption: "Row of automatics" },
  { file: "cnc-cabinet", alt: "CNC machine and its electrical cabinet beside a marked walkway", caption: "CNC machine bay" },
];

const src = (file: string) => `/images/plant/${file}.webp`;

/** Shop-floor photographs: two wide lead shots that pan as the page scrolls, then a staggered grid. */
export function PlantGallery() {
  return (
    <>
      <div className="mt-8 grid gap-4 lg:grid-cols-2 lg:gap-5">
        {lead.map((p, i) => (
          <Reveal key={p.file} delay={i * 80}>
            <figure className="group relative aspect-[16/9] overflow-hidden rounded-2xl bg-mist">
              <Image src={src(p.file)} alt={p.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="scroll-pan object-cover" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/75 to-transparent px-4 pb-3 pt-10 text-sm font-semibold text-white">{p.caption}</figcaption>
            </figure>
          </Reveal>
        ))}
      </div>

      <ul className="mt-4 grid grid-flow-dense grid-cols-2 gap-3 lg:mt-5 lg:grid-cols-4 lg:gap-5">
        {photos.map((p, i) => (
          <Reveal as="li" key={p.file} delay={(i % 4) * 70} className={`reveal-zoom ${p.portrait ? "row-span-2" : ""}`}>
            <figure className={`relative overflow-hidden rounded-xl bg-mist ${p.portrait ? "h-full min-h-48" : "aspect-[4/3]"}`}>
              <Image src={src(p.file)} alt={p.alt} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/75 to-transparent px-3 pb-2 pt-8 text-xs font-medium leading-snug text-white lg:text-[13px]">{p.caption}</figcaption>
            </figure>
          </Reveal>
        ))}
      </ul>
    </>
  );
}
