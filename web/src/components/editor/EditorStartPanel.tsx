import { useThemeStore } from '@/store/themeStore'

const QUICK_PRESETS = ['Spotify', 'Dracula', 'Gruvbox', 'Nord', 'Catppuccin Mocha', 'Solarized Dark']

export function EditorStartPanel() {
  const presets = useThemeStore((s) => s.presets)
  const loadPresetWithUndo = useThemeStore((s) => s.loadPresetWithUndo)

  const quick = presets.filter((p) => QUICK_PRESETS.includes(p.name))
  const picks = quick.length > 0 ? quick : presets.slice(0, 6)

  if (picks.length === 0) return null

  return (
    <div className="panel-muted p-4">
      <h2 className="mb-1 text-sm font-semibold text-[var(--color-text-heading)]">Start from a preset</h2>
      <p className="mb-3 text-sm text-[var(--color-text-muted)]">
        Pick a theme to customize, or open the Presets tab for all {presets.length} options.
      </p>
      <div className="flex flex-wrap gap-2">
        {picks.map((p) => (
          <button
            key={p.name}
            type="button"
            onClick={() => loadPresetWithUndo(p.name)}
            className="chip chip-inactive"
          >
            {p.name}
          </button>
        ))}
      </div>
    </div>
  )
}

export function isStarterTheme(name: string): boolean {
  return name === 'New Theme'
}
