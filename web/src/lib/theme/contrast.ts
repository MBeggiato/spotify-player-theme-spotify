function hexToRgb(hex: string): [number, number, number] | null {
  const normalized = hex.replace('#', '')
  if (normalized.length !== 6) return null
  const r = parseInt(normalized.slice(0, 2), 16)
  const g = parseInt(normalized.slice(2, 4), 16)
  const b = parseInt(normalized.slice(4, 6), 16)
  if ([r, g, b].some((n) => Number.isNaN(n))) return null
  return [r, g, b]
}

function relativeLuminance(r: number, g: number, b: number): number {
  const [rs, gs, bs] = [r, g, b].map((c) => {
    const s = c / 255
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs
}

export function contrastRatio(fg: string, bg: string): number | null {
  const fgRgb = hexToRgb(fg)
  const bgRgb = hexToRgb(bg)
  if (!fgRgb || !bgRgb) return null
  const l1 = relativeLuminance(...fgRgb)
  const l2 = relativeLuminance(...bgRgb)
  const lighter = Math.max(l1, l2)
  const darker = Math.min(l1, l2)
  return (lighter + 0.05) / (darker + 0.05)
}

export interface ContrastCheck {
  label: string
  fg: string
  bg: string
  ratio: number | null
  passesAA: boolean
  passesAALarge: boolean
}

export function checkContrast(label: string, fg: string, bg: string): ContrastCheck {
  const ratio = contrastRatio(fg, bg)
  return {
    label,
    fg,
    bg,
    ratio,
    passesAA: ratio !== null && ratio >= 4.5,
    passesAALarge: ratio !== null && ratio >= 3,
  }
}

export function runContrastChecks(pairs: { label: string; fg: string; bg: string }[]): ContrastCheck[] {
  return pairs.map(({ label, fg, bg }) => checkContrast(label, fg, bg))
}
