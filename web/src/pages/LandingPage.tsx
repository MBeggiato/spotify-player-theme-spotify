import { HeroThemeShowcase } from '@/components/landing/HeroThemeShowcase'
import { ThemeGallery } from '@/components/landing/ThemeGallery'
import { loadPresets } from '@/lib/theme/presets'
import type { Theme } from '@/lib/theme/types'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

export function LandingPage() {
  const [themes, setThemes] = useState<Theme[]>([])
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    loadPresets()
      .then(setThemes)
      .catch((err) => setError(err instanceof Error ? err.message : 'Failed to load themes'))
  }, [])

  return (
    <div className="mx-auto max-w-[72rem] px-4 py-12">
      <header className="mb-12">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
          <div className="min-w-0 text-center lg:text-left">
            <h1
              className="mb-4 text-balance font-bold text-[var(--color-text-heading)]"
              style={{ fontSize: 'var(--text-display)', lineHeight: 1.2 }}
            >
              Terminal themes, live in browser
            </h1>
            <p className="mx-auto mb-8 max-w-[65ch] text-[var(--color-text-secondary)] lg:mx-0">
              {themes.length > 0 ? `${themes.length} ready-made themes` : 'Themes'} for the{' '}
              <a
                href="https://github.com/aome510/spotify-player"
                className="text-link"
                target="_blank"
                rel="noreferrer"
              >
                spotify_player
              </a>{' '}
              terminal app. Preview each scheme in a live mock, then export valid TOML for your config.
            </p>
            <div className="flex flex-wrap justify-center gap-3 lg:justify-start">
              <a href="#gallery" className="btn btn-primary btn-lg">
                Browse themes
              </a>
              <Link to="/editor" className="btn btn-primary btn-lg">
                Open editor
              </Link>
            </div>
          </div>
          <HeroThemeShowcase themes={themes} />
        </div>
      </header>

      <section className="panel-muted mb-12 p-6">
        <h2
          className="mb-3 font-semibold text-[var(--color-text)]"
          style={{ fontSize: 'var(--text-headline)' }}
        >
          Install a theme in three steps
        </h2>
        <ol className="space-y-3 text-[var(--color-text-secondary)]">
          <li className="flex gap-2">
            <span className="font-medium text-[var(--color-text)]">1.</span>
            <span>Open a preset in the editor and download the TOML snippet.</span>
          </li>
          <li className="flex gap-2">
            <span className="font-medium text-[var(--color-text)]">2.</span>
            <span>
              Append it to{' '}
              <code className="code-inline">~/.config/spotify-player/theme.toml</code>
            </span>
          </li>
          <li className="flex gap-2">
            <span className="font-medium text-[var(--color-text)]">3.</span>
            <span>
              Press <kbd className="kbd-inline">T</kbd> in spotify_player to switch themes, or set{' '}
              <code className="code-inline">theme = "Your Theme"</code> in{' '}
              <code className="code-inline">app.toml</code>.
            </span>
          </li>
        </ol>
      </section>

      {error && (
        <p className="text-center text-[var(--color-error)]" role="alert">
          {error}
        </p>
      )}

      <section id="gallery">
        <h2
          className="mb-6 font-semibold text-[var(--color-text)]"
          style={{ fontSize: 'var(--text-headline)' }}
        >
          Theme gallery {themes.length > 0 && `(${themes.length})`}
        </h2>
        {themes.length > 0 ? (
          <ThemeGallery themes={themes} />
        ) : (
          !error && <p className="text-[var(--color-text-muted)]">Loading themes…</p>
        )}
      </section>
    </div>
  )
}
