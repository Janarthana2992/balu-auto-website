# Balu Auto Components website (UI)

Redesign of [baluauto.com](https://www.baluauto.com/) for Balu Auto Components Pvt. Ltd., Kanchipuram, Tamil Nadu: a precision turned components and CNC machining manufacturer. This repository is the **front end only**. There is no server, database or mail service.

## Stack

- Next.js 16 (App Router, Turbopack, Cache Components) with React 19 and TypeScript
- Tailwind CSS v4; design tokens live in `src/app/globals.css`
- Fonts: Manrope (display), Inter (text), IBM Plex Mono (part numbers and labels), self-hosted through `next/font`
- No UI kit, icon library or animation library; icons and the technical drawing are hand-written SVG

The old site was a static Artisteer/Flash export with no reusable code, so this is a new codebase rather than a port.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # all 36 routes prerender statically
npm run lint
```

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Hero, capabilities, products, industries, process, quality, plant, CTA |
| `/about` | Introduction, philosophy, engineering approach, company facts |
| `/capabilities` | Twelve processes: what it does, benefits, applications, equipment |
| `/products` | Searchable catalogue (name or part number), category filters, sample parts |
| `/products/[slug]` | 20 adaptor families: specification, full size table, add-to-enquiry |
| `/industries` | Six sectors |
| `/quality` | Zero-defect policy, inspection room, process, certification status |
| `/infrastructure` | Plant location and map, full machine list (printable), new plant |
| `/downloads` | Catalogue PDF with preview, technical references |
| `/careers` | Three vacancies and an application form |
| `/contact` | Request-a-quote form, contacts, map |

Also: `sitemap.xml`, `robots.txt`, a 404 page, and JSON-LD for Organization/LocalBusiness, ProductGroup, ItemList, BreadcrumbList and JobPosting.

## Where content lives

All copy and data are in `src/content/`, separate from layout:

- `site.ts`: company name, address, phones, email, WhatsApp number, navigation
- `machines.ts`: plant list and inspection equipment (headline figures are derived from it)
- `products.ts` + `fittings-tables.json`: adaptor families, part tables, sample parts
- `capabilities.ts`, `industries.ts`

## What is genuine and what is a placeholder

Nothing on the site is invented. Sources:

- **Live site**: company description, sectors, materials, machine list, vacancies, address, phones, email, sample-product photos.
- **Company catalogue PDF** (`public/downloads/`): company profile text, inspection equipment, all 338 part numbers with thread sizes, product photographs (cropped from the PDF), JIC chart, logo.
- **Company video**: the new-plant walkthrough, re-encoded to MP4, and the stills taken from it.

Things the company has not published are shown as clearly marked placeholders: dashed "to be confirmed" tags and "Photograph to be supplied" panels. The full list is in [CONTENT-GAPS.md](CONTENT-GAPS.md). The hero uses an illustrative engineering drawing instead of stock factory photography, because no genuine plant photographs exist yet.

## Forms (UI only)

The quote and careers forms validate in the browser and then hand the prepared message to the visitor's email app (`mailto:`) or WhatsApp. They state this on the confirmation panel. File uploads are collected in the UI but cannot be attached automatically without a back end.

To connect a real endpoint later, replace the `setSubmitted(true)` call in `src/components/quote-form.tsx` (and `setDone(true)` in `career-form.tsx`) with a `fetch` to your API or a server action, sending `FormData` that includes the `files` array.

The enquiry list (part numbers collected while browsing) is stored in `localStorage` and never leaves the browser.
