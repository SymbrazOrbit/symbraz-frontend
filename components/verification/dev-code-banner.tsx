"use client";

import { X } from "lucide-react";

interface DevCodeBannerProps {
  code: string | undefined;
  onDismiss: () => void;
}

/**
 * Development-only: shows a verification code if (and only if) the backend
 * included one in its response. Renders nothing in production builds.
 */
export function DevCodeBanner({ code, onDismiss }: DevCodeBannerProps) {
  if (process.env.NODE_ENV === "production" || !code) return null;

  return (
    <div
      role="status"
      className="flex items-start justify-between gap-2 rounded-md border border-warning/30 bg-warning/10 px-3 py-2 text-xs text-text-primary"
    >
      <p>
        <span className="font-semibold">Dev only:</span> verification code{" "}
        <code className="font-mono font-semibold">{code}</code>
      </p>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss"
        className="text-text-secondary hover:text-text-primary"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
