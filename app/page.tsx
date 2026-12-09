import { Booking } from '@/components/booking'
import { Hero } from '@/components/hero'
import { Marquee } from '@/components/marquee'
import { Occasions } from '@/components/occasions'
import { Packages } from '@/components/packages'
import { Process } from '@/components/process'
import { SiteFooter } from '@/components/site-footer'
import { SiteNav } from '@/components/site-nav'

export default function HomePage() {
  return (
    <>
      <SiteNav />
      <main>
        <Hero />
        <Marquee />
        <Occasions />
        <Process />
        <Packages />
        <Booking />
      </main>
      <SiteFooter />
    </>
  )
}
