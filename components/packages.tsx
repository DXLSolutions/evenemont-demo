import { packages } from "@/lib/content";
import { PlanButton } from "@/components/plan-button";
import { SectionTitle } from "@/components/section-title";

/** Three tiers on cotton stock; the one most booked is marked by its word and its button. */
export function Packages() {
  return (
    <section id="packages" aria-labelledby="packages-title" className="section">
      <div className="container">
        <SectionTitle
          id="packages-title"
          title="What does it cost?"
          intro="Every room is quoted for your date, palette and space. Start with the one that feels closest."
        />

        <ul className="mt-[var(--space-2xl)] grid gap-[var(--gap-columns)] md:grid-cols-3">
          {packages.map((pkg, i) => (
            <li key={pkg.name} data-reveal style={{ "--i": i } as React.CSSProperties} className="stock stock-frame flex flex-col p-[var(--space-xl)]">
              <div className="flex items-baseline justify-between gap-[var(--space-md)]">
                <h3 className="text-[clamp(2rem,3vw,2.6rem)] font-light tracking-[-0.025em]">{pkg.name}</h3>
                {pkg.featured && <span className="text-sm text-accent-deep">Most booked</span>}
              </div>
              <p className="mt-[var(--space-xs)] text-ink-2">{pkg.blurb}</p>

              <ul className="rule-head mt-[var(--space-xl)] flex-1">
                {pkg.inclusions.map((item) => (
                  <li key={item} className="border-b border-rule py-[var(--space-sm)] text-ink-2">
                    {item}
                  </li>
                ))}
              </ul>

              <PlanButton pkg={pkg.name} className={`btn mt-[var(--space-xl)] w-full ${pkg.featured ? "btn-primary" : "btn-line"}`}>
                Get a {pkg.name} quote
              </PlanButton>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
