/**
 * Process descriptions are general engineering explanations. The "equipment"
 * lines are taken from the published plant list; nothing here states a
 * tolerance, capacity or volume that Balu has not published.
 */
export type Capability = {
  id: string;
  index: string;
  title: string;
  icon: "cnc" | "turned" | "multi" | "single" | "vmc" | "mill" | "grind" | "thread" | "tool" | "cad" | "proto" | "custom";
  lead: string;
  what: string;
  benefits: string[];
  applications: string[];
  equipment: string[];
};

export const capabilities: Capability[] = [
  {
    id: "cnc-machining",
    index: "01",
    title: "CNC machining",
    icon: "cnc",
    lead: "Sliding-head, bar-fed and chucking CNC lathes for parts that need tighter control or more complex profiles than a cam auto can give.",
    what: "CNC turning generates diameters, tapers, radii, grooves and threads under program control. Sliding-head machines support long, slender parts close to the cut; bar-fed machines run unattended from stock; chucking machines take sawn billets, forgings and castings up to 250 mm diameter.",
    benefits: [
      "Repeatable geometry from the first part to the last",
      "Fast changeover between part numbers and revisions",
      "Forgings and castings finished in the same plant as bar work",
    ],
    applications: ["Hydraulic adaptor bodies", "Flanges and threaded flanges", "Machined forgings and castings", "Second-operation finishing of auto-turned parts"],
    equipment: [
      "Tsugami BS20 sliding-head CNC",
      "3 × PMT Supercut 8N bar-feed CNC, 42 mm bar",
      "12 × ACE CUB, 135 mm capacity",
      "ACE Jobber XL, Aero CNC and PMT Super Cut 6, up to 250 mm dia",
    ],
  },
  {
    id: "turned-components",
    index: "02",
    title: "Precision turned components",
    icon: "turned",
    lead: "The core of the business: turned parts produced from bar on automatic lathes, then finished to drawing.",
    what: "Bar stock is fed through the spindle and turned, drilled, formed, threaded and parted off in one cycle. Depending on batch size and geometry, a part is routed to a multi-spindle, single-spindle or CNC machine, with grinding, milling or thread rolling added where the drawing calls for it.",
    benefits: [
      "The right machine for the batch, from prototype to volume",
      "Fully finished components from one supplier",
      "Free-issue material or complete supply, including material sourcing",
    ],
    applications: ["Adaptors, nipples and unions", "Banjo bolts and plugs", "Hose tails, sleeves and olives", "Lock nuts and compression nuts"],
    equipment: ["62 multi-spindle automatics", "31 single-spindle automatics", "28 CNC turning machines"],
  },
  {
    id: "multi-spindle",
    index: "03",
    title: "Multi-spindle automatic machining",
    icon: "multi",
    lead: "Five, six and eight-spindle Wickman automatics for volume production of turned parts from 16 mm to 57 mm bar.",
    what: "A multi-spindle automatic carries several bars around a drum. Each station performs a different operation at the same time, so a finished part drops off with every index rather than every full cycle.",
    benefits: [
      "Short cycle times on high-volume parts",
      "Lower cost per piece once tooling is set",
      "Form tools ground in-house for each profile",
    ],
    applications: ["Volume steel turned components", "Hydraulic adaptors and plugs", "Hexagon-bodied fittings from hex bar", "Brass and steel hose connectors"],
    equipment: [
      "4 × Wickman 5/8″ (16 mm), 6 spindle",
      "21 × Wickman 1″ (25 mm), 6 spindle",
      "9 × Wickman 30–35 mm, 6 spindle",
      "24 × Wickman 1-3/4″ (45 mm), 5, 6 and 8 spindle",
      "4 × Wickman 2-1/4″ (57 mm), 6 spindle",
    ],
  },
  {
    id: "single-spindle",
    index: "04",
    title: "Single-spindle automatic machining",
    icon: "single",
    lead: "Index, Traub and Brown & Sharpe automatics for medium batches and parts that do not justify a multi-spindle set-up.",
    what: "A single-spindle automatic machines one bar at a time using cam-driven cross slides and a turret. Set-ups are quicker than on a multi-spindle, which suits medium quantities and wider part variety.",
    benefits: [
      "Economic for medium batch sizes",
      "Quicker set-ups and changeovers",
      "Capacity from 1/2″ up to 2-1/4″ bar",
    ],
    applications: ["Medium-volume turned parts", "Pre-production and ramp-up batches", "Parts with frequent drawing changes", "Service and spares quantities"],
    equipment: [
      "9 × Index B42 and 9 × Index B60",
      "5 × PMT Traub A25 / A32",
      "8 × Brown & Sharpe, 1/2″ to 2-1/4″ capacity",
    ],
  },
  {
    id: "vmc",
    index: "05",
    title: "VMC machining",
    icon: "vmc",
    lead: "Vertical machining centres for drilling, tapping and milling features that cannot be produced on a lathe.",
    what: "A VMC positions the part under a vertical spindle and machines flats, slots, cross holes, bolt patterns and tapped holes under CNC control, usually as a second operation on a turned or forged blank.",
    benefits: [
      "Cross holes, flats and bolt circles in one clamping",
      "Consistent hole position relative to turned diameters",
      "High-speed drilling and tapping on tap-drill centres",
    ],
    applications: ["Flange bolt-hole patterns", "Banjo bolt cross drilling", "Elbow and tee bodies", "Milled flats and hexagons"],
    equipment: ["2 × Fanuc Tap Drill Mate", "2 × BFW vertical machining centre", "2 × AMS vertical machining centre"],
  },
  {
    id: "milling",
    index: "06",
    title: "Milling & drilling",
    icon: "mill",
    lead: "Conventional and polygon milling, drilling and tapping to complete turned parts.",
    what: "Second-operation milling and drilling add flats, slots, hexagons and cross holes after turning. Simple features are run on dedicated machines so the CNC capacity stays free for work that needs it.",
    benefits: [
      "Cost-effective finishing of simple features",
      "Dedicated set-ups for repeating parts",
      "Tapping attachments for threaded cross holes",
    ],
    applications: ["Spanner flats and slots", "Cross-drilled and tapped holes", "Polygon forms on round bar", "Deburring and second operations"],
    equipment: ["Horizontal milling machine", "5 × 3/4″ drilling machines, one with tapping attachment", "2 × 3-spindle Meddings drilling machines", "Capstan and centre lathes"],
  },
  {
    id: "grinding",
    index: "07",
    title: "Grinding",
    icon: "grind",
    lead: "Centreless, surface and optical profile grinding for finished diameters and for the tooling that makes the parts.",
    what: "Grinding removes small amounts of material with an abrasive wheel to reach a diameter, form or surface finish that turning alone cannot hold. Centreless grinding sizes bar and components; profile grinding produces the form tools used on the automatics.",
    benefits: [
      "Finished diameters ground after turning or heat treatment",
      "Form tools ground on-site rather than bought in",
      "Drills and cutters resharpened without leaving the plant",
    ],
    applications: ["Ground sleeves and pins", "Bearing and sealing diameters", "Form tools, step drills and reamers", "Tool and cutter regrinding"],
    equipment: ["3 × centreless grinders", "3 × Wickman optical profile grinders with DRO", "3 × tool and cutter grinders", "2 × Breily ZB drill grinders", "Surface grinder"],
  },
  {
    id: "thread-rolling",
    index: "08",
    title: "Thread rolling",
    icon: "thread",
    lead: "Rolled external threads up to 50 mm capacity.",
    what: "Thread rolling forms the thread by displacing material between hardened dies instead of cutting it. The grain of the metal follows the thread profile and no swarf is produced.",
    benefits: [
      "Work-hardened flanks and a smooth thread surface",
      "No material removed, so no thread-cutting swarf",
      "Fast cycle on volume threaded parts",
    ],
    applications: ["Bulkhead connector threads", "Studs and threaded adaptors", "Banjo bolts", "Long external threads on steel parts"],
    equipment: ["2 × thread rolling machines, up to 50 mm capacity"],
  },
  {
    id: "tool-making",
    index: "09",
    title: "Tool making",
    icon: "tool",
    lead: "An in-house optical profile grinding facility makes form tools, step drills and reamers so new components can be developed quickly.",
    what: "Automatic lathes depend on form tools ground to the exact profile of the part. Making those tools in-house removes the wait for an outside toolroom when a new part is introduced or a drawing changes.",
    benefits: [
      "Shorter lead time on new components",
      "Tool profiles corrected on the spot during set-up",
      "Tooling knowledge stays with the people running the job",
    ],
    applications: ["Form tools for multi-spindle and single-spindle autos", "Step drills", "Reamers", "Special cutters"],
    equipment: ["Wickman optical profile grinders with DRO", "Tool and cutter grinders", "Drill grinders"],
  },
  {
    id: "cad-design",
    index: "10",
    title: "CAD design",
    icon: "cad",
    lead: "Customer drawings and samples are reviewed and detailed in CAD before tooling is made.",
    what: "CAD is used to check a customer drawing for manufacturability, lay out the machining sequence and design form tools and gauges around the part.",
    benefits: [
      "Queries on a drawing raised before metal is cut",
      "Tooling and gauges designed around the actual part",
      "Clear revision control between enquiry and production",
    ],
    applications: ["Drawing review for quotation", "Process and tool layouts", "Gauge design", "Bespoke fittings to customer specification"],
    equipment: ["In-house CAD design facility"],
  },
  {
    id: "prototyping",
    index: "11",
    title: "Prototyping & sample approval",
    icon: "proto",
    lead: "Prototype samples are produced and submitted for customer approval before a part goes into series production.",
    what: "A small batch is machined to the drawing, measured in the standards room and sent to the customer. Production tooling is released only once the samples are approved.",
    benefits: [
      "Fit and function proven before volume commitment",
      "Measured samples with the first submission",
      "A defined approval step in every new-part introduction",
    ],
    applications: ["New-part introduction", "Design validation batches", "Alternative-source qualification", "Drawing revision trials"],
    equipment: ["CNC turning and VMC capacity for sample batches", "Inspection and standards room"],
  },
  {
    id: "custom-manufacturing",
    index: "12",
    title: "Customised manufacturing",
    icon: "custom",
    lead: "Components supplied complete: material, machining, heat treatment, finishing and simple assembly managed as one order.",
    what: "Parts can be machined from free-issue material or supplied complete, with material and outside processes such as heat treatment and surface finishing sourced on the customer's behalf. Crimping, riveting, welding and ultrasonic cleaning are carried out on site.",
    benefits: [
      "One purchase order instead of several",
      "Unusual fittings made to an exact specification",
      "Cleaned, finished parts ready for the assembly line",
    ],
    applications: ["Bespoke hydraulic fittings", "Crimped nut and hose-tail assemblies", "Welded and riveted sub-assemblies", "Plated or heat-treated turned parts"],
    equipment: ["2 × nut crimping machines, up to 1″", "Riveting / pressing machine", "CO₂ and arc welding", "Ultrasonic cleaning machine and drying oven"],
  },
];
