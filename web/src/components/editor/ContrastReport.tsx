import { resolveColor, resolveComponentStyle } from '@/lib/theme/resolver'
import { runContrastChecks } from '@/lib/theme/contrast'
import { cn } from '@/lib/utils'
import { useThemeStore } from '@/store/themeStore'

export function ContrastReport() {
  const theme = useThemeStore((s) => s.theme)
  const palette = theme.palette

  const selectionStyle = resolveComponentStyle('selection', palette, theme.component_style)
  const selectionFg = selectionStyle.color as string
  const selectionBg = (selectionStyle.backgroundColor as string) ?? palette.background

  const checks = runContrastChecks([
    { label: 'Foreground on background', fg: palette.foreground, bg: palette.background },
    {
      label: 'Current playing',
      fg: resolveColor(theme.component_style.current_playing?.fg, palette, palette.foreground),
      bg: palette.background,
    },
    {
      label: 'Table header',
      fg: resolveColor(theme.component_style.table_header?.fg, palette, palette.foreground),
      bg: palette.background,
    },
    { label: 'Selection', fg: String(selectionFg), bg: String(selectionBg) },
  ])

  return (
    <ul className="space-y-2">
      {checks.map((check) => (
        <li
          key={check.label}
          className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-muted)] px-3 py-2"
        >
          <div className="text-sm text-[var(--color-text)]">{check.label}</div>
          <div
            className={cn(
              'mt-0.5 text-sm font-medium',
              check.passesAA ? 'text-[var(--color-success)]' : 'text-[var(--color-warning)]',
            )}
          >
            <span className="sr-only">{check.passesAA ? 'Passes AA' : 'Below AA'}: </span>
            {check.ratio?.toFixed(2) ?? '—'}:1 · {check.passesAA ? 'Pass AA' : 'Below AA'}
          </div>
        </li>
      ))}
    </ul>
  )
}
