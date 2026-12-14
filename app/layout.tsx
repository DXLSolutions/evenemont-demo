import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

/** Headlines: tight, heavy grotesque. */
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-bricolage",
  display: "swap",
});

/** Body and interface. */
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

/** The italic accent word in headlines, and the wordmark. */
const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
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
  themeColor: "#FBF7F4",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bricolage.variable} ${jakarta.variable} ${instrument.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
