import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "./icons";

type Variant = "primary" | "brand" | "outline";

const variants: Record<Variant, string> = {
  primary: "bg-amber text-ink hover:bg-amber-600",
  brand: "bg-brand text-white hover:bg-brand-dark",
  outline: "border border-line bg-white text-ink hover:border-brand hover:text-brand",
};

export function buttonClass(variant: Variant = "primary", size: "md" | "lg" = "md") {
  return [
    "group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-display font-semibold transition-colors duration-200",
    size === "lg" ? "h-12 px-6 text-[15px]" : "h-11 px-5 text-sm",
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
      {arrow && <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />}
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

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="label text-brand">{children}</p>;
}

export function SectionHead({
  eyebrow,
  title,
  lead,
  center = false,
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className={`display-2 ${eyebrow ? "mt-3" : ""}`}>{title}</h2>
      {lead && <p className="mt-4 text-[17px] leading-relaxed">{lead}</p>}
    </div>
  );
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  const cls = "group inline-flex items-center gap-1.5 font-display text-[15px] font-semibold text-brand hover:text-brand-dark";
  const inner = (
    <>
      {children}
      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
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

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-muted">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <li>
          <Link href="/" className="hover:text-brand">
            Home
          </Link>
        </li>
        {items.map((it) => (
          <li key={it.label} className="flex items-center gap-2">
            <span aria-hidden="true">/</span>
            {it.href ? (
              <Link href={it.href} className="hover:text-brand">
                {it.label}
              </Link>
            ) : (
              <span aria-current="page" className="font-medium text-ink">
                {it.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Compact page banner: breadcrumb, title, one-line lead, actions beside the title on desktop. */
export function PageHero({ crumbs, title, lead, children }: { crumbs: { label: string; href?: string }[]; title: ReactNode; lead?: ReactNode; children?: ReactNode }) {
  return (
    <section className="border-b border-line bg-sky-50">
      <div className="wrap flex flex-col gap-4 py-5 lg:flex-row lg:items-end lg:justify-between lg:gap-10 lg:py-7">
        <div className="min-w-0">
          <Breadcrumbs items={crumbs} />
          <h1 className="mt-2 font-display text-[1.75rem] font-extrabold leading-tight tracking-tight lg:text-[2.25rem]">{title}</h1>
          {lead && <p className="mt-1.5 max-w-2xl text-[15px] leading-relaxed lg:text-base">{lead}</p>}
        </div>
        {children && <div className="flex shrink-0 flex-wrap gap-2.5">{children}</div>}
      </div>
    </section>
  );
}

export function CtaBand({
  title = "Have a drawing or a sample? Get a quotation.",
  lead = "Tell us the component, material and quantity and our sales team will get back to you.",
}: {
  title?: string;
  lead?: string;
}) {
  return (
    <section className="pb-12 lg:pb-16">
      <div className="wrap">
        <div className="flex flex-col items-start gap-6 rounded-2xl bg-sky-50 px-6 py-8 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:px-12 lg:py-10">
          <div className="max-w-xl">
            <h2 className="display-2">{title}</h2>
            <p className="mt-3 text-[17px] leading-relaxed">{lead}</p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <ButtonLink href="/contact" size="lg">
              Request a quote
            </ButtonLink>
            <ButtonLink href="/downloads" variant="outline" size="lg" arrow={false}>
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
