import { useCallback, useEffect, useState } from 'react'
import { ComparePanel } from '@/components/editor/ComparePanel'
import { EditorInspector } from '@/components/editor/EditorInspector'
import { EditorStartPanel, isStarterTheme } from '@/components/editor/EditorStartPanel'
import { EditorToolbar } from '@/components/editor/EditorToolbar'
import { TerminalPreview } from '@/components/preview/TerminalPreview'
import { useEditorShortcuts } from '@/hooks/useEditorShortcuts'
import { useThemeDirty } from '@/hooks/useThemeDirty'
import { createEmptyTheme, mergeWithDefaults } from '@/lib/theme/defaults'
import { decodeThemeFromHash } from '@/lib/theme/share'
import { loadPresets } from '@/lib/theme/presets'
import { focusPresetSearchInput } from '@/components/editor/ThemePresetPicker'
import { useThemeStore } from '@/store/themeStore'

export function EditorPage() {
  const [initialized, setInitialized] = useState(false)
  const theme = useThemeStore((s) => s.theme)
  const setTheme = useThemeStore((s) => s.setTheme)
  const setPresets = useThemeStore((s) => s.setPresets)
  const loadDraft = useThemeStore((s) => s.loadDraft)
  const markBaseline = useThemeStore((s) => s.markBaseline)
  const downloadThemeFile = useThemeStore((s) => s.downloadThemeFile)
  const previewSettings = useThemeStore((s) => s.previewSettings)
  const selectedComponent = useThemeStore((s) => s.selectedComponent)
  const setSelectedComponent = useThemeStore((s) => s.setSelectedComponent)
  const compareEnabled = useThemeStore((s) => s.compareEnabled)
  const isDirty = useThemeDirty()

  const handleDownload = useCallback(() => {
    downloadThemeFile()
  }, [downloadThemeFile])

  useEditorShortcuts({
    onDownload: handleDownload,
    focusPresetSearch: focusPresetSearchInput,
  })

  useEffect(() => {
    if (!isDirty) return
    const handler = (e: BeforeUnloadEvent) => {
      e.preventDefault()
    }
    window.addEventListener('beforeunload', handler)
    return () => window.removeEventListener('beforeunload', handler)
  }, [isDirty])

  useEffect(() => {
    let cancelled = false
    async function init() {
      const presets = await loadPresets()
      if (cancelled) return
      setPresets(presets)

      const hashTheme = decodeThemeFromHash(window.location.hash)
      if (hashTheme) {
        setTheme(mergeWithDefaults({ ...hashTheme, component_style: hashTheme.component_style ?? {} }))
        setInitialized(true)
        return
      }

      const presetParam = new URLSearchParams(window.location.search).get('preset')
      if (presetParam) {
        const found = presets.find((p) => p.name === presetParam)
        if (found) {
          setTheme(found)
          setInitialized(true)
          return
        }
      }

      const hadDraft = loadDraft()
      if (!hadDraft) {
        setTheme(createEmptyTheme())
      }
      setInitialized(true)
    }
    init()
    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- init once on mount
  }, [])

  useEffect(() => {
    if (initialized) markBaseline()
  }, [initialized, markBaseline])

  const hasPresetParam =
    typeof window !== 'undefined' && Boolean(new URLSearchParams(window.location.search).get('preset'))
  const showStartPanel = isStarterTheme(theme.name) && !hasPresetParam

  if (!initialized) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center text-[var(--color-text-muted)]">
        Loading editor…
      </div>
    )
  }

  return (
    <div className="editor-shell flex flex-col">
      <EditorToolbar />

      {showStartPanel && (
        <div className="px-4 pt-3">
          <EditorStartPanel />
        </div>
      )}

      <div className="editor-body grid min-h-0 min-w-0 flex-1 lg:grid-cols-[minmax(300px,360px)_minmax(0,1fr)]">
        <EditorInspector />

        <div className="editor-preview min-w-0 space-y-3 overflow-y-auto p-4">
          {compareEnabled ? (
            <ComparePanel />
          ) : (
            <TerminalPreview
              theme={theme}
              previewSettings={previewSettings}
              selectedComponent={selectedComponent}
              onSelect={setSelectedComponent}
            />
          )}
        </div>
      </div>
    </div>
  )
}
