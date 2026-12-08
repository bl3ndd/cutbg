---
title: "Instagram post 1080×1080: square, portrait 3:4 and what Fill cuts"
updated: 2026-11-23
---

### What this page outputs

An image of exactly **1080 × 1080 pixels**, the square Instagram feed post.

- **Fill (crop)**, the default, scales your photo until it covers the whole square and trims what sticks out, equally from both sides. The square is always taken from the **center**.
- **Fit (no crop)** scales the whole photo to fit inside the square and pads the rest: **white** if the result is a JPG, **transparent** if it's a PNG or WebP.
- **The format follows your file.** JPG stays JPG at 92% quality, PNG stays PNG, an iPhone HEIC comes out as JPG. In Safari, which can't save WebP, a WebP becomes JPG (PNG if it has transparency).
- **EXIF and GPS data are removed**, and the file is named like `beach-instagram-post.jpg`.
- A photo smaller than 1080 px is **enlarged** to 1080 × 1080. That stretches pixels; it doesn't add detail.

### What Instagram does with the size you upload

Instagram's Help Center page "Image resolution of photos you share on Instagram" says (checked November 2026):

| Your photo | What Instagram does |
|---|---|
| 320 to 1080 px wide, aspect ratio between 1.91:1 and 3:4 | keeps it at its original resolution |
| wider than 1080 px | sizes it down to 1080 px wide |
| narrower than 320 px | enlarges it to 320 px wide |
| aspect ratio outside 1.91:1 to 3:4 | crops it to a supported ratio |

In pixels, the allowed range at 1080 wide is from 1080 × 566 (landscape) to **1080 × 1440** (portrait 3:4). Older guides say 4:5 (1080 × 1350) is the tallest shape; the Help Center now says 3:4.

So a 1080 × 1080 file is the exact width Instagram keeps and a ratio it supports. It won't be cropped or rescaled by the 1080 px rule, which is the whole point of preparing it here.

### Square or portrait?

A square is the safe choice when you want the whole picture visible in a predictable shape, or when a carousel mixes landscape and portrait shots (making them all square keeps the slides the same shape). A portrait post takes more height in the feed: 1080 × 1440 is a third taller than 1080 × 1080. If you want that, enter 1080 × 1440 in [Resize Image](/resize-image), or crop the photo to the shape you want in [Crop Image](/crop-image) with the **Free** ratio first.

Splitting one photo across several posts for a profile puzzle is a different job: [Instagram Grid](/instagram-grid) cuts the tiles and explains how the current profile grid crops them.

### What Fill cuts, by photo type

| Original | Fill (crop) | Fit (no crop) |
|---|---|---|
| 4032 × 3024 phone photo, landscape (4:3) | 25% of the width cut, 12.5% from each side | 1080 × 810, 135 px bars top and bottom |
| 3024 × 4032 phone photo, portrait (3:4) | 25% of the height cut, 12.5% from top and bottom | 810 × 1080, 135 px bars left and right |
| 1920 × 1080 screenshot or video frame (16:9) | about 44% of the width cut | 1080 × 608, about 236 px bars top and bottom |
| 1080 × 1350 portrait post (4:5) | 20% of the height cut | 864 × 1080, 108 px bars left and right |

For an ordinary portrait photo, Fill loses an eighth at the top and an eighth at the bottom. That's usually sky or floor, but in a full-length shot it's the top of the head or the feet. If the subject isn't centered, or the edges matter, crop it yourself: open the photo in [Crop Image](/crop-image), choose **1:1**, drag the square where you want it, then drop the result here. A square input loses nothing to Fill.

Fit is the "show everything" option. With a JPG, the bars are white, which looks deliberate on Instagram's light theme and like a white frame in dark mode. With a PNG, the bars are transparent, and how an app shows transparent areas is up to the app. If you want a predictable white frame from a PNG, convert it to JPG first with [Convert Image](/convert-image).

### Step by step

1. Drop the photo (JPG, PNG, WebP or HEIC).
2. Keep **Fill**, or switch to **Fit** if nothing may be cut. The result redraws immediately when you switch.
3. Check the preview and the size line under it (`1080 × 1080 px` and the file size).
4. Download, and post the file from your phone's gallery or files.

### When the post still looks soft

- **The source was small.** A 640 px image from a chat app, or a screenshot of someone else's post, is enlarged 1.7× or more to reach 1080. The file has 1080 px, but the detail is still 640 px worth. Start from the original photo.
- **It was saved over and over.** Every JPG re-save adds compression artifacts. Resize the original once instead of a copy of a copy.
- **Text in graphics.** Tiny text is unreadable on a phone. Make it larger before you export the graphic.

### Privacy you can check

The resize happens on a canvas in your browser. To check it, open your browser's developer tools, go to the **Network** tab and drop a photo: no request carries your image. Or open the page, switch on airplane mode and then add a JPG or PNG; the tool still works. (HEIC is the exception the first time: its decoder is downloaded when you first drop one.)
