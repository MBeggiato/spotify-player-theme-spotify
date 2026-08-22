import { getResolvedStyleMap } from '@/lib/theme/resolver'
import type { ComponentKey, PreviewSettings, Theme } from '@/lib/theme/types'
import { StyledRegion, TerminalBlock } from './PreviewPrimitives'

interface LyricsPreviewProps {
  theme: Theme
  previewSettings: PreviewSettings
  selectedComponent: ComponentKey | null
  onSelect?: (key: ComponentKey) => void
}

const LYRICS = [
  'I been on my own for long enough',
  'Maybe you can show me how to love, maybe',
  "I'm going through withdrawals",
  "You don't even have to do too much",
]

export function LyricsPreview({
  theme,
  previewSettings,
  selectedComponent,
  onSelect,
}: LyricsPreviewProps) {
  const styles = getResolvedStyleMap(theme.palette, theme.component_style)

  return (
    <TerminalBlock
      title="Lyrics"
      titleStyle={styles.block_title}
      borderStyle={styles.border}
      borderType={previewSettings.borderType}
      className="max-w-lg mx-auto"
    >
      <div className="space-y-2 text-center text-sm">
        {LYRICS.map((line, i) => {
          const isPlaying = i === 2
          const key = isPlaying ? 'lyrics_playing' : 'lyrics_played'
          return (
            <StyledRegion
              key={i}
              componentKey={key}
              style={isPlaying ? styles.lyrics_playing : styles.lyrics_played}
              selected={selectedComponent === key}
              onSelect={onSelect}
              className="block"
            >
              {line}
            </StyledRegion>
          )
        })}
      </div>
    </TerminalBlock>
  )
}
