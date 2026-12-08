---
title: How this PDF compressor works, and when it can't help
updated: 2026-11-13
---

### What actually happens to your file

Most PDF compressors try to squeeze the images inside a PDF and leave the rest alone. This one works differently, and it's worth knowing before you send the result to anyone:

1. Each page is drawn ("rendered") to a picture at a resolution set by the level you pick.
2. That picture is saved as a JPEG.
3. A new PDF is built with one JPEG per page, at the exact page size of the original.

So the output is a PDF of **page images**. On a scanned document that's no loss at all, since the pages were images already. On a document typed in Word or exported from Google Docs, it changes what the file is: the text turns into pixels.

### The four levels in numbers

PDF pages are measured in points (72 per inch), so a render scale maps straight to DPI.

| Level | Render resolution | JPEG quality | Good for |
|---|---|---|---|
| Less (better quality) | 144 DPI | 82 | Scans you may print again, small print, drawings |
| **Recommended** (default) | 108 DPI | 65 | Reading on screen, email, upload portals |
| More | 86 DPI | 50 | Getting under a strict size limit |
| Extreme | 72 DPI | 40 | A last resort. Small text gets hard to read |

Change the level and the file is compressed again right away, so you can try them all and keep the smallest one that still reads well. Zoom to 100% and check the smallest text on the page, like footnotes, stamps and table figures. That's where low levels fall apart first.

### What sizes to expect

We measured it on a test file built to look like a typical office scan: 5 US Letter pages scanned at 300 DPI on off-white paper, saved as JPEG, **10.0 MB** in total. We ran it through the same code this page uses, in Chromium:

| Level | Result | Saved |
|---|---|---|
| Less | 1.81 MB | −82% |
| Recommended | 0.87 MB | −91% |
| More | 0.53 MB | −95% |
| Extreme | 0.29 MB | −97% |

So the result works out to roughly 60 to 380 KB per page, depending on the level. Pages with photos or a lot of grain land at the high end of each range, and clean black-on-white pages at the low end. Your own numbers will differ, but scans usually shrink by several times.

The same test on a 5-page **text-only** PDF (6 KB) gave the opposite result. The output was 0.46 to 2.1 MB, a hundred times *bigger*, because a picture of a page weighs far more than the few characters that describe it.

### "This PDF is already compact"

If the compressed file comes out the same size or bigger than the original, you get this message instead of a download. It almost always means the PDF is text-based, or was already compressed well. Things that won't help:

- **A stronger level.** If Extreme didn't beat the original, nothing here will.
- **Running it twice.** A second pass re-renders a picture of a picture. It loses quality and saves little.

What does work for a text-heavy PDF that's still too big:

- **Re-export it from the app that made it.** Word, Pages and Google Docs all export PDFs. A big text PDF usually has huge photos embedded, so shrink those first with [Compress image](/compress-image) and export again.
- **On a Mac, Preview's own filter:** File → Export → Quartz Filter → *Reduce File Size*. Apple warns the result may be lower quality than the original, so check the images.
- **Split it.** If the problem is an attachment limit (personal Gmail allows 25 MB), sending two halves made with [Split PDF](/split-pdf) is often easier.

### What you lose in the compressed file

The download shows a warning about this, and here's the full list:

- **Text can't be selected, searched or copied.** Ctrl+F finds nothing, and screen readers have nothing to read.
- **Links stop working**, both web links and "go to page" links in the table of contents.
- **Form fields get flattened.** Whatever was typed into them stays visible, but you can't edit them anymore.
- **Bookmarks, attachments and document info** (title, author) aren't carried over, because the new file is built from scratch.
- **Digital signatures are gone.** A certificate signature can't survive a rebuilt file, so never compress a PDF whose signature has to stay valid.

What stays: the number and order of pages, each page's size and orientation, and how everything *looks*, including highlights and comments that were visible on the page.

### When not to use this tool

- **Résumés for online job applications.** Applicant tracking systems read the text layer, and a rasterized résumé doesn't have one.
- **Contracts and manuals people need to search**, or forms someone still has to fill in.
- **Anything for professional printing.** 108 DPI is fine on a screen and soft on paper. If you must, use *Less* (144 DPI).

For scans, phone-camera documents, image-heavy brochures and photo albums turned into PDF, it's exactly the right tool.

### Errors you might see

- **Password-protected PDF.** The tool can't open encrypted files. Open the file with its password in your PDF reader, use Print → Save as PDF to make an unlocked copy, and compress that.
- **"Page N could not be rendered."** Browsers cap how big a canvas can get (about 16.7 megapixels on iPhone). Very large pages like posters and engineering drawings get rendered at a lower resolution to fit, and on a low-memory phone a page can still fail. Try a computer.

The file downloads as `compressed.pdf`. The work all happens in your browser tab, so nothing is uploaded.

### Related tools

- Shrink photos *before* putting them in a PDF: [Compress image](/compress-image)
- Build a PDF from photos or scans: [JPG to PDF](/jpg-to-pdf)
- Cut out pages you don't need first: [Delete PDF pages](/delete-pdf-pages)
