import { marqueeItems } from "@/lib/content";
import { Icon } from "@/components/icons";

export function Marquee() {
  const items = [...marqueeItems, ...marqueeItems];
  return (
    <section aria-label="What we style" className="marquee-band overflow-hidden border-y hairline bg-blush py-6 md:py-8">
      <div className="marquee-track">
        {items.map((item, i) => (
          <span
            key={i}
            aria-hidden={i >= marqueeItems.length}
            className="flex shrink-0 items-center gap-8 pr-8 font-serif text-[clamp(1.8rem,3.6vw,3.2rem)] italic leading-none tracking-[-0.02em] text-berry/85 md:gap-12 md:pr-12"
          >
            {item}
            <Icon name="sparkle" className="h-4 w-4 text-champagne md:h-5 md:w-5" />
          </span>
        ))}
      </div>
    </section>
  );
}
