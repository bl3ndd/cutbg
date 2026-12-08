---
title: Photo metadata — what's hidden and how to strip it
updated: 2026-11-13
---

### What a real phone photo carries

Here's an actual iPhone 13 Pro JPG of a street, read with ExifTool:

- **14 GPS tags**: latitude and longitude, plus altitude (27.8 m), the compass direction the camera was pointing, and the phone's own accuracy estimate (8.4 m). That's enough to find the building and the side of the street.
- **Camera and time**: model, lens ("back triple camera 5.7mm f/1.5"), iOS version, and the capture time with the time-zone offset.
- **25 Apple maker-note tags**: private fields only Apple documents.
- **A 160 × 120 thumbnail**: a tiny copy of the picture stored inside the EXIF block.
- **A 2016 × 1512 HDR gain map**: a second image the iPhone uses to brighten highlights on HDR screens.
- **A Display P3 color profile.**

Other files can also hold **IPTC/XMP** (author, copyright, captions, editing history from Lightroom or Photoshop) and **PNG text chunks** (software name, comments, sometimes AI-generator prompts).

### The thumbnail trap

The embedded thumbnail is a separate little JPG. Some editors crop or blur the main picture and leave the old thumbnail untouched. GIMP's issue tracker and XnView's forum both have reports of exactly this, and it's even listed as a vulnerability class: an edited JPEG whose thumbnail still shows what was cut out. Anyone can pull it out with one command:

```
exiftool -b -ThumbnailImage photo.jpg > thumb.jpg
```

This tool doesn't try to fix or rebuild the thumbnail. It drops it, along with everything else.

### How the cleaner works

1. Drop one photo. The tool reads every metadata block and lists what it found: GPS coordinates, camera, lens, date taken, software, exposure, orientation and author/copyright, each marked as removed.
2. It redraws the pixels onto a blank canvas and saves a new file. A canvas holds only pixels, so EXIF, GPS, maker notes, the thumbnail, XMP and IPTC can't come along.
3. The new file gets parsed again. If nothing's left, a green line confirms the download has **0** readable metadata tags. That's a check on the actual output.
4. Download the file. It's saved with a `-clean` suffix.

The cleaning happens on your device. To check, load the page, turn on airplane mode, and drop a photo.

### What changes besides the metadata

| You upload | You get | Note |
|---|---|---|
| JPG | JPG | Re-saved at 95% quality |
| PNG | PNG | Lossless, transparency kept |
| WebP | WebP | PNG or JPG in browsers that can't write WebP (Safari) |
| HEIC (iPhone) | JPG | Tags are read from the original HEIC first, then the image is decoded on your device |
| GIF | PNG | First frame only |

Some side effects you should know about:

- **File size can go up.** That 3.76 MB iPhone JPG came out at 4.05 MB. iPhones save at a lower quality than 95%, and a re-encode doesn't shrink the file back. If you need it smaller, compress the clean copy afterward.
- **HDR is gone.** The gain map is dropped, so the photo looks like a standard (SDR) picture on HDR screens.
- **Colors are converted to sRGB.** The output in Chrome carries a generic sRGB profile, not Display P3. Most photos look the same. Very saturated reds and greens can look slightly duller.
- **Orientation is baked in.** The picture is saved the way it's displayed, so it doesn't need an orientation tag.
- **Big images get scaled down.** Anything over about 16.7 megapixels is scaled down first, because browsers (especially Safari on iPhone) can't draw larger canvases. The tool tells you when that happens.

### Can I remove only the GPS?

Not here. It's all or nothing: every tag goes, including copyright and camera details. If you want to keep the rest:

- **iPhone, when sharing**: in Photos, select the photos, tap Share, then **Options**, and turn off **Location**. "Location Not Included" shows above the Options button. Apple notes that other metadata, like date and device, can still go out.
- **iPhone, permanently**: open the photo, tap the **(i)** button, then **Adjust Info → Adjust Location → No Location**.
- **Mac Photos**: select the photos, then **Image → Location → Hide Location**.
- **Mac Preview**: **Tools → Show Inspector**, then the **(i)** tab, then **GPS**, then **Remove Location Info**, and save. This clears GPS only. The EXIF tab stays as it is.
- **Windows**: right-click the file, choose **Properties → Details → Remove Properties and Personal Information**. You can tick individual fields, or make a copy with "all possible properties removed". It handles JPG, but not every format supports it, so check the result.
- **ExifTool** (any OS): `exiftool -gps:all= photo.jpg` removes only the GPS block.

Run the result through the [EXIF viewer](/exif-viewer) to confirm the GPS is really gone.

### Do apps strip it for you?

Only partly. Checked November 2026, using sources with a date on them:

| Channel | What arrives | Source |
|---|---|---|
| iPhone share sheet (Messages, Mail, AirDrop) | Location is included unless you turn it off under Options | Apple Personal Safety guide, Sept 2026 |
| WhatsApp, normal photo send | EXIF block removed. The image is recompressed | Univ. of Colorado Denver forensics thesis, 2020 |
| WhatsApp "Document" | The file you picked is sent as a file, without recompression. Assume all metadata goes with it | — |
| Facebook upload | Most EXIF and all XMP removed. A few rights fields (creator, copyright) kept | IPTC test, spring 2019 |
| Email attachment, cloud-drive link | The file exactly as you attached it | — |

For Telegram ("send as file" vs photo), Discord and Instagram, we didn't find a dated, reproducible test, so we're not guessing. Apps change their behavior between versions, and anything sent as a *file* or *document* goes out as the original. Clean the photo first and you don't need to know.

### What metadata removal can't do

It doesn't change what's **visible** in the picture. A street sign, a house number, a license plate, a reflection, or a letter on the table can give away as much as GPS does. Cover those areas with [Pixelate Image](/pixelate-image) before you share.

It also can't undo anything. If the original is already posted somewhere that keeps metadata, deleting it there is the only fix.

### Other tools that strip it too

[Resize Image](/resize-image), [Crop Image](/crop-image) and [HEIC to JPG](/heic-to-jpg) also produce metadata-free files, because they redraw the image the same way. [Compress to 100 KB](/compress-image-to-100kb) strips it too, even when the photo is already under the limit.

To stop new photos from being tagged: on iPhone, go to **Settings → Privacy & Security → Location Services → Camera → Never**. On Android, turn off the location tag in the Camera app's settings (the name differs by manufacturer).
