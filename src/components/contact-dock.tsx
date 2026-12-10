import Link from "next/link";
import { site, whatsappLink } from "@/content/site";
import { Phone, WhatsApp } from "./icons";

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
        className="no-print fixed bottom-6 right-6 z-40 hidden size-13 items-center justify-center rounded-full bg-[#128c4b] text-white shadow-[0_10px_24px_-10px_rgba(22,40,63,0.5)] transition-transform hover:scale-105 lg:inline-flex"
      >
        <WhatsApp className="size-6" />
      </a>

      <div className="no-print fixed inset-x-0 bottom-0 z-40 grid grid-cols-[1fr_1fr_1.5fr] border-t border-line bg-white text-ink lg:hidden">
        <a href={`tel:${site.phones[0].tel}`} className="flex h-14 items-center justify-center gap-2 text-sm font-semibold">
          <Phone className="size-4 text-brand" /> Call
        </a>
        <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="flex h-14 items-center justify-center gap-2 border-x border-line text-sm font-semibold">
          <WhatsApp className="size-4 text-[#128c4b]" /> WhatsApp
        </a>
        <Link href="/contact" className="flex h-14 items-center justify-center bg-amber font-display text-sm font-semibold text-ink">
          Request a quote
        </Link>
      </div>
    </>
  );
}
