'use client'

import { useState, type FormEvent } from 'react'
import { bookingOccasions } from '@/lib/content'

const fieldLabelClass = 'text-[12px] uppercase tracking-[0.2em] text-body'
const fieldInputClass =
  'w-full border border-hairline bg-page px-4 py-3 text-base text-ink placeholder:text-body/60 transition-colors duration-300 focus:border-champagne'

export function BookingForm() {
  const [isSent, setIsSent] = useState(false)
  const [today] = useState(() => new Date().toISOString().slice(0, 10))

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsSent(true)
  }

  if (isSent) {
    return (
      <p role="status" className="font-serif text-3xl italic leading-snug text-champagne md:text-4xl">
        Thank you. We will reach out on WhatsApp to talk through your moment.
      </p>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-6 sm:grid-cols-2">
      <label className="flex flex-col gap-2 sm:col-span-2">
        <span className={fieldLabelClass}>Name</span>
        <input
          name="name"
          type="text"
          required
          autoComplete="name"
          placeholder="Your full name"
          className={fieldInputClass}
        />
      </label>

      <label className="flex flex-col gap-2 sm:col-span-2">
        <span className={fieldLabelClass}>WhatsApp</span>
        <input
          name="whatsapp"
          type="tel"
          required
          autoComplete="tel"
          inputMode="tel"
          placeholder="+00 000 000 0000"
          className={fieldInputClass}
        />
      </label>

      <label className="flex flex-col gap-2">
        <span className={fieldLabelClass}>Occasion</span>
        <select name="occasion" required defaultValue="" className={fieldInputClass}>
          <option value="" disabled>
            Choose an occasion
          </option>
          {bookingOccasions.map((occasion) => (
            <option key={occasion} value={occasion}>
              {occasion}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-2">
        <span className={fieldLabelClass}>Date</span>
        <input
          name="date"
          type="date"
          required
          min={today}
          className={fieldInputClass}
        />
      </label>

      <button
        type="submit"
        className="bg-champagne px-7 py-4 text-[12px] uppercase tracking-[0.2em] text-page transition-colors duration-300 hover:bg-ink sm:col-span-2"
      >
        Request a quote
      </button>
    </form>
  )
}
