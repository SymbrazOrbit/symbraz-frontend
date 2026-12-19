"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import { AlertCircle, CheckCircle2, Clock, Loader2, XCircle } from "lucide-react";
import {
  useDepositVerification,
  useInvalidateWallet,
  useWalletBalances,
} from "@/hooks/useWallet";
import { findBalance, isValidDepositReference } from "@/lib/wallet-utils";
import { formatMoney } from "@/lib/money";
import { getWalletErrorMessage } from "@/lib/get-error-message";
import { clearPendingDeposit } from "@/lib/wallet-storage";
import { usePendingDeposit } from "@/hooks/usePendingDeposit";
import { buttonVariants, Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function CallbackContent() {
  const params = useParams();
  const role = params.role as string;
  const searchParams = useSearchParams();

  // Paystack sends ?reference=...&trxref=.... If neither is a valid reference,
  // fall back to the one saved when the deposit was started. Only references
  // in the documented format are ever sent to the API.
  const { pendingDeposit, isReady } = usePendingDeposit();
  const urlReference = [
    searchParams.get("reference"),
    searchParams.get("trxref"),
  ].find(isValidDepositReference);
  const candidateReference =
    urlReference ??
    (pendingDeposit && isValidDepositReference(pendingDeposit.reference)
      ? pendingDeposit.reference
      : null);
  const candidateReturnTo =
    pendingDeposit && pendingDeposit.reference === candidateReference
      ? pendingDeposit.returnTo
      : undefined;

  // Remember what we resolved. The saved deposit is deleted once it reaches a
  // final state, and the page must keep showing that result (and the "return
  // to booking" link) after the storage is gone. Updating state while
  // rendering, guarded so it settles immediately, is React's documented
  // pattern for this.
  const [resolved, setResolved] = useState<{
    reference: string;
    returnTo?: string;
  } | null>(null);
  if (
    candidateReference &&
    (resolved?.reference !== candidateReference ||
      (candidateReturnTo && resolved?.returnTo !== candidateReturnTo))
  ) {
    setResolved({
      reference: candidateReference,
      returnTo:
        candidateReturnTo ??
        (resolved?.reference === candidateReference
          ? resolved.returnTo
          : undefined),
    });
  }
  const reference = resolved?.reference ?? null;
  const returnTo = resolved?.returnTo;

  const verification = useDepositVerification(reference);
  const invalidateWallet = useInvalidateWallet();
  const balances = useWalletBalances();

  const { status } = verification;
  const isFinal = status === "completed" || status === "failed" || status === "reversed";

  // Only a final state discards the saved deposit, and only if it is the one
  // being verified here, so a different pending deposit is never cleared. A
  // failed reference is never reused; a new deposit always gets a new one.
  useEffect(() => {
    if (!isFinal || !reference) return;
    clearPendingDeposit(reference);
    if (status === "completed") invalidateWallet();
  }, [isFinal, status, reference, invalidateWallet]);

  const walletHref = `/${role}/wallet`;

  let body: React.ReactNode;

  if (!reference && !isReady) {
    // Still reading the browser's saved deposit; don't flash an error.
    body = (
      <StateCard
        icon={<Loader2 className="h-12 w-12 animate-spin text-primary" />}
        title="Verifying your payment"
        message="Checking the result with our payment provider..."
      />
    );
  } else if (!reference) {
    body = (
      <StateCard
        icon={<AlertCircle className="h-12 w-12 text-error" />}
        title="No valid payment reference found"
        message="We couldn't tell which payment to check. Open your wallet to see the status of your deposits."
      >
        <Link href={walletHref} className={buttonVariants()}>
          Go to wallet
        </Link>
      </StateCard>
    );
  } else if (verification.isError) {
    body = (
      <StateCard
        icon={<AlertCircle className="h-12 w-12 text-error" />}
        title="We couldn't confirm your payment"
        message={getWalletErrorMessage(verification.error, "verify")}
      >
        <Button type="button" onClick={verification.recheck}>
          Try again
        </Button>
        <Link href={walletHref} className={buttonVariants({ variant: "outline" })}>
          Back to wallet
        </Link>
      </StateCard>
    );
  } else if (status === "completed") {
    const tx = verification.transaction;
    const balance = tx ? findBalance(balances.data, tx.currency) : undefined;
    body = (
      <StateCard
        icon={<CheckCircle2 className="h-12 w-12 text-success" />}
        title="Payment successful"
        message={
          tx
            ? `${formatMoney(tx.amount, tx.currency)} has been added to your wallet.`
            : "Your wallet has been credited."
        }
      >
        {balance && (
          <p className="w-full rounded-lg bg-surface-bg p-3 text-sm text-text-secondary">
            New available balance:{" "}
            <span className="font-semibold text-text-primary">
              {formatMoney(balance.balance, balance.currency)}
            </span>
          </p>
        )}
        {returnTo && (
          <Link href={returnTo} className={buttonVariants()}>
            Continue your booking
          </Link>
        )}
        <Link
          href={walletHref}
          className={buttonVariants({ variant: returnTo ? "outline" : "primary" })}
        >
          Back to wallet
        </Link>
      </StateCard>
    );
  } else if (status === "failed" || status === "reversed") {
    body = (
      <StateCard
        icon={<XCircle className="h-12 w-12 text-error" />}
        title="Payment was not completed"
        message="Your payment wasn't completed, so nothing was added to your wallet. If you were charged, your bank will normally reverse it, or contact support with your payment reference. You can start a new deposit at any time."
      >
        <Link
          href={`${walletHref}?fund=1${
            returnTo ? `&returnTo=${encodeURIComponent(returnTo)}` : ""
          }`}
          className={buttonVariants()}
        >
          Start a new deposit
        </Link>
        <Link href={walletHref} className={buttonVariants({ variant: "outline" })}>
          Back to wallet
        </Link>
      </StateCard>
    );
  } else if (status === "pending" && verification.timedOut) {
    body = (
      <StateCard
        icon={<Clock className="h-12 w-12 text-warning" />}
        title="Still waiting for confirmation"
        message="Your payment hasn't been confirmed yet. It may still complete, and your balance will update automatically once it does. You can check again now or come back later."
      >
        <Button type="button" onClick={verification.recheck}>
          Check again
        </Button>
        <Link href={walletHref} className={buttonVariants({ variant: "outline" })}>
          Back to wallet
        </Link>
      </StateCard>
    );
  } else if (status === "pending") {
    body = (
      <StateCard
        icon={<Loader2 className="h-12 w-12 animate-spin text-primary" />}
        title="Processing your payment"
        message="We're waiting for Paystack to confirm your payment. This usually takes a few seconds. Please don't close this page."
      />
    );
  } else {
    body = (
      <StateCard
        icon={<Loader2 className="h-12 w-12 animate-spin text-primary" />}
        title="Verifying your payment"
        message="Checking the result with our payment provider..."
      />
    );
  }

  return (
    <div className="mx-auto max-w-lg py-8" aria-live="polite">
      {body}
    </div>
  );
}

function StateCard({
  icon,
  title,
  message,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  message: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="rounded-lg border border-border bg-surface-card p-8 text-center">
      <div className="mb-4 flex justify-center">{icon}</div>
      <h1 className="mb-2 text-2xl font-bold text-text-primary">{title}</h1>
      <p className="mb-6 text-sm text-text-secondary">{message}</p>
      {children && (
        <div className={cn("flex flex-col items-stretch gap-3")}>{children}</div>
      )}
    </div>
  );
}

export default function DepositCallbackPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center py-12">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-border border-t-primary" />
        </div>
      }
    >
      <CallbackContent />
    </Suspense>
  );
}
