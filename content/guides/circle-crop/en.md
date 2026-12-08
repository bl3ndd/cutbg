---
title: "Circle crop: round PNGs, transparency and avatar sizes"
updated: 2026-11-13
---

### What the tool produces

Drop an image and you get a **round PNG with transparent corners**. There are no settings: the tool takes the largest square from the center of the image, cuts a circle out of it with a smooth (anti-aliased) edge, and makes everything outside the circle fully transparent.

- **Size:** the diameter equals the shorter side of your image. A 4032 × 3024 phone photo becomes 3024 × 3024; a 1080 × 1920 screenshot becomes 1080 × 1080. Nothing is scaled up or down.
- **Format:** always PNG, whatever you upload (JPG, PNG, WebP, HEIC…), because only PNG keeps the transparent corners.
- **Name:** the original name plus `-circle`, e.g. `me-circle.png`.
- **Very large images** (over about 16.7 megapixels) are scaled down first, because browsers can't draw bigger canvases. A note tells you when that happens.

### When the subject isn't in the middle

The circle is always centered, so a face near the edge of a group photo gets cut off. Fix it in two steps:

1. Open the photo in [Crop Image](/crop-image), choose **1:1**, and drag the square so the face sits in the middle with room around it.
2. Drop that square here. Because it's already square, the circle touches all four edges of your selection — what you framed is what you get.

Anything in the corners of the square disappears. For a head-and-shoulders shot, keep the top of the hair and the chin well inside the frame.

### Do you need a round file at all?

Usually not for social profiles. Most platforms take a **square** upload and apply their own mask (a circle, or a rounded square in some apps) when they display it. Uploading a transparent round PNG there gains nothing and can cause the background problem described further down.

A round PNG is the right choice when *you* control the layout and nothing will mask it for you: email signatures, slides, documents, "our team" pages, stickers and badges.

### Official avatar requirements (checked November 2026)

From each platform's own help pages. Where a platform publishes no pixel size, we don't guess one.

| Platform | Size requirement | File limit | Formats |
|---|---|---|---|
| LinkedIn (profile photo) | 400 × 400 to 7680 × 4320 px | 8 MB | PNG, JPG (no GIF) |
| LinkedIn (company Page logo) | 400 × 400 recommended, 268 × 268 min | 3 MB | PNG, JPEG |
| X (Twitter) | 400 × 400 recommended | 2 MB | JPEG, GIF, PNG |
| YouTube | renders at 98 × 98 px | 15 MB | JPG, GIF, BMP, PNG (no animated GIF) |
| Facebook Page | upload 320 × 320; shown at 176 × 176 (desktop), 196 × 196 (phones) | — | — |
| Slack | 512 × 512 min, 1024 × 1024 max | — | — |
| GitHub | about 500 × 500 recommended, under 3000 × 3000 | 1 MB | PNG, JPG, GIF |

Two practical points from this table. Slack asks for at least 512 × 512, so a round avatar cut from a 400 px image is too small there. And GitHub's 1 MB cap is easy to exceed with a full-size round PNG: a full-resolution circle from a phone photo, saved as PNG, will almost certainly be over 1 MB, so shrink it with [Resize Image](/resize-image) first.

### Why a transparent avatar shows a white or black background

You made a perfect round PNG, uploaded it, and now there's a white or black square behind the circle. The usual causes:

- **The platform converted it to JPEG.** Services often re-save uploaded avatars to save space, and JPEG can't store transparency. The transparent corners have to be filled with *something*, and the result depends on the software: some fill white, some fill black. We tested a browser's own JPEG encoder: transparent corners came out black (`#040000`).
- **The platform shows its own background.** If the avatar frame is a rounded square or the app draws your picture on a colored tile, the transparent corners let that color through.
- **The viewer, not the file.** Some galleries, chat previews and file managers draw transparent areas on black, gray or white. The file is still transparent; place it on a page or open it in the browser to check.

The fix is the same in every case: give the corners a real color. Run the photo through [Remove Background](/remove-background), pick a solid background color there, and either upload that square directly or circle-crop it afterwards. Then there's nothing left for a platform to fill.

### PNG or JPG for a round avatar?

| | PNG (what this tool outputs) | JPG |
|---|---|---|
| Transparent corners | Kept | Impossible — corners filled with a solid color |
| File size for a photo | Large | Several times smaller |
| Best for | Signatures, slides, web pages on colored backgrounds | Platforms that mask to a circle anyway |

If you need a JPG — for a strict upload limit, say — convert with [PNG to JPG](/convert-image): the corners turn white, which is invisible on white pages but shows as a white square on dark or colored backgrounds. On a dark site, prefer PNG.

### Getting a sharp result

Avatars appear small, but high-density screens show them at two to three times their nominal pixel size. Start from at least 400–500 px of real detail around the face. Since this tool never enlarges, a blurry tiny source stays tiny — the output can't be sharper than the middle of your original.

For a square profile photo at an exact pixel size, use [Resize Image](/resize-image) or the [WhatsApp DP preset](/resize-image-whatsapp-dp) (500 × 500) instead of a circle; for small icons, see the [Favicon Generator](/favicon-generator).
