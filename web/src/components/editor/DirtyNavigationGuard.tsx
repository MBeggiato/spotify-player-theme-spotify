import { ConfirmReplaceDialog } from '@/components/ui/ConfirmDialog'
import { useThemeDirty } from '@/hooks/useThemeDirty'
import { useThemeStore } from '@/store/themeStore'
import { useEffect, useState } from 'react'
import { useBlocker, useLocation } from 'react-router-dom'

function downloadThemeToml(name: string, toml: string) {
  const blob = new Blob([toml], { type: 'text/plain' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `${name.toLowerCase().replace(/\s+/g, '_')}_theme.toml`
  a.click()
  URL.revokeObjectURL(url)
}

export function DirtyNavigationGuard() {
  const location = useLocation()
  const isDirty = useThemeDirty()
  const theme = useThemeStore((s) => s.theme)
  const exportToml = useThemeStore((s) => s.exportToml)
  const markBaseline = useThemeStore((s) => s.markBaseline)
  const onEditor = location.pathname === '/editor' || location.pathname.endsWith('/editor')
  const [dismissed, setDismissed] = useState(false)

  const blocker = useBlocker(
    ({ currentLocation, nextLocation }) =>
      onEditor &&
      isDirty &&
      !dismissed &&
      currentLocation.pathname !== nextLocation.pathname,
  )

  useEffect(() => {
    if (blocker.state !== 'blocked') setDismissed(false)
  }, [blocker.state])

  const open = blocker.state === 'blocked'

  function cancel() {
    blocker.reset?.()
    setDismissed(true)
  }

  function leave() {
    markBaseline()
    blocker.proceed?.()
  }

  function downloadAndLeave() {
    downloadThemeToml(theme.name, exportToml())
    markBaseline()
    blocker.proceed?.()
  }

  if (!onEditor) return null

  return (
    <ConfirmReplaceDialog
      open={open}
      title="Leave with unsaved changes?"
      description={`You edited “${theme.name}” since your last save point. Leaving now keeps your draft in this browser, but you may lose track of changes.`}
      replaceLabel="Leave anyway"
      dismissBackdrop={false}
      onCancel={cancel}
      onReplace={leave}
      onDownloadFirst={downloadAndLeave}
      downloadOnlyLabel="Download and leave"
    />
  )
}
