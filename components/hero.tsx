'use client'

import Image from 'next/image'
import { useRef } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion'
import { heroContent, polaroids } from '@/lib/content'

function RotatingBadge() {
  const reduceMotion = useReducedMotion()
  const text = 'BIRTHDAYS • DATE NIGHTS • SURPRISES • '
  const chars = text.split('')
  const radius = 54
  const size = 160
  const center = size / 2

  return (
    <div
      className="relative h-[140px] w-[140px] shrink-0 md:h-[160px] md:w-[160px]"
      aria-label="Birthdays, date nights, surprises"
    >
      <div className="absolute inset-0 rounded-full bg-cherry" />
      <div className={`absolute inset-0 ${reduceMotion ? '' : 'spin-slow'}`} aria-hidden>
        <svg viewBox={`0 0 ${size} ${size}`} className="h-full w-full">
          <defs>
            <path
              id="badge-circle"
              d={`M ${center}, ${center} m -${radius}, 0 a ${radius},${radius} 0 1,1 ${radius * 2},0 a ${radius},${radius} 0 1,1 -${radius * 2},0`}
            />
          </defs>
          <text
            fill="#F7F1EA"
            fontSize="12.5"
            letterSpacing="3.2"
            style={{ fontFamily: 'var(--font-hanken-grotesk), sans-serif' }}
          >
            <textPath href="#badge-circle">{chars.join('')}</textPath>
          </text>
        </svg>
      </div>
      <div className="absolute inset-0 flex items-center justify-center text-cream" aria-hidden>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0l2.9 8.1L23 11l-8.1 2.9L12 22l-2.9-8.1L1 11l8.1-2.9L12 0z" />
        </svg>
      </div>
    </div>
  )
}

type PolaroidProps = {
  src: string
  alt: string
  caption: string
  rotation: number
  className: string
  aspect: string
  index: number
  parallaxX: ReturnType<typeof useSpring>
  parallaxY: ReturnType<typeof useSpring>
  reduceMotion: boolean
}

function PolaroidCard({
  src,
  alt,
  caption,
  rotation,
  className,
  aspect,
  index,
  parallaxX,
  parallaxY,
  reduceMotion,
}: PolaroidProps) {
  const depth = 6 + index * 4
  const x = useTransform(parallaxX, (v) => v * depth)
  const y = useTransform(parallaxY, (v) => v * depth)

  return (
    <motion.div
      className={`absolute ${className} z-[2]`}
      style={{ x: reduceMotion ? 0 : x, y: reduceMotion ? 0 : y }}
      initial={reduceMotion ? false : { opacity: 0, y: 30, rotate: rotation - 4 }}
      animate={{ opacity: 1, y: 0, rotate: rotation }}
      transition={{ duration: 0.9, delay: 0.45 + index * 0.12, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        animate={reduceMotion ? undefined : { y: [0, -8 - index * 2, 0] }}
        transition={
          reduceMotion
            ? undefined
            : { duration: 4.5 + index * 0.8, repeat: Infinity, ease: 'easeInOut', delay: index * 0.4 }
        }
        className="bg-[#FCFAF7] p-2 pb-0 shadow-none"
        style={{ border: '1px solid rgba(43,27,24,0.15)' }}
      >
        <div className={`relative ${aspect} overflow-hidden bg-blush/30`}>
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(min-width: 1024px) 22vw, 40vw"
            className="object-cover"
            priority={index === 0}
          />
        </div>
        <p className="px-1 py-3 font-script text-[22px] leading-none text-muted md:text-[26px]">
          {caption}
        </p>
      </motion.div>
    </motion.div>
  )
}

function RevealLine({
  children,
  delay,
  className,
  reduceMotion,
}: {
  children: React.ReactNode
  delay: number
  className?: string
  reduceMotion: boolean
}) {
  return (
    <span className={`block overflow-hidden ${className ?? ''}`}>
      <motion.span
        className="block"
        initial={reduceMotion ? false : { y: '110%' }}
        animate={{ y: '0%' }}
        transition={{ duration: 0.95, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.span>
    </span>
  )
}

export function Hero() {
  const reduceMotion = useReducedMotion() ?? false
  const sectionRef = useRef<HTMLElement>(null)

  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const parallaxX = useSpring(mx, { stiffness: 60, damping: 20, mass: 0.6 })
  const parallaxY = useSpring(my, { stiffness: 60, damping: 20, mass: 0.6 })

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reduceMotion) return
    const rect = sectionRef.current?.getBoundingClientRect()
    if (!rect) return
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    mx.set(nx)
    my.set(ny)
  }

  const handleMouseLeave = () => {
    mx.set(0)
    my.set(0)
  }

  return (
    <section
      ref={sectionRef}
      id="top"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden bg-cream px-5 pt-8 pb-14 md:px-10 md:pt-12 md:pb-24"
    >
      <div className="mx-auto flex max-w-[1600px] items-start justify-between gap-6">
        <motion.p
          className="pt-2 text-[11px] uppercase tracking-[0.28em] text-muted"
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <span className="mr-3 inline-block h-[5px] w-[5px] translate-y-[-2px] rounded-full bg-cherry align-middle" aria-hidden />
          {heroContent.kicker}
        </motion.p>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="hidden sm:block"
        >
          <RotatingBadge />
        </motion.div>
      </div>

      <div className="relative mx-auto mt-6 max-w-[1600px] md:mt-2">
        <div className="pointer-events-none absolute inset-0 hidden md:block" aria-hidden={false}>
          {polaroids.map((p, i) => (
            <div key={p.caption} className="pointer-events-auto contents">
              <PolaroidCard
                {...p}
                index={i}
                parallaxX={parallaxX}
                parallaxY={parallaxY}
                reduceMotion={reduceMotion}
              />
            </div>
          ))}
        </div>

        <div className="relative z-10 mx-auto max-w-[1400px] py-6 md:py-16 md:pb-24">
          <h1 className="font-serif text-[clamp(52px,13.2vw,240px)] leading-[0.82] tracking-[-0.05em] text-cocoa">
            <RevealLine delay={0.05} className="pl-0 md:pl-[8%]" reduceMotion={reduceMotion}>
              {heroContent.headline.line1}
            </RevealLine>
            <RevealLine delay={0.15} className="pl-[2%] md:pl-[12%]" reduceMotion={reduceMotion}>
              <span>
                {heroContent.headline.line2.before}
                <span className="italic text-cherry">{heroContent.headline.line2.accent}</span>
              </span>
            </RevealLine>
            <RevealLine delay={0.25} className="pl-0 md:pl-[2%]" reduceMotion={reduceMotion}>
              <span className="text-[0.78em]">{heroContent.headline.line3}</span>
            </RevealLine>
          </h1>
        </div>

        <div className="relative z-10 mt-4 grid grid-cols-12 gap-3 md:hidden">
          <motion.div
            className="col-span-7 col-start-1"
            style={{ rotate: -5 }}
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            <div className="bg-[#FCFAF7] p-2 pb-0" style={{ border: '1px solid rgba(43,27,24,0.15)' }}>
              <div className="relative aspect-[4/5] overflow-hidden bg-blush/30">
                <Image src={polaroids[0].src} alt={polaroids[0].alt} fill sizes="55vw" className="object-cover" priority />
              </div>
              <p className="px-1 py-2 font-script text-[20px] leading-none text-muted">{polaroids[0].caption}</p>
            </div>
          </motion.div>
          <motion.div
            className="col-span-6 col-start-7 -mt-10"
            style={{ rotate: 4 }}
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.52 }}
          >
            <div className="bg-[#FCFAF7] p-2 pb-0" style={{ border: '1px solid rgba(43,27,24,0.15)' }}>
              <div className="relative aspect-[4/5] overflow-hidden bg-blush/30">
                <Image src={polaroids[1].src} alt={polaroids[1].alt} fill sizes="45vw" className="object-cover" />
              </div>
              <p className="px-1 py-2 font-script text-[20px] leading-none text-muted">{polaroids[1].caption}</p>
            </div>
          </motion.div>
          <motion.div
            className="col-span-6 col-start-3 -mt-6"
            style={{ rotate: -2 }}
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.64 }}
          >
            <div className="bg-[#FCFAF7] p-2 pb-0" style={{ border: '1px solid rgba(43,27,24,0.15)' }}>
              <div className="relative aspect-[4/5] overflow-hidden bg-blush/30">
                <Image src={polaroids[2].src} alt={polaroids[2].alt} fill sizes="45vw" className="object-cover" />
              </div>
              <p className="px-1 py-2 font-script text-[20px] leading-none text-muted">{polaroids[2].caption}</p>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="mx-auto mt-14 grid max-w-[1600px] grid-cols-1 items-end gap-10 md:mt-16 md:grid-cols-[minmax(0,440px)_1fr_auto] md:gap-8">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
        >
          <p className="max-w-[440px] text-[16px] leading-[1.9] text-muted">
            {heroContent.body}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
            <a
              href={heroContent.primaryCta.href}
              className="inline-flex items-center bg-cocoa px-7 py-4 text-[11px] uppercase tracking-[0.22em] text-cream transition-colors duration-300 hover:bg-cherry"
            >
              {heroContent.primaryCta.label}
            </a>
            <a
              href={heroContent.secondaryCta.href}
              className="group inline-flex items-center gap-2 text-[13px] tracking-[0.01em] text-cocoa transition-colors duration-300 hover:text-cherry"
            >
              <span className="border-b border-cocoa/30 pb-0.5 transition-colors duration-300 group-hover:border-cherry">
                {heroContent.secondaryCta.label}
              </span>
              <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                &rarr;
              </span>
            </a>
          </div>
        </motion.div>

        <div className="hidden md:block" />

        <motion.div
          className="flex items-center gap-4 md:flex-col md:items-end md:gap-5"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.9 }}
        >
          <span className="text-[10px] uppercase tracking-[0.28em] text-muted">
            {heroContent.scrollLabel}
          </span>
          <span className="relative block h-12 w-px overflow-hidden bg-cocoa/10" aria-hidden>
            <span className="scroll-line absolute inset-0 block w-full bg-cocoa/50" />
          </span>
        </motion.div>
      </div>

      <div className="mt-10 flex justify-end sm:hidden">
        <RotatingBadge />
      </div>
    </section>
  )
}
