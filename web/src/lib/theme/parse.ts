import { parse as parseToml } from 'smol-toml'
import type { ComponentStyle, ComponentStyles, Palette, StyleModifier, Theme } from './types'
import { COMPONENT_KEYS, PALETTE_KEYS, STYLE_MODIFIERS } from './types'
import { mergeWithDefaults } from './defaults'

interface RawTheme {
  name?: string
  palette?: Partial<Palette>
  component_style?: Record<string, RawComponentStyle>
}

interface RawComponentStyle {
  fg?: string
  bg?: string
  modifiers?: string[]
}

function parseModifiers(raw: unknown): StyleModifier[] | undefined {
  if (!Array.isArray(raw)) return undefined
  return raw.filter((m): m is StyleModifier =>
    typeof m === 'string' && STYLE_MODIFIERS.includes(m as StyleModifier),
  )
}

function parseComponentStyle(raw: RawComponentStyle | undefined): ComponentStyle | undefined {
  if (!raw) return undefined
  const style: ComponentStyle = {}
  if (raw.fg) style.fg = raw.fg
  if (raw.bg) style.bg = raw.bg
  const mods = parseModifiers(raw.modifiers)
  if (mods?.length) style.modifiers = mods
  return Object.keys(style).length ? style : undefined
}

function parseComponentStyles(raw: Record<string, RawComponentStyle> | undefined): ComponentStyles {
  if (!raw) return {}
  const result: ComponentStyles = {}
  for (const key of COMPONENT_KEYS) {
    const parsed = parseComponentStyle(raw[key])
    if (parsed) result[key] = parsed
  }
  return result
}

function parsePalette(raw: Partial<Palette> | undefined): Partial<Palette> {
  if (!raw) return {}
  const result: Partial<Palette> = {}
  for (const key of PALETTE_KEYS) {
    const value = raw[key]
    if (typeof value === 'string') result[key] = value
  }
  return result
}

export function parseTheme(raw: RawTheme): Theme {
  const theme: Theme = {
    name: raw.name ?? 'Unnamed Theme',
    palette: parsePalette(raw.palette) as Palette,
    component_style: parseComponentStyles(raw.component_style),
  }
  return mergeWithDefaults(theme)
}

export function parseThemesFromToml(toml: string): Theme[] {
  const parsed = parseToml(toml) as { themes?: RawTheme[] }
  if (!parsed.themes?.length) {
    const single = parsed as unknown as RawTheme
    if (single.name) return [parseTheme(single)]
    throw new Error('No themes found in TOML')
  }
  return parsed.themes.map(parseTheme)
}

export function parseSingleThemeToml(toml: string): Theme {
  const wrapped = toml.trim().startsWith('[[themes]]') ? toml : `[[themes]]\n${toml}`
  const themes = parseThemesFromToml(wrapped)
  if (!themes.length) throw new Error('No theme parsed')
  return themes[0]
}
