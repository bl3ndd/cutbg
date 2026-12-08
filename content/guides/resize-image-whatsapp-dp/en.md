---
title: "WhatsApp DP 500×500: a sharp square profile photo, and what WhatsApp doesn't say"
updated: 2026-11-23
---

### What this page outputs

A square image of exactly **500 × 500 pixels** for a WhatsApp profile photo (DP).

- **Fill (crop)**, the default, scales the photo to cover the square and trims the overflow equally from both sides. The square comes from the **center** of the photo; there's no face detection.
- **Fit (no crop)** keeps the whole photo and pads the rest of the square: **white** in a JPG, **transparent** in a PNG or WebP.
- **Format follows your file:** JPG stays JPG (quality 92%), PNG stays PNG, iPhone HEIC becomes JPG. In Safari a WebP comes out as JPG, or PNG if it has transparency.
- **Location and camera data (EXIF, GPS) are removed** before you download. The file is named like `me-whatsapp-dp.jpg`.

### Is 500 × 500 an official WhatsApp size?

No. WhatsApp's Help Center ("How to edit your profile", checked November 2026 for Android, iPhone and Web) explains how to take or upload a profile photo but gives **no pixel size, file size or format** for it. The developer reference for WhatsApp Business profiles doesn't list one either.

500 × 500 is simply a safe square: plenty of pixels for the small thumbnail next to your name in a chat, and still a light file as a JPG. If your original is a large, sharp photo, a bigger square works too. You can enter any size in [Resize Image](/resize-image). What matters most is that the image is square and the face is where you want it, because you can't control what the app does to the file after upload.

### Who sees the photo

WhatsApp's privacy help page says that by default **any user can see your profile photo**, not only your contacts. You can change that under **Settings → Privacy → Profile photo**: Everyone, My contacts, My contacts except…, or Nobody.

That's worth knowing before you pick a picture. This page removes the EXIF and GPS data in the file. It can't remove what's in the picture itself, like a house number or a street sign behind you.

### Getting the face in the right place

Fill always cuts from the middle. For typical sources:

| Original | Fill keeps | Fit gives |
|---|---|---|
| 3024 × 4032 portrait selfie (3:4) | the middle 75% of the height; 12.5% off the top and bottom | 375 × 500 photo, 62–63 px bars left and right |
| 4032 × 3024 landscape photo (4:3) | the middle 75% of the width | 500 × 375 photo, 62–63 px bars top and bottom |
| 1080 × 1920 Story or screenshot (9:16) | the middle 56% of the height | about 281 × 500, 109 px bars left and right |

In a selfie, the face usually sits in the upper half, so the 12.5% Fill takes off the top can clip your hair. Two ways around it:

1. **Crop first.** Open the photo in [Crop Image](/crop-image), choose **1:1** and place the square with your face in the middle and some space above the head. Then drop the square here; Fill has nothing left to cut.
2. **Use Fit** if the whole photo should stay. With a JPG you get white bars, which look intentional on a light background. Transparent bars from a PNG are left for the app to display however it does, so for a predictable result, convert the PNG to JPG first with [Convert Image](/convert-image).

If you want to see how the photo reads as a circle, run the square through [Circle Crop](/circle-crop). The circle drops the four corners, about 21.5% of the square's area (1 − π/4). Keep anything important away from the corners. But upload the square, not the round PNG: a round PNG's transparent corners would just be filled in by whatever the app puts there.

### Want a cleaner background?

[Remove Background](/remove-background) cuts you out and lets you put a solid color behind you. Then bring that image here.

### Step by step

1. Drop your photo (JPG, PNG, WebP or HEIC). On a phone, the file picker opens your gallery.
2. Keep **Fill**, or switch to **Fit**. Check the preview.
3. Download. The size line shows `500 × 500 px` and the file size.
4. In WhatsApp, open your profile photo in Settings, choose to upload a photo, and select the downloaded file.

### If it still looks wrong

- **Blurry:** the source was smaller than 500 px, for example a small image saved from a website or a screenshot. Use the original from your camera roll.
- **Hair or chin cut off:** Fill took the center of a photo where the face wasn't centered. Crop to a square yourself first, as described above.
- **Odd color in the corners or bars:** the file was a PNG with transparency, and the app decided what to show there. Use a JPG, or a PNG with a solid background.

### Privacy you can check

The photo never leaves your device: it's resized on a canvas in the browser. Open developer tools, go to **Network**, and drop the photo. You'll see no upload. Airplane mode works too: load the page, switch it on, then resize a JPG or PNG.
