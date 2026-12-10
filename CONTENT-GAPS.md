# Content still needed from Balu Auto Components

Items the company still needs to confirm or supply. Nothing has been filled with invented data.

## Must confirm before launch

| Item | Where it appears | Note |
| --- | --- | --- |
| Certifications | Quality page, About facts | The old catalogue PDF mentions "TS16949". That standard has since been replaced by IATF 16949. Supply the current certificate, certifying body and expiry date, or remove the section. |
| Phone numbers | Header, footer, contact | The live site lists 09962010768 / 797 / 792. The catalogue PDF lists different numbers (09962010058, 9962010773, 9962010794, 9884050175). The site uses the live-site numbers. |
| WhatsApp number | Floating button, mobile bar, forms | Uses 99620 10768. Confirm this number is on WhatsApp Business. |
| Machine list | Infrastructure, home, capabilities | Taken from the live plant list (160 machines). The catalogue PDF shows an older, smaller list. Confirm the live list is current. |
| Year established, headcount, plant area | About facts table | Not published anywhere. |
| Address | Header, footer, contact, about, infrastructure | Replaced on 2026-12-08 with the address from the plant signboard (Uthukadu, Walajabad Taluk, Kanchipuram – 631 605). The road name "Kirithiripet" is hand-written on the sign; confirm the spelling. The old Thoraipakkam, Chennai address was removed. |
| GSTIN | Contact, about | 33AADCB8155H1ZR, read from the signboard (check digit valid). CIN still not supplied. |
| Office hours | Contact page | Not published. |
| Quality process wording | Quality page, section 03 | Drafted from the company's own statements; needs sign-off by QA. |
| Vacancies | Careers | Copied from the live site, which has not been updated since 2014. Confirm the three roles are still open. |

## Photography

Shop-floor photographs were supplied on 2026-12-10 (16 used, converted to WebP in `public/images/plant`). They replace the new-plant walkthrough video and renderings on Plant & machinery, Home and About. Captions name only what is visible on the machine nameplates; please confirm them. Photographs would still improve these places most:

- Home hero and the About page (plant exterior or production hall)
- Plant & machinery page (multi-spindle section, CNC section, tool room)
- Quality page (inspection and standards room)

Product photographs are cropped from the catalogue PDF and are soft at large sizes. The sample-part photos from the old site are 100–160 px thumbnails and are shown at native size. New product photography would lift the catalogue noticeably.

## Removed in the light redesign

To keep pages short, these were taken off the site. The data is still in `src/content/` if it is wanted back:

- Capabilities: the "what it does", "benefits" and "applications" text (only the short description and equipment list remain)
- Industries: sector requirements, component types and process links
- Quality: the five-step process and the certification panel (now a short "request documents" note)
- About: unconfirmed facts (year established, headcount, plant area, certifications)
- Home: the six-step process and machine bar chart
- Downloads: the "in preparation" list
- Products: the nine reference-only sample parts (BUH-xxxxx, HMF90P08)

## Product data

- Material grades, plating/finish and pressure ratings are not in the catalogue. Product pages show these as "confirmed at quotation".
- Two rows look like typos in the source PDF and were kept as printed: `100-1008` (5/8″ × 1/4″) and `430-1206` (3/8″ × 3/4″).
- Nine sample parts are identified on the old site only by a reference (BUH-xxxxx, HMF90P08). Supply names if they should be shown.
- Sector-specific reference parts for Electrical, Transmission and Textile are marked as pending.

## Documents

- Stand-alone company profile PDF (the profile currently exists only inside the catalogue)
- Current quality certificates
- Material and finish specification sheet

## Technical follow-ups (outside this UI-only scope)

- Connect the quote and careers forms to a mail service or CRM, including file upload
- Add analytics and a cookie notice if required
- Replace the Google Maps iframe with a keyed embed if usage limits matter
