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
          className="fixed inset-x-0 bottom-[var(--space-md)] z-[200] flex justify-center px-[var(--space-md)]"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.4, ease: luxe }}
        >
          <div className="stock flex w-full max-w-[34rem] items-center gap-[var(--space-sm)] rounded-full py-[var(--space-xs)] pl-[var(--space-lg)] pr-[var(--space-xs)]">
            <p className="hidden flex-1 text-sm text-ink-2 sm:block">{heroContent.status}</p>
            <a
              href={whatsappLink("Hi Evenemont! I'd love to plan a room.")}
              target="_blank"
              rel="noreferrer"
              aria-label="Chat with Evenemont on WhatsApp"
              className="ml-auto flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ink/25 text-ink transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-paper sm:ml-0"
            >
              <Icon name="whatsapp" className="h-5 w-5" />
            </a>
            <a href="#book" className="btn btn-primary btn-sm flex-1 sm:flex-none">
              Plan your room
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
