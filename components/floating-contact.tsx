export function FloatingContact() {
  return (
    <a
      href="#booking"
      aria-label="Start your booking"
      className="fixed right-6 bottom-6 z-50 flex size-14 items-center justify-center rounded-full bg-champagne text-page transition-colors duration-300 hover:bg-ink md:right-10 md:bottom-10"
    >
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        className="size-6"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinejoin="round"
      >
        <path d="M4 5h16v11H9l-5 4V5z" />
      </svg>
    </a>
  )
}
