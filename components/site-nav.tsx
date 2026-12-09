import { Wordmark } from '@/components/wordmark'

const navLinks = [
  { label: 'Occasions', href: '#occasions' },
  { label: 'Process', href: '#process' },
  { label: 'Packages', href: '#packages' },
]

export function SiteNav() {
  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-page/90 backdrop-blur">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-5 md:px-10"
      >
        <a href="#top" aria-label="Evenemont home">
          <Wordmark />
        </a>

        <ul className="hidden items-center gap-10 text-[12px] uppercase tracking-[0.2em] text-body md:flex">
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
          className="border border-champagne px-5 py-3 text-[12px] uppercase tracking-[0.2em] text-champagne transition-colors duration-300 hover:bg-champagne hover:text-page"
        >
          Book a Date
        </a>
      </nav>
    </header>
  )
}
