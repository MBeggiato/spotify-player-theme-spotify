import type { CSSProperties } from 'react'
import type { ColorValue, ComponentKey, ComponentStyle, ComponentStyles, Palette, StyleModifier } from './types'
import { DEFAULT_COMPONENT_STYLES, effectiveComponentStyles } from './defaults'

const PALETTE_NAME_MAP: Record<string, keyof Palette> = {
  Black: 'black',
  Red: 'red',
  Green: 'green',
  Yellow: 'yellow',
  Blue: 'blue',
  Magenta: 'magenta',
  Cyan: 'cyan',
  White: 'white',
  BrightBlack: 'bright_black',
  BrightRed: 'bright_red',
  BrightGreen: 'bright_green',
  BrightYellow: 'bright_yellow',
  BrightBlue: 'bright_blue',
  BrightMagenta: 'bright_magenta',
  BrightCyan: 'bright_cyan',
  BrightWhite: 'bright_white',
  Background: 'background',
  Foreground: 'foreground',
}

export function resolveColor(value: ColorValue | undefined, palette: Palette, fallback: string): string {
  if (!value) return fallback
  if (value.startsWith('#')) return value
  const paletteKey = PALETTE_NAME_MAP[value]
  if (paletteKey && palette[paletteKey]) return palette[paletteKey]
  return fallback
}

function applyModifiers(
  style: CSSProperties,
  modifiers: StyleModifier[] | undefined,
  fg: string,
  bg: string | undefined,
): CSSProperties {
  if (!modifiers?.length) return style

  let result = { ...style }
  for (const mod of modifiers) {
    switch (mod) {
      case 'Bold':
        result = { ...result, fontWeight: 700 }
        break
      case 'Dim':
        result = { ...result, opacity: 0.6 }
        break
      case 'Italic':
        result = { ...result, fontStyle: 'italic' }
        break
      case 'Underlined':
        result = { ...result, textDecoration: 'underline' }
        break
      case 'CrossedOut':
        result = { ...result, textDecoration: 'line-through' }
        break
      case 'Hidden':
        result = { ...result, visibility: 'hidden' }
        break
      case 'Reversed': {
        const nextFg = bg ?? paletteFallbackBg(fg)
        const nextBg = fg
        result = { ...result, color: nextFg, backgroundColor: nextBg }
        break
      }
      case 'RapidBlink':
        result = { ...result, animation: 'blink 0.5s step-end infinite' }
        break
    }
  }
  return result
}

function paletteFallbackBg(_fg: string): string {
  return 'transparent'
}

export function resolveComponentStyle(
  key: ComponentKey,
  palette: Palette,
  componentStyles: ComponentStyles,
): CSSProperties {
  const merged = effectiveComponentStyles(componentStyles)
  const style: ComponentStyle = merged[key] ?? {}

  const defaultFg = palette.foreground
  const defaultBg = palette.background

  let fg = resolveColor(style.fg, palette, defaultFg)
  let bg = style.bg ? resolveColor(style.bg, palette, defaultBg) : undefined

  const hasReversed = style.modifiers?.includes('Reversed')
  if (hasReversed && !style.bg) {
    bg = defaultFg
    fg = defaultBg
  }

  const css: CSSProperties = {
    color: fg,
    ...(bg ? { backgroundColor: bg } : {}),
  }

  return applyModifiers(css, style.modifiers, fg, bg)
}

export function getResolvedStyleMap(palette: Palette, componentStyles: ComponentStyles) {
  const keys = Object.keys(DEFAULT_COMPONENT_STYLES) as ComponentKey[]
  return Object.fromEntries(
    keys.map((key) => [key, resolveComponentStyle(key, palette, componentStyles)]),
  ) as Record<ComponentKey, CSSProperties>
}
