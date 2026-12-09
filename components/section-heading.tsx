import type { ReactNode } from 'react'

type SectionHeadingProps = {
  eyebrow: string
  title: ReactNode
  id?: string
  tone?: 'dark' | 'light'
}

const toneClasses = {
  dark: { eyebrow: 'text-champagne', title: 'text-ink' },
  light: { eyebrow: 'text-umber', title: 'text-page' },
}

export function SectionHeading({ eyebrow, title, id, tone = 'dark' }: SectionHeadingProps) {
  const classes = toneClasses[tone]

  return (
    <div className="max-w-3xl">
      <p className={`text-[12px] uppercase tracking-[0.24em] ${classes.eyebrow}`}>{eyebrow}</p>
      <h2
        id={id}
        className={`mt-4 font-serif text-6xl leading-[0.86] tracking-[-0.03em] md:text-8xl ${classes.title}`}
      >
        {title}
      </h2>
    </div>
  )
}
