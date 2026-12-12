import { HeroArt } from '@/components/hero-art'
import { Reveal } from '@/components/reveal'
import { SparkleIcon } from '@/components/sparkle-icon'
import { heroContent } from '@/lib/content'

export function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-screen items-center overflow-x-clip">
      <div aria-hidden className="hero-glow pointer-events-none absolute inset-0 -z-10" />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-5 py-20 sm:px-6 md:px-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <h1 className="display-heading relative font-serif text-[clamp(4rem,11vw,10.5rem)] leading-[0.82] tracking-[-0.04em] text-ink">
            <SparkleIcon className="sparkle-glint absolute -top-4 right-2 h-10 w-10 text-foil md:h-14 md:w-14" />
            <span className="hero-line block">{heroContent.headlineLead}</span>
            <span className="hero-line hero-line-delayed block">
              <span className="foil-text">{heroContent.headlineAccent}</span>
            </span>
          </h1>

          <Reveal delay={0.3}>
            <p className="mt-10 max-w-[460px] text-lg leading-relaxed text-body">
              {heroContent.body}
            </p>
          </Reveal>

          <Reveal delay={0.4}>
            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href="#booking"
                className="rounded-full bg-champagne px-6 py-4 text-sm text-page transition-colors duration-300 hover:bg-ink"
              >
                {heroContent.primaryCta}
              </a>
              <a
                href="#occasions"
                className="border border-umber px-6 py-4 text-sm text-ink transition-colors duration-300 hover:border-champagne hover:text-champagne"
              >
                {heroContent.secondaryCta}
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.2}>
          <HeroArt />
        </Reveal>
      </div>
    </section>
  )
}
