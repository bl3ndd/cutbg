// Где лежит модель обрезки фона: на своём домене, в public/bg-model/<версия>/ (качает
// scripts/fetch-bg-model.mjs при сборке). Версия в пути — чтобы resources.json тоже был
// неизменным и его можно было кешировать навсегда; при обновлении @imgly меняется путь.
// Совпадение с установленной версией библиотеки проверяет tests/unit/bg-model.spec.ts.
export const BG_MODEL_VERSION = '1.7.0'
export const BG_MODEL_DIR = `/bg-model/${BG_MODEL_VERSION}/`

// Библиотека строит URL через new URL(name, publicPath) — нужен абсолютный адрес.
export const bgModelPublicPath = (origin: string) => new URL(BG_MODEL_DIR, origin).href

export const BG_CONFIG = { model: 'isnet_quint8' as const }
