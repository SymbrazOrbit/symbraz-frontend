import { axiosInstance } from "./axios";

interface ApiEnvelope<T> {
  success: boolean;
  statusCode: number;
  data: T;
  meta: { timestamp: string };
}

export interface WalletBalance {
  id: string;
  walletId: string;
  currency: string;
  balance: string;
  heldBalance: string;
}

/**
 * Backend: GET /wallet/me/balances
 */
export async function getMyWalletBalances(): Promise<WalletBalance[]> {
  const { data } = await axiosInstance.get<ApiEnvelope<WalletBalance[]>>(
    "/wallet/me/balances"
  );

  return data.data;
}