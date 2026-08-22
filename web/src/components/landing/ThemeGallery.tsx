import { MiniTerminalPreview } from '@/components/landing/MiniTerminalPreview'
import { CATEGORY_LABELS, getThemeCategory, type ThemeCategory } from '@/lib/theme/categories'
import { paletteSwatchLabel } from '@/lib/theme/previewSummary'
import type { Theme } from '@/lib/theme/types'
import { cn } from '@/lib/utils'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'

const SWATCH_KEYS = ['background', 'foreground', 'green', 'blue', 'magenta', 'yellow'] as const

interface ThemeGalleryProps {
  themes: Theme[]
}

export function ThemeGallery({ themes }: ThemeGalleryProps) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<ThemeCategory>('All')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return themes.filter((theme) => {
      const matchesQuery = !q || theme.name.toLowerCase().includes(q)
      const matchesCategory =
        category === 'All' || getThemeCategory(theme.name) === category
      return matchesQuery && matchesCategory
    })
  }, [themes, query, category])

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <label className="min-w-0 flex-1">
          <span className="sr-only">Search themes</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name…"
            className="input-field"
          />
        </label>
        <p className="shrink-0 text-[var(--color-text-secondary)]" aria-live="polite">
          {filtered.length} of {themes.length} themes
        </p>
      </div>

      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
        {CATEGORY_LABELS.map((label) => (
          <button
            key={label}
            type="button"
            aria-pressed={category === label}
            onClick={() => setCategory(label)}
            className={cn('chip', category === label ? 'chip-active' : 'chip-inactive')}
          >
            {label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="panel-muted px-4 py-8 text-center text-[var(--color-text-muted)]">
          No themes match your search. Try another name or category.
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((theme) => (
            <article
              key={theme.name}
              className="panel-muted flex min-w-0 flex-col p-4 transition-[border-color] duration-[var(--dur-fast)] hover:border-[var(--color-accent)]"
            >
              <h3 className="mb-1 font-medium text-[var(--color-text-heading)]">{theme.name}</h3>
              <p className="mb-2 text-xs text-[var(--color-text-muted)]">{getThemeCategory(theme.name)}</p>
              <div className="mb-3 min-w-0">
                <MiniTerminalPreview theme={theme} />
              </div>
              <div
                className="mb-3 flex h-4 min-w-0 overflow-hidden rounded-[var(--radius-default)]"
                role="img"
                aria-label={paletteSwatchLabel(theme, SWATCH_KEYS)}
              >
                {SWATCH_KEYS.map((key) => (
                  <div
                    key={key}
                    className="min-w-0 flex-1"
                    style={{ backgroundColor: theme.palette[key] }}
                    title={`${key} ${theme.palette[key]}`}
                  />
                ))}
              </div>
              <Link
                to={`/editor?preset=${encodeURIComponent(theme.name)}`}
                className="text-link mt-auto text-sm font-medium"
              >
                Open in editor →
              </Link>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
