"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { vibeBuilder } from "@/lib/content";
import { burstConfetti } from "@/lib/confetti";
import { luxe } from "@/lib/motion";
import { planRoom } from "@/lib/plan";
import { whatsappLink } from "@/lib/whatsapp";
import { Icon, type IconName } from "@/components/icons";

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

/** True when a #rrggbb colour is dark enough for light text on it. */
function isDark(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return 0.299 * r + 0.587 * g + 0.114 * b < 128;
}

const perks = ["Pick the occasion, palette and details", "Watch the room change as you choose", "Send it to us in one tap on WhatsApp"];

function Legend({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <legend className="mb-3.5 flex items-center gap-2.5 text-[0.875rem] font-semibold text-cream">
      <span className="flex h-6 w-6 items-center justify-center rounded-md bg-gold/12 text-[0.75rem] font-bold text-gold">{n}</span>
      {children}
    </legend>
  );
}

const chip =
  "relative inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-xl border px-4 text-[0.875rem] font-medium transition-[color,background-color,border-color,transform] duration-300 active:scale-[0.97]";

export function BuildYourVibe() {
  const [occasion, setOccasion] = useState(vibeBuilder.occasions[0]);
  const [palette, setPalette] = useState(vibeBuilder.palettes[0]);
  const [extras, setExtras] = useState<string[]>(["candles", "balloons", "neon sign"]);

  const toggleExtra = (name: string) => setExtras((prev) => (prev.includes(name) ? prev.filter((e) => e !== name) : [...prev, name]));

  const icons = Object.fromEntries(vibeBuilder.extras.map((e) => [e.name, e.icon])) as Record<string, IconName>;

  const summary = useMemo(() => {
    const list = extras.length ? extras.join(", ") : "just the palette";
    return `${palette.name}, with ${list}.`;
  }, [palette, extras]);

  const waLink = whatsappLink(
    `Hi Evenemont! I designed my room on your site.\n\nOccasion: ${occasion}\nPalette: ${palette.name}\nExtras: ${extras.length ? extras.join(", ") : "none"}\n\nCan you help me plan this?`,
  );

  return (
    <section id="vibe" aria-labelledby="vibe-title" className="section relative overflow-hidden border-y border-line bg-ink-2">
      <div aria-hidden className="pointer-events-none absolute right-[-10%] top-[10%] h-[44rem] w-[44rem] rounded-full bg-[radial-gradient(closest-side,rgb(201_71_107/0.12),transparent)]" />
      <div className="shell relative grid items-center gap-14 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
        <div data-reveal>
          <p className="eyebrow">Room designer</p>
          <h2 id="vibe-title" className="mt-5">
            Design your room <span className="accent">first.</span>
          </h2>
          <p className="lead mt-6 max-w-[30rem]">Choose the occasion, the palette and the details. Send it to us and we will build the real thing.</p>
          <ul className="mt-8 space-y-3.5">
            {perks.map((p) => (
              <li key={p} className="flex items-center gap-3 font-medium text-cream-2">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-gold text-on-gold">
                  <Icon name="check" className="h-3.5 w-3.5" strokeWidth={2.4} />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a href={waLink} target="_blank" rel="noreferrer" onClick={(e) => burstConfetti(e.currentTarget)} className="btn btn-gold">
              <Icon name="whatsapp" className="h-[18px] w-[18px]" />
              Send my room
            </a>
            <button type="button" onClick={() => planRoom({ occasion })} className="link cursor-pointer text-[0.925rem] font-semibold text-cream-2 hover:text-cream">
              or use the booking form
            </button>
          </div>
        </div>

        <div data-reveal style={{ "--i": 1 } as React.CSSProperties} className="card overflow-hidden rounded-[var(--radius-xl)] border-line-2 shadow-[0_50px_100px_-40px_rgb(0_0_0/0.9)]">
          <div className="flex items-center gap-3 border-b border-line px-5 py-3.5">
            <span className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-deep" />
              <span className="h-2.5 w-2.5 rounded-full bg-gold-deep" />
              <span className="h-2.5 w-2.5 rounded-full bg-mint/80" />
            </span>
            <span className="text-[0.85rem] font-semibold text-cream">Your room</span>
            <span className="ml-auto inline-flex items-center gap-1.5 text-[0.75rem] font-semibold text-mint">
              <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-mint" />
              Live preview
            </span>
          </div>

          <div className="grid gap-8 p-5 sm:p-7 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
            <div className="space-y-7">
              <fieldset>
                <Legend n={1}>The occasion</Legend>
                <div className="flex flex-wrap gap-2">
                  {vibeBuilder.occasions.map((o) => {
                    const active = o === occasion;
                    return (
                      <button
                        key={o}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setOccasion(o)}
                        className={`${chip} ${active ? "border-gold text-on-gold" : "border-line-2 text-cream-2 hover:border-gold/40 hover:text-cream"}`}
                      >
                        {active && (
                          <motion.span
                            layoutId="vibe-occasion"
                            className="absolute inset-[-1px] rounded-xl bg-[linear-gradient(180deg,#f3d6a6,var(--color-gold-deep))]"
                            transition={{ duration: 0.5, ease: luxe }}
                          />
                        )}
                        <span className="relative">{o}</span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <fieldset>
                <Legend n={2}>The palette</Legend>
                <div className="flex flex-wrap items-center gap-3">
                  {vibeBuilder.palettes.map((p) => {
                    const active = p.name === palette.name;
                    return (
                      <button
                        key={p.name}
                        type="button"
                        aria-pressed={active}
                        aria-label={p.name}
                        title={p.name}
                        onClick={() => setPalette(p)}
                        className="relative h-11 w-11 cursor-pointer rounded-full transition-transform duration-500 ease-[var(--ease-out)] hover:scale-110"
                        style={{ background: `linear-gradient(135deg, ${p.base} 0 52%, ${p.accent} 52% 100%)` }}
                      >
                        {active && <motion.span layoutId="vibe-palette" className="absolute -inset-[5px] rounded-full border-2 border-gold" transition={{ duration: 0.5, ease: luxe }} />}
                      </button>
                    );
                  })}
                </div>
                <p className="mt-3 text-[0.85rem] text-muted" aria-live="polite">
                  <span className="text-cream">{palette.name}</span>
                </p>
              </fieldset>

              <fieldset>
                <Legend n={3}>The details</Legend>
                <div className="flex flex-wrap gap-2">
                  {vibeBuilder.extras.map((e) => {
                    const active = extras.includes(e.name);
                    return (
                      <button
                        key={e.name}
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleExtra(e.name)}
                        className={`${chip} ${active ? "border-rose/50 bg-rose-deep/15 text-cream" : "border-line-2 text-cream-2 hover:border-rose/40 hover:text-cream"}`}
                      >
                        <Icon name={e.icon} className={`h-4 w-4 transition-colors ${active ? "text-rose" : "text-muted"}`} />
                        {e.name}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            </div>

            <div className="relative mx-auto w-full max-w-[20rem]">
              <motion.div
                className="relative aspect-[4/5] overflow-hidden shadow-[0_30px_60px_-20px_rgb(0_0_0/0.8)]"
                style={{ borderRadius: "50% 50% 26px 26px / 40% 40% 26px 26px" }}
                animate={{ backgroundColor: palette.base }}
                transition={{ duration: 0.9, ease: luxe }}
                aria-live="polite"
              >
                <div className="absolute inset-x-[10%] top-[63%] h-px" style={{ backgroundColor: palette.accent, opacity: 0.5 }} />

                <div className="absolute inset-x-0 top-[40%] px-5 text-center" style={{ color: palette.ink }}>
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={occasion}
                      className="font-display text-[clamp(1.6rem,2.6vw,2.2rem)] font-bold leading-none tracking-[-0.045em]"
                      initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      exit={{ opacity: 0, y: -12, filter: "blur(6px)" }}
                      transition={{ duration: 0.5, ease: luxe }}
                    >
                      {occasion}
                    </motion.p>
                  </AnimatePresence>
                  <p className="mx-auto mt-2.5 max-w-[22ch] text-[0.75rem] font-medium opacity-75">{summary}</p>
                </div>

                <AnimatePresence>
                  {extras.includes("neon sign") && (
                    <motion.p
                      key="neon"
                      aria-hidden
                      className="absolute inset-x-0 top-[13%] text-center font-serif text-[clamp(1.5rem,2.4vw,2rem)] italic"
                      style={{
                        // White tubing only reads on a dark wall; on light palettes the sign takes the palette's ink with a softer glow.
                        color: palette.ink,
                        textShadow: isDark(palette.base)
                          ?"0 0 6px var(--color-neon), 0 0 18px var(--color-neon-glow), 0 0 36px var(--color-neon-glow)"
                          : "0 0 14px rgb(255 79 139 / 0.55), 0 0 28px rgb(255 79 139 / 0.35)",
                      }}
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
                        initial={{ opacity: 0, y: 14, scale: 0.8, rotate: s.rotate ?? 0 }}
                        animate={{ opacity: 1, y: 0, scale: 1, rotate: s.rotate ?? 0 }}
                        exit={{ opacity: 0, y: 8, scale: 0.9 }}
                        transition={{ duration: 0.6, ease: luxe, delay: i * 0.06 }}
                      >
                        <Icon name={icons[name]} strokeWidth={1.2} className="h-auto w-full" />
                      </motion.div>
                    )),
                  )}
                </AnimatePresence>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
