---
name: spotify-player-themes
description: Terminal-native theme gallery and live editor for spotify_player
colors:
  canvas: "#0a0a0a"
  surface-base: "#09090b"
  surface-raised: "#18181b"
  surface-muted: "#18181b80"
  border-default: "#27272a"
  border-strong: "#3f3f46"
  text-primary: "#f4f4f5"
  text-heading: "#fafafa"
  text-secondary: "#a1a1aa"
  text-muted: "#71717a"
  accent-phosphor: "#059669"
  accent-phosphor-hover: "#10b981"
  accent-phosphor-bright: "#34d399"
  accent-phosphor-deep: "#047857"
  status-success: "#34d399"
  status-warning: "#fbbf24"
  status-error: "#f87171"
typography:
  display:
    fontFamily: "system-ui, -apple-system, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "normal"
  headline:
    fontFamily: "system-ui, -apple-system, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "normal"
  title:
    fontFamily: "system-ui, -apple-system, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "normal"
  body:
    fontFamily: "system-ui, -apple-system, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "normal"
  label:
    fontFamily: "system-ui, -apple-system, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "normal"
  mono:
    fontFamily: "'JetBrains Mono', ui-monospace, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.625
    letterSpacing: "normal"
rounded:
  sm: "0.125rem"
  default: "0.25rem"
  md: "0.375rem"
  lg: "0.5rem"
spacing:
  xs: "0.25rem"
  sm: "0.5rem"
  md: "1rem"
  lg: "1.5rem"
  xl: "3rem"
components:
  button-primary:
    backgroundColor: "{colors.accent-phosphor}"
    textColor: "#ffffff"
    rounded: "{rounded.lg}"
    padding: "0.75rem 1.5rem"
  button-primary-hover:
    backgroundColor: "{colors.accent-phosphor-hover}"
    textColor: "#ffffff"
    rounded: "{rounded.lg}"
    padding: "0.75rem 1.5rem"
  button-secondary:
    backgroundColor: "{colors.border-default}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.default}"
    padding: "0.375rem 0.75rem"
  button-secondary-hover:
    backgroundColor: "{colors.border-strong}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.default}"
    padding: "0.375rem 0.75rem"
  input-field:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.default}"
    padding: "0.375rem 0.5rem"
  card-container:
    backgroundColor: "{colors.surface-muted}"
    textColor: "{colors.text-secondary}"
    rounded: "{rounded.lg}"
    padding: "1.5rem"
  nav-link:
    textColor: "{colors.text-secondary}"
    typography: "{typography.body}"
    padding: "0.75rem 1rem"
  nav-link-hover:
    textColor: "{colors.text-primary}"
    typography: "{typography.body}"
    padding: "0.75rem 1rem"
---

# Design System: spotify-player-themes

## Overview

**Creative North Star: "The Terminal Workbench"**

This is a dark shop floor for terminal theme work. The chrome stays quiet and utilitarian — zinc surfaces, hairline borders, system UI type — so the **live terminal mock preview** reads as the hero artifact on the workbench. Emerald appears as **phosphor green**: cursor brightness, active states, and confirmation feedback, never decorative wash.

The system rejects generic dark SaaS patterns (purple gradients, glassmorphism stacks, blur-heavy cards, template Inter dashboards). It also does not mimic official Spotify marketing chrome; preset themes may reference Spotify green inside the preview, but the **editor shell** is tool-native, not brand-campaign.

Gallery and editor share one shell: same nav, density, and control vocabulary. The landing page may breathe vertically (more section padding), but it does not switch to a softer visual language.

**Key Characteristics:**

- Near-black canvas with zinc tonal layering instead of shadows
- Phosphor emerald for primary actions, selection rings, and success states
- JetBrains Mono for terminal preview, TOML, and config paths
- Flat borders define panels; depth is structural, not lifted
- Utilitarian control density — settings-panel clarity over decoration
- Preview mock uses **user theme colors** dynamically; chrome colors stay fixed

## Colors

A restrained dark neutral field with one vivid accent. Color in the chrome is functional; chromatic drama lives in the preview.

### Primary

- **Phosphor Green** (#059669): Primary CTAs (`Open Theme Editor`, `Download`), active group tabs in the component editor, and the main affirmative action in toolbars.
- **Phosphor Bright** (#34d399): Success feedback, WCAG pass states, nav logo hover, inline links on the landing page, draft-restored banners.
- **Phosphor Hover** (#10b981): Hover state for primary buttons and accent links.

### Neutral

- **Workbench Canvas** (#0a0a0a): Page background (`body`), deepest layer.
- **Surface Base** (#09090b): App shell, nav, editor side panels (`zinc-950`).
- **Surface Raised** (#18181b): Inputs, selects, inset fields (`zinc-900`).
- **Surface Muted** (#18181b at 50% opacity): Cards and instruction panels (`bg-zinc-900/30`, `bg-zinc-900/50`).
- **Border Default** (#27272a): Panel outlines, nav divider, Monaco wrapper (`zinc-800`).
- **Border Strong** (#3f3f46): Input borders, color swatch frames (`zinc-700`).
- **Text Primary** (#f4f4f5): Headings, active labels, button labels on dark fills.
- **Text Heading** (#fafafa): Hero title on landing.
- **Text Secondary** (#a1a1aa): Body copy, nav links at rest, helper labels.
- **Text Muted** (#71717a): Tertiary actions, loading placeholders, sync links.

### Status

- **Warning Amber** (#fbbf24): WCAG contrast failures in the contrast report.
- **Error Red** (#f87171): TOML parse errors, gallery load failures.

### Named Rules

**The Phosphor Sparingly Rule.** Emerald appears on primary actions, selection affordances in the preview mock, and explicit success/warning/error feedback. It does not tint large background fields or body text blocks.

**The Preview Owns Chromatic Rule.** User-edited theme colors render only inside `TerminalPreview` and related mock blocks. Editor chrome stays on the fixed zinc/emerald workbench palette.

## Typography

**Display / Body Font:** system-ui, -apple-system, sans-serif  
**Mono Font:** JetBrains Mono (with `ui-monospace, monospace` fallback)

**Character:** System-native and unobtrusive for chrome; monospace where the product touches terminal truth (preview, paths, TOML, hex inputs).

### Hierarchy

- **Display** (700, 2.25rem / 36px, line-height ~1.2): Landing hero — "Theme Collection & Editor".
- **Headline** (600, 1.25rem / 20px): Section titles — "All themes", "Install a theme".
- **Title** (600, 1.125rem / 18px): Editor page title — "Theme Editor".
- **Label** (600, 0.875rem / 14px): Panel section headers — "Palette", "Component styles", "Contrast".
- **Body** (400, 0.875rem / 14px): Default UI copy, nav, instructions; max ~65ch in prose blocks on landing.
- **Mono** (400, 0.875rem / 14px, line-height ~1.625): Terminal preview content, `theme.toml` editor, inline `code`/`kbd`, theme name field, hex inputs (micro at 10px in palette grid).

### Named Rules

**The Mono Boundary Rule.** JetBrains Mono marks terminal-facing content. Do not set body paragraphs or button labels in mono unless they are literal config paths or TOML.

## Layout

**Spatial model:** Centered containers with responsive grids.

- **Landing:** `max-width: 72rem` (1152px), horizontal padding 1rem, vertical section padding 3rem on hero.
- **Editor:** `max-width: 1600px`, padding 1rem; three-column grid at `xl`: 320px sidebar | flexible preview | 360px TOML pane; two-column at `lg` (sidebar + main, TOML below or full width).
- **Gallery grid:** 1 → 2 → 3 → 4 columns (`sm` / `lg` / `xl`), gap 1rem.
- **Preview layout:** Internal grids for library (140px + 1fr) and track table (4 columns).

**Density:** Utilitarian — panel padding 1rem–1.5rem, control gaps 0.5rem–0.75rem, sidebar scroll capped to viewport (`calc(100vh - 12rem)`).

**Responsive:** Editor collapses to stacked panels on narrow viewports; preview and controls remain usable without horizontal scroll where possible.

## Elevation & Depth

**Flat-by-default with tonal layering.** No box shadows on cards or panels at rest. Depth is communicated through:

1. Background step (`canvas` → `surface-base` → `surface-raised` → semi-transparent overlays)
2. 1px borders on `border-default`
3. Selection rings on preview regions (`ring-2 ring-emerald-400`) — the only "glow-like" affordance

Nav uses `backdrop-blur` with 80% opacity surface — functional separation, not glass decoration.

### Named Rules

**The No SaaS Glass Rule.** Do not add frosted glass cards, purple gradient meshes, or floating shadow stacks. If depth is needed, step the zinc surface or add a border.

## Shapes

- **Default radius:** 4px (`rounded`) on buttons, inputs, selects.
- **Large radius:** 8px (`rounded-lg`) on primary CTA, cards, editor panels, preview container.
- **Small radius:** 2px (`rounded-sm`) on preview click targets.
- **Terminal blocks:** Optional `rounded-md` when preview border type is `Rounded`; otherwise square corners with plain borders to echo ratatui blocks.

Borders are 1px solid unless preview simulates `Double` or `Thick` border types inside the mock only.

## Components

**Character:** Utilitarian settings-panel controls — readable, dense, no ornamental chrome.

### Buttons

- **Shape:** 4px radius (secondary) or 8px radius (primary CTA).
- **Primary:** Phosphor Green fill, white text, padding 0.375rem 0.75rem (toolbar) or 0.75rem 1.5rem (hero CTA).
- **Secondary:** Surface border fill (`zinc-800`), primary text, hover one step lighter (`zinc-700`).
- **Ghost / tertiary:** Text only (`zinc-500`), hover `zinc-300` — e.g. "Clear draft", "Sync from visual".
- **Hover / Focus:** Background shift only on buttons; no scale transforms. Focus should remain visible for keyboard users (extend with `focus-visible` ring in future passes).

### Cards / Containers

- **Corner Style:** 8px radius.
- **Background:** Semi-transparent raised surface or base surface with border.
- **Border:** 1px `border-default`; gallery cards hover to `emerald-700` at 50% opacity border tint.
- **Internal Padding:** 1rem (compact panels) to 1.5rem (instruction card).

### Inputs / Fields

- **Style:** 1px `border-strong`, `surface-raised` background, 4px radius.
- **Text:** Primary for values; mono for hex and theme name.
- **Focus:** Not yet standardized — prefer visible border shift to phosphor or high-contrast outline in future hardening.

### Navigation

- **Style:** Full-width bar, bottom border, blurred base surface.
- **Brand link:** Semibold primary text; hover phosphor bright.
- **Links:** Secondary text; hover primary text. 14px body size, 1rem horizontal gap cluster.

### Terminal Preview (signature component)

- **Canvas:** Dynamic — uses the **theme under edit** for `background` and `foreground`.
- **Chrome inside mock:** Unicode/CSS borders, JetBrains Mono, component-key click targets with phosphor selection ring.
- **Tabs:** Library | Theme popup | Lyrics — pill toggles on semi-transparent white overlay inside preview only.

### Status / Feedback

- **Success inline:** Phosphor bright text (copy confirmations).
- **Draft banner:** Phosphor text on deep emerald tinted surface with emerald border.
- **Contrast row:** Pass = phosphor bright; fail = warning amber.

## Do's and Don'ts

### Do:

- **Do** keep the workbench shell on zinc neutrals with phosphor emerald as the sole accent in chrome.
- **Do** render user theme colors only inside the terminal preview mock and swatch strips.
- **Do** use JetBrains Mono for TOML, config paths, hex values, and preview content.
- **Do** separate panels with 1px borders and surface steps instead of shadows.
- **Do** maintain shared chrome between gallery and editor (nav, colors, control styles).

### Don't:

- **Don't** apply purple gradients, glassmorphism stacks, or generic SaaS dashboard tropes.
- **Don't** use Spotify marketing green (#1DB954) as the editor shell accent — that color belongs inside Spotify *preset themes*, not the tool UI.
- **Don't** add decorative shadows to cards at rest; elevation is flat.
- **Don't** set large body copy in monospace outside terminal/config contexts.
- **Don't** tint entire panels emerald — reserve accent for actions, links, selection, and status.
