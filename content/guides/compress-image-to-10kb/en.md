---
title: "Compressing an image to 10 KB: what survives and what doesn't"
updated: 2026-11-23
---

### What fits in 10 KB: measured

10 KB is thumbnail territory. To see how much picture that is, we saved test images as JPG with the canvas encoder in Chromium 149, the same encoder this page uses in Chrome and Edge. Sizes are in KB of 1,000 bytes. **Bold** means the file is under 10 KB.

**Head-and-shoulders portrait** (studio photo on a plain backdrop, public domain, from Wikimedia Commons)

| Size | Quality 92% | 80% | 60% | 40% |
|---|---|---|---|---|
| 184 × 230 px | 12.0 | **7.9** | **5.7** | **4.5** |
| 240 × 300 px | 17.6 | 11.4 | **8.0** | **6.4** |
| 320 × 400 px | 26.7 | 16.8 | 11.6 | **9.1** |
| 400 × 500 px | 37.9 | 23.3 | 15.9 | 12.3 |

**Signature** (black strokes we drew on pure white)

| Size | Quality 92% | 80% | 60% | 40% |
|---|---|---|---|---|
| 140 × 60 px | **2.3** | **1.9** | **1.6** | **1.4** |
| 350 × 150 px | **5.6** | **4.4** | **3.6** | **3.1** |
| 709 × 304 px | 12.9 | 10.1 | **8.1** | **7.0** |
| 1400 × 600 px | 31.4 | 24.6 | 19.8 | 17.2 |

Rough rule: at 10 KB, a face photo stays decent at about **240 × 300 px**, and a signature can be about **700 px wide**. Our signature is a best case. A phone photo of real paper has grain and shadows, and those cost extra bytes at the same size.

### What doesn't survive

A whole scene. The tool squeezed two 12-megapixel iPhone street photos (4032 × 3024, from Wikimedia Commons) down to **264 × 199** and **302 × 226 px**. That's a preview, not a photo. A scanned document page doesn't work either. At about 300 px wide, normal body text is only a few pixels tall, so it can't be read. If the form wants a readable document, the limit is probably higher than 10 KB, or it wants a PDF. Check before you shrink.

### How this page gets to 10,000 bytes

The target is **10,000 bytes**, so the file passes whether the site counts a KB as 1,000 or 1,024 bytes. The result shows about **10 KB** because the page counts in 1,024-byte units.

The tool tries 92% quality first. If the file is still too big, it searches for the highest quality between 92% and 40% that fits. If even 40% is too big, it shrinks the width and height and searches again. It never goes below 40%. Below that, JPEG turns into visible blocks, and a smaller clean image is better than a big messy one.

What the defaults gave on our test images:

| Image | Result | Quality |
|---|---|---|
| Portrait, 2400 × 3000 | 325 × 406 px, 9,980 bytes | about 45% |
| Street photo 1 | 264 × 199 px | about 50% |
| Street photo 2 | 302 × 226 px | about 48% |
| Signature, 2800 × 1200 | 944 × 405 px | about 40% |

The tool keeps as many pixels as it can, so quality ends up near the floor. If the form only shows the image small, cap the size yourself. In [Compress Image](/compress-image), set the target to 10 KB and *Max side* to 300. The table above shows that a 240 × 300 portrait fits at 60% but not at 80%, so it lands somewhere between those.

### "10–20 KB" is not a job for this page

Many forms give a range, and the minimum matters too. These are from official notices we checked in November 2026:

- **SSC** (India), CHSL 2025 notice: signature as a JPEG of **10 to 20 KB**, about 6.0 × 2.0 cm.
- **IBPS**, PO/MT-XV notice: signature **10–20 KB**, 140 × 60 px preferred.
- **Indian e-Visa**: photo as a JPEG of **10 KB to 1 MB**.

This page stops at or just under 10,000 bytes, and that can fail a "10 KB minimum". For those ranges, use [20 KB](/compress-image-to-20kb). It lands just under 20 KB, safely inside the range. For the e-Visa photo, [1 MB](/compress-image-to-1mb) keeps far more detail.

Where 10 KB really is enough: NTA's CSIR NET December 2025 bulletin asks for the signature as a JPG of **4–30 KB**, so a 10 KB file fits. The photo in the same bulletin must be **10–200 KB**, so don't use this page for it.

The PAN card signature is the clearest fit. Protean's instructions for the online PAN application ask for a colour JPEG of **max 10 KB**, 2 × 4.5 cm at 200 DPI (checked November 2026). That's about 354 × 157 px, close to our 350 × 150 test signature, which was 5.6 KB even at 92%. The PAN photo in the same instructions is **max 20 KB**, so use [20 KB](/compress-image-to-20kb) for that one. The [20 KB page](/compress-image-to-20kb) has a table of Indian forms (SSC, IBPS, NTA, UPSC, PAN) and which page fits each limit.

### Getting a signature ready for 10 KB

1. **Sign on plain white paper with a black pen.** That's what the SSC and IBPS notices ask for, and a clean white background is the cheapest thing to compress.
2. **Shoot or scan in even light.** Shadows and grey paper add bytes that buy you nothing.
3. **Crop tight** with [Crop Image](/crop-image). Empty margin doesn't cost many bytes, but it takes pixels. The tool shrinks the whole picture, so the signature itself ends up smaller.
4. **Then compress here.**

### When it doesn't work

- **The form wants 140 × 60 px and at least 10 KB.** Our clean signature at 140 × 60 was about 2 KB even at 92%. Compression can't add bytes. Only more pixels can. Make it bigger with [Resize Image](/resize-image) (our 709 × 304 version was 12.9 KB at 92%), then use the 20 KB page if it's over.
- **The result stays PNG.** Your image has transparent pixels, which is common with signatures from drawing apps. It stays PNG and only gets smaller in pixel size. If the form wants JPG, convert it first with [PNG to JPG](/convert-image).
- **"Couldn't get this image under 10 KB even at a tiny size."** You got the smallest file the tool could make. This is rare with JPG, because the tool keeps shrinking it until it fits. If you see it, the file is most likely a transparent PNG, so convert it to JPG and try again.
- **Your file is already under 10 KB.** If it has no EXIF, GPS or XMP, you get it back unchanged. If it does, it's re-saved without the metadata at no more than its original size.
- **HEIC from an iPhone** works directly and comes out as JPG.

You can drop several files at once. Each one gets its own search, and you download a ZIP.

### Your files stay on your device

The compression runs in your browser. Want to check? Open DevTools (F12) and go to the **Network** tab, then pick a file. You'll see no upload request. Once the page has loaded, you can even switch on airplane mode and compress JPG, PNG or WebP files. HEIC is the exception: the first time, it may need to download its decoder. Camera and GPS data are removed from every compressed file.
