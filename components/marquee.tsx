'use client'

import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'
import { marqueeItems } from '@/lib/content'

function Star() {
  return (
    <svg
      aria-hidden
      className="mx-6 inline-block h-[0.55em] w-[0.55em] shrink-0 translate-y-[-0.06em] text-cherry"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M12 0l2.9 8.1L23 11l-8.1 2.9L12 22l-2.9-8.1L1 11l8.1-2.9L12 0z" />
    </svg>
  )
}

export function Marquee() {
  const reduceMotion = useReducedMotion()
  const trackRef = useRef<HTMLDivElement>(null)
  const lastY = useRef(0)
  const direction = useRef<'left' | 'right'>('left')

  useEffect(() => {
    if (reduceMotion) return
    lastY.current = window.scrollY

    const onScroll = () => {
      const y = window.scrollY
      const next = y < lastY.current ? 'right' : 'left'
      if (next !== direction.current) {
        direction.current = next
        trackRef.current?.setAttribute('data-direction', next)
      }
      lastY.current = y
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [reduceMotion])

  const items = [...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems]

  return (
    <section aria-label="What we style" className="marquee-band overflow-hidden border-y hairline bg-blush py-5 md:py-7">
      <div ref={trackRef} className="marquee-track items-center" data-direction="left">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center pr-6" aria-hidden={copy === 1}>
            {items.map((item, i) => (
              <span
                key={`${copy}-${item}-${i}`}
                className="inline-flex items-center whitespace-nowrap font-serif text-[42px] italic leading-none tracking-[-0.02em] text-cocoa md:text-[72px]"
              >
                <span>{item}</span>
                <Star />
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
