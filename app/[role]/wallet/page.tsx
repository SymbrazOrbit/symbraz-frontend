"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import { Clock, Plus, Wallet as WalletIcon, X } from "lucide-react";
import { useDashboardUser } from "@/hooks/useDashboardUser";
import { useWalletBalances } from "@/hooks/useWallet";
import { isValidRole } from "@/lib/dashboard-items";
import { clearPendingDeposit, sanitizeReturnTo } from "@/lib/wallet-storage";
import { usePendingDeposit } from "@/hooks/usePendingDeposit";
import { BalanceCards } from "@/components/wallet/balance-cards";
import { TransactionsTable } from "@/components/wallet/transactions-table";
import { AddFundsModal } from "@/components/wallet/add-funds-modal";
import { VerificationCallout } from "@/components/wallet/verification-callout";
import { Button } from "@/components/ui/button";

const AMOUNT_PATTERN = /^\d{1,12}(\.\d{1,2})?$/;

function WalletContent() {
  const params = useParams();
  const role = params.role as string;
  const searchParams = useSearchParams();

  const { data: user } = useDashboardUser();
  const balances = useWalletBalances();

  const userLoaded = !!user;
  const emailVerified = !!user?.emailVerifiedAt;
  const phoneVerified = !!user?.phoneVerifiedAt;
  const canDeposit = emailVerified && phoneVerified;

  // ?fund=1&currency=NGN&amount=1200.00&returnTo=/learner/booking/<id> is how
  // the booking flow sends a learner here to top up and come back.
  const [prefill] = useState(() => {
    const amount = searchParams.get("amount");
    return {
      currency: searchParams.get("currency") ?? undefined,
      amount: amount && AMOUNT_PATTERN.test(amount) ? amount : undefined,
      returnTo: sanitizeReturnTo(searchParams.get("returnTo")),
    };
  });

  // The modal is open if the user opened it, or if the URL asked for it and
  // we now know the user may deposit. This is derived rather than set from an
  // effect, so it opens as soon as the user data is available (even if that
  // arrives after the first render) and stays closed once dismissed.
  const fundRequested = searchParams.get("fund") === "1";
  const [manualOpen, setManualOpen] = useState(false);
  const [autoOpenDismissed, setAutoOpenDismissed] = useState(false);
  const modalOpen =
    manualOpen ||
    (fundRequested && userLoaded && canDeposit && !autoOpenDismissed);

  function closeModal() {
    setManualOpen(false);
    setAutoOpenDismissed(true);
  }

  // Restored from sessionStorage after mount (never during hydration).
  const { pendingDeposit } = usePendingDeposit();

  if (!isValidRole(role)) return null;

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="rounded-lg bg-primary/10 p-3">
            <WalletIcon className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-text-primary">Wallet</h1>
            <p className="mt-1 text-sm text-text-secondary">
              One wallet for your whole account, shared across your Learner,
              Tutor and Employer roles.
            </p>
          </div>
        </div>

        <div className="flex gap-2">
          <Button
            type="button"
            variant="outline"
            disabled
            title="Withdrawals are coming soon"
          >
            Withdraw (coming soon)
          </Button>
          <Button
            type="button"
            onClick={() => setManualOpen(true)}
            disabled={!canDeposit}
          >
            <Plus className="h-4 w-4" />
            Add funds
          </Button>
        </div>
      </div>

      <VerificationCallout
        role={role}
        emailVerified={emailVerified}
        phoneVerified={phoneVerified}
      />

      {pendingDeposit && (
        <div
          role="status"
          className="flex items-start justify-between gap-3 rounded-lg border border-primary/20 bg-primary/5 p-4"
        >
          <div className="flex items-start gap-3">
            <Clock className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
            <div>
              <p className="text-sm font-medium text-text-primary">
                A deposit may still be processing
              </p>
              <p className="text-xs text-text-secondary">
                If you finished paying on Paystack, check its status to update
                your balance.{" "}
                <Link
                  href={`/${role}/wallet/deposit/callback?reference=${encodeURIComponent(
                    pendingDeposit.reference
                  )}`}
                  className="font-medium text-primary hover:underline"
                >
                  Check payment status
                </Link>
              </p>
            </div>
          </div>
          <button
            type="button"
            aria-label="Dismiss"
            onClick={() => clearPendingDeposit(pendingDeposit.reference)}
            className="text-text-secondary hover:text-text-primary"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      <BalanceCards
        balances={balances.data}
        isLoading={balances.isLoading}
        isError={balances.isError}
        onRetry={() => balances.refetch()}
        onAddFunds={() => setManualOpen(true)}
        canAddFunds={canDeposit}
      />

      <TransactionsTable />

      <AddFundsModal
        isOpen={modalOpen}
        onClose={closeModal}
        role={role}
        defaultCurrency={prefill.currency}
        defaultAmount={prefill.amount}
        returnTo={prefill.returnTo}
      />
    </div>
  );
}

export default function WalletPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center py-12">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-border border-t-primary" />
        </div>
      }
    >
      <WalletContent />
    </Suspense>
  );
}
