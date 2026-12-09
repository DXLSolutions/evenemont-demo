import { Wordmark } from '@/components/wordmark'

export function SiteFooter() {
  return (
    <footer className="border-t border-hairline">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-14 md:flex-row md:items-center md:justify-between md:px-10">
        <Wordmark />

        <ul className="flex flex-wrap gap-x-10 gap-y-4 text-[12px] uppercase tracking-[0.2em] text-body">
          <li>@evenemont</li>
          <li>City</li>
          <li>WhatsApp +00 000 000 0000</li>
        </ul>

        <p className="text-[12px] tracking-[0.12em] text-body/70">
          &copy; {new Date().getFullYear()} Evenemont
        </p>
      </div>
    </footer>
  )
}
