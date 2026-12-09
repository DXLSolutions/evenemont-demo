import Image from 'next/image'

export function HeroArt() {
  return (
    <div className="relative mx-auto aspect-[4/5] w-full max-w-md">
      <div aria-hidden className="arch absolute inset-0 border border-champagne/40" />

      <div className="arch absolute inset-6 overflow-hidden border border-hairline">
        <Image
          src="/images/hero.png"
          alt="Candlelit event room with pillar candles and a cluster of balloons"
          fill
          priority
          sizes="(min-width: 1024px) 420px, 90vw"
          className="object-cover"
        />
        <div aria-hidden className="absolute inset-0 bg-page/20" />
      </div>

      <div aria-hidden className="absolute bottom-[16%] left-1/2 -translate-x-1/2">
        <span className="absolute -top-14 left-1/2 size-40 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(217,183,126,0.55),transparent_70%)]" />
        <span className="relative block h-6 w-2.5 -translate-x-1/2 rounded-full bg-champagne" />
        <span className="block h-28 w-4 bg-ink/85" />
      </div>

      <span
        aria-hidden
        className="absolute top-[12%] left-[14%] size-14 rounded-full bg-rose/85"
      />
      <span
        aria-hidden
        className="absolute top-[22%] right-[14%] size-10 rounded-full bg-champagne/90"
      />
      <span
        aria-hidden
        className="absolute top-[7%] right-[30%] size-7 rounded-full border border-ink/50 bg-ink/10"
      />
    </div>
  )
}
