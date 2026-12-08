// Единый реестр inline-SVG иконок (24×24, stroke). Никаких эмодзи в UI.
// Ключи тулов совпадают со slug; плюс общий UI-набор.
export const ICONS: Record<string, string> = {
  // — Tools —
  'remove-background':
    '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.1 15.9"/><path d="M14.5 14.5 20 20"/><path d="M8.1 8.1 12 12"/>',
  'compress-image':
    '<path d="M8 3v3a2 2 0 0 1-2 2H3"/><path d="M21 8h-3a2 2 0 0 1-2-2V3"/><path d="M3 16h3a2 2 0 0 1 2 2v3"/><path d="M16 21v-3a2 2 0 0 1 2-2h3"/>',
  'heic-to-jpg':
    '<path d="M4 8h13"/><path d="m13 4 4 4-4 4"/><path d="M20 16H7"/><path d="m11 20-4-4 4-4"/>',
  'convert-image':
    '<path d="M21 12a9 9 0 0 0-9-9 9 9 0 0 0-6.7 3L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9 9 0 0 0 6.7-3L21 16"/><path d="M21 21v-5h-5"/>',
  'resize-image':
    '<path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="m21 3-7 7"/><path d="m3 21 7-7"/>',
  'remove-metadata':
    '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
  'favicon-generator':
    '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="m8.5 12.5 2.5 2.5 4.5-5"/>',
  'watermark-image':
    '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 10h10"/><path d="M7 14h6"/>',
  'merge-pdf':
    '<rect x="3" y="6" width="8" height="14" rx="1.5"/><rect x="13" y="4" width="8" height="13" rx="1.5"/><path d="M9 13h6"/>',
  'split-pdf':
    '<rect x="7" y="3" width="10" height="18" rx="1.5"/><path d="M4 12h4M16 12h4"/>',
  'pdf-to-jpg':
    '<rect x="3" y="4" width="8" height="16" rx="1.5"/><rect x="13" y="8" width="8" height="12" rx="1.5"/><path d="m15 16 2-2 4 4"/>',
  'pdf-to-png':
    '<rect x="3" y="4" width="8" height="16" rx="1.5"/><rect x="13" y="8" width="8" height="12" rx="1.5"/><circle cx="16.5" cy="12.5" r="1.2"/>',
  'jpg-to-pdf':
    '<rect x="3" y="8" width="8" height="12" rx="1.5"/><rect x="13" y="4" width="8" height="16" rx="1.5"/><circle cx="6.5" cy="12.5" r="1.2"/>',
  'rotate-pdf':
    '<rect x="5" y="4" width="14" height="16" rx="1.5"/><path d="M15.5 9a3.5 3.5 0 1 0-.9 3.4"/><path d="M15.5 6v3h-3"/>',
  'sign-pdf':
    '<rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M7 16c2-3 3-3 4 0s2 2 3-1"/>',
  'compress-pdf':
    '<rect x="5" y="4" width="14" height="16" rx="1.5"/><path d="M9 9h6M9 15h6"/><path d="m10.5 11 1.5-1.5 1.5 1.5M10.5 13l1.5 1.5 1.5-1.5"/>',
  'delete-pdf-pages':
    '<rect x="5" y="4" width="14" height="16" rx="1.5"/><path d="m9.5 10 5 5M14.5 10l-5 5"/>',
  'instagram-grid':
    '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M9 3v18M15 3v18M3 9h18M3 15h18"/>',
  'exif-viewer':
    '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M8 8h.01"/>',
  'qr-code-generator':
    '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3M14 14v3M20 14v.01M14 20v.01M17 17h.01M20 17v4M17 20h.01"/>',
  'add-page-numbers':
    '<rect x="5" y="3" width="14" height="18" rx="1.5"/><path d="M9 17h2M13.5 17h1.5v-3l-1.5 1"/>',
  'image-to-pdf':
    '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6"/><path d="M9 17h4"/>',
  'crop-image':
    '<path d="M6 2v14a2 2 0 0 0 2 2h14"/><path d="M2 6h14a2 2 0 0 1 2 2v14"/>',
  'rotate-image':
    '<path d="M21 2v6h-6"/><path d="M21 8a9 9 0 1 1-3-6.7"/>',
  'color-picker':
    '<path d="m2 22 1-1h3l9-9"/><path d="M3 21v-3l9-9"/><path d="m15 6 3.4-3.4a2.12 2.12 0 0 1 3 3L18 9l-3-3z"/>',

  // — UI —
  // iOS-овская «Поделиться» (квадрат со стрелкой вверх) — для подсказки установки.
  share: '<path d="M12 3v12"/><path d="m8 7 4-4 4 4"/><path d="M8 10H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2h-2"/>',
  download: '<path d="M12 3v12"/><path d="m7 11 5 5 5-5"/><path d="M4 21h16"/>',
  'arrow-right': '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
  'arrow-left': '<path d="M19 12H5"/><path d="m11 18-6-6 6-6"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
  lock: '<rect x="4.5" y="10" width="15" height="11" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  tag: '<path d="M20 12 11.5 20.5a2 2 0 0 1-2.8 0L3 15V4h11z"/><circle cx="9" cy="9" r="1.3"/>',
  ban: '<circle cx="12" cy="12" r="9"/><path d="m5.6 5.6 12.8 12.8"/>',
  location: '<path d="M12 21s7-5.5 7-11a7 7 0 0 0-14 0c0 5.5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  camera:
    '<path d="M4 8h3l1.8-2.4h6.4L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.4"/>',
  aperture:
    '<circle cx="12" cy="12" r="9"/><path d="M12 3v9l7.5 4.5"/><path d="M20.5 9 12 12 4.5 7.5"/><path d="M3.5 15 12 12"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  chip:
    '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 1.5V4M15 1.5V4M9 20v2.5M15 20v2.5M1.5 9H4M1.5 15H4M20 9h2.5M20 15h2.5"/>',
  gear:
    '<circle cx="12" cy="12" r="3.2"/><path d="M12 2v2.5M12 19.5V22M4.2 4.2l1.8 1.8M18 18l1.8 1.8M2 12h2.5M19.5 12H22M4.2 19.8 6 18M18 6l1.8-1.8"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
  copyright: '<circle cx="12" cy="12" r="9"/><path d="M14.5 9.3a3.5 3.5 0 1 0 0 5.4"/>',
  'rotate-ccw': '<path d="M3 2v6h6"/><path d="M3 8a9 9 0 1 0 3-6.7L3 8"/>',
  'rotate-cw': '<path d="M21 2v6h-6"/><path d="M21 8a9 9 0 1 1-3-6.7L21 8"/>',
  'flip-h': '<path d="M12 3v18"/><path d="m8 7-4 5 4 5z"/><path d="m16 7 4 5-4 5z"/>',
  'flip-v': '<path d="M3 12h18"/><path d="m7 8 5-4 5 4z"/><path d="m7 16 5 4 5-4z"/>',
  construction:
    '<rect x="3" y="9" width="18" height="10" rx="1.5"/><path d="M3 13h18"/><path d="m5 9 3-4M11 9l3-4M17 9l3-4"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  image:
    '<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.8"/><path d="m21 15-5-5L5 21"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
  qr: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3M14 14v3M20 14v.01M14 20v.01M17 17h.01M20 17v4M17 20h.01"/>',
  external: '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  'image-to-base64': '<path d="m9 8-4 4 4 4"/><path d="m15 8 4 4-4 4"/>',
  'circle-crop': '<rect x="3" y="3" width="18" height="18" rx="2" stroke-dasharray="3 3"/><circle cx="12" cy="12" r="5.5"/>',
  'pixelate-image': '<rect x="3" y="3" width="6" height="6" rx="1"/><rect x="15" y="3" width="6" height="6" rx="1"/><rect x="9" y="9" width="6" height="6" rx="1"/><rect x="3" y="15" width="6" height="6" rx="1"/><rect x="15" y="15" width="6" height="6" rx="1"/>',
}
