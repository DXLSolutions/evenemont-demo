import Link from "next/link";

export default function NotFound() {
  return (
    <main className="relative isolate flex min-h-svh flex-col items-center justify-center overflow-hidden px-[var(--gutter)] text-center">
      <div aria-hidden className="grid-bg absolute inset-0 -z-10" />
      <div aria-hidden className="absolute left-1/2 top-1/2 -z-10 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(201_71_107/0.2),transparent)]" />
      <p className="eyebrow">404</p>
      <h1 className="mt-6 max-w-[14ch] text-[length:var(--text-section)]">
        This room isn&rsquo;t <span className="accent">set yet.</span>
      </h1>
      <p className="lead mt-6 max-w-[32rem]">The page you followed does not exist. The rest of the studio is one step away.</p>
      <Link href="/" className="btn btn-gold mt-10">
        Back to the studio
      </Link>
    </main>
  );
}
