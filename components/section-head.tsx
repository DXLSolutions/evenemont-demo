type SectionHeadProps = {
  id: string;
  eyebrow?: string;
  title: React.ReactNode;
  intro?: string;
  align?: "center" | "left";
  className?: string;
};

/** Eyebrow, a heavy headline with one lit serif word, and one line under it. */
export function SectionHead({ id, eyebrow, title, intro, align = "center", className = "" }: SectionHeadProps) {
  const center = align === "center";
  return (
    <div data-reveal className={`${center ? "mx-auto max-w-184 text-center" : "max-w-160"} ${className}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 id={id} className={eyebrow ? "mt-5" : ""}>
        {title}
      </h2>
      {intro && <p className={`lead mt-6 ${center ? "mx-auto max-w-xl" : "max-w-136"}`}>{intro}</p>}
    </div>
  );
}
