"use client";

import { Button } from "@/components/ui/button";

/**
 * Error boundary — FRD 5's non-functional target: "never expose raw
 * technical errors to end users (log server-side instead)". Wire `error`
 * into your logging/monitoring service here; the user only ever sees
 * this generic message.
 */
export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-3 bg-surface-bg text-center">
      <h1 className="font-sans text-2xl font-semibold text-text-primary">Something went wrong</h1>
      <p className="max-w-sm font-sans text-sm text-text-secondary">
        We hit an unexpected error. Try again, or come back in a moment.
      </p>
      <Button className="mt-2" onClick={reset}>
        Try again
      </Button>
    </main>
  );
}
