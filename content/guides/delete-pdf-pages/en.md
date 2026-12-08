---
title: How to delete pages from a PDF without Acrobat
updated: 2026-11-13
---

### How it works

1. Drop a PDF into the box above. You'll see how many pages it has.
2. In **Delete pages**, type the pages you want gone, for example `2,5-7`.
3. Click **Delete pages**. The tool builds a new PDF from every page you didn't list and tells you how many are left.
4. Download `edited.pdf`. Your original stays untouched.

Page numbers count from 1, the way your PDF reader's page box counts them. That's not always the number printed in the footer.

### Typing the pages to remove

| Goal | Type (in a 20-page file) |
|---|---|
| Drop the cover | `1` |
| Drop the last page | `20` |
| Drop the first three and the last | `1-3,20` |
| Drop a blank page after every chapter | `6,11,17` |
| Drop a block in the middle | `8-12` |

How the box reads your input:

- Spaces don't matter, and the order doesn't either (`7,2` works the same as `2,7`). A range typed backwards, like `7-5`, still means pages 5 to 7.
- Listing a page twice is fine. It's only removed once.
- A page number past the end gets an error that shows the valid range, so you never end up with a half-edited file.
- You can't delete every page. Keep at least one.

### Removing blank pages

The tool doesn't detect blank pages on its own. You tell it which ones to drop. The quick way to find them is your reader's thumbnail strip: in Preview, choose View → Thumbnails. In Acrobat Reader or a browser viewer, open the sidebar. Write down the numbers of the empty pages, then type them in as a list.

Scanners that scan both sides often add a blank back page after every sheet. In a 10-sheet scan those land on even pages, so the list is `2,4,6,8,10,12,14,16,18,20`. Check the thumbnails first, though. A back page with one line of text on it doesn't look blank at thumbnail size.

### What happens to bookmarks, links and forms

The new file is built only from the pages you keep, not by cutting pages out of the old file. That gives a clean result, but anything that belongs to the document as a whole doesn't come along:

| Part of the PDF | In `edited.pdf` |
|---|---|
| Page content: text, images, scans | Unchanged, text stays selectable |
| Page sizes and orientation | Unchanged, page by page |
| Bookmarks (outline) | Removed, including ones that pointed at pages you kept |
| Clickable links to other pages | Stop working, even when the target page is still there |
| Links to websites | Keep working |
| Fillable form fields | No longer a working form. The boxes may still show what was typed in them |
| Page labels (i, ii, iii…) | Removed. The viewer just counts 1, 2, 3 |
| Title and author | Removed |
| Digital signatures | Gone. Re-sign the shortened document if needed |

If you need to keep a working form or bookmarks, delete the pages in Preview or Acrobat instead. Those apps edit the existing document.

### Deleting isn't redacting

Pages you delete don't show up in the result. But the tool copies whatever your kept pages refer to, so there's one catch. If a kept page has a **clickable link to a page you deleted**, like a table of contents entry, the data of that deleted page can get copied into the file as a hidden leftover. It won't show in any reader, but someone poking around the file's raw contents could find it.

So if you're removing pages *because* they're confidential, and the document has internal links (contents pages, "see page 12" links), don't just delete them here. Make a flat copy first with Print → Save as PDF, then delete pages from that copy. For confidential text *on* a page you're keeping, you need real redaction, not page deletion.

### Doing it with what's already on your device

- **Mac (Preview):** View → Thumbnails, select the pages (Command-click for several), press Delete. Preview saves changes automatically, so duplicate the file first if you want to keep the original.
- **iPhone/iPad (Files):** open the PDF, swipe in from the left edge to show thumbnails, long-press a page and tap Delete.
- **Windows:** there's no built-in page editor. The common trick is **Print → Microsoft Print to PDF** with only the pages you want in the page range. It works for simple documents, but the printed copy drops links, bookmarks and fillable fields, the same as this tool does.

### Delete, split or extract?

- Removing a few pages and keeping one file: this tool.
- Keeping only a few pages out of many: it's easier to type what you *keep* in [Split PDF](/split-pdf) (Extract pages) than to list everything you're throwing away.
- Breaking a file into several smaller files: also [Split PDF](/split-pdf).
- Fixing sideways pages instead of deleting them: [Rotate PDF](/rotate-pdf).

### Locked files

If the PDF is encrypted, the tool tells you the moment you choose it, before you type anything. That covers files that open without a password but block editing, too. Open the file in a reader that can display it, print it to a new PDF, and delete pages from that copy.

### Does the file get smaller?

Usually, because only the fonts and images the remaining pages use get copied over. It depends on how the original was built, though, so check the size before you count on it. If the file is still too big to email, run it through [Compress PDF](/compress-pdf) next.
