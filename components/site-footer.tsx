import { navLinks, site } from "@/lib/content";
import { whatsappLink } from "@/lib/whatsapp";

/** A letter close: one line, a sign-off, the real links. */
export function SiteFooter() {
  return (
    <footer id="site-footer" className="on-night bg-night text-night-ink">
      <div className="container pb-[var(--space-xl)] pt-[var(--section-gap-s)]">
        <div className="grid gap-[var(--space-2xl)] lg:grid-cols-12 lg:gap-[var(--gap-columns)]">
          <div className="lg:col-span-7">
            <p data-reveal className="max-w-[20ch] font-display text-[length:var(--text-display-s)] font-light leading-[1.06] tracking-[-0.025em]">
              Got a date in mind? Let us light the room.
            </p>
            <a href="#book" className="btn btn-primary mt-[var(--space-xl)]">
              Book a room
            </a>
            <p className="mt-[var(--space-2xl)] text-night-muted">With love,</p>
            <p className="mt-[var(--space-xs)] font-outlier text-[clamp(2.6rem,5vw,4rem)] italic leading-none">{site.name}</p>
            <p className="mt-[var(--space-sm)] text-sm text-night-muted">{site.location}</p>
          </div>

          <nav aria-label="Footer" className="lg:col-span-2 lg:col-start-9">
            <p className="text-sm text-night-muted">Explore</p>
            <ul className="mt-[var(--space-md)] space-y-[var(--space-xs)]">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="hover:underline">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-2">
            <p className="text-sm text-night-muted">Say hello</p>
            <ul className="mt-[var(--space-md)] space-y-[var(--space-xs)]">
              <li>
                <a href={whatsappLink()} target="_blank" rel="noreferrer" className="hover:underline">
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={site.instagramUrl} target="_blank" rel="noreferrer" className="hover:underline">
                  Instagram
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="hover:underline">
                  {site.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-[var(--space-3xl)] flex flex-col justify-between gap-[var(--space-sm)] border-t border-night-ink/15 pb-24 pt-[var(--space-lg)] text-sm text-night-muted sm:flex-row sm:pb-0">
          <p>© {new Date().getFullYear()} Evenemont. Luxury room styling, {site.location}.</p>
          <a href="#top" className="hover:underline">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
