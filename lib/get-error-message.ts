import axios from "axios";

interface ApiErrorBody {
  message?: string | string[];
}

function extractBackendMessage(data: unknown): string | undefined {
  const body = data as ApiErrorBody | undefined;
  if (!body?.message) return undefined;
  return Array.isArray(body.message) ? body.message.join(" ") : body.message;
}

export function getLoginErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    if (!error.response) {
      return "We couldn't reach the server. Check your connection and try again.";
    }

    const backendMessage = extractBackendMessage(error.response.data);

    switch (error.response.status) {
      case 401:
        // Covers both "no such user" and "wrong password" - the API deliberately
        // returns the same status/shape for both so we can't and shouldn't try
        // to tell them apart here. If the account itself is blocked (suspended,
        // restricted, etc.) the API sends a distinct message, which we surface.
        return (
          backendMessage ?? "Incorrect email or password. Please try again."
        );
      case 400:
        return "Enter a valid email address and password.";
      case 429:
        return "Too many login attempts. Please wait a moment and try again.";
      default:
        return "Something went wrong on our end. Please try again shortly.";
    }
  }

  return "We couldn't reach the server. Check your connection and try again.";
}

export function getRegisterErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    if (!error.response) {
      return "We couldn't reach the server. Check your connection and try again.";
    }

    const backendMessage = extractBackendMessage(error.response.data);

    switch (error.response.status) {
      case 400:
        return (
          backendMessage ?? "Please check the highlighted fields and try again."
        );
      case 409:
        return "An account with this email or phone number already exists.";
      case 429:
        return "Too many attempts. Please wait a moment and try again.";
      default:
        return "Something went wrong on our end. Please try again shortly.";
    }
  }
  return "Something went wrong. Please try again.";
}

export function getBookingErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    if (!error.response) {
      return "We couldn't reach the server. Check your connection and try again.";
    }

    const backendMessage = extractBackendMessage(error.response.data);

    switch (error.response.status) {
      case 400:
        // Covers both validation errors and "insufficient balance to fund
        // escrow" - the API's message is specific enough to show directly.
        return (
          backendMessage ??
          "That booking couldn't be created. Please check the details and try again."
        );
      case 403:
        return (
          backendMessage ??
          "Your account needs to be verified before you can book a session."
        );
      case 404:
        return "This service listing is no longer available.";
      case 409:
        return (
          backendMessage ??
          "That time slot was just taken. Please pick another."
        );
      case 429:
        return "Too many attempts. Please wait a moment and try again.";
      default:
        return "Something went wrong on our end. Please try again shortly.";
    }
  }

  return "We couldn't reach the server. Check your connection and try again.";
}

export type WalletErrorContext = "deposit" | "verify" | "load";

/**
 * Wallet / Paystack errors. Status meanings come from the backend contract:
 * 403 = account not verified (or the transaction is not the caller's),
 * 404 = unknown reference, 502 = Paystack unavailable.
 */
export function getWalletErrorMessage(
  error: unknown,
  context: WalletErrorContext
): string {
  if (axios.isAxiosError(error)) {
    if (!error.response) {
      return "We couldn't reach the server. Check your connection and try again.";
    }

    const backendMessage = extractBackendMessage(error.response.data);

    switch (error.response.status) {
      case 400:
        return (
          backendMessage ??
          (context === "verify"
            ? "That payment reference isn't valid."
            : "That deposit couldn't be started. Check the amount and currency and try again.")
        );
      case 403:
        // Per the API: on initiate, 403 means email/phone aren't verified; on
        // verify, it means the transaction belongs to another user.
        return context === "verify"
          ? "This payment doesn't belong to your account."
          : "Verify your email address and phone number in Settings before adding funds.";
      case 404:
        return "We couldn't find that payment. If you were charged, contact support with your payment reference.";
      case 429:
        return "Too many attempts. Please wait a moment and try again.";
      case 502:
      case 503:
      case 504:
        return "Paystack is temporarily unavailable. Please try again in a few minutes.";
      default:
        return context === "load"
          ? "We couldn't load your wallet. Please try again."
          : "Something went wrong on our end. Please try again shortly.";
    }
  }

  if (error instanceof Error && error.name === "WalletResponseError") {
    return error.message;
  }

  return "Something went wrong. Please try again.";
}
