import { COMPONENT_LABELS, type ComponentKey } from '@/lib/theme/types'
import { cn } from '@/lib/utils'
import type { CSSProperties, ElementType, KeyboardEvent, MouseEvent, ReactNode } from 'react'

interface StyledRegionProps {
  componentKey: ComponentKey
  style: CSSProperties
  selected?: boolean
  onSelect?: (key: ComponentKey) => void
  className?: string
  children: ReactNode
  as?: ElementType
}

export function StyledRegion({
  componentKey,
  style,
  selected,
  onSelect,
  className,
  children,
  as: Tag = 'span',
}: StyledRegionProps) {
  const interactive = Boolean(onSelect)

  return (
    <Tag
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
      data-component={componentKey}
      aria-pressed={interactive ? selected : undefined}
      aria-label={interactive ? COMPONENT_LABELS[componentKey] : undefined}
      className={cn(
        interactive && 'group/region relative cursor-pointer rounded-sm px-0.5 transition-shadow',
        selected && 'ring-2 ring-[var(--color-accent-bright)] ring-offset-1 ring-offset-transparent',
        interactive && 'hover:outline hover:outline-1 hover:outline-[var(--color-accent)]',
        className,
      )}
      style={style}
      onClick={
        interactive
          ? (e: MouseEvent) => {
              e.stopPropagation()
              onSelect?.(componentKey)
            }
          : undefined
      }
      onKeyDown={
        interactive
          ? (e: KeyboardEvent) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                onSelect?.(componentKey)
              }
            }
          : undefined
      }
    >
      {children}
      {interactive && (
        <span
          className={cn(
            'pointer-events-none absolute -top-5 left-0 z-10 rounded-[var(--radius-sm)] bg-[var(--color-surface-base)] px-1 py-0.5 text-xs text-[var(--color-accent-bright)]',
            selected ? 'block' : 'hidden group-hover/region:block group-focus-visible/region:block',
          )}
        >
          {COMPONENT_LABELS[componentKey]}
        </span>
      )}
    </Tag>
  )
}

interface TerminalBlockProps {
  title: string
  titleStyle: CSSProperties
  borderStyle: CSSProperties
  borderType: string
  children: ReactNode
  className?: string
}

function borderClasses(borderType: string): string {
  switch (borderType) {
    case 'Rounded':
      return 'rounded-md border'
    case 'Double':
      return 'border-4 border-double'
    case 'Thick':
      return 'border-2'
    case 'Hidden':
      return 'border-0'
    default:
      return 'border'
  }
}

export function TerminalBlock({
  title,
  titleStyle,
  borderStyle,
  borderType,
  children,
  className,
}: TerminalBlockProps) {
  const borderColor = borderStyle.color ?? borderStyle.borderColor ?? 'currentColor'

  if (borderType === 'Hidden') {
    return (
      <div className={cn('overflow-hidden', className)}>
        <div style={titleStyle} className="mb-1 text-xs">
          {title}
        </div>
        <div className="text-sm leading-relaxed">{children}</div>
      </div>
    )
  }

  return (
    <div
      className={cn('overflow-hidden', borderClasses(borderType), className)}
      style={{ borderColor, color: borderStyle.color }}
    >
      <div
        className="border-b px-2 py-0.5 text-xs"
        style={{ ...titleStyle, borderColor }}
      >
        {title}
      </div>
      <div className="p-2 text-sm leading-relaxed">{children}</div>
    </div>
  )
}
