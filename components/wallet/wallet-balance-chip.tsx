"use client";

import Link from "next/link";
import { useWalletBalances } from "@/hooks/useWallet";
import { formatMoney } from "@/lib/money";
import { choosePrimaryBalance } from "@/lib/wallet-utils";
import type { Role } from "@/lib/dashboard-items";

/**
 * Real wallet balance for the top nav. The wallet belongs to the account, not
 * to a role, so every role dashboard shows the same figures. When the wallet
 * holds several currencies, the first funded one is shown with a "+N" count.
 */
export function WalletBalanceChip({ role }: { role: Role }) {
  const { data, isLoading, isError } = useWalletBalances();
  const primary = choosePrimaryBalance(data);
  const extra = Math.max((data?.length ?? 0) - 1, 0);

  const title =
    data && data.length > 0
      ? data
          .map((b) => `${b.currency}: ${formatMoney(b.balance, b.currency)}`)
          .join("\n")
      : "Open your wallet";

  let content: React.ReactNode;
  if (isLoading) {
    content = (
      <span
        className="inline-block h-4 w-16 animate-pulse rounded bg-border"
        aria-label="Loading wallet balance"
      />
    );
  } else if (isError) {
    content = (
      <span className="text-sm font-semibold text-text-secondary">
        Unavailable
      </span>
    );
  } else if (primary) {
    content = (
      <span className="text-sm font-semibold text-primary">
        {formatMoney(primary.balance, primary.currency)}
      </span>
    );
  } else {
    content = (
      <span className="text-sm font-semibold text-primary">Add funds</span>
    );
  }

  return (
    <Link
      href={`/${role}/wallet`}
      title={title}
      className="hidden items-center gap-2 rounded-md bg-surface-bg px-3 py-1.5 transition-colors hover:bg-border sm:flex"
    >
      <span className="text-xs font-medium text-text-secondary">Wallet:</span>
      {content}
      {extra > 0 && (
        <span className="rounded-full bg-primary/10 px-1.5 py-0.5 text-[10px] font-medium text-primary">
          +{extra}
        </span>
      )}
    </Link>
  );
}
