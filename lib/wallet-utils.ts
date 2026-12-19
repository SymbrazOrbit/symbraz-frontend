import { compareDecimal } from "@/lib/money";
import type {
  WalletBalance,
  WalletTransactionStatus,
  WalletTransactionType,
} from "@/types/wallet";

export const TRANSACTION_TYPE_LABELS: Record<WalletTransactionType, string> = {
  deposit: "Deposit",
  withdrawal: "Withdrawal",
  transfer_in: "Transfer received",
  transfer_out: "Transfer sent",
  escrow_hold: "Escrow hold",
  escrow_release: "Escrow release",
  escrow_refund: "Escrow refund",
  commission: "Platform commission",
};

export const TRANSACTION_STATUS_LABELS: Record<WalletTransactionStatus, string> =
  {
    pending: "Pending",
    completed: "Completed",
    failed: "Failed",
    reversed: "Reversed",
  };

export const TRANSACTION_STATUS_STYLES: Record<WalletTransactionStatus, string> =
  {
    pending: "bg-warning/10 text-warning",
    completed: "bg-success/10 text-success",
    failed: "bg-error/10 text-error",
    reversed: "bg-text-secondary/10 text-text-secondary",
  };

export function getTransactionTypeLabel(type: string): string {
  return TRANSACTION_TYPE_LABELS[type as WalletTransactionType] ?? type;
}

export function findBalance(
  balances: WalletBalance[] | undefined,
  currency: string
): WalletBalance | undefined {
  return balances?.find((b) => b.currency === currency);
}

/**
 * The balance to feature in the top nav: the first currency that holds
 * funds, otherwise the first one the wallet has.
 */
export function choosePrimaryBalance(
  balances: WalletBalance[] | undefined
): WalletBalance | undefined {
  if (!balances || balances.length === 0) return undefined;
  return (
    balances.find((b) => compareDecimal(b.balance, "0") > 0) ?? balances[0]
  );
}

/**
 * Gateway reference format documented for GET /wallet/me/deposits/verify
 * (query parameter "reference"): paystack_ followed by a UUID.
 */
export const DEPOSIT_REFERENCE_PATTERN = /^paystack_[0-9a-f-]{36}$/;

export function isValidDepositReference(value: string | null | undefined): value is string {
  return typeof value === "string" && DEPOSIT_REFERENCE_PATTERN.test(value);
}
