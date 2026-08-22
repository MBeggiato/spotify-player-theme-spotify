import { getResolvedStyleMap } from '@/lib/theme/resolver'
import type { ComponentKey, PreviewSettings, Theme } from '@/lib/theme/types'
import { StyledRegion, TerminalBlock } from './PreviewPrimitives'

interface PlaybackBlockProps {
  theme: Theme
  previewSettings: PreviewSettings
  selectedComponent: ComponentKey | null
  onSelect?: (key: ComponentKey) => void
}

export function PlaybackBlock({
  theme,
  previewSettings,
  selectedComponent,
  onSelect,
}: PlaybackBlockProps) {
  const styles = getResolvedStyleMap(theme.palette, theme.component_style)
  const progress = 0.42
  const filled = Math.round(progress * 20)
  const empty = 20 - filled

  const progressBar =
    previewSettings.progressBarType === 'Line' ? (
      <span>
        <StyledRegion
          componentKey="playback_progress_bar"
          style={styles.playback_progress_bar}
          selected={selectedComponent === 'playback_progress_bar'}
          onSelect={onSelect}
        >
          {'━'.repeat(filled)}
        </StyledRegion>
        <StyledRegion
          componentKey="playback_progress_bar_unfilled"
          style={styles.playback_progress_bar_unfilled}
          selected={selectedComponent === 'playback_progress_bar_unfilled'}
          onSelect={onSelect}
        >
          {'─'.repeat(empty)}
        </StyledRegion>
        <span style={{ color: theme.palette.foreground }}> 2:34 / 4:12</span>
      </span>
    ) : (
      <span>
        <StyledRegion
          componentKey="playback_progress_bar"
          style={styles.playback_progress_bar}
          selected={selectedComponent === 'playback_progress_bar'}
          onSelect={onSelect}
        >
          {'█'.repeat(filled)}
        </StyledRegion>
        <StyledRegion
          componentKey="playback_progress_bar_unfilled"
          style={{
            ...styles.playback_progress_bar_unfilled,
            color: styles.playback_progress_bar.backgroundColor ?? theme.palette.bright_black,
          }}
          selected={selectedComponent === 'playback_progress_bar_unfilled'}
          onSelect={onSelect}
        >
          {'░'.repeat(empty)}
        </StyledRegion>
        <span style={{ color: theme.palette.foreground }}> 2:34 / 4:12</span>
      </span>
    )

  return (
    <TerminalBlock
      title="Playback"
      titleStyle={styles.block_title}
      borderStyle={styles.border}
      borderType={previewSettings.borderType}
    >
      <div className="space-y-1">
        <div>
          <StyledRegion
            componentKey="playback_status"
            style={styles.playback_status}
            selected={selectedComponent === 'playback_status'}
            onSelect={onSelect}
          >
            ▶
          </StyledRegion>{' '}
          <StyledRegion
            componentKey="playback_track"
            style={styles.playback_track}
            selected={selectedComponent === 'playback_track'}
            onSelect={onSelect}
          >
            Blinding Lights
          </StyledRegion>{' '}
          •{' '}
          <StyledRegion
            componentKey="playback_artists"
            style={styles.playback_artists}
            selected={selectedComponent === 'playback_artists'}
            onSelect={onSelect}
          >
            The Weeknd
          </StyledRegion>{' '}
          <StyledRegion
            componentKey="like"
            style={styles.like}
            selected={selectedComponent === 'like'}
            onSelect={onSelect}
          >
            ♥
          </StyledRegion>
        </div>
        <div>
          <StyledRegion
            componentKey="playback_album"
            style={styles.playback_album}
            selected={selectedComponent === 'playback_album'}
            onSelect={onSelect}
          >
            After Hours
          </StyledRegion>{' '}
          •{' '}
          <StyledRegion
            componentKey="playback_genres"
            style={styles.playback_genres}
            selected={selectedComponent === 'playback_genres'}
            onSelect={onSelect}
          >
            pop, synth-pop
          </StyledRegion>
        </div>
        <StyledRegion
          componentKey="playback_metadata"
          style={styles.playback_metadata}
          selected={selectedComponent === 'playback_metadata'}
          onSelect={onSelect}
        >
          repeat off • shuffle on • vol 70 • spotify-player
        </StyledRegion>
        <div>{progressBar}</div>
      </div>
    </TerminalBlock>
  )
}
