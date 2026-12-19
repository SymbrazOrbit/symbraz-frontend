import Link from "next/link";
import { ShieldAlert } from "lucide-react";

interface VerificationCalloutProps {
  role: string;
  emailVerified: boolean;
  phoneVerified: boolean;
}

/**
 * Explains why funding is unavailable. The backend answers deposit requests
 * from unverified accounts with a 403, so the UI checks first.
 */
export function VerificationCallout({
  role,
  emailVerified,
  phoneVerified,
}: VerificationCalloutProps) {
  if (emailVerified && phoneVerified) return null;

  const missing = [
    !emailVerified ? "email address" : null,
    !phoneVerified ? "phone number" : null,
  ]
    .filter(Boolean)
    .join(" and ");

  return (
    <div
      role="status"
      className="flex flex-col gap-3 rounded-lg border border-warning/30 bg-warning/5 p-4 sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="flex items-start gap-3">
        <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-warning" />
        <div>
          <p className="text-sm font-medium text-text-primary">
            Verify your account to add funds
          </p>
          <p className="text-xs text-text-secondary">
            Your {missing} must be verified before you can make a deposit. This
            keeps your wallet and payments secure.
          </p>
        </div>
      </div>
      <Link
        href={`/${role}/settings`}
        className="shrink-0 rounded-md bg-warning px-3 py-1.5 text-center text-xs font-medium text-white transition-colors hover:bg-warning/90"
      >
        Go to Settings
      </Link>
    </div>
  );
}
