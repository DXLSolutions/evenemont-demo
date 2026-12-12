import type { SVGProps } from "react";

export type IconName =
  | "sparkle"
  | "candle"
  | "balloon"
  | "neon"
  | "flower"
  | "petal"
  | "bow"
  | "arrow"
  | "plus"
  | "whatsapp";

type IconProps = SVGProps<SVGSVGElement> & { name: IconName; strokeWidth?: number };

/** Fine line icons, drawn on a 24px grid in currentColor. Decorative by default. */
export function Icon({ name, strokeWidth = 1.4, ...rest }: IconProps) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    focusable: false,
    ...rest,
  };

  switch (name) {
    case "sparkle":
      return (
        <svg {...common} fill="currentColor" stroke="none">
          <path d="M12 1.5c.6 6.2 3.3 8.9 9.5 9.5v1c-6.2.6-8.9 3.3-9.5 9.5h-1c-.6-6.2-3.3-8.9-9.5-9.5v-1c6.2-.6 8.9-3.3 9.5-9.5h1z" />
        </svg>
      );
    case "candle":
      return (
        <svg {...common}>
          <path d="M12 2.5c2 2.4 2 4.4 0 5.5-2-1.1-2-3.1 0-5.5z" />
          <path d="M12 8v2" />
          <rect x="8.5" y="10" width="7" height="11.5" rx="1" />
        </svg>
      );
    case "balloon":
      return (
        <svg {...common}>
          <ellipse cx="12" cy="9" rx="6" ry="7" />
          <path d="M11 16h2l-1 1.6z" />
          <path d="M12 17.6c1.5 1.6-1.5 2.4 0 4.4" />
        </svg>
      );
    case "neon":
      return (
        <svg {...common}>
          <rect x="2.5" y="5" width="19" height="14" rx="3" />
          <path d="M12 16s-4-2.4-4.8-4.8C6.6 9.6 7.6 8 9.3 8c1.1 0 1.9.7 2.7 1.6.8-.9 1.6-1.6 2.7-1.6 1.7 0 2.7 1.6 2.1 3.2C16 13.6 12 16 12 16z" />
        </svg>
      );
    case "flower":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="2.2" />
          <path d="M12 9.8C10 7.5 10.5 4 12 3c1.5 1 2 4.5 0 6.8zM14.2 12c2.3-2 5.8-1.5 6.8 0-1 1.5-4.5 2-6.8 0zM12 14.2c2 2.3 1.5 5.8 0 6.8-1.5-1-2-4.5 0-6.8zM9.8 12c-2.3 2-5.8 1.5-6.8 0 1-1.5 4.5-2 6.8 0z" />
        </svg>
      );
    case "petal":
      return (
        <svg {...common}>
          <path d="M12 20.5s-7.5-4.6-9-9.3C2 8 4 5 7 5c2.1 0 3.6 1.3 5 3 1.4-1.7 2.9-3 5-3 3 0 5 3 4 6.2-1.5 4.7-9 9.3-9 9.3z" />
        </svg>
      );
    case "bow":
      return (
        <svg {...common}>
          <path d="M12 11C8.5 5.5 2.5 6.5 3.5 11c-1 4.5 5 5.5 8.5 0zM12 11c3.5-5.5 9.5-4.5 8.5 0 1 4.5-5 5.5-8.5 0z" />
          <path d="M11 12.5l-3 8 2.5-1 1.5 2.5M13 12.5l3 8-2.5-1-1.5 2.5" />
        </svg>
      );
    case "arrow":
      return (
        <svg {...common}>
          <path d="M4 12h16M14 6l6 6-6 6" />
        </svg>
      );
    case "plus":
      return (
        <svg {...common}>
          <path d="M12 5v14M5 12h14" />
        </svg>
      );
    case "whatsapp":
      return (
        <svg {...common} fill="currentColor" stroke="none">
          <path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5.3-.5c.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4c-1-1.6-1.5-3.4-1.5-5.2C2.2 6.6 6.6 2.2 12 2.2c2.6 0 5.1 1 6.9 2.9 1.8 1.8 2.9 4.3 2.9 6.9 0 5.4-4.4 9.8-9.8 9.8zM20.3 3.7C18.1 1.5 15.1.2 12 .2 5.5.2.2 5.5.2 12c0 2.1.5 4.1 1.6 5.9L.1 24l6.3-1.6c1.7.9 3.7 1.4 5.6 1.4 6.5 0 11.8-5.3 11.8-11.8 0-3.1-1.2-6.1-3.5-8.3z" />
        </svg>
      );
  }
}
