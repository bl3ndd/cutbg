---
title: "3×4 cm photo (354×472 px): pixel math, where it's required, printing"
updated: 2026-11-23
---

### What this page makes

- **Exactly 354 × 472 px.** 3 cm is 30 mm ÷ 25.4 × 300 = 354.3 px, and 4 cm is 472.4 px, rounded to whole pixels. The ratio is exactly 3:4, so printed at 300 DPI it comes out 3 × 4 cm.
- **The format follows your file.** A JPEG stays JPEG (saved at 92% quality), a PNG stays PNG, a WebP stays WebP. Most forms want JPG, so start from a JPEG or run the result through [Convert Image](/convert-image).
- **No file-size limit.** Unlike the passport preset, this page doesn't squeeze the file under a KB cap. The size is shown under the result.
- **No metadata.** GPS, camera and date are dropped when the image is redrawn.
- **No DPI value in the file.** We checked the bytes Chrome writes: the JPEG header says "no units", and the PNG has no resolution chunk. Nothing in the file says "300 DPI".
- **Fill** scales the photo to cover the frame and trims whatever sticks out, **around the center**. **Fit** keeps the whole photo and pads the gaps: white in a JPEG, transparent in a PNG or WebP.

What it doesn't do: find your face, check head size, or change the background.

### The same 3 × 4 cm at other resolutions

"3 × 4 cm" is a print size. The pixel count depends on the DPI you print at:

| DPI | Pixels | Note |
|---|---|---|
| 150 | 177 × 236 | Looks soft in print |
| 300 | **354 × 472** | What this page makes |
| 600 | 709 × 945 | Same print size, twice the detail |

If a form wants more pixels, or a minimum file size the 354 × 472 file misses, make the 600 DPI version. Crop the photo to 3:4 first, then type 709 × 945 in [Resize Image](/resize-image).

### Where 3 × 4 cm is actually required

Checked against official sources in November 2026:

| Document | What the official source says | Use this page? |
|---|---|---|
| Indonesian school diploma (ijazah SD/SMP/SMA, Paket A/B/C) | The photo box on the official form reads "pasfoto 3x4 cm hitam putih atau berwarna" (black-and-white or color). Source: Permendikbudristek No. 58 of 2024, Annex I | **Yes** |
| Indonesian civil-service registration (SSCASN) | A formal pas foto with a **red** background (BKN's 2025 PPPK announcement). For the 2021 round, indonesiabaik.id listed JPG, max 200 KB, and 100–300 KB for the formal photo uploaded after choosing a position. No size in cm is given | **Yes**, then check the KB limit of your round |
| Indonesian passport | imigrasi.go.id lists "Pengambilan foto dan sidik jari" (photo and fingerprints) as a step of the application: the photo is taken there | **No** |
| Vietnamese ID card (thẻ căn cước) | Under Article 23 of the 2023 Law on Identification, the officer captures the face photo, fingerprints and iris (reported by the Hà Tĩnh provincial portal) | **No** |
| Thai passport | The Foreign Ministry's e-passport manual lists recording the face image, all 10 fingerprints and the iris at the counter | **No** |

We didn't find a current Vietnamese or Thai government form that asks for a 3 × 4 cm print. If a Thai form asks for "1 นิ้ว" or "2 นิ้ว", that's an inch-based size, not 3 × 4 cm: ask the office for the exact millimeters. Rules for civil-service rounds change every year, so read the announcement for your round.

### Getting the head in the right place

A phone photo taken upright is usually 3:4 already. An iPhone 13 Pro, for example, saves 3024 × 4032. So Fill trims nothing: the whole frame is scaled down about 8.5×, and if you're a small figure in a room, you stay one.

So crop first:

1. Open the photo in [Crop Image](/crop-image) and choose **Free**. It has no portrait 3:4 preset (its ratios are 1:1, 4:3, 3:2 and 16:9, all landscape).
2. Frame from just above the hair to the upper chest, face centered left to right, with a little spare room on the sides.
3. Drop the crop here and keep **Fill**. The extra is trimmed evenly from both sides to make exactly 3:4.

### Background color

The Indonesian sources above ask for red (SSCASN, and also the SKCK police certificate for Indonesian citizens). The diploma format names no background. Use the color your form asks for; don't guess.

[Remove Background](/remove-background) can swap the background for white or any color you pick. Note the order of formats: it always saves PNG, this page keeps PNG as PNG, so convert to JPG at the end with [Convert Image](/convert-image) if the form wants JPG. A plain wall of the right color avoids rough edges around hair.

### Printing at home or at a photo shop

Because the file carries no DPI value, the printer has to be told the size. If a program assumes 72 DPI, the same 354 px comes out 12.5 cm wide; at 96 DPI, 9.4 cm. Either way it's wrong. So:

- **At home:** in the print dialog, set the image size to 3 × 4 cm (30 × 40 mm) by hand. Don't use "fit to page".
- **At a shop:** say it's 3 × 4 cm, or bring a ready print sheet.

A standard 4 × 6 in (10.2 × 15.2 cm) photo print at 300 DPI is 1200 × 1800 px. Laid out landscape (1800 × 1200), it fits **ten** 3 × 4 cm photos: five across (1770 px) and two down (944 px). Upright (1200 × 1800) it fits only nine, in a 3 × 3 grid. cutbg doesn't build print sheets, so make a 1800 × 1200 canvas in any image editor, paste the photo ten times edge to edge, and order it as a normal 4 × 6 print with no fit or fill cropping.

### Troubleshooting

- **Head cut off, or too much chest:** crop first, as above.
- **File too big for the form:** run the result through [Compress to 100 KB](/compress-image-to-100kb), or [20 KB](/compress-image-to-20kb) for strict forms. It lowers quality first and only reduces pixels if that's not enough, so check the dimensions afterward.
- **File too small for the form** (a minimum such as 100 KB): make the 709 × 945 version instead.
- **Form rejects PNG:** convert to JPG with [Convert Image](/convert-image).

### Checking that nothing is uploaded

Open your browser's DevTools (F12), go to the **Network** tab and drop a photo here. No request carries your image: decoding, resizing and encoding all happen on a canvas in the page.
