import { ComponentStyleEditor } from '@/components/editor/ComponentStyleEditor'
import { ContrastReport } from '@/components/editor/ContrastReport'
import { PaletteEditor } from '@/components/editor/PaletteEditor'
import { ThemePresetPicker } from '@/components/editor/ThemePresetPicker'
import { cn } from '@/lib/utils'
import { INSPECTOR_TABS, type InspectorTab, useThemeStore } from '@/store/themeStore'
import { lazy, Suspense, type KeyboardEvent } from 'react'

const LazyTomlEditor = lazy(() =>
  import('@/components/editor/TomlEditor').then((m) => ({ default: m.TomlEditor })),
)

const TAB_LABELS: Record<InspectorTab, string> = {
  colors: 'Colors',
  components: 'Components',
  presets: 'Presets',
  more: 'More',
}

const TAB_SHORTCUT: Record<InspectorTab, string> = {
  colors: '1',
  components: '2',
  presets: '3',
  more: '4',
}

function PreviewSettingsFields() {
  const previewSettings = useThemeStore((s) => s.previewSettings)
  const setPreviewSettings = useThemeStore((s) => s.setPreviewSettings)

  return (
    <fieldset className="space-y-3">
      <legend className="mb-2 text-sm font-medium text-[var(--color-text)]">Preview settings</legend>
      <label className="block min-w-0 space-y-1 text-sm text-[var(--color-text)]">
        <span className="font-medium">Border</span>
        <select
          value={previewSettings.borderType}
          onChange={(e) =>
            setPreviewSettings({
              borderType: e.target.value as typeof previewSettings.borderType,
            })
          }
          className="input-field"
        >
          {['Plain', 'Rounded', 'Double', 'Thick', 'Hidden'].map((v) => (
            <option key={v} value={v}>
              {v}
            </option>
          ))}
        </select>
      </label>
      <label className="block min-w-0 space-y-1 text-sm text-[var(--color-text)]">
        <span className="font-medium">Progress bar</span>
        <select
          value={previewSettings.progressBarType}
          onChange={(e) =>
            setPreviewSettings({
              progressBarType: e.target.value as typeof previewSettings.progressBarType,
            })
          }
          className="input-field"
        >
          <option value="Rectangle">Rectangle</option>
          <option value="Line">Line</option>
        </select>
      </label>
      <label className="block min-w-0 space-y-1 text-sm text-[var(--color-text)]">
        <span className="font-medium">Playback position</span>
        <select
          value={previewSettings.playbackWindowPosition}
          onChange={(e) =>
            setPreviewSettings({
              playbackWindowPosition: e.target.value as typeof previewSettings.playbackWindowPosition,
            })
          }
          className="input-field"
        >
          <option value="Top">Top</option>
          <option value="Bottom">Bottom</option>
        </select>
      </label>
    </fieldset>
  )
}

function InspectorPanel({ tab }: { tab: InspectorTab }) {
  if (tab === 'colors') return <PaletteEditor />
  if (tab === 'components') return <ComponentStyleEditor />
  if (tab === 'presets') return <ThemePresetPicker />
  return (
    <div className="space-y-6">
      <PreviewSettingsFields />
      <div>
        <h3 className="mb-2 text-sm font-medium text-[var(--color-text)]">Contrast</h3>
        <ContrastReport />
      </div>
      <div>
        <h3 className="mb-2 text-sm font-medium text-[var(--color-text)]">TOML source</h3>
        <Suspense fallback={<div className="text-[var(--color-text-muted)]">Loading TOML editor…</div>}>
          <LazyTomlEditor />
        </Suspense>
      </div>
    </div>
  )
}

export function EditorInspector() {
  const inspectorTab = useThemeStore((s) => s.inspectorTab)
  const setInspectorTab = useThemeStore((s) => s.setInspectorTab)

  function onTabKeyDown(e: KeyboardEvent, index: number) {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      setInspectorTab(INSPECTOR_TABS[(index + 1) % INSPECTOR_TABS.length])
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      setInspectorTab(INSPECTOR_TABS[(index - 1 + INSPECTOR_TABS.length) % INSPECTOR_TABS.length])
    }
  }

  return (
    <aside className="editor-inspector flex min-w-0 flex-col border-[var(--color-border)] bg-[var(--color-surface-base)] lg:border-r">
      <div
        className="editor-inspector-tabs flex border-t border-[var(--color-border)] lg:border-t-0 lg:border-b"
        role="tablist"
        aria-label="Editor panels"
      >
        {INSPECTOR_TABS.map((tab, index) => (
          <button
            key={tab}
            type="button"
            role="tab"
            id={`inspector-tab-${tab}`}
            aria-selected={inspectorTab === tab}
            aria-controls={`inspector-panel-${tab}`}
            tabIndex={inspectorTab === tab ? 0 : -1}
            title={`${TAB_LABELS[tab]} (${TAB_SHORTCUT[tab]})`}
            onClick={() => setInspectorTab(tab)}
            onKeyDown={(e) => onTabKeyDown(e, index)}
            className={cn('editor-tab min-w-0 flex-1', inspectorTab === tab && 'editor-tab-active')}
          >
            {TAB_LABELS[tab]}
          </button>
        ))}
      </div>
      <div
        id={`inspector-panel-${inspectorTab}`}
        role="tabpanel"
        aria-labelledby={`inspector-tab-${inspectorTab}`}
        className="editor-inspector-panel min-h-0 min-w-0 flex-1 overflow-y-auto p-4"
      >
        <InspectorPanel tab={inspectorTab} />
      </div>
    </aside>
  )
}
