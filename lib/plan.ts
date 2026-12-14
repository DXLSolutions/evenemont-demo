export type PlanDetail = { occasion?: string; pkg?: string };

export const PLAN_EVENT = "evenemont:plan";

/** Scroll to an element, through Lenis when it is running. */
export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (window.__lenis) {
    // Lenis already honours the scroll-padding-top that clears the nav.
    window.__lenis.scrollTo(el, { duration: 1.6 });
    return;
  }
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}

/** Prefill the booking form and scroll to it. */
export function planRoom(detail: PlanDetail) {
  window.dispatchEvent(new CustomEvent<PlanDetail>(PLAN_EVENT, { detail }));
  scrollToId("book");
}
