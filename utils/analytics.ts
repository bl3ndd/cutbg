// Расширение файла для аналитики: 'IMG_0012.HEIC' → 'heic', без точки → 'none'.
export const fileExt = (name: string) => (/\.([a-z0-9]{1,5})$/i.exec(name)?.[1] || 'none').toLowerCase()
