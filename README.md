# Awadh Hospital Pharmacy — public pharmacy record

A complete, static, login-free public record for a pharmacy, built to the requirements of the
Uttar Pradesh FDA order dated 01 October 2026 (as supplied in the project brief). It publishes the
licence identity, every appointed pharmacist, a weekly stock list, a hospital-format price list, a
printable A4 counter poster with a QR code, and a convenience transcript of the order — in
**English and Hindi**.

> **This is a demonstration record.** Awadh Hospital Pharmacy, its licence numbers, licence holder,
> address, pharmacists, registration numbers, stock, manufacturers, brands and prices are
> **fictional sample data**. Photos are licensed stock images used for illustration only. Nothing on
> the site is a real pharmacy record or an offer. The site sets no cookies, runs no analytics or
> trackers, collects no patient data and makes no third-party network requests.

---

## Live site and page map

Deployed with GitHub Pages from `main` (mirrored to `gh-pages`):

| Page | URL | What it is |
| --- | --- | --- |
| Site root | <https://subham460.github.io/design-8/> | Meta-refresh redirect to the English record (with a visible fallback link) |
| English record | <https://subham460.github.io/design-8/pharmacy/> | Licence & address, both pharmacists, weekly stock, price list, poster download, corrections phone |
| Hindi record | <https://subham460.github.io/design-8/hi/pharmacy/> | Full Hindi (`lang="hi"`) version of the same record |
| Poster print view (EN-first) | <https://subham460.github.io/design-8/poster/> | Live A4 print view + print button + direct PDF downloads |
| Poster print view (HI-first) | <https://subham460.github.io/design-8/hi/poster/> | Hindi-first bilingual poster |
| Order transcript | <https://subham460.github.io/design-8/order/> | Verbatim English order text (convenience copy), directions mapped to page sections |
| Hindi order page | <https://subham460.github.io/design-8/hi/order/> | Hindi chrome + an explicitly unofficial Hindi summary + the same verbatim English transcript |
| Poster PDF (English-first) | `assets/downloads/awadh-counter-poster-a4.pdf` | Prebuilt, one A4 page |
| Poster PDF (Hindi-first) | `assets/downloads/awadh-counter-poster-hi-a4.pdf` | Prebuilt, one A4 page |
| QR code (PNG / SVG) | `assets/img/qr-pharmacy.png` · `.svg` | Points at `https://subham460.github.io/design-8/pharmacy/` |

`/pharmacy/` is the canonical public record; the QR code on the poster, the previews and the PDFs all
encode the same URL. The site root is a redirect so the GitHub Pages landing URL leads straight to
the record.

---

## Demo disclosure and placeholder contacts

Every page carries a visible demo label (“Demo record” / “Demonstration record / sample data” /
“प्रदर्शन रिकॉर्ड / नमूना डेटा”) and the footer states that the pharmacy is fictional and that the
photos are licensed stock images. The order page labels itself a convenience transcript, tells
readers the signed original prevails, and states that it is not an official Government of Uttar
Pradesh publication and is not affiliated with the Government of Uttar Pradesh.

The following values are **placeholders** and must be replaced before any real deployment:

| Placeholder | Value used in this demo | Where it lives |
| --- | --- | --- |
| Corrections / confirmation phone | `+91 90000 00000` (`tel:+919000000000`) | `assets/js/data.js` → `contacts` |
| WhatsApp link | `https://wa.me/919000000000` | `assets/js/data.js` → `contacts.whatsapp` |
| Email | `records@awadhpharmacy.in` | `assets/js/data.js` → `contacts.email` |
| Licence numbers | `LKO/20/2026/01847`, `LKO/21/2026/01848`, `LKO/20F/2026/01849` | `assets/js/data.js` → `identity.licences` |
| Licence holder / address | Smt. Meera Srivastava · Gomti Nagar, Lucknow | `assets/js/data.js` → `identity` |
| Pharmacists | Dr. Ananya Tripathi (`UP/SPC/2014/04821`), Rohan Srivastava (`UP/SPC/2018/11276`) | `assets/js/data.js` → `pharmacists` |
| Pharmacist photos | `assets/img/pharmacist-ananya.webp`, `pharmacist-rohan.webp` — licensed stock images, illustrative only | `assets/img/` |
| Stock list & counts | 28 rows — 20 in stock, 6 low stock, 2 out of stock | `assets/js/data.js` → `stock` |
| Price list | 20 rows, PTR and PTC in INR | `assets/js/data.js` → `prices` |
| Order transcript | Reproduced as supplied in the brief for this project | `content/order-transcript.mjs` |
| Canonical deployment URL | `https://subham460.github.io/design-8/` | `assets/js/data.js` → `meta.siteUrl` |

The phone number, email and WhatsApp link are demo placeholders, not monitored channels.

---

## Design system

The visual language follows the supplied Figma `DESIGN.md`: a monochrome editorial frame (black,
white, hairline `#e6e6e6` / `#f1f1f1`) with oversized pastel colour blocks on every page.

| Token | Value | Use |
| --- | --- | --- |
| Chrome | `#000` / `#fff` | Header, footer, primary buttons, text, body |
| Pastel blocks | lime `#dceeb1`, lilac `#c5b0f4`, cream `#f4ecd6`, pink `#efd4d4`, mint `#c8e6cd`, coral `#f3c9b6`, navy `#1f1d3d` | Full-width rounded blocks: licence identity, pharmacist band, price list, promo tile, corrections band |
| Accent | magenta `#ff3d8b` | One small “read this in Hindi/English” pill on the record only — never body text |
| Semantic | success `#1ea64a` | Available for status accents; status pills use pastel fills with black text |
| Radii | 2 / 6 / 8 / 24 / 32 / 50 / 9999 px | 24px content blocks, pill-only buttons, soft tags |
| Spacing | 1 / 4 / 8 / 12 / 16 / 24 / 32 / 48 / 96 px | 8px base, 48px block padding (24px on mobile) |
| Display type | Inter Variable — 86px/340/1.0/−1.72px at `display-xl`, 64px/340/1.10 at `display-lg`, 26px/540 headline, 18px/320 body, mono uppercase eyebrow, 12px mono caption | Headlines clamp down responsively |
| Hindi type | Noto Sans Devanagari, with taller line-heights and heavier weights via `html[lang="hi"]` | Fallback in both sans and mono stacks so Latin identifiers stay Inter |
| Fonts | **Inter Variable**, **JetBrains Mono**, **Noto Sans Devanagari** — all self-hosted, variable WOFF2 | `assets/fonts/`, licences in `assets/fonts/licenses/` |

No gradients, no shadow stacks, no dark mode, no external requests. Motion is limited to a CSS
marquee strip, hover lifts and focus transitions; `prefers-reduced-motion: reduce` disables the
marquee and smooth scrolling.

---

## How the site is built

```
design-8/
├── index.html, hi/index.html            redirect pages (generated)
├── pharmacy/index.html                  English record (generated)
├── hi/pharmacy/index.html               Hindi record (generated)
├── poster/index.html, hi/poster/…       live A4 print views (generated)
├── order/index.html, hi/order/…         order transcript pages (generated)
├── assets/
│   ├── css/    base.css · record.css · poster.css · order.css
│   ├── js/     data.js (single data source) · main.js · record.js · poster.js
│   ├── fonts/  InterVariable.woff2 · JetBrainsMono-Variable.woff2 · NotoSansDevanagari-Variable.woff2 + licences
│   ├── img/    QR (png/svg), favicon.svg, pharmacist photos, poster previews (webp)
│   └── downloads/  two prebuilt A4 poster PDFs
├── content/
│   ├── i18n.mjs                 English + Hindi copy dictionary (all UI strings)
│   └── order-transcript.mjs     verbatim order HTML (English, always rendered with lang="en")
├── tools/
│   ├── build.mjs                zero-dependency static generator
│   ├── make-qr.py               QR code generator
│   └── make-poster-assets.py    Playwright → previews + PDFs
├── qa/                          local QA harness (not part of the deployed site; see QA below)
├── robots.txt · sitemap.xml · .nojekyll · .gitignore
```

**No build step is required to deploy.** All HTML is generated ahead of time and committed; the
JavaScript files only enhance the already-complete HTML (filtering, mobile menu, poster scaling,
print button). If JavaScript is unavailable, every stock row, price row, licence detail and QR
still renders.

### To change content

1. Edit `assets/js/data.js` (identity, contacts, pharmacists, stock, prices, ISO dates) and/or
   `content/i18n.mjs` (UI wording) / `content/order-transcript.mjs` (order text).
2. Rebuild the pages:

   ```bash
   node tools/build.mjs
   ```

   The generator writes the eight HTML pages plus `robots.txt` and `sitemap.xml`. Stock and price
   rows are real static `<tr>` elements with `data-search` and `data-status` attributes; search
   blobs include both English and Hindi terms so a visitor can search in either script on either
   language version.
3. If the URL, phone, licence numbers or poster layout changed, regenerate QR → previews → PDFs
   (steps in the next section) and commit the results.

### Dates come from one place

`assets/js/data.js` holds ISO dates only: `stockLastUpdated: 2026-12-28`,
`stockNextRefresh: 2027-01-04`, `priceEffective: 2026-12-28`. The build formats them with
`Intl.DateTimeFormat` (`en-IN` / `hi-IN`) and `timeZone: 'UTC'`, so the visible labels
(“Monday, 28 December 2026”, “Monday, 4 January 2027”, “सोमवार, 28 दिसंबर 2026”…) never drift from
the data and are never hard-coded in the HTML. Each date also appears in a `<time datetime="…">`
element. The weekly cadence copy (“Refreshed every Monday”) is a single dictionary key.

### Money

Prices are generated with
`new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 2, maximumFractionDigits: 2 })`
and always display two decimals with Indian digit grouping (for example `₹22.40`, `₹26.00`).

---

## Requirement traceability

| Requirement | Where it is satisfied |
| --- | --- |
| **R1** Public, login-free, static-first; no analytics, cookies, patient data or third-party requests; root leads to `/pharmacy/` | Static HTML pages; no cookies/storage/analytics; all fonts, CSS, JS and images are same-origin; CSP meta restricts everything to `'self'`; `index.html` meta-refresh redirects to `pharmacy/`. |
| **R2** Licence name, holder, all licence numbers and full address in the first viewport at 1440×900 and 390×844, never behind tabs/modals | Lime licence block at the top of `/pharmacy/` and `/hi/pharmacy/`: licensed name, licence holder, Forms 20, 21 and 20F numbers, full licensed premises address. It sits inside the first viewport at 1440×900 and 390×844 (and at every tested width down to 320px) with no interactive hiding. |
| **R3** Every pharmacist with name, role, full SPC registration number, photo with alt text and consent date | Cream “Every pharmacist, named and registered” section: two cards, each with a photo (`alt` naming the person and role), role pill, full SPC registration number and a consent-recorded date. Photos are labelled illustrative in each card. |
| **R4** Weekly stock with text statuses, last-updated and next-refresh dates | 28 static rows (20 in stock, 6 low stock, 2 out of stock) with text status pills (colour is never the only cue), lime “Last updated” and “Next refresh” date cards, cadence copy and `<time>` elements. |
| **R5** Indicative notice with phone; search + status filters, counts, empty state, reset | Pink “Check before you travel” notice containing the exact phrase “indicative — please call to confirm” and the corrections phone as a `tel:` link; search box (English + Hindi haystack), All / In stock / Low stock / Out of stock filter buttons with counts and `aria-pressed`, live `role="status"` result count, empty state with reset button that also restores the filters and returns focus to the search box. |
| **R6** 20-row price list with exact columns, definitions, effective date, INR formatting, caption, scoped headers, DOM labels on mobile, search/count/empty state | Lilac “Hospital price list” block with PTR and PTC definition cards, effective-date card, 20 static rows formatted with `Intl.NumberFormat('en-IN')`. Headers are exactly `Manufacturer name`, `Brand name`, `Generic drug name`, `PTR: Price to Retail (Hospital)`, `PTC: Price to Consumer` (and the specified Hindi labels on `/hi/`), each `<th scope="col">`, with a table caption. Below 760px the table restacks into cards with real DOM `.cell-label` spans (no CSS `::before` content). Search, live count, empty state and reset included. |
| **R7** A4 portrait counter poster: one page at 100%, live print view, prebuilt PDF, QR decoding to the live URL, large typeable URL, licence numbers, address, corrections phone, “what you can check” | `/poster/` and `/hi/poster/` print views use the same sheet that is printed to `assets/downloads/awadh-counter-poster-a4.pdf` and `…-hi-a4.pdf`. Each PDF is exactly one A4 page (595 × 842 pt) and so is the live print view. The sheet carries the large URL in three typeable lines, a QR code, the three licence numbers, full address, the corrections phone with hours, “What you can check” and the demo disclosure. QR was decoded from the PNG, both previews and both rendered PDFs — all return `https://subham460.github.io/design-8/pharmacy/`. |
| **R8** Corrections phone `+91 90000 00000` / `tel:+919000000000` with hours, in record, poster, footer and near the stock notice | Navy “Something looks wrong? Tell us.” block with the phone as a `tel:` link and “Monday–Saturday · 9:00 am – 6:00 pm” (Hindi: “सोमवार–शनिवार · सुबह 9:00 – शाम 6:00”); also in the pink stock notice, the footer, the poster and the mobile menu call button. The placeholder status of the number is stated in the corrections block. |
| **R9** Visible demo labels, illustrative photo labelling, documented placeholder contacts, order labelled convenience transcript with signed original prevailing, no government affiliation | “Demo record” tag in the licence block, “Demonstration record / sample data” tag and disclosure in the footer, “Fictional sample data” card in the price list, photo note on each pharmacist card, placeholder note in the corrections block, labels on both poster versions. Order page disclaimer: convenience transcript, not a facsimile; signed original prevails; not an official GoUP publication; not affiliated with the Government of Uttar Pradesh. Placeholder contacts are listed above. |
| **R10** Complete English + Hindi; visible keyboard-accessible language switcher preserving page/anchor; `lang` + localised meta + hreflang; official identifiers untranslated; self-hosted Devanagari; localised dates/labels; bilingual poster with identical QR/URL/licence/phone; Hindi order page keeps English order wording verbatim and labels its Hindi summary unofficial | `/hi/pharmacy/`, `/hi/poster/`, `/hi/order/` mirror the English pages with `lang="hi"`, Hindi titles/descriptions/OG locale, `hreflang` pairs plus `x-default`, Hindi dates and labels. The EN/हिं pill switch in the sticky header is on every page, is a real link and preserves the current hash via a small script. Official identifiers (pharmacy name and address, licence numbers, licence holder, pharmacist names/registrations, manufacturer/brand/generic names, URLs, phone, email) are never translated; Devanagari renders from self-hosted Noto Sans Devanagari. Both posters are bilingual (English-first and Hindi-first) with identical QR, URL, licence numbers, address and phone. On both order pages the transcript `<article>` is `lang="en"` and verbatim; the Hindi page adds a clearly labelled “informal, not an official translation” summary. |

Additional quality requirements covered:

- **No horizontal overflow** at 1440, 1280, 1024, 961, 820, 768, 600, 390, 360 and 320 px on all six pages (the transcript’s five-column format table scrolls inside its own focusable region on narrow screens).
- **No console errors, page errors or failed requests**; every internal link, asset and anchor returns 200.
- One `<h1>` per page; header/`nav`/`main`/`footer` landmarks; skip link as the first Tab stop; focus-visible outlines; `aria-expanded` mobile menu that closes on Escape, on link click and on crossing to desktop, returning focus to the toggle on Escape.
- Reduced-motion support; clean print CSS for poster (exactly one A4 sheet, no chrome) and order transcript (no site chrome, print-only header, URL and caveat footer).
- Tables use `<caption>`, `<th scope="col">`, `role="status"` live counts and labelled controls.

---

## QR code, poster PDFs and previews

Current QR target: `https://subham460.github.io/design-8/pharmacy/` (derived from
`meta.siteUrl` + `meta.recordPath` in `assets/js/data.js`).

Regeneration order (only needed if the URL, phone, licence data or poster design changes):

```bash
# 1. QR code (from the repo root) — writes qr-pharmacy.png and qr-pharmacy.svg
python3 tools/make-qr.py

# 2. Rebuild the pages so they reference the current assets
node tools/build.mjs

# 3. Serve locally, then render previews + PDFs from the live print views
python3 -m http.server 4173 &          # from the repo root
python3 tools/make-poster-assets.py    # writes 2 previews (1588×2246) + 2 PDFs

# 4. Verify the QR decodes everywhere it is printed
python3 - <<'PY'
import pymupdf, zxingcpp
from PIL import Image
for f in ['assets/img/qr-pharmacy.png', 'assets/img/poster-preview.webp', 'assets/img/poster-preview-hi.webp']:
    print(f, [r.text for r in zxingcpp.read_barcodes(Image.open(f))])
for f in ['assets/downloads/awadh-counter-poster-a4.pdf', 'assets/downloads/awadh-counter-poster-hi-a4.pdf']:
    doc = pymupdf.open(f); pix = doc[0].get_pixmap(dpi=150)
    img = Image.frombytes('RGB', [pix.width, pix.height], pix.samples)
    print(f, doc.page_count, [r.text for r in zxingcpp.read_barcodes(img)])
PY
```

Printing manually: open `/poster/` (or `/hi/poster/`), choose A4 portrait, scale **100%**, enable
background graphics, margins none. The toolbar and site header/footer do not print.

---

## Run locally

```bash
# from the repository root
python3 -m http.server 4173
# open http://127.0.0.1:4173/  (redirects to /pharmacy/)
```

The site is plain files; no Node modules are installed for deployment. Node 22+ is only needed for
the generator (`node tools/build.mjs`), Python 3 with Pillow/qrcode for the QR tool, and Playwright
for the poster/preview generator and the QA harness.

---

## QA

The harness lives in `qa/run_qa.py` (with `qa/package.json` for axe-core). It was run against
the built site at `http://127.0.0.1:4173` and then again against the deployed GitHub Pages URL
(`QA_BASE=https://subham460.github.io/design-8`).

**Latest local run: 354 / 354 checks passed. Latest run against the live GitHub Pages site (`https://subham460.github.io/design-8`): 354 / 354 checks passed.** Coverage:

- **Layout & runtime sweep** — 6 pages × 10 viewports (1440×900, 1280×800, 1024×768, 961×800,
  820×1180, 768×1024, 600×900, 390×844, 360×780, 320×680): status 200, no console errors, no page
  errors, no failed requests or ≥400 responses, no horizontal overflow or off-screen elements, one
  `<h1>`, landmarks, skip link, no duplicate IDs, no missing in-page anchors, all images loaded with
  alt text, all three fonts loaded, no cookies and no local/session storage. Plus first-viewport
  licence block check at every width and the redirect checks for `/` and `/hi/`.
- **Content checks (EN + HI)** — licence identity, both pharmacists and registration numbers, photo
  alts, 28 stock rows with 20/6/2 status counts, dates and cadence phrases, indicative notice, exact
  price headers, 20 rows, 40 currency values matching `₹#.##`, DOM cell labels, definitions,
  effective date, poster actions, phone/tel/hours, demo labels and disclosures, canonical and
  `hreflang` triplets, localised title/description, Hindi phrases and untranslated identifiers.
- **Interaction** — filter buttons (counts 28 → 6 → 2 → 20 → 28), stock search, cross-script search
  on the Hindi page, empty states and reset (stock + price), price search narrowing, live-region
  roles, mobile menu open/Escape/link-click/same-page-link close and focus return, desktop nav
  visibility, skip link as first Tab stop with Enter → `#main`, language switch preserving
  `#price-list` in both directions, no JS errors during interaction.
- **axe-core 4.14** (WCAG 2 A/AA, 2.1 A/AA, 2.2 AA + best practice) on all six pages at 1440×900 and
  390×844 — **0 violations**.
- **Reduced motion** — marquee animation `none`, smooth scrolling `auto`.
- **Print** — print emulation on both poster pages and both order pages confirms site chrome and
  toolbar are hidden; live print-to-PDF yields one A4 page for each poster and a clean two-page
  transcript per language with the print-only header/URL/caveat footer.
- **Language switch matrix, order transcript checks, internal link/asset audit** (44 internal
  targets, all 200, all anchors present), no third-party requests, all fonts/images/PDFs/QRs return
  200.
- **QR decoding** (zxing-cpp) from `qr-pharmacy.png`, both WebP previews and both rendered PDFs —
  all decode to `https://subham460.github.io/design-8/pharmacy/`; PDFs are 1 page at 595 × 842 pt.

Re-running the harness:

```bash
# once
pip install playwright pymupdf pillow zxing-cpp qrcode
python3 -m playwright install chromium
npm --prefix qa install

# build + serve, then in another shell
node tools/build.mjs
python3 -m http.server 4173 &
QA_BASE=http://127.0.0.1:4173 python3 qa/run_qa.py            # all suites
QA_BASE=http://127.0.0.1:4173 python3 qa/run_qa.py content functional
```

Suites: `sweep`, `redirects`, `content`, `functional`, `axe`, `print`, `lang`, `order`, `assets`
(default runs all). Results are written to `/tmp/qa-results.json`. Some assertions in the harness
check demo-specific words (dates, counts, Hindi phrases) — update those if the demo data changes.

---

## Deployment

The repository root is the site root. GitHub Pages serves from the `gh-pages` branch (the
`main:gh-pages` mirror), so both branches must be pushed after changes:

```bash
git push origin main
git push origin main:gh-pages
```

`.nojekyll` is present so Pages serves the files as-is. After pushing, check:

```bash
gh api repos/Subham460/design-8/pages --jq '{status, source}'
curl -sI https://subham460.github.io/design-8/pharmacy/ | head -1
```

If the deployment URL changes, update `meta.siteUrl` in `assets/js/data.js`, then regenerate the QR,
previews and PDFs as described above (and update the `hreflang`/canonical URLs that are derived from
it automatically).

---

## Replacing the demo with a real pharmacy

1. Replace every placeholder in `assets/js/data.js`: identity, licences, contacts, pharmacists
   (with real consent dates and photos that the pharmacists have agreed to publish), stock rows
   and prices. Keep ISO dates in the `meta` block and update them each week (the generator formats
   the labels).
2. Replace the two pharmacist photos with real images and update the photo disclosure copy in
   `content/i18n.mjs` (`pharm.photoNote`, `promo.ticks`, footer disclosure) so it no longer calls
   them stock images. Remove the “demo”/“sample”/“fictional” wording only when the data is real,
   and keep the placeholder-status statement for the corrections line accurate.
3. Verify the order transcript against the signed order; `content/order-transcript.mjs` is a
   convenience copy, not a facsimile.
4. Set `meta.siteUrl` to the real deployment URL (with the record path at `meta.recordPath`), then
   run the regeneration order: QR → build → previews/PDFs.
5. Re-run the QA harness and update its demo-specific assertions (counts, dates, wording).

---

## Fonts and licences

- **Inter Variable** — SIL Open Font License 1.1 (`assets/fonts/licenses/Inter-LICENSE.txt`)
- **JetBrains Mono Variable** — SIL Open Font License 1.1 (`assets/fonts/licenses/JetBrainsMono-OFL.txt`)
- **Noto Sans Devanagari Variable** — SIL Open Font License 1.1 (`assets/fonts/licenses/NotoSansDevanagari-OFL.txt`)

All three fonts are self-hosted as WOFF2 in `assets/fonts/` and declared with `@font-face` in
`assets/css/base.css`. Pharmacist photos are licensed stock images used for illustration only;
the QR code and favicon are generated for this project.

---

## Notes and limitations

- The Hindi page’s order summary is an informal reading aid, not an official translation; the
  order text itself is always the verbatim English supplied. Hindi legal wording should be
  reviewed by the pharmacy’s counsel before a real deployment.
- The demo date labels intentionally show December 2026 / January 2027 because those are the ISO
  dates in `data.js`; they are not tied to the current system clock (so the record is reproducible
  and snapshot-testable). Update the ISO dates weekly in real use.
- The transcript’s five-column format table is wider than a phone screen by design (it reproduces
  the order’s table); it scrolls horizontally inside its own labelled, keyboard-focusable region and
  the page body itself never overflows.
- The stock search index includes both English and Hindi names; official medicine names are not
  translated, so Hindi search works with either script.
- GitHub Pages must be enabled for the repository with `gh-pages` as the source; the `main` branch
  always holds the same generated files.

---

*Built as a static site with zero runtime dependencies. Public by design. Login-free. No tracking,
no cookies.*
