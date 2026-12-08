/**
 * Plant list, transcribed from https://www.baluauto.com/plant-list.html
 * (identical lines grouped with a quantity). Inspection equipment is taken
 * from the "Inspection & Standard Room" page of the company catalogue PDF.
 */
export type MachineLine = { name: string; qty: number };
export type MachineGroup = {
  id: string;
  title: string;
  short: string;
  capability?: string;
  lines: MachineLine[];
};

export const machineGroups: MachineGroup[] = [
  {
    id: "multi-spindle",
    title: "Multi-spindle automatic lathes",
    short: "Multi-spindle automatics",
    capability: "/capabilities#multi-spindle",
    lines: [
      { name: "Wickman multi-spindle 5/8″ (16 mm) × 6 spindle", qty: 4 },
      { name: "Wickman multi-spindle 1″ (25 mm) × 6 spindle", qty: 21 },
      { name: "Wickman multi-spindle 30 mm × 6 spindle", qty: 1 },
      { name: "Wickman multi-spindle 1-3/8″ (35 mm) × 6 spindle", qty: 8 },
      { name: "Wickman multi-spindle 1-3/4″ (45 mm) × 5 spindle", qty: 1 },
      { name: "Wickman multi-spindle 1-3/4″ (45 mm) × 6 spindle", qty: 20 },
      { name: "Wickman multi-spindle 1-3/4″ (45 mm) × 8 spindle", qty: 3 },
      { name: "Wickman multi-spindle 2-1/4″ (57 mm) × 6 spindle", qty: 4 },
    ],
  },
  {
    id: "single-spindle",
    title: "Single-spindle automatic lathes",
    short: "Single-spindle automatics",
    capability: "/capabilities#single-spindle",
    lines: [
      { name: "Index B42 single spindle", qty: 9 },
      { name: "Index B60 single spindle", qty: 9 },
      { name: "Brown & Sharpe single spindle, 1/2″ capacity", qty: 1 },
      { name: "Brown & Sharpe single spindle, 1″ capacity", qty: 1 },
      { name: "Brown & Sharpe single spindle, 1-3/4″ capacity", qty: 5 },
      { name: "Brown & Sharpe single spindle, 2-1/4″ capacity", qty: 1 },
      { name: "PMT Traub A25 single-spindle auto", qty: 4 },
      { name: "PMT Traub A32 single-spindle auto", qty: 1 },
    ],
  },
  {
    id: "cnc",
    title: "CNC turning",
    short: "CNC turning machines",
    capability: "/capabilities#cnc-machining",
    lines: [
      { name: "Tsugami BS20 sliding-head CNC", qty: 1 },
      { name: "PMT Supercut 8N bar-feed CNC, 42 mm bar capacity", qty: 3 },
      { name: "ACE CUB, 135 mm capacity", qty: 12 },
      { name: "Aero CNC, 150 mm dia capacity", qty: 1 },
      { name: "ACE Jobber XL, 165 mm capacity", qty: 5 },
      { name: "ACE Jobber XL, 250 mm dia capacity", qty: 1 },
      { name: "PMT Super Cut 6, 250 mm dia capacity", qty: 5 },
    ],
  },
  {
    id: "vmc",
    title: "Vertical machining centres",
    short: "Vertical machining centres",
    capability: "/capabilities#vmc",
    lines: [
      { name: "Fanuc Tap Drill Mate vertical milling centre", qty: 2 },
      { name: "BFW vertical machining centre", qty: 2 },
      { name: "AMS vertical machining centre", qty: 2 },
    ],
  },
  {
    id: "grinding",
    title: "Grinding",
    short: "Grinding machines",
    capability: "/capabilities#grinding",
    lines: [
      { name: "Wickman optical profile grinder with DRO", qty: 3 },
      { name: "Tool and cutter grinder", qty: 3 },
      { name: "Centreless grinder", qty: 3 },
      { name: "Breily ZB drill grinder", qty: 2 },
      { name: "Surface grinder", qty: 1 },
    ],
  },
  {
    id: "thread-rolling",
    title: "Thread rolling",
    short: "Thread rolling machines",
    capability: "/capabilities#thread-rolling",
    lines: [{ name: "Thread rolling machine, up to 50 mm capacity", qty: 2 }],
  },
  {
    id: "secondary",
    title: "Milling, drilling & second operations",
    short: "Second-operation machines",
    capability: "/capabilities#milling",
    lines: [
      { name: "Horizontal milling machine", qty: 1 },
      { name: "Capstan lathe", qty: 2 },
      { name: "Centre lathe", qty: 1 },
      { name: "3/4″ drilling machine with tapping attachment", qty: 1 },
      { name: "3/4″ drilling machine", qty: 4 },
      { name: "3-spindle Meddings drilling machine", qty: 2 },
      { name: "Zeal Tech cutting machine", qty: 1 },
    ],
  },
  {
    id: "assembly",
    title: "Pressing, swaging & finishing",
    short: "Assembly & finishing",
    capability: "/capabilities#custom-manufacturing",
    lines: [
      { name: "Riveting / pressing machine", qty: 1 },
      { name: "Nut crimping machine, up to 1″", qty: 2 },
      { name: "Semi-automatic CO₂ welding machine", qty: 1 },
      { name: "Arc welding set", qty: 1 },
      { name: "Ultrasonic cleaning machine", qty: 1 },
      { name: "Electric oven for drying painted and electroplated parts", qty: 1 },
    ],
  },
];

export const inspectionEquipment: { name: string; make?: string; qty?: number }[] = [
  { name: "Profile projector", make: "Optomech", qty: 2 },
  { name: "Surface roughness tester", make: "Mitutoyo" },
  { name: "Air gauge unit", make: "Baker" },
  { name: "Digimatic height gauge, 0–600 mm", make: "Mitutoyo" },
  { name: "Digimatic height gauge, 0–600 mm", make: "Moore & Wright" },
  { name: "Granite surface table, 1000 × 1600 mm" },
  { name: "Internal dial calipers, 6–10 and 10–30 mm", make: "Kroeplin" },
  { name: "Instruments for in-house calibration" },
  { name: "More than 2,000 gauges for regular running components" },
];

export function groupTotal(id: string) {
  const g = machineGroups.find((m) => m.id === id);
  return g ? g.lines.reduce((n, l) => n + l.qty, 0) : 0;
}

export const totalMachines = machineGroups.reduce(
  (n, g) => n + g.lines.reduce((m, l) => m + l.qty, 0),
  0,
);

/** Headline figures, all derived from the published plant list above. */
export const plantFigures = [
  { value: String(groupTotal("multi-spindle")), label: "Multi-spindle automatics", detail: "Wickman, 16–57 mm bar" },
  { value: String(groupTotal("single-spindle")), label: "Single-spindle automatics", detail: "Index, Traub, Brown & Sharpe" },
  { value: String(groupTotal("cnc")), label: "CNC turning machines", detail: "Sliding head to 250 mm dia" },
  { value: String(groupTotal("vmc")), label: "Vertical machining centres", detail: "Fanuc, BFW, AMS" },
];
