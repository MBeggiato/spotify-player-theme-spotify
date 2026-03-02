# Theme Collection for spotify_player

A comprehensive collection of 36 themes for the [spotify_player](https://github.com/aome510/spotify-player) terminal application, including recreations of popular music streaming services, popular color schemes, and creative themes.

![License](https://img.shields.io/badge/license-MIT-blue)

## Installation

### Option 1: Manual Installation

1. Download the theme definitions from `theme.toml`
2. Add the content to your spotify_player theme configuration file:
    - Linux/macOS: `~/.config/spotify-player/theme.toml`
    - Windows: `%APPDATA%\spotify-player\theme.toml`

3. Restart `spotify_player`

### Option 2: Using curl (append to existing themes)

```bash
# Backup your existing theme file first
cp ~/.config/spotify-player/theme.toml ~/.config/spotify-player/theme.toml.backup

# Append the theme collection to your existing themes
curl https://raw.githubusercontent.com/MBeggiato/spotify-player-theme-spotify/main/theme.toml >> ~/.config/spotify-player/theme.toml
```

### Option 3: Using wget (append to existing themes)

```bash
# Backup your existing theme file first
cp ~/.config/spotify-player/theme.toml ~/.config/spotify-player/theme.toml.backup

# Append the theme collection to your existing themes
wget -q -O - https://raw.githubusercontent.com/MBeggiato/spotify-player-theme-spotify/main/theme.toml >> ~/.config/spotify-player/theme.toml
```

## Usage

Once installed, you can switch between all 36 themes directly in the application:

1. Press `T` to open the theme switcher popup
2. Select any theme from the list (e.g., Spotify, Gruvbox, Tokyo Night, etc.)
3. Press `Enter` to apply the theme

Alternatively, you can set your default theme by editing your `app.toml`:

```toml
theme = "Spotify"  # Or any other theme name
```

## Themes

Click on each category to expand and view the themes.

<details>
<summary><b>Streaming Service Themes (5)</b></summary>

<table>
<tr>
<td width="50%">
<b>Spotify</b><br>Faithful recreation with signature Spotify Green (#1DB954) and deep black background.<br><br>
<img src="screenshots/spotify.png" width="400">
</td>
<td width="50%">
<b>Apple Music</b><br>Clean and modern with soft red accents and subtle blues.<br><br>
<img src="screenshots/apple_music.png" width="400">
</td>
</tr>
<tr>
<td width="50%">
<b>Tidal</b><br>Bold and striking with signature red (#ff0050) and teal (#00ffaa).<br><br>
<img src="screenshots/tidal.png" width="400">
</td>
<td width="50%">
<b>YouTube Music</b><br>Iconic red theme with familiar dark interface.<br><br>
<img src="screenshots/youtube_music.png" width="400">
</td>
</tr>
<tr>
<td width="50%">
<b>SoundCloud</b><br>Orange and gray color scheme inspired by SoundCloud's branding.<br><br>
<img src="screenshots/soundcloud.png" width="400">
</td>
<td></td>
</tr>
</table>

</details>

<details>
<summary><b>Popular Terminal Themes (12)</b></summary>

<table>
<tr>
<td width="50%">
<b>Gruvbox</b><br>Warm, retro with earthy tones and excellent readability.<br><br>
<img src="screenshots/gruvbox.png" width="400">
</td>
<td width="50%">
<b>Dracula</b><br>High contrast with vibrant purples, pinks, and greens.<br><br>
<img src="screenshots/dracula.png" width="400">
</td>
</tr>
<tr>
<td width="50%">
<b>Catppuccin Frappé</b><br>Catppuccin's muted dark flavor with pastel accents on a deep blue-gray base.<br><br>
<img src="screenshots/catppuccin_frappe.png" width="400">
</td>
<td width="50%">
<b>Catppuccin Latte</b><br>Catppuccin's light flavor with vibrant accents on a warm off-white base.<br><br>
<img src="screenshots/catppuccin_latte.png" width="400">
</td>
</tr>
<tr>
<td width="50%">
<b>Catppuccin Macchiato</b><br>Catppuccin's mid-dark flavor balancing warmth and vibrancy.<br><br>
<img src="screenshots/catppuccin_macchiato.png" width="400">
</td>
<td width="50%">
<b>Catppuccin Mocha</b><br>Catppuccin's darkest flavor with rich pastels on a deep warm base.<br><br>
<img src="screenshots/catppuccin_mocha.png" width="400">
</td>
</tr>
<tr>
<td width="50%">
<b>Nord</b><br>Arctic, bluish palette for a calm and clean interface.<br><br>
<img src="screenshots/nord.png" width="400">
</td>
<td width="50%">
<b>Solarized Dark</b><br>Classic theme with precise color contrast ratios.<br><br>
<img src="screenshots/solarized_dark.png" width="400">
</td>
</tr>
<tr>
<td width="50%">
<b>One Dark</b><br>Atom's default theme with dark background and subtle accents.<br><br>
<img src="screenshots/one_dark.png" width="400">
</td>
<td width="50%">
<b>Monokai</b><br>Iconic color scheme with vibrant colors on dark background.<br><br>
<img src="screenshots/monokai.png" width="400">
</td>
</tr>
<tr>
<td width="50%">
<b>Tokyo Night</b><br>VS Code inspired with soft purples and blues.<br><br>
<img src="screenshots/tokyo_night.png" width="400">
</td>
<td width="50%">
<b>Rose Pine</b><br>Soft, pastel-inspired dark theme.<br><br>
<img src="screenshots/rose_pine.png" width="400">
</td>
</tr>
</table>

</details>

<details>
<summary><b>Retro & Vintage Themes (4)</b></summary>

<table>
<tr>
<td width="50%">
<b>MS-DOS</b><br>Classic monochromatic terminal with bright colors on black.<br><br>
<img src="screenshots/ms_dos.png" width="400">
</td>
<td width="50%">
<b>Windows 95</b><br>Nostalgic gray background reminiscent of Windows 95.<br><br>
<img src="screenshots/windows_95.png" width="400">
</td>
</tr>
<tr>
<td width="50%">
<b>Vinyl Record</b><br>Warm brown tones like classic vinyl records.<br><br>
<img src="screenshots/vinyl_record.png" width="400">
</td>
<td width="50%">
<b>Cassette Tape</b><br>Retro 80s aesthetic with vibrant purples and teals.<br><br>
<img src="screenshots/cassette_tape.png" width="400">
</td>
</tr>
</table>

</details>

<details>
<summary><b>Monochrome & Phosphor Themes (3)</b></summary>

<table>
<tr>
<td width="50%">
<b>Amber Monochrome</b><br>Classic amber monochrome terminal display.<br><br>
<img src="screenshots/amber_monochrome.png" width="400">
</td>
<td width="50%">
<b>Green Phosphor</b><br>Authentic green phosphor CRT monitor display.<br><br>
<img src="screenshots/green_phosphor.png" width="400">
</td>
</tr>
<tr>
<td width="50%">
<b>Piano</b><br>Pure black and white minimalist piano keys aesthetic.<br><br>
<img src="screenshots/piano.png" width="400">
</td>
<td></td>
</tr>
</table>

</details>

<details>
<summary><b>Music & Atmosphere Themes (4)</b></summary>

<table>
<tr>
<td width="50%">
<b>Synthwave</b><br>Neon purples, pinks, and cyans inspired by 80s synthwave.<br><br>
<img src="screenshots/synthwave.png" width="400">
</td>
<td width="50%">
<b>Disco</b><br>Vibrant neon colors for a disco atmosphere.<br><br>
<img src="screenshots/disco.png" width="400">
</td>
</tr>
<tr>
<td width="50%">
<b>Jazz Club</b><br>Elegant golden and brown tones reminiscent of a jazz club.<br><br>
<img src="screenshots/jazz_club.png" width="400">
</td>
<td width="50%">
<b>Rock Concert</b><br>Bold oranges and reds for high-energy vibes.<br><br>
<img src="screenshots/rock_concert.png" width="400">
</td>
</tr>
</table>

</details>

<details>
<summary><b>Seasonal Themes (4)</b></summary>

<table>
<tr>
<td width="50%">
<b>Summer</b><br>Bright and cheerful with warm yellows and light blues.<br><br>
<img src="screenshots/summer.png" width="400">
</td>
<td width="50%">
<b>Autumn</b><br>Warm oranges, browns, and golden tones.<br><br>
<img src="screenshots/autumn.png" width="400">
</td>
</tr>
<tr>
<td width="50%">
<b>Winter</b><br>Cool icy blues and frosted whites for winter atmosphere.<br><br>
<img src="screenshots/winter.png" width="400">
</td>
<td width="50%">
<b>Spring</b><br>Fresh greens and soft pastels for springtime feel.<br><br>
<img src="screenshots/spring.png" width="400">
</td>
</tr>
</table>

</details>

<details>
<summary><b>Gaming & Pop Culture Themes (4)</b></summary>

<table>
<tr>
<td width="50%">
<b>Cyberpunk 2077</b><br>Bold yellow and cyan inspired by Cyberpunk 2077.<br><br>
<img src="screenshots/cyberpunk_2077.png" width="400">
</td>
<td width="50%">
<b>Portal</b><br>Orange and blue theme inspired by the Portal series.<br><br>
<img src="screenshots/portal.png" width="400">
</td>
</tr>
<tr>
<td width="50%">
<b>Minecraft</b><br>Earthy tones and blocky colors inspired by Minecraft.<br><br>
<img src="screenshots/minecraft.png" width="400">
</td>
<td width="50%">
<b>Tetris</b><br>Classic Tetris colors with bright red, green, yellow, blue.<br><br>
<img src="screenshots/tetris.png" width="400">
</td>
</tr>
</table>

</details>

## Requirements

- [spotify_player](https://github.com/aome510/spotify-player)
- Terminal with 256-color support
- For best results, use a terminal with true color support

## Contributing

We welcome contributions! Here's how you can help improve this theme collection:

### Types of Contributions

- **Add new themes** - Create entirely new theme designs
- **Improve existing themes** - Fix color issues, improve contrast, or refine component styles
- **Add screenshots** - Help us document themes better
- **Fix bugs** - Report and fix issues with theme definitions
- **Documentation** - Improve README, add guides, or fix typos

### Theme Format Guidelines

All themes must follow this TOML format:

```toml
[[themes]]
name = "Theme Name"

[themes.palette]
background = "#000000"
foreground = "#ffffff"
black = "#000000"
red = "#ff0000"
green = "#00ff00"
yellow = "#ffff00"
blue = "#0000ff"
magenta = "#ff00ff"
cyan = "#00ffff"
white = "#ffffff"
bright_black = "#555555"
bright_red = "#ff5555"
bright_green = "#55ff55"
bright_yellow = "#ffff55"
bright_blue = "#5555ff"
bright_magenta = "#ff55ff"
bright_cyan = "#55ffff"
bright_white = "#ffffff"

[themes.component_style]
selection = { bg = "#555555", modifiers = ["Bold"] }
block_title = { fg = "#00ff00", modifiers = ["Bold"] }
playback_track = { fg = "#ffffff", modifiers = ["Bold"] }
playback_album = { fg = "#00ff00" }
playback_metadata = { fg = "#888888" }
playback_progress_bar = { bg = "#555555", fg = "#00ff00" }
current_playing = { fg = "#00ff00", modifiers = ["Bold"] }
page_desc = { fg = "#00ff00", modifiers = ["Bold"] }
table_header = { fg = "#00ff00", modifiers = ["Bold"] }
border = { fg = "#555555" }
playback_status = { fg = "#00ff00", modifiers = ["Bold"] }
playback_artists = { fg = "#ffffff", modifiers = ["Bold"] }
playlist_desc = { fg = "#888888" }
```

### Theme Requirements

- **Naming**: Title case with spaces (e.g., "Apple Music", "Tokyo Night")
- **Colors**: All colors must be valid 6-digit HEX codes (`#RRGGBB`)
- **Palette**: Must define all 16 standard terminal colors
- **Component Style**: Must include all 13 component style definitions
- **Accessibility**: Ensure sufficient contrast for text and UI elements (WCAG AA recommended)

### Screenshot Guidelines

- **Format**: PNG files
- **Naming**: Lowercase with underscores, matching theme name (e.g., `apple_music.png`, `tokyo_night.png`)
- **Size**: Recommended width of 400px for consistency
- **Content**: Show the spotify_player interface with your theme applied, displaying a variety of UI elements

### Development Workflow

1. **Fork the repository** and clone your fork locally
2. **Create a new branch** for your contribution:
   ```bash
   git checkout -b feature/your-theme-name
   ```
3. **Add your theme** to `theme.toml` following the format above
4. **Test your theme**:
   - Copy `theme.toml` to your spotify_player config directory
   - Launch spotify_player and test with `T` key to switch themes
   - Verify all UI elements look good and are readable
5. **Add a screenshot**:
   - Take a screenshot of your theme in action
   - Name it appropriately (e.g., `your_theme.png`)
   - Add it to the `screenshots/` directory
6. **Update README** (if adding a new theme):
   - Add your theme to the appropriate category in the Themes section
   - Include your screenshot with a brief description
7. **Commit your changes** with a clear message:
   ```bash
   git add theme.toml screenshots/your_theme.png README.md
   git commit -m "Add Your Theme theme"
   ```
8. **Push to your fork** and create a pull request

### Commit Message Conventions

Use clear, descriptive commit messages:
- `Add theme_name theme` - For new themes
- `Fix contrast in theme_name` - For theme improvements
- `Update screenshots` - For screenshot updates
- `Fix typo in README` - For documentation fixes

### Pull Request Guidelines

- **Title**: Be descriptive (e.g., "Add Cyberpunk 2077 theme")
- **Description**: Include:
  - What you're adding or changing
  - Why it's valuable
  - Any design decisions or color choices
  - Screenshots (if applicable)
- **Testing**: Mention that you've tested the theme in spotify_player
- **Categories**: Specify which category your theme belongs to (Streaming Service, Terminal Theme, Retro, etc.)

### Code Style

- Follow the existing TOML structure and formatting
- Use 2 spaces for indentation in TOML files
- Maintain alphabetical order within sections where appropriate
- Keep theme definitions organized and easy to read

### Questions?

- Open an issue to discuss large changes before implementing them
- Check existing issues and PRs for similar contributions
- Feel free to ask for help or feedback in issues

## License

This theme is released under the MIT License. See [LICENSE](LICENSE) for details.

## Acknowledgments

- Built for the amazing [spotify_player](https://github.com/aome510/spotify-player) terminal application
- Color palette inspired by the official [Spotify design system](https://developer.spotify.com/design)

## Links

- [spotify_player Repository](https://github.com/aome510/spotify-player)
- [spotify_player Documentation](https://github.com/aome510/spotify-player/blob/master/docs/config.md)
