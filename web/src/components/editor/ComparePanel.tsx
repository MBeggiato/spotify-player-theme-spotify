import { TerminalPreview } from '@/components/preview/TerminalPreview'
import { useThemeStore } from '@/store/themeStore'
import { useMemo, useState } from 'react'

export function ComparePanel() {
  const compareTheme = useThemeStore((s) => s.compareTheme)
  const presets = useThemeStore((s) => s.presets)
  const loadComparePreset = useThemeStore((s) => s.loadComparePreset)
  const applyComparePalette = useThemeStore((s) => s.applyComparePalette)
  const applyCompareComponentStyle = useThemeStore((s) => s.applyCompareComponentStyle)
  const setUiToast = useThemeStore((s) => s.setUiToast)
  const theme = useThemeStore((s) => s.theme)
  const previewSettings = useThemeStore((s) => s.previewSettings)
  const selectedComponent = useThemeStore((s) => s.selectedComponent)
  const setSelectedComponent = useThemeStore((s) => s.setSelectedComponent)
  const [filter, setFilter] = useState('')

  const filteredPresets = useMemo(() => {
    const q = filter.trim().toLowerCase()
    if (!q) return presets
    return presets.filter((p) => p.name.toLowerCase().includes(q))
  }, [presets, filter])

  return (
    <div className="space-y-3">
      <p className="text-xs text-[var(--color-text-muted)]">
        Pick a second theme to diff side-by-side. Apply its palette or the selected component style to
        your working theme.
      </p>
      <label className="block text-sm text-[var(--color-text-secondary)]">
        <span className="mb-1 block">Search compare theme</span>
        <input
          type="search"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder="Filter themes…"
          className="input-field mb-2"
        />
      </label>
      <select
        value={compareTheme?.name ?? ''}
        onChange={(e) => loadComparePreset(e.target.value)}
        className="input-field"
      >
        <option value="">Select theme to compare…</option>
        {filteredPresets.map((p) => (
          <option key={p.name} value={p.name}>
            {p.name}
          </option>
        ))}
      </select>
      {compareTheme && (
        <>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                applyComparePalette()
                setUiToast(`Applied ${compareTheme.name} palette — Undo last load if needed`)
              }}
              className="btn btn-primary text-xs"
            >
              Use {compareTheme.name} palette
            </button>
            <button
              type="button"
              disabled={!selectedComponent}
              onClick={() => {
                applyCompareComponentStyle()
                setUiToast('Applied compare component style — Undo last load if needed')
              }}
              className="btn btn-secondary text-xs disabled:cursor-not-allowed disabled:opacity-40"
            >
              Use compare style for selected
            </button>
          </div>
          <div className="grid min-w-0 gap-3 lg:grid-cols-2">
            <div className="min-w-0">
              <p className="mb-1 text-xs text-[var(--color-text-muted)]">Current: {theme.name}</p>
              <TerminalPreview
                theme={theme}
                previewSettings={previewSettings}
                selectedComponent={selectedComponent}
                onSelect={setSelectedComponent}
                compact
              />
            </div>
            <div className="min-w-0">
              <p className="mb-1 text-xs text-[var(--color-text-muted)]">Compare: {compareTheme.name}</p>
              <TerminalPreview
                theme={compareTheme}
                previewSettings={previewSettings}
                selectedComponent={selectedComponent}
                onSelect={setSelectedComponent}
                compact
              />
            </div>
          </div>
        </>
      )}
    </div>
  )
}
