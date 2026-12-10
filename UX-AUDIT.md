# UX audit: Balu Auto Components website

Audit date: 2026-12-11. Measured in the browser at a 1280 × 720 laptop screen and a 375 × 812 phone screen, before and after the fixes. "First section starts" is the distance from the top of the page to the first block under the banner (for Contact, the form card). A typical laptop shows about 720px, so anything starting below roughly 450px leaves less than half the first screen for real content. "Page length" is total page height divided by one phone screen.

## Site-wide findings

| # | Problem | Fix |
| --- | --- | --- |
| 1 | Every inner page opened with a tall banner (330–420px on a laptop) holding a breadcrumb, a 56px title, a two-line intro and buttons stacked below it. The visitor had to scroll before seeing anything useful. | The banner is now one compact band: breadcrumb, a smaller title, a one-line intro, with the buttons placed beside the title on laptops. Height is now 160–190px. |
| 2 | Each section added 88px of padding above and below, on top of the banner. | Section padding reduced to 64px on laptops and 44px on phones. |
| 3 | The closing "Request a quote" band had 96px of space under it before the footer. | Reduced to 64px. |
| 4 | Number tiles (62 / 31 / 28 / 6) were oversized. | Smaller tiles; all four fit in one row on laptops and in a 2 × 2 grid on phones. |
| 5 | The header was checked at 1024px, 1280px and phone width. | No overflow at any width; no change needed. |

## Page by page

| Page | Problem found | Fix | First section starts, laptop (before → after) | Page length on phone, in screens (before → after) |
| --- | --- | --- | --- | --- |
| Home | Hero filled the first screen on a laptop; on a phone the hero ran to 977px because the drawing stacked under the text. | Shorter hero. On phones the drawing and the three check-marks are hidden, so the number tiles show on the first screen. | 730px → 642px | 9.7 → 8.7 |
| About | Banner and section padding pushed the intro below the fold. | Compact banner. | 500px → 265px | 5.5 → 5.1 |
| Capabilities | Cards started about 526px down; on a phone every card carried a long equipment list. | Compact banner and smaller cards. On phones the equipment list is hidden (the full machine list is one tap away). | 438px → 239px | 8.4 → 5.2 |
| Products | One card per row on phones meant 17 screens of scrolling; the summary text repeated on every card; filters wrapped onto three lines. | Two cards per row on phones, summary hidden on phones, search box placed first, and filters in one swipeable row. On laptops the filters stay on one line. | 438px → 265px | 17 → 7.4 |
| Product detail | On a phone the 4:3 photo took most of the first screen before the product name. | Wider, shorter photo on phones (16:9) and tighter spacing. | 138px → 122px | 6.5 → 6.2 |
| Industries | Banner took a third of the screen. | Compact banner. | 409px → 239px | 4.4 → 4.2 |
| Quality | Same banner issue. | Compact banner. | 438px → 239px | 5.1 → 4.7 |
| Plant & machinery | Banner and figure tiles pushed the machine list down. | Compact banner and smaller tiles. | 409px → 239px | 6.4 → 6.0 |
| Downloads | Banner and padding before the catalogue card. | Compact banner. | 337px → 239px | 5.8 → 5.6 |
| Careers | Banner before the vacancies. | Compact banner. | 409px → 239px | 4.8 → 4.6 |
| Contact | A separate banner repeated "Request a quote" and pushed the form 430px down. | Banner removed. The title sits directly above the form, so the first fields are visible on load, with the contact card alongside. | 430px → 256px | 5.1 → 4.9 |

## Still worth doing (not changed here)

- **Real photographs.** A plant or shop-floor photo in the home hero and on About would do more for trust than any layout change. None exist yet (see CONTENT-GAPS.md).
- **Mobile bottom bar on the Contact page.** It still shows "Request a quote" while the visitor is already on the form. It could switch to "Call" and "WhatsApp" only on that page.
- **Product detail on phones.** The photo still comes before the product name (the heading starts about 400px down). Putting the name and Request-a-quote button first would suit buyers who already know the part.
- **Form length.** The quote form has nine fields. Country and Message could be folded into an "Add more detail" toggle to make it feel shorter.
