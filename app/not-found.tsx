import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-3 bg-surface-bg text-center">
      <h1 className="font-sans text-2xl font-semibold text-text-primary">Page not found</h1>
      <p className="max-w-sm font-sans text-sm text-text-secondary">
        That page doesn&apos;t exist or may have moved.
      </p>
      <Link href="/" className="mt-2 text-sm font-medium text-primary hover:underline">
        Back to home
      </Link>
    </main>
  );
}
