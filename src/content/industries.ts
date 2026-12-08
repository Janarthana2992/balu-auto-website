/**
 * The six sectors are listed on the live site. Component examples are limited
 * to part types that appear in Balu's own sample-product gallery or catalogue.
 * Where the company has not published sector-specific examples, the entry
 * says so (pending: true) instead of naming parts or customers.
 */
export type Industry = {
  id: string;
  title: string;
  icon: "auto" | "hydraulic" | "electrical" | "transmission" | "textile" | "industrial";
  lead: string;
  needs: string[];
  parts: string[];
  processes: { label: string; href: string }[];
  pending?: boolean;
};

export const industries: Industry[] = [
  {
    id: "automotive",
    title: "Automotive",
    icon: "auto",
    lead: "Turned and machined parts for vehicle and component manufacturers, produced in volume on multi-spindle automatics.",
    needs: ["Consistent quality across long production runs", "Delivery to a line-side schedule", "Controlled new-part introduction with sample approval"],
    parts: ["Banjo bolts and double banjo bolts", "Plugs and blanking caps", "Sleeves and threaded adaptors", "Lock nuts"],
    processes: [
      { label: "Multi-spindle automatics", href: "/capabilities#multi-spindle" },
      { label: "CNC machining", href: "/capabilities#cnc-machining" },
      { label: "Thread rolling", href: "/capabilities#thread-rolling" },
    ],
  },
  {
    id: "hydraulics-pneumatics",
    title: "Hydraulics & pneumatics",
    icon: "hydraulic",
    lead: "A catalogued range of BSPP, BSPT and JIC hydraulic adaptors, plus bespoke fittings made to the customer's specification.",
    needs: ["Accurate thread forms and sealing cones", "Wide size coverage from 1/8″ to 2″", "Special fittings alongside standard ranges"],
    parts: ["Straight adaptors, elbows and tees", "Bulkhead connectors and lock nuts", "Hose tails and crimp nuts", "Flanges, plugs and blanking caps"],
    processes: [
      { label: "Precision turned components", href: "/capabilities#turned-components" },
      { label: "VMC machining", href: "/capabilities#vmc" },
      { label: "Customised manufacturing", href: "/capabilities#custom-manufacturing" },
    ],
  },
  {
    id: "electrical",
    title: "Electrical",
    icon: "electrical",
    lead: "Turned parts in brass, aluminium and steel for electrical equipment manufacturers.",
    needs: ["Clean, burr-free turned parts", "Non-ferrous machining in brass and aluminium", "Plated and finished components"],
    parts: ["Brass turned components to drawing", "Nickel-plated lock nuts", "Compression nuts and olives"],
    processes: [
      { label: "Single-spindle automatics", href: "/capabilities#single-spindle" },
      { label: "Multi-spindle automatics", href: "/capabilities#multi-spindle" },
    ],
    pending: true,
  },
  {
    id: "transmission",
    title: "Transmission systems",
    icon: "transmission",
    lead: "Turned, ground and threaded components for power transmission assemblies.",
    needs: ["Ground diameters and controlled surface finish", "Machining of alloy steels, forgings and castings", "Heat treatment managed within the order"],
    parts: ["Sleeves and bushes to drawing", "Threaded and ground components", "Machined forgings"],
    processes: [
      { label: "Grinding", href: "/capabilities#grinding" },
      { label: "CNC machining", href: "/capabilities#cnc-machining" },
    ],
    pending: true,
  },
  {
    id: "textile",
    title: "Textile",
    icon: "textile",
    lead: "Small turned parts and replacement components for textile machinery builders.",
    needs: ["Repeat supply of small precision parts", "Economic medium-batch production", "Parts made from samples or drawings"],
    parts: ["Turned parts to drawing", "Threaded components", "Spares in medium batches"],
    processes: [
      { label: "Single-spindle automatics", href: "/capabilities#single-spindle" },
      { label: "Prototyping", href: "/capabilities#prototyping" },
    ],
    pending: true,
  },
  {
    id: "industrial",
    title: "Industrial equipment",
    icon: "industrial",
    lead: "General engineering components machined from bar, forgings and castings for industrial equipment makers.",
    needs: ["One supplier from prototype to volume", "Free-issue or complete supply", "Finishing, cleaning and simple assembly"],
    parts: ["Flanges and threaded flanges", "Hose joiners and hex nipples", "Caps, plugs and sleeves", "Welded and crimped sub-assemblies"],
    processes: [
      { label: "CNC machining", href: "/capabilities#cnc-machining" },
      { label: "Customised manufacturing", href: "/capabilities#custom-manufacturing" },
    ],
  },
];
