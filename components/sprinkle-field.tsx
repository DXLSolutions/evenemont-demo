import type { CSSProperties } from 'react'

const SPRINKLE_COUNT = 28

const SPRINKLE_COLORS = [
  'var(--color-rose)',
  'var(--color-champagne)',
  'var(--color-foil)',
  'var(--color-ink)',
]

export function SprinkleField() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-10 overflow-hidden">
      {Array.from({ length: SPRINKLE_COUNT }, (_, index) => {
        const style = {
          left: `${(index * 37) % 100}%`,
          '--w': `${8 + (index % 4) * 4}px`,
          '--c': SPRINKLE_COLORS[index % SPRINKLE_COLORS.length],
          '--dur': `${9 + (index % 6) * 1.6}s`,
          '--delay': `${-((index * 1.7) % 12)}s`,
          '--drift': `${((index % 5) - 2) * 40}px`,
        } as CSSProperties

        return <span key={index} className="sprinkle" style={style} />
      })}
    </div>
  )
}
