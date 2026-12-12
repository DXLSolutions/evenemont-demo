import type { ReactNode } from 'react'

type SectionHeadingProps = {
  title: ReactNode
  id?: string
  tone?: 'dark' | 'light'
}

const toneClasses = {
  dark: 'text-ink',
  light: 'text-page',
}

export function SectionHeading({ title, id, tone = 'dark' }: SectionHeadingProps) {
  return (
    <div className="max-w-3xl">
      <h2
        id={id}
        className={`display-heading font-serif text-[clamp(3.875rem,10vw,8rem)] leading-[0.8] tracking-[-0.04em] ${toneClasses[tone]}`}
      >
        {title}
      </h2>
    </div>
  )
}
