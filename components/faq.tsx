import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { faqs } from '@/lib/content'

export function Faq() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="mx-auto max-w-4xl px-6 py-32 md:px-10 md:py-48"
    >
      <SectionHeading
        id="faq-title"
        eyebrow="Questions"
        title={
          <>
            Before you <em className="text-rose">ask</em>.
          </>
        }
      />

      <div className="mt-16 divide-y divide-hairline border-y border-hairline">
        {faqs.map((faq, index) => (
          <Reveal key={faq.question} delay={index * 0.05}>
            <details className="group py-7">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-8 font-serif text-4xl leading-[1.05] tracking-[-0.01em] text-ink [&::-webkit-details-marker]:hidden">
                {faq.question}
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 shrink-0 items-center justify-center border border-umber text-champagne transition-transform duration-500 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-body">{faq.answer}</p>
            </details>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
