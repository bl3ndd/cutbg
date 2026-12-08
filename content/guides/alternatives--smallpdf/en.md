---
title: Smallpdf vs cutbg, and where the daily limit bites
updated: 2026-11-13
---

### What the free plan actually limits

Smallpdf's free plan gives you its 30+ tools, but with "limited document downloads". On its pricing page (checked November 13, 2026), most free tools carry a **daily download limit**: merge, split, rotate, delete pages, PDF to image, PDF to Word, OCR, number pages, watermark, sign and more. The page doesn't state the number, and third-party sites quote different figures, so we won't guess.

Pro removes the caps and unlocks text editing, OCR, **strong** compression and unlimited AI tools. A 7-day free trial is available, and if you cancel, the account falls back to the free plan. Free accounts also get Sign.com for 2 documents a month.

cutbg has no plan and no counter. Every PDF tool runs in your browser, so there's nothing to meter.

### When Smallpdf is the better choice

Smallpdf does a lot that cutbg doesn't, and it's worth being specific:

- **Editing the text inside a PDF.** cutbg can't change existing text.
- **PDF to Word, Excel or PowerPoint, and Office files to PDF.** cutbg converts between PDF and images only.
- **OCR on scans,** so the text becomes searchable and copyable.
- **Compressing text-based PDFs.** cutbg's compressor is built for scans (more on that below).
- **Signature requests.** Sending a document to other people to sign, with a record of who signed when, is Sign.com territory. cutbg's [Sign PDF](/sign-pdf) places *your* drawn signature, one page per pass.
- **Redact, protect, unlock, flatten and fill forms.** Smallpdf has tools for each. cutbg has none of them.
- **AI summaries and chat with a PDF,** with a 50 MB file limit.
- **Cloud storage and a mobile scanner app.**

If your week is full of those jobs, Smallpdf Pro is what you're shopping for, and cutbg is just a handy extra.

### When cutbg is the better choice

The everyday jobs that just rearrange or render pages need no server at all:

| Job | cutbg tool | Detail worth knowing |
|---|---|---|
| Combine files | [Merge PDF](/merge-pdf) | Order comes from your selection. Name files `01`, `02`… to control it |
| Extract pages | [Split PDF](/split-pdf) | Ranges like `1-3,7`, or every page as its own file in a ZIP |
| Drop pages | [Delete PDF pages](/delete-pdf-pages) | Saves as `edited.pdf`. Your original stays untouched |
| Fix orientation | [Rotate PDF](/rotate-pdf) | Lossless. Only the rotation flag changes |
| Shrink a scan | [Compress PDF](/compress-pdf) | Four levels from 144 down to 72 DPI |
| Sign it yourself | [Sign PDF](/sign-pdf) | Drawn signature, placed in a corner of the page you pick |
| Pages to images | [PDF to PNG](/pdf-to-png) or [PDF to JPG](/pdf-to-jpg) | 72, 144 or 216 DPI |

If those cover your day, there's no reason to spend your daily downloads on them, or to pay to lift the limit.

### The compression question

"Compress PDF" is the most common reason people hit Smallpdf's limit, so here's the honest difference. cutbg's compressor renders each page and saves it as a JPEG. We measured it on a 10 MB, 5-page office-style scan: **1.81 MB** at the Less level, **0.87 MB** at Recommended, **0.53 MB** at More and **0.29 MB** at Extreme. For scans, receipts and phone photos of documents, that's exactly what you want.

On a 6 KB text-only PDF, the same process made the file a hundred times bigger, so cutbg shows "This PDF is already compact" instead of a download. If your file is a résumé, a manual or anything people need to search, don't rasterize it. Use a compressor that keeps text, or Preview on a Mac (File → Export → Quartz Filter → Reduce File Size).

### Which one for which task

| Task | Better pick |
|---|---|
| Split a 40-page contract and send pages 4–6 | cutbg |
| Get a scanned application under a portal's size limit | cutbg, Compress PDF |
| Merge ten bank statements for a mortgage application | cutbg, nothing uploaded |
| Turn a PDF into an editable Word file | Smallpdf |
| Make a scan searchable | Smallpdf (OCR) |
| Shrink a text-based PDF and keep it searchable | Not cutbg. Re-export from the source app, or use a server-side compressor |
| Collect signatures from three people | Sign.com via Smallpdf |

### Moving over from Smallpdf

- **Keep Smallpdf for conversions** and use cutbg for organizing and scans. Your free daily downloads then go to the jobs only Smallpdf can do.
- **Save your stored files.** Files in Smallpdf's cloud storage stay until you delete them, so download anything you want to keep locally before cancelling a plan.
- **Password-protected PDFs** won't open in cutbg's tools. Open the file with its password, print it to a new PDF, and use that copy.
- **Phone use.** The tools work in mobile browsers. Very large scans can hit a phone's memory limit, so switch to a computer for big files.

### The privacy difference, concretely

Smallpdf's "Is Smallpdf safe?" page (updated July 14, 2026) says files from free tools are "deleted after 1 hour". Files saved to account storage are "kept as long as you want" and removed within an hour after you delete them. Processing happens on EU servers over TLS, and the company is ISO/IEC 27001 certified. That's a solid setup. It's still an upload: for at least an hour, a copy of your document lives on someone else's computer.

cutbg's tools read the PDF in your browser and build the new file there. Nothing goes to a server, so there's no deletion schedule to trust. You can check it yourself by loading a tool, turning on airplane mode and running it.
