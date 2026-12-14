import { marquee, stats, vibeBuilder } from "@/lib/content";
import { Icon, type IconName } from "@/components/icons";

const detailIcon: Record<string, IconName> = {
  Candles: "candle",
  "Taper candles": "candle",
  Balloons: "balloon",
  "Balloon garlands": "balloon",
  "Neon signs": "neon",
  "Custom signage": "neon",
  Florals: "flower",
  "Rose petals": "petal",
  Bows: "bow",
  "Photo corners": "camera",
};

function Row({ items, icon, reverse, time }: { items: { label: string; icon: React.ReactNode }[]; icon?: boolean; reverse?: boolean; time: string }) {
  const loop = [...items, ...items];
  return (
    <div className="marquee overflow-hidden py-1.5">
      <ul className="marquee-track" data-reverse={reverse ? "" : undefined} style={{ "--marquee-time": time } as React.CSSProperties}>
        {loop.map((it, i) => (
          <li key={i} aria-hidden={i >= items.length} className="chip shrink-0 gap-2.5 py-2 pl-2 pr-5 text-[0.9rem] text-cream-2">
            {icon !== false && <span className="flex h-8 w-8 items-center justify-center rounded-full bg-surface-3 text-gold">{it.icon}</span>}
            {it.label}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** What we style, where we go, and a few plain facts. */
export function Highlights() {
  const occasionRow = marquee.occasions.map((label) => ({
    label,
    icon: <Icon name={label.startsWith("Phase") || label.startsWith("DHA") || label === "Clifton" ? "pin" : "sparkle"} className="h-4 w-4" />,
  }));
  const detailRow = [
    ...marquee.details.map((label) => ({ label, icon: <Icon name={detailIcon[label] ?? "sparkle"} className="h-4 w-4" /> })),
    ...vibeBuilder.palettes.map((p) => ({
      label: p.name,
      icon: <span className="h-4 w-4 rounded-full" style={{ background: `linear-gradient(135deg, ${p.base} 50%, ${p.accent} 50%)` }} />,
    })),
  ];

  return (
    <section aria-label="What we style" className="relative border-y border-line bg-ink-2 py-14">
      <p className="text-center text-[0.875rem] font-medium text-muted">Styled for every kind of moment, all across DHA and Clifton</p>
      <div className="mt-7 space-y-2">
        <Row items={occasionRow} time="55s" />
        <Row items={detailRow} reverse time="70s" />
      </div>

      <ul className="shell mt-14 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        {stats.map((s, i) => (
          <li key={s.label} data-reveal style={{ "--i": i } as React.CSSProperties} className="card card-hover overflow-hidden p-6 sm:p-7">
            <div aria-hidden className="absolute -bottom-10 -right-10 h-32 w-32 rounded-full bg-[radial-gradient(closest-side,rgb(201_71_107/0.25),transparent)]" />
            <p className="relative font-display text-[clamp(1.9rem,3vw,2.6rem)] font-bold leading-none tracking-[-0.05em] text-cream">{s.value}</p>
            <p className="relative mt-3 text-[0.9rem] text-muted">{s.label}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
