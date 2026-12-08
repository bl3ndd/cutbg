---
title: "Instagram Story 1080×1920: making photos fill a 9:16 screen"
updated: 2026-11-23
---

### What this page outputs

An image of exactly **1080 × 1920 pixels**: 9:16, the shape of a full phone screen held upright.

- **Fill (crop)**, the default, scales the photo to cover the whole frame and trims the overflow equally from both sides, keeping the **center**.
- **Fit (no crop)** keeps the whole photo inside the frame and pads the rest: **white** in a JPG, **transparent** in a PNG or WebP.
- **Format follows your file:** JPG stays JPG at 92% quality, PNG stays PNG, iPhone HEIC becomes JPG. Safari can't save WebP, so there a WebP becomes JPG (or PNG if it has transparency).
- **Metadata (EXIF, GPS) is removed**; the file is named like `trip-instagram-story.jpg`.
- Smaller photos are **enlarged** to fill 1080 × 1920. Enlarging can't add detail.

### What Meta actually publishes about Story sizes

Checked November 2026:

| Source | What it says |
|---|---|
| Instagram Help Center, "Image resolution of photos you share on Instagram" | photos are uploaded at up to 1080 px wide (this page is about photos in general and doesn't mention Stories) |
| Meta for Developers, Instagram Ads API, media requirements, "Instagram Story Ads" | 9:16 recommended for images and video; 1.91:1, 4:5 and anything between are also supported; minimum width 600 px |
| Same page, cropping rules for Story **ads** | an image wider than 1.91:1 is cropped to 1.91:1; an image between 4:5 and 9:16 with no crop spec is cropped to 4:5 |

The Instagram Help Center doesn't publish a pixel size for ordinary (non-ad) Stories. 1080 × 1920 is 9:16 at the same 1080 px width the photo-resolution page uses, which is why it's the usual target: the frame matches the screen shape, and there's nothing for Instagram to scale down.

The same 1080 × 1920 file also fits other full-screen vertical formats, like a phone wallpaper. It's the [1920 × 1080](/resize-image-1920x1080) frame turned on its side.

### Fill or Fit for a Story

A Story frame is tall and narrow, so most photos lose a lot to Fill:

| Original | Fill (crop) | Fit (no crop) |
|---|---|---|
| 3024 × 4032 portrait phone photo (3:4) | 25% of the width cut, 12.5% each side | 1080 × 1440, 240 px bars top and bottom |
| 1170 × 2532 iPhone screenshot | about 18% of the height cut, top and bottom | about 887 × 1920, 96 px bars left and right |
| 1080 × 1350 feed post (4:5) | about 30% of the width cut | 1080 × 1350, 285 px bars top and bottom |
| 1080 × 1080 square | 44% of the width cut, enlarged 1.78× | 1080 × 1080, 420 px bars top and bottom |
| 4032 × 3024 landscape phone photo (4:3) | 58% of the width cut | 1080 × 810, 555 px bars top and bottom |

How to choose:

- **Portrait photos and screenshots:** Fill. They're close to 9:16 already, and the trim is small.
- **Square and landscape photos:** Fit, unless the subject is a narrow vertical strip in the middle. Fill on a landscape keeps only the central 42% of the width, and a square gets stretched 1.78× to cover the height, so it looks soft.
- **Fit bars as a background:** in a JPG the bars are white, which gives you a clean frame to write on in the Story editor. A transparent PNG's bars depend on how the app draws transparency, so if you want a predictable color, start from a JPG or convert with [Convert Image](/convert-image) first.

If the subject isn't in the center, crop first. [Crop Image](/crop-image) has no 9:16 preset (its ratios are landscape), so pick **Free** and make the box 16/9 ≈ 1.78 times as tall as it is wide using the pixel readout. Then drop the crop here: anything left over after your crop is just a sliver.

Keep important text and faces away from the very top and bottom edges. The Story viewer draws its own controls over those areas.

### Step by step

1. Drop a JPG, PNG, WebP or HEIC.
2. Pick **Fill** or **Fit**. The preview updates as soon as you switch.
3. Check the line under the preview: `1080 × 1920 px` and the file size.
4. Download, then add it to your Story from the gallery.

### Common problems

- **Blurry Story.** The source was too small, or a square was stretched by Fill. A 1080 × 1080 post filled to 1920 px tall has only 1080 rows of real detail. Use Fit, or start from the original photo, not a downloaded copy.
- **Head cut off.** Fill took the center; your subject was near an edge. Crop first as described above.
- **Thin bars on a screenshot.** Newer phone screens are taller than 9:16. Fit leaves narrow side bars, Fill trims a little off top and bottom. Neither is wrong.
- **File too big for another app.** Use [Compress Image](/compress-image); it reduces the file size without changing 1080 × 1920.

### Privacy you can check

The photo is drawn on a canvas in your browser and saved from there. Open developer tools → **Network**, drop a photo and look: nothing with your image is sent. You can also load the page, turn on airplane mode and resize a JPG or PNG; it works the same.
