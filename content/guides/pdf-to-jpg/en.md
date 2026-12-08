---
title: PDF to JPG, with the resolution behind each quality setting
updated: 2026-11-13
---

### What you get

Every page of the PDF is rendered to an image, either JPG or PNG. One page downloads as a single image. Two or more come back as `pages.zip`, with files named after your PDF: `report-page-1.jpg`, `report-page-2.jpg`, and so on. The result panel previews the first six pages, so you can check before you download.

This turns **whole pages** into pictures, text, images and all. It doesn't pull out the photos embedded inside a PDF at their original resolution.

### What "Standard", "High" and "Max" mean

PDF pages are measured in points, 72 to the inch. The quality setting multiplies that, so each level is a fixed DPI:

| Setting | DPI | US Letter page | A4 page |
|---|---|---|---|
| Standard | 72 | 612 × 792 px | 595 × 841 px |
| **High** (default) | 144 | 1224 × 1584 px | 1190 × 1683 px |
| Max | 216 | 1836 × 2376 px | 1785 × 2525 px |

Which to pick:

- **Standard (72 DPI):** thumbnails, a preview in a chat or a slide, or a quick look at a page on a phone. Small text gets blurry.
- **High (144 DPI):** the everyday choice. Body text reads cleanly at full screen, and it's good for upload forms that want "a photo of the document" and for pasting a page into a presentation.
- **Max (216 DPI):** zooming in on fine print, tables and drawings, cropping out just part of a page, or printing at home at a reasonable size.

There's no 300 DPI option. For professional printing, send the PDF itself. It prints sharper than any image made from it.

Changing the format or quality re-renders the whole document straight away.

### JPG or PNG?

JPGs are saved at quality 92, a high setting where compression artifacts are hard to spot. PNG is lossless. Neither keeps transparency: both get the white page background a PDF reader shows.

We measured both formats on two kinds of page, in Chromium using the same rendering code as this page. One was a dense page of typed text, the other a 300 DPI office-style scan, both US Letter:

| Setting | Text page: JPG | Text page: PNG | Scanned page: JPG | Scanned page: PNG |
|---|---|---|---|---|
| Standard | 196 KB | 209 KB | 163 KB | 835 KB |
| High | 532 KB | 537 KB | 561 KB | 3.1 MB |
| Max | 970 KB | 932 KB | 1.4 MB | 6.9 MB |

The takeaway:

- For **scans and photo pages**, JPG is 4 to 6 times smaller at no visible cost. Use JPG.
- For **text, charts and screenshots of slides**, the sizes are close, and PNG keeps letter edges perfectly crisp. Pick PNG if you'll edit or zoom into the image. [PDF to PNG](/pdf-to-png) is the same converter with PNG output.
- Most upload forms that ask for "JPG only" accept a High JPG. If yours caps file size, compare against the table above. A single-page High JPG of a normal document is usually well under 1 MB.

### Converting only some pages

The tool always converts every page. For one page out of a long document, first cut it out with [Split PDF](/split-pdf) (use *Extract pages*, type the page number), then convert that small file. It's faster too, since a 200-page document at Max can take a while in a browser, especially on a phone.

### Getting a clean result

- **Blurry text in the image?** Switch to Max, or check whether the PDF was a low-resolution scan to begin with. Rendering can't add detail that isn't there.
- **Image is sideways?** The page has the same rotation it shows in your PDF reader. Fix the PDF with [Rotate PDF](/rotate-pdf) first, or rotate the image afterwards with [Rotate image](/rotate-image).
- **"Page N could not be rendered."** Browsers cap image size (about 16.7 megapixels on iPhone). Oversized pages like posters, maps and CAD drawings are scaled down to fit automatically. If one still fails, the device ran out of memory. Try a lower setting or a computer.
- **Password-protected PDF?** It can't be opened here. Open it with the password in your reader, save an unlocked copy with Print → Save as PDF, and convert that.
- **Missing fonts or odd characters?** The renderer ships with standard fonts and Asian character maps, so documents in Chinese, Japanese or Korean render properly even when the fonts aren't embedded.

### On a phone

On iPhone, downloads land in Files → Downloads. Tap a ZIP there to unpack it, then share the images to Photos if you want them in your library. On Android, everything goes to Downloads.

### Going the other way

Changed the images and need a PDF again? [JPG to PDF](/jpg-to-pdf) puts them back together, one image per page. To make a scan-heavy PDF smaller without converting it, use [Compress PDF](/compress-pdf).
