---
title: "4×6 cm photo (472×709 px): sizes, passport rules and printing"
updated: 2026-11-23
---

### What this page makes

- **Exactly 472 × 709 px.** 4 cm is 40 mm ÷ 25.4 × 300 = 472.4 px, and 6 cm is 708.7 px, rounded to whole pixels. Printed at 300 DPI, that's 4 × 6 cm (the ratio is 2:3, off by under a pixel from rounding).
- **The format follows your file.** JPEG in, JPEG out (92% quality); PNG stays PNG; WebP stays WebP. For a JPG-only form, start from a JPEG or use [Convert Image](/convert-image) afterward.
- **No KB cap.** The page doesn't compress to a size limit. The file size is shown under the result.
- **No metadata.** GPS, camera and date are removed.
- **No DPI value in the file.** We checked what Chrome writes: the JPEG header says "no units", the PNG has no resolution chunk.
- **Fill** covers the frame and trims the overflow **around the center**. **Fit** keeps the whole photo and pads the rest: white in a JPEG, transparent in a PNG or WebP.

What it doesn't do: detect your face, measure head size, or check the background.

### What happens to a phone photo

4 × 6 cm is narrower than a phone photo. An upright phone shot is 3:4 (an iPhone 13 Pro saves 3024 × 4032), while 4 × 6 cm is 2:3. Here's what each mode does with that 3024 × 4032 photo:

| Mode | What you get |
|---|---|
| **Fill** | Scaled to 532 × 709, then about 30 px are trimmed from **each side** (11% of the width). Top and bottom stay. |
| **Fit** | Scaled to 472 × 629, then a band of about 40 px is added **above and below**: roughly 3.4 mm each when printed. |

For an ID photo, Fill is almost always right: the sides of a portrait are background anyway. Fit leaves visible bars, which many offices won't accept.

### The same 4 × 6 cm at other resolutions

| DPI | Pixels | Note |
|---|---|---|
| 150 | 236 × 354 | Soft in print |
| 300 | **472 × 709** | What this page makes |
| 600 | 945 × 1417 | Same print size, more detail |

For the 600 DPI version, crop the photo to 2:3 first, then type 945 × 1417 in [Resize Image](/resize-image).

### Where 4 × 6 cm is actually required

Checked against official sources in November 2026:

| Document | What the official source says | Use this page? |
|---|---|---|
| Vietnamese passport, applying in Vietnam (forms TK01, TK01a) or abroad (TK02, TK02a) | Photo **4 cm × 6 cm**, **white** background, taken within 6 months, facing straight, bare head, face and both ears visible, no glasses, neat clothes. Source: forms issued with Circular 69/2026/TT-BCA of 22 May 2026 | **Yes**, printed at 4 × 6 cm |
| Indonesia, CPNS at the Ministry of Defence (2024 round, DRH stage) | A file of a recent formal pas foto, black-and-white clothes, **4 × 6 cm**, **red** background. Source: Kemhan announcement PENG/1/I/2025 | **Yes**. Other agencies write their own rules |
| Indonesian police certificate (SKCK) | **Red** background for Indonesian citizens, under Perpol 1/2026 (as summarized by Hukumonline, June 2026). The 4 × 6 cm size was written in the older Perpol 6/2023, which it replaced; we couldn't confirm the size in the new text | Probably. Ask your Polres |
| Indonesian passport | Photo and fingerprints are taken during the application (imigrasi.go.id) | **No** |
| Thai passport | The face image is recorded at the counter (Foreign Ministry e-passport manual) | **No** |
| Thai e-Visa (Royal Thai Embassy in Singapore) | Plain white or off-white background, head about 70% of the photo height. No size in cm or pixels | Not a fixed 4 × 6 |

We didn't find a Thai government form that asks for a 4 × 6 cm print.

**About the "300 dpi" online rule in Vietnam.** CafeF (5 November 2026, a news report, not an official page) writes that photos for online passport applications must be JPEG with at least 300 dpi; the photo notes on forms TK01, TK01a and TK02a themselves don't mention dpi. This page gives you the pixel count of 4 × 6 cm at 300 DPI, but it doesn't write a DPI number into the file. If the portal reads that number and rejects the photo, the pixels aren't the problem; this tool can't add the value.

### Framing and background

Fill cuts from the sides, never the top or bottom. So if the top of your head is near the edge of the original, it stays near the edge. Before resizing, open the photo in [Crop Image](/crop-image), choose **Free** (its presets are landscape only: 1:1, 4:3, 3:2, 16:9), and frame from a little above the hair to the upper chest. Drop the crop here and keep Fill.

Backgrounds differ by country: **white** for the Vietnamese passport, **red** for the Indonesian forms above. [Remove Background](/remove-background) can put white or any picked color behind you. It saves PNG, and this page keeps PNG as PNG, so finish with [Convert Image](/convert-image) when the form wants JPG.

### Printing

The file has no DPI value, so the printer must be told the size. If a program assumes 72 DPI, 472 px prints 16.7 cm wide; at 96 DPI, 12.5 cm. In the print dialog, set the size to 4 × 6 cm (40 × 60 mm) yourself, with no "fit to page".

A standard 4 × 6 **inch** print (10.2 × 15.2 cm, the same number but a different unit) is 1200 × 1800 px at 300 DPI. It holds **four** 4 × 6 cm photos: two across (944 px) and two down (1418 px). Turned sideways it fits only three. cutbg doesn't make print sheets: paste the photo four times on a 1200 × 1800 canvas in any editor and order a normal 4 × 6 in print with no cropping.

### Troubleshooting

- **Top of the head cut off:** the original was framed too tight. Crop first, as above.
- **Bars above and below:** you're on Fit. Switch to Fill.
- **File too big for an upload:** use [Compress to 100 KB](/compress-image-to-100kb) or [250 KB](/compress-image-to-250kb). It lowers quality before pixels, so check the dimensions afterward.
- **Form rejects PNG:** convert to JPG with [Convert Image](/convert-image).

### Checking that nothing is uploaded

Open DevTools (F12) → **Network**, then drop a photo here. No request carries the image: it's decoded, resized and encoded on a canvas inside the page.
