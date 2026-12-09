import { BookingForm } from '@/components/booking-form'
import { Reveal } from '@/components/reveal'

export function Booking() {
  return (
    <section
      id="booking"
      aria-labelledby="booking-title"
      className="mx-auto max-w-7xl px-6 pb-24 md:px-10 md:pb-36"
    >
      <Reveal>
        <div className="grid gap-12 border border-hairline bg-card p-8 md:grid-cols-[0.9fr_1.1fr] md:gap-16 md:p-16">
          <div>
            <p className="text-[12px] uppercase tracking-[0.24em] text-champagne">Book a date</p>
            <h2
              id="booking-title"
              className="mt-5 font-serif text-5xl leading-[0.95] tracking-[-0.01em] text-ink md:text-7xl"
            >
              Tell us about <em className="text-champagne">the night.</em>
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
