import { cn } from '@/lib/utils'
import { type ButtonHTMLAttributes, forwardRef } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'
type ButtonState = 'default' | 'loading' | 'error' | 'success'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  state?: ButtonState
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'primary', state = 'default', className, disabled, children, ...props },
  ref,
) {
  const isBusy = state === 'loading'
  const isDisabled = disabled || isBusy

  return (
    <button
      ref={ref}
      type="button"
      disabled={isDisabled}
      data-state={state === 'default' ? undefined : state}
      className={cn(
        'btn',
        variant === 'primary' && 'btn-primary',
        variant === 'secondary' && 'btn-secondary',
        variant === 'ghost' && 'btn-ghost',
        className,
      )}
      {...props}
    >
      {state === 'loading' && <span className="btn-spinner" aria-hidden />}
      {children}
    </button>
  )
})
