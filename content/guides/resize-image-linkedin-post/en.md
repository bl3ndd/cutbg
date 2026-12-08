---
title: "LinkedIn post image 1200×627: link previews, photo posts and blur"
updated: 2026-11-13
---

### What this preset makes

An image of exactly **1200 × 627 pixels** — the 1.91:1 landscape shape LinkedIn uses for link previews and link posts.

- **Fill (crop)** — the default. Your image is scaled to cover the whole frame, and the overflow is trimmed equally from both sides (top and bottom for most photos).
- **Fit (no crop)** — the whole image is scaled to fit inside the frame and the rest is padded: **white** for JPG results, **transparent** for PNG and WebP.
- **Format follows your file:** JPG stays JPG at 92% quality, PNG stays PNG, iPhone HEIC becomes JPG. In Safari, WebP comes out as JPG (or PNG if it has transparency), because Safari can't save WebP.
- **Metadata is stripped** (EXIF, GPS) and the file is named like `slide-linkedin-post.jpg`.

### Which LinkedIn size do you actually need?

LinkedIn has different rules for different kinds of images. Here's what its help pages say (checked November 2026):

| Use | LinkedIn's spec | File limit |
|---|---|---|
| Link preview (`og:image` on your website) | minimum 1200 × 627, recommended ratio 1.91:1 | 5 MB |
| Image on a Company Page post with a URL | 1.91:1 (1200 × 627), more than 200 px wide | 3 MB, PNG or JPEG |
| Photo uploaded to a personal post | at least 552 × 276; 1080 px wide recommended; ratio from 3:1 to 4:5 | 5 MB |
| Sponsored single-image ad | 1200 × 628 landscape, 1200 × 1200 square, 720 × 900 vertical (4:5) | 5 MB, JPG/PNG/GIF |

What this means in practice:

- **Sharing a link, or setting the preview image for your own site or blog?** 1200 × 627 is the right size — it's LinkedIn's stated minimum for `og:image`. This preset is made for that.
- **Uploading a photo directly to a post?** 1200 × 627 is allowed (1.91:1 is inside the 3:1–4:5 range), but it's the shortest shape in the feed. Square and portrait images take more screen height, especially on phones. For 1080 px wide square or 4:5 portrait images, the [1080 × 1080](/resize-image-instagram-post) and [1080 × 1350](/resize-image) presets produce exactly those sizes — the names say Instagram, but the pixels are what matter.
- **Profile banner?** That's a different shape: [LinkedIn Banner, 1584 × 396](/resize-image).

Images outside the 3:1–4:5 range are centered and cropped by LinkedIn to fit. Also note that once posted, photos can't be edited or resized — fix the image before you publish.

### Link previews vs. uploaded images

These behave differently, and mixing them up causes most "wrong image" complaints.

**Link preview.** When you paste a URL, LinkedIn fetches the page and reads its Open Graph tags. The image comes from the website's `og:image`, not from your computer. To change it, the site owner replaces that image (ideally 1200 × 627, under 5 MB) — then you refresh LinkedIn's copy with **Post Inspector**: enter the URL and check the preview. A refresh only affects new posts; existing posts keep their old preview. If a correct image still doesn't appear, LinkedIn says the site may be blocking it from fetching the image, or the image sits in a protected directory.

**Uploaded image.** When you attach a picture, that file is what shows, at the size and shape you uploaded (within LinkedIn's ratio limits). This preset works for both cases, but only the uploaded one is under your direct control.

### What Fill cuts from your image

1.91:1 is wide, so most images lose something:

| Original | Fill (crop) | Fit (no crop) |
|---|---|---|
| 1920 × 1080 slide or screenshot (16:9) | about 7% of the height trimmed | 1115 × 627, about 43 px bars on each side |
| 4032 × 3024 phone photo (4:3) | 30% of the height trimmed | 836 × 627, 182 px bars on each side |
| 3024 × 4032 portrait photo | 61% of the height trimmed | 470 × 627, 365 px bars on each side |
| 1080 × 1080 square | 48% of the height trimmed | 627 × 627, 287 px bars on each side |

For 16:9 slides and screenshots, Fill is almost free. For portrait photos, Fill keeps only a band from the middle, and Fit leaves large bars. Better: crop the part you want in [Crop Image](/crop-image) first (16:9 is the closest preset ratio there; Fill trims the small remainder), or post the photo as a portrait instead.

Bars from Fit are white in a JPG. On a white feed card that looks intentional; in dark mode it doesn't. If that bothers you, start from a PNG — bars stay transparent — or crop instead.

### Why LinkedIn images look blurry

- **The source was too small.** LinkedIn's own help notes that small, low-resolution photos may appear in low quality. This preset will enlarge a small image to 1200 × 627, but enlarging only stretches the pixels — it can't add detail. Start from at least 1200 px wide.
- **Small text.** Slides and infographics with tiny text become unreadable on a phone, where the image is shown at a fraction of 1200 px. Fewer words, bigger type.
- **Repeated saving.** A screenshot of a screenshot, or a JPG re-saved by several apps, collects compression artifacts. Export the original slide or design straight to PNG or JPG, then resize once.
- **Wrong shape.** If the image doesn't match the shape it's shown in, LinkedIn crops or scales it again. Uploading the exact size avoids a second resize.

A 1200 × 627 JPG at 92% is well under every limit in the table above. A PNG of that size can't exceed 5 MB either (uncompressed, 1200 × 627 RGBA is about 3 MB), though a noisy photo saved as PNG could get close to the 3 MB Page limit — use JPG for photos. If you need to go smaller, [Compress Image](/compress-image) reduces file size without changing dimensions.

The image is processed in your browser and never uploaded.
