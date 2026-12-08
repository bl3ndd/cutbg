---
title: iLovePDF vs cutbg, task by task
updated: 2026-11-13
---

### Two different kinds of tool

iLovePDF is a complete PDF service. Your file goes to its servers, gets processed there and comes back. cutbg's PDF tools run in your browser using PDF.js and pdf-lib, the same kind of engine a PDF viewer uses. Both approaches work. What matters is which jobs each one can do well, and where you're comfortable having your document.

The rule of thumb: if the job only **rearranges, adds to or renders** pages, cutbg does it without an upload. If the job has to **understand** the document (turn it into editable Word, read text from a scan, redact by content), you need a server suite like iLovePDF.

### Free plan limits, checked November 13, 2026

From iLovePDF's pricing page:

| | iLovePDF Free | iLovePDF Premium | cutbg |
|---|---|---|---|
| Price | $0 | $4/month billed yearly ($48), or $7 month to month | Free |
| Merge | 25 files, 100 MB per task | 500 files, 4 GB | No set cap. Your device's memory is the limit |
| Image to PDF | 20 files | 500 files | No set cap |
| Split | 1 file per task | 1 file per task | 1 file per run |
| OCR, PDF to Word/Excel/PowerPoint with OCR, PDF/A | Not included | Included | Not offered |
| Account | Not required. Limits depend on account type | Required | None exists |

iLovePDF's terms describe three free and paid account types, including unregistered free use, so you can try it without signing up.

### When iLovePDF is the better choice

- **PDF to Word, Excel or PowerPoint.** cutbg has no Office conversion at all. If you need to edit the text of a PDF in Word, use iLovePDF or the app that made the file.
- **Scanned documents you need to search.** OCR turns a picture of text into real text. cutbg can't do that. Note that on iLovePDF, OCR is a Premium feature.
- **Compressing a text-based PDF.** cutbg's [Compress PDF](/compress-pdf) redraws every page as a JPEG. That's great for scans (a 10 MB five-page scan came out at 0.87 MB in our test), but text stops being selectable and links stop working. On a PDF exported from Word, it can even make the file bigger. For those files, use a different compressor or re-export with smaller images.
- **Redaction, PDF/A for archives and signature requests through iLoveSign.** iLovePDF has dedicated tools for these. cutbg doesn't.

### When cutbg is the better choice

- **Merging more than 25 files** or more than 100 MB without paying.
- **Signing quickly on a phone.** [Sign PDF](/sign-pdf) lets you draw your signature with a finger and places it in a corner of the page you choose. It's an electronic signature in the everyday sense, not a certificate-based digital signature.
- **Documents you shouldn't upload**: tax returns, medical records, contracts under NDA, ID scans, anything your employer's policy keeps off third-party servers.
- **Slow or metered connections.** A 50 MB scan doesn't have to go up to a server and come back down.

### The tools side by side

| Job | cutbg tool | What to know |
|---|---|---|
| Combine PDFs | [Merge PDF](/merge-pdf) | Pick all files in one go. The order comes from the picker, and there's no drag-to-reorder yet |
| Pull out pages | [Split PDF](/split-pdf) | Every page as its own PDF (ZIP), or a range like `1-3,7` into one file |
| Remove pages | [Delete PDF pages](/delete-pdf-pages) | Type page numbers. There's no blank-page detection |
| Fix sideways scans | [Rotate PDF](/rotate-pdf) | Changes the page's rotation flag, so nothing is re-rendered |
| Number pages | [Add page numbers](/add-page-numbers) | Fixed 11 pt Helvetica. Shows `X / Y`, not "Page X of Y" |
| Pages to images | [PDF to JPG](/pdf-to-jpg) | 72, 144 or 216 DPI |
| Photos to PDF | [JPG to PDF](/jpg-to-pdf) | One image per page |

Every tool that opens a PDF refuses password-protected files and explains how to make an unlocked copy.

### Moving over from iLovePDF

- **Merging in a set order.** cutbg takes the order from your selection, and you can't reorder the list afterward. Name files `01 …`, `02 …` and select them from a folder sorted by name.
- **Big merges.** There's no 25-file limit, but a phone browser holds everything in memory. For a few hundred pages of scans, use a computer.
- **Signed contracts.** iLovePDF's signature service keeps signed documents for up to five years for legal reasons. With cutbg, `signed.pdf` exists only where you save it, so keep your own copy.
- **Keep iLovePDF bookmarked** for Office conversion and OCR. Nothing about using cutbg for the rest stops you from doing that.

### The privacy difference, concretely

iLovePDF's security page says files processed on its platform are "automatically and permanently deleted within two hours of being processed". You can also delete them by hand from the download screen. Signed documents are the exception and are kept for up to five years. Choosing the region where files are processed is a Premium feature. For most people that's a reasonable policy. It still means a copy of your document sits on a server for up to two hours, and your company's rules may forbid exactly that.

cutbg's PDF tools never send the file anywhere. The PDF is read by your browser, the new file is built in memory, and the download comes straight from your device. Load the page, switch on airplane mode and merge two files to see it for yourself.
