"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { palette as colors, vibeBuilder } from "@/lib/content";
import { burstConfetti } from "@/lib/confetti";
import { planRoom } from "@/lib/plan";
import { whatsappLink } from "@/lib/whatsapp";
import { Sticker, type StickerKind } from "@/components/sticker";
import { SectionTitle } from "@/components/section-title";

type Placement = {
  left: string;
  top: string;
  size: string;
  rotate: number;
  fill?: string;
};

/** Where each extra's stickers sit in the preview card. */
const placements: Record<string, Placement[]> = {
  balloons: [
    { left: "68%", top: "6%", size: "17%", rotate: -8, fill: colors.bubblegum },
    { left: "80%", top: "12%", size: "15%", rotate: 10, fill: colors.sky },
    { left: "73%", top: "22%", size: "13%", rotate: -2, fill: colors.butter },
  ],
  candles: [
    { left: "70%", top: "70%", size: "9%", rotate: -4 },
    { left: "79%", top: "66%", size: "11%", rotate: 3 },
    { left: "88%", top: "71%", size: "8%", rotate: 6 },
  ],
  petals: [
    { left: "12%", top: "56%", size: "6%", rotate: -20 },
    { left: "58%", top: "60%", size: "5%", rotate: 18 },
    { left: "36%", top: "66%", size: "5%", rotate: -6 },
    { left: "86%", top: "50%", size: "6%", rotate: 24 },
  ],
  flowers: [
    {
      left: "5%",
      top: "73%",
      size: "15%",
      rotate: -10,
      fill: colors.tangerine,
    },
    { left: "19%", top: "80%", size: "11%", rotate: 14, fill: colors.lilac },
  ],
  bows: [{ left: "44%", top: "74%", size: "15%", rotate: -6 }],
};

export function BuildYourVibe() {
  const [occasion, setOccasion] = useState(vibeBuilder.occasions[0]);
  const [paletteChoice, setPaletteChoice] = useState(vibeBuilder.palettes[0]);
  const [extras, setExtras] = useState<string[]>([
    "balloons",
    "candles",
    "neon sign",
  ]);

  const toggleExtra = (name: string) =>
    setExtras((prev) =>
      prev.includes(name) ? prev.filter((e) => e !== name) : [...prev, name],
    );

  const summary = useMemo(() => {
    const list = extras.length
      ? extras.join(", ")
      : "no extras, just the palette";
    return `A ${occasion.toLowerCase()} in ${paletteChoice.name}, with ${list}.`;
  }, [occasion, paletteChoice, extras]);

  const waLink = whatsappLink(
    `Hi Evenemont! I built my vibe on your site.\n\nOccasion: ${occasion}\nPalette: ${paletteChoice.name}\nExtras: ${
      extras.length ? extras.join(", ") : "none"
    }\n\nCan you help me plan this?`,
  );

  const ink = paletteChoice.ink;
  const stickerKinds = Object.fromEntries(
    vibeBuilder.extras.map((e) => [e.name, e.sticker]),
  ) as Record<string, StickerKind>;

  return (
    <section
      id="vibe"
      aria-labelledby="vibe-title"
      className="bg-lilac px-5 py-24 md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-[1400px]">
        <SectionTitle
          id="vibe-title"
          title="Build your vibe"
          intro="Pick an occasion, a palette and the extras. Send it to us and we will plan the rest."
        />

        <div className="mt-14 grid gap-12 md:mt-20 lg:grid-cols-[1fr_minmax(0,32rem)] lg:gap-16">
          <div className="space-y-10">
            <fieldset>
              <legend className="font-display mb-4 text-2xl font-semibold">
                Occasion
              </legend>
              <div className="flex flex-wrap gap-3">
                {vibeBuilder.occasions.map((o) => {
                  const active = o === occasion;
                  return (
                    <motion.button
                      key={o}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setOccasion(o)}
                      whileTap={{ scale: 0.92 }}
                      className={`relative rounded-full border-2 border-plum px-5 py-2.5 text-base font-semibold transition-colors ${
                        active ? "text-milk" : "bg-milk hover:bg-butter"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="vibe-occasion"
                          className="absolute inset-0 rounded-full bg-plum"
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 32,
                          }}
                        />
                      )}
                      <span className="relative">{o}</span>
                    </motion.button>
                  );
                })}
              </div>
            </fieldset>

            <fieldset>
              <legend className="font-display mb-4 text-2xl font-semibold">
                Palette
              </legend>
              <div className="flex flex-wrap gap-4">
                {vibeBuilder.palettes.map((p) => {
                  const active = p.name === paletteChoice.name;
                  return (
                    <motion.button
                      key={p.name}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setPaletteChoice(p)}
                      whileTap={{ scale: 0.9 }}
                      className="group flex flex-col items-center gap-2 text-sm font-semibold"
                    >
                      <motion.span
                        className="relative flex h-14 w-14 items-center justify-center rounded-full border-2 border-plum"
                        style={{ backgroundColor: p.color }}
                        animate={{
                          scale: active ? 1.1 : 1,
                          boxShadow: active
                            ? "4px 4px 0 #2A0F3D"
                            : "0px 0px 0 #2A0F3D",
                        }}
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 18,
                        }}
                      >
                        <AnimatePresence>
                          {active && (
                            <motion.svg
                              viewBox="0 0 24 24"
                              className="h-6 w-6"
                              fill="none"
                              stroke={p.ink}
                              strokeWidth="3"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              initial={{ scale: 0, rotate: -45 }}
                              animate={{ scale: 1, rotate: 0 }}
                              exit={{ scale: 0 }}
                            >
                              <path d="M5 12l5 5 9-10" />
                            </motion.svg>
                          )}
                        </AnimatePresence>
                      </motion.span>
                      {p.name}
                    </motion.button>
                  );
                })}
              </div>
            </fieldset>

            <fieldset>
              <legend className="font-display mb-4 text-2xl font-semibold">
                Extras
              </legend>
              <div className="flex flex-wrap gap-3">
                {vibeBuilder.extras.map((e) => {
                  const active = extras.includes(e.name);
                  return (
                    <motion.button
                      key={e.name}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleExtra(e.name)}
                      whileTap={{ scale: 0.92 }}
                      className={`inline-flex items-center gap-2 rounded-full border-2 border-plum py-2 pl-2 pr-5 text-base font-semibold transition-colors ${
                        active ? "bg-mint" : "bg-milk/60 hover:bg-milk"
                      }`}
                    >
                      <motion.span
                        animate={{
                          rotate: active ? 0 : -20,
                          scale: active ? 1 : 0.85,
                        }}
                      >
                        <Sticker
                          kind={e.sticker}
                          className={`h-7 w-7 ${active ? "" : "opacity-60 grayscale"}`}
                        />
                      </motion.span>
                      {e.name}
                    </motion.button>
                  );
                })}
              </div>
            </fieldset>
          </div>

          {/* Live preview */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <motion.div
              className="sticker-card relative aspect-[4/5] overflow-hidden rounded-[28px]"
              animate={{ backgroundColor: paletteChoice.color }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              aria-live="polite"
            >
              <div
                className="relative z-10 max-w-[68%] p-6 md:p-8"
                style={{ color: ink }}
              >
                <p className="font-hand text-2xl leading-none">your vibe</p>
                <AnimatePresence mode="wait">
                  <motion.p
                    key={occasion}
                    className="font-display mt-3 text-[clamp(2.25rem,5vw,3.75rem)] font-semibold leading-[0.95] tracking-[-0.03em]"
                    initial={{ y: 30, opacity: 0, rotate: -4 }}
                    animate={{ y: 0, opacity: 1, rotate: 0 }}
                    exit={{ y: -30, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 22 }}
                  >
                    {occasion.toLowerCase()}
                  </motion.p>
                </AnimatePresence>
                <p className="mt-3 text-base font-medium leading-snug">
                  {summary}
                </p>
              </div>

              <AnimatePresence>
                {extras.includes("neon sign") && (
                  <motion.div
                    key="neon"
                    aria-hidden
                    className="absolute left-[18%] top-[46%] rounded-2xl border-2 border-plum bg-plum px-5 py-3"
                    initial={{ scale: 0, rotate: -20 }}
                    animate={{ scale: 1, rotate: -4 }}
                    exit={{ scale: 0, rotate: 20 }}
                    transition={{ type: "spring", stiffness: 300, damping: 14 }}
                  >
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={occasion}
                        className="font-hand block whitespace-nowrap text-[clamp(1.5rem,3.4vw,2.25rem)] leading-none text-[#FFB3D9]"
                        style={{
                          textShadow: "0 0 6px #FF4FA3, 0 0 18px #FF4FA3",
                        }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: [0, 1, 0.4, 1] }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.5 }}
                      >
                        {vibeBuilder.neonText[occasion]}
                      </motion.span>
                    </AnimatePresence>
                  </motion.div>
                )}
                {extras.flatMap((name) =>
                  (placements[name] ?? []).map((p, i) => (
                    <motion.div
                      key={`${name}-${i}`}
                      aria-hidden
                      className="absolute"
                      style={{ left: p.left, top: p.top, width: p.size }}
                      initial={{ scale: 0, rotate: p.rotate - 60, y: 20 }}
                      animate={{ scale: 1, rotate: p.rotate, y: 0 }}
                      exit={{ scale: 0, rotate: p.rotate + 60 }}
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 13,
                        delay: i * 0.06,
                      }}
                    >
                      <Sticker
                        kind={stickerKinds[name]}
                        fill={p.fill}
                        className="h-auto w-full"
                      />
                    </motion.div>
                  )),
                )}
              </AnimatePresence>
            </motion.div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={waLink}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => burstConfetti(e.currentTarget)}
                className="btn btn-plum"
              >
                Send my vibe on WhatsApp
              </a>
              <button
                type="button"
                onClick={() => planRoom({ occasion })}
                className="font-semibold underline decoration-2 underline-offset-4 hover:text-berry"
              >
                or use the booking form
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
