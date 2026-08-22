import { getThemeCategory } from '@/lib/theme/categories'
import type { Theme } from '@/lib/theme/types'
import type { PaletteKey } from '@/lib/theme/types'

export function themePreviewSummary(theme: Theme): string {
  const category = getThemeCategory(theme.name)
  return `${theme.name} (${category}): terminal preview with playback bar and two-row track list. Background ${theme.palette.background}, text ${theme.palette.foreground}.`
}

export function paletteSwatchLabel(theme: Theme, keys: readonly PaletteKey[]): string {
  return keys.map((key) => `${key} ${theme.palette[key]}`).join(', ')
}
