import type { ComponentStyle, Theme } from './types'
import { COMPONENT_KEYS, PALETTE_KEYS } from './types'
import { DEFAULT_COMPONENT_STYLES } from './defaults'

function stylesEqual(a: ComponentStyle | undefined, b: ComponentStyle | undefined): boolean {
  return JSON.stringify(a ?? {}) === JSON.stringify(b ?? {})
}

function formatComponentStyle(style: ComponentStyle): string {
  const parts: string[] = []
  if (style.fg) parts.push(`fg = "${style.fg}"`)
  if (style.bg) parts.push(`bg = "${style.bg}"`)
  if (style.modifiers?.length) {
    const mods = style.modifiers.map((m) => `"${m}"`).join(', ')
    parts.push(`modifiers = [${mods}]`)
  }
  return `{ ${parts.join(', ')} }`
}

export function serializeTheme(theme: Theme): string {
  const lines: string[] = []
  lines.push('[[themes]]')
  lines.push(`name = "${theme.name.replace(/"/g, '\\"')}"`)
  lines.push('')
  lines.push('[themes.palette]')
  for (const key of PALETTE_KEYS) {
    lines.push(`${key} = "${theme.palette[key]}"`)
  }
  lines.push('')
  lines.push('[themes.component_style]')
  for (const key of COMPONENT_KEYS) {
    const style = theme.component_style[key]
    const defaultStyle = DEFAULT_COMPONENT_STYLES[key]
    if (style && !stylesEqual(style, defaultStyle)) {
      lines.push(`${key} = ${formatComponentStyle(style)}`)
    }
  }
  return lines.join('\n')
}

export function serializeThemes(themes: Theme[]): string {
  return themes.map(serializeTheme).join('\n\n')
}

export function serializeThemeForExport(theme: Theme): string {
  return serializeTheme(theme) + '\n'
}
