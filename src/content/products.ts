import tables from "./fittings-tables.json";

/**
 * Hydraulic adaptor families and part tables are transcribed from the
 * company's "ITM Hydraulic Fittings" catalogue PDF (public/downloads).
 * Photographs are cropped from the same catalogue. Material, plating and
 * pressure ratings are NOT published there, so they are shown as
 * "on request" rather than invented.
 */
export type CategoryId = "straight" | "elbows-tees" | "plugs-nuts" | "bulkhead";

export const categories: { id: CategoryId; label: string; blurb: string }[] = [
  { id: "straight", label: "Straight adaptors", blurb: "Male and female BSPP, BSPT and JIC unions" },
  { id: "elbows-tees", label: "Elbows & tees", blurb: "90° compact elbows and tee pieces" },
  { id: "plugs-nuts", label: "Plugs, caps & nuts", blurb: "Plugs, blanking caps, crimp and lock nuts" },
  { id: "bulkhead", label: "Bulkhead connectors", blurb: "Panel-mount male × male connectors" },
];

export type Family = {
  slug: string;
  series: string;
  tableKey: keyof typeof tables;
  name: string;
  short: string;
  category: CategoryId;
  columns: string[];
  ends: string[];
  image: string;
  summary: string;
  note?: string;
};

export const families: Family[] = [
  {
    slug: "male-male-bspp-equal",
    series: "100",
    tableKey: "100e",
    name: "Male × Male BSPP adaptor, equal",
    short: "Male × Male BSPP, equal",
    category: "straight",
    columns: ["BSPP male", "BSPP male"],
    ends: ["BSPP male, 60° cone", "BSPP male, 60° cone"],
    image: "/images/fittings/100e.jpg",
    summary: "Straight union with the same BSPP male thread and a 60° cone seat at both ends.",
  },
  {
    slug: "male-male-bspp-unequal",
    series: "100",
    tableKey: "100u",
    name: "Male × Male BSPP adaptor, unequal",
    short: "Male × Male BSPP, unequal",
    category: "straight",
    columns: ["BSPP male", "BSPP male"],
    ends: ["BSPP male, 60° cone", "BSPP male, 60° cone"],
    image: "/images/fittings/100u.jpg",
    summary: "Reducing union joining two different BSPP male sizes, 60° cone seat at both ends.",
  },
  {
    slug: "male-bspp-male-jic",
    series: "113",
    tableKey: "113",
    name: "Male BSPP 60° cone × Male JIC adaptor",
    short: "Male BSPP × Male JIC",
    category: "straight",
    columns: ["BSPP male", "JIC male"],
    ends: ["BSPP male, 60° cone", "JIC 37° male"],
    image: "/images/fittings/113.jpg",
    summary: "Conversion adaptor between a BSPP 60° cone port and a JIC 37° flare connection.",
    note: "JIC sizes are listed by thread diameter; see the JIC 37° dash-size chart below.",
  },
  {
    slug: "male-bspp-male-bspt",
    series: "111",
    tableKey: "111",
    name: "Male BSPP 60° cone × Male BSPT adaptor",
    short: "Male BSPP × Male BSPT",
    category: "straight",
    columns: ["BSPP male", "BSPT male"],
    ends: ["BSPP male, 60° cone", "BSPT taper male"],
    image: "/images/fittings/111.jpg",
    summary: "Parallel-to-taper adaptor with a BSPP 60° cone on one end and a BSPT taper thread on the other.",
  },
  {
    slug: "fixed-female-bspp-equal",
    series: "429",
    tableKey: "429",
    name: "Fixed Female × Fixed Female BSPP socket, equal",
    short: "Fixed Female × Fixed Female, equal",
    category: "straight",
    columns: ["BSPP female", "BSPP female"],
    ends: ["BSPP fixed female", "BSPP fixed female"],
    image: "/images/fittings/429.jpg",
    summary: "Hexagon socket with the same BSPP female thread at both ends.",
  },
  {
    slug: "fixed-female-bspp-unequal",
    series: "430",
    tableKey: "430",
    name: "Fixed Female × Fixed Female BSPP socket, unequal",
    short: "Fixed Female × Fixed Female, unequal",
    category: "straight",
    columns: ["BSPP female", "BSPP female"],
    ends: ["BSPP fixed female", "BSPP fixed female"],
    image: "/images/fittings/430.jpg",
    summary: "Reducing hexagon socket joining two different BSPP female sizes.",
  },
  {
    slug: "male-bspp-swivel-female",
    series: "200",
    tableKey: "200",
    name: "BSPP Male × BSPP Swivel Female adaptor",
    short: "BSPP Male × Swivel Female",
    category: "straight",
    columns: ["BSPP male", "BSPP female"],
    ends: ["BSPP male", "BSPP swivel female"],
    image: "/images/fittings/200.jpg",
    summary: "Male-to-swivel-female adaptor for extending or reducing a BSPP connection.",
  },
  {
    slug: "swivel-female-swivel-female",
    series: "300",
    tableKey: "300",
    name: "BSPP Swivel Female × BSPP Swivel Female adaptor",
    short: "Swivel Female × Swivel Female",
    category: "straight",
    columns: ["BSPP female", "BSPP female"],
    ends: ["BSPP swivel female", "BSPP swivel female"],
    image: "/images/fittings/300.jpg",
    summary: "Double swivel-nut coupling joining two BSPP male connections.",
  },
  {
    slug: "male-male-bspp-90-elbow",
    series: "601",
    tableKey: "601",
    name: "Male × Male BSPP 90° compact elbow",
    short: "Male × Male 90° elbow",
    category: "elbows-tees",
    columns: ["BSPP male", "BSPP male"],
    ends: ["BSPP male", "BSPP male"],
    image: "/images/fittings/601.jpg",
    summary: "Compact 90° elbow with a BSPP male thread on both legs.",
  },
  {
    slug: "male-swivel-female-90-elbow",
    series: "614",
    tableKey: "614",
    name: "Male for bonded seal × Swivel Female BSPP 90° compact elbow",
    short: "Male × Swivel Female 90° elbow",
    category: "elbows-tees",
    columns: ["BSPP male thread", "BSPP female thread"],
    ends: ["BSPP male for bonded seal", "BSPP swivel female"],
    image: "/images/fittings/614.jpg",
    summary: "Compact 90° elbow with a BSPP male for a bonded seal and a swivel female nut.",
  },
  {
    slug: "swivel-female-90-elbow",
    series: "624",
    tableKey: "624",
    name: "BSPP Swivel Female equal 90° compact elbow",
    short: "Swivel Female 90° elbow",
    category: "elbows-tees",
    columns: ["BSPP female", "BSPP female"],
    ends: ["BSPP swivel female", "BSPP swivel female"],
    image: "/images/fittings/624.jpg",
    summary: "Compact 90° elbow with equal BSPP swivel female nuts on both legs.",
  },
  {
    slug: "fixed-male-tee",
    series: "500",
    tableKey: "500",
    name: "BSPP Fixed Male tee with 60° cone seat",
    short: "Fixed Male tee, 60° cone",
    category: "elbows-tees",
    columns: ["BSPP male"],
    ends: ["BSPP male, 60° cone seat (three ports)"],
    image: "/images/fittings/500.jpg",
    summary: "Equal tee with three BSPP fixed male ports, each with a 60° cone seat.",
  },
  {
    slug: "swivel-female-tee",
    series: "530",
    tableKey: "530",
    name: "BSPP Swivel Female tee",
    short: "Swivel Female tee",
    category: "elbows-tees",
    columns: ["BSPP female"],
    ends: ["BSPP swivel female (three ports)"],
    image: "/images/fittings/530.jpg",
    summary: "Equal tee with three BSPP swivel female nuts.",
  },
  {
    slug: "plug-bspp-solid",
    series: "700",
    tableKey: "700",
    name: "Plug BSPP, solid",
    short: "BSPP plug, solid",
    category: "plugs-nuts",
    columns: ["BSPP male"],
    ends: ["BSPP male"],
    image: "/images/fittings/700.jpg",
    summary: "Solid hexagon-head blanking plug with a BSPP male thread.",
  },
  {
    slug: "plug-bspp-60-coned",
    series: "701",
    tableKey: "701",
    name: "Plug BSPP, 60° coned",
    short: "BSPP plug, 60° coned",
    category: "plugs-nuts",
    columns: ["BSPP male"],
    ends: ["BSPP male, 60° cone"],
    image: "/images/fittings/701.jpg",
    summary: "Hexagon-head blanking plug with a BSPP male thread and 60° cone.",
  },
  {
    slug: "blanking-cap-bspp-swivel",
    series: "717",
    tableKey: "717",
    name: "Blanking cap BSPP, swivel",
    short: "BSPP swivel blanking cap",
    category: "plugs-nuts",
    columns: ["BSPP female"],
    ends: ["BSPP swivel female"],
    image: "/images/fittings/717.jpg",
    summary: "Swivel-nut blanking cap for closing off a BSPP male connection.",
  },
  {
    slug: "crimp-nut-bspp",
    series: "722",
    tableKey: "722",
    name: "Crimp nut BSPP",
    short: "BSPP crimp nut",
    category: "plugs-nuts",
    columns: ["BSPP female"],
    ends: ["BSPP female"],
    image: "/images/fittings/722.jpg",
    summary: "Crimp-on swivel nut with a BSPP female thread.",
  },
  {
    slug: "lock-nut-bspp",
    series: "107",
    tableKey: "107",
    name: "BSPP lock nut",
    short: "BSPP lock nut",
    category: "plugs-nuts",
    columns: ["BSPP female thread"],
    ends: ["BSPP female"],
    image: "/images/fittings/107.jpg",
    summary: "Hexagon lock nut with a BSPP female thread, used with bulkhead connectors.",
  },
  {
    slug: "bulkhead-connector-without-locknut",
    series: "106",
    tableKey: "106",
    name: "BSPP Male × BSPP Male bulkhead connector, without lock nut",
    short: "Bulkhead connector, no lock nut",
    category: "bulkhead",
    columns: ["BSPP male thread", "BSPP male thread"],
    ends: ["BSPP male", "BSPP male, extended bulkhead thread"],
    image: "/images/fittings/106.jpg",
    summary: "Male × male bulkhead connector supplied without lock nut.",
  },
  {
    slug: "bulkhead-connector-with-locknut",
    series: "108",
    tableKey: "108",
    name: "BSPP Male × BSPP Male bulkhead connector, with lock nut",
    short: "Bulkhead connector with lock nut",
    category: "bulkhead",
    columns: ["BSPP male thread", "BSPP male thread"],
    ends: ["BSPP male", "BSPP male, extended bulkhead thread"],
    image: "/images/fittings/108.jpg",
    summary: "Male × male bulkhead connector supplied complete with lock nut.",
  },
];

/** The PDF text interleaves two table columns, so rows are re-sorted by part number. */
const sortedTables = Object.fromEntries(
  Object.entries(tables).map(([k, rows]) => [k, [...(rows as string[][])].sort((a, b) => a[0].localeCompare(b[0]))]),
) as Record<string, string[][]>;

export function familyRows(f: Family): string[][] {
  return sortedTables[f.tableKey];
}

export function familyBySlug(slug: string) {
  return families.find((f) => f.slug === slug);
}

export function sizeRange(f: Family) {
  const rows = familyRows(f);
  const sizes = rows.flatMap((r) => r.slice(1, f.columns.length + 1));
  const order = ["1/8″", "1/4″", "5/16″", "3/8″", "7/16″", "1/2″", "9/16″", "5/8″", "3/4″", "7/8″", "1″", "1-1/16″", "1-3/16″", "1-1/4″", "1-5/16″", "1-1/2″", "1-5/8″", "1-7/8″", "2″"];
  const first = f.columns.length > 1 ? rows.map((r) => r[1]) : sizes;
  const idx = first.map((s) => order.indexOf(s)).filter((i) => i >= 0);
  if (!idx.length) return "";
  return `${order[Math.min(...idx)]} – ${order[Math.max(...idx)]}`;
}

/** JIC 37° tube dash sizes, from page 7 of the catalogue. */
export const jicChart: [string, string, string][] = [
  ["1/8", "-02", "5/16-24 UNF"],
  ["3/16", "-03", "3/8-24 UNF"],
  ["1/4", "-04", "7/16-20 UNF"],
  ["5/16", "-05", "1/2-20 UNF"],
  ["3/8", "-06", "9/16-18 UNF"],
  ["1/2", "-08", "3/4-16 UNF"],
  ["5/8", "-10", "7/8-14 UNF"],
  ["3/4", "-12", "1-1/16-12 UN"],
  ["7/8", "-14", "1-3/16-12 UN"],
  ["1", "-16", "1-5/16-12 UN"],
  ["1-1/4", "-20", "1-5/8-12 UN"],
  ["1-1/2", "-24", "1-7/8-12 UN"],
  ["2", "-32", "2-1/2-12 UN"],
];

/**
 * "Sample products" gallery from the live site. Names come from the
 * original image file names; items the site only identifies by a part
 * reference keep that reference as their name.
 */
export type SamplePart = { name: string; image: string; material: "Brass" | "Steel" | "Reference part" };

export const sampleParts: SamplePart[] = [
  { name: "Brass compression nut", image: "brass-compression-nut.png", material: "Brass" },
  { name: "Brass hex nipple", image: "brass-hex-nipple.png", material: "Brass" },
  { name: "Brass hose joiner", image: "brass-hose-joiner.jpg", material: "Brass" },
  { name: "Brass olive", image: "brass-olive.png", material: "Brass" },
  { name: "Fixed female hose tail", image: "fixed-female-hose-tail.png", material: "Brass" },
  { name: "Nickel-plated lock nut", image: "nickel-plated-lock-nut.png", material: "Brass" },
  { name: "Steel banjo bolt", image: "steel-banjo-bolt.jpg", material: "Steel" },
  { name: "Double banjo bolt", image: "double-banjo-bolt.png", material: "Steel" },
  { name: "Steel hydraulic hose tail", image: "steel-hydraulic-hose-tail.jpg", material: "Steel" },
  { name: "Flanged hose tail", image: "flanged-hose-tail-steel.png", material: "Steel" },
  { name: "Male × male adaptor", image: "male-male-adaptor-steel.png", material: "Steel" },
  { name: "Male taper × male parallel adaptor", image: "male-taper-male-parallel-adaptor-steel.png", material: "Steel" },
  { name: "Steel sleeve", image: "sleeve-steel.png", material: "Steel" },
  { name: "Steel cap", image: "steel-cap.png", material: "Steel" },
  { name: "Steel plug", image: "steel-plug.jpg", material: "Steel" },
  { name: "Steel lock nut", image: "steel-lock-nut.jpg", material: "Steel" },
  { name: "Screwed flange", image: "screwed-flange-steel.png", material: "Steel" },
  { name: "Threaded flange", image: "threaded-flange.png", material: "Steel" },
  { name: "90° flange", image: "90-degree-flange.jpg", material: "Steel" },
  { name: "Black elbow", image: "black-elbow.png", material: "Steel" },
  { name: "Ref. BUH-00001", image: "buh-00001.jpg", material: "Reference part" },
  { name: "Ref. BUH-00250", image: "buh-00250.jpg", material: "Reference part" },
  { name: "Ref. BUH-00301", image: "buh-00301.jpg", material: "Reference part" },
  { name: "Ref. BUH-00301A", image: "buh-00301a.jpg", material: "Reference part" },
  { name: "Ref. BUH-00401", image: "buh-00401.jpg", material: "Reference part" },
  { name: "Ref. BUH-00425", image: "buh-00425.jpg", material: "Reference part" },
  { name: "Ref. BUH-01975", image: "buh-01975.jpg", material: "Reference part" },
  { name: "Ref. BUH-03051", image: "buh-03051.jpg", material: "Reference part" },
  { name: "Ref. HMF90P08", image: "hmf90p08.jpg", material: "Reference part" },
];

export const totalPartNumbers = families.reduce((n, f) => n + familyRows(f).length, 0);
