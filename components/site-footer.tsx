import { site } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="bg-cream px-5 pt-20 pb-10 md:px-10 md:pt-28 md:pb-12">
      <div className="mx-auto max-w-[1600px]">
        <div className="border-t hairline pt-10 md:pt-14">
          <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
            <div className="space-y-4">
              <p className="font-sans text-[11px] uppercase tracking-[0.26em] text-muted">
                The details
              </p>
              <div className="flex flex-col gap-2 text-[15px] leading-[1.8] text-cocoa">
                <a href={site.instagramUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 transition-colors duration-300 hover:text-cherry">
                  <span className="text-muted">Instagram</span>
                  <span>{site.instagram}</span>
                </a>
                <p><span className="text-muted">Where</span> {site.location}</p>
                <a href={`https://wa.me/${site.whatsappNumber}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 transition-colors duration-300 hover:text-cherry">
                  <span className="text-muted">WhatsApp</span>
                  <span>{site.whatsappDisplay}</span>
                </a>
              </div>
            </div>

            <div className="max-w-[320px] md:text-right">
              <p className="font-serif text-[28px] italic leading-[1.1] tracking-[-0.02em] text-cocoa">
                Soft luxury, a little bit crazy.
              </p>
              <p className="mt-4 text-[12px] leading-[1.7] tracking-[0.02em] text-muted">
                &copy; {new Date().getFullYear()} Evenemont. All rights reserved.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 overflow-hidden md:mt-24">
          <p className="select-none font-serif text-[clamp(56px,17vw,260px)] leading-[0.76] tracking-[-0.055em] text-cocoa" aria-label="Evenemont">
            evenemont
          </p>
        </div>
      </div>
    </footer>
  );
}
