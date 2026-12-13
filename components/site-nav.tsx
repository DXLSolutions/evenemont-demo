"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { heroContent, navLinks, site } from "@/lib/content";
import { luxe } from "@/lib/motion";

function Wordmark({ className = "" }: { className?: string }) {
  return (
    <a href="#top" aria-label="Evenemont, back to top" className={`font-outlier italic leading-none tracking-[-0.02em] text-ink ${className}`}>
      {site.name}
    </a>
  );
}

function MenuButton({ open, onClick }: { open: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={open}
      aria-controls="mobile-menu"
      aria-label={open ? "Close menu" : "Open menu"}
      className="relative flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-rule lg:hidden"
    >
      <motion.span
        className="absolute h-px w-5 bg-ink"
        animate={open ? { rotate: 45, y: 0 } : { rotate: 0, y: -4 }}
        transition={{ duration: 0.4, ease: luxe }}
      />
      <motion.span
        className="absolute h-px w-5 bg-ink"
        animate={open ? { rotate: -45, y: 0 } : { rotate: 0, y: 4 }}
        transition={{ duration: 0.4, ease: luxe }}
      />
    </button>
  );
}

/** A masthead at the top of the page, and a slim bar that returns when you scroll back up. */
export function SiteNav() {
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => {
    const prev = scrollY.getPrevious() ?? 0;
    setCompact(v > 600 && v < prev);
  });

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const links = (
    <ul className="flex items-center gap-[var(--space-xl)]">
      {navLinks.map((link) => (
        <li key={link.href}>
          <a href={link.href} className="text-sm text-ink-2 underline-offset-[0.3em] transition-colors duration-200 hover:text-ink hover:underline">
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  );

  return (
    <>
      <header className="relative z-[300]">
        <div className="container">
          <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-[var(--space-md)] py-[var(--space-md)] md:py-[var(--space-lg)]">
            <p className="hidden text-sm text-muted md:block">{heroContent.status}</p>
            <span className="md:hidden" />
            <Wordmark className="text-[2rem] md:text-[2.6rem]" />
            <div className="flex items-center justify-end gap-[var(--space-sm)]">
              <a href="#book" className="btn btn-line btn-sm hidden sm:inline-flex">
                Book a room
              </a>
              <MenuButton open={open} onClick={() => setOpen((o) => !o)} />
            </div>
          </div>
          <nav aria-label="Main" className="hidden justify-center border-t border-rule py-[var(--space-sm)] lg:flex">
            {links}
          </nav>
        </div>
      </header>

      <AnimatePresence>
        {compact && !open && (
          <motion.div
            key="compact"
            className="fixed inset-x-0 top-0 z-[300] border-b border-rule bg-paper/90 backdrop-blur-md"
            initial={{ y: "-100%" }}
            animate={{ y: "0%" }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.35, ease: luxe }}
          >
            <div className="container flex h-16 items-center justify-between gap-[var(--space-lg)]">
              <Wordmark className="text-[1.6rem]" />
              <nav aria-label="Sections" className="hidden lg:block">
                {links}
              </nav>
              <div className="flex items-center gap-[var(--space-sm)]">
                <a href="#book" className="btn btn-primary btn-sm">
                  Book a room
                </a>
                <MenuButton open={open} onClick={() => setOpen((o) => !o)} />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-[400] flex flex-col overflow-y-auto bg-paper-2 lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.5, ease: luxe }}
          >
            <div className="container flex items-center justify-between py-[var(--space-md)]">
              <Wordmark className="text-[2rem]" />
              <MenuButton open={open} onClick={() => setOpen(false)} />
            </div>
            <ul className="container mt-[var(--space-xl)] flex flex-col">
              {[...navLinks, { label: "Book a room", href: "#book" }].map((link, i) => (
                <li key={link.href} className="overflow-hidden border-b border-rule">
                  <motion.a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block py-[var(--space-sm)] font-display text-[clamp(2rem,9vw,3rem)] font-light leading-tight tracking-[-0.02em] text-ink"
                    initial={{ y: "100%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.6, ease: luxe, delay: 0.15 + i * 0.04 }}
                  >
                    {link.label}
                  </motion.a>
                </li>
              ))}
            </ul>
            <div className="container mt-auto space-y-1 py-[var(--space-xl)] text-muted">
              <a href={site.instagramUrl} target="_blank" rel="noreferrer" className="link text-ink">
                {site.instagram}
              </a>
              <p>{site.location}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
