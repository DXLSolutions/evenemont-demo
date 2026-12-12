import { marqueeItems } from "@/lib/content";
import { Sticker, type StickerKind } from "@/components/sticker";

function Band({
  direction,
  className,
  sticker,
  stickerFill,
}: {
  direction: "left" | "right";
  className: string;
  sticker: StickerKind;
  stickerFill: string;
}) {
  // Two copies so the loop is seamless at -50%.
  const items = [...marqueeItems, ...marqueeItems];
  return (
    <div
      className={`marquee-band overflow-hidden border-y-2 border-plum py-4 md:py-5 ${className}`}
    >
      <div className="marquee-track" data-direction={direction}>
        {items.map((item, i) => (
          <span
            key={i}
            aria-hidden={i >= marqueeItems.length}
            className="font-display flex shrink-0 items-center gap-6 pr-6 text-[clamp(1.75rem,4vw,3.25rem)] font-semibold leading-none tracking-[-0.03em] md:gap-8 md:pr-8"
          >
            {item}
            <Sticker
              kind={sticker}
              fill={stickerFill}
              className="h-8 w-8 md:h-10 md:w-10"
            />
          </span>
        ))}
      </div>
    </div>
  );
}

export function Marquee() {
  return (
    <section
      aria-label="What we style"
      className="relative overflow-hidden py-10 md:py-14"
    >
      <div className="-mx-4 -rotate-2">
        <Band
          direction="left"
          className="bg-bubblegum"
          sticker="star"
          stickerFill="#FFE066"
        />
      </div>
      <div className="-mx-4 -mt-3 rotate-[1.5deg]">
        <Band
          direction="right"
          className="bg-butter"
          sticker="heart"
          stickerFill="#FF4FA3"
        />
      </div>
    </section>
  );
}
