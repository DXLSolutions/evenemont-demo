"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { navLinks, site } from "@/lib/content";
import { luxe } from "@/lib/motion";

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => {
    const prev = scrollY.getPrevious() ?? 0;
    setSolid(v > 40);
    setHidden(v > prev && v > 320 && !open);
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

  return (
    <>
      <motion.header
        className={`fixed inset-x-0 top-0 z-[100] transition-colors duration-700 ${
          solid && !open ? "bg-velvet/75 backdrop-blur-xl" : "bg-transparent"
        }`}
        animate={{ y: hidden ? "-100%" : "0%" }}
        transition={{ duration: 0.7, ease: luxe }}
      >
        <nav
          aria-label="Main"
          className="mx-auto flex max-w-[1500px] items-center justify-between gap-6 px-5 py-4 md:px-10 md:py-5"
        >
          <a
            href="#top"
            className="font-serif text-[1.7rem] italic leading-none tracking-[-0.02em]"
            aria-label="Evenemont, back to top"
          >
            {site.name}
          </a>

          <ul className="hidden items-center gap-9 lg:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="link-draw text-[0.95rem] text-candle/85 hover:text-candle">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <a href="#book" className="btn btn-cherry hidden px-5 py-2.5 text-sm sm:inline-flex">
              Book a room
            </a>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="relative flex h-11 w-11 items-center justify-center rounded-full border hairline lg:hidden"
            >
              <motion.span
                className="absolute h-px w-5 bg-candle"
                animate={open ? { rotate: 45, y: 0 } : { rotate: 0, y: -4 }}
                transition={{ duration: 0.5, ease: luxe }}
              />
              <motion.span
                className="absolute h-px w-5 bg-candle"
                animate={open ? { rotate: -45, y: 0 } : { rotate: 0, y: 4 }}
                transition={{ duration: 0.5, ease: luxe }}
              />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-[95] flex flex-col justify-between overflow-y-auto bg-velvet px-6 pb-10 pt-28 lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.8, ease: luxe }}
          >
            <ul className="flex flex-col">
              {[...navLinks, { label: "Book a room", href: "#book" }].map((link, i) => (
                <li key={link.href} className="overflow-hidden border-b hairline">
                  <motion.a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block py-3 font-serif text-[clamp(2.2rem,10vw,3.5rem)] lowercase leading-tight tracking-[-0.02em]"
                    initial={{ y: "100%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.9, ease: luxe, delay: 0.25 + i * 0.05 }}
                  >
                    {link.label}
                  </motion.a>
                </li>
              ))}
            </ul>
            <div className="mt-10 space-y-1 text-smoke">
              <a href={site.instagramUrl} target="_blank" rel="noreferrer" className="link-draw link-under text-candle">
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
