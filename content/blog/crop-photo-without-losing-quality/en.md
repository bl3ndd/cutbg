---
title: How to Crop a Photo Without Losing Quality
description: >-
  Cropping always removes pixels, but it doesn't have to make your photo blurry.
  Here's how to crop, what resolution you need, and how to avoid quality loss.
date: '2026-10-26'
keyword: crop photo without losing quality
tool: crop-image
---

Cropping feels risky. You cut a photo down, look at it on a big screen, and suddenly it looks softer than the original. The good news: cropping itself doesn't damage image quality — what you do *around* the crop usually does. This guide explains what actually happens when you crop, how much resolution you can afford to lose, and how to get a clean result with a [free crop tool that runs entirely in your browser](/crop-image).

## What cropping actually does to your image

Cropping removes pixels. That's it. If you start with a 4000 × 3000 photo and crop away the outer third, you might end up with 2600 × 1950. Every pixel that survives the crop is byte-for-byte identical to the original — nothing is stretched, squeezed, or interpolated.

So why do cropped photos often look worse?

- **You're viewing fewer pixels at the same display size.** A 1200-pixel-wide crop shown in a 1200-pixel-wide slot is pixel-perfect. The same crop blown up to fill a 2400-pixel space is being upscaled by your browser, and upscaling is where softness comes from.
- **The file got re-encoded as JPEG.** Saving a JPEG re-compresses it. Do that a few times and you'll see blocky edges and color smears around high-contrast lines.
- **You cropped a tiny area out of a low-resolution image.** Cropping a 400 × 400 avatar down to 120 × 120 leaves you with 120 × 120 of real detail — there's nothing more to recover.

## Know your target resolution before you crop

The single most useful habit is working backwards from where the image will be used:

| Use | Minimum pixels you want after the crop |
| --- | --- |
| Profile picture / avatar | 400 × 400 |
| Blog or product image | 1200 px on the long edge |
| Full-screen hero image | 1920 × 1080 |
| Printed 4 × 6 photo | about 1200 × 1800 |

If your crop leaves you above those numbers, nobody will ever notice that you cropped. If it leaves you below, no tool on earth can fix it — upscaling invents pixels, it doesn't recover them. Crop less, or shoot closer next time.

## Step by step: a clean crop

1. **Start from the largest original you have.** Not the version you emailed yourself, not the WhatsApp copy — the original from the camera or phone.
2. **Open it in the [crop tool](/crop-image).** Drag the handles, or lock a fixed ratio (1:1, 4:5, 16:9) if the crop has to fit a specific slot.
3. **Check the output dimensions** shown as you drag, and keep them above your target from the table above.
4. **Crop once.** Re-cropping a cropped JPEG stacks a second round of compression on top of the first.
5. **Resize after cropping, not before.** If the crop is still bigger than you need, use [resize](/resize-image) to bring it down to the exact target size in a single step. Downscaling is nearly lossless visually; upscaling is not.
6. **Compress last.** If you need a smaller file, run it through [compress](/compress-image) at the end so the quality setting applies to the final pixels only.

## Small things that preserve quality

- **If the source is a PNG or a screenshot, keep it a PNG** while you edit. PNG is lossless, so intermediate saves cost you nothing. Only [convert to JPG](/convert-image) at the very end, if file size matters.
- **Straighten before you crop.** Rotating by a few degrees requires re-sampling, and it eats into your edges. Fix the angle with [rotate and flip](/rotate-image), then crop the result.
- **Don't crop twice for two platforms.** Go back to the original each time and make a separate crop, so neither version inherits the other's compression.

## Does cropping strip metadata?

Usually some of it survives — camera model, lens, sometimes GPS coordinates. If you're publishing the photo, that's worth checking with an [EXIF viewer](/exif-viewer) and clearing with [remove metadata](/remove-metadata) before you upload it anywhere.

## Do it privately, in your browser

Everything above works on cutbg without an account and without an upload. The image is processed by your own browser, so the full-resolution original you're cropping never leaves your device — which matters a lot when the photo is a document, an ID, or a family picture. Drop your file into the [free image cropper](/crop-image) and keep the pixels you actually want.
