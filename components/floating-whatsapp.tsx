"use client";

import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { luxe } from "@/lib/motion";
import { whatsappLink } from "@/lib/whatsapp";
import { Icon } from "@/components/icons";

export function FloatingWhatsApp() {
  const { scrollY } = useScroll();
  const [show, setShow] = useState(false);

  useMotionValueEvent(scrollY, "change", (v) => {
    const next = v > window.innerHeight * 0.8;
    if (next !== show) setShow(next);
  });

  return (
    <AnimatePresence>
      {show && (
        <motion.a
          key="wa"
          href={whatsappLink("Hi Evenemont! I'd love to plan a room.")}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat with Evenemont on WhatsApp"
          className="group fixed bottom-5 right-5 z-[90] flex items-center md:bottom-8 md:right-8"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.8, ease: luxe }}
        >
          <span className="mr-3 hidden translate-x-2 rounded-full bg-berry px-4 py-2 text-sm text-pearl opacity-0 transition duration-500 group-hover:translate-x-0 group-hover:opacity-100 md:block">
            Chat with the studio
          </span>
          <span className="flex h-14 w-14 items-center justify-center rounded-full border border-rose/30 bg-ivory/85 text-rose shadow-[0_12px_30px_-12px_rgba(59,13,36,0.4)] backdrop-blur-md transition-colors duration-500 group-hover:bg-rose group-hover:text-white">
            <Icon name="whatsapp" className="h-6 w-6" />
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
