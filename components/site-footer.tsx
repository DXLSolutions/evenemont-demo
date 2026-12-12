"use client";

import { motion } from "framer-motion";
import { navLinks, palette, site } from "@/lib/content";
import { whatsappLink } from "@/lib/whatsapp";
import { Sticker } from "@/components/sticker";

const letterColors = [
  palette.bubblegum,
  palette.butter,
  palette.mint,
  palette.lilac,
  palette.sky,
  palette.tangerine,
];

export function SiteFooter() {
  return (
    <footer className="on-dark relative overflow-hidden bg-plum px-5 pb-8 pt-20 text-milk md:px-10 md:pt-28">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-display max-w-[16ch] text-4xl font-semibold leading-tight tracking-[-0.02em] md:text-5xl">
              Got a date in mind? Let us make the room.
            </p>
            <a href="#book" className="btn btn-pink btn-inverse mt-8">
              Book a room
            </a>
          </div>

          <nav aria-label="Footer">
            <p className="font-hand text-2xl text-butter">explore</p>
            <ul className="mt-4 space-y-2 text-lg font-semibold">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="underline-offset-4 hover:underline"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="font-hand text-2xl text-butter">say hi</p>
            <ul className="mt-4 space-y-2 text-lg font-semibold">
              <li>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noreferrer"
                  className="underline-offset-4 hover:underline"
                >
                  WhatsApp {site.whatsappDisplay}
                </a>
              </li>
              <li>
                <a
                  href={site.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="underline-offset-4 hover:underline"
                >
                  Instagram {site.instagram}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="underline-offset-4 hover:underline"
                >
                  {site.email}
                </a>
              </li>
              <li className="text-milk/80">{site.location}</li>
            </ul>
          </div>
        </div>

        <p
          aria-hidden
          className="font-display mt-20 select-none whitespace-nowrap text-center text-[clamp(3.5rem,17vw,17rem)] font-bold leading-[0.8] tracking-[-0.06em] md:mt-28"
        >
          {site.name.split("").map((ch, i) => (
            <motion.span
              key={i}
              className="inline-block"
              whileHover={{
                y: -30,
                rotate: i % 2 ? 10 : -10,
                color: letterColors[i % letterColors.length],
              }}
              transition={{ type: "spring", stiffness: 500, damping: 12 }}
            >
              {ch}
            </motion.span>
          ))}
        </p>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t-2 border-milk/20 pb-20 pt-6 text-sm text-milk/80 sm:flex-row sm:pb-0 sm:pr-24">
          <p>
            © {new Date().getFullYear()} Evenemont. Room styling in{" "}
            {site.location}.
          </p>
          <a
            href="#top"
            className="group inline-flex items-center gap-2 font-semibold text-milk"
          >
            Back to top
            <Sticker
              kind="balloon"
              fill={palette.bubblegum}
              ink={palette.milk}
              className="h-7 w-7 transition-transform duration-300 group-hover:-translate-y-1.5"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
