import type { ComponentKey, PreviewSettings, Theme } from '@/lib/theme/types'
import { cn } from '@/lib/utils'
import { useId, useState } from 'react'
import { LibraryLayout } from './LibraryLayout'
import { LyricsPreview } from './LyricsPreview'
import { PlaybackBlock } from './PlaybackBlock'
import { ThemePopupPreview } from './ThemePopupPreview'

type PreviewTab = 'library' | 'themes' | 'lyrics'

interface TerminalPreviewProps {
  theme: Theme
  previewSettings: PreviewSettings
  selectedComponent: ComponentKey | null
  onSelect?: (key: ComponentKey) => void
  compact?: boolean
}

export function TerminalPreview({
  theme,
  previewSettings,
  selectedComponent,
  onSelect,
  compact = false,
}: TerminalPreviewProps) {
  const [tab, setTab] = useState<PreviewTab>('library')
  const tabListId = useId()

  const tabs: { id: PreviewTab; label: string }[] = [
    { id: 'library', label: 'Library' },
    { id: 'themes', label: 'Theme popup' },
    { id: 'lyrics', label: 'Lyrics' },
  ]

  function onTabKeyDown(e: React.KeyboardEvent, index: number) {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      setTab(tabs[(index + 1) % tabs.length].id)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      setTab(tabs[(index - 1 + tabs.length) % tabs.length].id)
    }
  }

  return (
    <div
      className={cn('rounded-lg p-3 font-mono', compact ? 'text-xs' : 'text-sm')}
      style={{ backgroundColor: theme.palette.background, color: theme.palette.foreground }}
    >
      <div className="mb-2 flex gap-1" role="tablist" aria-label="Preview screens" id={tabListId}>
        {tabs.map((t, index) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            tabIndex={tab === t.id ? 0 : -1}
            id={`${tabListId}-${t.id}`}
            aria-selected={tab === t.id}
            aria-controls={`${tabListId}-${t.id}-panel`}
            onClick={() => setTab(t.id)}
            onKeyDown={(e) => onTabKeyDown(e, index)}
            className={cn(
              'rounded px-2 py-0.5 text-xs transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-emerald-400',
              tab === t.id ? 'bg-white/15 text-white' : 'text-white/60 hover:text-white/90',
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="space-y-2">
        {previewSettings.playbackWindowPosition === 'Top' && (
          <PlaybackBlock
            theme={theme}
            previewSettings={previewSettings}
            selectedComponent={selectedComponent}
            onSelect={onSelect}
          />
        )}

        <div
          role="tabpanel"
          id={`${tabListId}-${tab}-panel`}
          aria-labelledby={`${tabListId}-${tab}`}
        >
          {tab === 'library' && (
            <LibraryLayout
              theme={theme}
              previewSettings={previewSettings}
              selectedComponent={selectedComponent}
              onSelect={onSelect}
            />
          )}
          {tab === 'themes' && (
            <ThemePopupPreview
              theme={theme}
              previewSettings={previewSettings}
              selectedComponent={selectedComponent}
              onSelect={onSelect}
            />
          )}
          {tab === 'lyrics' && (
            <LyricsPreview
              theme={theme}
              previewSettings={previewSettings}
              selectedComponent={selectedComponent}
              onSelect={onSelect}
            />
          )}
        </div>

        {previewSettings.playbackWindowPosition === 'Bottom' && (
          <PlaybackBlock
            theme={theme}
            previewSettings={previewSettings}
            selectedComponent={selectedComponent}
            onSelect={onSelect}
          />
        )}
      </div>
    </div>
  )
}
