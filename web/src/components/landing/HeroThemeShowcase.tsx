import { MiniTerminalPreview } from '@/components/landing/MiniTerminalPreview'
import { themePreviewSummary } from '@/lib/theme/previewSummary'
import type { Theme } from '@/lib/theme/types'
import { cn } from '@/lib/utils'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const FEATURED_NAMES = ['Spotify', 'Dracula', 'Gruvbox', 'Nord', 'Synthwave', 'Catppuccin Mocha']

interface HeroThemeShowcaseProps {
  themes: Theme[]
}

export function HeroThemeShowcase({ themes }: HeroThemeShowcaseProps) {
  const featured = themes.filter((t) => FEATURED_NAMES.includes(t.name))
  const showcase = featured.length > 0 ? featured : themes.slice(0, 6)
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (showcase.length <= 1) return
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % showcase.length)
    }, 4500)
    return () => window.clearInterval(id)
  }, [showcase.length])

  if (showcase.length === 0) {
    return (
      <div className="panel-muted flex min-h-[220px] items-center justify-center p-6 text-[var(--color-text-muted)]">
        Loading theme preview…
      </div>
    )
  }

  const current = showcase[index]

  return (
    <div className="panel min-w-0 p-4">
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="text-xs font-medium text-[var(--color-accent-bright)]">Live terminal mock</p>
          <p className="truncate font-semibold text-[var(--color-text-heading)]">{current.name}</p>
        </div>
        <Link
          to={`/editor?preset=${encodeURIComponent(current.name)}`}
          className="btn btn-primary shrink-0 text-xs"
        >
          Try this theme
        </Link>
      </div>
      <div aria-live="polite" aria-atomic="true">
        <MiniTerminalPreview theme={current} />
        <p className="sr-only">{themePreviewSummary(current)}</p>
      </div>
      {showcase.length > 1 && (
        <div className="mt-3 flex flex-wrap gap-1.5" role="tablist" aria-label="Featured themes">
          {showcase.map((theme, i) => (
            <button
              key={theme.name}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={theme.name}
              onClick={() => setIndex(i)}
              className={cn('chip', i === index ? 'chip-active' : 'chip-inactive')}
            >
              {theme.name}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
