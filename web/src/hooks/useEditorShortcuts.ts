import { INSPECTOR_TABS, useThemeStore } from '@/store/themeStore'
import { useEffect } from 'react'

interface EditorShortcutsOptions {
  onDownload: () => void
  focusPresetSearch?: () => void
}

export function useEditorShortcuts({ onDownload, focusPresetSearch }: EditorShortcutsOptions) {
  const setSelectedComponent = useThemeStore((s) => s.setSelectedComponent)
  const setInspectorTab = useThemeStore((s) => s.setInspectorTab)

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const target = e.target as HTMLElement
      const inField =
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.tagName === 'SELECT' ||
        target.isContentEditable

      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault()
        onDownload()
        return
      }

      if (!inField && e.key === '/' && focusPresetSearch) {
        e.preventDefault()
        setInspectorTab('presets')
        window.setTimeout(() => focusPresetSearch(), 50)
        return
      }

      if (!inField && e.key === 'Escape') {
        setSelectedComponent(null)
        return
      }

      if (!inField && !e.ctrlKey && !e.metaKey && !e.altKey && ['1', '2', '3', '4'].includes(e.key)) {
        e.preventDefault()
        setInspectorTab(INSPECTOR_TABS[Number(e.key) - 1])
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onDownload, focusPresetSearch, setSelectedComponent, setInspectorTab])
}
