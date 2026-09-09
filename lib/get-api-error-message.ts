import axios from "axios";

/**
 * Extracts the actual backend message from an ErrorResponseDto-shaped
 * error ({ statusCode, message, error }), where message can be a single
 * string or an array of validation strings. Falls back to a generic
 * message only when the backend didn't send one (network failure, etc).
 */
export function getApiErrorMessage(
  error: unknown,
  fallback = "Something went wrong. Please try again."
): string {
  if (axios.isAxiosError(error)) {
    if (!error.response) {
      return "We couldn't reach the server. Check your connection and try again.";
    }

    const body = error.response.data as { message?: string | string[] };

    if (Array.isArray(body?.message)) {
      return body.message.join(" ");
    }

    if (typeof body?.message === "string") {
      return body.message;
    }
  }

  if (error instanceof Error) {
    return error.message;
  }

  return fallback;
}