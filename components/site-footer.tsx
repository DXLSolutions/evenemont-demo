import { Wordmark } from "@/components/wordmark";
import { navLinks } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="border-t border-hairline">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-16 md:flex-row md:items-center md:justify-between md:px-10">
        <Wordmark />

        <ul className="flex flex-wrap gap-x-8 gap-y-4 text-sm text-body">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="transition-colors duration-300 hover:text-ink"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <p className="text-sm text-muted">
          &copy; {new Date().getFullYear()} Evenemont
        </p>
      </div>
    </footer>
  );
}
