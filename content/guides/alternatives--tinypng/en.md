---
title: TinyPNG vs cutbg, an honest comparison
updated: 2026-11-13
---

### The short version

TinyPNG is a very good compressor, and for some jobs it beats cutbg outright. The two tools differ in three ways that decide most cases:

1. **Where the work happens.** TinyPNG uploads your images to its servers. cutbg compresses them in your browser tab.
2. **What you control.** TinyPNG has no settings: you drop files and take what comes back. cutbg lets you pick a quality level, a maximum side in pixels, or an exact file size such as 200 KB.
3. **How PNGs are squeezed.** TinyPNG converts PNGs to 8-bit palette images. cutbg keeps far more colors, so its PNGs are safer for gradients and photos but usually bigger for logos and flat graphics.

### Limits and prices, checked November 13, 2026

| | TinyPNG | cutbg |
|---|---|---|
| Free web tool | 20 images at a time, 5 MB each | No count or size cap, only your device's memory |
| Free format conversion | 3 images | Unlimited, in [Convert Image](/convert-image) |
| Paid web plans | Web Pro $3.25/month billed yearly (75 MB per image), Web Ultra $12.42/month billed yearly (150 MB, folder upload) | None |
| API | 500 free compressions a month, then $0.009 each up to 10,000, then $0.002 | None |
| Output formats | AVIF, JPEG XL, WebP, JPG, PNG, plus SVG and animated PNG optimization | JPG, PNG and WebP (WebP where your browser can encode it) |
| Upload | Yes. Images are deleted within 48 hours, request logs within 31 days | No upload |

### When TinyPNG is the better choice

- **Logos, icons and flat illustrations as PNG.** TinyPNG's palette approach is built for exactly this, and it keeps transparency. cutbg's PNG mode, at the default 70% setting, keeps up to about 2,900 colors. That's gentler on gradients but leaves more bytes in a simple logo. If the PNG doesn't need to stay a PNG, [PNG to WebP](/convert-image) on cutbg is often the smaller result anyway.
- **AVIF, JPEG XL, SVG or animated PNG.** cutbg doesn't write AVIF from its compressor or JPEG XL at all, doesn't optimize SVG code, and turns animated images into a single still frame.
- **A website build or a WordPress site.** TinyPNG's API (it can also resize) and its official WordPress plugin, with 500 free compressions a month, work without anyone opening a browser tab. cutbg is a manual tool.
- **Huge files.** The API takes files up to 500 MB and 256 megapixels. A phone browser running cutbg can run out of memory long before that.

### When cutbg is the better choice

- **Upload forms with a hard limit.** Job portals, visa forms and school systems say "max 200 KB" or "under 1 MB". TinyPNG can't aim at a number. cutbg's target mode tries quality levels from 92% down to 40% and keeps the highest one that fits. If 40% is still too big, it shrinks the pixel size instead of going blocky. Ready-made pages cover common limits, like [compress to 100 KB](/compress-image-to-100kb), [200 KB](/compress-image) and [1 MB](/compress-image-to-1mb).
- **More than 20 images, or files over 5 MB.** Sixty 8 MB phone photos won't go through TinyPNG's free tool at all, since each is over its 5 MB cap. On cutbg it's one selection and one ZIP.
- **Photos you'd rather not upload.** Passport scans, medical images, photos of your kids or your home.

### Feature by feature

**Quality control.** TinyPNG decides for you. That's convenient and usually right, but you can't trade a little more quality for size or the other way around. cutbg defaults to 70% quality, and you can drag it anywhere. **Max side** caps the longest edge, for example at 1,600 px for a blog.

**File naming.** cutbg adds `-min` to every name (`IMG_2041-min.jpg`), so originals never get overwritten. Two or more files download together as one ZIP.

**Metadata.** TinyPNG says it strips unnecessary metadata. cutbg re-encodes the image, so the original EXIF block, GPS location included, isn't carried over. To check what a file contains first, use the [EXIF viewer](/exif-viewer).

**Formats in, formats out.** In quality mode, JPG stays JPG, PNG stays PNG, and WebP stays WebP where the browser can encode it. In target mode, a PNG with no transparency becomes a JPG, because that's what makes a photo fit a small limit. For iPhone photos, convert with [HEIC to JPG](/heic-to-jpg) first.

### Which one for which task

| Task | Better pick |
|---|---|
| Get a photo under a portal's 200 KB limit | cutbg, target size |
| Compress 50 vacation photos for email | cutbg, quality mode with max side 2,000 px |
| Shrink a transparent PNG logo for a website | TinyPNG |
| Serve AVIF images on a site | TinyPNG |
| Compress every upload on a WordPress site automatically | TinyPNG plugin or API |
| Compress a scan of your ID | cutbg, no upload |

### Moving over from TinyPNG

- **Start with quality mode at 70%** for a similar "just make it smaller" experience, and compare the before/after sizes in the result list.
- **Set a max side.** TinyPNG's web tool keeps your pixel dimensions. If your images only appear on screens, a max side of 1,600 to 2,000 px usually saves more than any quality setting can.
- **Keep TinyPNG for your PNG assets** if your site has lots of flat graphics. Using both is reasonable.

### The privacy difference, concretely

TinyPNG's terms say uploaded images are "temporarily stored, optimized and deleted within 48 hours". Request logs, which hold your IP address, your API key if you use one, and a fingerprint of the file, are kept for up to 31 days. You keep the rights to your images, and Tinify gets only the right to store and modify them temporarily to provide the service. That's a clear, reasonable policy. It still means a copy sits on someone else's server for up to two days.

cutbg never sends the image anywhere. The compression runs on your device, so there's no retention period to read about.
