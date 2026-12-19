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
  paymentMethod?: string;
  gatewayProvider?: string;
  gatewayReference?: string | null;
  createdAt: string;
  updatedAt: string;
}

/** Normalised result of POST /wallet/me/deposits/initiate. */
export interface InitiateDepositResult {
  transaction: WalletTransaction;
  /** Paystack checkout URL the browser must be sent to. */
  authorizationUrl: string;
  accessCode?: string;
  /** Same value as transaction.gatewayReference. */
  reference: string;
}

/** Normalised result of GET /wallet/me/deposits/verify. */
export interface DepositVerification {
  status: WalletTransactionStatus;
  transaction: WalletTransaction | null;
}

export interface Wallet {
  id: string;
  userId: string;
  status: "active" | "frozen" | "closed";
  balances: WalletBalance[];
  createdAt: string;
  updatedAt: string;
}
