import type { Theme } from '@/lib/theme/types'

export function themeFingerprint(theme: Theme): string {
  return JSON.stringify({
    name: theme.name,
    palette: theme.palette,
    component_style: theme.component_style,
  })
}
