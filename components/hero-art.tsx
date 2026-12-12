'use client'

import { motion, useReducedMotion } from 'framer-motion'
import Image from 'next/image'

const floatTransition = { duration: 6, repeat: Infinity, ease: 'easeInOut' } as const

export function HeroArt() {
  const shouldReduceMotion = useReducedMotion()
  const floatAnimation = shouldReduceMotion ? undefined : { y: [0, -14, 0] }

  return (
    <div className="relative mx-auto h-[min(600px,135vw)] min-h-[420px] w-full max-w-md">
      <div aria-hidden className="arch absolute inset-0 border border-umber" />
      <div aria-hidden className="arch absolute inset-4 border border-hairline" />

      <div className="arch absolute inset-8 overflow-hidden">
        <Image
          src="/images/hero.webp"
          alt="Candlelit event room with pillar candles and a cluster of balloons"
          fill
          loading="lazy"
          sizes="(min-width: 1024px) 420px, 90vw"
          className="object-cover"
        />
      </div>

      <motion.span
        aria-hidden
        animate={floatAnimation}
        transition={floatTransition}
        className="absolute top-[12%] left-[8%] block size-14 rounded-full bg-rose"
      />
      <motion.span
        aria-hidden
        animate={floatAnimation}
        transition={floatTransition}
        className="absolute top-[22%] right-[8%] block size-10 rounded-full bg-champagne"
      />
    </div>
  )
}
