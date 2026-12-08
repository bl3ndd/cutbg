---
title: Turn scans, receipts and document photos into one PDF
updated: 2026-11-13
---

### What this tool is for

The usual job: you've photographed or scanned a few pages, like a signed form, receipts for an expense report, or the pages of an ID or certificate, and someone wants **one PDF**. Pick the JPG or PNG files, and each one becomes a page in a single PDF that downloads as `images.pdf`.

### Steps

1. Click **Choose images** and select all the pages at once (Ctrl/Cmd-click or Shift-click), or drag them into the box.
2. Check the line under the button: it says how many images were picked, one page each.
3. Pick a page size (see below). The PDF rebuilds every time you change it.
4. Download, then open the PDF and flip through it before you send it.

### Getting the page order right

Pages appear **in the order the browser hands over the files**. There's no drag-to-reorder screen, so set up the order before you pick the files:

- **Name the files with leading zeros**, like `01.jpg`, `02.jpg` … `10.jpg`. Without the zeros, `10.jpg` can sort before `2.jpg`.
- **Select them in a folder sorted by name**, then select them all at once.
- **Check the result.** If one page is out of place, it's usually faster to fix the name and pick the files again than to edit the PDF afterwards.
- **Forgot a page?** Pick the full set again. A new selection replaces the old one, it doesn't add to it.

To join this PDF with another PDF (for example, a cover letter plus scanned attachments), make this one first, then combine the two with [Merge PDF](/merge-pdf).

### Page size: A4, Letter or "Same as image"

| Option | Page | Where the image goes |
|---|---|---|
| **A4** (default) | 210 × 297 mm | Fitted inside 0.5″ (12.7 mm) margins, centered, aspect ratio kept |
| **US Letter** | 8.5 × 11 in | Same, on Letter paper |
| **Same as image** | Exactly the image's shape | Fills the page edge to edge, no margins |

With A4 and Letter, the page turns **landscape on its own** when the image is wider than it is tall, so a sideways receipt or a wide spreadsheet photo isn't shrunk onto a tall page.

Use **A4/Letter** when the PDF may get printed or the recipient expects normal pages. Every page comes out the same size, whatever the photos looked like. Use **Same as image** for neatly cropped scans where you don't want white borders. The page is sized as if the image were shown at 96 DPI, so a 1240 × 1754 px scan becomes a 12.9 × 18.3 in page. That's fine on screen, and "fit to page" handles it when printing.

### Quality and file size

JPGs are **put into the PDF as-is**, byte for byte, with no re-compression. Two things follow from that:

- **Pages look exactly as sharp as your photos.** There's no extra blur or JPEG artifacts.
- **The PDF weighs about as much as all your images combined.** Ten 3 MB phone photos make a PDF of roughly 30 MB. That's too big for a lot of upload forms, and it's over the 25 MB attachment limit of personal Gmail.

To get a smaller PDF, either shrink the photos first with [Compress image](/compress-image) (a document photo at 1600 px on the long side is usually still readable), or make the PDF and then run it through [Compress PDF](/compress-pdf), which re-renders every page at a lower resolution.

PNG files are re-packed losslessly, so they can come out bigger or smaller than the original PNG, but they never lose quality.

### Photos taken sideways

Phones often save a photo sideways in the file, with a flag that tells viewers to rotate it. The tool reads that flag (EXIF orientation) on JPGs and turns the page to match, still without re-encoding. If a page still comes out sideways, the photo itself was taken sideways. Rotate the image with [Rotate image](/rotate-image) and build the PDF again, or rotate the finished file with [Rotate PDF](/rotate-pdf).

### Tips for photographed documents

- **Crop to the paper.** A table, a hand or a shadow around the page wastes space and looks sloppy when printed. [Crop image](/crop-image) takes a few seconds per page.
- **Shoot straight from above** in even light. The tool doesn't straighten pages or fix perspective.
- **The text won't be searchable.** This makes an image-only PDF, with no OCR. If the recipient needs to copy text out of it, that's a separate tool.

### Not just JPG?

The file picker shows JPG and PNG. For WebP, GIF, iPhone HEIC photos, or a mix of formats in one PDF, use [Image to PDF](/image-to-pdf). It runs on the same engine but accepts any image your browser can open.
