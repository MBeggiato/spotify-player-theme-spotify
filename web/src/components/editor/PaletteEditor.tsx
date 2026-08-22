import {
  EditorField,
  EditorInput,
  editorColorInputClass,
} from '@/components/editor/EditorField'
import type { PaletteKey } from '@/lib/theme/types'
import { cn } from '@/lib/utils'
import { useThemeStore } from '@/store/themeStore'
import { useState } from 'react'

const PALETTE_LABELS: Record<PaletteKey, string> = {
  background: 'Background',
  foreground: 'Foreground',
  black: 'Black',
  red: 'Red',
  green: 'Green',
  yellow: 'Yellow',
  blue: 'Blue',
  magenta: 'Magenta',
  cyan: 'Cyan',
  white: 'White',
  bright_black: 'Bright black',
  bright_red: 'Bright red',
  bright_green: 'Bright green',
  bright_yellow: 'Bright yellow',
  bright_blue: 'Bright blue',
  bright_magenta: 'Bright magenta',
  bright_cyan: 'Bright cyan',
  bright_white: 'Bright white',
}

const BASE_KEYS: PaletteKey[] = ['background', 'foreground']
const STANDARD_KEYS: PaletteKey[] = ['black', 'red', 'green', 'yellow', 'blue', 'magenta', 'cyan', 'white']
const BRIGHT_KEYS: PaletteKey[] = [
  'bright_black',
  'bright_red',
  'bright_green',
  'bright_yellow',
  'bright_blue',
  'bright_magenta',
  'bright_cyan',
  'bright_white',
]

function PaletteRow({ paletteKey }: { paletteKey: PaletteKey }) {
  const theme = useThemeStore((s) => s.theme)
  const setPaletteColor = useThemeStore((s) => s.setPaletteColor)
  const inputId = `palette-${paletteKey}`

  return (
    <EditorField label={PALETTE_LABELS[paletteKey]} htmlFor={inputId}>
      <div className="flex items-center gap-2">
        <input
          type="color"
          value={theme.palette[paletteKey]}
          onChange={(e) => setPaletteColor(paletteKey, e.target.value)}
          className={editorColorInputClass}
          aria-label={`${PALETTE_LABELS[paletteKey]} color picker`}
        />
        <EditorInput
          id={inputId}
          mono
          value={theme.palette[paletteKey]}
          onChange={(e) => setPaletteColor(paletteKey, e.target.value)}
          spellCheck={false}
        />
      </div>
    </EditorField>
  )
}

function SwatchGrid({
  keys,
  activeKey,
  onSelect,
}: {
  keys: PaletteKey[]
  activeKey: PaletteKey
  onSelect: (key: PaletteKey) => void
}) {
  const theme = useThemeStore((s) => s.theme)
  const setPaletteColor = useThemeStore((s) => s.setPaletteColor)

  return (
    <div className="grid grid-cols-4 gap-2">
      {keys.map((key) => (
        <label
          key={key}
          className={cn(
            'relative flex min-w-0 cursor-pointer flex-col items-stretch gap-1 rounded-[var(--radius-md)] p-1',
            activeKey === key && 'ring-2 ring-[var(--color-accent-bright)]',
          )}
        >
          <input
            type="color"
            value={theme.palette[key]}
            onChange={(e) => setPaletteColor(key, e.target.value)}
            onFocus={() => onSelect(key)}
            onClick={() => onSelect(key)}
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
            aria-label={PALETTE_LABELS[key]}
            title={`${PALETTE_LABELS[key]} ${theme.palette[key]}`}
          />
          <span
            className="block h-8 w-full rounded-[var(--radius-sm)] border border-[var(--color-border-strong)]"
            style={{ backgroundColor: theme.palette[key] }}
            aria-hidden
          />
          <span className="truncate text-center text-xs text-[var(--color-text-secondary)]">
            {PALETTE_LABELS[key].replace('Bright ', 'B. ')}
          </span>
        </label>
      ))}
    </div>
  )
}

export function PaletteEditor() {
  const theme = useThemeStore((s) => s.theme)
  const setPaletteColor = useThemeStore((s) => s.setPaletteColor)
  const [activeKey, setActiveKey] = useState<PaletteKey>('green')
  const hexId = `palette-hex-${activeKey}`

  return (
    <div className="space-y-5">
      <div>
        <h3 className="mb-3 text-xs font-semibold text-[var(--color-text-muted)]">Base</h3>
        <div className="space-y-3">
          {BASE_KEYS.map((key) => (
            <PaletteRow key={key} paletteKey={key} />
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-3 text-xs font-semibold text-[var(--color-text-muted)]">Standard</h3>
        <SwatchGrid keys={STANDARD_KEYS} activeKey={activeKey} onSelect={setActiveKey} />
      </div>

      <div>
        <h3 className="mb-3 text-xs font-semibold text-[var(--color-text-muted)]">Bright</h3>
        <SwatchGrid keys={BRIGHT_KEYS} activeKey={activeKey} onSelect={setActiveKey} />
      </div>

      <EditorField label={`${PALETTE_LABELS[activeKey]} hex`} htmlFor={hexId}>
        <EditorInput
          id={hexId}
          mono
          value={theme.palette[activeKey]}
          onChange={(e) => setPaletteColor(activeKey, e.target.value)}
          spellCheck={false}
        />
      </EditorField>
    </div>
  )
}
