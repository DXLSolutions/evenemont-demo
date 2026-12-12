"use client";

import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { whatsappLink } from "@/lib/whatsapp";

export function FloatingWhatsApp() {
  const { scrollY } = useScroll();
  const [show, setShow] = useState(false);

  useMotionValueEvent(scrollY, "change", (v) => {
    const next = v > window.innerHeight * 0.7;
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
          className="group fixed bottom-5 right-5 z-[90] flex items-center gap-3 md:bottom-8 md:right-8"
          initial={{ opacity: 0, scale: 0.4, rotate: -30 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          exit={{ opacity: 0, scale: 0.4, rotate: 30 }}
          transition={{ type: "spring", stiffness: 380, damping: 20 }}
        >
          <span className="pointer-events-none hidden translate-x-2 rounded-full border-2 border-plum bg-milk px-4 py-2 text-sm font-semibold opacity-0 transition duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 md:block">
            Chat with us
          </span>
          <span className="relative flex h-14 w-14 items-center justify-center rounded-full border-2 border-plum bg-mint shadow-[4px_4px_0_#2A0F3D] transition-transform duration-200 group-hover:-rotate-12 group-hover:scale-105">
            <span
              aria-hidden
              className="pulse-ring absolute inset-0 rounded-full border-2 border-mint"
            />
            <svg
              viewBox="0 0 24 24"
              className="h-7 w-7"
              fill="#2A0F3D"
              aria-hidden
            >
              <path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5.3-.5c.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4c-1-1.6-1.5-3.4-1.5-5.2C2.2 6.6 6.6 2.2 12 2.2c2.6 0 5.1 1 6.9 2.9 1.8 1.8 2.9 4.3 2.9 6.9 0 5.4-4.4 9.8-9.8 9.8zM20.3 3.7C18.1 1.5 15.1.2 12 .2 5.5.2.2 5.5.2 12c0 2.1.5 4.1 1.6 5.9L.1 24l6.3-1.6c1.7.9 3.7 1.4 5.6 1.4 6.5 0 11.8-5.3 11.8-11.8 0-3.1-1.2-6.1-3.5-8.3z" />
            </svg>
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
