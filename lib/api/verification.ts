import { axiosInstance } from "./axios";
import { unwrapResponse } from "./unwrap";

/**
 * Email / phone verification (tag: "Verification").
 *
 * Request endpoints send a code and return 201; there is no separate "resend"
 * endpoint, so resending means calling the request endpoint again. Confirm
 * endpoints answer 200 on success and 400 (invalid or expired code, or too
 * many attempts) or 409 (already verified) on failure.
 *
 * Until the backend change that turns a wrong code into a real HTTP error
 * ("B7") is deployed, a wrong code comes back as a successful HTTP status with
 * `success: false` in the body. The confirm functions therefore check the body
 * and throw, so callers can rely on "resolved = verified" in both situations.
 */

/** Result of a successful confirm call. */
export interface VerificationConfirmResult {
  verified: true;
}

/**
 * Result of a code request. `devCode` is only set if the backend happens to
 * include the code in its response (a development convenience); it is not part
 * of the documented contract, so never rely on it being present.
 */
export interface VerificationRequestResult {
  devCode?: string;
}

const DEFAULT_REJECTED_MESSAGE =
  "That code is invalid or has expired. Please try again.";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function messageFrom(value: unknown): string | null {
  if (!isRecord(value)) return null;
  const { message } = value;
  if (typeof message === "string" && message.trim()) return message;
  if (Array.isArray(message)) {
    const parts = message.filter((m): m is string => typeof m === "string");
    if (parts.length > 0) return parts.join(" ");
  }
  return null;
}

/**
 * Throws if the response says the code was rejected. Checks both the raw body
 * and the unwrapped payload, because `success: false` may sit on the response
 * envelope or on the data inside it.
 */
function assertCodeAccepted(body: unknown): VerificationConfirmResult {
  const inner = unwrapResponse<unknown>(body);

  const rejected =
    (isRecord(body) && body.success === false) ||
    (isRecord(inner) && inner.success === false);

  if (rejected) {
    throw new Error(
      messageFrom(inner) ?? messageFrom(body) ?? DEFAULT_REJECTED_MESSAGE
    );
  }

  return { verified: true };
}

function extractDevCode(body: unknown): VerificationRequestResult {
  const inner = unwrapResponse<unknown>(body);
  if (isRecord(inner) && typeof inner.code === "string" && inner.code) {
    return { devCode: inner.code };
  }
  return {};
}

export async function requestEmailVerification(): Promise<VerificationRequestResult> {
  const { data } = await axiosInstance.post("/auth/verify-email/request");
  return extractDevCode(data);
}

export async function confirmEmailVerification(
  code: string
): Promise<VerificationConfirmResult> {
  const { data } = await axiosInstance.post("/auth/verify-email/confirm", {
    code,
  });
  return assertCodeAccepted(data);
}

export async function requestPhoneVerification(): Promise<VerificationRequestResult> {
  const { data } = await axiosInstance.post("/auth/verify-phone/request");
  return extractDevCode(data);
}

export async function confirmPhoneVerification(
  code: string
): Promise<VerificationConfirmResult> {
  const { data } = await axiosInstance.post("/auth/verify-phone/confirm", {
    code,
  });
  return assertCodeAccepted(data);
}
