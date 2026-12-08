---
title: How to rotate a PDF and save it permanently
updated: 2026-11-13
---

### Why your rotation keeps snapping back

There are two different things a PDF app can call "rotate":

- **Rotating the view.** The app just turns the page on your screen. Nothing changes in the file, so the next time you open it (or someone else does), the page is sideways again.
- **Rotating the page.** Each page in a PDF has a `/Rotate` entry, a number that is always a multiple of 90. It tells every reader how to turn the page before showing it. Change that number, save, and the new orientation goes everywhere the file goes.

When people say "I rotated it but it didn't save," the app almost always did the first thing. This tool does the second. It sets `/Rotate` on the pages and writes a new file, `rotated.pdf`.

### How the tool works

1. Drop a PDF into the box above. The page count shows up and the file gets processed right away with the default, **90° right**.
2. Pick another direction from the menu if you need to: **90° right**, **180°** or **90° left**. Each choice starts over from your original file, so going from 90° to 180° gives you 180° total, not 270°.
3. Download `rotated.pdf`.

A few details that matter:

- **Every page turns the same way.** The tool doesn't pick out individual pages yet (see below for one-page fixes).
- **The turn adds to what's already there.** If a page was already stored at 90° and you choose 90° right, it ends up at 180°. That's what you want when a viewer shows the page sideways: turn it the way it looks wrong.
- **Nothing gets re-rendered.** Only the rotation number changes. Text stays selectable, scans keep their resolution, and you lose zero quality.

### What carries over into the rotated file

The tool edits your PDF in place instead of rebuilding it, so more survives than with most PDF edits:

| Part of the PDF | After rotating |
|---|---|
| Text, images, vector graphics | Unchanged |
| Bookmarks (outline) | Kept |
| Fillable form fields | Kept |
| Page labels (i, ii, iii…) | Kept |
| Title and author | Kept |
| "Producer" field | Changed to pdf-lib, the library that saves the file |
| Digital signatures | **No longer valid.** The whole file gets rewritten, so the signed bytes change |

If a document needs a valid signature, rotate it first and sign it after. You can sign afterward with [Sign PDF](/sign-pdf) if a drawn signature is enough.

Encrypted PDFs are refused with a clear message. That includes files that open without a password but carry "no editing" restrictions, since those are encrypted too. Print the file to a new PDF first, but heads up: printing drops links, bookmarks and form fields.

### What other apps actually do

| App | What its rotate button does |
|---|---|
| **Adobe Acrobat Reader (free)** | Rotates the view only. Adobe's own forum answers say a permanent rotation needs paid Acrobat (Organize Pages). |
| **Preview on Mac** | Rotates the pages themselves. Click Rotate (Option-click for right). For several pages, select them in View → Thumbnails first. Preview saves changes automatically. |
| **Files app on iPhone/iPad** | Open the PDF, swipe in from the left edge to show thumbnails, long-press a page and pick Rotate Left or Rotate Right. It acts on that page. |
| **Browser PDF viewers (Chrome, Edge, Firefox)** | Behavior depends on the browser and version. Treat it as view-only until the reopen test below proves otherwise. |

On a Mac or iPhone you might not need this tool at all, and those apps can rotate a single page, which this one can't.

### Check that the rotation really stuck

Don't trust the screen right after you rotate. Run these three checks on the downloaded file:

1. **Close and reopen it** in the same app. A view-only rotation is gone by now.
2. **Open it in a different app**, like your browser if you used a desktop reader, or the other way around. Any app reads `/Rotate` the same way.
3. **Send it to yourself** and open it on your phone. If it's upright there, it'll be upright for whoever you send it to.

If the file looks right in all three, you're done.

### Only some pages are sideways

Scanners often mix it up: most pages upright, a couple of landscape tables turned sideways. Since this tool rotates everything, here's the workaround:

1. In [Split PDF](/split-pdf), extract the sideways pages into their own file (and the rest into another, or as ranges).
2. Rotate just that file here.
3. Put the pieces back together with [Merge PDF](/merge-pdf). Check the file order in the list before you download.

On a Mac or iPhone it's faster to fix those pages in Preview or Files, as described above.

### Troubleshooting

- **It came out upside down.** Run `rotated.pdf` through again with 180°, or start over from the original with the opposite direction.
- **It looks fine here but sideways in another app.** You're probably looking at the original, not `rotated.pdf`. Check the file name in your Downloads.
- **Page numbers ended up on the side.** Rotate first, then use [Add page numbers](/add-page-numbers). It places numbers based on how the page looks after rotation, so they land at the bottom of the page as you see it.
