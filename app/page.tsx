import { Booking } from "@/components/booking";
import { BuildYourVibe } from "@/components/build-your-vibe";
import { CandleGlow } from "@/components/candle-glow";
import { Faq } from "@/components/faq";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import { Hero } from "@/components/hero";
import { Lookbook } from "@/components/lookbook";
import { Marquee } from "@/components/marquee";
import { MotionProvider } from "@/components/motion-provider";
import { Occasions } from "@/components/occasions";
import { Packages } from "@/components/packages";
import { Process } from "@/components/process";
import { ScrollProgress } from "@/components/scroll-progress";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { Statement } from "@/components/statement";
import { Testimonials } from "@/components/testimonials";

export default function HomePage() {
  return (
    <MotionProvider>
      <a
        href="#main"
        className="fixed left-4 top-4 z-[130] -translate-y-24 rounded-full bg-candle px-5 py-3 text-sm text-velvet focus:translate-y-0"
      >
        Skip to content
      </a>
      <div className="grain" aria-hidden />
      <ScrollProgress />
      <CandleGlow />
      <SiteNav />
      <main id="main">
        <Hero />
        <Marquee />
        <Statement />
        <Occasions />
        <Lookbook />
        <Process />
        <BuildYourVibe />
        <Packages />
        <Testimonials />
        <Faq />
        <Booking />
      </main>
      <SiteFooter />
      <FloatingWhatsApp />
    </MotionProvider>
  );
}
