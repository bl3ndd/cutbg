---
title: iLoveIMG vs cutbg, tool by tool
updated: 2026-11-13
---

### How they differ in one paragraph

iLoveIMG and cutbg cover a lot of the same ground: compress, resize, crop, convert, rotate, watermark and remove backgrounds. iLoveIMG does the work on its servers and is stronger at batches and AI extras. cutbg does it in your browser, so nothing is uploaded, and it adds tools iLoveIMG doesn't have, like metadata removal, an EXIF viewer and PDF tools.

### The free plan in numbers, checked November 13, 2026

From iLoveIMG's pricing page. "Batch" is how many images one task takes, and "size" is the total file size per task.

| Tool | iLoveIMG Free | iLoveIMG Premium | cutbg |
|---|---|---|---|
| Compress, convert, watermark | 30 images, 200 MB | 120 images, 4 GB | Batch, no set cap |
| Resize, rotate | 30 images, 200 MB | 120 images, 4 GB | One image at a time |
| Crop | 1 image, 90 MB | 1 image, 4 GB | One image at a time |
| Remove background | 3 images, 6 MB | 3 images, 6 MB | One image at a time, no file-size cap (scaled to 16 MP) |
| Upscale | 1 image, 6 MB | 3 images, 6 MB | Not offered |
| Blur face | 10 images, 100 MB | 120 images, 4 GB | [Pixelate Image](/pixelate-image), one area you select |

Premium costs $4 a month billed yearly ($48) or $7 month to month. It also adds 2,000 AI credits, removes ads and lets you pick the region where files are processed. The iLove terms of use allow unregistered free use, so you don't need an account to start.

### When iLoveIMG is the better choice

- **Batch resizing or rotating.** Resizing 30 product photos to the same width in one go is a real iLoveIMG strength. cutbg's [Resize Image](/resize-image) takes one image at a time.
- **Making a small image bigger.** iLoveIMG has an AI upscaler. cutbg can only enlarge by interpolation, which doesn't add detail.
- **Blurring every face in a crowd.** iLoveIMG has a dedicated Blur face tool. cutbg's Pixelate Image pixelates or blurs one rectangle you draw, which is fine for one face or a license plate but slow for a group.
- **Photo editing, memes, HTML to image.** iLoveIMG has all three. cutbg has none.
- **Files in Google Drive or Dropbox.** iLoveIMG can pull them in directly. With cutbg you download them to your device first.

### When cutbg is the better choice

- **Background removal on real photos.** iLoveIMG's 6 MB cap rules out many modern phone photos. cutbg's [Remove Background](/remove-background) has no file-size cap and works at up to 16 megapixels.
- **Big batches of iPhone photos.** iLoveIMG's Convert to JPG accepts HEIC, but 30 files per task on the free plan. [HEIC to JPG](/heic-to-jpg) has no set cap and downloads one ZIP.
- **Stripping location data before you post.** [Remove Metadata](/remove-metadata) and the [EXIF viewer](/exif-viewer) show and remove GPS, camera and time data. iLoveIMG has no equivalent.
- **Hitting an exact file size.** [Compress Image](/compress-image) has a target mode ("under 200 KB") that searches for the best quality that fits.
- **Small, specific jobs:** [Circle Crop](/circle-crop) for round avatars, [Instagram Grid](/instagram-grid), [Favicon Generator](/favicon-generator), [Color Picker](/color-picker), [Image to Base64](/image-to-base64).
- **Photos you'd rather keep to yourself.** IDs, documents, kids and the inside of your home.

### Feature details beyond the table

**Convert.** iLoveIMG splits conversion into "Convert to JPG" and "Convert from JPG". cutbg's [Convert Image](/convert-image) goes between JPG, PNG and WebP (and AVIF where your browser can write it) in one place. Transparent areas turn white when converting to JPG, not black.

**Compress.** cutbg offers a quality slider with a 70% default, plus a max-side setting and a target-size mode. Batch results come as one ZIP, with `-min` added to each name.

**Watermark.** Both do text watermarks in batches. cutbg's [Watermark Image](/watermark-image) sizes the text relative to each photo's shorter side, so a mix of portrait and landscape shots looks consistent. It also has a tiled diagonal pattern for proofs.

**Remove background.** cutbg's model runs locally. The first run downloads about 56 MB of model files, then cuts the photo out on your device and saves a PNG with a transparent, white, black or custom color background.

### Which one for which task

| Task | Better pick |
|---|---|
| Resize 30 photos to 1200 px wide | iLoveIMG |
| Upscale an old low-res photo | iLoveIMG |
| Convert 40 iPhone HEIC photos to JPG | cutbg |
| Cut out a 12 MB product photo | cutbg |
| Get a photo under 100 KB for a form | cutbg, [compress to 100 KB](/compress-image-to-100kb) |
| Remove GPS from photos before selling something online | cutbg |
| Blur faces across a batch of event photos | iLoveIMG |

### Moving over from iLoveIMG

- **Batches.** Compress, convert, HEIC and watermark take many files and return one ZIP. Resize, crop, rotate and background removal are one image at a time.
- **Exact sizes.** For common social formats, presets like [Instagram post](/resize-image-instagram-post) crop or pad to the right shape, so you skip the crop step.
- **PDFs too.** If you used iLovePDF alongside iLoveIMG, cutbg's PDF tools ([Merge PDF](/merge-pdf), [JPG to PDF](/jpg-to-pdf) and others) live on the same site.

### The privacy difference, concretely

iLoveIMG's security page says files "are automatically and permanently deleted within two hours of being processed". You can also delete them yourself from the download screen. Choosing where files are processed is a Premium feature. It's a clear policy, but your photo is still on a server for up to two hours, along with whatever location data is inside it.

cutbg's image tools decode and re-encode the picture in your browser tab. There's no upload, so there's no deletion window. To check, open a tool, switch on airplane mode and run it.
