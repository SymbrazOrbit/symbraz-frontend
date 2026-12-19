import { AlertCircle, Plus, Wallet as WalletIcon } from "lucide-react";
import type { WalletBalance } from "@/types/wallet";
import { formatMoney } from "@/lib/money";
import { Button } from "@/components/ui/button";

interface BalanceCardsProps {
  balances: WalletBalance[] | undefined;
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
  onAddFunds: () => void;
  canAddFunds: boolean;
}

export function BalanceCards({
  balances,
  isLoading,
  isError,
  onRetry,
  onAddFunds,
  canAddFunds,
}: BalanceCardsProps) {
  if (isLoading) {
    return (
      <div
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        aria-busy="true"
        aria-label="Loading balances"
      >
        {[0, 1].map((i) => (
          <div
            key={i}
            className="h-32 animate-pulse rounded-lg border border-border bg-surface-card"
          />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div
        role="alert"
        className="flex flex-col gap-3 rounded-lg border border-error/30 bg-error/5 p-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <div className="flex items-start gap-3">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-error" />
          <p className="text-sm text-error">
            We couldn&apos;t load your balances. Please try again.
          </p>
        </div>
        <Button type="button" variant="outline" size="sm" onClick={onRetry}>
          Retry
        </Button>
      </div>
    );
  }

  if (!balances || balances.length === 0) {
    return (
      <div className="flex flex-col items-center rounded-lg border border-dashed border-border bg-surface-card px-6 py-10 text-center">
        <div className="mb-3 rounded-lg bg-primary/10 p-3">
          <WalletIcon className="h-6 w-6 text-primary" />
        </div>
        <h2 className="text-base font-semibold text-text-primary">
          No funds in your wallet yet
        </h2>
        <p className="mt-1 max-w-sm text-sm text-text-secondary">
          Add funds to book sessions and fund contracts. Your balance appears
          here once a deposit is confirmed.
        </p>
        <Button
          type="button"
          className="mt-4"
          onClick={onAddFunds}
          disabled={!canAddFunds}
        >
          <Plus className="h-4 w-4" />
          Add funds
        </Button>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {balances.map((b) => (
        <div
          key={b.id}
          className="rounded-lg border border-border bg-surface-card p-5"
        >
          <p className="text-xs font-medium uppercase tracking-wide text-text-secondary">
            {b.currency}
          </p>
          <p className="mt-2 text-2xl font-bold text-text-primary">
            {formatMoney(b.balance, b.currency)}
          </p>
          <p className="text-xs text-text-secondary">Available</p>
          <div className="mt-3 border-t border-border pt-3">
            <p className="text-sm font-semibold text-text-primary">
              {formatMoney(b.heldBalance, b.currency)}
            </p>
            <p className="text-xs text-text-secondary">In escrow</p>
          </div>
        </div>
      ))}
    </div>
  );
}
