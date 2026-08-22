export const PALETTE_KEYS = [
  'background',
  'foreground',
  'black',
  'red',
  'green',
  'yellow',
  'blue',
  'magenta',
  'cyan',
  'white',
  'bright_black',
  'bright_red',
  'bright_green',
  'bright_yellow',
  'bright_blue',
  'bright_magenta',
  'bright_cyan',
  'bright_white',
] as const

export type PaletteKey = (typeof PALETTE_KEYS)[number]
export type Palette = Record<PaletteKey, string>

export const STYLE_MODIFIERS = [
  'Bold',
  'Dim',
  'Italic',
  'Underlined',
  'RapidBlink',
  'Reversed',
  'Hidden',
  'CrossedOut',
] as const

export type StyleModifier = (typeof STYLE_MODIFIERS)[number]

export const COMPONENT_KEYS = [
  'block_title',
  'border',
  'playback_status',
  'playback_track',
  'playback_artists',
  'playback_album',
  'playback_genres',
  'playback_metadata',
  'playback_progress_bar',
  'playback_progress_bar_unfilled',
  'current_playing',
  'page_desc',
  'playlist_desc',
  'table_header',
  'selection',
  'secondary_row',
  'like',
  'lyrics_played',
  'lyrics_playing',
] as const

export type ComponentKey = (typeof COMPONENT_KEYS)[number]

export type ColorValue = string

export interface ComponentStyle {
  fg?: ColorValue
  bg?: ColorValue
  modifiers?: StyleModifier[]
}

export type ComponentStyles = Partial<Record<ComponentKey, ComponentStyle>>

export interface Theme {
  name: string
  palette: Palette
  component_style: ComponentStyles
}

export type BorderType = 'Hidden' | 'Plain' | 'Rounded' | 'Double' | 'Thick'
export type ProgressBarType = 'Rectangle' | 'Line'
export type PlaybackWindowPosition = 'Top' | 'Bottom'

export interface PreviewSettings {
  borderType: BorderType
  progressBarType: ProgressBarType
  playbackWindowPosition: PlaybackWindowPosition
}

export const COMPONENT_GROUPS: Record<string, ComponentKey[]> = {
  Playback: [
    'playback_status',
    'playback_track',
    'playback_artists',
    'playback_album',
    'playback_genres',
    'playback_metadata',
    'playback_progress_bar',
    'playback_progress_bar_unfilled',
  ],
  Lists: ['current_playing', 'table_header', 'selection', 'secondary_row', 'playlist_desc'],
  Chrome: ['block_title', 'border', 'page_desc', 'like'],
  Lyrics: ['lyrics_played', 'lyrics_playing'],
}

export function groupForComponent(key: ComponentKey): string {
  for (const [group, keys] of Object.entries(COMPONENT_GROUPS)) {
    if (keys.includes(key)) return group
  }
  return 'Playback'
}

export const COMPONENT_LABELS: Record<ComponentKey, string> = {
  block_title: 'Block title',
  border: 'Border',
  playback_status: 'Playback status',
  playback_track: 'Track name',
  playback_artists: 'Artists',
  playback_album: 'Album',
  playback_genres: 'Genres',
  playback_metadata: 'Metadata',
  playback_progress_bar: 'Progress bar (filled)',
  playback_progress_bar_unfilled: 'Progress bar (unfilled)',
  current_playing: 'Current playing row',
  page_desc: 'Page description',
  playlist_desc: 'Playlist description',
  table_header: 'Table header',
  selection: 'Selection',
  secondary_row: 'Secondary row',
  like: 'Like indicator',
  lyrics_played: 'Lyrics (played)',
  lyrics_playing: 'Lyrics (playing)',
}
