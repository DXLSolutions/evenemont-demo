import type { StickerKind } from "@/components/sticker";

export const site = {
  name: "evenemont",
  instagram: "@evenemont",
  instagramUrl: "https://instagram.com/evenemont",
  // TODO: replace with the real business number before launch
  whatsappNumber: "923000000000",
  whatsappDisplay: "+92 300 000 0000",
  location: "DHA, Karachi",
  email: "hello@evenemont.com",
};

export const palette = {
  milk: "#FFF8FC",
  plum: "#2A0F3D",
  bubblegum: "#FF4FA3",
  lilac: "#C9B6FF",
  butter: "#FFE066",
  mint: "#A8EBCB",
  sky: "#9ED8FF",
  tangerine: "#FF9A4D",
} as const;

export const navLinks = [
  { label: "Occasions", href: "#occasions" },
  { label: "Lookbook", href: "#lookbook" },
  { label: "Build your vibe", href: "#vibe" },
  { label: "Packages", href: "#packages" },
  { label: "FAQ", href: "#faq" },
];

export const heroContent = {
  note: "Room styling in DHA, Karachi",
  lineOne: "make it",
  lineTwo: "unforgettable.",
  body: "We style the room for birthdays, surprises, date nights and proposals. You bring the person. We bring the balloons, candles and the gasp.",
  primaryCta: { label: "Plan my room", href: "#book" },
  secondaryCta: { label: "See the rooms", href: "#lookbook" },
  dragHint: "psst, drag the photos",
  badge: "birthdays ✦ date nights ✦ surprises ✦ proposals ✦ ",
};

export const polaroids = [
  {
    src: "/images/occasion-birthday.webp",
    alt: "Birthday table with blush balloons, gold candles and a cream cake",
    caption: "her 25th",
    rotate: -7,
  },
  {
    src: "/images/occasion-date-night.webp",
    alt: "Dinner table set for two with taper candles and a single rose",
    caption: "date night",
    rotate: 5,
  },
  {
    src: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=900&auto=format&fit=crop",
    alt: "Pink balloon arch over a party table",
    caption: "sunday soft launch",
    rotate: -3,
  },
];

export const marqueeItems = [
  "balloon arches",
  "candle walls",
  "fresh florals",
  "neon signs",
  "rose petals",
  "cake tables",
  "photo corners",
];

export type Occasion = {
  title: string;
  booking: string;
  descriptor: string;
  image: string;
  alt: string;
  color: string;
  sticker: StickerKind;
};

export const occasions: Occasion[] = [
  {
    title: "Birthdays",
    booking: "Birthday",
    descriptor: "Cake, candles and main-character energy.",
    image: "/images/occasion-birthday.webp",
    alt: "Birthday table with blush balloons, gold candles and a cream cake",
    color: palette.bubblegum,
    sticker: "balloon",
  },
  {
    title: "Date nights",
    booking: "Date night",
    descriptor: "Low light, close seats, zero distractions.",
    image: "/images/occasion-date-night.webp",
    alt: "Dinner table set for two with taper candles and a single rose",
    color: palette.lilac,
    sticker: "candle",
  },
  {
    title: "Surprise parties",
    booking: "Surprise party",
    descriptor: "The gasp, the scream, the photos.",
    image:
      "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=1200&auto=format&fit=crop",
    alt: "Friends celebrating at a surprise party",
    color: palette.butter,
    sticker: "star",
  },
  {
    title: "Anniversaries",
    booking: "Anniversary",
    descriptor: "A room that remembers every year with you.",
    image: "/images/occasion-anniversary.webp",
    alt: "Anniversary table with ivory roses and cream candles in brass holders",
    color: palette.mint,
    sticker: "flower",
  },
  {
    title: "Proposals",
    booking: "Proposal",
    descriptor: "One question, set perfectly.",
    image: "/images/occasion-proposal.webp",
    alt: "Proposal setup with a ring of pillar candles and scattered rose petals",
    color: palette.sky,
    sticker: "heart",
  },
];

export const lookbookItems = [
  {
    src: "/images/hero.webp",
    alt: "Candlelit room with a gold balloon arch above a long table of pillar candles",
    caption: "the signature room",
    tint: palette.butter,
  },
  {
    src: "/images/occasion-birthday.webp",
    alt: "Birthday table with blush balloons, gold candles and a cream cake",
    caption: "blush birthday",
    tint: palette.bubblegum,
  },
  {
    src: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=1200&auto=format&fit=crop",
    alt: "Dessert table with flowers and a cake",
    caption: "sweet table",
    tint: palette.mint,
  },
  {
    src: "/images/occasion-date-night.webp",
    alt: "Dinner table set for two with taper candles and a single rose",
    caption: "after dark",
    tint: palette.lilac,
  },
  {
    src: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=1200&auto=format&fit=crop",
    alt: "Pink balloon arch over a party table",
    caption: "pink overload",
    tint: palette.sky,
  },
  {
    src: "/images/occasion-anniversary.webp",
    alt: "Anniversary table with ivory roses and cream candles in brass holders",
    caption: "anniversary glow",
    tint: palette.tangerine,
  },
  {
    src: "/images/occasion-proposal.webp",
    alt: "Proposal setup with a ring of pillar candles and scattered rose petals",
    caption: "she said yes",
    tint: palette.bubblegum,
  },
];

export const processSteps = [
  {
    title: "Tell us the vibe",
    line: "Send a mood, a Pinterest board or just a feeling. We get it.",
    color: palette.bubblegum,
  },
  {
    title: "We plan the details",
    line: "Palette, props, timing and the little extras. All handled.",
    color: palette.lilac,
  },
  {
    title: "We set the room",
    line: "Our team arrives early and builds everything while you are out.",
    color: palette.mint,
  },
  {
    title: "You just show up",
    line: "Walk in, gasp, take the photos. We clear up after.",
    color: palette.milk,
  },
];

export type Extra = { name: string; sticker: StickerKind };

export const vibeBuilder = {
  occasions: [
    "Birthday",
    "Date night",
    "Surprise party",
    "Anniversary",
    "Proposal",
  ],
  palettes: [
    { name: "blush", color: "#FFC2DC", ink: palette.plum },
    { name: "lilac dream", color: "#DCCFFF", ink: palette.plum },
    { name: "butter", color: "#FFEC99", ink: palette.plum },
    { name: "pistachio", color: "#CDEFD9", ink: palette.plum },
    { name: "black and gold", color: "#2A0F3D", ink: "#FFE066" },
  ],
  extras: [
    { name: "balloons", sticker: "balloon" },
    { name: "candles", sticker: "candle" },
    { name: "neon sign", sticker: "neon" },
    { name: "petals", sticker: "heart" },
    { name: "flowers", sticker: "flower" },
    { name: "bows", sticker: "bow" },
  ] as Extra[],
  neonText: {
    Birthday: "happy bday",
    "Date night": "you + me",
    "Surprise party": "surprise!",
    Anniversary: "still us",
    Proposal: "marry me?",
  } as Record<string, string>,
};

export const packages = [
  {
    name: "Mini",
    blurb: "One corner, styled to steal the show.",
    color: palette.mint,
    featured: false,
    inclusions: [
      "One styled focal corner",
      "Balloon and candle cluster",
      "2-hour setup window",
      "Teardown the next day",
    ],
  },
  {
    name: "Signature",
    blurb: "The full room, the full gasp.",
    color: palette.bubblegum,
    featured: true,
    inclusions: [
      "Full room styling",
      "Custom palette and florals",
      "Candlelight and photo moments",
      "Setup and same-night teardown",
    ],
  },
  {
    name: "Luxe",
    blurb: "Everything, plus a stylist at the reveal.",
    color: palette.lilac,
    featured: false,
    inclusions: [
      "The whole room, transformed",
      "Statement install and florals",
      "Neon or custom signage",
      "On-site stylist during the reveal",
    ],
  },
];

export const testimonials = [
  {
    quote:
      "I walked in and actually cried. It looked like a Pinterest board came to life, but somehow more personal.",
    name: "Ayesha",
    occasion: "birthday surprise",
    color: palette.milk,
    rotate: -3,
  },
  {
    quote:
      "He thought we were just going to dinner. The room said everything I couldn’t.",
    name: "Maham",
    occasion: "anniversary",
    color: palette.butter,
    rotate: 2,
  },
  {
    quote:
      "The details were insane. Candles, petals, the exact shade of pink I wanted. They just got it.",
    name: "Zara",
    occasion: "proposal setup",
    color: palette.lilac,
    rotate: -1.5,
  },
];

export const faqs = [
  {
    question: "Which areas do you cover?",
    answer:
      "We are based in DHA Karachi and style rooms across every DHA phase. For nearby areas, just ask and we will tell you what is possible.",
  },
  {
    question: "How far in advance should I book?",
    answer:
      "A week is lovely, two is even better. For proposals and bigger setups, earlier is smoother. Last-minute? Message us and we will try our best.",
  },
  {
    question: "Can I bring my own ideas or Pinterest board?",
    answer:
      "Please do. We love a mood board. We will take your references and shape them into something that feels like you, just elevated.",
  },
  {
    question: "Do you handle setup and teardown?",
    answer:
      "Yes. We set everything up before you arrive and clear it all away after. You just show up for the moment.",
  },
  {
    question: "How do payments work?",
    answer:
      "A deposit locks your date and the rest is due before setup. We share the exact details when you book on WhatsApp.",
  },
];

export const bookingOccasions = [
  "Birthday",
  "Date night",
  "Surprise party",
  "Anniversary",
  "Proposal",
  "Something else",
];

export const bookingPackages = ["Not sure yet", "Mini", "Signature", "Luxe"];
