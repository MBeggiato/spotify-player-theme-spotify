import { useEffect, type RefObject } from 'react'

const FOCUSABLE =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

export function useFocusTrap(containerRef: RefObject<HTMLElement | null>, active: boolean) {
  useEffect(() => {
    if (!active || !containerRef.current) return
    const root = containerRef.current

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key !== 'Tab') return
      const nodes = root.querySelectorAll<HTMLElement>(FOCUSABLE)
      if (nodes.length === 0) return
      const first = nodes[0]
      const last = nodes[nodes.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }

    root.addEventListener('keydown', handleKeyDown)
    return () => root.removeEventListener('keydown', handleKeyDown)
  }, [active, containerRef])
}

export function useInertBackground(active: boolean) {
  useEffect(() => {
    if (!active) return
    const main = document.getElementById('app-main')
    if (!main) return
    main.setAttribute('inert', '')
    main.setAttribute('aria-hidden', 'true')
    return () => {
      main.removeAttribute('inert')
      main.removeAttribute('aria-hidden')
    }
  }, [active])
}
