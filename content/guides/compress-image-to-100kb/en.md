---
title: Getting a photo under 100 KB without ruining it
updated: 2026-11-23
---

### How many pixels fit in 100 KB: measured

We took two real 12-megapixel iPhone 13 Pro photos (4032 × 3024). One is a busy street scene, the other is a sign on a plain wall. We scaled each one down and saved it as JPG with Chromium's canvas encoder, the same encoder this page uses in Chrome and Edge. Sizes are in KB of 1,000 bytes. **Bold** means it fits under 100 KB.

**Busy street scene**

| Long side | Quality 92% | 80% | 60% | 40% |
|---|---|---|---|---|
| 4032 px (original) | 3,398 | 1,864 | 1,152 | 830 |
| 1600 px | 561 | 341 | 223 | 166 |
| 1280 px | 377 | 231 | 151 | 112 |
| 1024 px | 250 | 154 | 101 | **75** |
| 800 px | 162 | **100** | **66** | **49** |
| 640 px | 108 | **67** | **44** | **33** |

**Sign on a plain wall**

| Long side | Quality 92% | 80% | 60% | 40% |
|---|---|---|---|---|
| 4032 px (original) | 3,116 | 1,468 | 821 | 556 |
| 1600 px | 396 | 225 | 142 | 107 |
| 1280 px | 261 | 151 | **99** | **74** |
| 1024 px | 173 | 103 | **69** | **52** |
| 800 px | 114 | **70** | **47** | **36** |
| 640 px | **78** | **49** | **33** | **25** |

So the answer to "how many pixels is 100 KB" is roughly **800–1,000 px on the long side at good quality** for a normal photo. Busy detail like foliage, gravel, crowds or water pushes you toward the low end. Flat areas like walls, sky or a plain background let you go bigger. Safari and Firefox use different JPEG encoders, so their sizes will be a bit different.

### What this page does with a 12 MP photo

The target is **100,000 bytes**. The tool first tries 92% quality. If that's too big, it looks for the highest quality between 92% and 40% that fits. If even 40% doesn't fit, it shrinks the width and height and searches again. It never goes below 40%, because JPEG falls apart into blocks there.

On the two photos above, the defaults gave:

| Photo | Result | Size |
|---|---|---|
| Street scene | 1111 × 833 px at about 48% quality | 99.3 KB |
| Sign on a wall | 1416 × 1062 px at about 48% quality | 99.9 KB |

That's as many pixels as possible at a fairly low quality. If the form shows your photo small anyway, cap the size yourself and the quality goes up. With *Max side* set to 1,000 px in [Compress Image](/compress-image) (100 KB target), the same photos came out at **61%** and **80%** quality.

### Get a cleaner 100 KB file

1. **Crop** to what matters, like just the face or just the document. Use [Crop Image](/crop-image).
2. **Resize** to about 1,000 px on the long side with [Resize Image](/resize-image), or set *Max side* in [Compress Image](/compress-image).
3. **Then compress** here.

Stick to JPG for photos. PNG is lossless and rarely gets a photo under 100 KB at a usable size.

### 100 KB or 100 KiB?

A kilobyte can mean 1,000 bytes or 1,024 bytes, and upload forms almost never say which one they mean. This page aims at 100,000 bytes, the smaller of the two, so the file passes either way.

That's also why the result says **98 KB**. The tool shows sizes in 1,024-byte units, and 100,000 bytes ÷ 1,024 = 97.7. Windows File Explorer counts the same way and shows 98 KB too. macOS Finder uses 1,000-byte units, so it shows the same file as 100 KB. Nothing's wrong with the file.

### Where 100 KB limits show up

One example we checked: recent IBPS bank-exam notices in India (2025–26) ask for a **handwritten declaration** as a 50–100 KB JPG, about 800 × 400 px at 200 DPI. The same notices ask for the photo at 20–50 KB and the signature at 10–20 KB. For those, use [50 KB](/compress-image) and [20 KB](/compress-image-to-20kb).

Other Indian forms where this page is the right fit (official notices, checked November 2026):

- **UPSC**: the February 2026 upload instructions ask for the photo as a JPG of **20–200 KB** and for one JPG with three signatures, one below the other, at **20–100 KB** and 350–500 px. This page lands just under 100,000 bytes, inside both ranges. The 20 KB page would miss the signature's 20 KB minimum.
- **NTA, NEET (UG) 2026 and JEE (Main) 2027**: photo JPG **10–200 KB**, with the face filling 80% of the image on a white background. Crop tight first with [Crop Image](/crop-image), then compress here. The signature (10–100 KB) also fits here, or on [20 KB](/compress-image-to-20kb).

Both NTA and UPSC also take a live photo inside the form, and UPSC says it's matched against the photo you upload. The [20 KB page](/compress-image-to-20kb) has the full table of forms and limits.

Limits change between notices, so always go by the one for your exam or portal.

### "Between 50 KB and 100 KB"

Ranges like this are common. This page aims just under the top value, so a large photo usually lands a little under 100 KB, inside the range. Watch for these cases:

- **Your file is already under the limit.** If it has no EXIF, GPS or XMP, you get it back as is. If it does, it's re-saved without the metadata, at no more than its original size. Either way, a 30 KB file stays around 30 KB. If that's below the minimum, add pixels with [Resize Image](/resize-image) (more pixels means more bytes) and check again.
- **The form also wants exact dimensions**, like 800 × 400 px. Resize to exactly that first. At small sizes the photo often fits under 100 KB at full quality.

### When it still doesn't work

- **The result stays PNG.** Your image has transparent pixels (common for signatures and logos), so it's kept as PNG and only shrunk in pixel size. If the form doesn't need transparency, convert it with [PNG to JPG](/convert-image) first.
- **The form rejects WebP.** A WebP stays WebP here. Convert it with [WebP to JPG](/convert-image).
- **iPhone HEIC photos** can go in directly. They're decoded on your device and come out as JPG.
- **You need a different limit.** Try [20 KB](/compress-image-to-20kb) or [10 KB](/compress-image-to-10kb) for tighter caps, or [250 KB](/compress-image-to-250kb), which keeps noticeably more detail. Any other number (50, 150, 200 KB…) can be typed into the target field of [Compress Image](/compress-image).

You can drop several files at once. Each one is handled separately and you get a ZIP. GPS and camera data are removed from every output file.
