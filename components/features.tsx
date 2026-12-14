import Image from "next/image";
import { lookbookItems, vibeBuilder } from "@/lib/content";
import { Icon, type IconName } from "@/components/icons";
import { SectionHead } from "@/components/section-head";

function Head({
  icon,
  title,
  body,
  rose,
}: {
  icon: IconName;
  title: string;
  body: string;
  rose?: boolean;
}) {
  return (
    <>
      <span className={`tile ${rose ? "tile-rose" : ""}`}>
        <Icon name={icon} className="h-6 w-6" strokeWidth={1.7} />
      </span>
      <h3 className="mt-6 font-bold">{title}</h3>
      <p className="mt-2.5 max-w-[34ch] text-[0.95rem] text-muted">{body}</p>
    </>
  );
}

/** Everything a room needs, as a bento of small, true pictures. */
export function Features() {
  return (
    <section
      id="features"
      aria-labelledby="features-title"
      className="section relative"
    >
      <div className="shell">
        <SectionHead
          id="features-title"
          eyebrow="Everything in one place"
          title={
            <>
              Every detail of the night,{" "}
              <span className="accent">handled.</span>
            </>
          }
          intro="Palette, light, flowers, signage, setup and the clear-up after. You bring the people."
        />

        <ul className="mt-16 grid gap-4 md:grid-cols-6">
          {/* Palettes */}
          <li
            data-reveal
            className="card card-hover overflow-hidden p-7 sm:p-9 md:col-span-4"
          >
            <div className="grid items-center gap-8 sm:grid-cols-2">
              <div>
                <Head
                  icon="palette"
                  title="A palette made for you"
                  body="Start from one of five signature palettes, or send a Pinterest board and we will build one around it."
                />
                <div className="mt-6 flex flex-wrap gap-2">
                  {["5 palettes", "Custom on request", "Florals to match"].map(
                    (t) => (
                      <span
                        key={t}
                        className="chip border-gold/25 bg-gold/6 text-gold"
                      >
                        {t}
                      </span>
                    ),
                  )}
                </div>
              </div>
              <div
                aria-hidden
                className="relative mx-auto h-56 w-full max-w-68"
              >
                {vibeBuilder.palettes.map((p, i) => (
                  <div
                    key={p.name}
                    className="absolute bottom-0 left-1/2 h-48 w-28 origin-bottom overflow-hidden rounded-2xl border border-white/10 shadow-[0_20px_40px_-12px_rgb(0_0_0/0.7)]"
                    style={{
                      transform: `translateX(-50%) rotate(${(i - 2) * 11}deg)`,
                      background: p.base,
                    }}
                  >
                    <div className="h-2/5" style={{ background: p.accent }} />
                    <p
                      className="p-2.5 text-[0.7rem] font-semibold"
                      style={{ color: p.ink }}
                    >
                      {p.name}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </li>

          {/* Neon */}
          <li
            data-reveal
            style={{ "--i": 1 } as React.CSSProperties}
            className="card card-hover overflow-hidden p-7 sm:p-9 md:col-span-2"
          >
            <Head
              icon="neon"
              rose
              title="Neon and signage"
              body="A line in light: a name, a date, or the question."
            />
            <div
              aria-hidden
              className="mt-8 flex h-28 items-center justify-center dark-scope rounded-2xl border border-line bg-ink"
            >
              <p
                className="flicker font-serif text-[2.4rem] italic text-white"
                style={{
                  textShadow:
                    "0 0 6px var(--color-neon), 0 0 18px var(--color-neon-glow), 0 0 42px var(--color-neon-glow)",
                }}
              >
                marry me?
              </p>
            </div>
          </li>

          {/* Candlelight */}
          <li
            data-reveal
            className="dark-scope card card-hover group overflow-hidden md:col-span-2"
          >
            <div className="relative h-full min-h-88">
              <Image
                src={lookbookItems[2].src}
                alt={lookbookItems[2].alt}
                fill
                sizes="(min-width: 768px) 400px, 100vw"
                className="object-cover transition-transform duration-1400 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-[linear-gradient(to_top,rgb(13_10_11/0.95),rgb(13_10_11/0.2)_60%,transparent)]"
              />
              <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9">
                <Head
                  icon="candle"
                  title="Candlelight and florals"
                  body="Pillars, tapers and fresh flowers, placed so every photo glows."
                />
              </div>
            </div>
          </li>

          {/* Setup */}
          <li
            data-reveal
            style={{ "--i": 1 } as React.CSSProperties}
            className="card card-hover p-7 sm:p-9 md:col-span-2"
          >
            <Head
              icon="clock"
              title="Setup and teardown"
              body="We arrive early, build it while you are out, and clear it all away after."
            />
            <ul className="mt-7 space-y-2.5">
              {[
                ["We arrive and build", true],
                ["Final candle check", true],
                ["You walk in", true],
                ["We clear up", false],
              ].map(([t, done]) => (
                <li
                  key={t as string}
                  className="flex items-center gap-3 text-[0.9rem] font-medium text-cream-2"
                >
                  <span
                    className={`flex h-6 w-6 items-center justify-center rounded-md ${done ? "bg-mint/12 text-mint" : "bg-gold/10 text-gold"}`}
                  >
                    <Icon
                      name={done ? "check" : "clock"}
                      className="h-3.5 w-3.5"
                      strokeWidth={2.2}
                    />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </li>

          {/* WhatsApp */}
          <li
            data-reveal
            style={{ "--i": 2 } as React.CSSProperties}
            className="card card-hover p-7 sm:p-9 md:col-span-2"
          >
            <Head
              icon="chat"
              rose
              title="Planned on WhatsApp"
              body="No forms to chase. Every detail is agreed in one chat, and we reply the same day."
            />
            <div aria-hidden className="mt-7 space-y-2 text-[0.85rem]">
              <p className="w-fit max-w-[85%] rounded-2xl rounded-bl-md bg-surface-3 px-3.5 py-2 text-cream-2">
                Blush and gold, with a neon sign?
              </p>
              <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-[#dcf3e3] px-3.5 py-2 text-[#1d4a35]">
                Yes! Saturday, 8 pm, Phase 6
              </p>
            </div>
          </li>

          {/* Photo moments */}
          <li
            data-reveal
            className="card card-hover overflow-hidden p-7 sm:p-9 md:col-span-6"
          >
            <div className="grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
              <div>
                <Head
                  icon="camera"
                  title="Made for the photos"
                  body="Every room is styled with a photo moment in mind, so the night looks as good on your phone as it felt in person."
                />
              </div>
              <div className="grid grid-cols-3 gap-3">
                {[lookbookItems[1], lookbookItems[4], lookbookItems[5]].map(
                  (it, i) => (
                    <div
                      key={it.caption}
                      className={`relative aspect-3/4 overflow-hidden rounded-2xl border border-line ${i === 1 ? "md:-translate-y-4" : ""}`}
                    >
                      <Image
                        src={it.src}
                        alt={it.alt}
                        fill
                        sizes="(min-width: 768px) 220px, 30vw"
                        className="object-cover"
                      />
                    </div>
                  ),
                )}
              </div>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
