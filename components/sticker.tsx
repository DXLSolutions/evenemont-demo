import type { SVGProps } from "react";

export type StickerKind =
  | "heart"
  | "star"
  | "sparkle"
  | "flower"
  | "balloon"
  | "candle"
  | "bow"
  | "neon";

const defaults: Record<StickerKind, string> = {
  heart: "#FF4FA3",
  star: "#FFE066",
  sparkle: "#C9B6FF",
  flower: "#FF9A4D",
  balloon: "#9ED8FF",
  candle: "#FFF8FC",
  bow: "#FF4FA3",
  neon: "#FF4FA3",
};

type StickerProps = Omit<SVGProps<SVGSVGElement>, "fill"> & {
  kind: StickerKind;
  fill?: string;
  /** Outline colour. Defaults to plum. */
  ink?: string;
};

/** Die-cut style party stickers drawn in SVG. Decorative by default. */
export function Sticker({
  kind,
  fill,
  ink = "#2A0F3D",
  className,
  ...rest
}: StickerProps) {
  const color = fill ?? defaults[kind];
  const stroke = {
    stroke: ink,
    strokeWidth: 2,
    strokeLinejoin: "round" as const,
  };

  return (
    <svg
      viewBox="0 0 48 48"
      aria-hidden
      focusable="false"
      className={className}
      {...rest}
    >
      {kind === "heart" && (
        <path
          d="M24 42s-15-9.2-18.6-18.6C3 17 7 9 14.2 9c4.2 0 7.3 2.6 9.8 6 2.5-3.4 5.6-6 9.8-6C41 9 45 17 42.6 23.4 39 32.8 24 42 24 42z"
          fill={color}
          {...stroke}
        />
      )}
      {kind === "star" && (
        <path
          d="M24 4l5.6 13.6L44 18.4l-11.2 9.2L36.6 42 24 34l-12.6 8 3.8-14.4L4 18.4l14.4-.8z"
          fill={color}
          {...stroke}
        />
      )}
      {kind === "sparkle" && (
        <path
          d="M24 3c1.2 13.4 7.6 19.8 21 21-13.4 1.2-19.8 7.6-21 21-1.2-13.4-7.6-19.8-21-21 13.4-1.2 19.8-7.6 21-21z"
          fill={color}
          {...stroke}
        />
      )}
      {kind === "flower" && (
        <g {...stroke}>
          <circle cx="24" cy="13" r="8.5" fill={color} />
          <circle cx="34.5" cy="20.6" r="8.5" fill={color} />
          <circle cx="30.5" cy="33" r="8.5" fill={color} />
          <circle cx="17.5" cy="33" r="8.5" fill={color} />
          <circle cx="13.5" cy="20.6" r="8.5" fill={color} />
          <circle cx="24" cy="24" r="6" fill="#FFE066" />
        </g>
      )}
      {kind === "balloon" && (
        <g {...stroke}>
          <path d="M24 37c3 4-3 6 0 10" fill="none" strokeLinecap="round" />
          <ellipse cx="24" cy="18" rx="13" ry="15" fill={color} />
          <path d="M21.5 33h5L24 37z" fill={color} />
          <path
            d="M17 12a8 8 0 0 1 5-4"
            fill="none"
            stroke="#FFF8FC"
            strokeLinecap="round"
          />
        </g>
      )}
      {kind === "candle" && (
        <g {...stroke}>
          <path d="M24 4c5 6 5 11 0 13-5-2-5-7 0-13z" fill="#FFE066" />
          <rect x="17" y="20" width="14" height="25" rx="3" fill={color} />
          <path d="M24 17v3" />
        </g>
      )}
      {kind === "bow" && (
        <g {...stroke}>
          <path d="M22 27l-6 16 5-3 3 5 1-17z" fill={color} />
          <path d="M26 27l6 16-5-3-3 5-1-17z" fill={color} />
          <path d="M24 24C16 11 3 13 5 24c-2 11 11 13 19 0z" fill={color} />
          <path d="M24 24c8-13 21-11 19 0 2 11-11 13-19 0z" fill={color} />
          <circle cx="24" cy="24" r="4.5" fill="#FFE066" />
        </g>
      )}
      {kind === "neon" && (
        <g>
          <rect
            x="3"
            y="9"
            width="42"
            height="30"
            rx="8"
            fill="#2A0F3D"
            stroke={ink}
            strokeWidth="2"
          />
          <path
            d="M24 33s-9-5.5-11.2-11.2C11.4 18 13.8 14 18 14c2.5 0 4.4 1.6 6 3.6 1.6-2 3.5-3.6 6-3.6 4.2 0 6.6 4 5.2 7.8C33 27.5 24 33 24 33z"
            fill="none"
            stroke={color}
            strokeWidth="2.5"
            style={{ filter: `drop-shadow(0 0 3px ${color})` }}
          />
        </g>
      )}
    </svg>
  );
}
