import { Booking } from "@/components/booking";
import { BookingBar } from "@/components/booking-bar";
import { BuildYourVibe } from "@/components/build-your-vibe";
import { Faq } from "@/components/faq";
import { Hero } from "@/components/hero";
import { Lookbook } from "@/components/lookbook";
import { MotionProvider } from "@/components/motion-provider";
import { Occasions } from "@/components/occasions";
import { Packages } from "@/components/packages";
import { Process } from "@/components/process";
import { RevealObserver } from "@/components/reveal";
import { ScrollProgress } from "@/components/scroll-progress";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";

export default function HomePage() {
  return (
    <MotionProvider>
      <a
        href="#main"
        className="fixed left-4 top-4 z-[600] -translate-y-24 rounded-full bg-ink px-5 py-3 text-sm text-paper focus:translate-y-0"
      >
        Skip to content
      </a>
      <div className="grain" aria-hidden />
      <ScrollProgress />
      <SiteNav />
      <main id="main">
        <Hero />
        <Occasions />
        <Lookbook />
        <Process />
        <BuildYourVibe />
        <Packages />
        <Faq />
        <Booking />
      </main>
      <SiteFooter />
      <BookingBar />
      <RevealObserver />
    </MotionProvider>
  );
}
