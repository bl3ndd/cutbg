---
title: PDF to PNG, with exact pixel sizes for slides, posters and every page format
updated: 2026-11-13
---

### What this page does

It renders every page of a PDF to a PNG, one image per page. PNG is selected by default, with quality on **High**. One page downloads as a single file, and two or more come as `pages.zip` with names like `deck-page-1.png`, `deck-page-2.png`. The panel previews the first six pages.

The same converter can write JPG from the Format menu. For which of the two is smaller on text pages and scans, and the general page-size table for Letter and A4, see the [PDF to JPG guide](/pdf-to-jpg). This page is about when PNG is the right choice and what size you'll actually get.

### Why PNG for slides, diagrams and text

PNG is lossless. Every pixel in the file is exactly what the PDF renderer drew. JPG at quality 92 looks the same at a glance, but it changes pixels along every hard edge, because JPG stores an image as smooth 8 × 8 blocks and sharp edges don't fit that model well.

We measured it on a 16:9 slide with a title, a bar chart and labels. We rendered it with the same engine this page uses (pdf.js in Chromium), then compared each JPG pixel to the exact PNG render:

| Setting | PNG size | JPG size | JPG pixels off by more than 8 levels | Worst pixel |
|---|---|---|---|---|
| Standard | 29 KB | 24 KB | 1.32% | 63 of 255 |
| High | 79 KB | 53 KB | 0.66% | 63 of 255 |
| Max | 148 KB | 100 KB | 0.45% | 63 of 255 |

The changed pixels are exactly where it matters: the edges of letters, chart bars and lines. At normal viewing size you won't notice. You will notice when you:

- **Zoom in or crop part of a page.** Faint halos around text show up.
- **Edit the image.** Recoloring a bar, removing a label, or cutting out a diagram works cleanly only when the flat areas are truly flat.
- **Compress it again later.** Each JPG generation adds more noise. Starting from a PNG means one loss instead of two.
- **Run OCR or a text-recognition step** on the result. Clean edges are easier to read.

The flip side: PNG was larger than JPG at every setting, even on this simple slide. For photos and scanned pages PNG gets much bigger. The PDF to JPG guide has the numbers. If a page is mostly a photo, pick JPG.

### Exact pixel sizes

PDF pages are measured in points (72 per inch). Standard, High and Max render at 1×, 2× and 3× that, so 72, 144 and 216 DPI. The PDF to JPG guide lists US Letter and A4. Here are the other common formats:

| Page | Standard | High | Max |
|---|---|---|---|
| PowerPoint widescreen slide (13.33 × 7.5 in) | 960 × 540 | **1920 × 1080** | 2880 × 1620 |
| Google Slides 16:9 slide (10 × 5.625 in) | 720 × 405 | 1440 × 810 | 2160 × 1215 |
| US Legal | 612 × 1008 | 1224 × 2016 | 1836 × 3024 |
| Tabloid / Ledger (11 × 17 in) | 792 × 1224 | 1584 × 2448 | 2376 × 3672 |
| A3 | 841 × 1190 | 1683 × 2381 | 2525 × 3571 |
| A2 poster | 1190 × 1683 | 2381 × 3367 | 3440 × 4866 (208 DPI) |
| A1 poster | 1683 × 2383 | 3367 × 4767 | 3438 × 4868 (147 DPI) |
| A0 poster | 2383 × 3370 | 3441 × 4865 (104 DPI) | 3441 × 4865 (104 DPI) |
| Arch D drawing (24 × 36 in) | 1728 × 2592 | 3341 × 5011 (139 DPI) | 3341 × 5011 (139 DPI) |

Two things stand out:

- **A PowerPoint slide on High comes out at exactly 1920 × 1080**, full HD. That's a good fit for a video editor, a digital sign or a YouTube frame. Decks exported from Google Slides are smaller pages, so pick Max there to get past 2000 px wide.
- **Big pages hit a ceiling.** Each page is capped at about 16.7 megapixels (and 16,384 px on the long side), because that's the most Safari on iPhone can draw. On large posters and drawings, High and Max give the same image. The rendered image is always complete, never cut off. It just has fewer pixels than the setting promises. For a sharper image of part of a big drawing, the PDF itself zoomed in your reader is the better source.

Pages with a different size or rotation follow the same math: width and height in points × 1, 2 or 3.

### Transparent background? No, it's white

PDFs don't really have a page color. Most readers draw pages on white. This converter does the same, so **every PNG has an opaque white background**, even when the PDF's page has nothing painted on it. That's what you want for documents. A transparent page would show up checkered in image editors, or dark on a dark background.

If you need a logo or a diagram from a PDF on a transparent background:

1. Convert the page here at Max.
2. Cut out just the part you need with [Crop image](/crop-image).
3. Try [Remove background](/remove-background) on the crop. It works best when the object stands out clearly from the white.

For a logo you'll scale up, ask for the original vector file (SVG, EPS or the source PDF) instead. Rendered pixels can't be scaled up cleanly.

### Getting the files to a smaller size

PNG pages of text are usually tens to a few hundred KB, but scans and photos get heavy fast. If an upload form has a size cap:

- Switch the Format menu to JPG and re-convert. It's the same page, much smaller for photos.
- Or convert an individual PNG later with [PNG to JPG](/convert-image).
- To convert only a few pages of a long document, cut them out first with [Split PDF](/split-pdf). This page always converts every page.

### Text in the PNG is just pixels

A PNG of a page isn't searchable or selectable, and links stop working. To quote from it, copy the text from the PDF itself. To put pages back into a PDF, use [Image to PDF](/image-to-pdf). A password-protected PDF can't be opened here at all. Save an unlocked copy from your reader first.
