import axios from "axios";
import { getApiErrorMessage } from "@/lib/get-api-error-message";

/** Seconds a user must wait before asking for another verification code. */
export const RESEND_COOLDOWN_SECONDS = 60;

export function isRateLimited(error: unknown): boolean {
  return axios.isAxiosError(error) && error.response?.status === 429;
}

/**
 * Message for a failed code request or confirmation. The backend limits code
 * requests (3 per minute), so a 429 gets a specific explanation; everything
 * else uses the backend's own message.
 */
export function getVerificationErrorMessage(error: unknown): string {
  if (isRateLimited(error)) {
    return "Too many attempts. Please wait a minute before requesting another code.";
  }
  return getApiErrorMessage(error);
}
