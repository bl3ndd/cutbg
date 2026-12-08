import { compressSizeParts, presetDims, type CompressPreset, type ResizePreset } from './presets'

// Локализованные подписи и сниппеты пресет-страниц — одно место для страницы пресета,
// витрины на главной и CTA в блоге, чтобы «100 Ko» на /fr/ везде выглядело одинаково.
// Чистые функции поверх t/te — их же гоняет юнит-тест длины title/description по всем локалям.
type T = (key: string, params?: Record<string, unknown>) => string
type TE = (key: string) => boolean

export function presetText(t: T, te: TE) {
  // «100 KB» / «100 Ko» / «100 КБ»
  const compressLabel = (p: CompressPreset) => {
    const { n, unit } = compressSizeParts(p)
    return `${n} ${t(`presetCompress.unit${unit}`)}`
  }

  // «3x4 cm» / «3x4 см» / «3x4 ซม.»
  const physLabel = (p: ResizePreset) =>
    p.phys ? `${p.phys.w}x${p.phys.h} ${t(p.phys.unit === 'cm' ? 'presetResize.unitCm' : 'presetResize.unitMm')}` : ''

  const resizeName = (p: ResizePreset) => (p.phys ? t('presetResize.photoName', { phys: physLabel(p) }) : p.name)

  const compressParams = (p: CompressPreset) => ({
    size: compressLabel(p),
    use: te(`presetUse.${p.slug}`) ? t(`presetUse.${p.slug}`) : '',
  })
  const resizeParams = (p: ResizePreset) => ({ dims: presetDims(p), name: resizeName(p), phys: physLabel(p) })

  const compressMeta = (p: CompressPreset) => {
    const P = compressParams(p)
    return { title: t('presetCompress.metaTitle', P), desc: t('presetCompress.metaDesc', P) }
  }
  const resizeMeta = (p: ResizePreset) => {
    const P = resizeParams(p)
    return p.phys
      ? { title: t('presetResize.photoMetaTitle', P), desc: t('presetResize.photoMetaDesc', P) }
      : { title: t('presetResize.metaTitle', P), desc: t('presetResize.metaDesc', P) }
  }

  return { compressLabel, physLabel, resizeName, compressParams, resizeParams, compressMeta, resizeMeta }
}
