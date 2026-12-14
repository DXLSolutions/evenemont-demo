"use client";

import { planRoom } from "@/lib/plan";

/** A button that prefills the booking form and scrolls to it. */
export function PlanButton({
  occasion,
  pkg,
  className,
  children,
}: {
  occasion?: string;
  pkg?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <button type="button" onClick={() => planRoom({ occasion, pkg })} className={className}>
      {children}
    </button>
  );
}
