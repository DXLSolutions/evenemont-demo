"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { navLinks, site } from "@/lib/content";
import { luxe } from "@/lib/motion";
import { scrollToId } from "@/lib/plan";
import { Icon } from "@/components/icons";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <a href="#top" aria-label="Evenemont, back to top" className={`group flex items-center gap-2.5 ${className}`}>
      <span className="tile h-9 w-9 rounded-[11px] font-serif text-[1.45rem] italic leading-none transition-transform duration-500 ease-[var(--ease-out)] group-hover:rotate-[-8deg]">
        e
      </span>
      <span className="font-display text-[1.3rem] font-bold tracking-[-0.04em] text-cream">
        evene<span className="text-gold">mont</span>
      </span>
    </a>
  );
}

function MenuButton({ open, onClick, ref }: { open: boolean; onClick: () => void; ref: React.Ref<HTMLButtonElement> }) {
  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      aria-expanded={open}
      aria-controls="mobile-menu"
      aria-label={open ? "Close menu" : "Open menu"}
      className="relative flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-line-2 bg-surface lg:hidden"
    >
      <motion.span className="absolute h-[1.5px] w-[18px] rounded bg-cream" animate={open ? { rotate: 45, y: 0 } : { rotate: 0, y: -3.5 }} transition={{ duration: 0.45, ease: luxe }} />
      <motion.span className="absolute h-[1.5px] w-[18px] rounded bg-cream" animate={open ? { rotate: -45, y: 0 } : { rotate: 0, y: 3.5 }} transition={{ duration: 0.45, ease: luxe }} />
    </button>
  );
}

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  const [onDark, setOnDark] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);

  useMotionValueEvent(scrollY, "change", (v) => {
    setScrolled(v > 20);
    const line = (parseInt(getComputedStyle(document.documentElement).getPropertyValue("--nav-h")) || 72) / 2;
    const dark = Array.from(document.querySelectorAll<HTMLElement>("[data-nav-dark]")).some((el) => {
      const r = el.getBoundingClientRect();
      return r.top <= line && r.bottom >= line;
    });
    setOnDark(dark);
  });

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    // The menu covers the page: keep focus and assistive tech inside it while it is open.
    const behind = ["main", "site-footer"].map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    behind.forEach((el) => (el.inert = true));
    document.body.style.overflow = "hidden";
    window.__lenis?.stop();
    window.addEventListener("keydown", onKey);
    requestAnimationFrame(() => menu.current?.querySelector<HTMLElement>("a")?.focus());
    const button = menuButton.current;
    return () => {
      behind.forEach((el) => (el.inert = false));
      document.body.style.overflow = "";
      window.__lenis?.start();
      window.removeEventListener("keydown", onKey);
      if (document.activeElement === document.body || menu.current?.contains(document.activeElement)) button?.focus({ preventScroll: true });
    };
  }, [open]);

  return (
    <>
      <header
        className={`${onDark && !open ? "dark-scope" : ""} fixed inset-x-0 top-0 z-[300] border-b transition-[background-color,border-color,backdrop-filter] duration-500 ${
          scrolled || open ? "border-line bg-ink/75 backdrop-blur-xl backdrop-saturate-150" : "border-transparent bg-transparent"
        }`}
      >
        <div className="shell flex h-[var(--nav-h)] items-center justify-between gap-6">
          <Logo />

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="rounded-lg px-4 py-2 text-[0.925rem] font-medium text-cream-2 transition-colors duration-300 hover:bg-cream/[0.05] hover:text-cream">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={site.instagramUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Evenemont on Instagram"
              className="hidden h-11 w-11 items-center justify-center rounded-xl border border-line-2 text-cream-2 transition-colors hover:text-cream sm:flex"
            >
              <Icon name="instagram" className="h-[18px] w-[18px]" />
            </a>
            <a href="#book" className="btn btn-gold btn-sm hidden sm:inline-flex">
              Book a room
              <Icon name="arrow" className="btn-arrow h-4 w-4" strokeWidth={2} />
            </a>
            <MenuButton ref={menuButton} open={open} onClick={() => setOpen((o) => !o)} />
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={menu}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-[290] flex flex-col overflow-y-auto bg-ink/95 pt-[var(--nav-h)] backdrop-blur-2xl lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.3 } }}
            transition={{ duration: 0.4, ease: luxe }}
          >
            <ul className="shell mt-6 flex flex-col">
              {[...navLinks, { label: "Book a room", href: "#book" }].map((link, i) => (
                <li key={link.href} className="overflow-hidden border-b border-line">
                  <motion.a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      setOpen(false);
                      requestAnimationFrame(() => requestAnimationFrame(() => scrollToId(link.href.slice(1))));
                    }}
                    className="flex items-center justify-between py-4 font-display text-[clamp(1.9rem,8vw,2.6rem)] font-bold tracking-[-0.04em] text-cream"
                    initial={{ y: "110%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.7, ease: luxe, delay: 0.06 + i * 0.05 }}
                  >
                    {link.label}
                    <Icon name="arrow" className="h-5 w-5 -rotate-45 text-gold" />
                  </motion.a>
                </li>
              ))}
            </ul>
            <div className="shell mt-auto flex items-center justify-between py-10 text-sm text-muted">
              <a href={site.instagramUrl} target="_blank" rel="noreferrer" className="text-cream">
                {site.instagram}
              </a>
              <span>{site.location}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
