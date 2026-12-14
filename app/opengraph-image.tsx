import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Evenemont, rooms that remember you. Luxury room styling in DHA, Karachi.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/* Brand colours as hex: the image renderer has no OKLCH. */
const ivory = "#0D0A0B";
const berry = "#F7F0EA";
const mauve = "#A3958F";
const rose = "#E8C690";
const card = "#171213";
const strips = [
  ["#C79A55", "#EFE3CF"],
  ["#C8924A", "#F2CFD0"],
  ["#D9AE5C", "#1E0E17"],
  ["#7E8C6C", "#CBD3C0"],
  ["#DB2463", "#FBEFEA"],
];
const fan = [-26, -13, 0, 13, 26];

/** The card WhatsApp and Instagram show when the link is shared. */
export default async function OpengraphImage() {
  const [light, italic] = await Promise.all([
    readFile(join(process.cwd(), "app/fonts/Sentient-Light.woff")),
    readFile(join(process.cwd(), "app/fonts/Sentient-LightItalic.woff")),
  ]);

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: ivory, padding: "72px 80px", fontFamily: "Sentient" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1 }}>
          <div style={{ fontSize: 44, fontStyle: "italic", color: berry }}>evenemont</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 96, lineHeight: 1.02, letterSpacing: "-0.03em", color: berry }}>Rooms that</div>
            <div style={{ fontSize: 96, lineHeight: 1.02, letterSpacing: "-0.03em", color: berry }}>remember you.</div>
            <div style={{ marginTop: 28, fontSize: 32, color: mauve }}>Luxury room styling in DHA, Karachi</div>
          </div>
          <div style={{ display: "flex", fontSize: 28, color: rose }}>Birthdays, date nights, surprises and proposals</div>
        </div>
        <div style={{ position: "relative", width: 300, display: "flex" }}>
          {strips.map(([accent, base], i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                left: 120,
                top: 150,
                width: 60,
                height: 330,
                transformOrigin: "50% 100%",
                transform: `rotate(${fan[i]}deg)`,
                borderRadius: 4,
                background: `linear-gradient(to bottom, ${accent} 0%, ${base} 30%, ${card} 62%)`,
                boxShadow: "0 12px 30px rgba(0,0,0,0.6)",
              }}
            />
          ))}
          <div style={{ position: "absolute", left: 141, top: 470, width: 18, height: 18, borderRadius: 9, background: "#C9A25E" }} />
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Sentient", data: light, weight: 300, style: "normal" },
        { name: "Sentient", data: italic, weight: 300, style: "italic" },
      ],
    },
  );
}
