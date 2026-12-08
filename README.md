# What's new — Studio editor upgrade

**Upload ALL files in this folder to your repo root (replace the old ones).** New files: `editor-addon.js`, `graphics-pack.js`, `tpl-pack.js`, `tpl-pack2.js`.

## New left rail
- **Templates** – search, category chips (Astro, Review, Promo, Guide…), pick a colour theme, hover a card for *Add* / *Replace*. 38 new designs (daily tarot, stacked reviews, phone reviews, service card, free guide, moon & tithi, lucky number, mantra, consultation booking, do & don't, this-or-that, love match, announcement, dark showcase, mood board, bold doodle title, happy birthday, search-bar post, sun quote, save-the-date calendar, blue hook, photo collage, event launch, auspicious timings, maroon services, scrapbook, gradient quote, huge title, minimal journal, folder contents, plus a CTA set: follow page, follow dark, WhatsApp booking, save & share, book in 3 steps, limited slots).
- **Elements** – section rows with *See all*, search, recently-used, drag & drop onto the canvas. **~110 new graphics**: 3D stickers, emoji characters, tarot/astro art, Assam & festival (japi, gamosa border, dhol, tea, rangoli, marigold garland…), frames, 13 full-page patterns, doodles, social badges.
- **Text** – heading/subheading/body, 14 ready-made text styles, font browser (+8 new Latin fonts).
- **Uploads** – your images, drag/drop or Ctrl+V paste.
- **Background** – colours, gradients, patterns, photo background, "apply to all slides".
- **Brand** – brand colours, logo, brand fonts, {{handle}} / {{phone}}.
- **Tools** – shapes, QR code generator, grid & margins overlay, Present.

## New editing features
- **Resize** (header): Post 4:5, Square, Story 9:16, Pinterest, Landscape, Facebook, A4 or custom height; all slides adapt, with Undo.
- **Rotate** any element (↻ handle, Shift = 15° steps, or type an angle).
- **Floating mini-toolbar**, **right-click menu**, **Layers tab** (show/hide, lock, reorder), **Quick colours** strip.
- **Present** mode, Ctrl+scroll zoom with % display, Ctrl+D duplicate, Ctrl+[ ] layer order, "Saved" indicator.

Older documentation follows.

---

# Rashifal-template
---
## Backup / import fix
Project ▸ Export now stores which set the project belongs to (weekly, monthly, transit, nakshatra, carousel) and the slide labels. Project ▸ Import accepts any number of slides (older exports are recognised automatically), switches to the right set, and shows a clear message if a file can't be read. Note: a browser only keeps its own work — to see a design in another browser, export in the first and import in the second.

---

## v2 — Cover Studio, Noto Serif Bengali, UI polish

**Cover Studio** (header button `✦ Cover`, or the *Cover* tool in the left rail)
- One dialog for the **front page** of both **সাপ্তাহিক (weekly)** and **মাহেকীয়া (monthly)** rashifal. The type switch changes the wording, the date label (`২ নৱেম্বৰৰ পৰা ৮ নৱেম্বৰলৈ` / `ডিচেম্বৰ ২০২৬`) and the headline automatically.
- 6 designs × 5 colour palettes, live preview: Cosmic Gold, Parchment Cosmos, Parchment Light, Royal Mandala, Sunrise, Minimal Editorial.
- Upload your photo: a transparent PNG becomes a cut-out; a normal photo gets a gold arch frame.
- **Insert as front page**, **Replace this slide**, or **⬇ PNG** (1080×1350). Everything stays editable in the normal editor, and re-opening Cover Studio on a cover slide edits it again.
- `cover-samples/` contains ready-made weekly and monthly covers for every design.

**Font**: Noto Serif Bengali is the default Assamese font everywhere. It is bundled in `fonts/` (weights 400–900), so it works offline and exports identically.

**UI polish**: indigo + gold header, visible keyboard focus, 44px touch targets on touch screens, aria labels on icon-only buttons, live status regions, skip link, reduced-motion support, and no horizontal scroll on phones.

Files added: `cover-addon.js`, `polish-addon.js`, `fonts.css`, `fonts/`, `cover-samples/`.

### v2.1 — Uniform text size (bulk paste fix)
Section text (প্ৰেম / কৰ্মজীৱন / শিক্ষা …) shrinks to fit its box, so after a bulk paste every rashi ended up with a different size.
`uniform-addon.js` now gives the same section the **same size on every page** — the largest size at which the longest text still fits.
After a bulk paste a message names the rashi with the longest text, so you can shorten it to make everything bigger.
Header button **Aa Uniform** turns this on/off.

### v2.2 — More graphics
New vector graphics in every cover design: temple silhouettes, lotus, ornate gold corners, Assamese gamosa border bands, bokeh glitter, constellations, shooting stars, orbit rings, soft clouds and hills.
Cover Studio → **Graphics: Rich / Clean** switches them on or off.

### v2.3 — Uniform size fix
One rashi with a very long text used to shrink the same section on **every** page to the minimum size. Now pages whose text is much longer than the rest keep their own smaller size, and all other pages share one normal size. A message names the long pages after a bulk paste. A box whose size you set by hand keeps it.

## v2.4 — Graha Gochar fixes
- Transit/Nakshatra export: the thick grey box around the cards was the card drop-shadow; cards now use a flat offset underlay (exports identically everywhere). Body text starts larger (28 px, still shrink-to-fit). Existing saved projects: Project → "Rebuild all designs (keeps text)".
- Bulk import is now set-aware: skips the cover, accepts `প্ৰভাৱ / সুযোগ / সাৱধানতা` (transit), `সাধাৰণ ফল / সুযোগ / উপায়` (nakshatra) and `প্ৰেম / কৰ্মজীৱন / শিক্ষা`; rashi by name, English name or number 1–12. First line `গ্ৰহ: কেতু গ্ৰহৰ গোচৰ` sets the tag on every page.
- New `sync-addon.js`: editing the graha tag on any page updates all rashi pages (Auto-sync on/off button), and "⟳ Apply to all" copies a selected shared text (tag, cover subtitle, week…) to every slide.

## v2.5 — Unslop pass
Editor chrome now uses a warm graphite ramp with one saffron-red accent (`unslop.css`), solid header, sentence-case section labels, plain header button labels (`unslop-addon.js`). Weekly page template: emoji removed from card headings, footer and tag; hard shadows removed. Rebuild saved projects to pick up the page changes.

## v2.6 — Full UX pass
Phone touch targets 44px, aria-labels on dynamic panel controls, remaining purple/gold chrome replaced with the graphite + saffron-red tokens (polish-addon.js, unslop.css). Audit: no horizontal overflow at 390px, no JS errors.

## v2.7 — Premium Visual Asset Pack
`assets/pack/` holds artwork cut from your pack: 9 portrait backgrounds (from board 3, upscaled to 1080x1350), 12 zodiac badges, 9 graha, and 15 ornaments/symbols with transparent backgrounds (frames, dividers, om, lotus, diya, kalash…).
- New left-rail panel **Pack**: click a background to apply it to this page (or all slides), click anything else to add it as a movable image; "Use pack zodiac badges on all 12 rashi pages" swaps the rashi art on weekly/monthly/transit/nakshatra pages.
- Cover Studio: new style **Premium Artwork** with a 9-artwork picker; the title, subtitle, date and handle stay editable text.
- Images load from the `assets/pack/` folder, so open the app from GitHub Pages or a local server (not by double-clicking index.html) for export to work.
- The pack's own embedded text was not used; all text is real, editable Assamese text.

## v2.8 — Expanded Visual Asset Pack
Added to `assets/pack/`: 12 more backgrounds (4 covers + 8 panels, now 21 in total), an alternate set of 11 zodiac badges (the pack's Aquarius slot is a scorpion, so it was left out), and 34 transparent cut-outs (`x-*.png`): zodiac wheel, sun, planets, ribbons, nameplates, dividers, corners, mandala, lotus, diya, temple, crystal ball and more. All appear in the **Pack** panel; every new background is also available in Cover Studio → Premium Artwork. The new backgrounds are upscaled from small originals (about 280 px wide), so they are soft; best for backgrounds under text.

## v2.9 — Faster export
Export no longer clones the whole editor page for every slide (the Pack and Templates panels made that very slow). A 12-page export dropped from about 12 s to about 2.6 s in testing; the output is pixel-identical.
