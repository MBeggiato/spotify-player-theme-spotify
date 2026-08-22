import { cn } from '@/lib/utils'
import { forwardRef, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes } from 'react'

interface EditorFieldProps {
  label: string
  htmlFor?: string
  hint?: string
  children: ReactNode
  className?: string
}

export function EditorField({ label, htmlFor, hint, children, className }: EditorFieldProps) {
  return (
    <div className={cn('space-y-1.5', className)}>
      <label
        htmlFor={htmlFor}
        className="block text-sm font-medium text-[var(--color-text)]"
        style={{ fontSize: 'var(--text-label)' }}
      >
        {label}
      </label>
      {children}
      {hint && <p className="text-xs text-[var(--color-text-muted)]">{hint}</p>}
    </div>
  )
}

interface EditorInputProps extends InputHTMLAttributes<HTMLInputElement> {
  mono?: boolean
}

export const EditorInput = forwardRef<HTMLInputElement, EditorInputProps>(function EditorInput(
  { className, mono, ...props },
  ref,
) {
  return (
    <input
      ref={ref}
      className={cn('input-field', mono && 'input-field-mono', className)}
      {...props}
    />
  )
})

export function EditorSelect({ className, ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return <select className={cn('input-field', className)} {...props} />
}

export function EditorSectionHint({ children }: { children: ReactNode }) {
  return <p className="text-xs leading-relaxed text-[var(--color-text-muted)]">{children}</p>
}

export const editorColorInputClass =
  'h-9 w-9 shrink-0 cursor-pointer rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-transparent p-0.5'
