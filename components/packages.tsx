import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { packages } from '@/lib/content'

export function Packages() {
  return (
    <section
      id="packages"
      aria-labelledby="packages-title"
      className="mx-auto max-w-7xl px-6 py-36 md:px-10 md:py-56"
    >
      <SectionHeading
        id="packages-title"
        title={
          <>
            Choose how <span className="text-champagne">much</span> room you need.
          </>
        }
      />

      <ul className="mt-16 grid gap-6 md:grid-cols-3">
        {packages.map((pkg, index) => (
          <li key={pkg.name} className="h-full">
            <Reveal delay={index * 0.08} className="h-full">
              <article
                className={`flex h-full flex-col border p-8 md:p-10 ${
                  pkg.featured ? 'border-champagne' : 'border-umber'
                }`}
              >
                <h3 className="text-sm text-champagne">
                  {pkg.name}
                </h3>
                <p className="mt-5 font-serif text-2xl leading-snug text-ink">{pkg.description}</p>

                <p className="mt-10 font-serif text-4xl leading-tight text-ink">Custom quote</p>
                <p className="mt-3 text-sm text-body">
                  Pricing tailored to your room
                </p>

                <ul className="mt-10 flex-1">
                  {pkg.features.map((feature) => (
                    <li
                      key={feature}
                      className="border-t border-hairline py-4 text-sm leading-relaxed text-body"
                    >
                      {feature}
                    </li>
                  ))}
                </ul>

                <a
                  href="#booking"
                  className={`mt-10 px-6 py-4 text-center text-sm transition-colors duration-300 ${
                    pkg.featured
                      ? 'bg-champagne text-page hover:bg-ink'
                      : 'border border-umber text-ink hover:border-champagne hover:text-champagne'
                  }`}
                >
                  Choose {pkg.name}
                </a>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  )
}
