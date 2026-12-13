import Image from "next/image";
import { heroContent, lookbookItems, vibeBuilder } from "@/lib/content";
import { PaletteStrip } from "@/components/palette-strip";

const FAN = [-26, -13, 0, 13, 26];

/** Stage: the question on five columns, the signature room as a matted print on seven. */
export function Hero() {
  const print = lookbookItems[0];
  return (
    <section id="top" aria-labelledby="hero-title" className="relative">
      <div className="container grid items-center gap-x-[var(--space-3xl)] gap-y-[var(--space-2xl)] pb-[var(--space-2xl)] pt-[var(--space-xl)] lg:min-h-[calc(100svh-8.5rem)] lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:pb-[var(--space-3xl)]">
        <div>
          <h1 id="hero-title" aria-label={`${heroContent.lineOne} ${heroContent.lineTwo}`} className="max-w-none text-[length:var(--text-display)] leading-[1.0] tracking-[-0.03em]">
            {[heroContent.lineOne, heroContent.lineTwo].map((line, i) => (
              <span key={line} aria-hidden className="hero-line block overflow-hidden pb-[0.06em]">
                <span className="block" style={{ "--i": i } as React.CSSProperties}>
                  {line}
                </span>
              </span>
            ))}
          </h1>
          <p className="hero-fade lead mt-[var(--space-lg)] max-w-[30ch] text-ink-2" style={{ "--i": 0 } as React.CSSProperties}>
            {heroContent.body}
          </p>
          <div className="hero-fade mt-[var(--space-xl)] flex flex-wrap items-center gap-[var(--space-sm)]" style={{ "--i": 1 } as React.CSSProperties}>
            <a href={heroContent.primaryCta.href} className="btn btn-primary">
              {heroContent.primaryCta.label}
            </a>
            <a href={heroContent.secondaryCta.href} className="btn btn-line">
              {heroContent.secondaryCta.label}
            </a>
          </div>
        </div>

        <div className="relative ml-auto w-full max-w-[17.5rem] sm:mx-auto sm:max-w-[28rem] lg:mr-0 lg:max-w-[30rem]">
          <figure className="hero-print stock p-[var(--space-sm)] sm:p-[var(--space-md)]">
            <div className="relative aspect-[4/5] overflow-hidden bg-paper-3">
              <Image
                src={heroContent.image}
                alt={heroContent.imageAlt}
                fill
                priority
                sizes="(min-width: 1024px) 480px, (min-width: 640px) 448px, 90vw"
                className="hero-photo object-cover object-[45%_center]"
              />
            </div>
            <figcaption className="flex items-baseline justify-between gap-[var(--space-md)] pb-[var(--space-2xs)] pt-[var(--space-sm)] text-sm">
              <span className="text-ink">{print.caption}</span>
              <span className="text-pencil">{print.place}</span>
            </figcaption>
          </figure>

          {/* Five palettes, fanned from a rivet */}
          <div aria-hidden className="absolute -left-3 bottom-14 h-[8rem] w-[1.75rem] sm:-left-14 sm:bottom-10 sm:h-[13.5rem] sm:w-[2.6rem] lg:-left-24 lg:bottom-16">
            {vibeBuilder.palettes.map((p, i) => (
              <span
                key={p.name}
                className="fan-strip absolute inset-0 origin-bottom"
                style={{ "--r": `${FAN[i]}deg`, "--i": i, "--stain-len": "62%" } as React.CSSProperties}
              >
                <span className="block h-full w-full transition-transform duration-200 ease-[var(--ease-out)] hover:-translate-y-3">
                  <PaletteStrip name={p.name} base={p.base} accent={p.accent} showName={false} />
                </span>
              </span>
            ))}
            <span className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full border border-gold bg-champagne" />
          </div>
        </div>
      </div>
    </section>
  );
}
