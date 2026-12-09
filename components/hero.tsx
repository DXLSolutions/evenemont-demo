import { HeroArt } from '@/components/hero-art'
import { Reveal } from '@/components/reveal'

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_72%_34%,rgba(217,183,126,0.18),transparent_58%)]"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 pt-16 pb-24 md:px-10 md:pt-24 md:pb-36 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <Reveal>
            <p className="text-[12px] uppercase tracking-[0.24em] text-champagne">
              Event room styling
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <h1 className="mt-6 font-serif text-[clamp(3.75rem,10vw,9rem)] leading-[0.9] tracking-[-0.02em] text-ink">
              Rooms that
              <br />
              <em className="text-champagne">remember.</em>
            </h1>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-10 max-w-xl text-base leading-relaxed text-body md:text-lg">
              Candlelight, florals and balloon arches, styled for the moments you will want to
              keep. We dress birthdays, date nights, anniversaries and proposals from first sketch
              to final toast.
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="mt-12 flex flex-wrap gap-4">
              <a
                href="#booking"
                className="bg-champagne px-7 py-4 text-[12px] uppercase tracking-[0.2em] text-page transition-colors duration-300 hover:bg-ink"
              >
                Plan my moment
              </a>
              <a
                href="#occasions"
                className="border border-hairline px-7 py-4 text-[12px] uppercase tracking-[0.2em] text-ink transition-colors duration-300 hover:border-champagne hover:text-champagne"
              >
                See the rooms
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
