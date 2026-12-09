export const navLinks = [
  { label: 'Occasions', href: '#occasions' },
  { label: 'Process', href: '#process' },
  { label: 'Packages', href: '#packages' },
  { label: 'FAQ', href: '#faq' },
]

export const heroContent = {
  label: 'Room styling for moments that matter',
  headlineLead: 'Rooms that',
  headlineAccent: 'remember.',
  body: 'Birthdays, surprise parties and date nights, designed from the first candle to the last petal. You bring the person. We build the room.',
  primaryCta: 'Plan my moment',
  secondaryCta: 'See the rooms',
}

export const marqueeItems = [
  'Birthdays',
  'Date nights',
  'Anniversaries',
  'Surprises',
  'Proposals',
  'Baby showers',
]

export const occasions = [
  {
    title: 'Birthdays',
    line: 'Balloon arches and candlelit tables, styled around the guest list.',
    tags: ['Balloon arches', 'Cake tables', 'Candle walls'],
    image: '/images/occasion-birthday.png',
    alt: 'Birthday table with blush balloons, gold candles and a cream cake',
  },
  {
    title: 'Date nights',
    line: 'An intimate room for two, dressed in linen, candlelight and one perfect detail.',
    tags: ['Linen', 'Taper candles', 'Single rose'],
    image: '/images/occasion-date-night.png',
    alt: 'Dinner table set for two with taper candles and a single rose',
  },
  {
    title: 'Anniversaries',
    line: 'Years together, staged in ivory florals, brass candles and soft drapery.',
    tags: ['Ivory florals', 'Brass candles', 'Drapery'],
    image: '/images/occasion-anniversary.png',
    alt: 'Anniversary table with ivory roses and cream candles in brass holders',
  },
  {
    title: 'Proposals',
    line: 'A quiet room, a ring of flame and the moment set exactly as planned.',
    tags: ['Ring of flame', 'Rose petals', 'Quiet room'],
    image: '/images/occasion-proposal.png',
    alt: 'Proposal setup with a ring of pillar candles and scattered rose petals',
  },
]

export const processSteps = [
  {
    numeral: '01',
    title: 'Tell us the moment',
    line: 'Share the occasion, the date and the feeling you want the room to hold.',
  },
  {
    numeral: '02',
    title: 'Choose the palette',
    line: 'We propose a concept, colour story and lighting plan built around your guests.',
  },
  {
    numeral: '03',
    title: 'We dress the room',
    line: 'Our team arrives early to style, light and set every detail in place.',
  },
  {
    numeral: '04',
    title: 'Enjoy, we clear',
    line: 'You arrive to the finished room. We handle the breakdown after the last toast.',
  },
]

export const packages = [
  {
    name: 'Essential',
    description: 'A focused styling package for intimate gatherings.',
    featured: false,
    features: [
      'Concept and colour palette',
      'Candle and lighting styling',
      'Table styling for one area',
      'Setup and breakdown',
    ],
  },
  {
    name: 'Signature',
    description: 'Our most complete room, styled from entry to exit.',
    featured: true,
    features: [
      'Everything in Essential',
      'Full room styling and florals',
      'Balloon or drape installation',
      'Dedicated on-the-day coordinator',
    ],
  },
  {
    name: 'Luxe',
    description: 'A bespoke production for the moments you will retell.',
    featured: false,
    features: [
      'Everything in Signature',
      'Custom installation design',
      'Extended on-site team',
      'Bespoke keepsake styling',
    ],
  },
]

export const bookingOccasions = [
  'Birthday',
  'Date night',
  'Anniversary',
  'Proposal',
  'Baby shower',
  'Something else',
]

export const lookbook = [
  {
    title: 'The signature room',
    caption: 'Candles set low, a balloon arch and a table dressed for the whole guest list.',
    image: '/images/hero.png',
    alt: 'Candlelit room with a gold balloon arch above a long table of pillar candles',
  },
  {
    title: 'Birthdays',
    caption: 'Blush balloons, gold candles and a cake table styled around the people you love.',
    image: '/images/occasion-birthday.png',
    alt: 'Birthday table with blush balloons, gold candles and a cream cake',
  },
  {
    title: 'Date nights',
    caption: 'Linen, taper candles and one perfect rose for a room that is just for two.',
    image: '/images/occasion-date-night.png',
    alt: 'Dinner table set for two with taper candles and a single rose',
  },
  {
    title: 'Anniversaries',
    caption: 'Ivory florals and brass candles, staged for the years you have shared.',
    image: '/images/occasion-anniversary.png',
    alt: 'Anniversary table with ivory roses and cream candles in brass holders',
  },
  {
    title: 'Proposals',
    caption: 'A quiet ring of flame and petals, set exactly as planned.',
    image: '/images/occasion-proposal.png',
    alt: 'Proposal setup with a ring of pillar candles and scattered rose petals',
  },
]

export const roomPalettes = [
  {
    label: 'Blush and brass',
    swatch: 'bg-rose',
    background: 'bg-rose/60',
    summary: 'Rose drapery, brass candle holders and a soft blush balloon arch.',
  },
  {
    label: 'Ivory and umber',
    swatch: 'bg-umber',
    background: 'bg-umber',
    summary: 'Cream florals on umber linen, lit by warm taper candles.',
  },
  {
    label: 'Champagne noir',
    swatch: 'bg-champagne',
    background: 'bg-champagne/50',
    summary: 'Black linen, champagne accents and one statement arch.',
  },
]

export const roomLights = [
  { label: 'Candlelight', glow: 'bg-champagne/25' },
  { label: 'Balloon glow', glow: 'bg-rose/30' },
  { label: 'Soft florals', glow: 'bg-ink/10' },
]

export const faqs = [
  {
    question: 'Do you travel outside the city?',
    answer: 'Yes. Share the venue when you book and we will confirm whether it suits our team and your date.',
  },
  {
    question: 'Can we bring our own decor?',
    answer: 'Of course. We can style around pieces you already own, or plan the whole room around what you love.',
  },
  {
    question: 'When should we book?',
    answer: 'As early as you can. Popular dates fill first, so send your moment across as soon as you have a date in mind.',
  },
  {
    question: 'What happens if the plan changes?',
    answer: 'We adjust. Tell us what has shifted and we will rework the palette, lighting or florals to suit.',
  },
  {
    question: 'Do you clear up afterwards?',
    answer: 'Yes. Our team breaks the room down after the last toast so you can stay as long as you like.',
  },
]
