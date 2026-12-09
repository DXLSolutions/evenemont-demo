'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { marqueeItems } from '@/lib/content'

const loopItems = [...marqueeItems, ...marqueeItems]

export function Marquee() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section aria-label="Occasions we style" className="overflow-hidden border-y border-hairline py-6">
      <motion.ul
        className="flex w-max"
        animate={shouldReduceMotion ? undefined : { x: ['0%', '-50%'] }}
        transition={{ duration: 36, ease: 'linear', repeat: Infinity }}
      >
        {loopItems.map((item, index) => (
          <li
            key={`${item}-${index}`}
            aria-hidden={index >= marqueeItems.length || undefined}
            className="flex items-center gap-10 pr-10 font-serif text-3xl italic text-ink md:text-4xl"
          >
            <span>{item}</span>
            <span aria-hidden className="text-champagne">
              ·
            </span>
          </li>
        ))}
      </motion.ul>
    </section>
  )
}
