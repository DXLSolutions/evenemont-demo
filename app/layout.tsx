import type { Metadata, Viewport } from "next";
import { Figtree, Fraunces, Gochi_Hand } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  axes: ["SOFT", "WONK", "opsz"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
  display: "swap",
});

const gochi = Gochi_Hand({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-gochi",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Evenemont | Room styling for birthdays, surprises and date nights",
  description:
    "Room decoration in DHA Karachi. We style birthdays, surprise parties, date nights, anniversaries and proposals with balloons, candles, florals and a lot of heart.",
  openGraph: {
    title: "Evenemont | Make it unforgettable",
    description:
      "Room styling in DHA Karachi for birthdays, surprises, date nights and proposals.",
    type: "website",
  },
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#FFF8FC",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${figtree.variable} ${gochi.variable}`}
    >
      <body className="bg-milk text-plum">{children}</body>
    </html>
  );
}
