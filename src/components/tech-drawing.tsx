/**
 * Illustrative half-section drawing of a BSPP male × male adaptor
 * (catalogue series 100). Drawn for this site; it is a visual motif,
 * not a manufacturing drawing, and is captioned as such.
 */
export function AdaptorDrawing({ className = "" }: { className?: string }) {
  const ticksL = Array.from({ length: 16 }, (_, i) => 124 + i * 8);
  const ticksR = Array.from({ length: 16 }, (_, i) => 476 + i * 8);
  return (
    <svg
      viewBox="0 0 720 520"
      className={`draw ${className}`}
      role="img"
      aria-label="Illustrative half-section engineering drawing of a BSPP male by male hydraulic adaptor with 60 degree cone seats"
      fill="none"
    >
      <defs>
        <pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="7" stroke="#8fa6c2" strokeWidth="1" opacity="0.55" />
        </pattern>
        <marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 1 10 5 0 9z" fill="#fbb900" />
        </marker>
      </defs>

      {/* section fill */}
      <path
        className="fade"
        style={{ "--d": "1.1s" } as React.CSSProperties}
        d="M110 294V300L118 308H250V298H268V338L276 346H444L452 338V298H470V308H602L610 300V294L580 274H140Z"
        fill="url(#hatch)"
      />

      {/* thread flank ticks, external view */}
      <g stroke="#8fa6c2" strokeWidth="0.8" opacity="0.5" className="fade" style={{ "--d": "1.3s" } as React.CSSProperties}>
        {ticksL.map((x) => (
          <line key={x} x1={x} y1="192" x2={x + 2.5} y2="250" />
        ))}
        {ticksR.map((x) => (
          <line key={x} x1={x} y1="192" x2={x + 2.5} y2="250" />
        ))}
      </g>

      {/* outline */}
      <g stroke="#ffffff" strokeWidth="2" strokeLinejoin="miter" style={{ "--len": 1900 } as React.CSSProperties}>
        <path d="M110 200 118 192H250V202H268V162L276 154H444L452 162V202H470V192H602L610 200V300L602 308H470V298H452V338L444 346H276L268 338V298H250V308H118L110 300Z" />
      </g>
      <g stroke="#ffffff" strokeWidth="1.2" style={{ "--len": 700, "--d": "0.5s" } as React.CSSProperties}>
        <path d="M268 202H452" />
        <path d="M250 202V250M268 162V250M452 162V250M470 202V250" />
        <path d="M140 274H580M110 294 140 274M610 294 580 274" />
        <path d="M250 250V308M268 250V338M452 250V338M470 250V308" opacity="0.55" />
      </g>
      <g stroke="#8fa6c2" strokeWidth="0.9" style={{ "--len": 300, "--d": "0.8s" } as React.CSSProperties}>
        <path d="M122 199H250M470 199H598M122 301H250M470 301H598" />
      </g>

      {/* centre line */}
      <line x1="70" y1="250" x2="650" y2="250" stroke="#8fa6c2" strokeWidth="0.9" className="fade" style={{ strokeDasharray: "22 5 3 5", "--d": "0.9s" } as React.CSSProperties} />

      {/* dimensions */}
      <g stroke="#fbb900" strokeWidth="1" className="fade" style={{ "--d": "1.6s" } as React.CSSProperties}>
        <path d="M110 318V412M610 318V412" opacity="0.7" />
        <line x1="112" y1="402" x2="608" y2="402" markerStart="url(#arr)" markerEnd="url(#arr)" />
        <path d="M460 154H676M460 346H676" opacity="0.7" />
        <line x1="666" y1="156" x2="666" y2="344" markerStart="url(#arr)" markerEnd="url(#arr)" />
        <path d="M184 190 158 112H62" />
        <path d="M536 190 562 112H658" />
        <path d="M126 284 96 452H40" />
        <circle cx="184" cy="191" r="2.2" fill="#fbb900" />
        <circle cx="536" cy="191" r="2.2" fill="#fbb900" />
        <circle cx="126" cy="284" r="2.2" fill="#fbb900" />
      </g>
      <g className="fade" fill="#fbb900" fontFamily="var(--font-plex-mono), monospace" fontSize="12" letterSpacing="1.4" style={{ "--d": "1.9s" } as React.CSSProperties}>
        <text x="62" y="104">G ½ BSPP</text>
        <text x="658" y="104" textAnchor="end">
          G ½ BSPP
        </text>
        <text x="360" y="394" textAnchor="middle">
          OVERALL LENGTH
        </text>
        <text x="690" y="250" textAnchor="middle" transform="rotate(90 690 250)">
          HEX A/F
        </text>
        <text x="40" y="472">60° CONE SEAT</text>
      </g>

      {/* title block */}
      <g className="fade" style={{ "--d": "2.1s" } as React.CSSProperties}>
        <rect x="380" y="440" width="320" height="62" stroke="#8fa6c2" strokeWidth="0.9" opacity="0.7" />
        <path d="M380 461H700M610 461V502" stroke="#8fa6c2" strokeWidth="0.9" opacity="0.7" />
        <g fill="#b9c8da" fontFamily="var(--font-plex-mono), monospace" fontSize="10" letterSpacing="1.2">
          <text x="390" y="455">BALU AUTO COMPONENTS</text>
          <text x="390" y="477">MALE × MALE BSPP</text>
          <text x="390" y="494">SERIES 100 · HALF SECTION</text>
          <text x="620" y="477">ILLUSTR.</text>
          <text x="620" y="494">N.T.S.</text>
        </g>
      </g>
    </svg>
  );
}

/** Small corner ticks that frame a block like a drawing sheet. */
export function CornerTicks({ tone = "light" }: { tone?: "light" | "dark" }) {
  const c = tone === "dark" ? "border-white/40" : "border-navy-900/40";
  return (
    <span aria-hidden="true" className="pointer-events-none absolute inset-0">
      <span className={`absolute left-0 top-0 size-3 border-l border-t ${c}`} />
      <span className={`absolute right-0 top-0 size-3 border-r border-t ${c}`} />
      <span className={`absolute bottom-0 left-0 size-3 border-b border-l ${c}`} />
      <span className={`absolute bottom-0 right-0 size-3 border-b border-r ${c}`} />
    </span>
  );
}
