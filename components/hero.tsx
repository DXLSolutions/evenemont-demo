import { HeroArt } from '@/components/hero-art'
import { Reveal } from '@/components/reveal'
import { SparkleIcon } from '@/components/sparkle-icon'
import { heroContent } from '@/lib/content'

export function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-screen items-center overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_30%_45%,rgba(217,183,126,0.14),transparent_60%)]"
      />

      <div className="mx-auto grid w-full max-w-[1328px] items-center gap-16 px-6 py-24 md:px-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="flex items-center gap-3 text-[12px] uppercase tracking-[0.3em] text-champagne">
            {heroContent.label}
            <SparkleIcon className="sparkle-glint h-3 w-3 shrink-0 text-foil" />
          </p>

          <h1 className="relative mt-6 font-serif text-[clamp(72px,10vw,168px)] leading-[0.84] tracking-[-0.03em] text-ink">
            <SparkleIcon className="sparkle-glint absolute -top-4 right-2 h-10 w-10 text-foil md:h-14 md:w-14" />
            <span className="hero-line block">{heroContent.headlineLead}</span>
            <em className="hero-line hero-line-delayed block">
              <span className="foil-text">{heroContent.headlineAccent}</span>
            </em>
          </h1>

          <Reveal delay={0.3}>
            <p className="mt-10 max-w-[460px] text-lg leading-relaxed text-body">
              {heroContent.body}
            </p>
          </Reveal>

          <Reveal delay={0.4}>
            <div className="mt-12 flex flex-wrap gap-4">
              <a
                href="#booking"
                className="rounded-full bg-champagne px-7 py-4 text-[12px] uppercase tracking-[0.2em] text-page transition-colors duration-300 hover:bg-ink"
              >
                {heroContent.primaryCta}
              </a>
              <a
                href="#occasions"
                className="border border-umber px-7 py-4 text-[12px] uppercase tracking-[0.2em] text-ink transition-colors duration-300 hover:border-champagne hover:text-champagne"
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
