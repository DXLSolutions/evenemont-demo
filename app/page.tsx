import { Booking } from "@/components/booking";
import { BuildYourVibe } from "@/components/build-your-vibe";
import { CustomCursor } from "@/components/custom-cursor";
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
import { Testimonials } from "@/components/testimonials";

export default function HomePage() {
  return (
    <MotionProvider>
      <a
        href="#main"
        className="btn btn-plum fixed left-4 top-4 z-130 -translate-y-24 focus:translate-y-0"
      >
        Skip to content
      </a>
      <ScrollProgress />
      <CustomCursor />
      <SiteNav />
      <main id="main">
        <Hero />
        <Marquee />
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
