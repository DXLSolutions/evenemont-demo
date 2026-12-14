"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { heroContent } from "@/lib/content";
import { luxe } from "@/lib/motion";
import { whatsappLink } from "@/lib/whatsapp";
import { Icon } from "@/components/icons";

/** The booking, kept within reach once the hero has gone and until the form is in view. */
export function BookingBar() {
  const { scrollY } = useScroll();
  const [past, setPast] = useState(false);
  const [atForm, setAtForm] = useState(false);

  useMotionValueEvent(scrollY, "change", (v) => {
    const next = v > window.innerHeight * 0.9;
    if (next !== past) setPast(next);
  });

  useEffect(() => {
    const targets = ["book", "site-footer"].map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const seen = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
      setAtForm(seen.size > 0);
    });
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  const show = past && !atForm;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="bar"
          className="fixed inset-x-0 bottom-4 z-[200] flex justify-center px-4 sm:bottom-6"
          initial={{ opacity: 0, y: 32, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: 32, filter: "blur(8px)" }}
          transition={{ duration: 0.7, ease: luxe }}
        >
          <div className="glass flex w-full max-w-[32rem] items-center gap-3 rounded-2xl py-2 pl-5 pr-2">
            <p className="hidden flex-1 items-center gap-2.5 text-[0.8125rem] font-medium text-cream-2 sm:flex">
              <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-mint" />
              {heroContent.status}
            </p>
            <a
              href={whatsappLink("Hi Evenemont! I'd love to plan a room.")}
              target="_blank"
              rel="noreferrer"
              aria-label="Chat with Evenemont on WhatsApp"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line-2 text-cream transition-colors duration-300 hover:border-gold/40 hover:text-gold"
            >
              <Icon name="whatsapp" className="h-[18px] w-[18px]" />
            </a>
            <a href="#book" className="btn btn-gold btn-sm flex-1 sm:flex-none">
              Plan your room
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
