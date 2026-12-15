# Source notes — Real 777 Labs catalogue

These notes record what was read from the eight supplied PDF scans, how duplicates were merged, how the published images were prepared, and what remains uncertain. They describe the research behind the site; they are not product instructions or medical advice.

## 1. Reference files

All eight PDFs were read from `G:\real777lab.com`. Each is a single-page CamScanner file. The scan JPEG embedded in each PDF was extracted directly and used instead of the pre-existing `tmp/pdfs/product-*.png` renders. The PDFs and temporary files are excluded from the public repository.

| Code | PDF file | Embedded image (px) | What it shows | Role |
| --- | --- | --- | --- | --- |
| A | `CamScanner 12-14-2026 22.45 (1).pdf` | 3016 × 1813 | EQUI landscape poster: cartons and ampoules across the upper area, fire backdrop, claim icons at the bottom | **Primary EQUI packaging crop** and home hero |
| B | `CamScanner 12-14-2026 22.45.pdf` | 3074 × 1424 | PRO close-up of carton artwork | Working reference only; composition is cropped at its edges and lower vials are cut; not used |
| C | `CamScanner 12-14-2026 22.46.pdf` | 1080 × 1080 | PRO square black/gold promotional poster with boxes and vials in the middle | Working reference only; not used in final images |
| D | `CamScanner 12-14-2026 23.30.pdf` | 1965 × 3000 | DECA red poster with cartons and ampoules | **DECA source** |
| E | `CamScanner 12-14-2026 23.31.pdf` | 2722 × 3000 | PRO blue/white poster; highest-resolution view of the cartons | **PRO source** |
| F | `CamScanner 12-14-2026 23.33.pdf` | 1877 × 3000 | ENAN 250 orange/fire poster | **ENAN source** |
| G | `CamScanner 12-14-2026 23.34.pdf` | 1981 × 3000 | WIN red/blue poster | **WIN source** |
| H | `CamScanner 12-14-2026 23.36.pdf` | 2896 × 3000 | EQUI gold/black portrait poster | Second EQUI view, used to cross-check the label |

## 2. Products after merging duplicate views

Eight scans resolve to five distinct trade names. Duplicate views were not published as separate products.

| Trade name | Compound printed on pack | Stated concentration | Stated pack format | Source views merged |
| --- | --- | --- | --- | --- |
| Real / PRO | Testosterone Propionate | 100 mg/ml | 10 Ampoules × 1 ml | B, C, E → E used for image |
| Real / ENAN 250 | Testosterone Enanthate | 250 mg/ml | 10 Ampoules × 1 ml | F only |
| Real / DECA | Nandrolone Decanoate | 250 mg/ml | 10 Ampoules × 1 ml | D only |
| Real / WIN | Stanozolol | 50 mg/ml | 10 Ampoules × 1 ml | G only |
| Real / EQUI | Boldenone Undecylenate | 250 mg/ml | 10 Ampoules × 1 ml | A, H → A used for image |

The site displays these values as stated pack text (e.g. `10 ampoules × 1 ml`) and does not present them as dosing or wellness information. The packaging describes the products as injections for intramuscular use only; that instruction is deliberately not repeated in the catalogue copy because it could be read as usage guidance. No dosage, schedule, cycle, injection or treatment information is published.

## 3. Published images

Only cropping, proportional resizing (never upscaling, never stretching) and WebP compression were applied to the embedded scan JPEGs. No text was painted out, no object was redrawn, no watermark was removed, and no generated or stock image was substituted. Crops are rectangular; anything cut at a crop edge is cut, not reconstructed.

Coordinates below are in pixels of the original embedded JPEG: `(left, top, right, bottom)`, with right and bottom exclusive.

| Product | Source | Crop | Native crop | Card WebP | Detail WebP | What the crop retains / excludes |
| --- | --- | --- | --- | --- | --- | --- |
| Real / PRO | E | `(0, 1258, 1260, 2310)` | 1260 × 1052 | 800 × 668, 42.7 KB | 1260 × 1052, 77.1 KB | Main carton front with trade name, 100 mg/ml, ampoule count and compound; part of an ampoule at right. Excludes poster slogans and the side carton. The right edge cuts a vial and carton edge because that is where the crop ends. |
| Real / ENAN 250 | F | `(0, 1310, 1877, 2090)` | 1877 × 780 | 800 × 332, 61.0 KB | 1600 × 665, 150.1 KB | Both cartons, vials and tabletop band. Excludes poster heading and lower claim icons. |
| Real / DECA | D | `(0, 1290, 1965, 2140)` | 1965 × 850 | 800 × 346, 50.5 KB | 1600 × 692, 120.9 KB | Cartons, ampoules and red surface. Excludes upper poster slogan and lower icons. |
| Real / WIN | G | `(955, 1770, 1981, 2545)` | 1026 × 775 | 800 × 604, 54.7 KB | 1026 × 775, 80.4 KB | Right-hand carton side showing the full product label and Stanozolol 50 mg/ml. Excludes most poster colour and claim icons. |
| Real / EQUI | A | `(0, 0, 3016, 1010)` | 3016 × 1010 | 800 × 268, 46.3 KB | 2240 × 750, 184.8 KB | Landscape packaging band with cartons, ampoules and some warm backdrop at left. Excludes lower claim icons. Also used, at detail size, as the home-page hero. |

Total optimized image payload is under 1 MB for all ten WebP files. The repository contains only these WebPs and the footer flag, not the source PDFs or raw scan JPEGs.

## 4. Label observations and ambiguities

These were observed during review and were either cross-checked or deliberately left out of the published facts.

### 4.1 Real / PRO (B, C, E)

- Legible across the main carton views: `Real / PRO`, `Real 777 Labs`, `100 mg/ml`, `10 Ampoules × 1 ml`, `For Intramuscular Injection only`, `Testosterone Propionate Injection USP 100 mg`.
- **Batch conflict:** E and B print a batch resembling `EJPHF42201` with Mfg `05/25` and Exp `04/30`. C prints a different batch resembling `BDHP42801` with Mfg `05/26` and Exp `04/30`. This may be a mock-up difference between poster files. Batch and dates were excluded from the site; the brand should confirm which artwork is production-ready.
- B and C contain fine print on the side label behind or beside the vials that is blurred, repeated or nonsensical in places. Only the clearly legible main label text was used.
- C also carries a different poster composition and different slogans from E. Neither poster slogan is used.

### 4.2 Real / ENAN 250 (F)

- Main carton and side carton agree on trade name, compound, strength and pack count.
- Printed batch is blurry in the scan and cannot be transcribed confidently. Batch, manufacture and expiry dates are excluded.
- Some ampoule microtext is softened by reflection. Fine print on the side panel contains storage, dosage and quality claims; it was not reused.
- A website print on the boxes varies slightly between scans; it was not used as contact information.

### 4.3 Real / DECA (D)

- Main and side carton agree: `Real / DECA`, `Nandrolone Decanoate Injection USP`, `250 mg/ml`, `10 Ampoules × 1 ml`, `Nandrolone Decanoate USP 250 mg`.
- **Artwork vs stated count:** the artwork visibly shows four ampoules while the carton text states 10 ampoules. The site publishes only the stated packaging text (`10 ampoules × 1 ml`).
- Printed batch is not clear enough to transcribe confidently; excluded with the dates.
- Side panel contains extra garbled line(s) under the trade name and fine print with storage, warning, dosage and quality claims; these were not reused.

### 4.4 Real / WIN (G)

- Carton panels agree on `Real / WIN`, `Real 777 Labs`, `Stanozolol`, `50 mg/ml`, `10 Ampoules × 1 ml`.
- **Internal ingredient-base discrepancy:** the front carton reads `Oil Base q.s.` while the right-hand label reads `Water Base q.s.` for `Stanozolol Injection USP 50 mg`. Because the artwork contradicts itself, base/excipient information was excluded from the published facts. This needs confirmation from the brand before any label reprint.
- Fine print includes dosage, storage and quality/GMP statements; these are label/poster wording, not independently verified facts, and were not reused.
- Printed batch is partially garbled; batch and dates are excluded.
- The artwork shows roughly five ampoules, whereas the stated text is 10; the site publishes only the stated pack text.

### 4.5 Real / EQUI (A, H)

- Both posters show the same main facts: `Real / EQUI`, `Real 777 Labs`, `Boldenone Undecylenate USP`, `250 mg/ml`, `10 Ampoules × 1 ml`.
- Small print on the side carton is partly obscured by ampoules/reflections and is not wholly legible. The published fields rely only on the clear main text.
- A printed batch and dates appear in the artwork; they were not fully cross-verified and are excluded from the site.

### 4.6 Cross-cutting exclusions and artwork issues

- **Promotional/poster claims** about muscle, strength, recovery, hormonal balance, results or similar outcomes were treated as artwork copy, not established facts, and none appear on the site.
- **Quality and manufacturing marks** (for example `GMP`, laboratory/quality statements and flag graphics with “Made in Canada” prints on the packs) appear in or near the scan artwork. They were not published as certifications or approvals. `USP` appears as part of compound names printed on the labels; the site repeats `USP` only where it is part of the compound name shown in the spec table/imagery and does not present it as a brand certification or endorsement.
- **QR codes** on the boxes are visible in retained packaging images but are not linked, decoded, described as an authenticity service or turned into any feature.
- **Website/contact prints** on the boxes were not used. No phone, email or address was supplied, and none was invented. `siteConfig.contact` is empty and the footer hides those fields.
- **Batch and expiry information** on scans is not generalized to other units and is not part of the structured product data.

## 5. Brand assets and client-supplied copy

- **Logo:** the scans are not clean logo artwork. The packaging artwork is low/uneven resolution, has perspective distortion and contains surrounding claims, so no scan artwork was lifted as an official logo. The site uses a plain text wordmark, `Real 777 Labs`, with a simple gold rule. If an official logo is available, supply a vector SVG or high-resolution PNG with transparent background; replace the wordmark in `src/components/Header.tsx`/`Footer.tsx` and the favicon as appropriate.
- **Photography:** the supplied packaging views are CamScanner scans of promotional posters. Higher-quality original product photography would improve close-up sharpness on the print and on high-density screens, particularly the PRO side label and fine text behind vials on all packs.
- **About copy and footer origin (client instruction, 15 December 2026):** the client asked that the About section describe Real 777 Labs simply as a pharmaceutical manufacturing brand based in Canada, add a Canadian flag and `Made in Canada` to the footer, and remove the medical disclaimer everywhere. Those changes are implemented in `siteConfig.brandAbout`, the footer origin, and `public/images/canada-flag.svg`. The statement is the client's own brand copy and is not inferred from batch/flag prints in the PDFs.
- **Disclaimer:** the earlier draft footer included `Product information is provided for reference and is not medical advice.`; it was removed at the client's request and is no longer present in the code. This differs from the initial brief and is recorded here so the change is traceable.
- **Footer flag file:** `public/images/canada-flag.svg` was downloaded from Wikimedia Commons, `Flag of Canada (Pantone).svg` (public domain). It renders beside the footer label and is decorative (`aria-hidden`, empty `alt`) because the adjacent text already states `Made in Canada`.

### 5.1 Product verification preview (client request, 15 December 2026)

The client asked for a product-verification page and menu item for an internal test. The page at `/verify` and the **Verify Product** navigation links are implemented as an interface preview only. Any non-empty code shows an approved visual state so the layout and result state can be reviewed.

This is not a live authenticity check. The page clearly says **Preview mode** in the introduction and in the result, states that results are illustrative, and includes a `noindex` robots tag. It does not send or store codes. The approved state is local-only and must not be used in production until a server-side registry of real product codes is connected, unknown codes return an unverified result, and the preview notices are removed at the same time. This limitation is intentional and should not be quietly removed.



1. Which PRO artwork is current: the E/B batch and dates or the C batch and dates, and which side-panel copy is final.
2. Whether Real / WIN is oil-based or water-based; the front and side carton text currently disagree.
3. Final label copy for the blurred side panels on ENAN, DECA and EQUI, if those details are ever to appear on the site.
4. Whether an official vector logo exists.
5. Real contact details, if and when they should be shown; add them in `src/config/site.ts`.
6. Higher-resolution original packaging photography, if available.

## 7. Verification performed on the local production build

The production build was served locally and exercised in real Chrome via Playwright at 360 × 800, 390 × 844, 768 × 1024 and 1440 × 1000. The following passed at every width:

- Home page, all five product pages (direct navigation and reload), the verification preview, and both not-found variants.
- All content images loaded; no image stretched (packaging cards use `object-fit: contain`, detail/hero images use intrinsic ratio).
- No horizontal overflow, clipped text or out-of-viewport text.
- Header products/about navigation, hero View Products button, card click, back-to-products link and not-found buttons.
- Mobile menu opens, closes via button, closes with Escape and returns focus to the menu button, closes on link selection and scrolls to the target section; desktop menu button is hidden and inline nav is visible.
- Keyboard first Tab reaches the skip link.
- Hover on the primary button changes its background colour.
- The About statement, footer `Made in Canada` label, Canadian flag image and removal of the disclaimer were confirmed.
- The verification page shows the preview notice, blocks an empty code, shows the approved preview result for an entered code, displays the entered code, focuses the result heading, and resets to a focused empty form.
- No console errors, page errors, failed requests or 4xx/5xx responses.
- HTTP direct requests to `/`, each product path and an unknown path returned the app shell with status 200, confirming the SPA fallback used by Vercel rewrites.
