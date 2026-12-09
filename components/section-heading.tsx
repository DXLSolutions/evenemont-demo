import type { ReactNode } from 'react'

type SectionHeadingProps = {
  eyebrow: string
  title: ReactNode
  id?: string
}

export function SectionHeading({ eyebrow, title, id }: SectionHeadingProps) {
  return (
    <div className="max-w-3xl">
      <p className="text-[12px] uppercase tracking-[0.24em] text-champagne">{eyebrow}</p>
      <h2
        id={id}
        className="mt-4 font-serif text-6xl leading-[0.86] tracking-[-0.03em] text-ink md:text-8xl"
      >
        {title}
      </h2>
    </div>
  )
}
