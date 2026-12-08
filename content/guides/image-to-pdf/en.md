---
title: Mixed formats and iPhone photos in one PDF
updated: 2026-11-13
---

### Any image your browser can open

This page builds one PDF with one image per page, like [JPG to PDF](/jpg-to-pdf). The difference is what it accepts. You can drop **HEIC, WebP, GIF, BMP, AVIF, PNG and JPG together** in the same batch, and every file is converted to something a PDF can hold without you converting anything first.

Here's how each format is handled:

| You add | What goes into the PDF | Quality |
|---|---|---|
| JPG | The original file, unchanged | Identical to the source |
| PNG | The same pixels, re-packed losslessly | Identical, transparency kept |
| HEIC / HEIF (iPhone) | Decoded on your device, then JPG or PNG (see below) | Visually the same |
| WebP, GIF, BMP, AVIF and others | Converted to PNG first | Lossless from what the browser decodes |

A few limits come with converting: **GIFs** contribute only their first frame. **Animated WebP** behaves the same way. A file your browser can't decode at all (a RAW camera file, a PSD, a TIFF in most browsers) stops the build with an error instead of leaving a blank page. Take that file out, or convert it with [Convert image](/convert-image) first.

### iPhone photos (HEIC) straight to PDF

iPhones save photos as HEIC by default, and most PDF tools refuse them or ask you to convert them to JPG first. Here you can drop them as they are:

- **In Chrome, Edge and Firefox**, which can't read HEIC, the page decodes each photo with a built-in decoder and turns it into a high-quality JPG (quality 92) before building the PDF. It also reads the newer HDR-style HEIC files that iOS 18 and later produce.
- **In Safari**, which reads HEIC natively, the photo is converted to a lossless PNG instead. The pages look the same, but the PDF can come out noticeably bigger than in Chrome.
- **Very large frames get scaled down.** Browsers cap canvas size, and on iPhone the limit is about 16.7 megapixels. A 48 MP photo from a recent iPhone gets reduced to roughly 16.7 MP (about 4,700 × 3,500 px). That's still far more detail than an A4 page needs.

Either way, expect the PDF to be larger than the HEIC files you started with. HEIC is a very efficient format, and PDF can't store it directly. If size matters, see the last section.

Converting dozens of HEIC files takes a moment, since each one is decoded in turn so a phone doesn't run out of memory. Large batches go fine; they just aren't instant.

### Choosing a page size

| Setting | Result |
|---|---|
| **A4** (default) | Every page is A4. The image is fitted inside 0.5″ margins and centered |
| **US Letter** | The same, on 8.5 × 11 in pages |
| **Same as image** | Each page takes the shape of its own image, with no margins |

When you mix sources, this choice matters more than usual. A batch of tall phone photos, wide screenshots and square PNGs on **A4 or Letter** gives a tidy document where every page is the same size. Wide images automatically get a landscape page, so they aren't shrunk.

With **Same as image**, each page keeps its image's proportions, so the PDF reads like a photo album, and pages differ in size when your images do. The page is sized as if the image were shown at 96 DPI. A 4032 × 3024 iPhone photo makes a page of 42 × 31.5 inches. That's fine on screen, but use A4 or Letter if anyone will print it.

Transparent PNGs and logos have their transparency kept, so they show the white of the page behind them in any viewer.

### Order and rotation

Pages follow the order of your selection, and a new selection replaces the previous one rather than adding to it. There's no reorder screen, so name the files `01`, `02`, `03`… and select them sorted by name.

Sideways phone photos are turned upright using their orientation flag. If one page still comes out sideways, fix it in the finished file with [Rotate PDF](/rotate-pdf).

### On a phone

The page works the same in iOS Safari and Android Chrome. Pick photos straight from Photos or Files, and the finished PDF goes to Downloads. If a very large batch fails on a phone, build it in two or three parts and join them with [Merge PDF](/merge-pdf).

### Keeping the PDF small

The PDF is about the size of the images in it, after conversion. To keep it email-friendly:

1. **Shrink the photos first** with [Compress image](/compress-image), say to 2000 px on the long side. That's plenty for a page.
2. **Or compress the finished PDF** with [Compress PDF](/compress-pdf). It re-renders every page as a JPEG, which works well for photo-only PDFs like this one.

If you only need the photos as JPG files and not as a PDF, [HEIC to JPG](/heic-to-jpg) is the quicker route.
