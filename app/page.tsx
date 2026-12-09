import { Booking } from "@/components/booking";
import { BuildYourVibe } from "@/components/build-your-vibe";
import { CustomCursor } from "@/components/custom-cursor";
import { Faq } from "@/components/faq";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import { Hero } from "@/components/hero";
import { Lookbook } from "@/components/lookbook";
import { Marquee } from "@/components/marquee";
import { Occasions } from "@/components/occasions";
import { Packages } from "@/components/packages";
import { Process } from "@/components/process";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { Testimonials } from "@/components/testimonials";

export default function HomePage() {
  return (
    <>
      <div className="grain-overlay" aria-hidden />
      <CustomCursor />
      <SiteNav />
      <main>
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
    </>
  );
}
