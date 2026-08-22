import type { ComponentStyles, Palette, Theme } from './types'
import { PALETTE_KEYS } from './types'

export const DEFAULT_COMPONENT_STYLES: ComponentStyles = {
  block_title: { fg: 'Magenta' },
  border: {},
  playback_status: { fg: 'Cyan', modifiers: ['Bold'] },
  playback_track: { fg: 'Cyan', modifiers: ['Bold'] },
  playback_artists: { fg: 'Cyan', modifiers: ['Bold'] },
  playback_album: { fg: 'Yellow' },
  playback_genres: { fg: 'BrightBlack', modifiers: ['Italic'] },
  playback_metadata: { fg: 'BrightBlack' },
  playback_progress_bar: { bg: 'BrightBlack', fg: 'Green' },
  playback_progress_bar_unfilled: { bg: 'BrightBlack' },
  current_playing: { fg: 'Green', modifiers: ['Bold'] },
  page_desc: { fg: 'Cyan', modifiers: ['Bold'] },
  playlist_desc: { fg: 'BrightBlack', modifiers: ['Dim'] },
  table_header: { fg: 'Blue' },
  selection: { modifiers: ['Reversed', 'Bold'] },
  secondary_row: {},
  like: {},
  lyrics_played: { modifiers: ['Dim'] },
  lyrics_playing: { fg: 'Green', modifiers: ['Bold'] },
}

export function createDefaultPalette(): Palette {
  return Object.fromEntries(PALETTE_KEYS.map((key) => [key, '#000000'])) as Palette
}

export function createEmptyTheme(name = 'New Theme'): Theme {
  return {
    name,
    palette: {
      background: '#121212',
      foreground: '#ffffff',
      black: '#121212',
      red: '#ff5555',
      green: '#1DB954',
      yellow: '#ffff55',
      blue: '#5555ff',
      magenta: '#ff55ff',
      cyan: '#55ffff',
      white: '#bbbbbb',
      bright_black: '#555555',
      bright_red: '#ff6666',
      bright_green: '#66ff66',
      bright_yellow: '#ffff66',
      bright_blue: '#6666ff',
      bright_magenta: '#ff66ff',
      bright_cyan: '#66ffff',
      bright_white: '#ffffff',
    },
    component_style: {},
  }
}

export function mergeWithDefaults(theme: Theme): Theme {
  const palette = { ...createDefaultPalette(), ...theme.palette }
  return {
    ...theme,
    palette,
    component_style: { ...theme.component_style },
  }
}

export function effectiveComponentStyles(componentStyles: ComponentStyles): ComponentStyles {
  return {
    ...DEFAULT_COMPONENT_STYLES,
    ...componentStyles,
  }
}
