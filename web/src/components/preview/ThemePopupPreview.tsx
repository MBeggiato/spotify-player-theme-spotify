import { getResolvedStyleMap } from '@/lib/theme/resolver'
import type { ComponentKey, PreviewSettings, Theme } from '@/lib/theme/types'
import { StyledRegion, TerminalBlock } from './PreviewPrimitives'

interface ThemePopupPreviewProps {
  theme: Theme
  previewSettings: PreviewSettings
  selectedComponent: ComponentKey | null
  onSelect?: (key: ComponentKey) => void
}

export function ThemePopupPreview({
  theme,
  previewSettings,
  selectedComponent,
  onSelect,
}: ThemePopupPreviewProps) {
  const styles = getResolvedStyleMap(theme.palette, theme.component_style)
  const themes = ['Spotify', 'Dracula', 'Tokyo Night', theme.name]

  return (
    <TerminalBlock
      title="Switch Theme (T)"
      titleStyle={styles.block_title}
      borderStyle={styles.border}
      borderType={previewSettings.borderType}
      className="max-w-md mx-auto"
    >
      <StyledRegion
        componentKey="page_desc"
        style={styles.page_desc}
        selected={selectedComponent === 'page_desc'}
        onSelect={onSelect}
        className="mb-2 block text-xs"
      >
        Select a theme
      </StyledRegion>
      <ul className="space-y-0.5 text-sm">
        {themes.map((name, i) => (
          <li key={name}>
            <StyledRegion
              componentKey={i === 3 ? 'selection' : 'secondary_row'}
              style={i === 3 ? styles.selection : i === 1 ? styles.current_playing : { color: theme.palette.foreground }}
              selected={selectedComponent === (i === 3 ? 'selection' : i === 1 ? 'current_playing' : 'secondary_row')}
              onSelect={onSelect}
              className="block w-full px-1"
            >
              {name}
            </StyledRegion>
          </li>
        ))}
      </ul>
    </TerminalBlock>
  )
}
