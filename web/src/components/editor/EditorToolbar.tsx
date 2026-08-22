import { ThemePresetPicker } from '@/components/editor/ThemePresetPicker'
import { Button } from '@/components/ui/Button'
import { ConfirmDialog, ConfirmReplaceDialog } from '@/components/ui/ConfirmDialog'
import { useThemeDirty } from '@/hooks/useThemeDirty'
import { buildShareUrl, isShareUrlTooLong } from '@/lib/theme/share'
import { useThemeStore } from '@/store/themeStore'
import { useEffect, useRef, useState } from 'react'

const ONBOARD_KEY = 'spotify-theme-editor-onboarded'

function KeyboardShortcutsPanel({ onClose }: { onClose: () => void }) {
  return (
    <ConfirmDialog
      open
      title="Keyboard shortcuts"
      description="Ctrl+S — Download. / — Focus preset search. 1–4 — Inspector tabs. Esc — Deselect preview region. ? — This dialog."
      confirmLabel="Close"
      onCancel={onClose}
      onConfirm={onClose}
    />
  )
}

export function EditorToolbar() {
  const theme = useThemeStore((s) => s.theme)
  const setThemeName = useThemeStore((s) => s.setThemeName)
  const exportToml = useThemeStore((s) => s.exportToml)
  const importToml = useThemeStore((s) => s.importToml)
  const clearDraft = useThemeStore((s) => s.clearDraft)
  const markBaseline = useThemeStore((s) => s.markBaseline)
  const downloadThemeFile = useThemeStore((s) => s.downloadThemeFile)
  const themeIsDirty = useThemeStore((s) => s.themeIsDirty)
  const undoTheme = useThemeStore((s) => s.undoTheme)
  const revertTheme = useThemeStore((s) => s.revertTheme)
  const uiToast = useThemeStore((s) => s.uiToast)
  const setUiToast = useThemeStore((s) => s.setUiToast)
  const showInstallReminder = useThemeStore((s) => s.showInstallReminder)
  const dismissInstallReminder = useThemeStore((s) => s.dismissInstallReminder)
  const compareEnabled = useThemeStore((s) => s.compareEnabled)
  const setCompareEnabled = useThemeStore((s) => s.setCompareEnabled)
  const draftRestored = useThemeStore((s) => s.draftRestored)
  const isDirty = useThemeDirty()

  const fileRef = useRef<HTMLInputElement>(null)
  const [pendingImport, setPendingImport] = useState<{ name: string; content: string } | null>(null)
  const [confirmClearDraft, setConfirmClearDraft] = useState(false)
  const [showShortcuts, setShowShortcuts] = useState(false)
  const [hintVisible, setHintVisible] = useState(() => {
    try {
      return localStorage.getItem(ONBOARD_KEY) !== '1'
    } catch {
      return true
    }
  })

  useEffect(() => {
    if (!uiToast) return
    const id = window.setTimeout(() => setUiToast(null), 5000)
    return () => window.clearTimeout(id)
  }, [uiToast, setUiToast])

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === '?' && !(e.target as HTMLElement).matches('input, textarea, select')) {
        setShowShortcuts((v) => !v)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  function dismissHint() {
    try {
      localStorage.setItem(ONBOARD_KEY, '1')
    } catch {
      // ignore
    }
    setHintVisible(false)
  }

  async function copyToml() {
    await navigator.clipboard.writeText(exportToml())
    setUiToast('Copied to clipboard')
  }

  async function shareLink() {
    const url = buildShareUrl(theme)
    if (isShareUrlTooLong(url)) {
      setUiToast('Share URL too long — simplify theme first')
      return
    }
    await navigator.clipboard.writeText(url)
    window.location.hash = url.split('#')[1] ?? ''
    setUiToast('Share link copied')
  }

  function applyImport(name: string, content: string) {
    try {
      importToml(content)
      markBaseline()
      setUiToast(`Imported from ${name}`)
    } catch (err) {
      setUiToast(err instanceof Error ? err.message : 'Import failed')
    }
    setPendingImport(null)
  }

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = () => {
      const content = reader.result as string
      if (themeIsDirty()) {
        setPendingImport({ name: file.name, content })
      } else {
        applyImport(file.name, content)
      }
    }
    reader.readAsText(file)
    e.target.value = ''
  }

  return (
    <div className="editor-toolbar sticky top-0 z-30 border-b border-[var(--color-border)] bg-[var(--color-surface-base)]">
      <div className="flex flex-wrap items-center gap-2 px-4 py-2">
        <div className="min-w-0 flex-1 sm:max-w-[14rem]">
          <span className="sr-only">Load preset</span>
          <ThemePresetPicker compact />
        </div>

        <label className="flex min-w-0 items-center gap-2 text-sm text-[var(--color-text-secondary)]">
          <span className="hidden sm:inline">Name</span>
          <input
            type="text"
            value={theme.name}
            onChange={(e) => setThemeName(e.target.value)}
            className="input-field input-field-mono min-w-0 max-w-[12rem] py-1.5"
            aria-label="Theme name"
          />
        </label>

        <div className="ml-auto flex flex-wrap items-center gap-2">
          {isDirty ? (
            <span
              className="rounded-[var(--radius-lg)] border border-[color-mix(in_oklch,var(--color-warning)_40%,transparent)] bg-[color-mix(in_oklch,var(--color-warning)_12%,transparent)] px-2 py-0.5 text-xs font-medium text-[var(--color-warning)]"
              role="status"
            >
              Unsaved
            </span>
          ) : (
            <span className="text-xs text-[var(--color-text-muted)]" role="status">
              Saved
            </span>
          )}

          <button
            type="button"
            aria-pressed={compareEnabled}
            onClick={() => setCompareEnabled(!compareEnabled)}
            className={compareEnabled ? 'chip chip-active' : 'chip chip-inactive'}
            title="Compare with another theme"
          >
            Compare
          </button>

          <details className="relative">
            <summary className="btn btn-secondary cursor-pointer list-none [&::-webkit-details-marker]:hidden">
              More
            </summary>
            <div
              className="absolute right-0 z-20 mt-1 min-w-[10rem] rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[var(--color-surface-base)] py-1"
              role="menu"
            >
              <input ref={fileRef} type="file" accept=".toml" className="hidden" onChange={handleFile} />
              <button
                type="button"
                role="menuitem"
                onClick={copyToml}
                className="block w-full px-3 py-1.5 text-left text-sm text-[var(--color-text)] hover:bg-[var(--color-surface-raised)]"
              >
                Copy TOML
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={() => fileRef.current?.click()}
                className="block w-full px-3 py-1.5 text-left text-sm text-[var(--color-text)] hover:bg-[var(--color-surface-raised)]"
              >
                Import TOML
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={shareLink}
                className="block w-full px-3 py-1.5 text-left text-sm text-[var(--color-text)] hover:bg-[var(--color-surface-raised)]"
              >
                Share link
              </button>
              {undoTheme && (
                <button
                  type="button"
                  role="menuitem"
                  onClick={revertTheme}
                  className="block w-full px-3 py-1.5 text-left text-sm text-[var(--color-text)] hover:bg-[var(--color-surface-raised)]"
                >
                  Undo last load
                </button>
              )}
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  if (themeIsDirty()) {
                    setConfirmClearDraft(true)
                    return
                  }
                  clearDraft()
                  setUiToast('Draft cleared')
                }}
                className="block w-full px-3 py-1.5 text-left text-sm text-[var(--color-text-muted)] hover:bg-[var(--color-surface-raised)]"
              >
                Clear draft
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={() => setShowShortcuts(true)}
                className="block w-full px-3 py-1.5 text-left text-sm text-[var(--color-text-muted)] hover:bg-[var(--color-surface-raised)]"
              >
                Shortcuts (?)
              </button>
            </div>
          </details>

          <Button type="button" onClick={downloadThemeFile} title="Ctrl+S">
            Download
          </Button>
        </div>
      </div>

      {(hintVisible || draftRestored || uiToast) && (
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-[var(--color-border)] px-4 py-1.5 text-xs text-[var(--color-text-secondary)]">
          {hintVisible && (
            <p>
              Click a colored region in the preview to edit it.{' '}
              <button
                type="button"
                onClick={dismissHint}
                className="text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
              >
                Dismiss
              </button>
            </p>
          )}
          {draftRestored && <p className="text-[var(--color-success)]">Restored last browser draft.</p>}
          {uiToast && (
            <span className="text-[var(--color-success)]" role="status" aria-live="polite">
              {uiToast}
            </span>
          )}
        </div>
      )}

      {showInstallReminder && (
        <div className="flex flex-wrap items-start justify-between gap-2 border-t border-[var(--color-border)] px-4 py-2 text-sm text-[var(--color-text-secondary)]">
          <p>
            Append the snippet to{' '}
            <code className="code-inline">~/.config/spotify-player/theme.toml</code> and press{' '}
            <kbd className="kbd-inline">T</kbd> in spotify_player.
          </p>
          <button
            type="button"
            onClick={dismissInstallReminder}
            className="shrink-0 text-xs text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
          >
            Dismiss
          </button>
        </div>
      )}

      {showShortcuts && <KeyboardShortcutsPanel onClose={() => setShowShortcuts(false)} />}

      <ConfirmReplaceDialog
        open={pendingImport !== null}
        title="Replace current theme?"
        description={`Importing “${pendingImport?.name}” will replace your unsaved edits to “${theme.name}”. You can undo once after importing, or download your current theme first.`}
        replaceLabel="Import and replace"
        dismissBackdrop={false}
        onCancel={() => setPendingImport(null)}
        onReplace={() => pendingImport && applyImport(pendingImport.name, pendingImport.content)}
        onDownloadFirst={() => {
          downloadThemeFile()
          setPendingImport(null)
        }}
      />

      <ConfirmDialog
        open={confirmClearDraft}
        title="Clear saved draft?"
        description="This removes the auto-saved draft from your browser. Your current theme stays on screen until you reload."
        confirmLabel="Clear draft"
        destructive
        dismissBackdrop={false}
        onCancel={() => setConfirmClearDraft(false)}
        onConfirm={() => {
          clearDraft()
          setConfirmClearDraft(false)
          setUiToast('Draft cleared')
        }}
      />
    </div>
  )
}
