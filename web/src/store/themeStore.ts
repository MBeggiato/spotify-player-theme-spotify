import { create } from 'zustand'
import { createEmptyTheme, mergeWithDefaults } from '@/lib/theme/defaults'
import { themeFingerprint } from '@/lib/theme/fingerprint'
import { parseSingleThemeToml, parseThemesFromToml } from '@/lib/theme/parse'
import { cloneTheme } from '@/lib/theme/presets'
import { serializeThemeForExport } from '@/lib/theme/serialize'
import type { ComponentKey, ComponentStyle, PaletteKey, PreviewSettings, Theme } from '@/lib/theme/types'

const DRAFT_KEY = 'spotify-player-theme-editor-draft'
const INSPECTOR_TAB_KEY = 'spotify-theme-editor-inspector-tab'

export const INSPECTOR_TABS = ['colors', 'components', 'presets', 'more'] as const
export type InspectorTab = (typeof INSPECTOR_TABS)[number]

function loadInspectorTab(): InspectorTab {
  try {
    const value = sessionStorage.getItem(INSPECTOR_TAB_KEY)
    if (value && (INSPECTOR_TABS as readonly string[]).includes(value)) {
      return value as InspectorTab
    }
  } catch {
    // ignore
  }
  return 'colors'
}

interface ThemeEditorState {
  theme: Theme
  compareTheme: Theme | null
  compareEnabled: boolean
  presets: Theme[]
  selectedComponent: ComponentKey | null
  inspectorTab: InspectorTab
  previewSettings: PreviewSettings
  tomlValue: string
  tomlError: string | null
  tomlDirty: boolean
  draftRestored: boolean
  baselineFingerprint: string
  undoTheme: Theme | null

  setTheme: (theme: Theme) => void
  setThemeName: (name: string) => void
  setPaletteColor: (key: PaletteKey, value: string) => void
  setComponentStyle: (key: ComponentKey, style: ComponentStyle) => void
  clearComponentStyle: (key: ComponentKey) => void
  setSelectedComponent: (key: ComponentKey | null) => void
  setInspectorTab: (tab: InspectorTab) => void
  setPreviewSettings: (settings: Partial<PreviewSettings>) => void
  setPresets: (presets: Theme[]) => void
  loadPreset: (name: string) => void
  loadPresetWithUndo: (name: string) => void
  revertTheme: () => void
  markBaseline: () => void
  themeIsDirty: () => boolean
  setCompareEnabled: (enabled: boolean) => void
  setCompareTheme: (theme: Theme | null) => void
  loadComparePreset: (name: string) => void
  applyComparePalette: () => void
  applyCompareComponentStyle: () => void
  setTomlValue: (value: string) => void
  syncTomlFromTheme: () => void
  applyTomlEdit: () => void
  importToml: (toml: string) => void
  exportToml: () => string
  saveDraft: () => void
  loadDraft: () => boolean
  clearDraft: () => void
  downloadThemeFile: () => void
  uiToast: string | null
  showInstallReminder: boolean
  dismissInstallReminder: () => void
  setUiToast: (message: string | null) => void
}

function themeToToml(theme: Theme): string {
  return serializeThemeForExport(theme)
}

export const useThemeStore = create<ThemeEditorState>((set, get) => ({
  theme: createEmptyTheme(),
  compareTheme: null,
  compareEnabled: false,
  presets: [],
  selectedComponent: null,
  inspectorTab: loadInspectorTab(),
  previewSettings: {
    borderType: 'Plain',
    progressBarType: 'Rectangle',
    playbackWindowPosition: 'Top',
  },
  tomlValue: themeToToml(createEmptyTheme()),
  tomlError: null,
  tomlDirty: false,
  draftRestored: false,
  baselineFingerprint: '',
  undoTheme: null,
  uiToast: null,
  showInstallReminder: false,

  setTheme: (theme) => {
    const merged = mergeWithDefaults(theme)
    set({ theme: merged, tomlValue: themeToToml(merged), tomlError: null, tomlDirty: false })
    get().saveDraft()
  },

  setThemeName: (name) => {
    const theme = { ...get().theme, name }
    set({ theme, tomlValue: themeToToml(theme), tomlDirty: false })
    get().saveDraft()
  },

  setPaletteColor: (key, value) => {
    const theme = { ...get().theme, palette: { ...get().theme.palette, [key]: value } }
    set({ theme, tomlValue: themeToToml(theme), tomlDirty: false })
    get().saveDraft()
  },

  setComponentStyle: (key, style) => {
    const theme = {
      ...get().theme,
      component_style: { ...get().theme.component_style, [key]: style },
    }
    set({ theme, tomlValue: themeToToml(theme), tomlDirty: false })
    get().saveDraft()
  },

  clearComponentStyle: (key) => {
    const component_style = { ...get().theme.component_style }
    delete component_style[key]
    const theme = { ...get().theme, component_style }
    set({ theme, tomlValue: themeToToml(theme), tomlDirty: false })
    get().saveDraft()
  },

  setSelectedComponent: (selectedComponent) => {
    if (selectedComponent) {
      get().setInspectorTab('components')
      set({ selectedComponent })
      return
    }
    set({ selectedComponent })
  },

  setInspectorTab: (inspectorTab) => {
    set({ inspectorTab })
    try {
      sessionStorage.setItem(INSPECTOR_TAB_KEY, inspectorTab)
    } catch {
      // ignore
    }
  },

  setPreviewSettings: (settings) =>
    set({ previewSettings: { ...get().previewSettings, ...settings } }),

  setPresets: (presets) => set({ presets }),

  loadPreset: (name) => {
    get().loadPresetWithUndo(name)
  },

  loadPresetWithUndo: (name) => {
    const preset = get().presets.find((p) => p.name === name)
    if (!preset) return
    set({ undoTheme: cloneTheme(get().theme) })
    get().setTheme(cloneTheme(preset))
    set({ baselineFingerprint: themeFingerprint(cloneTheme(preset)) })
  },

  revertTheme: () => {
    const undo = get().undoTheme
    if (!undo) return
    get().setTheme(undo)
    set({ undoTheme: null, baselineFingerprint: themeFingerprint(undo) })
  },

  markBaseline: () => {
    set({ baselineFingerprint: themeFingerprint(get().theme), undoTheme: null })
  },

  themeIsDirty: () => {
    const baseline = get().baselineFingerprint
    if (!baseline) return false
    return themeFingerprint(get().theme) !== baseline
  },

  setCompareEnabled: (compareEnabled) => set({ compareEnabled }),

  setCompareTheme: (compareTheme) => set({ compareTheme }),

  loadComparePreset: (name) => {
    const preset = get().presets.find((p) => p.name === name)
    if (preset) set({ compareTheme: cloneTheme(preset) })
  },

  applyComparePalette: () => {
    const compare = get().compareTheme
    if (!compare) return
    set({ undoTheme: cloneTheme(get().theme) })
    get().setTheme({
      ...get().theme,
      palette: { ...compare.palette },
    })
  },

  applyCompareComponentStyle: () => {
    const compare = get().compareTheme
    const key = get().selectedComponent
    if (!compare || !key) return
    const style = compare.component_style[key]
    if (!style) return
    set({ undoTheme: cloneTheme(get().theme) })
    get().setComponentStyle(key, { ...style })
  },

  setTomlValue: (tomlValue) => set({ tomlValue, tomlDirty: true, tomlError: null }),

  syncTomlFromTheme: () => {
    set({ tomlValue: themeToToml(get().theme), tomlDirty: false, tomlError: null })
  },

  applyTomlEdit: () => {
    try {
      const theme = parseSingleThemeToml(get().tomlValue)
      set({ theme, tomlDirty: false, tomlError: null })
      get().saveDraft()
    } catch (err) {
      set({ tomlError: err instanceof Error ? err.message : 'Invalid TOML' })
    }
  },

  importToml: (toml) => {
    const themes = parseThemesFromToml(toml)
    if (themes.length) get().setTheme(themes[0])
  },

  exportToml: () => themeToToml(get().theme),

  saveDraft: () => {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(get().theme))
    } catch {
      // ignore quota errors
    }
  },

  loadDraft: () => {
    try {
      const raw = localStorage.getItem(DRAFT_KEY)
      if (!raw) return false
      const parsed = JSON.parse(raw) as Theme
      get().setTheme(parsed)
      set({ draftRestored: true })
      return true
    } catch {
      return false
    }
  },

  clearDraft: () => {
    localStorage.removeItem(DRAFT_KEY)
    set({ draftRestored: false })
  },

  setUiToast: (uiToast) => set({ uiToast }),

  dismissInstallReminder: () => set({ showInstallReminder: false }),

  downloadThemeFile: () => {
    const theme = get().theme
    const toml = themeToToml(theme)
    const blob = new Blob([toml], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${theme.name.toLowerCase().replace(/\s+/g, '_')}_theme.toml`
    a.click()
    URL.revokeObjectURL(url)
    set({
      baselineFingerprint: themeFingerprint(theme),
      undoTheme: null,
      uiToast: 'Downloaded — see install steps below',
      showInstallReminder: true,
    })
  },
}))
