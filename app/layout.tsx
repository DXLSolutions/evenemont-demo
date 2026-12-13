import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Bodoni_Moda, Hanken_Grotesk } from "next/font/google";
import "./globals.css";

/** Display: Sentient light and regular (Fontshare, self-hosted). */
const sentient = localFont({
  src: [
    { path: "./fonts/Sentient-Light.woff2", weight: "300", style: "normal" },
    { path: "./fonts/Sentient-LightItalic.woff2", weight: "300", style: "italic" },
    { path: "./fonts/Sentient-Regular.woff2", weight: "400", style: "normal" },
  ],
  variable: "--font-sentient",
  display: "swap",
  fallback: ["Georgia", "serif"],
});

/** Body and interface. */
const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-hanken",
  display: "swap",
});

/** The wordmark only. */
const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  style: ["italic"],
  weight: ["400"],
  variable: "--font-bodoni",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://evenemont.vercel.app"),
  title: "Evenemont | Luxury room styling in DHA, Karachi",
  description:
    "A room styling studio in DHA Karachi for birthdays, surprises, date nights, anniversaries and proposals. Candles, florals and balloons, set before you walk in.",
  openGraph: {
    title: "Evenemont | Rooms that remember you",
    description:
      "Luxury room styling in DHA Karachi for birthdays, surprises, date nights and proposals.",
    type: "website",
    siteName: "Evenemont",
    locale: "en_PK",
  },
  twitter: {
    card: "summary_large_image",
    title: "Evenemont | Rooms that remember you",
    description: "Luxury room styling in DHA Karachi for birthdays, surprises, date nights and proposals.",
  },
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#FBF6F1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sentient.variable} ${hanken.variable} ${bodoni.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
