type SectionTitleProps = {
  id: string;
  /** A question, six words or fewer. */
  title: string;
  /** One line under the question. */
  intro?: string;
  /** Light type for night sections. */
  night?: boolean;
  className?: string;
};

/** Every section opens on the question it answers. */
export function SectionTitle({ id, title, intro, night, className = "" }: SectionTitleProps) {
  return (
    <div data-reveal className={`max-w-[46rem] ${className}`}>
      <h2 id={id} className={night ? "text-night-ink" : undefined}>
        {title}
      </h2>
      {intro && <p className={`lead mt-[var(--space-lg)] ${night ? "text-night-muted" : "text-muted"}`}>{intro}</p>}
    </div>
  );
}
