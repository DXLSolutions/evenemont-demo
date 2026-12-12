'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { SectionHeading } from '@/components/section-heading'
import { lookbook } from '@/lib/content'

type LookbookFrameData = (typeof lookbook)[number]

const frameTilts = [-3, 2, -2, 3, -1]

export function Lookbook() {
  const pinRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLUListElement>(null)
  const [travel, setTravel] = useState(0)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: pinRef, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, [0, 1], [0, -travel])

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const measure = () => setTravel(Math.max(0, track.scrollWidth - window.innerWidth))
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(track)
    return () => observer.disconnect()
  }, [reduceMotion])

  return (
    <section id="lookbook" aria-labelledby="lookbook-title" className="relative">
      <div className="mx-auto max-w-7xl px-6 pt-36 md:px-10 md:pt-56">
        <SectionHeading
          id="lookbook-title"
          title={
            <>
              Every room, <span className="text-rose">tilted</span> just enough.
            </>
          }
        />
      </div>

      {reduceMotion ? (
        <ul className="mt-20 flex gap-8 overflow-x-auto px-6 pb-12 md:px-10">
          {lookbook.map((frame) => (
            <LookbookFrame key={frame.title} frame={frame} tilt={0} />
          ))}
          <LookbookClosing />
        </ul>
      ) : (
        <div ref={pinRef} className="relative mt-20 h-[300vh]">
          <div className="sticky top-0 flex h-screen flex-col justify-center overflow-x-clip">
            <motion.ul
              ref={trackRef}
              style={{ x }}
              className="flex w-max items-center gap-10 px-6 md:gap-16 md:px-10"
            >
              {lookbook.map((frame, index) => (
                <LookbookFrame
                  key={frame.title}
                  frame={frame}
                  tilt={frameTilts[index % frameTilts.length]}
                />
              ))}
              <LookbookClosing />
            </motion.ul>
            <motion.div
              aria-hidden="true"
              style={{ scaleX: scrollYProgress }}
              className="mx-6 mt-12 h-px origin-left bg-champagne md:mx-10"
            />
          </div>
        </div>
      )}
    </section>
  )
}

function LookbookFrame({ frame, tilt }: { frame: LookbookFrameData; tilt: number }) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.li
      initial={{ rotate: tilt }}
      animate={{ rotate: tilt }}
      whileHover={reduceMotion ? undefined : { rotate: 0, scale: 1.04 }}
      transition={{ type: 'spring', stiffness: 180, damping: 16 }}
      className="w-[78vw] shrink-0 md:w-[34vw]"
    >
      <figure className="group">
        <div className="arch relative aspect-3/4 overflow-hidden border border-umber transition-colors duration-500 group-hover:border-champagne">
          <Image
            src={frame.image}
            alt={frame.alt}
            fill
            loading="lazy"
            sizes="(min-width: 768px) 34vw, 78vw"
            className="object-cover"
          />
        </div>
        <figcaption className="mt-6">
          <p className="display-heading font-serif text-5xl leading-[0.95] tracking-[-0.03em] text-ink">{frame.title}</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-body">{frame.caption}</p>
        </figcaption>
      </figure>
    </motion.li>
  )
}

function LookbookClosing() {
  return (
    <li className="flex w-[78vw] min-w-0 shrink-0 flex-col justify-center border border-champagne p-8 md:w-[30vw] md:p-10">
      <p className="display-heading font-serif text-6xl leading-[0.9] tracking-[-0.04em] text-ink">Your room is next.</p>
      <Link
        href="#booking"
        className="mt-10 self-start border-b border-champagne pb-1 text-sm text-champagne"
      >
        Book a date
      </Link>
    </li>
  )
}
