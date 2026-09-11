import { axiosInstance } from "./axios";

/**
 * Confirmed live in the backend (tag: "Verification"), new since the last
 * Swagger check. Explains the many "Email and phone verification are
 * required" 403s seen on bookings/proposals/deposits/withdrawals/transfers,
 * there's now an actual way to complete that requirement.
 */

export async function requestEmailVerification(): Promise<void> {
  await axiosInstance.post("/auth/verify-email/request");
}

export async function confirmEmailVerification(code: string): Promise<void> {
  await axiosInstance.post("/auth/verify-email/confirm", { code });
}

export async function requestPhoneVerification(): Promise<void> {
  await axiosInstance.post("/auth/verify-phone/request");
}

export async function confirmPhoneVerification(code: string): Promise<void> {
  await axiosInstance.post("/auth/verify-phone/confirm", { code });
}
