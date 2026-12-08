import Link from "next/link";
import { site, whatsappLink } from "@/content/site";
import { ArrowRight, Phone, WhatsApp } from "./icons";

/**
 * Desktop: floating WhatsApp button.
 * Mobile: fixed bottom bar with the three actions a buyer needs most.
 */
export function ContactDock() {
  return (
    <>
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Balu Auto Components on WhatsApp"
        className="no-print group fixed bottom-6 right-6 z-40 hidden h-13 items-center gap-0 overflow-hidden rounded-full bg-[#128c4b] text-white shadow-[0_12px_30px_-10px_rgba(6,15,29,0.6)] transition-all duration-300 hover:gap-2 hover:pr-5 lg:inline-flex"
      >
        <span className="flex size-13 items-center justify-center">
          <WhatsApp className="size-6" />
        </span>
        <span className="max-w-0 whitespace-nowrap text-sm font-medium opacity-0 transition-all duration-300 group-hover:max-w-40 group-hover:opacity-100 group-focus-visible:max-w-40 group-focus-visible:opacity-100">
          WhatsApp us
        </span>
      </a>

      <div className="no-print fixed inset-x-0 bottom-0 z-40 grid grid-cols-[1fr_1fr_1.4fr] border-t border-white/10 bg-navy-950 text-white lg:hidden">
        <a href={`tel:${site.phones[0].tel}`} className="flex h-14 items-center justify-center gap-2 text-sm font-medium">
          <Phone className="size-4 text-amber" /> Call
        </a>
        <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="flex h-14 items-center justify-center gap-2 border-x border-white/10 text-sm font-medium">
          <WhatsApp className="size-4 text-[#3ddc84]" /> WhatsApp
        </a>
        <Link href="/contact" className="flex h-14 items-center justify-center gap-2 bg-amber font-display text-sm font-semibold text-navy-950">
          Request a quote <ArrowRight className="size-4" />
        </Link>
      </div>
    </>
  );
}
