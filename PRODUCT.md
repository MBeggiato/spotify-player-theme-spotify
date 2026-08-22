# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Primary:** People who use [spotify_player](https://github.com/aome510/spotify-player) in the terminal and want better-looking or personalized themes.

Two jobs are equally important:

1. **Browse and install** — pick from ready-made presets (streaming-service recreations, popular terminal schemes, seasonal and creative themes) and add them to `~/.config/spotify-player/theme.toml`.
2. **Create and share** — design custom themes in the browser with live preview, export valid TOML, and share themes with others via links or contributions.

**Secondary:** Contributors who submit new themes, improve existing ones, or extend the editor (see README contributing guidelines).

**Situation:** Users already run spotify_player locally; the web app is a companion for discovery, editing, and export — not a Spotify client and not a replacement for the terminal app.

## Product Purpose

Provide the most complete open theme collection for spotify_player, plus a zero-backend browser editor that makes theme creation accessible without hand-editing TOML blind.

**Success looks like:**

- Users find a preset they like and install it in minutes.
- Users create a custom theme, export TOML, and it works in spotify_player without fixes.
- Contributors can add themes via PR following documented format and guidelines.
- The gallery and editor stay in sync with the canonical [`theme.toml`](theme.toml) in the repository.

## Positioning

Unlike a raw `theme.toml` dump or third-party gists, this project pairs **36 curated presets** with a **live terminal mock preview** mapped to spotify_player's actual `palette` and `component_style` schema — so what you see in the browser corresponds to what spotify_player renders.

It is **not** affiliated with Spotify AB; themes are fan recreations and community schemes for an independent terminal client.

## Operating Context

| Surface | Role |
|---------|------|
| GitHub repository | Canonical theme definitions (`theme.toml`), docs, contribution workflow |
| GitHub Pages | Static gallery (`/`) and theme editor (`/editor`) — no server, no auth |
| spotify_player (local) | Runtime where themes are applied; config at `~/.config/spotify-player/` |

**Typical workflows:**

1. Gallery → pick preset → open editor → tweak → download TOML → append to local `theme.toml` → press `T` in spotify_player.
2. Clone/fork repo → add theme to `theme.toml` → open PR with screenshot (per README).
3. Editor → share URL hash → recipient opens same theme in editor → exports locally.

**Dev:** `cd web && npm install && npm run dev` — served at `/spotify-player-themes/` base path (matches GitHub Pages).

## Capabilities and Constraints

**Shipped capabilities:**

- 36 named themes in [`theme.toml`](theme.toml) (palette + component styles).
- Browser gallery with palette swatches and links to edit each preset.
- Editor: palette editor, per-component style controls (full spotify_player component key set), live terminal-layout preview (Library / Theme popup / Lyrics), TOML import/export, Monaco sync, WCAG contrast report, compare mode, share-via-URL-hash, localStorage drafts.
- CI deploy to GitHub Pages on push to `main`.

**Constraints:**

- Static hosting only — no accounts, cloud save, or running spotify_player in the browser.
- Preview is a **semantic mock** (~90% fidelity), not ratatui/xterm pixel parity; cover-art block rendering and audio visualization are out of scope.
- Theme format must match [spotify_player theme docs](https://github.com/aome510/spotify-player/blob/master/docs/config.md): 16-color palette, optional `component_style` with `fg` / `bg` / `modifiers`.
- Terminal with 256-color / true-color support recommended for spotify_player itself.

**Terminology:**

- **Theme** — one `[[themes]]` block with `name`, `palette`, `component_style`.
- **Preset** — a theme from the bundled collection.
- **Component style** — spotify_player UI region (e.g. `playback_track`, `selection`).

## Brand Commitments

- **Name:** spotify-player-themes (repository and site).
- **Voice:** Practical, community-oriented, terminal-native — not corporate Spotify marketing.
- **License:** MIT ([LICENSE](LICENSE)).
- **Attribution:** Built for spotify_player; color inspiration credited where applicable (README acknowledgments). Do not imply official Spotify endorsement.

## Evidence on Hand

| Asset | Status |
|-------|--------|
| [`theme.toml`](theme.toml) | 36 themes — canonical source |
| README theme catalog | Descriptions + screenshot references |
| `screenshots/` | Referenced in README but **not present in repo** — do not fabricate screenshots in product copy |
| Live editor | Implemented under `web/` |

## Product Principles

1. **Terminal truth** — Editor output must be valid spotify_player TOML that users can paste and run; preview exists to reduce guesswork, not replace verification in the real app.
2. **Browse and build equally** — Gallery and editor are co-primary surfaces; neither is an afterthought.
3. **Community-grown** — Contributions, PRs, and shared editor links are first-class; format and contrast guidelines lower the bar to participate.
4. **Zero backend** — Prefer static deploy, client-side state, and file export over accounts or APIs.
5. **Honest affiliation** — Fan/community project for spotify_player; never present as official Spotify product.

## Accessibility & Inclusion

Target **WCAG 2.1 AA where practical** for the web gallery and editor UI. The in-editor contrast checker supports theme authors optimizing readability for terminal use; it does not guarantee spotify_player runtime compliance in every terminal emulator.
