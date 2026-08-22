import { themeFingerprint } from '@/lib/theme/fingerprint'
import { useThemeStore } from '@/store/themeStore'
import { useMemo } from 'react'

export function useThemeDirty() {
  const theme = useThemeStore((s) => s.theme)
  const baselineFingerprint = useThemeStore((s) => s.baselineFingerprint)

  return useMemo(() => {
    if (!baselineFingerprint) return false
    return themeFingerprint(theme) !== baselineFingerprint
  }, [theme, baselineFingerprint])
}
