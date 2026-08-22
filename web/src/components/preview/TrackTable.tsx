import { getResolvedStyleMap } from '@/lib/theme/resolver'
import type { ComponentKey, PreviewSettings, Theme } from '@/lib/theme/types'
import { StyledRegion, TerminalBlock } from './PreviewPrimitives'

interface TrackTableProps {
  theme: Theme
  previewSettings: PreviewSettings
  selectedComponent: ComponentKey | null
  onSelect?: (key: ComponentKey) => void
}

export function TrackTable({ theme, previewSettings, selectedComponent, onSelect }: TrackTableProps) {
  const styles = getResolvedStyleMap(theme.palette, theme.component_style)

  const rows = [
    { num: 1, title: 'Blinding Lights', artist: 'The Weeknd', album: 'After Hours', current: true },
    { num: 2, title: 'Save Your Tears', artist: 'The Weeknd', album: 'After Hours', current: false },
    { num: 3, title: 'In Your Eyes', artist: 'The Weeknd', album: 'After Hours', secondary: true },
  ]

  return (
    <TerminalBlock
      title="Tracks"
      titleStyle={styles.block_title}
      borderStyle={styles.border}
      borderType={previewSettings.borderType}
    >
      <div className="mb-2">
        <StyledRegion
          componentKey="page_desc"
          style={styles.page_desc}
          selected={selectedComponent === 'page_desc'}
          onSelect={onSelect}
        >
          Album • After Hours
        </StyledRegion>
      </div>
      <table className="w-full border-collapse text-xs">
        <thead>
          <tr>
            <StyledRegion
              componentKey="table_header"
              style={styles.table_header}
              selected={selectedComponent === 'table_header'}
              onSelect={onSelect}
              as="th"
              className="pr-2 text-left font-normal"
            >
              #
            </StyledRegion>
            <StyledRegion
              componentKey="table_header"
              style={styles.table_header}
              selected={selectedComponent === 'table_header'}
              onSelect={onSelect}
              as="th"
              className="pr-2 text-left font-normal"
            >
              Title
            </StyledRegion>
            <StyledRegion
              componentKey="table_header"
              style={styles.table_header}
              selected={selectedComponent === 'table_header'}
              onSelect={onSelect}
              as="th"
              className="pr-2 text-left font-normal"
            >
              Artist
            </StyledRegion>
            <StyledRegion
              componentKey="table_header"
              style={styles.table_header}
              selected={selectedComponent === 'table_header'}
              onSelect={onSelect}
              as="th"
              className="text-left font-normal"
            >
              Album
            </StyledRegion>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const rowStyle = row.current
              ? styles.current_playing
              : row.secondary
                ? styles.secondary_row
                : { color: theme.palette.foreground }
            const key: ComponentKey = row.current
              ? 'current_playing'
              : row.secondary
                ? 'secondary_row'
                : 'selection'
            const isSelected =
              selectedComponent === key || (row.num === 2 && selectedComponent === 'selection')
            const cellStyle =
              row.num === 2
                ? { ...rowStyle, ...styles.selection }
                : rowStyle

            return (
              <tr key={row.num} aria-selected={isSelected}>
                <StyledRegion
                  componentKey={key}
                  style={cellStyle}
                  selected={isSelected}
                  onSelect={onSelect}
                  as="td"
                  className="py-0.5 pr-2"
                >
                  {row.num}
                </StyledRegion>
                <StyledRegion
                  componentKey={key}
                  style={cellStyle}
                  selected={isSelected}
                  onSelect={onSelect}
                  as="td"
                  className="py-0.5 pr-2"
                >
                  {row.title}
                </StyledRegion>
                <StyledRegion
                  componentKey={key}
                  style={cellStyle}
                  selected={isSelected}
                  onSelect={onSelect}
                  as="td"
                  className="py-0.5 pr-2"
                >
                  {row.artist}
                </StyledRegion>
                <StyledRegion
                  componentKey={key}
                  style={cellStyle}
                  selected={isSelected}
                  onSelect={onSelect}
                  as="td"
                  className="py-0.5"
                >
                  {row.album}
                </StyledRegion>
              </tr>
            )
          })}
        </tbody>
      </table>
    </TerminalBlock>
  )
}
