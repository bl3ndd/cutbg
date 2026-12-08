---
title: How to sign a PDF, and what a drawn signature really is
updated: 2026-11-13
---

### How signing works here

1. **Drop the PDF.** The tool counts the pages and preselects the **last page**, where signature lines usually are.
2. **Draw your signature** in the white box with a mouse, trackpad, finger or stylus. **Clear** wipes it so you can try again.
3. **Pick the page**, then **where it goes**: bottom right (the default), bottom left, top right or top left.
4. **Set the size** with the slider.
5. Click **Place signature** and download `signed.pdf`.

The signature is drawn in dark ink on a **transparent background**, so it sits on top of lines, stamps or a printed name without a white box around it.

### Placement in exact numbers

- **Corners only**, with a 24-point gap (about 8.5 mm or ⅓ inch) from the edges. You can't drag the signature onto a specific line. If the signature line is in the middle of the page, this tool won't land on it.
- **Size** runs from 12% to 50% of the page width, 28% by default. On a US Letter page, 28% is about 2.4 inches wide, and on A4 about 5.9 cm.
- **Height is a third of the width**, because the whole drawing box is placed, empty space included. If you sign small in one corner of the box, the signature comes out small and off-center. Fill the box.
- **Rotated and cropped pages are handled.** Placement follows the page as you see it in a reader, so on a landscape or rotated scan the signature still lands upright in the corner you picked.

### Signing several pages or several people

Each run places one signature on one page. To initial every page or add a second signer, sign once, load `signed.pdf` back in, and repeat. Every pass adds a signature on top of the earlier ones.

There's no typed signature, date field or text box. If you need the date next to your name, the honest workaround is to write it in the drawing box together with your signature.

### What a drawn signature legally is, and isn't

This is a plain explanation, not legal advice.

**What it is: an electronic signature in the everyday legal sense.** In the US, the ESIGN Act says a signature or contract "may not be denied legal effect … solely because it is in electronic form" for transactions in interstate or foreign commerce. It defines an electronic signature broadly: a sound, symbol or process attached to a record and "executed or adopted by a person with the intent to sign." A drawn image of your signature placed on a PDF fits that definition. In the EU, eIDAS (Article 25) says an electronic signature can't be refused as evidence just because it's electronic, or because it isn't the top "qualified" tier.

**What it isn't:**

- **It isn't a digital signature.** No certificate, no tamper seal, no audit trail recording who signed and when. Anyone with a PDF editor could later change the document, or copy the signature image, and nothing in the file would show it.
- **It isn't automatically equal to ink on paper in the EU.** Only a *qualified* electronic signature, made with a certified device or provider, gets that status by law. A simple signature like this one is admissible, but a court decides how much weight it carries.
- **It isn't accepted for everything.** ESIGN itself excludes, among others, wills and testamentary trusts, adoption, divorce and other family-law matters, court documents, and certain notices such as foreclosure, eviction or utility shut-off. Banks, governments and notaries also often set their own rules.

In practice, a drawn signature works for what most people sign: leases, NDAs, freelance contracts, school and HR forms, delivery confirmations. When the other side asks for a "digital signature," a "qualified signature" or signing through a specific platform, use what they ask for.

### Already-signed PDFs

The tool rebuilds the file when it saves. If the PDF already carries a **certificate-based** signature (the kind that shows a "signed and all signatures are valid" bar in Acrobat), adding a drawn signature will typically make that signature show as invalid or changed. Ask the sender how they want you to countersign. Password-protected PDFs are refused right away, with a note on how to make an unlocked copy.

### Using your real ink signature instead

Some people would rather use the signature they write on paper than one drawn with a mouse. You can turn a photo of it into a clean image:

1. Sign on plain white paper with a dark pen, and photograph it in even light, close up, with no shadow from the phone.
2. Run the photo through [Remove background](/remove-background). You get a PNG with the paper removed (saved with a `-nobg` suffix). Zoom in and check the thin strokes and the ends of letters before you rely on it. Background removal is tuned for photos, and fine pen lines are the hardest case.
3. Tidy the edges with [Crop image](/crop-image).

The Sign PDF tool here **doesn't accept an uploaded signature image yet**, only a drawn one. The transparent PNG still works anywhere you can insert an image: Word, Google Docs, email signatures, or PDF apps that take a signature picture. On a Mac, Preview can also capture an ink signature directly: open the markup toolbar, click **Sign**, choose **Camera**, and hold the signed paper up to the camera.

### Related tools

- Number the pages of a contract before signing: [Add page numbers](/add-page-numbers)
- Remove pages that shouldn't go out with it: [Delete PDF pages](/delete-pdf-pages)
- Combine the signed pages with attachments: [Merge PDF](/merge-pdf)
