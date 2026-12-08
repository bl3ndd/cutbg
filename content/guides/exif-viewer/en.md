---
title: How to read EXIF data, field by field, including GPS
updated: 2026-11-13
---

### What the viewer shows

Drop a photo and you get a short report next to a preview. Each row appears only if the file actually has that data:

| Row | Comes from | What it tells you |
|---|---|---|
| **Dimensions** | The image itself | Width × height in pixels, as displayed (rotation already applied) |
| **Camera** | `Make` + `Model` | The phone or camera, such as "Apple iPhone 13 Pro" |
| **Lens** | `LensModel` | Which lens took it. Phones name the module, like "back triple camera 5.7mm f/1.5" |
| **Date taken** | `DateTimeOriginal`, or `CreateDate`, or `ModifyDate` | When the shutter fired, by the camera's clock |
| **Exposure** | `FNumber`, `ExposureTime`, `ISO`, `FocalLength` | Shown as `f/1.5 · 1/120s · ISO 50 · 6mm` |
| **Software** | `Software` | The firmware version (on an iPhone, the iOS version) or the last app that saved the file |
| **Orientation** | `Orientation` | How viewers should rotate the stored pixels, like "Rotate 90 CW" |
| **Author / Copyright** | `Artist`, `Copyright` | Set by photographers in camera or in Lightroom |
| **GPS location** | `GPSLatitude`, `GPSLongitude` | Where the photo was taken, with a map link |

HEIC photos from an iPhone work too. The tags are read from the original file, not from a converted copy, so nothing is lost on the way.

### Reading the fields

**Date taken** has no time zone. EXIF stores a date and time the way the camera's clock showed it. Newer phones add a separate offset tag, but this viewer doesn't display it. A photo shot at 2:22 pm in Paris shows 2:22 pm, wherever you open it. If the camera's clock was wrong (a common thing with cameras after a battery change or a trip), so is this date.

The viewer falls back to other dates when the capture time is missing. If a file only has a *modify* date, that's what appears in this row, so on an edited or exported file the "date taken" can really be the date it was last saved.

**Exposure** is the technical recipe:

- **f-number** (`f/1.5`): the lens opening. Lower means more light and a blurrier background.
- **Shutter time** (`1/120s`): how long the sensor was exposed. Below about 1/30 s, hand-held shots tend to blur.
- **ISO** (`ISO 50`): sensor gain. High values (1600 and up) mean low light and more noise.
- **Focal length** (`6mm`): the real focal length of the lens, rounded to a whole millimeter. Phone lenses are tiny, so this is a few millimeters. It isn't the "26 mm equivalent" number phone makers advertise.

**Orientation** explains a lot of "why is my photo sideways" problems. A phone often stores the pixels on their side and adds this tag rather than rotating the image. "Horizontal (normal)" means no rotation is needed. The [Rotate image](/rotate-image) guide explains the other values and how to bake the rotation in.

**Software** can give an edit away. A photo straight from a phone shows the system version. One that went through an editor often shows that app's name instead.

### Reading GPS coordinates

The location is shown in decimal degrees, latitude first:

```
48.85837, 2.29448
```

- **Positive latitude** is north of the equator, negative is south.
- **Positive longitude** is east of Greenwich, negative is west. Most of the Americas is negative.
- The viewer shows **5 decimal places**. One unit in the fifth decimal is about 1.1 m north–south, which is more precise than phone GPS usually is.

To paste into Google Maps or Apple Maps, copy the pair as shown. Both apps accept decimal degrees. If someone asks for degrees, minutes and seconds, multiply the decimal part by 60 for minutes, and the leftover by 60 for seconds: 48.85837 is 48° 51′ 30.1″ N.

**View on map** opens the point on OpenStreetMap in a new tab. That's the only time the coordinates leave your device, and only if you click it.

Treat the point as "where the phone thought it was". Indoors and between tall buildings it can be tens of meters off. A photo of a screen or a print carries the location of the second photo, not the first. And apps can write any coordinates they like, so GPS tags are a lead, not proof.

### When you see only "Dimensions"

If the report has a single Dimensions row, the file carries no readable EXIF. That has a few possible causes:

- **It was stripped on the way.** Many messaging apps and social networks remove metadata when you send a photo as a photo. The [Remove metadata](/remove-metadata) guide has a table of which ones do it.
- **It never had any.** Screenshots, images saved from websites, AI-generated pictures and graphics exported from design apps usually have no camera data.
- **It was cleaned on purpose**, with a metadata remover or an editor's "export without metadata" option.
- **The format isn't read here.** The viewer reads JPG, PNG, HEIC, AVIF and TIFF. It doesn't read metadata from **WebP** or **GIF**, so for those, an empty report doesn't prove the file is clean.

A missing GPS row with the camera rows present usually means location was turned off for the camera, or removed when sharing.

### What this viewer leaves out

It shows the fields people most often worry about, not every tag in the file. It doesn't display altitude, the compass direction the camera faced, time-zone offsets, camera serial numbers, maker notes, IPTC captions, XMP edit history or the embedded thumbnail, even when they're present. For the complete list, use one of these:

- **ExifTool**, any OS: `exiftool -a -G1 -s photo.jpg` prints every tag with the block it came from.
- **iPhone**: open the photo in Photos and swipe up, or tap the (i) button.
- **Mac**: open the photo in Preview, choose Tools → Show Inspector, then the (i) tab.
- **Windows**: right-click the file, then Properties → Details.

### Check, clean, check again

1. Look at the photo here before you share it. GPS and the capture date are the two that matter most.
2. If you want them gone, run the photo through [Remove metadata](/remove-metadata). It removes every tag, not only GPS.
3. Drop the cleaned file back in here. You should see only Dimensions.

Remember that metadata is only half of it. A house number or a car plate visible in the picture says as much as GPS. Cover those with [Pixelate image](/pixelate-image), which also saves a file without metadata.
