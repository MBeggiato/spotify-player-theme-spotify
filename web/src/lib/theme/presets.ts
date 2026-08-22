import { parseThemesFromToml } from './parse'
import { mergeWithDefaults } from './defaults'
import type { Theme } from './types'

let cachedPresets: Theme[] | null = null

export async function loadPresets(): Promise<Theme[]> {
  if (cachedPresets) return cachedPresets
  const base = import.meta.env.BASE_URL
  const response = await fetch(`${base}theme.toml`)
  if (!response.ok) throw new Error('Failed to load presets')
  const toml = await response.text()
  cachedPresets = parseThemesFromToml(toml)
  return cachedPresets
}

export async function loadPresetByName(name: string): Promise<Theme | undefined> {
  const presets = await loadPresets()
  const found = presets.find((t) => t.name === name)
  return found ? mergeWithDefaults(structuredClone(found)) : undefined
}

export function cloneTheme(theme: Theme): Theme {
  return structuredClone(theme)
}
