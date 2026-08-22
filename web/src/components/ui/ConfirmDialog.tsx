import { useFocusTrap, useInertBackground } from '@/hooks/useFocusTrap'
import { useEffect, useId, useRef } from 'react'

interface ConfirmReplaceDialogProps {
  open: boolean
  title: string
  description: string
  replaceLabel?: string
  downloadOnlyLabel?: string
  dismissBackdrop?: boolean
  onCancel: () => void
  onReplace: () => void
  onDownloadFirst?: () => void
}

export function ConfirmReplaceDialog({
  open,
  title,
  description,
  replaceLabel = 'Replace theme',
  downloadOnlyLabel = 'Download current first',
  dismissBackdrop = true,
  onCancel,
  onReplace,
  onDownloadFirst,
}: ConfirmReplaceDialogProps) {
  const titleId = useId()
  const descId = useId()
  const dialogRef = useRef<HTMLDivElement>(null)
  const cancelRef = useRef<HTMLButtonElement>(null)

  useFocusTrap(dialogRef, open)
  useInertBackground(open)

  useEffect(() => {
    if (!open) return
    cancelRef.current?.focus()

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onCancel()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onCancel])

  if (!open) return null

  const btnSecondary =
    'rounded bg-zinc-800 px-3 py-1.5 text-sm text-zinc-200 hover:bg-zinc-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400'
  const btnPrimary =
    'rounded bg-emerald-700 px-3 py-1.5 text-sm text-white hover:bg-emerald-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400'

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      role="presentation"
      onClick={dismissBackdrop ? onCancel : undefined}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descId}
        className="w-full max-w-md rounded-lg border border-zinc-700 bg-zinc-950 p-5 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id={titleId} className="mb-2 text-lg font-semibold text-zinc-100">
          {title}
        </h2>
        <p id={descId} className="mb-4 text-sm text-zinc-400">
          {description}
        </p>
        <div className="flex flex-wrap justify-end gap-2">
          <button ref={cancelRef} type="button" onClick={onCancel} className={btnSecondary}>
            Cancel
          </button>
          {onDownloadFirst && (
            <button type="button" onClick={onDownloadFirst} className={btnSecondary}>
              {downloadOnlyLabel}
            </button>
          )}
          <button type="button" onClick={onReplace} className={btnPrimary}>
            {replaceLabel}
          </button>
        </div>
      </div>
    </div>
  )
}

interface ConfirmDialogProps {
  open: boolean
  title: string
  description: string
  confirmLabel?: string
  destructive?: boolean
  dismissBackdrop?: boolean
  onCancel: () => void
  onConfirm: () => void
}

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = 'Confirm',
  destructive = false,
  dismissBackdrop = true,
  onCancel,
  onConfirm,
}: ConfirmDialogProps) {
  const titleId = useId()
  const descId = useId()
  const dialogRef = useRef<HTMLDivElement>(null)
  const cancelRef = useRef<HTMLButtonElement>(null)

  useFocusTrap(dialogRef, open)
  useInertBackground(open)

  useEffect(() => {
    if (!open) return
    cancelRef.current?.focus()

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onCancel()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onCancel])

  if (!open) return null

  const btnSecondary =
    'rounded bg-zinc-800 px-3 py-1.5 text-sm text-zinc-200 hover:bg-zinc-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400'
  const btnDanger =
    'rounded bg-red-900/80 px-3 py-1.5 text-sm text-red-100 hover:bg-red-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400'

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      role="presentation"
      onClick={dismissBackdrop ? onCancel : undefined}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descId}
        className="w-full max-w-md rounded-lg border border-zinc-700 bg-zinc-950 p-5 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id={titleId} className="mb-2 text-lg font-semibold text-zinc-100">
          {title}
        </h2>
        <p id={descId} className="mb-4 text-sm text-zinc-400">
          {description}
        </p>
        <div className="flex flex-wrap justify-end gap-2">
          <button ref={cancelRef} type="button" onClick={onCancel} className={btnSecondary}>
            Cancel
          </button>
          <button type="button" onClick={onConfirm} className={destructive ? btnDanger : btnSecondary}>
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  )
}
