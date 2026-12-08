---
title: Pixelate or blur part of a photo so it actually stays hidden
updated: 2026-11-13
---

### How to cover one area

1. Drop a photo. A green box appears over the middle of it.
2. Drag the box onto what you want hidden. Drag the round handle at its bottom-right corner to resize it. The box can't be smaller than 5% of the picture's width or height.
3. Pick **Pixelate** or **Blur**, and set **Strength** (4 to 40, default 14).
4. Press **Apply**. The result appears below with a download button. The file keeps the original name plus `-censored`.

Each Apply starts again from the photo you loaded, so only **one box per result** is applied. Moving the box and pressing Apply again replaces the earlier area, it doesn't add a second one. To hide two things (a face and a plate, say), download the first result, load that file with *Change image*, and cover the second area.

Make the box a little bigger than the thing you're hiding. A strip of untouched pixels at the edge of a plate or a name tag can be enough to read a character or two.

### What Strength means in pixels

Strength is measured in pixels of the **full-size photo**, not the preview on your screen.

- **Pixelate:** strength 14 means blocks of about 14 × 14 pixels, each filled with one flat color taken from that patch.
- **Blur:** strength 14 is the blur radius in pixels.

So the same setting is strong on a small screenshot and weak on a 12-megapixel photo. What counts is how many blocks cover the thing you're hiding:

| Thing to hide, width in the photo | Strength 14 | Strength 40 (max) |
|---|---|---|
| Face, 120 px | about 9 blocks across | 3 blocks |
| Face, 400 px | about 29 blocks | 10 blocks |
| Line of text, letters 20 px tall | about 1.5 blocks per letter height | under 1 block |

Twenty or more blocks across a face is a recognizable mosaic. Aim for a handful. If max strength still leaves too many blocks, make the box bigger than the face. That doesn't add more blocks, but it does hide the face's outline and hairline. Or shrink the whole photo first with [Resize image](/resize-image): at half the width, the same strength makes blocks twice as big relative to the face.

### Pixelate or blur?

Both destroy fine detail. Neither is a solid black bar, and the difference matters for some uses:

| | Pixelate | Blur |
|---|---|---|
| Looks like | Big colored squares | A soft smear |
| Hides | Fine detail inside each block | Fine detail within the radius |
| Leaves | Average colors, a rough shape | Overall colors, outlines at low strength |
| Good for | Text, numbers, documents, license plates | Faces and backgrounds where a softer look is fine |

At the same strength, pixelate usually removes more readable detail from text, because each block becomes one flat color. Blur at a low radius can leave letters guessable, especially large, bold ones.

### Can pixelation or blur be reversed?

Not in the "zoom and enhance" sense. The detail is gone from the pixels, and this tool saves only the covered version. But two kinds of attack work better than most people expect:

- **Matching against candidates.** If someone can guess what's under the mosaic, they can pixelate each guess the same way and compare. Depix, an open-source proof of concept, recovers text from pixelated screenshots like this. It renders candidate text in the same font and size and matches it block by block. Typed text in a known font (passwords, card numbers, chat messages) is the riskiest case. Short strings with few possible values, like a 4-digit code, are even easier.
- **Recognition, not reconstruction.** In a 2016 study (McPherson, Shokri and Shmatikov), a neural network trained on a set of known people identified faces through mosaics and YouTube-style blur far better than chance. With 16 × 16-pixel blocks on 92 × 112-pixel face photos, only about 6 to 7 blocks across, it still picked the right person 96% of the time out of 40. The same paper found that 8 × 8 blocks on handwritten digits left them readable to the network 83% of the time.

The practical rule: **pixelation hides things from casual viewers, not from someone who already has a short list of what it might be.** For anything that would cause real harm if read (a full card number, a password, a home address), crop it out of the picture entirely with [Crop image](/crop-image). For important documents, don't share the photo at all.

### What to cover before you post

- **License plates**, including partial ones and plates reflected in shop windows.
- **Faces** of kids, bystanders and anyone who didn't agree to be posted.
- **House numbers, street signs, and the view from your window.** People find locations from these all the time.
- **Documents and screens:** boarding passes (the barcode holds your booking details), tickets, ID cards, prescriptions, letters on the table, laptop screens, and the notifications on a phone screenshot.
- **Name tags, badges, school uniforms** with logos.
- **QR codes and barcodes.** They're readable even when tiny. Cover them completely.

### Metadata in the result

The output contains **no metadata**. The image is redrawn on a canvas and saved fresh, so the GPS location, camera model and date from the original don't come along. That matters, because covering a house number does nothing if the photo's GPS tag points to the same house. To check any image for leftover tags, use the [EXIF viewer](/exif-viewer). To strip a photo without editing it, use [Remove metadata](/remove-metadata).

The format stays the same where it can. JPG comes back as JPG (quality 92). PNG stays PNG with transparency kept. WebP stays WebP, except in Safari, which can't save WebP and gives you PNG or JPG instead. HEIC from an iPhone comes back as JPG. Photos over about 16.7 megapixels are scaled down to fit the browser's canvas limit, and the page tells you when that happens.

### When this isn't the right tool

- **Redacting a PDF.** Pixelating a screenshot of a page doesn't remove the text layer from the original PDF. Share only the image, or use a real redaction feature in a PDF editor.
- **Video.** This handles still images only.
- **Many photos.** It does one image and one area at a time.
