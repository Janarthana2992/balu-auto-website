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
    label: "Company",
    href: "/about",
    children: [
      { label: "About us", href: "/about", note: "Who we are and how we work" },
      { label: "Plants & infrastructure", href: "/infrastructure", note: "Machine list, plant and new facility" },
      { label: "Quality & engineering", href: "/quality", note: "Inspection room and zero-defect policy" },
      { label: "Careers", href: "/careers", note: "Current shop-floor vacancies" },
    ],
  },
  {
    label: "Capabilities",
    href: "/capabilities",
    children: [
      { label: "CNC turning", href: "/capabilities#cnc-machining", note: "Sliding head, bar-fed and chucking" },
      { label: "Multi-spindle automatics", href: "/capabilities#multi-spindle", note: "16 to 57 mm bar capacity" },
      { label: "Single-spindle automatics", href: "/capabilities#single-spindle", note: "Index, Traub, Brown & Sharpe" },
      { label: "VMC & milling", href: "/capabilities#vmc", note: "Vertical machining centres" },
      { label: "Grinding", href: "/capabilities#grinding", note: "Centreless, profile, surface" },
      { label: "Thread rolling", href: "/capabilities#thread-rolling", note: "Up to 50 mm" },
      { label: "Tool making & CAD", href: "/capabilities#tool-making", note: "In-house form tools" },
      { label: "All capabilities", href: "/capabilities", note: "Twelve processes under one roof" },
    ],
  },
  {
    label: "Products",
    href: "/products",
    children: [
      { label: "Product catalogue", href: "/products", note: "Search by name or part number" },
      { label: "Hydraulic adaptors", href: "/products?category=straight", note: "BSPP, BSPT and JIC" },
      { label: "Elbows & tees", href: "/products?category=elbows-tees", note: "90° compact elbows, tees" },
      { label: "Plugs, caps & nuts", href: "/products?category=plugs-nuts", note: "Plugs, blanking caps, lock nuts" },
      { label: "Sample turned parts", href: "/products#sample-parts", note: "Brass and steel components" },
    ],
  },
  { label: "Industries", href: "/industries" },
  { label: "Downloads", href: "/downloads" },
  { label: "Contact", href: "/contact" },
];
