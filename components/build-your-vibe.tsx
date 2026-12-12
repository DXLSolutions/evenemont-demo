"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { vibeBuilder } from "@/lib/content";
import { burstConfetti } from "@/lib/confetti";
import { luxe } from "@/lib/motion";
import { planRoom } from "@/lib/plan";
import { whatsappLink } from "@/lib/whatsapp";
import { Icon, type IconName } from "@/components/icons";
import { SectionTitle } from "@/components/section-title";

type Spot = { left: string; top: string; size: string; rotate?: number };

/** Where each extra appears inside the arch preview. */
const spots: Record<string, Spot[]> = {
  candles: [
    { left: "14%", top: "70%", size: "9%" },
    { left: "23%", top: "66%", size: "11%" },
    { left: "33%", top: "71%", size: "8%" },
    { left: "62%", top: "71%", size: "8%" },
    { left: "70%", top: "66%", size: "11%" },
  ],
  balloons: [
    { left: "10%", top: "22%", size: "15%", rotate: -6 },
    { left: "21%", top: "27%", size: "12%", rotate: 8 },
    { left: "14%", top: "35%", size: "10%", rotate: -2 },
  ],
  florals: [
    { left: "42%", top: "70%", size: "14%" },
    { left: "8%", top: "80%", size: "10%", rotate: 20 },
  ],
  petals: [
    { left: "20%", top: "84%", size: "6%", rotate: -20 },
    { left: "48%", top: "86%", size: "5%", rotate: 15 },
    { left: "76%", top: "83%", size: "6%", rotate: -8 },
    { left: "34%", top: "88%", size: "4%", rotate: 30 },
  ],
  bows: [{ left: "74%", top: "25%", size: "14%", rotate: 8 }],
};

export function BuildYourVibe() {
  const [occasion, setOccasion] = useState(vibeBuilder.occasions[0]);
  const [palette, setPalette] = useState(vibeBuilder.palettes[0]);
  const [extras, setExtras] = useState<string[]>(["candles", "balloons", "neon sign"]);

  const toggleExtra = (name: string) =>
    setExtras((prev) => (prev.includes(name) ? prev.filter((e) => e !== name) : [...prev, name]));

  const icons = Object.fromEntries(vibeBuilder.extras.map((e) => [e.name, e.icon])) as Record<string, IconName>;

  const summary = useMemo(() => {
    const list = extras.length ? extras.join(", ") : "just the palette";
    return `${palette.name}, with ${list}.`;
  }, [palette, extras]);

  const waLink = whatsappLink(
    `Hi Evenemont! I designed my room on your site.\n\nOccasion: ${occasion}\nPalette: ${palette.name}\nExtras: ${
      extras.length ? extras.join(", ") : "none"
    }\n\nCan you help me plan this?`,
  );

  return (
    <section id="vibe" aria-labelledby="vibe-title" className="bg-wine px-5 py-24 md:px-10 md:py-36">
      <div className="mx-auto max-w-[1500px]">
        <SectionTitle
          id="vibe-title"
          title="design it before we meet"
          intro="Choose the occasion, the palette and the details. Send it to us and we will build the real thing."
        />

        <div className="mt-16 grid gap-14 md:mt-24 lg:grid-cols-[1fr_minmax(0,31rem)] lg:gap-24">
          <div className="space-y-12">
            <fieldset>
              <legend className="mb-5 font-serif text-2xl italic">the occasion</legend>
              <div className="flex flex-wrap gap-3">
                {vibeBuilder.occasions.map((o) => {
                  const active = o === occasion;
                  return (
                    <button
                      key={o}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setOccasion(o)}
                      className={`relative rounded-full border px-5 py-2.5 text-[0.95rem] transition-colors duration-500 ${
                        active ? "border-candle text-velvet" : "hairline text-candle hover:border-candle/60"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="vibe-occasion"
                          className="absolute inset-0 rounded-full bg-candle"
                          transition={{ duration: 0.6, ease: luxe }}
                        />
                      )}
                      <span className="relative">{o}</span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <fieldset>
              <legend className="mb-5 font-serif text-2xl italic">the palette</legend>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {vibeBuilder.palettes.map((p) => {
                  const active = p.name === palette.name;
                  return (
                    <button
                      key={p.name}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setPalette(p)}
                      className={`flex items-center gap-3 rounded-full border py-2 pl-2 pr-4 text-left text-[0.9rem] transition-colors duration-500 ${
                        active ? "border-flame bg-candle/5" : "hairline hover:border-candle/50"
                      }`}
                    >
                      <span
                        aria-hidden
                        className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full ring-1 ring-candle/20"
                        style={{ background: `linear-gradient(135deg, ${p.base} 50%, ${p.accent} 50%)` }}
                      />
                      {p.name}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <fieldset>
              <legend className="mb-5 font-serif text-2xl italic">the details</legend>
              <div className="flex flex-wrap gap-3">
                {vibeBuilder.extras.map((e) => {
                  const active = extras.includes(e.name);
                  return (
                    <button
                      key={e.name}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleExtra(e.name)}
                      className={`inline-flex items-center gap-2.5 rounded-full border px-4 py-2.5 text-[0.95rem] transition-colors duration-500 ${
                        active ? "border-flame text-flame" : "hairline text-candle/70 hover:text-candle"
                      }`}
                    >
                      <Icon name={e.icon} className="h-5 w-5" />
                      {e.name}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          </div>

          {/* Live preview */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <motion.div
              className="arch relative aspect-[4/5] overflow-hidden"
              animate={{ backgroundColor: palette.base }}
              transition={{ duration: 0.9, ease: luxe }}
              aria-live="polite"
            >
              <div className="absolute inset-x-[10%] top-[63%] h-px" style={{ backgroundColor: palette.accent, opacity: 0.5 }} />

              <div className="absolute inset-x-0 top-[38%] px-8 text-center" style={{ color: palette.ink }}>
                <AnimatePresence mode="wait">
                  <motion.p
                    key={occasion}
                    className="font-serif text-[clamp(2.2rem,4.6vw,3.4rem)] italic leading-none tracking-[-0.02em]"
                    initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -14, filter: "blur(6px)" }}
                    transition={{ duration: 0.7, ease: luxe }}
                  >
                    {occasion.toLowerCase()}
                  </motion.p>
                </AnimatePresence>
                <p className="mt-3 text-sm opacity-75">{summary}</p>
              </div>

              <AnimatePresence>
                {extras.includes("neon sign") && (
                  <motion.p
                    key="neon"
                    aria-hidden
                    className="absolute inset-x-0 top-[12%] text-center font-serif text-[clamp(1.6rem,3.2vw,2.4rem)] italic text-[#FFD1DA]"
                    style={{ textShadow: "0 0 6px #FF3358, 0 0 16px #FF3358, 0 0 34px #FF3358" }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 1, 0.3, 1, 0.6, 1] }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1 }}
                  >
                    {vibeBuilder.neonText[occasion]}
                  </motion.p>
                )}
                {extras.flatMap((name) =>
                  (spots[name] ?? []).map((s, i) => (
                    <motion.div
                      key={`${name}-${i}`}
                      aria-hidden
                      className="absolute"
                      style={{ left: s.left, top: s.top, width: s.size, color: palette.accent }}
                      initial={{ opacity: 0, y: 16, rotate: s.rotate ?? 0 }}
                      animate={{ opacity: 1, y: 0, rotate: s.rotate ?? 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.8, ease: luxe, delay: i * 0.06 }}
                    >
                      <Icon name={icons[name]} strokeWidth={1.1} className="h-auto w-full" />
                    </motion.div>
                  )),
                )}
              </AnimatePresence>
            </motion.div>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href={waLink}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => burstConfetti(e.currentTarget)}
                className="btn btn-cherry"
              >
                Send my room on WhatsApp
              </a>
              <button
                type="button"
                onClick={() => planRoom({ occasion })}
                className="link-draw link-under text-candle/80 hover:text-candle"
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
