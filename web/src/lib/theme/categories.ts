export const CATEGORY_LABELS = [
  'All',
  'Streaming',
  'Terminal classics',
  'Retro',
  'Monochrome',
  'Music & mood',
  'Seasonal',
  'Gaming',
] as const

export type ThemeCategory = (typeof CATEGORY_LABELS)[number]

const THEME_CATEGORY: Record<string, Exclude<ThemeCategory, 'All'>> = {
  Spotify: 'Streaming',
  'Apple Music': 'Streaming',
  Tidal: 'Streaming',
  'YouTube Music': 'Streaming',
  SoundCloud: 'Streaming',
  Gruvbox: 'Terminal classics',
  Dracula: 'Terminal classics',
  'Catppuccin Frappé': 'Terminal classics',
  'Catppuccin Latte': 'Terminal classics',
  'Catppuccin Macchiato': 'Terminal classics',
  'Catppuccin Mocha': 'Terminal classics',
  Nord: 'Terminal classics',
  'Solarized Dark': 'Terminal classics',
  'One Dark': 'Terminal classics',
  Monokai: 'Terminal classics',
  'Tokyo Night': 'Terminal classics',
  'Rose Pine': 'Terminal classics',
  'MS-DOS': 'Retro',
  'Windows 95': 'Retro',
  'Vinyl Record': 'Retro',
  'Cassette Tape': 'Retro',
  'Amber Monochrome': 'Monochrome',
  'Green Phosphor': 'Monochrome',
  Piano: 'Monochrome',
  Synthwave: 'Music & mood',
  Disco: 'Music & mood',
  'Jazz Club': 'Music & mood',
  'Rock Concert': 'Music & mood',
  Summer: 'Seasonal',
  Autumn: 'Seasonal',
  Winter: 'Seasonal',
  Spring: 'Seasonal',
  'Cyberpunk 2077': 'Gaming',
  Portal: 'Gaming',
  Minecraft: 'Gaming',
  Tetris: 'Gaming',
}

export function getThemeCategory(name: string): Exclude<ThemeCategory, 'All'> {
  return THEME_CATEGORY[name] ?? 'Terminal classics'
}
