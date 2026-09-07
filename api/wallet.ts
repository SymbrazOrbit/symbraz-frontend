import { axiosInstance } from "./axios";
import type { Wallet, WalletBalance, WalletTransaction } from "@/types/wallet";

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
