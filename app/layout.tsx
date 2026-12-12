import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Geist } from "next/font/google";
import "./globals.css";

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  axes: ["opsz"],
  style: ["normal", "italic"],
  variable: "--font-bodoni",
  display: "swap",
});

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Evenemont | Luxury room styling in DHA, Karachi",
  description:
    "A room styling studio in DHA Karachi for birthdays, surprises, date nights, anniversaries and proposals. Candles, florals and balloons, set before you walk in.",
  openGraph: {
    title: "Evenemont | Rooms that remember you",
    description:
      "Luxury room styling in DHA Karachi for birthdays, surprises, date nights and proposals.",
    type: "website",
  },
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#1A0B12",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bodoni.variable} ${geist.variable}`}>
      <body className="bg-velvet text-candle">{children}</body>
    </html>
  );
}
