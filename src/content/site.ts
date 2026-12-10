/**
 * Single source of truth for company facts.
 * Everything here is taken from the live baluauto.com site or the company's
 * published ITM Hydraulic Fittings catalogue. See CONTENT-GAPS.md for items
 * that still need confirmation from Balu Auto Components.
 */
export const site = {
  name: "Balu Auto Components Pvt. Ltd.",
  shortName: "Balu Auto Components",
  url: "https://www.baluauto.com",
  tagline: "Precision turned components, CNC machining, milling and grinding",
  description:
    "Balu Auto Components Pvt. Ltd., Kanchipuram, Tamil Nadu, manufactures precision turned parts, CNC machined components, hydraulic adaptors and custom engineering components on multi-spindle, single-spindle, CNC and VMC machines.",
  email: "sales@baluauto.com",
  infoEmail: "info@baluauto.com",
  phones: [
    { display: "+91 99620 10768", tel: "+919962010768" },
    { display: "+91 99620 10797", tel: "+919962010797" },
    { display: "+91 99620 10792", tel: "+919962010792" },
  ],
  /** Primary mobile from the live site. Confirm it is WhatsApp-enabled before launch. */
  whatsapp: "919962010768",
  address: {
    line1: "11/1B, Kirithiripet Road",
    line2: "Uthukadu Village & Post, Walajabad Taluk",
    city: "Kanchipuram District",
    locality: "Walajabad",
    postcode: "631 605",
    region: "Tamil Nadu",
    country: "India",
  },
  /** From the plant signboard. */
  gstin: "33AADCB8155H1ZR",
  mapsEmbed:
    "https://www.google.com/maps?q=Uthukadu,+Walajabad,+Kanchipuram,+Tamil+Nadu+631605,+India&z=14&output=embed",
  mapsLink:
    "https://www.google.com/maps/search/?api=1&query=Uthukadu%2C+Walajabad%2C+Kanchipuram%2C+Tamil+Nadu+631605",
  copyrightYear: 2026,
} as const;

export const addressOneLine = `${site.address.line1}, ${site.address.line2}, ${site.address.city} – ${site.address.postcode}, ${site.address.country}`;

export function whatsappLink(message?: string) {
  const text = message ?? "Hello Balu Auto Components, I would like to discuss a component requirement.";
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

export const materials = [
  "Carbon steel",
  "Alloy steel",
  "Stainless steel",
  "Mild steel",
  "Brass",
  "Aluminium",
  "Plastic",
  "Castings & forgings",
] as const;

export type NavItem = { label: string; href: string; note?: string };
export type NavGroup = { label: string; href: string; children?: NavItem[] };

export const nav: NavGroup[] = [
  {
    label: "About",
    href: "/about",
    children: [
      { label: "About us", href: "/about" },
      { label: "Quality", href: "/quality" },
      { label: "Plant & machinery", href: "/infrastructure" },
      { label: "Careers", href: "/careers" },
      { label: "Downloads", href: "/downloads" },
    ],
  },
  { label: "Capabilities", href: "/capabilities" },
  {
    label: "Products",
    href: "/products",
    children: [
      { label: "All products", href: "/products" },
      { label: "Straight adaptors", href: "/products?category=straight" },
      { label: "Elbows & tees", href: "/products?category=elbows-tees" },
      { label: "Plugs, caps & nuts", href: "/products?category=plugs-nuts" },
      { label: "Bulkhead connectors", href: "/products?category=bulkhead" },
    ],
  },
  { label: "Industries", href: "/industries" },
  { label: "Contact", href: "/contact" },
];
