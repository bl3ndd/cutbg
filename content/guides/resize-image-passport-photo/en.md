---
title: "Passport photo 2×2 (600×600): sizes, head rules and printing"
updated: 2026-11-23
---

### What this page makes

- **Exactly 600 × 600 px, always JPEG.** Printed at 300 DPI, 600 px is 2 inches, which is the US 2 × 2 in format.
- **At most 240 KB (240,000 bytes).** That's the US visa photo limit. The tool saves at 92% quality and only lowers it if the file would go over. In practice it rarely has to: three test photos (two portraits and one busy street shot) came out at **53 KB, 67 KB and 125 KB**, all at full quality.
- **No metadata.** GPS, camera and date are removed.
- **No DPI value in the file.** The JPEG doesn't say "300 DPI", so when you print it, set the size to 2 × 2 in yourself.
- **Fill** scales the photo to cover the square and trims the edges, cut **around the center**. **Fit** keeps the whole photo and adds white bars.

What it doesn't do: detect your face, measure your head, or check the background. The crop is always centered, so if your face isn't in the middle of the original, crop first (see below).

### Which documents this size actually fits

Checked against official sites in November 2026:

| Document | Official spec | Use this page? |
|---|---|---|
| US visa (DS-160, Diversity Visa) | Square JPEG, 600 × 600 to 1200 × 1200 px, ≤ 240 KB, sRGB color | **Yes** |
| US passport, paper application | Printed 2 × 2 in (51 × 51 mm), taken in the last 6 months | **Yes**, printed at 2 × 2 in |
| US passport, online renewal | JPG, PNG or HEIC, **54 KB to 10 MB** | Usually no. Upload the phone photo. A plain portrait at 600 × 600 can come out under 54 KB (one of ours was 53 KB) |
| Indian passport (Passport Seva) | Photo **not required** at a Passport Seva Kendra or Post Office PSK: it's taken there, with your biometrics. Only applications at other collection centres need a printed colour photo, 4.5 × 3.5 cm, plain white background; computer prints not accepted | **No** |
| India e-Visa | Square JPEG, 10 KB to 1 MB | **Yes** |
| India regular visa | Square, 350 × 350 to 1000 × 1000 px, ≤ 300 KB | **Yes** |
| UK passport, online | At least 600 × 750 px, 50 KB to 10 MB. The service crops it for you: don't crop | **No.** Upload the uncropped original |
| UK passport, printed | 35 × 45 mm, head 29–34 mm, cream or light-grey background, taken in the last month | No. 35 × 45 mm is 413 × 531 px at 300 DPI: crop to that shape with [Crop Image](/crop-image), then set the size in [Resize Image](/resize-image) |
| Germany, passport and Schengen visa | 35 × 45 mm, face 32–36 mm (70–80% of the height) | No. 35 × 45 mm is 413 × 531 px at 300 DPI: crop to that shape with [Crop Image](/crop-image), then set the size in [Resize Image](/resize-image) |
| Canada passport | 50 × 70 mm, face 31–36 mm, taken by a commercial photographer; home prints not accepted | **No** |

Other Schengen countries can set their own details, so check the consulate you're applying through.

### Head size and eye line, in pixels

The US rule is that the head, from the bottom of the chin to the top of the hair, takes up **50–69% of the image height**, and the eyes sit **56–69% of the way up from the bottom**. On a 600 × 600 file that works out to:

| Measurement | Allowed range |
|---|---|
| Chin to top of hair | 300–414 px |
| Eye line, from the top edge | 186–264 px |

For a printed photo, the State Department says 1 to 1⅜ in (25–35 mm) from chin to top of head. At 300 DPI that's the same 300–413 px. So aim for a head a bit over half the height of the frame, with the eyes slightly above the middle.

### Getting the crop right

Most phone photos are 3:4 portrait shots with the face in the upper third. Fill would cut the middle square, which can clip the top of your head or leave too much chest.

1. Open the photo in [Crop Image](/crop-image), pick **1:1**, and frame it so the head fills about 55–60% of the square, centered left to right, eyes a little above the middle.
2. Drop the cropped square here and keep **Fill**. Since it's already square, nothing more gets cut. It's just scaled to 600 × 600 and kept under 240 KB.
3. Open the result and check it against the pixel ranges above.

Have someone else take the photo from a few feet away, not at arm's length. Stand against a plain white or off-white wall with even light from the front.

[Remove Background](/remove-background) can put a white background behind you. Keep in mind that official rules ban altered photos. The UK says "not altered by software", Canada says "unaltered", and the US rejects filters and retouching. Shooting against a real plain wall is safer than editing.

### Printing on a 4 × 6 sheet

A 4 × 6 in photo print at 300 DPI is 1200 × 1800 px. That fits six 600 × 600 copies exactly: two across, three down. One standard print gives you spares for the next application.

cutbg doesn't make print sheets yet. In any image editor, create a 1200 × 1800 px canvas, paste the photo six times edge to edge, and save. Order it as a normal 4 × 6 print with no "fit" or "fill" cropping, then cut along the edges. Use photo paper. The State Department asks for matte or glossy photo-quality paper.

### Why photos get rejected

The US State Department's top reasons, from its 2016 campaign:

- glare on glasses (since November 2016, glasses aren't allowed in US passport and visa photos without a medical statement);
- a photo that's too light or too dark;
- a photo that's too old (it must be from the last 6 months);
- the wrong head size, from standing too close or too far;
- low image quality or poor paper.

Other common ones: shadows on the face or background, beauty filters or retouching, hair over the eyes, and a tilted head. The UK also asks for a plain expression with the mouth closed, and it rejects other people or objects in the frame, red eye, and any cropping or editing of the digital photo.

If a form also has a tighter file-size cap, run the 600 × 600 file through [Compress to 100 KB](/compress-image-to-100kb) or a smaller preset. It lowers quality first and only reduces pixels if quality alone isn't enough, so check the dimensions afterward.
