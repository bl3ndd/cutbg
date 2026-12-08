<div align="center">

# cutbg

**Fit photos and PDFs to any upload form — without uploading them anywhere.**

Compress to an exact size, resize for a passport or ID, remove a background, turn iPhone HEIC into JPG, merge or sign a PDF. Everything runs on your device.

[**Open cutbg.org →**](https://www.cutbg.org)

[![License: AGPL-3.0](https://img.shields.io/badge/license-AGPL--3.0-b31763.svg)](LICENSE)
[![Website](https://img.shields.io/badge/web-cutbg.org-b31763.svg)](https://www.cutbg.org)
![Languages](https://img.shields.io/badge/languages-17-555.svg)
![Nuxt 3](https://img.shields.io/badge/Nuxt-3-00dc82.svg)
![No upload](https://img.shields.io/badge/files-never%20uploaded-success.svg)

<img src="docs/home.png" alt="cutbg home page" width="820">

</div>

## Why

Most "free online" image tools upload your photo to someone's server — passport scans, signatures, family pictures. A modern browser can do all of that on its own, so cutbg does exactly that: every tool runs on your device. No account, no watermark, no daily limit.

You can check it yourself: open DevTools → Network, process a file, and you will see that the file is never sent anywhere.

## Tools

| Images | PDF |
|---|---|
| Remove background (on-device AI) | Merge PDF |
| Compress image — down to an exact KB/MB size | Split PDF |
| HEIC → JPG | Compress PDF |
| Convert JPG / PNG / WebP | Rotate PDF |
| Resize (social, ID-photo and custom sizes) | Sign PDF |
| Crop · Circle crop · Rotate | Delete pages |
| Pixelate / blur · Watermark | Add page numbers |
| Remove metadata (EXIF / GPS) · EXIF viewer | PDF → JPG · PDF → PNG |
| Favicon generator · Instagram grid | JPG → PDF · Image → PDF |
| Color picker · Image → Base64 · QR code generator | |

Available in 17 languages, works on phones and installs as an app (PWA, works offline).

<table>
<tr>
<td width="72%"><img src="docs/remove-bg.png" alt="Background removal running in the browser"><br><sub>Background removal — the model runs on your device</sub></td>
<td rowspan="3" valign="top"><img src="docs/mobile.png" alt="cutbg on a phone"><br><sub>Works on phones, installs as an app</sub></td>
</tr>
<tr>
<td><img src="docs/compress.png" alt="Compress an image to an exact size"><br><sub>Compress to an exact size for upload forms</sub></td>
</tr>
<tr>
<td><img src="docs/pdf.png" alt="Merge PDF files privately"><br><sub>PDF tools — nothing leaves your computer</sub></td>
</tr>
</table>

## How it works

- **Background removal** — an IS-Net segmentation model (`@imgly/background-removal`, ONNX Runtime on WebAssembly) is downloaded once (~56 MB, cached by the browser) and runs locally. The model is served from our own domain, so it works behind most VPNs and blockers.
- **Compress to an exact size** — searches JPEG/WebP quality and dimensions until the file fits the target (e.g. 100 KB for an upload form).
- **HEIC** — decoded in the browser with `libheif-js`.
- **PDF** — `pdf-lib` for building and editing, `pdfjs-dist` for rendering pages to images.
- **Site** — Nuxt 3, fully prerendered static pages, Tailwind CSS, `@nuxtjs/i18n` (17 locales), PWA.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run generate   # static build → .output/public
npm test           # unit tests (vitest)
npm run test:e2e   # end-to-end tests against the prerendered build (playwright)
```

The background-removal model is downloaded at build time by `scripts/fetch-bg-model.mjs` into `public/bg-model` (not committed).

## Privacy

Your files stay in your browser. The site sends anonymous usage events — which tool was used, file type and size, never file contents — to a self-hosted Umami instance, without cookies.

## Contributing

Bug reports and ideas are welcome in [Issues](../../issues). This repository is a published mirror of the code running on cutbg.org.

## License

cutbg is free software under the [GNU Affero General Public License v3.0](LICENSE).

It builds on third-party libraries under their own licences, including `@imgly/background-removal` (AGPL-3.0), `libheif-js` (LGPL-3.0), `pdf-lib` (MIT) and `pdfjs-dist` (Apache-2.0).
