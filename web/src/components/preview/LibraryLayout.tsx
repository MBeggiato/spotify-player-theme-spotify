import type { ComponentKey, PreviewSettings, Theme } from '@/lib/theme/types'
import { getResolvedStyleMap } from '@/lib/theme/resolver'
import { StyledRegion, TerminalBlock } from './PreviewPrimitives'
import { TrackTable } from './TrackTable'

interface LibraryLayoutProps {
  theme: Theme
  previewSettings: PreviewSettings
  selectedComponent: ComponentKey | null
  onSelect?: (key: ComponentKey) => void
}

export function LibraryLayout({
  theme,
  previewSettings,
  selectedComponent,
  onSelect,
}: LibraryLayoutProps) {
  const styles = getResolvedStyleMap(theme.palette, theme.component_style)

  const libraryItems = ['Liked Songs', 'Discover Weekly', 'Chill Vibes', 'Focus Flow']

  return (
    <div className="grid grid-cols-[140px_1fr] gap-2">
      <TerminalBlock
        title="Library"
        titleStyle={styles.block_title}
        borderStyle={styles.border}
        borderType={previewSettings.borderType}
      >
        <ul className="space-y-1 text-xs">
          {libraryItems.map((item, i) => (
            <li
              key={item}
              style={i === 1 ? styles.selection : { color: theme.palette.foreground }}
            >
              {item}
            </li>
          ))}
        </ul>
        <div className="mt-3">
          <StyledRegion
            componentKey="playlist_desc"
            style={styles.playlist_desc}
            selected={selectedComponent === 'playlist_desc'}
            onSelect={onSelect}
            className="text-xs"
          >
            42 playlists • updated today
          </StyledRegion>
        </div>
      </TerminalBlock>
      <TrackTable
        theme={theme}
        previewSettings={previewSettings}
        selectedComponent={selectedComponent}
        onSelect={onSelect}
      />
    </div>
  )
}
