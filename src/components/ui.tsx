import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "./icons";

type Variant = "primary" | "dark" | "outline" | "outline-light";

const variants: Record<Variant, string> = {
  primary: "bg-amber text-navy-950 hover:bg-amber-600",
  dark: "bg-navy-900 text-white hover:bg-navy-700",
  outline: "border border-navy-900/25 text-navy-900 hover:border-navy-900 hover:bg-navy-900 hover:text-white",
  "outline-light": "border border-white/30 text-white hover:border-white hover:bg-white hover:text-navy-950",
};

export function buttonClass(variant: Variant = "primary", size: "md" | "lg" = "md") {
  return [
    "group inline-flex items-center justify-center gap-2.5 rounded-[2px] font-display font-semibold tracking-[-0.01em] transition-colors duration-200",
    size === "lg" ? "h-14 px-7 text-[15px]" : "h-11 px-5 text-sm",
    variants[variant],
  ].join(" ");
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  arrow = true,
  className = "",
  ...rest
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: "md" | "lg";
  arrow?: boolean;
  className?: string;
  target?: string;
  rel?: string;
  download?: boolean | string;
}) {
  const cls = `${buttonClass(variant, size)} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      {arrow && <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />}
    </>
  );
  const external = /^(https?:|mailto:|tel:)/.test(href) || rest.download;
  if (external) {
    return (
      <a href={href} className={cls} {...rest}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {inner}
    </Link>
  );
}

/** Mono index + label used above every section heading. */
export function Eyebrow({ index, children, tone = "light" }: { index?: string; children: ReactNode; tone?: "light" | "dark" }) {
  return (
    <p className={`label flex items-center gap-3 ${tone === "dark" ? "text-navy-200" : "text-graphite-500"}`}>
      <span aria-hidden="true" className="inline-block h-px w-8 bg-amber" />
      {index && <span className={tone === "dark" ? "text-amber" : "text-amber-800"}>{index}</span>}
      <span>{children}</span>
    </p>
  );
}

export function SectionHead({
  index,
  eyebrow,
  title,
  lead,
  tone = "light",
  action,
}: {
  index?: string;
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  tone?: "light" | "dark";
  action?: ReactNode;
}) {
  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
      <div className="lg:col-span-7">
        <Eyebrow index={index} tone={tone}>
          {eyebrow}
        </Eyebrow>
        <h2 className={`display-2 mt-5 ${tone === "dark" ? "text-white" : "text-navy-900"}`}>{title}</h2>
      </div>
      {(lead || action) && (
        <div className="lg:col-span-5">
          {lead && <p className={`text-[17px] leading-relaxed ${tone === "dark" ? "text-navy-200" : "text-graphite-600"}`}>{lead}</p>}
          {action && <div className="mt-5">{action}</div>}
        </div>
      )}
    </div>
  );
}

export function TextLink({ href, children, tone = "light" }: { href: string; children: ReactNode; tone?: "light" | "dark" }) {
  const cls = `group inline-flex items-center gap-2 font-display text-sm font-semibold underline decoration-amber decoration-2 underline-offset-[6px] transition-colors ${
    tone === "dark" ? "text-white hover:text-amber" : "text-navy-900 hover:text-navy-600"
  }`;
  const inner = (
    <>
      {children}
      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
    </>
  );
  return /^(https?:|mailto:|tel:)/.test(href) ? (
    <a href={href} className={cls}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

/**
 * Clearly marked slot for a photograph the company has not yet supplied.
 * Nothing on this site uses stock imagery passed off as Balu's plant.
 */
export function PhotoSlot({ subject, ratio = "aspect-[4/3]", tone = "dark", className = "" }: { subject: string; ratio?: string; tone?: "dark" | "light"; className?: string }) {
  const dark = tone === "dark";
  return (
    <div
      role="img"
      aria-label={`Photograph to be supplied: ${subject}`}
      className={`relative flex ${ratio} items-end overflow-hidden ${dark ? "blueprint bg-navy-800 text-navy-200" : "paper-grid bg-steel-100 text-graphite-500"} ${className}`}
    >
      <svg aria-hidden="true" className="absolute inset-0 size-full" preserveAspectRatio="none" viewBox="0 0 100 100">
        <path d="M0 0 100 100M100 0 0 100" stroke="currentColor" strokeWidth="0.25" opacity="0.35" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className={`relative m-4 border px-3 py-2 ${dark ? "border-navy-300/40 bg-navy-900/80" : "border-graphite-400/40 bg-white/85"}`}>
        <p className={`label ${dark ? "text-amber" : "text-amber-800"}`}>Photograph to be supplied</p>
        <p className={`mt-1 text-sm ${dark ? "text-white" : "text-graphite-800"}`}>{subject}</p>
      </div>
    </div>
  );
}

/** Inline marker for a fact that still needs confirming by the company. */
export function Pending({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 border border-dashed border-amber-800/50 bg-amber/10 px-2 py-0.5 font-mono text-[11px] uppercase tracking-[0.08em] text-amber-800">
      <span aria-hidden="true" className="size-1.5 bg-amber-800" />
      {children}
    </span>
  );
}

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="label text-navy-300">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <li>
          <Link href="/" className="hover:text-white">
            Home
          </Link>
        </li>
        {items.map((it) => (
          <li key={it.label} className="flex items-center gap-2">
            <span aria-hidden="true">/</span>
            {it.href ? (
              <Link href={it.href} className="hover:text-white">
                {it.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-white">
                {it.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHero({
  crumbs,
  eyebrow,
  title,
  lead,
  children,
  aside,
}: {
  crumbs: { label: string; href?: string }[];
  eyebrow: string;
  title: ReactNode;
  lead: ReactNode;
  children?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-navy-900 text-white">
      <div aria-hidden="true" className="blueprint absolute inset-0" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-amber/70" />
      <div className="wrap relative pb-14 pt-10 lg:pb-20 lg:pt-14">
        <Breadcrumbs items={crumbs} />
        <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Eyebrow tone="dark">{eyebrow}</Eyebrow>
            <h1 className="display-2 mt-5 max-w-[18ch] text-white lg:max-w-[20ch]">{title}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-navy-200">{lead}</p>
            {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
          </div>
          {aside && <div className="lg:col-span-4">{aside}</div>}
        </div>
      </div>
    </section>
  );
}

export function CtaBand({
  title = "Send us a drawing. We will come back with a quotation.",
  lead = "Tell us the component, material and quantity. Our sales team reviews every enquiry against the machines best suited to make it.",
}: {
  title?: string;
  lead?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-navy-950 text-white">
      <div aria-hidden="true" className="blueprint absolute inset-0 opacity-70" />
      <div className="wrap relative grid gap-10 py-16 lg:grid-cols-12 lg:items-center lg:py-24">
        <div className="lg:col-span-7">
          <Eyebrow tone="dark">Request a quote</Eyebrow>
          <h2 className="display-2 mt-5 max-w-[18ch]">{title}</h2>
        </div>
        <div className="lg:col-span-5">
          <p className="text-[17px] leading-relaxed text-navy-200">{lead}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <ButtonLink href="/contact" size="lg">
              Request a quote
            </ButtonLink>
            <ButtonLink href="/downloads" variant="outline-light" size="lg" arrow={false}>
              Download catalogue
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
