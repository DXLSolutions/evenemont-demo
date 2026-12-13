import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center px-[var(--gutter)] text-center">
      <p className="font-outlier text-[2.25rem] italic leading-none text-ink">evenemont</p>
      <h1 className="mt-[var(--space-2xl)] max-w-[16ch] text-[length:var(--text-section)]">This room isn&rsquo;t set yet.</h1>
      <p className="lead mt-[var(--space-lg)] text-muted">The page you followed does not exist. The rest of the studio is one step away.</p>
      <Link href="/" className="btn btn-primary mt-[var(--space-xl)]">
        Back to the studio
      </Link>
    </main>
  );
}
