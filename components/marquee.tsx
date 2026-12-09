import { marqueeItems } from '@/lib/content'

const loopItems = [...marqueeItems, ...marqueeItems]

export function Marquee() {
  return (
    <section aria-label="Occasions we style" className="overflow-hidden border-y border-hairline py-6">
      <ul className="marquee-track flex w-max">
        {loopItems.map((item, index) => (
          <li
            key={`${item}-${index}`}
            aria-hidden={index >= marqueeItems.length || undefined}
            className="flex items-center gap-10 pr-10 font-serif text-[40px] italic leading-none whitespace-nowrap text-muted"
          >
            <span>{item}</span>
            <span aria-hidden>·</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
