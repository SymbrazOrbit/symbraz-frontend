// Mirrors the backend Wallet/WalletBalance/WalletTransaction schemas
// (tag: "Wallet"), confirmed from GET /docs-json on 2026-09-02.

export type WalletTransactionType =
  | "deposit"
  | "withdrawal"
  | "transfer_in"
  | "transfer_out"
  | "escrow_hold"
  | "escrow_release"
  | "escrow_refund"
  | "commission";

export type WalletTransactionStatus =
  | "pending"
  | "completed"
  | "failed"
  | "reversed";

export interface WalletBalance {
  id: string;
  walletId: string;
  currency: string;
  balance: string;
  heldBalance: string;
  createdAt: string;
  updatedAt: string;
}

export interface WalletTransaction {
  id: string;
  walletId: string;
  type: WalletTransactionType;
  currency: string;
  amount: string;
  balanceAfter: string;
  status: WalletTransactionStatus;
  description: string;
  createdAt: string;
  updatedAt: string;
}

export interface Wallet {
  id: string;
  userId: string;
  status: "active" | "frozen" | "closed";
  balances: WalletBalance[];
  createdAt: string;
  updatedAt: string;
}
