import { axiosInstance } from "./axios";
import { unwrapResponse } from "./unwrap";
import type {
  DepositVerification,
  InitiateDepositResult,
  Wallet,
  WalletBalance,
  WalletTransaction,
  WalletTransactionStatus,
} from "@/types/wallet";

/**
 * Confirmed live in the backend Swagger spec (tag: "Wallet").
 * Unlike bookings/service-listings, these responses ARE wrapped in the
 * standard { success, statusCode, data, meta } envelope.
 */

export async function getMyWallet(): Promise<Wallet> {
  const { data } = await axiosInstance.get<{
    success: boolean;
    statusCode: number;
    data: Wallet;
    meta: { timestamp: string };
  }>("/wallet/me");
  return data.data;
}

export async function getMyWalletBalances(): Promise<WalletBalance[]> {
  const { data } = await axiosInstance.get<{
    success: boolean;
    statusCode: number;
    data: WalletBalance[];
    meta: { timestamp: string };
  }>("/wallet/me/balances");
  return data.data;
}

export interface TransactionFilters {
  currency?: string;
  type?: string;
  status?: string;
  fromDate?: string;
  toDate?: string;
}

export async function getMyWalletTransactions(
  filters?: TransactionFilters
): Promise<WalletTransaction[]> {
  const { data } = await axiosInstance.get<{
    success: boolean;
    statusCode: number;
    data: WalletTransaction[];
    meta: { timestamp: string };
  }>("/wallet/me/transactions", { params: filters });
  return data.data;
}

/** Thrown when the API answers successfully but not in the expected shape. */
export class WalletResponseError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "WalletResponseError";
  }
}

export interface InitiateDepositPayload {
  currency: string;
  /** Decimal string in major units (naira, not kobo), e.g. "5000.00". */
  amount: string;
  description?: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

const TRANSACTION_STATUSES: WalletTransactionStatus[] = [
  "pending",
  "completed",
  "failed",
  "reversed",
];

function isTransactionStatus(value: unknown): value is WalletTransactionStatus {
  return (
    typeof value === "string" &&
    (TRANSACTION_STATUSES as string[]).includes(value)
  );
}

function isHttpsUrl(value: string): boolean {
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}

/**
 * Start a Paystack deposit.
 * Backend: POST /wallet/me/deposits/initiate
 * Creates a PENDING transaction only; the balance is credited later, once
 * the payment is confirmed server-side (webhook or verify endpoint).
 * Requires verified email and phone (403 otherwise).
 */
export async function initiateDeposit(
  payload: InitiateDepositPayload
): Promise<InitiateDepositResult> {
  const { data } = await axiosInstance.post(
    "/wallet/me/deposits/initiate",
    payload
  );
  const body = unwrapResponse<unknown>(data);

  if (!isRecord(body)) {
    throw new WalletResponseError("Unexpected deposit response.");
  }

  const transaction = isRecord(body.transaction)
    ? (body.transaction as unknown as WalletTransaction)
    : null;
  const authorizationUrl =
    typeof body.authorizationUrl === "string" ? body.authorizationUrl : "";
  const reference =
    typeof body.reference === "string" && body.reference
      ? body.reference
      : (transaction?.gatewayReference ?? "");

  if (!transaction || !reference || !isHttpsUrl(authorizationUrl)) {
    throw new WalletResponseError(
      "The payment page could not be opened. Please try again."
    );
  }

  return {
    transaction,
    authorizationUrl,
    accessCode:
      typeof body.accessCode === "string" ? body.accessCode : undefined,
    reference,
  };
}

/**
 * Ask the backend (which asks Paystack) what happened to a deposit.
 * Backend: GET /wallet/me/deposits/verify?reference=...
 * Safe to call repeatedly. A redirect back from Paystack is never proof of
 * payment; only this status is.
 */
export async function verifyDeposit(
  reference: string
): Promise<DepositVerification> {
  const { data } = await axiosInstance.get("/wallet/me/deposits/verify", {
    params: { reference },
  });
  const body = unwrapResponse<unknown>(data);

  if (!isRecord(body)) {
    throw new WalletResponseError("Unexpected verification response.");
  }

  // Accept either { transaction: {...status} } or a flat transaction/status.
  const transaction = isRecord(body.transaction)
    ? (body.transaction as unknown as WalletTransaction)
    : "type" in body && "amount" in body
      ? (body as unknown as WalletTransaction)
      : null;
  const status = transaction?.status ?? body.status;

  if (!isTransactionStatus(status)) {
    throw new WalletResponseError("Unexpected verification response.");
  }

  return { status, transaction };
}
