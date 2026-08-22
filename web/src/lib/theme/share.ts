import { compressToEncodedURIComponent, decompressFromEncodedURIComponent } from 'lz-string'
import type { Theme } from './types'

const HASH_PREFIX = 'theme='

export interface ShareableTheme {
  name: string
  palette: Theme['palette']
  component_style: Theme['component_style']
}

export function themeToShareable(theme: Theme): ShareableTheme {
  return {
    name: theme.name,
    palette: theme.palette,
    component_style: theme.component_style,
  }
}

export function encodeThemeToHash(theme: Theme): string {
  const json = JSON.stringify(themeToShareable(theme))
  return HASH_PREFIX + compressToEncodedURIComponent(json)
}

export function decodeThemeFromHash(hash: string): ShareableTheme | null {
  const raw = hash.startsWith('#') ? hash.slice(1) : hash
  if (!raw.startsWith(HASH_PREFIX)) return null
  try {
    const compressed = raw.slice(HASH_PREFIX.length)
    const json = decompressFromEncodedURIComponent(compressed)
    if (!json) return null
    const parsed = JSON.parse(json) as ShareableTheme
    if (!parsed.name || !parsed.palette) return null
    return parsed
  } catch {
    return null
  }
}

export function buildShareUrl(theme: Theme): string {
  const base = `${window.location.origin}${import.meta.env.BASE_URL}editor`
  return `${base}${encodeThemeToHash(theme)}`
}

export function isShareUrlTooLong(url: string): boolean {
  return url.length > 8192
}
