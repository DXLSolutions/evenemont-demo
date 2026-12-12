export type PlanDetail = { occasion?: string; pkg?: string };

export const PLAN_EVENT = "evenemont:plan";

/** Prefill the booking form and scroll to it. */
export function planRoom(detail: PlanDetail) {
  window.dispatchEvent(new CustomEvent<PlanDetail>(PLAN_EVENT, { detail }));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document
    .getElementById("book")
    ?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}
