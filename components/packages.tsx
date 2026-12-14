import { packages } from "@/lib/content";
import { Icon } from "@/components/icons";
import { PlanButton } from "@/components/plan-button";
import { SectionHead } from "@/components/section-head";

/** Three tiers; the one most booked lit with a gold edge. */
export function Packages() {
  return (
    <section
      id="packages"
      aria-labelledby="packages-title"
      className="section relative overflow-x-clip"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[40rem] w-[60rem] -translate-x-1/2 -translate-y-1/3 rounded-full bg-[radial-gradient(closest-side,rgb(232_198_144/0.08),transparent)]"
      />
      <div className="shell">
        <SectionHead
          id="packages-title"
          eyebrow="Packages"
          title={
            <>
              Pick a room, <span className="accent">any size.</span>
            </>
          }
          intro="Every room is quoted for your date, palette and space. Start with the one that feels closest."
        />

        <ul className="mt-16 grid items-stretch gap-4 md:grid-cols-3 lg:mt-20 lg:gap-5">
          {packages.map((pkg, i) => (
            <li
              key={pkg.name}
              data-reveal
              style={{ "--i": i } as React.CSSProperties}
              className={`card relative flex flex-col p-8 sm:p-9 ${pkg.featured ? "dark-scope glow-edge md:-my-5 md:py-14" : ""}`}
            >
              {pkg.featured && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-[linear-gradient(180deg,#f3d6a6,var(--color-gold-deep))] px-4 py-1 text-[0.75rem] font-bold text-on-gold shadow-[0_8px_20px_-6px_rgb(232_198_144/0.6)]">
                  Most booked
                </span>
              )}
              <h3 className="text-[1.75rem] font-bold tracking-[-0.045em]">
                {pkg.name}
              </h3>
              <p className="mt-2 text-[0.95rem] text-muted">{pkg.blurb}</p>

              <ul className="mt-7 flex-1 space-y-3.5 border-t border-line pt-7">
                {pkg.inclusions.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-[0.95rem] font-medium text-cream-2"
                  >
                    <span
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md ${pkg.featured ? "bg-gold text-on-gold" : "bg-surface-3 text-gold"}`}
                    >
                      <Icon
                        name="check"
                        className="h-3.5 w-3.5"
                        strokeWidth={2.4}
                      />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              <PlanButton
                pkg={pkg.name}
                className={`btn mt-9 w-full ${pkg.featured ? "btn-gold" : "btn-dark"}`}
              >
                Get a {pkg.name} quote
              </PlanButton>
            </li>
          ))}
        </ul>

        <p
          data-reveal
          className="mt-14 flex flex-wrap items-center justify-center gap-3 text-[0.875rem] text-muted"
        >
          <span className="chip">
            <Icon name="calendar" className="h-4 w-4 text-gold" />A deposit
            locks your date
          </span>
          <span className="chip">
            <Icon name="whatsapp" className="h-4 w-4 text-gold" />
            Details shared on WhatsApp
          </span>
        </p>
      </div>
    </section>
  );
}
