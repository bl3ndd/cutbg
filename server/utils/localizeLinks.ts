// Общий для блога и гайдов: markdown-ссылки пишутся без локали.
// Внутренние ссылки в markdown пишутся без локали (/crop-image), и на /es/blog/…
// читатель уходил на английский тул. Префиксуем локалью при рендере.
// Ассеты (/og.png), протокол-относительные (//…) и уже префиксованные не трогаем.
export function localizeLinks(html: string, locale: string): string {
  if (locale === 'en' || !/^[a-z]{2}$/.test(locale)) return html
  return html.replace(/href="(\/(?!\/)[^"]*)"/g, (m, href: string) => {
    const path = href.split(/[?#]/)[0]
    if (/\.[a-z0-9]+$/i.test(path) || path === `/${locale}` || path.startsWith(`/${locale}/`))
      return m
    return `href="/${locale}${href === '/' ? '' : href}"`
  })
}

