'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { SectionHeading } from '@/components/section-heading'
import { bookingOccasions, roomLights, roomPalettes } from '@/lib/content'

type Choice = { label: string; swatch?: string }
type RoomPalette = (typeof roomPalettes)[number]
type RoomLight = (typeof roomLights)[number]

export function RoomBuilder() {
  const [occasionIndex, setOccasionIndex] = useState(0)
  const [paletteIndex, setPaletteIndex] = useState(0)
  const [lightIndex, setLightIndex] = useState(0)

  const occasion = bookingOccasions[occasionIndex]
  const palette = roomPalettes[paletteIndex]
  const light = roomLights[lightIndex]
  const occasionChoices = bookingOccasions.map((label) => ({ label }))

  return (
    <section
      id="build"
      aria-labelledby="build-title"
      className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-36"
    >
      <SectionHeading
        id="build-title"
        eyebrow="Build your room"
        title={
          <>
            Design it <em className="text-champagne">first</em>, then we meet.
          </>
        }
      />

      <div className="mt-16 grid gap-14 lg:grid-cols-2 lg:items-center lg:gap-20">
        <div className="flex flex-col gap-12">
          <ChoiceGroup
            legend="The occasion"
            options={occasionChoices}
            selected={occasionIndex}
            onSelect={setOccasionIndex}
          />
          <ChoiceGroup
            legend="The palette"
            options={roomPalettes}
            selected={paletteIndex}
            onSelect={setPaletteIndex}
          />
          <ChoiceGroup
            legend="The light"
            options={roomLights}
            selected={lightIndex}
            onSelect={setLightIndex}
          />
        </div>

        <RoomPreview occasion={occasion} palette={palette} light={light} />
      </div>
    </section>
  )
}

function ChoiceGroup({
  legend,
  options,
  selected,
  onSelect,
}: {
  legend: string
  options: Choice[]
  selected: number
  onSelect: (index: number) => void
}) {
  return (
    <fieldset>
      <legend className="text-[12px] uppercase tracking-[0.24em] text-champagne">{legend}</legend>
      <div className="mt-5 flex flex-wrap gap-3">
        {options.map((option, index) => {
          const isSelected = index === selected
          return (
            <button
              key={option.label}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelect(index)}
              className={`inline-flex items-center gap-3 border px-4 py-2.5 text-sm transition-colors duration-300 ${
                isSelected
                  ? 'border-champagne bg-champagne text-page'
                  : 'border-hairline text-body hover:border-champagne hover:text-ink'
              }`}
            >
              {option.swatch ? (
                <span aria-hidden="true" className={`h-3 w-3 rounded-full ${option.swatch}`} />
              ) : null}
              {option.label}
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}

function RoomPreview({
  occasion,
  palette,
  light,
}: {
  occasion: string
  palette: RoomPalette
  light: RoomLight
}) {
  return (
    <div className="mx-auto w-full max-w-md">
      <motion.div
        key={`${palette.label}-${light.label}`}
        initial={{ rotate: -4, scale: 0.94, opacity: 0 }}
        animate={{ rotate: 0, scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 150, damping: 15 }}
        className="arch relative aspect-[3/4] overflow-hidden border border-hairline bg-card"
      >
        <div className={`absolute inset-0 transition-colors duration-700 ${palette.background}`} />
        <div className={`absolute inset-0 transition-colors duration-700 ${light.glow}`} />
        <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-page via-page/80 to-transparent p-8 pt-24">
          <p className="font-serif text-5xl leading-none text-ink">{occasion}</p>
          <p className="mt-4 text-sm leading-relaxed text-body">{palette.summary}</p>
        </div>
      </motion.div>

      <p aria-live="polite" className="mt-8 font-serif text-3xl leading-tight text-ink">
        {`A ${occasion.toLowerCase()} room in ${palette.label.toLowerCase()}, lit by ${light.label.toLowerCase()}.`}
      </p>
      <Link
        href="#booking"
        className="mt-8 inline-flex border border-champagne px-6 py-3 text-sm uppercase tracking-[0.2em] text-champagne transition-colors duration-300 hover:bg-champagne hover:text-page"
      >
        Request this room
      </Link>
    </div>
  )
}
