import { ConfirmReplaceDialog } from '@/components/ui/ConfirmDialog'
import { EditorField, EditorInput, EditorSelect } from '@/components/editor/EditorField'
import { useThemeStore } from '@/store/themeStore'
import { useMemo, useRef, useState } from 'react'

function downloadThemeToml(name: string, toml: string) {
  const blob = new Blob([toml], { type: 'text/plain' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `${name.toLowerCase().replace(/\s+/g, '_')}_theme.toml`
  a.click()
  URL.revokeObjectURL(url)
}

export function focusPresetSearchInput() {
  const full = document.querySelector<HTMLInputElement>('#preset-search')
  if (full) {
    full.focus()
    return
  }
  document.querySelector<HTMLSelectElement>('#preset-select-toolbar')?.focus()
}

interface ThemePresetPickerProps {
  compact?: boolean
}

export function ThemePresetPicker({ compact = false }: ThemePresetPickerProps) {
  const presets = useThemeStore((s) => s.presets)
  const theme = useThemeStore((s) => s.theme)
  const exportToml = useThemeStore((s) => s.exportToml)
  const loadPresetWithUndo = useThemeStore((s) => s.loadPresetWithUndo)
  const themeIsDirty = useThemeStore((s) => s.themeIsDirty)
  const [filter, setFilter] = useState('')
  const [pendingPreset, setPendingPreset] = useState<string | null>(null)
  const searchRef = useRef<HTMLInputElement>(null)

  const hasCurrent = presets.some((p) => p.name === theme.name)

  const filtered = useMemo(() => {
    const q = filter.trim().toLowerCase()
    if (!q) return presets
    return presets.filter((p) => p.name.toLowerCase().includes(q))
  }, [presets, filter])

  function applyPreset(name: string) {
    loadPresetWithUndo(name)
    setPendingPreset(null)
  }

  function handleSelect(name: string) {
    if (!name || name === theme.name) return
    if (themeIsDirty()) {
      setPendingPreset(name)
      return
    }
    applyPreset(name)
  }

  const select = (
    <EditorSelect
      id={compact ? 'preset-select-toolbar' : 'preset-select'}
      key={theme.name}
      value={hasCurrent ? theme.name : ''}
      onChange={(e) => handleSelect(e.target.value)}
      title={compact ? 'Load preset (/ to search in Presets tab)' : undefined}
      aria-label={compact ? 'Load preset' : undefined}
    >
      {!hasCurrent && <option value="">{theme.name} (custom)</option>}
      {(compact ? presets : filtered).map((p) => (
        <option key={p.name} value={p.name}>
          {p.name}
        </option>
      ))}
    </EditorSelect>
  )

  return (
    <>
      {compact ? (
        select
      ) : (
        <div className="space-y-4">
          <EditorField label="Filter presets" htmlFor="preset-search" hint="Press / to focus">
            <EditorInput
              ref={searchRef}
              id="preset-search"
              type="search"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder="Search by name…"
            />
          </EditorField>

          <EditorField label="Active preset" htmlFor="preset-select">
            {select}
          </EditorField>

          {filter && filtered.length === 0 && (
            <p className="text-sm text-[var(--color-text-muted)]">No presets match “{filter}”.</p>
          )}
        </div>
      )}

      <ConfirmReplaceDialog
        open={pendingPreset !== null}
        title="Replace current theme?"
        description={`Loading “${pendingPreset}” will replace your unsaved edits to “${theme.name}”. You can undo once after replacing, or download your current theme first.`}
        replaceLabel={`Load “${pendingPreset}”`}
        dismissBackdrop={false}
        onCancel={() => setPendingPreset(null)}
        onReplace={() => pendingPreset && applyPreset(pendingPreset)}
        onDownloadFirst={() => {
          downloadThemeToml(theme.name, exportToml())
          setPendingPreset(null)
        }}
      />
    </>
  )
}
