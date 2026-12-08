---
title: Compress a photo to 2 MB and keep full resolution
updated: 2026-10-07
---

### 2 MB is usually enough for the whole photo

Unlike small limits such as 100 KB, a 2 MB cap rarely costs you pixels. A typical 12-megapixel phone photo (4,000 × 3,000) saved as a high-quality JPG weighs about 2.5–5 MB; bringing it under 2 MB normally just means a slightly lower JPG quality level, which is hard to spot without zooming in to 100%.

Roughly what to expect:

- **12 MP phone photo** — fits at full resolution in most cases, with a quality level of roughly 70–85%
- **24 MP camera photo** (6,000 × 4,000) — often fits at full size with a lower quality setting; very detailed shots get reduced a little
- **48–200 MP phone modes** — anything above about 16.7 megapixels is first scaled to fit the browser's canvas limit (around 4,700 × 3,500 for a 4:3 photo), then compressed
- **Scanned pages and screenshots** — comfortably under 2 MB as JPG, even at high resolution

All of these are approximate; a photo of a dense forest needs more bytes than a portrait against a wall.

### Where 2 MB limits appear

It's a very common default in upload forms: document portals, applications that want a scanned ID or certificate, support tickets, school and work platforms, forum and chat attachments, and some profile-photo fields. These systems usually keep the original, so a cleanly compressed full-resolution photo is better than an aggressively shrunk one.

### How this page compresses to 2 MB

- The target is **2,000,000 bytes**, so 2 MB is counted in decimal units. The file fits even on sites that treat 1 MB as exactly 1,000,000 bytes, and with room to spare on those that use 1,048,576. The result panel counts in 1,024-byte units, so it shows such a file as about **1.91 MB** — that's expected.
- The tool tries quality levels from 92% down to 40% and keeps the highest that fits. Dimensions are only reduced if 40% is still too big — something that rarely happens at 2 MB.
- A JPG, PNG or WebP already under the limit is handed back untouched.

### Choosing the format

- **JPG** is the right answer for photos and scans. It's accepted everywhere and fits 2 MB easily.
- **PNG** is the problem format. A full-HD screenshot or a large scan as PNG can easily exceed 2 MB. If it has no transparency, this page saves it as JPG automatically. If it does, it stays PNG and may be scaled down — [PNG to WebP](/convert-image) keeps the transparency in a smaller file, if the site accepts WebP.
- **HEIC** from an iPhone: convert it with [HEIC to JPG](/heic-to-jpg) first; many forms won't take HEIC anyway.

### Need a PDF under 2 MB instead?

Document portals often want a PDF rather than an image. Compress your scans or photos here first, then combine them with [JPG to PDF](/jpg-to-pdf). JPGs are placed into the PDF as they are, without re-compression, so a set of compressed pages gives a small PDF. If you already have a heavy PDF, use [Compress PDF](/compress-pdf).

### Can it make a file reach 2 MB?

No. Searches like "2 MB image" sometimes come from forms that require a *minimum* size, but compression can only make files smaller. A file under 2 MB comes back as it is. To make a file bigger, increase its pixel dimensions with [Resize Image](/resize-image), or save it as PNG with [JPG to PNG](/convert-image), which is always larger than the JPG.

### Other limits nearby

If the form allows less, [1 MB](/compress-image-to-1mb) still keeps most photos sharp at screen size. If it allows more, [5 MB](/compress-image-to-5mb) lets you keep the highest quality, and [Compress Image](/compress-image) takes any other target, such as 3 MB (enter 3000 KB). Batches work the same way on every page, with one ZIP at the end, and nothing is uploaded — compression happens on your device.
