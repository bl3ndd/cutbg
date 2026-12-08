---
title: How to add page numbers to a PDF
updated: 2026-11-13
---

### What the tool lets you set

Drop a PDF into the box above and it gets numbered right away with the defaults: bottom center, starting at 1. Change any option and the tool redoes the numbering from your original file, so you never end up with two numbers stacked on a page. Download the result as `numbered.pdf`.

| Option | Choices |
|---|---|
| **Position** | Bottom center, bottom right, bottom left, top center, top right, top left |
| **Start at** | Any whole number from 0 up. Leave it empty and you get 1 |
| **Show total** | Off: `1`, `2`, `3`. On: `1 / 12`, `2 / 12`, `3 / 12` |

What you can't change: the number is always 11 pt Helvetica in dark gray, about 1 cm (28 pt) from the edges. There's no "Page" prefix, no "Page X of Y" wording (the total shows up as `X / Y`), and no font or color picker. If a client insists on the exact words "Page 3 of 12", this tool won't produce that.

### How the numbers are placed

- **Every page gets a number**, including the first one. See below for how to leave a cover unnumbered.
- **Each page is measured on its own.** In a file that mixes A4, Letter and landscape pages, "bottom right" sits in the bottom-right corner of each page, not at a fixed spot taken from page one.
- **Rotated and cropped pages are handled.** The tool works out how the page actually looks in a reader (after any stored rotation and crop) and puts the number upright at the edge you picked. If a landscape scan is stored as a turned portrait page, the number still shows up at the bottom as you read it.
- **The number is real text** drawn on top of the page. It's searchable and selectable, and it's printed over whatever is already there. There's no white box behind it.

That last point matters if the page already has a footer. Pick a position that's empty on most pages (a top corner is often clear), or the new number will overlap the old footer text. On dark pages, like slides with a black background, the gray number will be hard to read.

### Starting at a different number

**Start at** sets the number on the first page. It doesn't skip pages. Some common cases:

- **The file is part 2 of a longer document.** Part 1 ended on page 40, so start at 41. With *Show total* on, the second number is the last page number, not the page count: a 20-page file starting at 41 shows `41 / 60`, `42 / 60` … `60 / 60`.
- **The cover should count but not show a number.** The tool can't skip a page, so split the cover off, number the rest starting at 2, then join them back. Steps below.
- **You want the cover to be page 0.** Start at 0. The cover shows `0` and the next page `1`. This is the only way to get "the first content page is 1" without splitting, but the cover will have a visible 0 on it.

### Leaving the first page unnumbered

1. Open [Split PDF](/split-pdf) and use *Extract pages* twice: once for `1` (the cover), once for `2-N` (everything else).
2. Number the second file here. Start at 1 if the cover shouldn't count, or 2 if it should.
3. Combine the cover and the numbered file in [Merge PDF](/merge-pdf). Check that the cover is first in the list before you download.

Same idea for skipping a table of contents or appendix: split off the part that shouldn't be numbered, number the rest, merge them back.

### Merge first, then number

If you're putting several files together into one document, merge them **before** numbering. Numbering each file separately gives you several runs that each start at 1. Numbering the merged file gives one continuous sequence. If you add or remove pages later, the stamped numbers won't update. Delete pages with [Delete PDF pages](/delete-pdf-pages) on the un-numbered version, then number again.

### Stamped numbers vs page labels

A PDF can also carry **page labels**: an invisible setting that tells the reader what to show in its page box, like `i, ii, iii` for the front matter and `1, 2, 3` after that. This tool doesn't touch them. It draws visible numbers onto the pages and leaves any existing labels as they were. So it's normal for your reader's page box to say `iv` while the page itself shows `4`. Printed copies and people reading on paper only see the stamped number.

### What about Bates numbering?

Bates numbering is the legal world's version of page numbering. Every page in a set of documents (a production in discovery, say) gets a unique ID, usually a case or party prefix plus a zero-padded number like `SMITH000123`. The numbers run across all documents in the set, not per file.

This tool can't add prefixes or zero-padding, so it doesn't produce real Bates numbers. What it *can* do is keep a plain sequence going across files: number the first file starting at 1, note its last number, and start the next file one higher. Or merge everything first and number it once. For an actual legal production, use a tool with a proper Bates feature, since the format is usually set by the court or the other side.

### Before you send it

- Scroll through `numbered.pdf` once. Look for pages where the number lands on top of existing text.
- If you also need to rotate pages, rotate them first with [Rotate PDF](/rotate-pdf), then number. Numbers stamped before rotating turn with the page and end up on the side.
- Bookmarks, form fields, page labels and the title stay in the numbered file. A digital signature won't: any change to a signed file invalidates it, so number before signing.
- Encrypted PDFs get rejected, even ones that open without a password but block editing. Print the file to a new PDF and number that copy.
