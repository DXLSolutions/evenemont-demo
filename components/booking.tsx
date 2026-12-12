import { BookingForm } from '@/components/booking-form'
import { Reveal } from '@/components/reveal'

export function Booking() {
  return (
    <section
      id="booking"
      aria-labelledby="booking-title"
      className="mx-auto max-w-7xl px-6 py-36 md:px-10 md:py-56"
    >
      <Reveal>
        <div className="grid gap-12 border border-umber p-8 md:grid-cols-[0.9fr_1.1fr] md:gap-16 md:p-16">
          <div>
            <h2
              id="booking-title"
              className="display-heading font-serif text-[clamp(3.875rem,10vw,7rem)] leading-[0.8] tracking-[-0.04em] text-ink"
            >
              Tell us about <span className="text-champagne">the night.</span>
            </h2>
            <p className="mt-8 max-w-md text-base leading-relaxed text-body">
              Share a few details and we will reply on WhatsApp with a concept and a quote for your
              room.
            </p>
          </div>

          <BookingForm />
        </div>
      </Reveal>
    </section>
  )
}
