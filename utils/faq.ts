// FAQ по каждому тулу — рендерится на странице (контент для длинного хвоста) и
// уходит в FAQPage JSON-LD (шанс на rich-результаты в выдаче). Ключ = slug тула.
export const faqs: Record<string, { q: string; a: string }[]> = {
  'remove-background': [
    {
      q: 'Is the background remover really free?',
      a: 'Yes — unlimited, full-resolution, no watermark and no sign-up. It runs in your browser, so there is nothing to pay for.',
    },
    {
      q: 'Does my photo get uploaded to a server?',
      a: 'No. A neural network runs locally in your browser via WebAssembly, so the image never leaves your device.',
    },
    {
      q: 'Which image formats are supported?',
      a: 'JPG, PNG and WebP as input. The result is always a transparent PNG you can drop onto any background.',
    },
  ],
  'compress-image': [
    {
      q: 'How much smaller can it make my image?',
      a: 'Usually 40–80% smaller with no visible quality loss. Drag the quality slider to trade file size for fidelity.',
    },
    {
      q: 'Does it support JPG, PNG and WebP?',
      a: 'Yes, all three. The quality slider has the biggest effect on JPG and WebP; PNG shrinks mainly by resizing.',
    },
    {
      q: 'Is compression private?',
      a: 'Yes — it runs in your browser using a web worker, so your file is never uploaded.',
    },
  ],
  'heic-to-jpg': [
    {
      q: 'Why won’t my HEIC file open?',
      a: 'HEIC is Apple’s default photo format and many apps and Windows can’t read it. Converting to JPG makes the photo work everywhere.',
    },
    {
      q: 'Can I convert HEIC to PNG as well?',
      a: 'Yes — choose JPG or PNG as the output format.',
    },
    {
      q: 'Are my photos uploaded anywhere?',
      a: 'No. Decoding and conversion happen entirely in your browser; the files never leave your device.',
    },
  ],
  'convert-image': [
    {
      q: 'Which formats can I convert between?',
      a: 'PNG, JPG and WebP. WebP gives the smallest files, PNG keeps transparency, and JPG works everywhere.',
    },
    {
      q: 'Is there a file size limit?',
      a: 'No fixed limit — processing is local, bounded only by your device’s memory.',
    },
    {
      q: 'Do you upload my image?',
      a: 'No — conversion runs on a canvas in your browser.',
    },
  ],
  'resize-image': [
    {
      q: 'Can I keep the aspect ratio?',
      a: 'Yes — leave “lock ratio” on and the other dimension updates automatically so the image isn’t stretched.',
    },
    {
      q: 'What formats does it output?',
      a: 'JPG and PNG. The output keeps the original format of your image.',
    },
    {
      q: 'Is resizing done on your servers?',
      a: 'No — it runs on a canvas in your browser, so the image never leaves your device.',
    },
  ],
  'remove-metadata': [
    {
      q: 'What metadata gets removed?',
      a: 'EXIF data — including GPS location, camera model and timestamps — everything embedded by your phone or camera.',
    },
    {
      q: 'Why should I remove photo metadata?',
      a: 'To protect your location and privacy before posting a photo publicly; shared photos often still contain the exact GPS coordinates.',
    },
    {
      q: 'Is this tool actually private?',
      a: 'Yes — unlike tools that upload your file, it re-encodes the image locally in your browser and strips the metadata there.',
    },
  ],
  'favicon-generator': [
    {
      q: 'What sizes does it generate?',
      a: '16, 32 and 48px favicons, a 180px Apple touch icon, and 192 and 512px icons for Android and PWAs.',
    },
    {
      q: 'What do I get to download?',
      a: 'A single zip with every PNG size, a ready site.webmanifest, and the exact HTML tags to paste into your <head>.',
    },
    {
      q: 'Is my logo uploaded?',
      a: 'No — every size is rendered locally in your browser.',
    },
  ],
  'image-to-pdf': [
    {
      q: 'Can I combine several images into one PDF?',
      a: 'Yes — drop multiple JPG or PNG images and cutbg puts each on its own page in a single PDF, in the order you added them.',
    },
    {
      q: 'Which image formats are supported?',
      a: 'JPG and PNG are embedded directly; other formats are converted automatically before being added.',
    },
    {
      q: 'Are my images uploaded?',
      a: 'No — the PDF is built entirely in your browser; nothing leaves your device.',
    },
  ],
  'crop-image': [
    {
      q: 'Can I crop to a specific aspect ratio?',
      a: 'Yes — pick a preset like 1:1, 4:3, 3:2 or 16:9, or leave it on Free to drag any rectangle you want.',
    },
    {
      q: 'Does cropping reduce quality?',
      a: 'No — it keeps the original pixels inside your selection at full resolution; only the area outside the box is removed.',
    },
    {
      q: 'Is my photo uploaded?',
      a: 'No — cropping runs on a canvas in your browser; the image never leaves your device.',
    },
  ],
  'rotate-image': [
    {
      q: 'Can I rotate to any angle?',
      a: 'You can rotate in 90° steps (left or right) and flip horizontally or vertically — the most common fixes for sideways phone photos.',
    },
    {
      q: 'Does rotating lose quality?',
      a: '90° rotations and flips are lossless in terms of pixels; re-saving a JPG uses high quality so the difference is not visible.',
    },
    {
      q: 'Is my photo uploaded?',
      a: 'No — everything runs on a canvas in your browser; the image never leaves your device.',
    },
  ],
  'color-picker': [
    {
      q: 'What color formats do I get?',
      a: 'Both HEX (like #3ba55d) and RGB values for every pixel you click, ready to paste into CSS or a design tool.',
    },
    {
      q: 'Can I pick several colors?',
      a: 'Yes — each color you click is saved as a swatch, so you can build a small palette from one image.',
    },
    {
      q: 'Is my image uploaded?',
      a: 'No — the picker reads pixels from a canvas in your browser; the image never leaves your device.',
    },
  ],
  'image-to-base64': [
    {
      q: 'What is a Base64 data URI?',
      a: 'A text encoding of your image you can paste directly into CSS or HTML, so the image loads with no separate file or request.',
    },
    {
      q: 'Which formats can I encode?',
      a: 'Any image the browser can read — PNG, JPG, WebP, GIF, SVG and more. The data URI keeps the original format.',
    },
    {
      q: 'Is my image uploaded?',
      a: 'No — the file is read and encoded locally in your browser; it never leaves your device.',
    },
  ],
  'circle-crop': [
    {
      q: 'Does the circle have a transparent background?',
      a: 'Yes — the area outside the circle is fully transparent, so the PNG drops cleanly onto any color or avatar frame.',
    },
    {
      q: 'What is it good for?',
      a: 'Profile pictures, avatars, round logos and stickers — anywhere you need a circular image.',
    },
    {
      q: 'Is my photo uploaded?',
      a: 'No — the crop runs on a canvas in your browser; the image never leaves your device.',
    },
  ],
  'pixelate-image': [
    {
      q: 'Can I blur or pixelate just one area?',
      a: 'Yes — drag a box over the exact area you want to hide (a face, plate or detail) and only that region is blurred or pixelated.',
    },
    {
      q: 'Is the hidden part really gone?',
      a: 'Blur and pixelate rewrite the pixels in the selected area, so the original detail is not recoverable from the exported image.',
    },
    {
      q: 'Is my photo uploaded?',
      a: 'No — everything runs on a canvas in your browser; the image never leaves your device.',
    },
  ],
  'watermark-image': [
    {
      q: 'Can I watermark several photos at once?',
      a: 'Yes — drop a whole batch, set the watermark once, and cutbg applies the same text to every image and hands them back as a single zip.',
    },
    {
      q: 'Can I make the watermark repeat across the whole image?',
      a: 'Yes — turn on Tile and the text is stamped diagonally across the entire photo, which is much harder to crop out than a single corner mark.',
    },
    {
      q: 'Is my photo uploaded?',
      a: 'No — the watermark is drawn on a canvas in your browser; your images never leave your device.',
    },
  ],
  'merge-pdf': [
    {
      q: 'In what order are the PDFs combined?',
      a: 'In the order they are listed after you add them — the list shows the exact sequence, top to bottom, that the merged file will follow.',
    },
    {
      q: 'Is there a limit on how many PDFs I can merge?',
      a: 'No fixed limit — merge as many as you like. Since it all runs in your browser, very large files are only bounded by your device memory.',
    },
    {
      q: 'Are my PDFs uploaded?',
      a: 'No — merging happens entirely in your browser with pdf-lib; your files never leave your device.',
    },
  ],
  'split-pdf': [
    {
      q: 'Can I pull out just a few pages?',
      a: 'Yes — choose Extract pages and enter a range like 1-3,5 to get exactly those pages as a single new PDF.',
    },
    {
      q: 'How do I get every page as its own file?',
      a: 'Pick Every page separately and cutbg saves each page as its own PDF, handed back together in a single zip.',
    },
    {
      q: 'Are my PDFs uploaded?',
      a: 'No — splitting runs entirely in your browser; the file never leaves your device.',
    },
  ],
  'pdf-to-jpg': [
    {
      q: 'Does it convert every page?',
      a: 'Yes — each page of the PDF becomes its own image. One page gives you a single file; multiple pages come back together in a zip.',
    },
    {
      q: 'JPG or PNG, and what quality?',
      a: 'Pick either format and a quality level. JPG is smaller and best for scans and photos; PNG is lossless and keeps text crisp. Higher quality renders each page at a larger size.',
    },
    {
      q: 'Are my PDFs uploaded?',
      a: 'No — the pages are rendered on a canvas in your browser with pdf.js; the file never leaves your device.',
    },
  ],
  'pdf-to-png': [
    {
      q: 'Why choose PNG over JPG?',
      a: 'PNG is lossless, so text and sharp lines stay crisp with no compression artefacts — ideal for documents, diagrams and screenshots. JPG is smaller but softer, better for photo-heavy scans.',
    },
    {
      q: 'Does every page become a separate PNG?',
      a: 'Yes — each page is rendered to its own PNG. A single page downloads directly; multiple pages come back together in a zip.',
    },
    {
      q: 'Are my PDFs uploaded?',
      a: 'No — pages are rendered on a canvas in your browser with pdf.js; the file never leaves your device.',
    },
  ],
  'jpg-to-pdf': [
    {
      q: 'Can I combine several JPGs into one PDF?',
      a: 'Yes — drop multiple JPG or PNG images and cutbg puts each on its own page in a single PDF, in the order you added them.',
    },
    {
      q: 'Does it reduce image quality?',
      a: 'No — JPGs are embedded into the PDF as-is, with no re-compression, so the pages look exactly like your originals.',
    },
    {
      q: 'Are my images uploaded?',
      a: 'No — the PDF is built in your browser with pdf-lib; your images never leave your device.',
    },
  ],
  'rotate-pdf': [
    {
      q: 'Does it rotate every page?',
      a: 'Yes — the chosen rotation is applied to all pages at once, on top of any rotation they already have, and saved back into the PDF.',
    },
    {
      q: 'Will the rotation stick when I reopen the file?',
      a: 'Yes — the new orientation is written into the PDF itself, so it stays rotated in every viewer.',
    },
    {
      q: 'Are my PDFs uploaded?',
      a: 'No — rotation runs in your browser with pdf-lib; the file never leaves your device.',
    },
  ],
  'sign-pdf': [
    {
      q: 'How do I add my signature?',
      a: 'Draw it with your mouse or finger in the signature box, then pick the page and corner to place it on. cutbg stamps it onto the PDF for you.',
    },
    {
      q: 'Is this a legally binding e-signature?',
      a: 'It places a visible drawn signature, which is fine for most everyday documents. It does not add a cryptographic digital certificate, so for legally regulated signing use a certificate-based service.',
    },
    {
      q: 'Is my document uploaded?',
      a: 'No — your signature and the PDF are combined in your browser; the file never leaves your device, which matters for contracts and agreements.',
    },
  ],
  'compress-pdf': [
    {
      q: 'What kind of PDFs does this shrink best?',
      a: 'Scanned documents and image-heavy PDFs, where the pages are essentially pictures. It re-renders each page as a compressed image, so those files can drop dramatically in size.',
    },
    {
      q: 'Will it shrink a text-only PDF?',
      a: 'Usually not — text PDFs are already compact. If compressing would not make the file smaller, cutbg tells you instead of handing back a larger file. Pick a stronger level for more savings on image PDFs.',
    },
    {
      q: 'Is my PDF uploaded?',
      a: 'No — compression runs entirely in your browser with pdf.js and pdf-lib; the file never leaves your device.',
    },
  ],
  'delete-pdf-pages': [
    {
      q: 'How do I choose which pages to delete?',
      a: 'Type the page numbers or ranges to remove, like 2,5-7. cutbg keeps every other page and rebuilds the PDF without the ones you listed.',
    },
    {
      q: 'Can I delete pages from the middle?',
      a: 'Yes — any pages you list are removed and the remaining pages close up in order, so page 8 follows page 4 with no gap.',
    },
    {
      q: 'Are my PDFs uploaded?',
      a: 'No — the pages are removed in your browser with pdf-lib; the file never leaves your device.',
    },
  ],
  'add-page-numbers': [
    {
      q: 'Where are the page numbers placed?',
      a: 'Wherever you choose — any of the six corners or the centre, top or bottom. You can also start counting from any number and show a total like 1 / 12.',
    },
    {
      q: 'Do the numbers stay when I share the PDF?',
      a: 'Yes — the numbers are drawn into the PDF itself, so they appear in every viewer and print correctly.',
    },
    {
      q: 'Are my PDFs uploaded?',
      a: 'No — numbering runs in your browser with pdf-lib; the file never leaves your device.',
    },
  ],
  'instagram-grid': [
    {
      q: 'How do I post the tiles so they line up?',
      a: 'Upload them to Instagram in reverse order — the last tile (bottom-right) first, the first tile (top-left) last — so the grid rebuilds correctly in your feed.',
    },
    {
      q: 'Can I make other grid sizes?',
      a: 'Yes — set any number of rows and columns, not just 3×3. Turn on Crop to fit so every tile is the same size.',
    },
    {
      q: 'Is my photo uploaded?',
      a: 'No — the image is sliced on a canvas in your browser; it never leaves your device.',
    },
  ],
  'exif-viewer': [
    {
      q: 'What does it show?',
      a: 'The hidden metadata in a photo — camera and lens, date taken, exposure settings, software, and any GPS location, plus the image dimensions.',
    },
    {
      q: 'Can I see where a photo was taken?',
      a: 'If the photo contains GPS data, yes — the coordinates are shown with a link to view them on a map. Many photos have this location data baked in without you realising.',
    },
    {
      q: 'Is my photo uploaded?',
      a: 'No — the metadata is read in your browser; the image never leaves your device, which matters when it may contain your location.',
    },
  ],
  'qr-code-generator': [
    {
      q: 'Do these QR codes expire?',
      a: 'No. They are static: the link or text is written into the code itself, not into a short link on someone’s server. The code works for as long as what it points to does.',
    },
    {
      q: 'Can I change where the code points after printing it?',
      a: 'No — that needs a dynamic code, which redirects through a service you depend on. With a static code you make a new one if the link changes, so test it before printing a large batch.',
    },
    {
      q: 'Will a logo stop the code from scanning?',
      a: 'With a logo the error correction is set to H, which survives about 30% of the code being covered; the logo takes up 20% of its width. Keep the colors dark on light and scan a test print first.',
    },
  ],
}
