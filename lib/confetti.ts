const COLORS = [
  "#FF4FA3",
  "#C9B6FF",
  "#FFE066",
  "#A8EBCB",
  "#9ED8FF",
  "#FF9A4D",
];

/** Fire a short confetti burst from a point on screen (or an element's centre). */
export function burstConfetti(
  from?: HTMLElement | { x: number; y: number },
  count = 70,
) {
  if (typeof window === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  let x = window.innerWidth / 2;
  let y = window.innerHeight / 2;
  if (from instanceof HTMLElement) {
    const r = from.getBoundingClientRect();
    x = r.left + r.width / 2;
    y = r.top + r.height / 2;
  } else if (from) {
    x = from.x;
    y = from.y;
  }

  const layer = document.createElement("div");
  layer.setAttribute("aria-hidden", "true");
  layer.style.cssText =
    "position:fixed;inset:0;pointer-events:none;z-index:120;overflow:hidden";
  document.body.appendChild(layer);

  const done: Promise<unknown>[] = [];
  for (let i = 0; i < count; i++) {
    const el = document.createElement("span");
    const size = 7 + Math.random() * 8;
    const round = i % 3 === 0;
    const h = round ? size : size * 0.45;
    el.style.cssText = `position:absolute;left:${x - size / 2}px;top:${y - h / 2}px;width:${size}px;height:${h}px;background:${COLORS[i % COLORS.length]};border-radius:${round ? "50%" : "2px"}`;
    layer.appendChild(el);

    const angle = Math.random() * Math.PI * 2;
    const speed = 140 + Math.random() * 260;
    const dx = Math.cos(angle) * speed;
    const dy = Math.sin(angle) * speed - 180;
    const spin = (Math.random() - 0.5) * 900;

    const anim = el.animate(
      [
        { transform: "translate(0,0) rotate(0deg)", opacity: 1 },
        {
          transform: `translate(${dx}px,${dy}px) rotate(${spin / 2}deg)`,
          opacity: 1,
          offset: 0.55,
        },
        {
          transform: `translate(${dx * 1.25}px,${dy + 320}px) rotate(${spin}deg)`,
          opacity: 0,
        },
      ],
      {
        duration: 1300 + Math.random() * 700,
        easing: "cubic-bezier(.15,.7,.3,1)",
        fill: "forwards",
      },
    );
    done.push(anim.finished);
  }

  Promise.allSettled(done).then(() => layer.remove());
}
