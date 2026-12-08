import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

function Base({ children, ...p }: P) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      {...p}
    >
      {children}
    </svg>
  );
}

export const ArrowRight = (p: P) => (
  <Base {...p}>
    <path d="M4 12h15M13 6l6 6-6 6" />
  </Base>
);
export const ArrowUpRight = (p: P) => (
  <Base {...p}>
    <path d="M7 17 17 7M8 7h9v9" />
  </Base>
);
export const ChevronDown = (p: P) => (
  <Base {...p}>
    <path d="m6 9 6 6 6-6" />
  </Base>
);
export const Phone = (p: P) => (
  <Base {...p}>
    <path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z" />
  </Base>
);
export const Mail = (p: P) => (
  <Base {...p}>
    <path d="M3 5h18v14H3zM3 6l9 7 9-7" />
  </Base>
);
export const MapPin = (p: P) => (
  <Base {...p}>
    <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.800 12 21 12 21Z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </Base>
);
export const Download = (p: P) => (
  <Base {...p}>
    <path d="M12 3v12M7 10l5 5 5-5M4 20h16" />
  </Base>
);
export const Upload = (p: P) => (
  <Base {...p}>
    <path d="M12 16V4M7 9l5-5 5 5M4 20h16" />
  </Base>
);
export const Menu = (p: P) => (
  <Base {...p}>
    <path d="M3 7h18M3 12h18M3 17h18" />
  </Base>
);
export const Close = (p: P) => (
  <Base {...p}>
    <path d="M5 5l14 14M19 5 5 19" />
  </Base>
);
export const Check = (p: P) => (
  <Base {...p}>
    <path d="m4 12 5 5L20 6" />
  </Base>
);
export const Plus = (p: P) => (
  <Base {...p}>
    <path d="M12 4v16M4 12h16" />
  </Base>
);
export const Search = (p: P) => (
  <Base {...p}>
    <circle cx="11" cy="11" r="6.5" />
    <path d="m16 16 5 5" />
  </Base>
);
export const FileDoc = (p: P) => (
  <Base {...p}>
    <path d="M6 3h9l4 4v14H6zM15 3v4h4M9 13h7M9 17h7" />
  </Base>
);
export const ListIcon = (p: P) => (
  <Base {...p}>
    <path d="M8 6h13M8 12h13M8 18h13M3 6h1M3 12h1M3 18h1" />
  </Base>
);
export const Trash = (p: P) => (
  <Base {...p}>
    <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" />
  </Base>
);
export const Clock = (p: P) => (
  <Base {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </Base>
);

export const WhatsApp = (p: P) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.300A10 10 0 1 0 12 2Zm0 1.800a8.200 8.200 0 1 1-4.200 15.250l-.300-.180-2.950.770.790-2.870-.200-.300A8.200 8.200 0 0 1 12 3.800Zm-3.500 3.900c-.200 0-.500.070-.750.350-.260.280-1 .970-1 2.370s1.020 2.750 1.160 2.940c.140.190 2 3.050 4.850 4.280 2.400.950 2.880.760 3.400.710.520-.050 1.680-.690 1.920-1.350.240-.660.240-1.230.170-1.350-.070-.120-.260-.190-.550-.330-.280-.140-1.680-.830-1.940-.920-.260-.100-.450-.140-.640.140-.190.280-.730.920-.900 1.110-.160.190-.330.210-.610.070-.290-.140-1.200-.440-2.290-1.410-.850-.750-1.420-1.680-1.580-1.970-.170-.280-.020-.440.120-.580.130-.130.290-.330.430-.500.140-.160.190-.280.280-.470.100-.190.050-.350-.020-.500-.070-.140-.640-1.540-.870-2.100-.230-.550-.460-.480-.640-.490h-.540Z" />
  </svg>
);

/* ---- capability / industry glyphs: 32px engineering line drawings ---- */

function Glyph({ children, ...p }: P) {
  return (
    <svg
      viewBox="0 0 48 48"
      width="40"
      height="40"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
      aria-hidden="true"
      {...p}
    >
      {children}
    </svg>
  );
}

export function CapabilityGlyph({ name, ...p }: { name: string } & P) {
  switch (name) {
    case "cnc":
      return (
        <Glyph {...p}>
          <rect x="4" y="16" width="10" height="16" />
          <path d="M14 20h16v8H14zM30 22h8l4 2-4 2h-8zM24 10v8l3 2M20 10h8M4 38h40" />
        </Glyph>
      );
    case "turned":
      return (
        <Glyph {...p}>
          <path d="M6 18h8v-4h12v4h10v-2h6v16h-6v-2H26v4H14v-4H6zM6 24h36" strokeDasharray="0" />
          <path d="M16 14v20M20 14v20M24 14v20" />
        </Glyph>
      );
    case "multi":
      return (
        <Glyph {...p}>
          <circle cx="24" cy="24" r="18" />
          <circle cx="24" cy="10.500" r="3" />
          <circle cx="35.700" cy="17.250" r="3" />
          <circle cx="35.700" cy="30.750" r="3" />
          <circle cx="24" cy="37.500" r="3" />
          <circle cx="12.300" cy="30.750" r="3" />
          <circle cx="12.300" cy="17.250" r="3" />
          <circle cx="24" cy="24" r="2" />
        </Glyph>
      );
    case "single":
      return (
        <Glyph {...p}>
          <circle cx="24" cy="24" r="18" />
          <circle cx="24" cy="24" r="6" />
          <path d="M24 6v6M24 36v6M6 24h6M36 24h6" />
        </Glyph>
      );
    case "vmc":
      return (
        <Glyph {...p}>
          <path d="M18 4h12v14H18zM21 18h6v8l-3 4-3-4zM6 36h36v6H6zM14 30h20v6H14z" />
        </Glyph>
      );
    case "mill":
      return (
        <Glyph {...p}>
          <path d="M20 4h8v10h-8zM18 14h12v18H18zM18 20l12-4M18 26l12-4M18 32l12-4M6 40h36" />
        </Glyph>
      );
    case "grind":
      return (
        <Glyph {...p}>
          <circle cx="20" cy="20" r="14" />
          <circle cx="20" cy="20" r="4" />
          <path d="M30 34h14M34 38h10M6 42h38" />
        </Glyph>
      );
    case "thread":
      return (
        <Glyph {...p}>
          <path d="M4 18h8v12H4zM12 16h28v16H12zM16 16l4 16M22 16l4 16M28 16l4 16M34 16l4 16" />
        </Glyph>
      );
    case "tool":
      return (
        <Glyph {...p}>
          <path d="M6 30h22l8-8 6 2-10 14H6zM6 30v-8h14l6 4M12 22v-8h8v8" />
        </Glyph>
      );
    case "cad":
      return (
        <Glyph {...p}>
          <rect x="4" y="6" width="40" height="28" />
          <path d="M18 42h12M24 34v8M10 28l8-14 8 14zM30 14h8M30 20h8M30 26h8" />
        </Glyph>
      );
    case "proto":
      return (
        <Glyph {...p}>
          <path d="M24 4 42 14v20L24 44 6 34V14zM6 14l18 10 18-10M24 24v20" />
        </Glyph>
      );
    case "custom":
      return (
        <Glyph {...p}>
          <path d="M8 8h14v14H8zM26 26h14v14H26zM22 15h11v11M26 33H15V22" />
        </Glyph>
      );
    case "auto":
      return (
        <Glyph {...p}>
          <path d="M4 30v-8l6-2 6-8h16l8 8 4 2v8h-6M14 30h20" />
          <circle cx="12" cy="31" r="4" />
          <circle cx="36" cy="31" r="4" />
        </Glyph>
      );
    case "hydraulic":
      return (
        <Glyph {...p}>
          <path d="M6 18h20v12H6zM26 21h14v6H26zM40 16v16M10 18v12M2 24h4" />
        </Glyph>
      );
    case "electrical":
      return (
        <Glyph {...p}>
          <path d="M26 4 12 26h10l-2 18 16-24H26z" />
        </Glyph>
      );
    case "transmission":
      return (
        <Glyph {...p}>
          <circle cx="17" cy="24" r="11" />
          <circle cx="17" cy="24" r="3" />
          <circle cx="37" cy="24" r="7" />
          <circle cx="37" cy="24" r="2" />
          <path d="M17 9v4M17 35v4M2 24h4M28 24h2" />
        </Glyph>
      );
    case "textile":
      return (
        <Glyph {...p}>
          <path d="M16 6h16v6H16zM18 12h12v24H18zM16 36h16v6H16zM18 18l12 4M18 24l12 4M18 30l12 4" />
        </Glyph>
      );
    default:
      return (
        <Glyph {...p}>
          <path d="M6 42V20l10 6V20l10 6V10h8v32zM6 42h36" />
        </Glyph>
      );
  }
}
