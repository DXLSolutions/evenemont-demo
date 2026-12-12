import type { CSSProperties } from "react";

/** Typed helper for inline CSS custom properties, e.g. vars({ '--bob-rot': '8deg' }). */
export function vars(
  values: Record<`--${string}`, string | number>,
  extra?: CSSProperties,
) {
  return { ...values, ...extra } as CSSProperties;
}
