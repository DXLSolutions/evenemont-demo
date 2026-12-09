import Image from 'next/image'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { occasions } from '@/lib/content'

export function Occasions() {
  return (
    <section
      id="occasions"
      aria-labelledby="occasions-title"
      className="mx-auto max-w-7xl px-6 py-32 md:px-10 md:py-48"
    >
      <SectionHeading
        id="occasions-title"
        eyebrow="The occasions"
        title={
          <>
            Four moments, <em className="text-champagne">dressed</em> with care.
          </>
        }
      />

      <ul className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {occasions.map((occasion, index) => (
          <li key={occasion.title}>
            <Reveal delay={index * 0.08} className="h-full">
              <article className="flex h-full flex-col border border-umber p-4">
                <div className="arch relative aspect-[3/4] overflow-hidden border border-hairline">
                  <Image
                    src={occasion.image}
                    alt={occasion.alt}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 90vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-3 pt-6">
                  <h3 className="font-serif text-4xl leading-[0.95] tracking-[-0.02em] text-ink">{occasion.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-body">{occasion.line}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {occasion.tags.map((tag) => (
                      <li
                        key={tag}
                        className="border border-umber px-3 py-1.5 text-[11px] uppercase tracking-[0.16em] text-body"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  )
}
