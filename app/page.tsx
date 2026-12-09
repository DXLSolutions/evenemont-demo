import { Booking } from '@/components/booking'
import { Faq } from '@/components/faq'
import { FloatingContact } from '@/components/floating-contact'
import { Hero } from '@/components/hero'
import { Lookbook } from '@/components/lookbook'
import { Marquee } from '@/components/marquee'
import { Occasions } from '@/components/occasions'
import { Packages } from '@/components/packages'
import { Process } from '@/components/process'
import { RoomBuilder } from '@/components/room-builder'
import { SiteFooter } from '@/components/site-footer'
import { SiteNav } from '@/components/site-nav'
import { SprinkleField } from '@/components/sprinkle-field'

export default function HomePage() {
  return (
    <>
      <SiteNav />
      <SprinkleField />
      <main>
        <Hero />
        <Marquee />
        <Occasions />
        <Lookbook />
        <Process />
        <RoomBuilder />
        <Packages />
        <Faq />
        <Booking />
      </main>
      <SiteFooter />
      <FloatingContact />
    </>
  )
}
