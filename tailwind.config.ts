import type { Config } from 'tailwindcss'
import colors from 'tailwindcss/colors'

// dark: варианты срабатывают по атрибуту, который ставит инлайн-скрипт темы.
export default <Partial<Config>>{
  darkMode: ['selector', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        // Стандартный slate-500 (#64748b) на фоне страницы #f7f8fb даёт 4.48:1 — на волосок
        // ниже WCAG AA (4.5), и Lighthouse валит доступность на всех подписях и подзаголовках.
        // Чуть темнее — 4.72:1, на глаз тот же цвет.
        slate: { ...colors.slate, 500: '#617089' },
      },
    },
  },
}
