import type { IconName } from "@/components/icons";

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

export const navLinks = [
  { label: "Occasions", href: "#occasions" },
  { label: "Lookbook", href: "#lookbook" },
  { label: "Your vibe", href: "#vibe" },
  { label: "Packages", href: "#packages" },
  { label: "FAQ", href: "#faq" },
];

export const heroContent = {
  status: "Now taking bookings in DHA, Karachi",
  lineOne: "Rooms that",
  lineTwo: "remember you.",
  body: "A room styling studio for birthdays, surprises, date nights and proposals.",
  primaryCta: { label: "Plan your room", href: "#book" },
  secondaryCta: { label: "See the rooms", href: "#lookbook" },
  image: "/images/room-candlelit-lounge.webp",
  imageAlt:
    "Lounge lit by dozens of candles, with draped curtains, florals and velvet seating",
};

/** Typed in the hero, one after another. */
export const heroRotate = [
  "a birthday",
  "a date night",
  "a surprise party",
  "an anniversary",
  "a proposal",
];

export const heroPerks = [
  { icon: "sparkle", label: "Setup and teardown included" },
  { icon: "chat", label: "Same-day replies" },
  { icon: "pin", label: "All DHA phases and Clifton" },
] as const;

export const marquee = {
  occasions: [
    "Birthdays",
    "Date nights",
    "Surprise parties",
    "Anniversaries",
    "Proposals",
    "DHA Phase 2",
    "Phase 5",
    "Phase 6",
    "Phase 7",
    "Phase 8",
    "Clifton",
  ],
  details: [
    "Candles",
    "Balloons",
    "Neon signs",
    "Florals",
    "Rose petals",
    "Bows",
    "Taper candles",
    "Photo corners",
    "Custom signage",
    "Balloon garlands",
  ],
};

export const stats = [
  { value: "5", label: "kinds of rooms, styled every week" },
  { value: "5", label: "signature palettes to start from" },
  { value: "Same day", label: "replies on WhatsApp" },
  { value: "Zero", label: "cleanup for you, ever" },
];

export const statement =
  "We are a small studio in DHA that turns ordinary rooms into the moment people talk about for years.";

export type Occasion = {
  title: string;
  booking: string;
  plan: string;
  descriptor: string;
  image: string;
  alt: string;
};

export const occasions: Occasion[] = [
  {
    title: "Birthdays",
    booking: "Birthday",
    plan: "Plan a birthday",
    descriptor: "Cake, candles and main-character energy.",
    image: "/images/birthday-gold-garland.webp",
    alt: "Lit marquee number framed by a white, champagne and gold balloon garland",
  },
  {
    title: "Date nights",
    booking: "Date night",
    plan: "Plan a date night",
    descriptor: "Low light, close seats, zero distractions.",
    image: "/images/date-night-long-table.webp",
    alt: "Long dark table set with white florals, taper candles and crystal glasses",
  },
  {
    title: "Surprise parties",
    booking: "Surprise party",
    plan: "Plan a surprise",
    descriptor: "The gasp, the scream, the photos.",
    image: "/images/surprise-balloon-garland.webp",
    alt: "Blush and pink balloon garland around a cake table and a happy birthday sign",
  },
  {
    title: "Anniversaries",
    booking: "Anniversary",
    plan: "Plan an anniversary",
    descriptor: "A room that remembers every year with you.",
    image: "/images/anniversary-rose-heart.webp",
    alt: "Heart of red roses with lit initials, bouquets and candles for an anniversary",
  },
  {
    title: "Proposals",
    booking: "Proposal",
    plan: "Plan a proposal",
    descriptor: "One question, set perfectly.",
    image: "/images/proposal-floral-arch.webp",
    alt: "Proposal setup with a floral heart arch, a neon question, red roses and candles",
  },
];

/*
 * Photos are from Unsplash (free for commercial use, https://unsplash.com/license), self-hosted in /public/images:
 * room-candlelit-lounge   unsplash.com/photos/3FGvMGhEYpo  The Decor Seo
 * birthday-gold-garland   unsplash.com/photos/V-yhwaT6JrY  Gabriel Tudor
 * date-night-long-table   unsplash.com/photos/vz4nGr-UlUw  Razan El Hout
 * surprise-balloon-garland unsplash.com/photos/D31ZvQgI9z8 Onkar Singh
 * anniversary-rose-heart  unsplash.com/photos/XpPG5NKdxQ4  Samuel Cruz
 * proposal-floral-arch    unsplash.com/photos/xfdkIo-ieoU  Samuel Cruz
 * room-rose-petal-bed     unsplash.com/photos/HE-t_4-CQfM  sidath vimukthi
 * roses-and-candles       unsplash.com/photos/5qiCwZgBKKo  Anita Austvika
 * Swap in real Evenemont event photos before launch.
 */
export const lookbookItems = [
  {
    src: "/images/room-candlelit-lounge.webp",
    alt: "Lounge lit by dozens of candles, with draped curtains, florals and velvet seating",
    caption: "The signature room",
    place: "Phase 6",
  },
  {
    src: "/images/birthday-gold-garland.webp",
    alt: "Lit marquee number framed by a white, champagne and gold balloon garland",
    caption: "Gold birthday",
    place: "Phase 8",
  },
  {
    src: "/images/date-night-long-table.webp",
    alt: "Long dark table set with white florals, taper candles and crystal glasses",
    caption: "After dark",
    place: "Phase 5",
  },
  {
    src: "/images/surprise-balloon-garland.webp",
    alt: "Blush and pink balloon garland around a cake table and a happy birthday sign",
    caption: "The surprise",
    place: "Clifton",
  },
  {
    src: "/images/anniversary-rose-heart.webp",
    alt: "Heart of red roses with lit initials, bouquets and candles for an anniversary",
    caption: "Your initials, lit",
    place: "Phase 7",
  },
  {
    src: "/images/proposal-floral-arch.webp",
    alt: "Proposal setup with a floral heart arch, a neon question, red roses and candles",
    caption: "She said yes",
    place: "Phase 2",
  },
];

export const processSteps = [
  {
    title: "Tell us the vibe",
    line: "Send a mood, a Pinterest board or just a feeling. We get it.",
  },
  {
    title: "We design the room",
    line: "Palette, florals, candles, timing. You approve every detail.",
  },
  {
    title: "We set it quietly",
    line: "Our team arrives early and builds everything while you are out.",
  },
  {
    title: "You open the door",
    line: "Walk in, gasp, take the photos. We clear up after.",
  },
];

export type Extra = { name: string; icon: IconName };

export const vibeBuilder = {
  occasions: [
    "Birthday",
    "Date night",
    "Surprise party",
    "Anniversary",
    "Proposal",
  ],
  palettes: [
    {
      name: "champagne & ivory",
      base: "#EFE3CF",
      accent: "#C79A55",
      ink: "#3B0D24",
    },
    {
      name: "blush & gold",
      base: "#F2CFD0",
      accent: "#C8924A",
      ink: "#3B0D24",
    },
    {
      name: "black & gold",
      base: "#1E0E17",
      accent: "#D9AE5C",
      ink: "#FBF3F4",
    },
    {
      name: "sage & linen",
      base: "#CBD3C0",
      accent: "#7E8C6C",
      ink: "#3B0D24",
    },
    {
      name: "rose & cream",
      base: "#FBEFEA",
      accent: "#DB2463",
      ink: "#3B0D24",
    },
  ],
  extras: [
    { name: "candles", icon: "candle" },
    { name: "balloons", icon: "balloon" },
    { name: "neon sign", icon: "neon" },
    { name: "florals", icon: "flower" },
    { name: "petals", icon: "petal" },
    { name: "bows", icon: "bow" },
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
    featured: false,
    inclusions: [
      "The whole room, transformed",
      "Statement install and florals",
      "Neon or custom signage",
      "On-site stylist during the reveal",
    ],
  },
];

export const faqs = [
  {
    question: "Which areas do you cover?",
    answer:
      "We are based in DHA Karachi and style rooms across every DHA phase and Clifton. For other areas, just ask and we will tell you what is possible.",
  },
  {
    question: "How far in advance should I book?",
    answer:
      "Two weeks is ideal. For proposals and full-room setups, earlier is smoother. Last-minute? Message us and we will try our best.",
  },
  {
    question: "Can I bring my own ideas or Pinterest board?",
    answer:
      "Please do. We love a mood board. We take your references and shape them into something that feels like you, just elevated.",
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
