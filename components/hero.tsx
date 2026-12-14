import Image from "next/image";
import {
  heroContent,
  heroPerks,
  heroRotate,
  lookbookItems,
  vibeBuilder,
} from "@/lib/content";
import { Icon } from "@/components/icons";
import { TypedWord } from "@/components/typed-word";

const d = (i: number) => ({ "--i": i }) as React.CSSProperties;
const f = (i: number) => ({ "--d": i }) as React.CSSProperties;

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <p className="text-[0.75rem] font-medium text-muted">{label}</p>
      <div className="mt-1.5">{children}</div>
    </div>
  );
}

/** The room planner, as a window, with its status cards floating around it. */
function Planner() {
  return (
    <div className="relative mx-auto w-full max-w-[36rem] lg:mr-0">
      <div
        aria-hidden
        className="absolute -inset-[12%] -z-10 rounded-full bg-[radial-gradient(closest-side,rgb(201_71_107/0.35),transparent)] blur-2xl"
      />
      <div
        aria-hidden
        className="absolute -bottom-[10%] -right-[6%] -z-10 h-[70%] w-[70%] rounded-full bg-[radial-gradient(closest-side,rgb(232_198_144/0.3),transparent)] blur-2xl"
      />

      <div
        className="dark-scope hero-in card overflow-hidden rounded-[var(--radius-xl)] border-line-2 shadow-[0_50px_100px_-40px_rgb(0_0_0/0.9)]"
        style={d(3)}
      >
        <div className="flex items-center gap-3 border-b border-line px-5 py-3.5">
          <span className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-deep" />
            <span className="h-2.5 w-2.5 rounded-full bg-gold-deep" />
            <span className="h-2.5 w-2.5 rounded-full bg-mint/80" />
          </span>
          <span className="truncate text-[0.85rem] font-semibold text-cream">
            Signature room, Phase 6
          </span>
        </div>

        <div className="grid sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <div className="hidden flex-col gap-5 border-r border-line p-5 pb-16 sm:flex">
            <p className="flex items-center gap-2 text-[0.875rem] font-semibold text-cream">
              <Icon name="wand" className="h-4 w-4 text-gold" />
              The plan
            </p>
            <Field label="Occasion">
              <div className="rounded-lg border border-line-2 bg-ink/50 px-3 py-2 text-[0.85rem] font-medium text-cream">
                Birthday
              </div>
            </Field>
            <Field label="Palette">
              <div className="flex gap-1.5">
                {vibeBuilder.palettes.map((p, i) => (
                  <span
                    key={p.name}
                    className={`h-6 w-6 rounded-full shadow-[inset_0_0_0_1px_rgb(255_255_255/0.15)] ${i === 0 ? "ring-2 ring-gold ring-offset-2 ring-offset-surface-2" : ""}`}
                    style={{
                      background: `linear-gradient(135deg, ${p.base} 50%, ${p.accent} 50%)`,
                    }}
                  />
                ))}
              </div>
            </Field>
            <Field label="Details">
              <div className="flex flex-wrap gap-1.5">
                {["candles", "balloons", "neon"].map((x) => (
                  <span
                    key={x}
                    className="rounded-md bg-gold/10 px-2 py-1 text-[0.75rem] font-medium text-gold"
                  >
                    {x}
                  </span>
                ))}
              </div>
            </Field>
          </div>

          <div className="p-3 sm:p-4">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-md)]">
              <Image
                src={heroContent.image}
                alt={heroContent.imageAlt}
                fill
                priority
                sizes="(min-width: 1024px) 340px, (min-width: 640px) 50vw, 90vw"
                className="object-cover object-[45%_center]"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-[linear-gradient(to_top,rgb(13_10_11/0.7),transparent_45%)]"
              />
              <p className="absolute bottom-12 left-4 right-4 flex items-end justify-between text-[0.8rem]">
                <span className="font-semibold text-cream">
                  {lookbookItems[0].caption}
                </span>
                <span className="text-cream-2/80">
                  {lookbookItems[0].place}
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>

      <div
        className="hero-pop absolute -right-4 -top-12 hidden sm:block"
        style={d(0)}
      >
        <div
          className="glass float flex items-center gap-3 rounded-2xl py-2.5 pl-2.5 pr-3.5"
          style={f(0)}
        >
          <span className="tile tile-rose h-9 w-9 rounded-[10px]">
            <Icon name="calendar" className="h-[18px] w-[18px]" />
          </span>
          <span className="text-[0.85rem] font-semibold text-cream">
            Reveal at 8 pm
          </span>
          <span className="rounded-md bg-mint/10 px-2 py-0.5 text-[0.75rem] font-semibold text-mint">
            Ready
          </span>
        </div>
      </div>

      <div
        className="hero-pop absolute right-[-5%] top-[38%] hidden xl:block"
        style={d(1)}
      >
        <div
          className="glass float flex items-center gap-3 rounded-2xl p-3 pr-5"
          style={f(1)}
        >
          <span
            className="relative h-12 w-12 rounded-full"
            style={{
              background: `conic-gradient(${vibeBuilder.palettes
                .map(
                  (p, i, a) =>
                    `${p.accent} ${(i / a.length) * 100}% ${((i + 1) / a.length) * 100}%`,
                )
                .join(",")})`,
            }}
          >
            <span className="absolute inset-[5px] flex items-center justify-center rounded-full bg-surface text-[0.85rem] font-bold text-cream">
              5
            </span>
          </span>
          <span className="leading-tight">
            <span className="block text-[0.9rem] font-bold text-cream">
              Palettes
            </span>
            <span className="block text-[0.75rem] text-muted">
              pick one, or bring yours
            </span>
          </span>
        </div>
      </div>

      <div
        className="hero-pop absolute -bottom-6 -left-4 hidden sm:block lg:-left-10"
        style={d(2)}
      >
        <div
          className="glass float flex items-center gap-3 rounded-2xl p-3 pr-4"
          style={f(2)}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-gold/10 text-gold">
            <Icon name="wand" className="h-[18px] w-[18px]" />
          </span>
          <span className="leading-tight">
            <span className="block text-[0.95rem] font-bold text-cream">
              +6 details
            </span>
            <span className="block text-[0.75rem] text-muted">
              styled to the palette
            </span>
          </span>
        </div>
      </div>

      <div
        className="hero-pop absolute -bottom-6 left-6 right-6 sm:left-auto sm:-right-4"
        style={d(3)}
      >
        <div
          className="glass float flex items-center gap-3 rounded-2xl p-2.5 pr-5"
          style={f(3)}
        >
          <span className="tile h-9 w-9 rounded-[10px]">
            <Icon name="sparkle" className="h-4 w-4" />
          </span>
          <span className="text-[0.875rem] font-semibold text-cream">
            Setup and teardown, <span className="text-gold">handled</span>
          </span>
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="grid-bg absolute inset-0" />
        <div className="absolute left-[-10%] top-[-20%] h-[50rem] w-[50rem] rounded-full bg-[radial-gradient(closest-side,rgb(201_71_107/0.16),transparent)]" />
        <div className="absolute bottom-[-30%] right-[-10%] h-[50rem] w-[50rem] rounded-full bg-[radial-gradient(closest-side,rgb(232_198_144/0.12),transparent)]" />
      </div>

      <div className="shell grid items-center gap-x-14 gap-y-20 pb-24 pt-[calc(var(--nav-h)+56px)] lg:min-h-[100svh] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] xl:grid-cols-[minmax(0,1.15fr)_minmax(0,0.95fr)] lg:pb-20 lg:pt-[calc(var(--nav-h)+40px)]">
        <div>
          <a
            href="#vibe"
            className="hero-in chip group gap-2.5 py-1.5 pl-1.5 pr-4 transition-colors hover:border-gold/40"
            style={d(0)}
          >
            <span className="rounded-full bg-gold px-2.5 py-0.5 text-[0.75rem] font-bold text-white">
              New
            </span>
            Design your room online
            <Icon
              name="arrow"
              className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1"
              strokeWidth={2}
            />
          </a>

          <h1
            id="hero-title"
            className="hero-in mt-7 tracking-[-0.055em]"
            style={d(1)}
          >
            Rooms that
            <br />
            remember{" "}
            <span className="relative inline-block">
              <span className="accent text-[1.12em] tracking-[-0.02em]">
                you.
              </span>
              <svg
                aria-hidden
                viewBox="0 0 200 20"
                preserveAspectRatio="none"
                className="swash absolute -bottom-[0.04em] left-0 h-[0.16em] w-[95%]"
              >
                <defs>
                  <linearGradient id="swash" x1="0" x2="1">
                    <stop offset="0" stopColor="#c9476b" />
                    <stop offset="1" stopColor="#e8c690" />
                  </linearGradient>
                </defs>
                <path
                  d="M3 14 C 50 4, 120 2, 197 9"
                  pathLength={1}
                  fill="none"
                  stroke="url(#swash)"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="hero-in lead mt-8 max-w-[34rem]" style={d(2)}>
            <span className="visually-hidden">
              Styled for birthdays, date nights, surprise parties, anniversaries
              and proposals
            </span>
            <span aria-hidden>
              Styled for{" "}
              <TypedWord
                words={heroRotate}
                className="inline-block min-w-[9.2em] rounded-md border border-gold/25 bg-gold/[0.06] px-2 font-semibold text-cream"
              />
            </span>{" "}
            in DHA, Karachi. Candles, florals and balloons, set before you walk
            in.
          </p>

          <div
            className="hero-in mt-10 flex flex-wrap items-center gap-3"
            style={d(3)}
          >
            <a href={heroContent.primaryCta.href} className="btn btn-gold">
              {heroContent.primaryCta.label}
              <Icon
                name="arrow"
                className="btn-arrow h-[18px] w-[18px]"
                strokeWidth={2}
              />
            </a>
            <a href={heroContent.secondaryCta.href} className="btn btn-dark">
              <Icon name="grid" className="h-[18px] w-[18px]" />
              {heroContent.secondaryCta.label}
            </a>
          </div>

          <ul
            className="hero-in mt-9 flex flex-wrap gap-x-6 gap-y-3 text-[0.875rem] font-medium text-cream-2"
            style={d(4)}
          >
            {heroPerks.map((p) => (
              <li key={p.label} className="flex items-center gap-2">
                <Icon name={p.icon} className="h-4 w-4 text-gold" />
                {p.label}
              </li>
            ))}
          </ul>
        </div>

        <Planner />
      </div>

      <a
        href="#occasions"
        aria-label="Scroll to occasions"
        className="absolute bottom-6 left-1/2 hidden h-10 w-6 -translate-x-1/2 justify-center rounded-full border border-line-2 pt-2 lg:flex"
      >
        <span className="h-2 w-[3px] animate-bounce rounded-full bg-gold" />
      </a>
    </section>
  );
}
