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
    <div data-reveal className={`${center ? "mx-auto max-w-[46rem] text-center" : "max-w-[40rem]"} ${className}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 id={id} className={eyebrow ? "mt-5" : ""}>
        {title}
      </h2>
      {intro && <p className={`lead mt-6 ${center ? "mx-auto max-w-[36rem]" : "max-w-[34rem]"}`}>{intro}</p>}
    </div>
  );
}
