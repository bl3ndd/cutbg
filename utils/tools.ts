// Единый реестр инструментов. Из него генерятся: главная, футер-перелинковка,
// заглушки. Добавить новый тул = одна строка здесь + страница в pages/.
// Иконка тула ищется в ICONS по slug; цвет берётся от категории (см. categoryOf).
export interface Tool {
  slug: string
  title: string // H1 / заголовок карточки
  keyword: string // целевой SEO-ключ
  description: string
  // Синонимы для поиска по сайту (англ.; переводы — `ui.search.kw.<slug>`). На SEO не влияют.
  keywords: string[]
  status: 'live' | 'soon'
}

export const tools: Tool[] = [
  {
    slug: 'remove-background',
    title: 'Remove Image Background',
    keyword: 'remove background',
    description: 'Cut out the background from any photo — free, unlimited, right in your browser.',
    keywords: ['background', 'bg', 'remover', 'eraser', 'cut out', 'cutout', 'transparent', 'png', 'photo', 'person', 'product', 'white background'],
    status: 'live',
  },
  {
    slug: 'compress-image',
    title: 'Compress Image',
    keyword: 'compress image',
    description: 'Shrink JPG, PNG and WebP file size with no visible quality loss.',
    keywords: ['compress', 'compressor', 'reduce size', 'shrink', 'smaller', 'optimize', 'kb', 'mb', 'file size', 'jpg', 'jpeg', 'png', 'webp'],
    status: 'live',
  },
  {
    slug: 'heic-to-jpg',
    title: 'HEIC to JPG Converter',
    keyword: 'heic to jpg',
    description: 'Convert iPhone HEIC photos to JPG or PNG — nothing gets uploaded.',
    keywords: ['heic', 'heif', 'iphone', 'ios', 'apple', 'jpg', 'jpeg', 'png', 'convert', 'converter'],
    status: 'live',
  },
  {
    slug: 'convert-image',
    title: 'Image Converter',
    keyword: 'convert image format',
    description: 'Convert between PNG, JPG, WebP and more, all on your device.',
    keywords: ['convert', 'converter', 'format', 'png', 'jpg', 'jpeg', 'webp', 'avif', 'gif', 'bmp', 'change format'],
    status: 'live',
  },
  {
    slug: 'resize-image',
    title: 'Resize Image',
    keyword: 'resize image',
    description: 'Resize photos to exact dimensions, fast and free.',
    keywords: ['resize', 'resizer', 'size', 'dimensions', 'pixels', 'px', 'scale', 'width', 'height', 'passport', 'instagram', 'cm', '4k'],
    status: 'live',
  },
  {
    slug: 'remove-metadata',
    title: 'Remove Image Metadata',
    keyword: 'remove exif metadata',
    description: 'Strip EXIF and location data from photos before you share them.',
    keywords: ['metadata', 'exif', 'gps', 'location', 'privacy', 'strip', 'clean', 'erase', 'delete'],
    status: 'live',
  },
  {
    slug: 'favicon-generator',
    title: 'Favicon Generator',
    keyword: 'favicon generator',
    description: 'Turn any image into every favicon size plus a web manifest.',
    keywords: ['favicon', 'icon', 'ico', 'website', 'apple touch icon', 'manifest', 'site icon'],
    status: 'live',
  },
  {
    slug: 'image-to-pdf',
    title: 'Image to PDF',
    keyword: 'image to pdf',
    description: 'Combine JPG or PNG images into a single PDF — in your browser, no upload.',
    keywords: ['pdf', 'image', 'photo', 'picture', 'png', 'jpg', 'convert', 'document'],
    status: 'live',
  },
  {
    slug: 'crop-image',
    title: 'Crop Image',
    keyword: 'crop image',
    description: 'Crop to any size or aspect ratio — drag to select, right in your browser.',
    keywords: ['crop', 'cropper', 'cut', 'trim', 'aspect ratio', 'square', '1:1', '16:9'],
    status: 'live',
  },
  {
    slug: 'rotate-image',
    title: 'Rotate & Flip Image',
    keyword: 'rotate image',
    description: 'Rotate 90° or flip an image horizontally or vertically — in your browser.',
    keywords: ['rotate', 'flip', 'mirror', 'turn', '90', 'upside down', 'orientation'],
    status: 'live',
  },
  {
    slug: 'color-picker',
    title: 'Image Color Picker',
    keyword: 'image color picker',
    description: 'Click any pixel to grab its HEX and RGB color — in your browser.',
    keywords: ['color', 'colour', 'picker', 'eyedropper', 'hex', 'rgb', 'pixel', 'palette'],
    status: 'live',
  },
  {
    slug: 'image-to-base64',
    title: 'Image to Base64',
    keyword: 'image to base64',
    description: 'Encode any image to a Base64 data URI — copy-paste ready, in your browser.',
    keywords: ['base64', 'data uri', 'data url', 'encode', 'html', 'css', 'embed'],
    status: 'live',
  },
  {
    slug: 'circle-crop',
    title: 'Circle Crop',
    keyword: 'circle crop',
    description: 'Crop an image into a circle with a transparent background — for avatars.',
    keywords: ['circle', 'round', 'avatar', 'profile picture', 'pfp', 'transparent'],
    status: 'live',
  },
  {
    slug: 'pixelate-image',
    title: 'Blur & Pixelate Image',
    keyword: 'pixelate image',
    description: 'Blur or pixelate part of a photo — hide faces, plates and sensitive info.',
    keywords: ['blur', 'pixelate', 'censor', 'mosaic', 'hide', 'face', 'license plate'],
    status: 'live',
  },
  {
    slug: 'watermark-image',
    title: 'Add Watermark',
    keyword: 'add watermark to photo',
    description: 'Stamp text over your photos to protect them — position, tile, color and opacity.',
    keywords: ['watermark', 'text', 'stamp', 'copyright', 'logo', 'protect'],
    status: 'live',
  },
  {
    slug: 'merge-pdf',
    title: 'Merge PDF',
    keyword: 'merge pdf',
    description: 'Combine several PDF files into one — in your browser, nothing uploaded.',
    keywords: ['merge', 'combine', 'join', 'pdf', 'unite'],
    status: 'live',
  },
  {
    slug: 'split-pdf',
    title: 'Split PDF',
    keyword: 'split pdf',
    description: 'Split a PDF into single pages or pull out a page range — right in your browser.',
    keywords: ['split', 'separate', 'extract pages', 'page range', 'pdf'],
    status: 'live',
  },
  {
    slug: 'pdf-to-jpg',
    title: 'PDF to JPG',
    keyword: 'pdf to jpg',
    description: 'Convert every PDF page to a JPG or PNG image — right in your browser, no upload.',
    keywords: ['pdf', 'jpg', 'jpeg', 'image', 'convert', 'pages', 'export'],
    status: 'live',
  },
  {
    slug: 'pdf-to-png',
    title: 'PDF to PNG',
    keyword: 'pdf to png',
    description: 'Convert PDF pages to lossless PNG images — crisp text, in your browser.',
    keywords: ['pdf', 'png', 'image', 'convert', 'pages', 'export'],
    status: 'live',
  },
  {
    slug: 'jpg-to-pdf',
    title: 'JPG to PDF',
    keyword: 'jpg to pdf',
    description: 'Combine JPG or PNG photos into one PDF — in your browser, nothing uploaded.',
    keywords: ['jpg', 'jpeg', 'pdf', 'photo', 'convert', 'png'],
    status: 'live',
  },
  {
    slug: 'rotate-pdf',
    title: 'Rotate PDF',
    keyword: 'rotate pdf',
    description: 'Rotate every page of a PDF and save it — right in your browser, no upload.',
    keywords: ['rotate', 'pdf', 'turn', 'pages', 'landscape', 'portrait'],
    status: 'live',
  },
  {
    slug: 'sign-pdf',
    title: 'Sign PDF',
    keyword: 'sign pdf',
    description: 'Draw your signature and place it on a PDF — privately, in your browser.',
    keywords: ['sign', 'signature', 'pdf', 'e-sign', 'autograph', 'document'],
    status: 'live',
  },
  {
    slug: 'compress-pdf',
    title: 'Compress PDF',
    keyword: 'compress pdf',
    description: 'Shrink scanned and image-heavy PDFs — right in your browser, nothing uploaded.',
    keywords: ['compress', 'pdf', 'reduce size', 'shrink', 'smaller', 'scan', 'kb', 'mb'],
    status: 'live',
  },
  {
    slug: 'delete-pdf-pages',
    title: 'Delete PDF Pages',
    keyword: 'delete pages from pdf',
    description: 'Remove pages from a PDF and keep the rest — right in your browser, no upload.',
    keywords: ['delete', 'remove', 'pages', 'pdf', 'extract'],
    status: 'live',
  },
  {
    slug: 'add-page-numbers',
    title: 'Add Page Numbers to PDF',
    keyword: 'add page numbers to pdf',
    description: 'Stamp page numbers onto a PDF — pick the position, in your browser.',
    keywords: ['page numbers', 'numbering', 'paginate', 'pdf', 'footer'],
    status: 'live',
  },
  {
    slug: 'instagram-grid',
    title: 'Instagram Grid Maker',
    keyword: 'instagram grid maker',
    description: 'Split a photo into a 3×3 grid for an Instagram puzzle feed — in your browser.',
    keywords: ['instagram', 'grid', 'split', 'puzzle', 'feed', '3x3', 'carousel', 'tiles'],
    status: 'live',
  },
  {
    slug: 'exif-viewer',
    title: 'EXIF Viewer',
    keyword: 'view exif data',
    description: 'See the camera, date and GPS data hidden in a photo — nothing uploaded.',
    keywords: ['exif', 'metadata', 'viewer', 'camera', 'gps', 'location', 'date', 'reader'],
    status: 'live',
  },
  {
    slug: 'qr-code-generator',
    title: 'QR Code Generator',
    keyword: 'qr code generator',
    description: 'Make a QR code for a link, text, Wi-Fi, contact card, email or SMS — static, never expires.',
    keywords: ['qr', 'qr code', 'barcode', 'wifi', 'wi-fi', 'vcard', 'contact', 'link', 'url', 'sms', 'email'],
    status: 'live',
  },
]

export const getTool = (slug: string) => tools.find((t) => t.slug === slug)

// Категории для группировки на главной. Каждый тул ровно в одной категории;
// порядок категорий и слагов внутри = порядок показа. Ключ → i18n `categories.<key>`.
export interface Category {
  key: string
  slugs: string[]
}

export const categories: Category[] = [
  { key: 'background', slugs: ['remove-background', 'remove-metadata', 'exif-viewer', 'pixelate-image'] },
  { key: 'crop', slugs: ['crop-image', 'circle-crop', 'resize-image', 'rotate-image', 'instagram-grid'] },
  { key: 'convert', slugs: ['convert-image', 'heic-to-jpg', 'compress-image'] },
  { key: 'pdf', slugs: ['image-to-pdf', 'jpg-to-pdf', 'merge-pdf', 'split-pdf', 'delete-pdf-pages', 'compress-pdf', 'pdf-to-jpg', 'pdf-to-png', 'rotate-pdf', 'add-page-numbers', 'sign-pdf'] },
  { key: 'utilities', slugs: ['watermark-image', 'favicon-generator', 'color-picker', 'image-to-base64', 'qr-code-generator'] },
]

// Категория инструмента по слагу. Цвет иконки завязан на неё: пять красок,
// каждая из которых что-то означает, вместо двадцати пяти декоративных.
const CATEGORY_BY_SLUG: Record<string, string> = Object.fromEntries(
  categories.flatMap((c) => c.slugs.map((slug) => [slug, c.key])),
)

export const categoryOf = (slug: string) => CATEGORY_BY_SLUG[slug] ?? 'utilities'

// «Related tools» под тулом: следующий шаг после этого тула, а не соседи по списку
// (раньше под remove-metadata стояли Favicon Generator и Image to PDF). Перелинковка
// по смыслу — сигнал тематики для поисковика и реальный переход для человека.
export const RELATED: Record<string, string[]> = {
  'remove-background': ['crop-image', 'circle-crop', 'compress-image', 'convert-image'],
  'compress-image': ['resize-image', 'convert-image', 'heic-to-jpg', 'remove-metadata'],
  'heic-to-jpg': ['convert-image', 'compress-image', 'remove-metadata', 'image-to-pdf'],
  'convert-image': ['heic-to-jpg', 'compress-image', 'resize-image', 'image-to-base64'],
  'resize-image': ['crop-image', 'compress-image', 'circle-crop', 'rotate-image'],
  'remove-metadata': ['exif-viewer', 'pixelate-image', 'heic-to-jpg', 'compress-image'],
  'favicon-generator': ['resize-image', 'circle-crop', 'image-to-base64', 'convert-image'],
  'image-to-pdf': ['jpg-to-pdf', 'merge-pdf', 'compress-pdf', 'heic-to-jpg'],
  'crop-image': ['resize-image', 'circle-crop', 'rotate-image', 'remove-background'],
  'rotate-image': ['crop-image', 'resize-image', 'rotate-pdf', 'remove-metadata'],
  'color-picker': ['remove-background', 'image-to-base64', 'favicon-generator', 'crop-image'],
  'image-to-base64': ['favicon-generator', 'convert-image', 'compress-image', 'color-picker'],
  'circle-crop': ['crop-image', 'remove-background', 'resize-image', 'favicon-generator'],
  'pixelate-image': ['remove-metadata', 'watermark-image', 'crop-image', 'exif-viewer'],
  'watermark-image': ['pixelate-image', 'remove-metadata', 'resize-image', 'compress-image'],
  'merge-pdf': ['split-pdf', 'delete-pdf-pages', 'image-to-pdf', 'compress-pdf'],
  'split-pdf': ['merge-pdf', 'delete-pdf-pages', 'pdf-to-jpg', 'rotate-pdf'],
  'pdf-to-jpg': ['pdf-to-png', 'split-pdf', 'jpg-to-pdf', 'compress-image'],
  'pdf-to-png': ['pdf-to-jpg', 'remove-background', 'split-pdf', 'image-to-pdf'],
  'jpg-to-pdf': ['image-to-pdf', 'merge-pdf', 'compress-pdf', 'rotate-pdf'],
  'rotate-pdf': ['delete-pdf-pages', 'merge-pdf', 'split-pdf', 'add-page-numbers'],
  'sign-pdf': ['remove-background', 'merge-pdf', 'add-page-numbers', 'compress-pdf'],
  'compress-pdf': ['merge-pdf', 'pdf-to-jpg', 'split-pdf', 'compress-image'],
  'delete-pdf-pages': ['split-pdf', 'merge-pdf', 'rotate-pdf', 'add-page-numbers'],
  'add-page-numbers': ['merge-pdf', 'delete-pdf-pages', 'rotate-pdf', 'sign-pdf'],
  'instagram-grid': ['crop-image', 'resize-image', 'circle-crop', 'watermark-image'],
  'exif-viewer': ['remove-metadata', 'heic-to-jpg', 'pixelate-image', 'compress-image'],
  // лого для кода: вырезать фон / скруглить; готовый код — в PDF для печати
  'qr-code-generator': ['remove-background', 'circle-crop', 'image-to-pdf', 'favicon-generator'],
}
