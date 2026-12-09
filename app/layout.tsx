import type { Metadata, Viewport } from 'next'
import { Hanken_Grotesk, Instrument_Serif, Mrs_Saint_Delafield } from 'next/font/google'
import './globals.css'

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument-serif',
  display: 'swap',
})

const hankenGrotesk = Hanken_Grotesk({
  subsets: ['latin'],
  variable: '--font-hanken-grotesk',
  display: 'swap',
})

const mrsSaintDelafield = Mrs_Saint_Delafield({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-mrs-saint',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Evenemont | Room styling for moments that matter',
  description:
    'Boutique room decoration in DHA Karachi. We style birthdays, surprise parties, date nights and proposals with soft luxury and a little bit of drama.',
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#F7F1EA',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${hankenGrotesk.variable} ${mrsSaintDelafield.variable}`}
    >
      <body className="bg-cream text-cocoa antialiased">{children}</body>
    </html>
  )
}
