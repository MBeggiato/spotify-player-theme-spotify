import {
  COMPONENT_GROUPS,
  COMPONENT_LABELS,
  STYLE_MODIFIERS,
  groupForComponent,
  type ComponentKey,
  type StyleModifier,
} from '@/lib/theme/types'
import {
  EditorField,
  EditorInput,
  EditorSectionHint,
  EditorSelect,
  editorColorInputClass,
} from '@/components/editor/EditorField'
import { cn } from '@/lib/utils'
import { useThemeStore } from '@/store/themeStore'
import { useEffect, useState } from 'react'

export function ComponentStyleEditor() {
  const theme = useThemeStore((s) => s.theme)
  const selectedComponent = useThemeStore((s) => s.selectedComponent)
  const setComponentStyle = useThemeStore((s) => s.setComponentStyle)
  const setSelectedComponent = useThemeStore((s) => s.setSelectedComponent)
  const clearComponentStyle = useThemeStore((s) => s.clearComponentStyle)
  const [activeGroup, setActiveGroup] = useState<string>('Playback')

  useEffect(() => {
    if (selectedComponent) {
      setActiveGroup(groupForComponent(selectedComponent))
    }
  }, [selectedComponent])

  const groupKeys = Object.keys(COMPONENT_GROUPS)
  const components = COMPONENT_GROUPS[activeGroup] ?? []
  const activeKey = selectedComponent ?? components[0]

  function updateField(field: 'fg' | 'bg', value: string) {
    if (!activeKey) return
    const current = theme.component_style[activeKey] ?? {}
    const next = { ...current, [field]: value || undefined }
    if (!next.fg) delete next.fg
    if (!next.bg) delete next.bg
    setComponentStyle(activeKey, next)
  }

  function toggleModifier(mod: StyleModifier) {
    if (!activeKey) return
    const current = theme.component_style[activeKey] ?? {}
    const mods = current.modifiers ?? []
    const next = mods.includes(mod) ? mods.filter((m) => m !== mod) : [...mods, mod]
    setComponentStyle(activeKey, { ...current, modifiers: next.length ? next : undefined })
  }

  const style = activeKey ? theme.component_style[activeKey] ?? {} : {}

  return (
    <div className="space-y-4">
      {selectedComponent ? (
        <div className="sticky top-0 z-10 flex items-center justify-between gap-2 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-base)] px-3 py-2">
          <p className="min-w-0 truncate text-sm text-[var(--color-text)]">
            <span className="text-[var(--color-text-muted)]">Editing </span>
            {COMPONENT_LABELS[selectedComponent]}
          </p>
          <button
            type="button"
            onClick={() => setSelectedComponent(null)}
            className="shrink-0 text-xs text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
          >
            Deselect
          </button>
        </div>
      ) : (
        <EditorSectionHint>Click a region in the preview to jump here, or pick a component below.</EditorSectionHint>
      )}

      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Component groups">
        {groupKeys.map((group) => (
          <button
            key={group}
            type="button"
            aria-pressed={activeGroup === group}
            onClick={() => {
              setActiveGroup(group)
              const keys = COMPONENT_GROUPS[group] ?? []
              if (selectedComponent && keys.includes(selectedComponent)) return
              if (keys[0]) setSelectedComponent(keys[0])
            }}
            className={cn('chip', activeGroup === group ? 'chip-active' : 'chip-inactive')}
          >
            {group}
          </button>
        ))}
      </div>

      <EditorField label="Component" htmlFor="component-select">
        <EditorSelect
          id="component-select"
          value={activeKey ?? ''}
          onChange={(e) => setSelectedComponent(e.target.value as ComponentKey)}
        >
          {components.map((key) => (
            <option key={key} value={key}>
              {COMPONENT_LABELS[key]}
            </option>
          ))}
        </EditorSelect>
      </EditorField>

      {activeKey && (
        <div className="space-y-4 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-muted)] p-3">
          <EditorField label="Foreground" htmlFor="component-fg">
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={style.fg?.startsWith('#') ? style.fg : '#ffffff'}
                onChange={(e) => updateField('fg', e.target.value)}
                className={editorColorInputClass}
                aria-label="Foreground color picker"
              />
              <EditorInput
                id="component-fg"
                mono
                placeholder="e.g. Green or #ffffff"
                value={style.fg ?? ''}
                onChange={(e) => updateField('fg', e.target.value)}
              />
            </div>
          </EditorField>

          <EditorField label="Background" htmlFor="component-bg">
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={style.bg?.startsWith('#') ? style.bg : '#000000'}
                onChange={(e) => updateField('bg', e.target.value)}
                className={editorColorInputClass}
                aria-label="Background color picker"
              />
              <EditorInput
                id="component-bg"
                mono
                placeholder="Optional"
                value={style.bg ?? ''}
                onChange={(e) => updateField('bg', e.target.value)}
              />
            </div>
          </EditorField>

          <div>
            <span className="mb-2 block text-sm font-medium text-[var(--color-text)]">Modifiers</span>
            <div className="flex flex-wrap gap-1.5">
              {STYLE_MODIFIERS.map((mod) => (
                <button
                  key={mod}
                  type="button"
                  aria-pressed={style.modifiers?.includes(mod)}
                  onClick={() => toggleModifier(mod)}
                  className={cn('chip', style.modifiers?.includes(mod) ? 'chip-active' : 'chip-inactive')}
                >
                  {mod}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => clearComponentStyle(activeKey)}
            className="text-sm text-[var(--color-error)] hover:text-[var(--color-text)]"
          >
            Reset to default
          </button>
        </div>
      )}
    </div>
  )
}
