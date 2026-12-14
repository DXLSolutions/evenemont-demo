const COLORS = ["#DB2463", "#C9A25E", "#F7A8C1", "#C9B8EE", "#E8C98F"];

/** A short burst of gold flecks and petals from a point (or an element's centre). */
export function burstConfetti(
  from?: HTMLElement | { x: number; y: number },
  count = 60,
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
    const petal = i % 4 === 0;
    const size = petal ? 9 + Math.random() * 6 : 3 + Math.random() * 4;
    const h = petal ? size * 0.7 : size;
    el.style.cssText = `position:absolute;left:${x - size / 2}px;top:${y - h / 2}px;width:${size}px;height:${h}px;background:${COLORS[i % COLORS.length]};border-radius:${petal ? "60% 40% 60% 40%" : "50%"};box-shadow:0 0 6px ${COLORS[i % COLORS.length]}`;
    layer.appendChild(el);

    const angle = Math.random() * Math.PI * 2;
    const speed = 80 + Math.random() * 220;
    const dx = Math.cos(angle) * speed;
    const dy = Math.sin(angle) * speed - 120;
    const spin = (Math.random() - 0.5) * 540;

    const anim = el.animate(
      [
        { transform: "translate(0,0) rotate(0deg)", opacity: 1 },
        {
          transform: `translate(${dx}px,${dy}px) rotate(${spin / 2}deg)`,
          opacity: 1,
          offset: 0.5,
        },
        {
          transform: `translate(${dx * 1.2}px,${dy + 260}px) rotate(${spin}deg)`,
          opacity: 0,
        },
      ],
      {
        duration: 1600 + Math.random() * 800,
        easing: "cubic-bezier(.16,1,.3,1)",
        fill: "forwards",
      },
    );
    done.push(anim.finished);
  }

  Promise.allSettled(done).then(() => layer.remove());
}
