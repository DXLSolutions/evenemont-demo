"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { navLinks, site } from "@/lib/content";
import { Sticker } from "@/components/sticker";
import { vars } from "@/lib/css";

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(v > prev && v > 240 && !open);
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
        className="fixed inset-x-0 top-3 z-[100] px-3 md:top-5 md:px-6"
        animate={{ y: hidden ? -110 : 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 32 }}
      >
        <nav
          aria-label="Main"
          className="mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full border-2 border-plum bg-milk/90 py-2 pl-5 pr-2 shadow-[4px_4px_0_#2A0F3D] backdrop-blur-md"
        >
          <a
            href="#top"
            className="group flex items-center gap-2"
            aria-label="Evenemont, back to top"
          >
            <Sticker
              kind="sparkle"
              fill="#FF4FA3"
              className="h-6 w-6 transition-transform duration-500 group-hover:rotate-180"
            />
            <span className="font-display text-2xl font-bold tracking-[-0.03em]">
              {site.name}
            </span>
          </a>

          <ul
            className="hidden items-center lg:flex"
            onMouseLeave={() => setHovered(null)}
          >
            {navLinks.map((link) => (
              <li key={link.href} className="relative">
                <a
                  href={link.href}
                  onMouseEnter={() => setHovered(link.href)}
                  onFocus={() => setHovered(link.href)}
                  className="relative z-10 block rounded-full px-4 py-2 text-[15px] font-semibold"
                >
                  {link.label}
                </a>
                {hovered === link.href && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-butter"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  />
                )}
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href="#book"
              className="btn btn-pink hidden px-5 py-2.5 text-[15px] shadow-none hover:shadow-none sm:inline-flex"
            >
              Book a room
            </a>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-plum bg-lilac lg:hidden"
            >
              <span className="relative block h-3.5 w-5">
                <motion.span
                  className="absolute left-0 top-0 h-0.5 w-5 rounded bg-plum"
                  animate={open ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                />
                <motion.span
                  className="absolute left-0 top-1.5 h-0.5 w-5 rounded bg-plum"
                  animate={{ opacity: open ? 0 : 1 }}
                />
                <motion.span
                  className="absolute left-0 top-3 h-0.5 w-5 rounded bg-plum"
                  animate={open ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                />
              </span>
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-[95] flex flex-col justify-between overflow-y-auto bg-lilac px-6 pb-10 pt-28 lg:hidden"
            initial={{ clipPath: "circle(0% at 92% 6%)" }}
            animate={{ clipPath: "circle(150% at 92% 6%)" }}
            exit={{ clipPath: "circle(0% at 92% 6%)" }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <ul className="flex flex-col gap-2">
              {[...navLinks, { label: "Book a room", href: "#book" }].map(
                (link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.15 + i * 0.05,
                      type: "spring",
                      stiffness: 260,
                      damping: 22,
                    }}
                  >
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="font-display block py-1 text-[clamp(2.5rem,11vw,4rem)] font-semibold leading-tight tracking-[-0.03em]"
                    >
                      {link.label}
                    </a>
                  </motion.li>
                ),
              )}
            </ul>
            <div className="mt-10 flex items-end justify-between gap-6">
              <div className="space-y-1 text-lg font-semibold">
                <a
                  href={site.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="block underline decoration-2 underline-offset-4"
                >
                  {site.instagram}
                </a>
                <p>{site.location}</p>
              </div>
              <Sticker
                kind="heart"
                className="bob h-20 w-20"
                style={vars({ "--bob-rot": "-12deg" })}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
