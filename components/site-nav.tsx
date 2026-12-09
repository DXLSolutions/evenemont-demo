'use client'

import { useEffect, useState } from 'react'
import { Wordmark } from '@/components/wordmark'
import { navLinks } from '@/lib/content'

const SCROLL_THRESHOLD_PX = 40

export function SiteNav() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const syncScrollState = () => setIsScrolled(window.scrollY > SCROLL_THRESHOLD_PX)
    syncScrollState()
    window.addEventListener('scroll', syncScrollState, { passive: true })
    return () => window.removeEventListener('scroll', syncScrollState)
  }, [])

  useEffect(() => {
    if (!isMenuOpen) return

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMenuOpen(false)
    }
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [isMenuOpen])

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <>
      <header
        className={`sticky top-0 z-50 border-b transition-[background-color,border-color] duration-300 ${
          isScrolled ? 'border-hairline bg-page/80 backdrop-blur-md' : 'border-transparent'
        }`}
      >
        <nav
          aria-label="Primary"
          className="mx-auto flex max-w-[1328px] items-center justify-between px-6 py-6 md:px-14"
        >
          <a href="#top" aria-label="Evenemont home" onClick={closeMenu}>
            <Wordmark />
          </a>

          <div className="flex items-center gap-10">
            <ul className="hidden items-center gap-10 text-[13px] uppercase tracking-[0.18em] text-body md:flex">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors duration-300 hover:text-ink">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <a
              href="#booking"
              className="hidden border border-champagne px-5 py-3 text-[13px] uppercase tracking-[0.18em] text-champagne transition-colors duration-300 hover:bg-champagne hover:text-page md:inline-block"
            >
              Book a Date
            </a>

            <button
              type="button"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setIsMenuOpen((open) => !open)}
              className="flex size-11 items-center justify-center text-ink md:hidden"
            >
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                className="size-6"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.25}
              >
                {isMenuOpen ? <path d="M5 5l14 14M19 5L5 19" /> : <path d="M3 8h18M3 16h18" />}
              </svg>
            </button>
          </div>
        </nav>
      </header>

      {isMenuOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-40 flex flex-col bg-page px-6 pt-32 pb-12 md:hidden"
        >
          <ul className="flex flex-col gap-8 font-serif text-[40px] italic leading-none text-ink">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={closeMenu}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#booking"
            onClick={closeMenu}
            className="mt-auto self-start border border-champagne px-6 py-4 text-[13px] uppercase tracking-[0.18em] text-champagne"
          >
            Book a Date
          </a>
        </div>
      )}
    </>
  )
}
