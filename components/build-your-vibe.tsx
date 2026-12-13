"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { vibeBuilder } from "@/lib/content";
import { burstConfetti } from "@/lib/confetti";
import { luxe } from "@/lib/motion";
import { planRoom } from "@/lib/plan";
import { whatsappLink } from "@/lib/whatsapp";
import { Icon, type IconName } from "@/components/icons";
import { PaletteStrip } from "@/components/palette-strip";
import { SectionTitle } from "@/components/section-title";

type Spot = { left: string; top: string; size: string; rotate?: number };

/** Where each detail sits inside the arch preview. */
const spots: Record<string, Spot[]> = {
  candles: [
    { left: "14%", top: "70%", size: "9%" },
    { left: "23%", top: "66%", size: "11%" },
    { left: "33%", top: "71%", size: "8%" },
    { left: "62%", top: "71%", size: "8%" },
    { left: "70%", top: "66%", size: "11%" },
  ],
  balloons: [
    { left: "7%", top: "25%", size: "12%", rotate: -6 },
    { left: "16%", top: "29%", size: "9%", rotate: 8 },
    { left: "78%", top: "27%", size: "10%", rotate: 4 },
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
  bows: [{ left: "82%", top: "74%", size: "11%", rotate: 6 }],
};

function Legend({ children }: { children: React.ReactNode }) {
  return <legend className="mb-[var(--space-md)] font-display text-[1.375rem] text-ink">{children}</legend>;
}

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
    <section id="vibe" aria-labelledby="vibe-title" className="section bg-lilac">
      <div className="container">
        <SectionTitle
          id="vibe-title"
          title="Can I design it first?"
          intro="Choose the occasion, the palette and the details. Send it to us and we will build the real thing."
        />

        <div className="mt-[var(--space-2xl)] grid gap-[var(--space-2xl)] lg:grid-cols-12 lg:gap-[var(--gap-columns)]">
          <div className="space-y-[var(--space-xl)] lg:col-span-7">
            <fieldset>
              <Legend>The occasion</Legend>
              <div className="flex flex-wrap gap-[var(--space-xs)]">
                {vibeBuilder.occasions.map((o) => {
                  const active = o === occasion;
                  return (
                    <button
                      key={o}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setOccasion(o)}
                      className={`relative min-h-11 cursor-pointer rounded-full border px-[var(--space-md)] text-[0.95rem] transition-colors duration-200 ${
                        active ? "border-ink text-paper" : "border-ink/25 text-ink hover:border-ink/60"
                      }`}
                    >
                      {active && (
                        <motion.span layoutId="vibe-occasion" className="absolute inset-0 rounded-full bg-ink" transition={{ duration: 0.45, ease: luxe }} />
                      )}
                      <span className="relative">{o}</span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <fieldset>
              <Legend>The palette</Legend>
              <div className="relative inline-block border-t border-ink/30 pr-[var(--space-md)]">
                <div className="flex gap-[var(--space-sm)] sm:gap-[var(--space-md)]">
                  {vibeBuilder.palettes.map((p) => {
                    const active = p.name === palette.name;
                    return (
                      <button
                        key={p.name}
                        type="button"
                        aria-pressed={active}
                        aria-label={p.name}
                        onClick={() => setPalette(p)}
                        className="group relative h-[10.5rem] w-11 cursor-pointer sm:h-[12rem] sm:w-12"
                      >
                        <span aria-hidden className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-gold" />
                        <span
                          className={`absolute inset-x-0 top-2 bottom-0 block transition-transform duration-[420ms] ease-[var(--ease-out)] ${
                            active ? "translate-y-5" : "group-hover:translate-y-1.5"
                          }`}
                        >
                          <PaletteStrip name={p.name} base={p.base} accent={p.accent} className={active ? "outline outline-1 outline-ink" : ""} />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
              <p className="mt-[var(--space-lg)] text-sm text-muted" aria-live="polite">
                Chosen: <span className="text-ink">{palette.name}</span>
              </p>
            </fieldset>

            <fieldset>
              <Legend>The details</Legend>
              <div className="grid grid-cols-2 gap-[var(--space-xs)] sm:inline-grid sm:grid-cols-3">
                {vibeBuilder.extras.map((e) => {
                  const active = extras.includes(e.name);
                  return (
                    <button
                      key={e.name}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleExtra(e.name)}
                      className={`inline-flex min-h-11 cursor-pointer items-center gap-[var(--space-xs)] rounded-full border px-[var(--space-md)] text-[0.95rem] transition-colors duration-200 ${
                        active ? "border-ink bg-card text-ink shadow-[inset_1px_1px_3px_oklch(30%_0.05_355/0.14)]" : "border-ink/25 text-ink-2 hover:border-ink/60"
                      }`}
                    >
                      <Icon name={e.icon} className={`h-5 w-5 ${active ? "text-accent" : ""}`} />
                      {e.name}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <div className="lg:sticky lg:top-24">
              <div className="stock p-[var(--space-md)]">
                <motion.div
                  className="relative aspect-[4/5] overflow-hidden rounded-t-full"
                  animate={{ backgroundColor: palette.base }}
                  transition={{ duration: 0.7, ease: luxe }}
                  aria-live="polite"
                >
                  <div className="absolute inset-x-[10%] top-[63%] h-px" style={{ backgroundColor: palette.accent, opacity: 0.5 }} />

                  <div className="absolute inset-x-0 top-[40%] px-[var(--space-lg)] text-center" style={{ color: palette.ink }}>
                    <AnimatePresence mode="wait">
                      <motion.p
                        key={occasion}
                        className="font-display text-[clamp(2rem,3.6vw,3rem)] font-light leading-none tracking-[-0.02em]"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.4, ease: luxe }}
                      >
                        {occasion}
                      </motion.p>
                    </AnimatePresence>
                    <p className="mt-[var(--space-xs)] text-sm opacity-80">{summary}</p>
                  </div>

                  <AnimatePresence>
                    {extras.includes("neon sign") && (
                      <motion.p
                        key="neon"
                        aria-hidden
                        className="absolute inset-x-0 top-[13%] text-center font-display text-[clamp(1.5rem,2.8vw,2.2rem)] italic text-accent-deep"
                        style={{ textShadow: "0 0 10px var(--color-neon), 0 0 24px var(--color-neon-glow)" }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: [0, 1, 0.3, 1, 0.6, 1] }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.9 }}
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
                          initial={{ opacity: 0, y: 14, rotate: s.rotate ?? 0 }}
                          animate={{ opacity: 1, y: 0, rotate: s.rotate ?? 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.5, ease: luxe, delay: i * 0.05 }}
                        >
                          <Icon name={icons[name]} strokeWidth={1.1} className="h-auto w-full" />
                        </motion.div>
                      )),
                    )}
                  </AnimatePresence>
                </motion.div>
              </div>

              <div className="mt-[var(--space-lg)] flex flex-wrap items-center gap-x-[var(--space-lg)] gap-y-[var(--space-sm)]">
                <a href={waLink} target="_blank" rel="noreferrer" onClick={(e) => burstConfetti(e.currentTarget)} className="btn btn-primary">
                  Send my room on WhatsApp
                </a>
                <button type="button" onClick={() => planRoom({ occasion })} className="link cursor-pointer text-ink">
                  or use the booking form
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
