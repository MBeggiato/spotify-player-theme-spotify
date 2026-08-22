import { useThemeStore } from '@/store/themeStore'
import { lazy, Suspense, useEffect, useRef } from 'react'

const MonacoEditor = lazy(() => import('@monaco-editor/react'))

export function TomlEditor() {
  const tomlValue = useThemeStore((s) => s.tomlValue)
  const tomlError = useThemeStore((s) => s.tomlError)
  const tomlDirty = useThemeStore((s) => s.tomlDirty)
  const setTomlValue = useThemeStore((s) => s.setTomlValue)
  const applyTomlEdit = useThemeStore((s) => s.applyTomlEdit)
  const syncTomlFromTheme = useThemeStore((s) => s.syncTomlFromTheme)
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (!tomlDirty) return
    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => {
      applyTomlEdit()
    }, 600)
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current)
    }
  }, [tomlValue, tomlDirty, applyTomlEdit])

  return (
    <div className="flex flex-col overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border)]">
      <div className="flex items-center justify-between border-b border-[var(--color-border)] px-3 py-1.5">
        <span className="text-xs font-medium text-[var(--color-text-muted)]">theme.toml</span>
        <button
          type="button"
          onClick={syncTomlFromTheme}
          className="text-xs text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)]"
        >
          Sync from visual
        </button>
      </div>
      {tomlError && (
        <div className="border-b border-[color-mix(in_oklch,var(--color-error)_40%,transparent)] bg-[color-mix(in_oklch,var(--color-error)_12%,transparent)] px-3 py-1 text-xs text-[var(--color-error)]">
          {tomlError}
        </div>
      )}
      <div className="h-80 w-full min-w-0">
        <Suspense
          fallback={
            <div className="flex h-full items-center justify-center text-[var(--color-text-muted)]">
              Loading editor…
            </div>
          }
        >
          <MonacoEditor
            height="320px"
            language="ini"
            theme="vs-dark"
            value={tomlValue}
            onChange={(value) => setTomlValue(value ?? '')}
            options={{
              minimap: { enabled: false },
              fontSize: 12,
              lineNumbers: 'on',
              scrollBeyondLastLine: false,
              wordWrap: 'on',
              automaticLayout: true,
              wrappingIndent: 'same',
            }}
          />
        </Suspense>
      </div>
    </div>
  )
}
