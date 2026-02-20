# Spotify Theme for spotify_player

A faithful recreation of Spotify's iconic dark theme for the [spotify_player](https://github.com/aome510/spotify-player) terminal application.

![License](https://img.shields.io/badge/license-MIT-blue)

## Preview

![Screenshot](screenshots/2.png)

This theme brings the authentic Spotify aesthetic to your terminal with:
- Spotify's signature **Spotify Green** (#1DB954) for primary elements
- Deep **black background** (#121212) matching the official app
- **White text** for primary content and track titles
- **Gray shades** for secondary text and muted elements
- **Card-style backgrounds** for selections and borders

## Installation

### Option 1: Manual Installation

1. Download the theme definition from `theme.toml`
2. Add the content to your spotify_player theme configuration file:
   - Linux/macOS: `~/.config/spotify-player/theme.toml`
   - Windows: `%APPDATA%\spotify-player\theme.toml`

3. Restart `spotify_player`

### Option 2: Using curl (append to existing themes)

```bash
# Backup your existing theme file first
cp ~/.config/spotify-player/theme.toml ~/.config/spotify-player/theme.toml.backup

# Append the Spotify theme to your existing themes
curl https://raw.githubusercontent.com/MBeggiato/spotify-player-theme-spotify/main/theme.toml >> ~/.config/spotify-player/theme.toml
```

### Option 3: Using wget (append to existing themes)

```bash
# Backup your existing theme file first
cp ~/.config/spotify-player/theme.toml ~/.config/spotify-player/theme.toml.backup

# Append the Spotify theme to your existing themes
wget -q -O - https://raw.githubusercontent.com/MBeggiato/spotify-player-theme-spotify/main/theme.toml >> ~/.config/spotify-player/theme.toml
```

## Usage

Once installed, you can switch to the Spotify theme directly in the application:

1. Press `T` to open the theme switcher popup
2. Select `Spotify` from the list
3. Press `Enter` to apply the theme

Alternatively, you can set it as your default theme by editing your `app.toml`:

```toml
theme = "Spotify"
```

## Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Spotify Green | `#1DB954` | Primary elements, progress bar, active items |
| Background | `#121212` | Main background |
| Foreground | `#FFFFFF` | Primary text |
| Muted Gray | `#B3B3B3` | Secondary text, album names |
| Dark Gray | `#535353` | Tertiary text, descriptions |
| Card Background | `#282828` | Selections, borders, UI cards |

## Theme Configuration

The theme includes custom component styles for a cohesive Spotify experience:

- **Progress Bar**: Green fill on dark gray background
- **Currently Playing**: Bold green text for visibility
- **Block Titles**: Bold green for section headers
- **Table Headers**: Bold gray for list headers
- **Selection**: Dark gray background with bold text
- **Playback Status**: Bold green indicator

## Requirements

- [spotify_player](https://github.com/aome510/spotify-player)
- Terminal with 256-color support
- For best results, use a terminal with true color support

## Contributing

Contributions are welcome! Feel free to:
- Report bugs or issues
- Suggest improvements or color adjustments
- Submit pull requests with enhancements

## License

This theme is released under the MIT License. See [LICENSE](LICENSE) for details.

## Acknowledgments

- Built for the amazing [spotify_player](https://github.com/aome510/spotify-player) terminal application
- Color palette inspired by the official [Spotify design system](https://developer.spotify.com/design)

## Links

- [spotify_player Repository](https://github.com/aome510/spotify-player)
- [spotify_player Documentation](https://github.com/aome510/spotify-player/blob/master/docs/config.md)

