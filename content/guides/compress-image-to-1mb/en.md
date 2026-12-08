---
title: Compressing images to 1 MB for email, forms and portals
updated: 2026-11-23
---

### 1 MB is enough for a full-resolution phone photo

1 MB sounds tight next to a 3–4 MB phone photo, but it's mostly enough. We saved two real 12-megapixel iPhone street photos (4032 × 3024, from Wikimedia Commons) as JPG with the canvas encoder in Chromium 149, the same encoder this page uses in Chrome and Edge. Sizes are in KB of 1,000 bytes. **Bold** means under 1 MB.

**Shibuya street scene, iPhone 12 Pro**

| Long side | Quality 92% | 80% | 60% | 40% |
|---|---|---|---|---|
| 4032 px (original) | 3,266 | 1,777 | 1,128 | **833** |
| 3200 px | 1,890 | 1,130 | **741** | **560** |
| 2400 px | 1,158 | **706** | **471** | **358** |
| 2000 px | **841** | **521** | **350** | **266** |
| 1600 px | **580** | **364** | **246** | **187** |

**Milwaukee street, iPhone SE**

| Long side | Quality 92% | 80% | 60% | 40% |
|---|---|---|---|---|
| 4032 px (original) | 2,873 | 1,616 | 1,026 | **759** |
| 3200 px | 1,742 | 1,024 | **665** | **497** |
| 2400 px | 1,055 | **627** | **412** | **309** |
| 2000 px | **756** | **457** | **302** | **227** |
| 1600 px | **514** | **313** | **208** | **156** |

So, roughly: at 1 MB a 12 MP photo can keep **all its pixels at medium quality**, or about **2,000–2,400 px on the long side at high quality**. Safari and Firefox use different JPEG encoders, so their numbers will differ a bit.

### What this page does with a 12 MP photo

The target is **1,000,000 bytes**. A form might count 1 MB as 1,000,000 bytes or as 1,048,576, and this works for both. The tool tries 92% quality first, then searches for the highest quality between 92% and 40% that fits. It shrinks the width and height only if even 40% is too big. With a normal phone photo at 1 MB, that doesn't happen.

| Photo | Result | Size |
|---|---|---|
| Shibuya street | 4032 × 3024 px at about 51% quality | 978,829 bytes |
| Milwaukee street | 4032 × 3024 px at about 58% quality | 981,812 bytes |
| Studio portrait (2400 × 3000, 7.2 MP) | 2400 × 3000 px at about 87% quality | 969,112 bytes |

The result panel counts in 1,024-byte units. Anything under 1,048,576 bytes is shown in KB. Our Shibuya result reads **956 KB** there, not "1 MB", and even a file of exactly 1,000,000 bytes would read 977 KB. Windows Explorer counts the same way. macOS Finder uses 1,000-byte units and shows the Shibuya file as 979 KB. The file is fine either way.

### Fewer pixels, higher quality

The defaults keep every pixel at a fairly low quality setting. Portals and email previews usually show a photo far smaller than 4032 px, so it's often better to give up some pixels and keep the quality. In [Compress Image](/compress-image), set the target to **1000 KB** and *Max side*:

- **2400**: the Shibuya photo came out at about **89%** quality (984 KB), the Milwaukee one at **90%** (950 KB)
- **2000**: both fit at the top setting, **92%**, at 841 KB and 756 KB

### Where you meet a 1 MB limit

One example we checked (November 2026): the **Indian e-Visa** portal wants the photo as a **JPEG from 10 KB to 1 MB**, with equal height and width. A phone photo is 4:3, so crop it to a square with [Crop Image](/crop-image) first. The same portal wants the passport bio page as a **PDF of 10–300 KB**. For that, use [Compress PDF](/compress-pdf).

Attachment and upload caps differ from site to site, and they change, so always go by the number the form states.

### Already under 1 MB?

A photo saved from a messaging app has usually been compressed already, so check its size first. A JPG, PNG or WebP under the limit with no EXIF, GPS or XMP data comes back unchanged. If it does have metadata, it's re-saved without it, at no more than its original size. Either way, it isn't blown up toward 1 MB.

### PNG screenshots and scans

PNG doesn't have a quality setting, so the tool handles it by transparency:

- **No transparent pixels** (most screenshots and scans): saved as JPG. Look closely at small text, because JPG can leave faint smudges around letters.
- **With transparency** (logos, cut-outs): stays PNG and only shrinks in pixel size until it fits. If the site accepts WebP, [PNG to WebP](/convert-image) keeps the transparency in a much smaller file.

A WebP stays WebP here. If the form only takes JPG, convert it with [WebP to JPG](/convert-image). iPhone HEIC photos can go in directly and come out as JPG.

### Sending a batch

You can drop a whole set of photos at once. Each one is compressed on its own to under 1 MB, and you download a ZIP. Remember that the limit applies per file. If an email service caps the whole message, ten 1 MB photos still add up to 10 MB. For a lot of pages, [Image to PDF](/image-to-pdf) puts them in one document. Need more or less room? Try [2 MB](/compress-image-to-2mb), [250 KB](/compress-image-to-250kb), or any number in [Compress Image](/compress-image).

### Your files stay on your device

Compression runs in your browser, and you can check that yourself. Open DevTools (F12) and go to the **Network** tab, then pick a file. You'll see no upload request. Once the page has loaded, it keeps working in airplane mode for JPG, PNG and WebP. HEIC may need to download its decoder the first time. GPS and camera data are removed from every compressed file.
