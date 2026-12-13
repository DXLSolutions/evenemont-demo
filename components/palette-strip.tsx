type StripProps = {
  name: string;
  base: string;
  accent: string;
  showName?: boolean;
  className?: string;
  style?: React.CSSProperties;
};

/** A cotton sample strip, stained at the tip with one palette. */
export function PaletteStrip({ name, base, accent, showName = true, className = "", style }: StripProps) {
  return (
    <span
      className={`strip relative flex h-full w-full items-end justify-center pb-[var(--space-md)] shadow-[var(--shadow-card)] ${className}`}
      style={{ "--stain-a": accent, "--stain-b": base, ...style } as React.CSSProperties}
    >
      {showName && <span className="rotate-180 text-[0.8rem] leading-none text-ink [writing-mode:vertical-rl]">{name}</span>}
    </span>
  );
}
