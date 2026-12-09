'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { navLinks } from '@/lib/content'

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const close = () => setOpen(false)

  const menuVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1], staggerChildren: 0.06, delayChildren: 0.08 },
    },
    exit: { opacity: 0, transition: { duration: 0.25, ease: [0.4, 0, 1, 1] } },
  } as const

  const linkVariants = {
    hidden: { y: reduceMotion ? 0 : 40, opacity: 0 },
    show: { y: 0, opacity: 1, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
    exit: { y: reduceMotion ? 0 : 20, opacity: 0, transition: { duration: 0.2 } },
  } as const

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-[background-color,backdrop-filter,border-color] duration-300 ${
          scrolled ? 'border-b hairline bg-cream/80 backdrop-blur-md' : 'border-b border-transparent bg-cream/0'
        }`}
      >
        <nav
          aria-label="Primary"
          className="mx-auto grid max-w-[1600px] grid-cols-[1fr_auto_1fr] items-center gap-3 px-5 py-5 md:px-10 md:py-6"
        >
          <div className="justify-self-start">
            <button
              type="button"
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => setOpen((v) => !v)}
              className="group flex items-center gap-3 text-[12px] uppercase tracking-[0.22em] text-cocoa transition-colors duration-300 hover:text-cherry"
            >
              <span className="relative flex h-3 w-5 flex-col justify-between" aria-hidden>
                <span className={`block h-px w-full bg-current transition-transform duration-300 ${open ? 'translate-y-[5px] rotate-45' : ''}`} />
                <span className={`block h-px w-full bg-current transition-transform duration-300 ${open ? '-translate-y-[6px] -rotate-45' : ''}`} />
              </span>
              <span className="hidden sm:inline">{open ? 'Close' : 'Menu'}</span>
            </button>
          </div>

          <a
            href="#top"
            aria-label="Evenemont home"
            onClick={close}
            className="justify-self-center font-serif text-[28px] italic leading-none tracking-[-0.02em] text-cocoa transition-colors duration-300 hover:text-cherry"
          >
            evenemont
          </a>

          <div className="justify-self-end">
            <a
              href="#book"
              className="inline-flex items-center rounded-full border border-cocoa px-4 py-2.5 text-[10px] uppercase tracking-[0.16em] text-cocoa transition-colors duration-300 hover:border-cherry hover:bg-cherry hover:text-cream sm:px-5 sm:text-[11px] sm:tracking-[0.2em]"
            >
              Book
            </a>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="site-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-40 flex flex-col bg-blush px-6 pt-28 pb-10 md:px-14"
            variants={menuVariants}
            initial="hidden"
            animate="show"
            exit="exit"
          >
            <div className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col justify-center">
              <p className="mb-8 text-[11px] uppercase tracking-[0.28em] text-muted">
                Evenemont / Karachi
              </p>
              <ul className="flex flex-col">
                {navLinks.map((link, i) => (
                  <li key={link.href} className="border-b hairline">
                    <motion.a
                      variants={linkVariants}
                      href={link.href}
                      onClick={close}
                      className="group flex items-baseline gap-5 py-4 md:py-5"
                    >
                      <span className="font-sans text-[11px] tracking-[0.2em] text-muted">
                        0{i + 1}
                      </span>
                      <span className="font-serif text-[clamp(40px,8vw,112px)] leading-[0.9] tracking-[-0.03em] text-cocoa transition-colors duration-300 group-hover:text-cherry">
                        {link.label}
                      </span>
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>

            <motion.div
              variants={linkVariants}
              className="mx-auto flex w-full max-w-[1600px] items-end justify-between gap-6 pt-8 text-[12px] tracking-[0.06em] text-muted"
            >
              <span>Room styling for people who feel things.</span>
              <a
                href="https://instagram.com/evenemont"
                target="_blank"
                rel="noreferrer"
                className="uppercase tracking-[0.18em] transition-colors duration-300 hover:text-cherry"
              >
                Instagram
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
