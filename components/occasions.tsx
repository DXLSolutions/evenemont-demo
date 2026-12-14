"use client";

import Image from "next/image";
import { useState } from "react";
import { occasions } from "@/lib/content";
import { planRoom } from "@/lib/plan";
import { Icon } from "@/components/icons";
import { SectionHead } from "@/components/section-head";

/** Five rooms as tall panels. On wide screens the one you point at opens up. */
export function Occasions() {
  const [active, setActive] = useState(0);

  return (
    <section id="occasions" aria-labelledby="occasions-title" className="section">
      <div className="shell">
        <SectionHead
          id="occasions-title"
          eyebrow="Occasions"
          title={
            <>
              What are we <span className="accent">celebrating?</span>
            </>
          }
          intro="Five kinds of rooms we style every week. Choose one and we will start planning it with you."
        />
      </div>

      <ul
        data-reveal
        className="no-scrollbar mx-auto mt-14 flex max-w-[calc(var(--container)+var(--gutter)*2)] snap-x snap-mandatory scroll-px-[var(--gutter)] gap-3 overflow-x-auto px-[var(--gutter)] lg:mt-16 lg:h-[34rem] lg:snap-none lg:overflow-visible"
      >
        {occasions.map((item, i) => {
          const isActive = active === i;
          return (
            <li
              key={item.title}
              onMouseEnter={() => setActive(i)}
              onFocusCapture={() => setActive(i)}
              data-active={isActive}
              className="dark-scope group relative aspect-[3/4] w-[76vw] max-w-[21rem] shrink-0 snap-start overflow-hidden rounded-[var(--radius-lg)] border border-line bg-surface sm:w-[19rem] lg:aspect-auto lg:w-auto lg:max-w-none lg:shrink lg:basis-0 lg:transition-[flex-grow,border-color] lg:duration-[900ms] lg:ease-[var(--ease-out)] lg:data-[active=false]:grow lg:data-[active=true]:grow-[3.2] lg:data-[active=true]:border-gold/30"
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="(min-width: 1024px) 640px, 80vw"
                className="object-cover transition-transform duration-[1400ms] ease-[var(--ease-out)] lg:group-data-[active=false]:scale-110"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-[linear-gradient(to_top,rgb(13_10_11/0.92),rgb(13_10_11/0.15)_55%,transparent)] transition-colors duration-700 lg:group-data-[active=false]:bg-[rgb(13_10_11/0.55)]"
              />

              <p
                aria-hidden
                className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 rotate-180 whitespace-nowrap font-display text-[1.25rem] font-semibold tracking-[-0.03em] text-cream transition-opacity duration-500 [writing-mode:vertical-rl] lg:block lg:group-data-[active=true]:opacity-0"
              >
                {item.title}
              </p>

              <div className="absolute inset-x-0 bottom-0 p-6 transition-[opacity,transform] duration-700 ease-[var(--ease-out)] sm:p-8 lg:group-data-[active=false]:pointer-events-none lg:group-data-[active=false]:translate-y-4 lg:group-data-[active=false]:opacity-0 lg:group-data-[active=true]:delay-200">
                <span className="chip border-white/15 bg-black/30 text-[0.75rem] text-cream backdrop-blur">
                  {String(i + 1).padStart(2, "0")} of {String(occasions.length).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-[clamp(1.75rem,2.6vw,2.4rem)] font-bold tracking-[-0.045em]">{item.title}</h3>
                <p className="mt-2 max-w-[30ch] text-[0.95rem] text-cream-2">{item.descriptor}</p>
                <button type="button" onClick={() => planRoom({ occasion: item.booking })} className="btn btn-gold btn-sm mt-6">
                  {item.plan}
                  <Icon name="arrow" className="btn-arrow h-4 w-4" strokeWidth={2} />
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
