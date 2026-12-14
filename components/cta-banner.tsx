import Image from "next/image";
import { whatsappLink } from "@/lib/whatsapp";
import { Icon } from "@/components/icons";

/** The last push: a lit banner with the proposal room beside it. */
export function CtaBanner() {
  return (
    <section
      id="cta"
      aria-labelledby="cta-title"
      className="pb-[var(--section-gap)]"
    >
      <div className="shell">
        <div
          data-reveal
          className="dark-scope relative isolate overflow-hidden rounded-[var(--radius-xl)] border border-gold/20 bg-[linear-gradient(120deg,#3a1520_0%,#22141a_45%,#2c2014_100%)] px-7 py-12 sm:px-12 sm:py-14 lg:px-16"
        >
          <div
            aria-hidden
            className="grid-bg absolute inset-0 -z-10 opacity-60"
          />
          <div
            aria-hidden
            className="absolute -left-20 -top-28 -z-10 h-80 w-80 rounded-full bg-[radial-gradient(closest-side,rgb(201_71_107/0.45),transparent)]"
          />
          <div
            aria-hidden
            className="absolute -bottom-32 right-1/4 -z-10 h-96 w-96 rounded-full bg-[radial-gradient(closest-side,rgb(232_198_144/0.3),transparent)]"
          />

          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
            <div>
              <span className="chip border-gold/30 bg-gold/10 text-gold">
                <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-mint" />
                Now booking in DHA, Karachi
              </span>
              <h2 id="cta-title" className="mt-6 max-w-[14ch]">
                Got a date in mind? Let us light the{" "}
                <span className="accent">room.</span>
              </h2>
              <p className="lead mt-5 max-w-[32rem] text-cream-2/80">
                Send the date and the vibe. We reply the same day with a plan
                and a quote.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#book" className="btn btn-gold">
                  Book a room
                  <Icon
                    name="arrow"
                    className="btn-arrow h-[18px] w-[18px]"
                    strokeWidth={2}
                  />
                </a>
                <a
                  href={whatsappLink("Hi Evenemont! I'd love to plan a room.")}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-dark"
                >
                  <Icon name="whatsapp" className="h-[18px] w-[18px]" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            <div className="relative mx-auto hidden w-full max-w-[20rem] lg:block">
              <div className="relative aspect-[4/5] rotate-[4deg] overflow-hidden rounded-[var(--radius-lg)] border border-white/10 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.9)]">
                <Image
                  src="/images/occasion-proposal.webp"
                  alt="Proposal setup with a ring of pillar candles and rose petals"
                  fill
                  sizes="320px"
                  className="object-cover"
                />
              </div>
              <div className="glass float absolute -bottom-5 -left-10 flex items-center gap-3 rounded-2xl p-2.5 pr-4">
                <span className="tile tile-rose h-9 w-9 rounded-[10px]">
                  <Icon name="petal" className="h-[18px] w-[18px]" />
                </span>
                <span className="text-[0.85rem] font-semibold text-cream">
                  She said yes
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
