import { navLinks, occasions, site } from "@/lib/content";
import { whatsappLink } from "@/lib/whatsapp";
import { Icon } from "@/components/icons";
import { Logo } from "@/components/site-nav";

function Col({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-[0.75rem] font-bold uppercase tracking-[0.16em] text-faint">{title}</p>
      <ul className="mt-5 space-y-3.5 text-[0.925rem]">{children}</ul>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer id="site-footer" data-nav-dark
      className="dark-scope relative overflow-hidden border-t border-line bg-ink-2">
      <div className="shell relative grid grid-cols-2 gap-x-6 gap-y-12 pb-12 pt-20 md:gap-12 lg:grid-cols-[minmax(0,1.6fr)_repeat(3,minmax(0,1fr))]">
        <div className="col-span-2 md:col-span-1">
          <Logo />
          <p className="mt-5 max-w-[30ch] text-[0.925rem] text-muted">A room styling studio for birthdays, surprises, date nights and proposals, in {site.location}.</p>
          <ul className="mt-6 space-y-2.5 text-[0.9rem] text-cream-2">
            <li>
              <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2.5 py-1 transition-colors hover:text-cream">
                <Icon name="mail" className="h-4 w-4 text-gold" />
                {site.email}
              </a>
            </li>
            <li>
              <a href={whatsappLink()} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2.5 py-1 transition-colors hover:text-cream">
                <Icon name="whatsapp" className="h-4 w-4 text-gold" />
                {site.whatsappDisplay}
              </a>
            </li>
            <li className="inline-flex items-center gap-2.5">
              <Icon name="pin" className="h-4 w-4 text-gold" />
              {site.location}
            </li>
          </ul>
        </div>

        <Col title="Explore">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="link text-cream-2 hover:text-cream">
                {l.label}
              </a>
            </li>
          ))}
        </Col>

        <Col title="Occasions">
          {occasions.map((o) => (
            <li key={o.title}>
              <a href="#occasions" className="link text-cream-2 hover:text-cream">
                {o.title}
              </a>
            </li>
          ))}
        </Col>

        <Col title="Say hello">
          <li>
            <a href={whatsappLink()} target="_blank" rel="noreferrer" className="link text-cream-2 hover:text-cream">
              WhatsApp
            </a>
          </li>
          <li>
            <a href={site.instagramUrl} target="_blank" rel="noreferrer" className="link text-cream-2 hover:text-cream">
              Instagram
            </a>
          </li>
          <li>
            <a href="#book" className="link text-cream-2 hover:text-cream">
              Book a room
            </a>
          </li>
        </Col>
      </div>

      <div className="shell">
        <div className="flex flex-col justify-between gap-3 border-t border-line py-7 text-[0.85rem] text-faint sm:flex-row">
          <p>© {new Date().getFullYear()} Evenemont. Luxury room styling, {site.location}.</p>
          <a href="#top" className="link self-start py-1 hover:text-cream-2">
            Back to top
          </a>
        </div>
      </div>

      <p
        aria-hidden
        className="pointer-events-none select-none whitespace-nowrap pb-20 text-center font-serif text-[21vw] italic leading-[0.78] tracking-[-0.03em] text-transparent [-webkit-background-clip:text] [background-clip:text] bg-[linear-gradient(to_bottom,rgb(232_198_144/0.3),rgb(232_198_144/0))] sm:pb-0"
      >
        {site.name}
      </p>
    </footer>
  );
}
