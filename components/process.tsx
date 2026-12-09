import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { processSteps } from '@/lib/content'

export function Process() {
  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="mx-auto max-w-7xl px-6 pb-24 md:px-10 md:pb-36"
    >
      <SectionHeading
        id="process-title"
        eyebrow="The process"
        title={
          <>
            From first <em className="text-champagne">message</em> to the last candle.
          </>
        }
      />

      <ol className="mt-20 grid gap-x-8 gap-y-16 md:grid-cols-2 lg:grid-cols-4">
        {processSteps.map((step, index) => (
          <li key={step.numeral} className="h-full">
            <Reveal delay={index * 0.08} className="h-full">
              <div className="h-full border-t border-hairline pt-8">
                <span
                  aria-hidden
                  className="block font-serif text-[clamp(5rem,11vw,8.5rem)] leading-none italic text-champagne"
                >
                  {step.numeral}
                </span>
                <h3 className="mt-6 font-serif text-3xl leading-tight text-ink">{step.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-body">{step.line}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  )
}
