import { tools, type Tool } from '~/utils/tools'

// Тулы с локализованными title/description (fallback на английский из реестра).
export function useLocalizedTools() {
  const { t, te } = useI18n()
  return computed<Tool[]>(() =>
    tools.map((tool) => ({
      ...tool,
      title: te(`tools.${tool.slug}.title`) ? t(`tools.${tool.slug}.title`) : tool.title,
      description: te(`tools.${tool.slug}.desc`) ? t(`tools.${tool.slug}.desc`) : tool.description,
    })),
  )
}
