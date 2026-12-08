---
title: How to merge PDF files — order, page sizes and what gets lost
updated: 2026-11-13
---

### How it works

1. Select all the PDFs you want to combine **in one go**: Shift- or Command/Ctrl-click them in the file picker, or drag them all onto the box at once.
2. The tool lists them with numbers (1., 2., 3.…) and merges them right away in that order.
3. Check the line under the download button: it shows how many PDFs went in and how many pages came out. Download `merged.pdf`.

Two things that surprise people:

- **Every new selection replaces the old one.** You can't add a fourth file to three you already picked. Pick all four again together. If your files are in different folders, copy them into one folder first.
- **Files that aren't PDFs get skipped quietly.** If you drop three PDFs and a JPG, you get the three PDFs merged. To include images, turn them into a PDF first with [JPG to PDF](/jpg-to-pdf) or [Image to PDF](/image-to-pdf), then merge.

### Getting the order right

The numbered list *is* the order of the merged file. Page 1 of file 1 comes first, then all of file 1, then file 2, and so on. The order comes from your file picker or from the drag. There's no drag-to-reorder in the list yet.

If the list comes out in the wrong order:

- Rename the files so they sort the way you want: `01 cover.pdf`, `02 report.pdf`, `03 appendix.pdf`. Leading zeros keep `10` from sorting before `2`.
- Select them again from a folder sorted by name and check the list.
- Or merge in stages: merge the first two, then select that result together with the next file.

Always glance at the numbered list before you download. That's the only place the order shows.

### Mixed page sizes

The tool doesn't resize anything. Each page keeps its own size and orientation, so an A4 report, a US Letter form and a landscape spreadsheet printout end up in one file at their original sizes. Readers show them that way. When you print, check your print dialog's scaling option so the odd-sized pages fit the paper.

That's usually what you want, since nothing gets squashed or cropped. If one file came out of the scanner sideways, fix it with [Rotate PDF](/rotate-pdf) before merging. Rotate turns every page in a file, so do it while the sideways pages are still in their own file.

### What gets lost when PDFs are merged

The merged file is a new PDF assembled from the pages of your files. Pages come through intact, but things that belong to each document as a whole are left behind:

| Part of the PDF | In `merged.pdf` |
|---|---|
| Text, images, scans | Unchanged. Text stays selectable, nothing gets re-compressed |
| Page size and orientation | Kept per page |
| Links to websites | Keep working |
| Links that jump to another page | Stop working |
| Bookmarks (outline) | Not included |
| Fillable form fields | No longer fillable. What was already typed may still show on the page |
| Page labels (i, ii, iii…) | Not included. Pages are counted 1 to N |
| Title, author and other properties | Not included |
| Digital signatures | Not included, and a signed file stops being "signed" once it's merged |

So **fill in forms and sign documents last**, after the final file is assembled. If you have to keep bookmarks or a working form across a merge, use Preview on a Mac or a desktop PDF editor that can merge outlines and form fields.

### Password-protected files

Every file gets checked before merging. If one of them is encrypted, the merge stops and the error names that file. That way you know which one to fix instead of getting a merged file with blank pages. Files that open without a password but block editing count as encrypted too.

To fix it, open the locked file in your reader (with the password if it asks), print it to a new PDF (**Save as PDF** on Mac, **Microsoft Print to PDF** on Windows), and merge that copy. The printed copy loses its own links and form fields, but for a statement or a scanned letter that doesn't matter.

### Limits

The tool doesn't cap the number of files or pages. Everything runs in your browser's memory, so the real limit is your device. A phone can run out of memory on very big scans. If it stalls, merge in smaller groups and then merge the results, or shrink the heaviest files with [Compress PDF](/compress-pdf) first.

Pages are copied as they are, not re-compressed, so don't expect the merged file to be smaller than the originals put together.

### Merging on a Mac without a website

In Preview, open the PDFs, choose View → Thumbnails in each, and drag thumbnails from one sidebar into the other. To add a whole file, drag its icon from Finder into the sidebar. Preview saves the change into the file you dropped onto, so duplicate it first if you want to keep the original.

### After merging

- Add one continuous run of numbers across the combined file: [Add page numbers](/add-page-numbers). Merge first, then number.
- Drop pages you don't need in the combined file: [Delete PDF pages](/delete-pdf-pages).
- Need to send only part of it? [Split PDF](/split-pdf).
