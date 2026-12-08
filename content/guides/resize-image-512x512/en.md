---
title: "512×512 image: Google Play icons, Telegram stickers and PWA icons"
updated: 2026-11-23
---

### What this page outputs

A square image of exactly **512 × 512 pixels**.

- **Fill (crop)**, the default, scales the image to cover the square and trims the overflow from both sides, keeping the **center**.
- **Fit (no crop)** keeps the whole image and pads the rest: **transparent** if the result is PNG or WebP, **white** if it's JPG.
- **Format follows your file**, and for 512 × 512 this matters more than anywhere else:
  - PNG stays **PNG**, with transparency.
  - **SVG** and **GIF** come out as PNG. An SVG is first drawn at 2048 px on its long side, then scaled down, so a logo stays crisp. An animated GIF keeps only its first frame.
  - WebP stays WebP where the browser can save it (not Safari, where it becomes PNG if it has transparency, JPG if not).
  - **JPG stays JPG**, and iPhone HEIC becomes JPG. A JPG has no transparency and isn't accepted by the uses below that ask for PNG.
- **Metadata is removed**; the file is named like `logo-512x512.png`.

So if you need a PNG and only have a JPG, convert it first with [Convert Image](/convert-image), then resize here.

### Where 512 × 512 is required

From the official documentation, checked November 2026:

| Use | Official spec | Source |
|---|---|---|
| Google Play app icon | 512 × 512 px, 32-bit PNG with alpha, max 1024 KB | Play Console Help, "Add preview assets to showcase your app" |
| Google Play icon design | sRGB; full square, no rounded corners or shadow in the file: Google Play applies the mask (corner radius 30% of icon size) and the shadow itself; transparent areas show the Play UI's background color | Android Developers, "Google Play icon design specifications" |
| Telegram static sticker | one side exactly 512 px, the other 512 px or less; PNG or WEBP | core.telegram.org/stickers |
| Telegram custom emoji | exactly 100 × 100 px (not this size) | same page |
| Installable web app (PWA) | Chromium needs at least a 192 × 192 and a 512 × 512 icon in the manifest | web.dev, "Add a web app manifest" |
| Maskable PWA icon | important content inside a centered circle with a radius of 40% of the icon width; the outer edge may be cropped | web.dev, "Adaptive icon support in PWAs with maskable icons" |

### Google Play icon: what to watch

- **Use Fill, or start from a square.** Fit on a PNG leaves transparent bars, and Google says transparent areas show the Play UI's background color. For Play, the square should be filled edge to edge.
- **Leave the corners square.** Don't round them or add a drop shadow; Play does both.
- **File size.** An uncompressed 512 × 512 image with alpha is exactly 1,048,576 bytes (512 × 512 × 4). PNG compression makes most icons much smaller, but a noisy photo saved as PNG can come close to the 1024 KB cap. The result card shows the file size, so check it before you upload.

### Telegram sticker: a working recipe

1. Run the picture through [Remove Background](/remove-background). It gives you a PNG with a transparent background, which Telegram's sticker page suggests to make a sticker stand out.
2. Drop that PNG here and choose **Fit**. The whole cut-out is kept and the leftover space is transparent, so the result is 512 × 512 PNG. Both sides are 512, which meets the "one side exactly 512" rule.
3. Upload it to a pack with Telegram's **@Stickers** mini app, which the same page points to.

Fill would also give 512 × 512, but it crops a non-square cut-out. Fit is the safer choice for stickers. Animated (.TGS) and video (.WEBM) stickers are a different format, and this page doesn't make them.

### PWA icon: the safe zone

At 512 px, the maskable safe zone is a centered circle about 410 px across (radius 40% = 204.8 px). This page can't add that margin for you. Fill crops toward the edges and Fit only pads the short side. If your logo fills the whole square, add the margin in the artwork before resizing. Chrome DevTools can show it: in the **Application** panel, the **Icons** section has "Show only the minimum safe area for maskable icons".

If you need the whole set for a website, the [Favicon Generator](/favicon-generator) makes it from one image: the 512 × 512 and 192 × 192 PNGs, a `site.webmanifest` that points to them, and the 16–48 px tab icons.

### What Fill cuts

For a non-square source, Fill keeps the middle square: a 4:3 photo loses 25% of its width, a 16:9 banner 44%. For a logo with text, that usually cuts letters. Use Fit or crop to 1:1 in [Crop Image](/crop-image) first. A source smaller than 512 px is enlarged, and edges get soft. For a logo, start from the SVG or the biggest PNG export you have.

### Privacy you can check

The image is resized on a canvas in your browser. Developer tools → **Network**: drop a file and you'll see no upload request. With the page already open, airplane mode doesn't stop it either (for JPG, PNG, WebP, SVG and GIF).
