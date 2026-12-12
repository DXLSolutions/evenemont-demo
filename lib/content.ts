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
  lineOne: "rooms that",
  lineTwo: "remember you.",
  body: "A room styling studio for birthdays, surprises, date nights and proposals. Candles lit, florals placed, balloons floating, all before you walk in.",
  primaryCta: { label: "Plan your room", href: "#book" },
  secondaryCta: { label: "See the rooms", href: "#lookbook" },
  image: "/images/hero.webp",
  imageAlt:
    "Candlelit room with a marble table of pillar candles, an arched doorway and champagne balloons",
};

export const statement =
  "We are a small studio in DHA that turns ordinary rooms into the moment people talk about for years. You send the vibe. We handle the candles, the florals, the balloons and the timing. You just open the door.";

export const marqueeItems = [
  "candle walls",
  "balloon arches",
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
};

export const occasions: Occasion[] = [
  {
    title: "birthdays",
    booking: "Birthday",
    descriptor: "Cake, candles and main-character energy.",
    image: "/images/occasion-birthday.webp",
    alt: "Birthday table with blush balloons, gold candles and a cream cake",
  },
  {
    title: "date nights",
    booking: "Date night",
    descriptor: "Low light, close seats, zero distractions.",
    image: "/images/occasion-date-night.webp",
    alt: "Dinner table set for two with taper candles and a single rose",
  },
  {
    title: "surprise parties",
    booking: "Surprise party",
    descriptor: "The gasp, the scream, the photos.",
    image:
      "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=1200&auto=format&fit=crop",
    alt: "Friends celebrating at a surprise party",
  },
  {
    title: "anniversaries",
    booking: "Anniversary",
    descriptor: "A room that remembers every year with you.",
    image: "/images/occasion-anniversary.webp",
    alt: "Anniversary table with ivory roses and cream candles in brass holders",
  },
  {
    title: "proposals",
    booking: "Proposal",
    descriptor: "One question, set perfectly.",
    image: "/images/occasion-proposal.webp",
    alt: "Proposal setup with a ring of pillar candles and scattered rose petals",
  },
];

export const lookbookItems = [
  {
    src: "/images/hero.webp",
    alt: "Candlelit room with a marble table of pillar candles and champagne balloons",
    caption: "the signature room",
    place: "Phase 6",
  },
  {
    src: "/images/occasion-birthday.webp",
    alt: "Birthday table with blush balloons, gold candles and a cream cake",
    caption: "blush birthday",
    place: "Phase 8",
  },
  {
    src: "/images/occasion-date-night.webp",
    alt: "Dinner table set for two with taper candles and a single rose",
    caption: "after dark",
    place: "Phase 5",
  },
  {
    src: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=1200&auto=format&fit=crop",
    alt: "Dessert table with flowers and a cake",
    caption: "the sweet table",
    place: "Clifton",
  },
  {
    src: "/images/occasion-anniversary.webp",
    alt: "Anniversary table with ivory roses and cream candles in brass holders",
    caption: "ten years in ivory",
    place: "Phase 7",
  },
  {
    src: "/images/occasion-proposal.webp",
    alt: "Proposal setup with a ring of pillar candles and scattered rose petals",
    caption: "she said yes",
    place: "Phase 2",
  },
];

export const processSteps = [
  {
    title: "tell us the vibe",
    line: "Send a mood, a Pinterest board or just a feeling. We get it.",
  },
  {
    title: "we design the room",
    line: "Palette, florals, candles, timing. You approve every detail.",
  },
  {
    title: "we set it quietly",
    line: "Our team arrives early and builds everything while you are out.",
  },
  {
    title: "you open the door",
    line: "Walk in, gasp, take the photos. We clear up after.",
  },
];

export type Extra = { name: string; icon: IconName };

export const vibeBuilder = {
  occasions: ["Birthday", "Date night", "Surprise party", "Anniversary", "Proposal"],
  palettes: [
    { name: "champagne & ivory", base: "#EFE3CF", accent: "#C79A55", ink: "#1A0B12" },
    { name: "blush & gold", base: "#F2CFD0", accent: "#C8924A", ink: "#1A0B12" },
    { name: "black & gold", base: "#16100F", accent: "#D9AE5C", ink: "#F4EADF" },
    { name: "sage & linen", base: "#CBD3C0", accent: "#7E8C6C", ink: "#1A0B12" },
    { name: "cherry & cream", base: "#F4E8DA", accent: "#D7263D", ink: "#1A0B12" },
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

// TODO: replace with real client words before launch
export const testimonials = [
  {
    quote:
      "I walked in and actually cried. It looked like a Pinterest board came to life, but somehow more personal.",
    name: "Ayesha",
    occasion: "birthday surprise",
  },
  {
    quote: "He thought we were just going to dinner. The room said everything I couldn’t.",
    name: "Maham",
    occasion: "anniversary",
  },
  {
    quote:
      "The details were insane. Candles, petals, the exact shade of pink I wanted. They just got it.",
    name: "Zara",
    occasion: "proposal",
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
