import { getResolvedStyleMap } from '@/lib/theme/resolver'
import { themePreviewSummary } from '@/lib/theme/previewSummary'
import type { Theme } from '@/lib/theme/types'

interface MiniTerminalPreviewProps {
  theme: Theme
}

export function MiniTerminalPreview({ theme }: MiniTerminalPreviewProps) {
  const styles = getResolvedStyleMap(theme.palette, theme.component_style)
  const filled = 8
  const empty = 12
  const summary = themePreviewSummary(theme)

  return (
    <div
      className="overflow-hidden rounded border border-zinc-700/50 p-2 font-mono text-xs leading-tight"
      style={{ backgroundColor: theme.palette.background, color: theme.palette.foreground }}
      role="img"
      aria-label={summary}
    >
      <div style={styles.block_title} aria-hidden>
        Playback
      </div>
      <div className="mt-1" aria-hidden>
        <span style={styles.playback_status}>▶</span>{' '}
        <span style={styles.playback_track}>Blinding Lights</span>{' '}
        <span style={styles.playback_artists}>The Weeknd</span>
      </div>
      <div className="mt-0.5" aria-hidden>
        <span style={styles.playback_progress_bar}>{'█'.repeat(filled)}</span>
        <span
          style={{
            ...styles.playback_progress_bar_unfilled,
            color: styles.playback_progress_bar.backgroundColor ?? theme.palette.bright_black,
          }}
        >
          {'░'.repeat(empty)}
        </span>
      </div>
      <div className="mt-1.5" style={styles.block_title} aria-hidden>
        Tracks
      </div>
      <div className="mt-0.5 grid grid-cols-[1rem_1fr] gap-x-1" aria-hidden>
        <span style={styles.current_playing}>1</span>
        <span style={styles.current_playing}>Blinding Lights</span>
        <span style={{ color: theme.palette.foreground }}>2</span>
        <span style={{ color: theme.palette.foreground }}>Save Your Tears</span>
      </div>
    </div>
  )
}
