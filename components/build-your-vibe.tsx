"use client";

import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { site, vibeBuilder } from "@/lib/content";

function buildWhatsAppLink(message: string) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function BuildYourVibe() {
  const [occasion, setOccasion] = useState(vibeBuilder.occasions[0]);
  const [palette, setPalette] = useState(vibeBuilder.palettes[0]);
  const [extras, setExtras] = useState<string[]>(["candles", "flowers"]);
  const reduceMotion = useReducedMotion();

  const toggleExtra = (extra: string) => {
    setExtras((prev) => (prev.includes(extra) ? prev.filter((e) => e !== extra) : [...prev, extra]));
  };

  const summary = useMemo(() => {
    const extrasText = extras.length > 0 ? extras.join(", ") : "no extras (keeping it minimal)";
    return `A ${occasion.toLowerCase()} in ${palette.name}, with ${extrasText}.`;
  }, [occasion, palette, extras]);

  const waLink = useMemo(() => {
    const msg = `Hi Evenemont! I'd love to plan a room.\n\nOccasion: ${occasion}\nPalette: ${palette.name}\nExtras: ${extras.length ? extras.join(", ") : "none"}\n\nCan you help me plan this?`;
    return buildWhatsAppLink(msg);
  }, [occasion, palette, extras]);

  return (
    <section id="build-your-vibe" className="bg-cream px-5 py-24 md:px-10 md:py-36 lg:py-44">
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-16 flex flex-col items-start justify-between gap-6 border-b hairline pb-8 md:mb-20 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-muted">
              <span className="mr-3 inline-block h-[5px] w-[5px] translate-y-[-2px] rounded-full bg-cherry align-middle" aria-hidden />
              Build your vibe
            </p>
            <h2 className="mt-6 font-serif text-[clamp(48px,7.2vw,124px)] leading-[0.86] tracking-[-0.04em] text-cocoa">
              Play a little. <span className="italic text-cherry">We’ll handle</span> the rest.
            </h2>
          </div>
          <p className="max-w-[300px] text-[14px] leading-[1.8] text-muted md:text-right">
            Pick the mood. We’ll turn it into a room.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div className="space-y-10">
            <fieldset>
              <legend className="mb-4 font-sans text-[11px] uppercase tracking-[0.24em] text-muted">Occasion</legend>
              <div className="flex flex-wrap gap-3">
                {vibeBuilder.occasions.map((o) => {
                  const active = o === occasion;
                  return (
                    <button
                      key={o}
                      type="button"
                      onClick={() => setOccasion(o)}
                      aria-pressed={active}
                      className="rounded-full border px-5 py-2.5 text-[13px] tracking-[0.01em] transition-colors duration-300"
                      style={{
                        borderColor: active ? "#2B1B18" : "rgba(43,27,24,0.2)",
                        backgroundColor: active ? "#2B1B18" : "transparent",
                        color: active ? "#F7F1EA" : "#2B1B18",
                      }}
                    >
                      {o}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <fieldset>
              <legend className="mb-4 font-sans text-[11px] uppercase tracking-[0.24em] text-muted">Palette</legend>
              <div className="flex flex-wrap gap-3">
                {vibeBuilder.palettes.map((p) => {
                  const active = p.name === palette.name;
                  return (
                    <button
                      key={p.name}
                      type="button"
                      onClick={() => setPalette(p)}
                      aria-pressed={active}
                      className="inline-flex items-center gap-3 rounded-full border px-5 py-2.5 text-[13px] tracking-[0.01em] transition-colors duration-300"
                      style={{
                        borderColor: active ? "#2B1B18" : "rgba(43,27,24,0.2)",
                        backgroundColor: active ? "#2B1B18" : "transparent",
                        color: active ? "#F7F1EA" : "#2B1B18",
                      }}
                    >
                      <span className="inline-block h-3.5 w-3.5 rounded-full border border-[rgba(43,27,24,0.2)]" style={{ backgroundColor: p.color }} aria-hidden />
                      {p.name}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <fieldset>
              <legend className="mb-4 font-sans text-[11px] uppercase tracking-[0.24em] text-muted">Extras</legend>
              <div className="flex flex-wrap gap-3">
                {vibeBuilder.extras.map((e) => {
                  const active = extras.includes(e);
                  return (
                    <button
                      key={e}
                      type="button"
                      onClick={() => toggleExtra(e)}
                      aria-pressed={active}
                      className="rounded-full border px-5 py-2.5 text-[13px] tracking-[0.01em] transition-colors duration-300"
                      style={{
                        borderColor: active ? "#2B1B18" : "rgba(43,27,24,0.2)",
                        backgroundColor: active ? "#2B1B18" : "transparent",
                        color: active ? "#F7F1EA" : "#2B1B18",
                      }}
                    >
                      <span className="mr-2 inline-block" aria-hidden>{active ? "●" : "○"}</span>
                      {e}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <p className="max-w-[520px] text-[14px] leading-[1.85] text-muted">
              This is just a starting point. We’ll refine everything together on WhatsApp.
            </p>
          </div>

          <div className="lg:pt-2">
            <motion.div
              className="border border-[rgba(43,27,24,0.15)] bg-[#FCFAF7] p-4 md:p-5"
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative overflow-hidden border border-[rgba(43,27,24,0.12)]">
                <motion.div className="aspect-[4/4.8] w-full" animate={{ backgroundColor: palette.color }} transition={{ duration: 0.5, ease: "easeOut" }} />
                <div className="absolute inset-0 flex flex-col justify-between p-6 md:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-sans text-[10px] uppercase tracking-[0.26em] text-cocoa/80">Your vibe</span>
                    <span className="font-script text-[28px] leading-none text-cocoa/75">{occasion.toLowerCase()}</span>
                  </div>
                  <div>
                    <p className="font-serif text-[clamp(36px,4.5vw,64px)] leading-[0.9] tracking-[-0.03em] text-cocoa">
                      {occasion.toLowerCase()}.
                    </p>
                    <p className="mt-4 max-w-[320px] font-sans text-[13px] leading-[1.75] text-cocoa/80">
                      {summary}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                <div className="flex flex-wrap gap-x-4 gap-y-2 text-[11px] uppercase tracking-[0.18em] text-muted">
                  <span>{palette.name}</span>
                  {extras.slice(0, 3).map((e) => (
                    <span key={e} className="flex items-center gap-2">
                      <span className="inline-block h-[3px] w-[3px] rounded-full bg-cherry" aria-hidden />
                      {e}
                    </span>
                  ))}
                  {extras.length > 3 && <span>+{extras.length - 3}</span>}
                </div>
                <a
                  href={waLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center bg-cocoa px-6 py-4 text-[11px] uppercase tracking-[0.2em] text-cream transition-colors duration-300 hover:bg-cherry"
                >
                  Send this to us on WhatsApp
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
